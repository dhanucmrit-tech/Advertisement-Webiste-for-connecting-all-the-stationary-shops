const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limit sensitive endpoints
const authLimiter = rateLimit({ windowMs: 60 * 1000, max: 10, message: { error: 'Too many requests, try again later' } });

const DB_PATH = path.join(__dirname, 'db.json');

function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    const initial = { users: [], sessions: {}, orders: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
  }
  const raw = fs.readFileSync(DB_PATH);
  return JSON.parse(raw);
}

function writeDB(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

function genToken() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function sessionExpired(session) {
  if (!session || !session.expiresAt) return true;
  return new Date(session.expiresAt) < new Date();
}

// Public static files (serve the frontend)
app.use(express.static(path.join(__dirname)));

// If a client build exists, serve it (production)
const clientDist = path.join(__dirname, 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    // allow API routes to continue
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// Register
app.post('/api/register', authLimiter,
  body('username').isLength({ min: 3, max: 32 }).trim().escape(),
  body('password').isLength({ min: 6 }).withMessage('password must be at least 6 chars'),
  body('email').optional().isEmail().normalizeEmail(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { username, password, name, email, role = 'customer' } = req.body;
    const db = readDB();
    if (db.users.find(u => u.username === username)) return res.status(409).json({ error: 'username already exists' });
    const id = (db.users.length ? Math.max(...db.users.map(u => u.id)) : 0) + 1;

    // Hash password
    const hashed = await bcrypt.hash(password, 10);
    const user = { id, username, password: hashed, name: name || '', email: email || '', role };
    db.users.push(user);

    // Create session with expiry (7 days)
    const token = genToken();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    db.sessions[token] = { userId: user.id, createdAt: new Date().toISOString(), expiresAt };
    writeDB(db);
    res.json({ token, user: { id: user.id, username: user.username, role: user.role, name: user.name } });
  }
);

// Login
app.post('/api/login', authLimiter,
  body('username').exists().trim().escape(),
  body('password').exists(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { username, password } = req.body;
    const db = readDB();
    const user = db.users.find(u => u.username === username);
    if (!user) return res.status(401).json({ error: 'invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: 'invalid credentials' });

    const token = genToken();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    db.sessions[token] = { userId: user.id, createdAt: new Date().toISOString(), expiresAt };
    writeDB(db);
    res.json({ token, user: { id: user.id, username: user.username, role: user.role, name: user.name } });
  }
);

// Get current user
app.get('/api/me', (req, res) => {
  const auth = req.headers['authorization'] || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  const db = readDB();
  if (!token || !db.sessions[token]) return res.json({ user: null });
  const session = db.sessions[token];
  if (!session || sessionExpired(session)) return res.json({ user: null });
  const userId = session.userId;
  const user = db.users.find(u => u.id === userId);
  if (!user) return res.json({ user: null });
  res.json({ user: { id: user.id, username: user.username, role: user.role, name: user.name, email: user.email } });
});

// Place order
app.post('/api/order', (req, res) => {
  const auth = req.headers['authorization'] || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  const db = readDB();
  if (!token || !db.sessions[token]) return res.status(401).json({ error: 'unauthorized' });
  const session = db.sessions[token];
  if (!session || sessionExpired(session)) return res.status(401).json({ error: 'invalid session' });
  const user = db.users.find(u => u.id === session.userId);
  if (!user) return res.status(401).json({ error: 'invalid session' });

  const { items, total } = req.body;
  if (!items || !Array.isArray(items)) return res.status(400).json({ error: 'items required' });

  // Basic validation of items
  for (const it of items) {
    if (typeof it.id === 'undefined' || typeof it.quantity === 'undefined' || typeof it.price === 'undefined') {
      return res.status(400).json({ error: 'invalid item format' });
    }
    if (typeof it.quantity !== 'number' || it.quantity <= 0) return res.status(400).json({ error: 'invalid quantity' });
  }

  const id = (db.orders.length ? Math.max(...db.orders.map(o => o.id)) : 0) + 1;
  const order = { id, userId: user.id, items, total, createdAt: new Date().toISOString() };
  db.orders.push(order);
  writeDB(db);
  res.json({ order });
});

// Fallback - let static serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

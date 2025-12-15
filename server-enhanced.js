try { require('dotenv').config(); } catch(e) {}
const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

// ============ CONFIG ============
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key_change_in_production';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'dev_refresh_secret';
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'db.json');
const ENABLE_SMTP = process.env.ENABLE_SMTP === 'true';

// ============ MIDDLEWARE ============
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: 'Too many requests, try again later' }
});

const emailLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,
  message: { error: 'Too many email requests, try again later' }
});

// ============ DATABASE ============
function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    const initial = {
      users: [],
      sessions: {},
      refreshTokens: {},
      emailVerifications: {},
      passwordResets: {},
      orders: []
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
  }
  const raw = fs.readFileSync(DB_PATH);
  return JSON.parse(raw);
}

function writeDB(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

// ============ TOKEN UTILITIES ============
function generateTokenPair(userId) {
  const accessToken = crypto.randomBytes(32).toString('hex');
  const refreshToken = crypto.randomBytes(32).toString('hex');
  return { accessToken, refreshToken };
}

function generateVerificationCode() {
  return crypto.randomBytes(32).toString('hex');
}

function tokenExpired(expiresAt) {
  if (!expiresAt) return true;
  return new Date(expiresAt) < new Date();
}

// ============ EMAIL SERVICE ============
async function sendEmail(to, subject, html) {
  if (ENABLE_SMTP) {
    // In production, integrate Nodemailer/SendGrid
    console.log(`[SMTP] Email to ${to}: ${subject}`);
  } else {
    // Development: Log to console
    console.log(`
═══════════════════════════════════════
📧 EMAIL NOTIFICATION (Dev Mode)
═══════════════════════════════════════
To: ${to}
Subject: ${subject}
────────────────────────────────────────
${html}
═══════════════════════════════════════
    `);
  }
}

// ============ VALIDATION RULES ============
const validateUsername = body('username')
  .isLength({ min: 3, max: 32 })
  .withMessage('Username must be 3-32 characters')
  .trim()
  .escape();

const validatePassword = body('password')
  .isLength({ min: 8 })
  .withMessage('Password must be at least 8 characters')
  .matches(/[A-Z]/)
  .withMessage('Password must contain uppercase letter')
  .matches(/[0-9]/)
  .withMessage('Password must contain a number');

const validateEmail = body('email')
  .isEmail()
  .withMessage('Invalid email address')
  .normalizeEmail();

// ============ PUBLIC STATIC FILES ============
app.use(express.static(path.join(__dirname)));

const clientDist = path.join(__dirname, 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// ============ AUTH ENDPOINTS ============

// REGISTER
app.post('/api/auth/register', authLimiter,
  validateUsername,
  validatePassword,
  validateEmail,
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('role').isIn(['user', 'shopkeeper']).withMessage('Invalid role'),
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const { username, password, email, name, role } = req.body;
      const db = readDB();

      // Check if user exists
      if (db.users.find(u => u.username === username)) {
        return res.status(409).json({ error: 'Username already taken' });
      }
      if (db.users.find(u => u.email === email)) {
        return res.status(409).json({ error: 'Email already registered' });
      }

      // Create user
      const userId = (db.users.length ? Math.max(...db.users.map(u => u.id)) : 0) + 1;
      const hashedPassword = await bcrypt.hash(password, 10);
      const verificationCode = generateVerificationCode();

      const user = {
        id: userId,
        username,
        password: hashedPassword,
        email,
        name,
        role,
        emailVerified: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      db.users.push(user);
      db.emailVerifications[userId] = {
        code: verificationCode,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      };
      writeDB(db);

      // Send verification email
      await sendEmail(email, 'Verify Your Email', `
        <h2>Welcome to BADSHA Shopping!</h2>
        <p>Your verification code is:</p>
        <h1 style="font-family: monospace; letter-spacing: 2px;">${verificationCode}</h1>
        <p>This code expires in 24 hours.</p>
      `);

      // Generate tokens
      const { accessToken, refreshToken } = generateTokenPair(userId);
      db.refreshTokens[userId] = {
        token: refreshToken,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      };
      writeDB(db);

      res.status(201).json({
        message: 'Registration successful. Check your email to verify.',
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
          role: user.role,
          emailVerified: user.emailVerified
        }
      });
    } catch (err) {
      console.error('Register error:', err);
      res.status(500).json({ error: 'Registration failed' });
    }
  }
);

// VERIFY EMAIL
app.post('/api/auth/verify-email', emailLimiter,
  body('userId').isInt().withMessage('Invalid user ID'),
  body('code').notEmpty().withMessage('Verification code required'),
  async (req, res) => {
    try {
      const { userId, code } = req.body;
      const db = readDB();

      const user = db.users.find(u => u.id === parseInt(userId));
      if (!user) return res.status(404).json({ error: 'User not found' });

      if (user.emailVerified) {
        return res.status(400).json({ error: 'Email already verified' });
      }

      const verification = db.emailVerifications[userId];
      if (!verification || tokenExpired(verification.expiresAt)) {
        return res.status(400).json({ error: 'Verification code expired' });
      }

      if (verification.code !== code) {
        return res.status(400).json({ error: 'Invalid verification code' });
      }

      // Mark email as verified
      user.emailVerified = true;
      user.updatedAt = new Date().toISOString();
      delete db.emailVerifications[userId];
      writeDB(db);

      res.json({
        message: 'Email verified successfully',
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
          role: user.role,
          emailVerified: user.emailVerified
        }
      });
    } catch (err) {
      console.error('Verify email error:', err);
      res.status(500).json({ error: 'Verification failed' });
    }
  }
);

// RESEND VERIFICATION EMAIL
app.post('/api/auth/resend-verification', emailLimiter,
  body('email').isEmail().normalizeEmail(),
  async (req, res) => {
    try {
      const { email } = req.body;
      const db = readDB();

      const user = db.users.find(u => u.email === email);
      if (!user) return res.status(404).json({ error: 'User not found' });

      if (user.emailVerified) {
        return res.status(400).json({ error: 'Email already verified' });
      }

      const verificationCode = generateVerificationCode();
      db.emailVerifications[user.id] = {
        code: verificationCode,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      };
      writeDB(db);

      await sendEmail(email, 'Email Verification Code', `
        <h2>Verify Your Email</h2>
        <p>Your verification code is:</p>
        <h1 style="font-family: monospace; letter-spacing: 2px;">${verificationCode}</h1>
        <p>This code expires in 24 hours.</p>
      `);

      res.json({ message: 'Verification code sent to your email' });
    } catch (err) {
      console.error('Resend verification error:', err);
      res.status(500).json({ error: 'Failed to send verification email' });
    }
  }
);

// LOGIN
app.post('/api/auth/login', authLimiter,
  body('username').trim().notEmpty().withMessage('Username required'),
  body('password').notEmpty().withMessage('Password required'),
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const { username, password } = req.body;
      const db = readDB();

      const user = db.users.find(u => u.username === username);
      if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(401).json({ error: 'Invalid username or password' });
      }

      const { accessToken, refreshToken } = generateTokenPair(user.id);
      db.refreshTokens[user.id] = {
        token: refreshToken,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      };
      writeDB(db);

      res.json({
        message: 'Login successful',
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
          role: user.role,
          emailVerified: user.emailVerified
        }
      });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ error: 'Login failed' });
    }
  }
);

// REFRESH TOKEN
app.post('/api/auth/refresh', (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ error: 'Refresh token required' });

    const db = readDB();

    // Find user with this refresh token
    let userId = null;
    for (const [uid, tokenData] of Object.entries(db.refreshTokens)) {
      if (tokenData.token === refreshToken && !tokenExpired(tokenData.expiresAt)) {
        userId = parseInt(uid);
        break;
      }
    }

    if (!userId) return res.status(401).json({ error: 'Invalid or expired refresh token' });

    const user = db.users.find(u => u.id === userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const { accessToken, refreshToken: newRefreshToken } = generateTokenPair(userId);
    db.refreshTokens[userId] = {
      token: newRefreshToken,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    };
    writeDB(db);

    res.json({
      accessToken,
      refreshToken: newRefreshToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name,
        role: user.role,
        emailVerified: user.emailVerified
      }
    });
  } catch (err) {
    console.error('Refresh error:', err);
    res.status(500).json({ error: 'Token refresh failed' });
  }
});

// FORGOT PASSWORD
app.post('/api/auth/forgot-password', emailLimiter,
  body('email').isEmail().normalizeEmail(),
  async (req, res) => {
    try {
      const { email } = req.body;
      const db = readDB();

      const user = db.users.find(u => u.email === email);
      if (!user) {
        // Don't reveal if email exists
        return res.json({ message: 'If email exists, reset link has been sent' });
      }

      const resetCode = generateVerificationCode();
      db.passwordResets[user.id] = {
        code: resetCode,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString()
      };
      writeDB(db);

      await sendEmail(email, 'Reset Your Password', `
        <h2>Password Reset Request</h2>
        <p>Your password reset code is:</p>
        <h1 style="font-family: monospace; letter-spacing: 2px;">${resetCode}</h1>
        <p>This code expires in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `);

      res.json({ message: 'If email exists, reset link has been sent' });
    } catch (err) {
      console.error('Forgot password error:', err);
      res.status(500).json({ error: 'Failed to send reset email' });
    }
  }
);

// RESET PASSWORD
app.post('/api/auth/reset-password',
  body('userId').isInt().withMessage('Invalid user ID'),
  body('code').notEmpty().withMessage('Reset code required'),
  validatePassword,
  async (req, res) => {
    try {
      const { userId, code, password } = req.body;
      const db = readDB();

      const user = db.users.find(u => u.id === parseInt(userId));
      if (!user) return res.status(404).json({ error: 'User not found' });

      const resetData = db.passwordResets[userId];
      if (!resetData || tokenExpired(resetData.expiresAt)) {
        return res.status(400).json({ error: 'Reset code expired' });
      }

      if (resetData.code !== code) {
        return res.status(400).json({ error: 'Invalid reset code' });
      }

      user.password = await bcrypt.hash(password, 10);
      user.updatedAt = new Date().toISOString();
      delete db.passwordResets[userId];
      writeDB(db);

      res.json({ message: 'Password reset successful' });
    } catch (err) {
      console.error('Reset password error:', err);
      res.status(500).json({ error: 'Password reset failed' });
    }
  }
);

// GET CURRENT USER
app.get('/api/auth/me', (req, res) => {
  try {
    const auth = req.headers['authorization'] || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;

    if (!token) return res.status(401).json({ error: 'No token provided' });

    const db = readDB();
    let userId = null;

    // Find user with this token
    for (const [uid, tokenData] of Object.entries(db.refreshTokens)) {
      if (tokenData.token === token && !tokenExpired(tokenData.expiresAt)) {
        userId = parseInt(uid);
        break;
      }
    }

    if (!userId) return res.status(401).json({ error: 'Invalid or expired token' });

    const user = db.users.find(u => u.id === userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name,
        role: user.role,
        emailVerified: user.emailVerified
      }
    });
  } catch (err) {
    console.error('Get user error:', err);
    res.status(500).json({ error: 'Failed to get user' });
  }
});

// LOGOUT
app.post('/api/auth/logout', (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: 'User ID required' });

    const db = readDB();
    if (db.refreshTokens[userId]) {
      delete db.refreshTokens[userId];
      writeDB(db);
    }

    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    console.error('Logout error:', err);
    res.status(500).json({ error: 'Logout failed' });
  }
});

// ============ ORDER ENDPOINTS ============
app.post('/api/order', (req, res) => {
  try {
    const auth = req.headers['authorization'] || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
    const db = readDB();

    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    let userId = null;
    for (const [uid, tokenData] of Object.entries(db.refreshTokens)) {
      if (tokenData.token === token && !tokenExpired(tokenData.expiresAt)) {
        userId = parseInt(uid);
        break;
      }
    }

    if (!userId) return res.status(401).json({ error: 'Invalid token' });

    const user = db.users.find(u => u.id === userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const { items, total } = req.body;
    if (!items || !Array.isArray(items)) return res.status(400).json({ error: 'Items required' });

    for (const item of items) {
      if (!item.id || !item.quantity || !item.price) {
        return res.status(400).json({ error: 'Invalid item format' });
      }
    }

    const id = (db.orders.length ? Math.max(...db.orders.map(o => o.id)) : 0) + 1;
    const order = {
      id,
      userId,
      items,
      total,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    db.orders.push(order);
    writeDB(db);

    res.json({ message: 'Order placed successfully', order });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Order placement failed' });
  }
});

// ============ FALLBACK ============
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📧 Email mode: ${ENABLE_SMTP ? 'SMTP' : 'Console logging (dev)'}`);
});

module.exports = app;

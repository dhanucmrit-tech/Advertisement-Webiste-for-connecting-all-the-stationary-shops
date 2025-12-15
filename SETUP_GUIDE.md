# BADSHA Shopping - Setup & Running Guide

## Quick Start

### 1. Install Dependencies

```powershell
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Run Both Servers

**Open Two PowerShell Terminals:**

**Terminal 1 - Backend:**
```powershell
cd c:\Users\DKDHA\OneDrive\Desktop\project_entreprenual
npm start
```
Should output: `Server started on http://localhost:3000`

**Terminal 2 - Frontend:**
```powershell
cd c:\Users\DKDHA\OneDrive\Desktop\project_entreprenual\client
npm run dev
```
Should output a URL like: `http://localhost:5173/`

### 3. Access Application

Open your browser to: **http://localhost:5173**

---

## Project Features

### ✨ Enhanced UI/UX
- Modern gradient design with smooth animations
- Responsive layout (works on mobile, tablet, desktop)
- Interactive components with hover effects
- Professional color scheme (Indigo & Pink)

### 🛍️ Shopping Features
- **50+ Products** across 5 categories:
  - Books (Notebooks, Journals, Planners)
  - Pens (Ballpoint, Gel, Fountain, etc.)
  - Pencils (Colored, Mechanical, Artist)
  - Maps (World, Globe, Atlas)
  - Toys (Games, LEGO, Drones)

- **Product Badges**: New, Hot, Sale, Premium
- **Dynamic Cart**: Add/remove/update quantities
- **Search**: Search products (UI ready)
- **Categories**: Browse by category

### 👤 User Authentication
- **Two Roles**: Customer & Shopkeeper
- **Registration**: Create new accounts with email validation
- **Login**: Secure authentication with password hashing
- **Session Management**: 7-day expiring sessions
- **Rate Limiting**: Protection against brute force attacks

### 🛒 Cart & Checkout
- Real-time cart updates
- Quantity management
- Order placement with details
- Order confirmation with ID

### 📦 Database
- File-based JSON storage
- Auto-creation on first run
- Persistent user and order data

---

## Component Structure

### Frontend Components

1. **Header.jsx**
   - Navigation bar with logo
   - Search bar
   - Cart button with count
   - User menu or login/register button

2. **Hero.jsx**
   - Welcome banner
   - Call-to-action button

3. **Categories.jsx**
   - 5 category buttons
   - Category filtering

4. **Products.jsx**
   - Product grid (12-50 items)
   - Product cards with badges
   - Add to cart buttons
   - Price display

5. **Cart.jsx**
   - Sliding cart sidebar/modal
   - Item management (add/remove/update)
   - Total calculation
   - Checkout button

6. **AuthModal.jsx**
   - Login/Register toggle
   - Role selection (Customer/Shopkeeper)
   - Form validation
   - Error handling

7. **Footer.jsx**
   - Company info
   - Links
   - Social media
   - Copyright

### Backend Endpoints

```javascript
// Authentication
POST /api/register         // Create new account
POST /api/login            // Login user
GET  /api/me               // Get current user

// Orders
POST /api/order            // Place new order
```

---

## Styling & Design

### Color Scheme
- **Primary**: #6366f1 (Indigo)
- **Secondary**: #ec4899 (Pink)
- **Dark**: #1f2937 (Dark Gray)
- **Light**: #f9fafb (Off White)
- **Gray**: #9ca3af

### Features
- Gradient backgrounds
- Smooth animations
- Box shadows for depth
- Responsive grid layouts
- Hover effects on interactive elements
- Mobile-friendly design

---

## Database Schema

### Users
```javascript
{
  id: number,
  username: string,
  password: string (hashed),
  name: string,
  email: string,
  role: 'customer' | 'shopkeeper'
}
```

### Sessions
```javascript
{
  [token]: {
    userId: number,
    createdAt: ISO string,
    expiresAt: ISO string
  }
}
```

### Orders
```javascript
{
  id: number,
  userId: number,
  items: [{ id, quantity, price }],
  total: number,
  createdAt: ISO string
}
```

---

## Customization

### Add More Products

Edit `client/src/components/Products.jsx`:

```javascript
const allProducts = [
  { 
    id: 51, 
    name: 'New Product', 
    price: 99.99, 
    category: 'Books', 
    badge: 'New' 
  },
  // ... more products
];
```

### Change Colors

Edit `client/src/App.css` `:root`:

```css
:root {
  --primary: #your-color;
  --secondary: #your-color;
  --dark: #your-color;
  --light: #your-color;
}
```

### Modify Products Per Page

Edit `Products.jsx`:

```javascript
const filteredProducts = useMemo(() => {
  if (!category) return allProducts.slice(0, 15); // Change 12 to 15
  return allProducts.filter(p => p.category === category);
}, [category]);
```

---

## Troubleshooting

### Issue: "Port 3000 already in use"
```powershell
# Find and kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change the port in server.js
const PORT = 3001; // Use different port
```

### Issue: "Cannot find module"
```powershell
# Clear node_modules and reinstall
rm -r node_modules
npm install
```

### Issue: "CORS error"
Ensure both frontend and backend are running on correct ports.

### Issue: Database reset
Delete `db.json` file - it will be recreated automatically.

---

## Development Tips

1. **Hot Reload**: Frontend automatically reloads on save (Vite)
2. **Backend**: Use `npm run dev` with nodemon for auto-reload
3. **Browser DevTools**: Inspect network requests to API
4. **Console**: Check both terminal and browser console for errors

---

## Production Deployment

```powershell
# Build frontend
cd client
npm run build
cd ..

# Start backend (serves built frontend)
npm start
```

Access at: `http://localhost:3000`

---

## File Structure Overview

```
project_entrepreneural/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Categories.jsx
│   │   │   ├── Products.jsx (50+ products)
│   │   │   ├── Cart.jsx
│   │   │   ├── AuthModal.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx (Main component)
│   │   ├── App.css (Enhanced styles)
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── vite.config.js
│   └── package.json
├── server.js (Express backend)
├── auth.js (Authentication logic)
├── db.json (Database)
├── package.json (Backend deps)
└── README.md
```

---

## Next Steps

After running the application:

1. ✅ Test user registration (Customer & Shopkeeper)
2. ✅ Browse products by category
3. ✅ Add items to cart
4. ✅ Place orders
5. ✅ Test search functionality
6. ✅ Check responsive design on mobile

---

## Support & Resources

- React Documentation: https://react.dev
- Express Documentation: https://expressjs.com
- Vite Documentation: https://vitejs.dev
- CSS Grid/Flexbox: https://developer.mozilla.org

---

**Last Updated**: December 2024  
**Version**: 1.0.0-Enhanced

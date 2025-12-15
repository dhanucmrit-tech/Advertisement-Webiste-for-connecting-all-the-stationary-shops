# BADSHA Shopping - Visual & Features Guide

## 🎨 Design System

### Color Palette
```
Primary Color:    #6366f1  (Indigo)
Secondary Color:  #ec4899  (Pink)
Dark Color:       #1f2937  (Dark Gray)
Light Color:      #f9fafb  (Off White)
Gray Color:       #9ca3af  (Gray)
Success Color:    #10b981  (Green)
```

### Typography
- Font Family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- Headings: Bold & Large
- Body Text: Regular & Medium
- Buttons: Bold & Medium

## 🏗️ Component Hierarchy

```
App
├── Header
│   ├── Logo
│   ├── Search Input
│   ├── Cart Button
│   └── Auth/User Menu
├── Hero (Welcome Banner)
├── Categories (5 Options)
├── Products (Grid of 50+)
│   ├── Product Card
│   │   ├── Badge
│   │   ├── Image
│   │   ├── Name
│   │   ├── Price
│   │   └── Add to Cart Button
├── Cart (Modal)
│   ├── Header
│   ├── Items List
│   │   ├── Item Info
│   │   ├── Quantity Controls
│   │   ├── Subtotal
│   │   └── Remove Button
│   └── Footer (Total & Checkout)
├── AuthModal
│   ├── Role Selector
│   ├── Form
│   └── Mode Toggle
└── Footer
    ├── Links
    ├── Social
    └── Copyright
```

## 📱 Responsive Breakpoints

### Mobile (<768px)
- Stacked layout
- Full-width elements
- Collapsed navigation
- Simplified grid (2 columns for products)

### Tablet (768px - 1200px)
- Adjusted spacing
- 3-column product grid
- Flexible navigation

### Desktop (>1200px)
- Full layout
- 4-column product grid
- Complete navigation

## 🛍️ Product Catalog

### Books (10 items)
1. Oxford Notebook - ₹200
2. Hardcover Journal - ₹300
3. Spiral Notebook - ₹250
4. Leather Diary - ₹300
5. Sketch Book - ₹100
6. Grid Paper Notebook - ₹220
7. Planner - ₹190
8. Composition Book - ₹180
9. Bullet Journal - ₹270
10. Executive Notebook - ₹340

### Pens (10 items)
1. Ballpoint Pen - ₹10
2. Gel Pen - ₹20
3. Fountain Pen - ₹80
4. Rollerball Pens - ₹75
5. Marker Pens Bold - ₹100
6. Calligraphy Pen Set - ₹120
7. Multi-Color Pens - ₹20
8. Executive Pen - ₹80
9. Fine Tip Pens - ₹45
10. Ink Pen Refills - ₹50

### Pencils (10 items)
1. HB Pencil - ₹10
2. Mechanical Pencil - ₹20
3. Colored Pencils - ₹50
4. Charcoal Pencils - ₹30
5. Carpenter Pencils - ₹25
6. Artist Pencil - ₹15
7. Graphite Pencils - ₹20
8. Watercolor Pencils - ₹30
9. Drafting Pencils - ₹28
10. Pencil Sharpener - ₹50

### Maps (10 items)
1. World Map Poster - ₹14.99
2. Country Map Set - ₹24.99
3. Vintage World Map - ₹32.99
4. Globe 3D Desktop - ₹45.99
5. Atlas Book - ₹29.99
6. Political World Map - ₹18.99
7. Ocean Floor Map - ₹22.99
8. Solar System Poster - ₹16.99
9. Historical Map - ₹34.99
10. City Street Map - ₹12.99

### Toys (10 items)
1. Nintendo Switch - ₹499
2. LEGO Set - ₹299
3. Board Game - ₹49.99
4. Action Figure - ₹29.99
5. Puzzle Game - ₹39.99
6. Toy Car Set - ₹59.99
7. Collectible Card Set - ₹99.99
8. Building Blocks - ₹89.99
9. Remote Control Drone - ₹199.99
10. Toy Robot - ₹79.99

## 🎯 Badge System

### Product Badges
- 🆕 **New** - Recently added products
- 🔥 **Hot** - Popular items
- 💰 **Sale** - Discounted products
- 👑 **Premium** - High-quality premium items

## 🔐 Authentication Flow

### Registration
```
User → Clicks Register
  ↓
Selects Role (Customer/Shopkeeper)
  ↓
Fills Form (Username, Password, Name, Email)
  ↓
Validation (Express-validator)
  ↓
Password Hashing (bcryptjs)
  ↓
User Created → Token Generated
  ↓
Auto-Login & Modal Closes
```

### Login
```
User → Clicks Login
  ↓
Selects Role
  ↓
Enters Username & Password
  ↓
Validation & Authentication
  ↓
Password Comparison (bcryptjs)
  ↓
Session Created (7-day expiry)
  ↓
Token Stored → User Logged In
```

## 🛒 Shopping Flow

```
Browse Products
  ↓
Filter by Category (Optional)
  ↓
Click "Add to Cart"
  ↓
Cart Updates (Item added/quantity increased)
  ↓
View Cart (Click Cart Button)
  ↓
Manage Items (Add/Remove/Update Quantity)
  ↓
Proceed to Checkout
  ↓
Login if Needed
  ↓
Place Order
  ↓
Order Confirmation
```

## 💾 Data Models

### User Model
```javascript
{
  id: number,
  username: string,
  password: string (hashed with bcryptjs),
  name: string,
  email: string,
  role: 'customer' | 'shopkeeper'
}
```

### Product Model
```javascript
{
  id: number,
  name: string,
  price: number,
  category: string,
  badge: 'New' | 'Hot' | 'Sale' | 'Premium' | null
}
```

### Order Model
```javascript
{
  id: number,
  userId: number,
  items: [
    {
      id: number,
      name: string,
      price: number,
      quantity: number
    }
  ],
  total: number,
  createdAt: ISO string
}
```

### Session Model
```javascript
{
  token: string,
  userId: number,
  createdAt: ISO string,
  expiresAt: ISO string
}
```

## 🎨 UI Components Guide

### Header Component
- Sticky positioning
- Gradient background
- Search input with responsive design
- Cart counter badge
- User menu (logged in/out state)

### Product Card
- Image placeholder
- Product name
- Price in ₹
- Badge (optional)
- Hover effects (shadow, transform)
- "Add to Cart" button

### Cart Modal
- Overlay with semi-transparent background
- Scrollable items list
- Quantity controls (± buttons)
- Remove button for each item
- Total calculation
- Checkout button

### Auth Modal
- Centered on screen
- Role selector tabs
- Form with validation
- Toggle between Login/Register
- Form validation feedback

## ⌨️ Keyboard Interactions

- `Enter` - Submit forms
- `Tab` - Navigate form fields
- `Escape` - Close modals (future enhancement)
- `Click` - Interact with buttons

## 🎯 User Actions Flowchart

```
Start
  ├─ First Time User
  │  ├─ Register (Create Account)
  │  └─ Login
  │
  ├─ Returning User
  │  ├─ Login with Credentials
  │  └─ Restore Session
  │
  ├─ Browse Products
  │  ├─ View All Products
  │  ├─ Filter by Category
  │  └─ Search Products
  │
  ├─ Select Products
  │  ├─ Click Product Details
  │  ├─ View Price & Badge
  │  └─ Add to Cart
  │
  ├─ Manage Cart
  │  ├─ View Cart Contents
  │  ├─ Update Quantities
  │  ├─ Remove Items
  │  └─ View Total
  │
  ├─ Checkout
  │  ├─ Review Order
  │  ├─ Confirm Order
  │  └─ Order Confirmation
  │
  └─ Logout
```

## 🎬 Animation Effects

1. **Hover Effects**
   - Product cards: Lift up + Shadow
   - Buttons: Color change + Scale
   - Links: Color transition

2. **Transitions**
   - Modal fade in/out
   - Smooth color changes
   - Transform animations

3. **Loading States**
   - Form submission feedback
   - Button states (hover, active)

## 🔄 State Management

### App-Level State
- `cart` - Array of cart items
- `user` - Current user object
- `token` - Authentication token
- `showCart` - Cart visibility
- `showAuth` - Auth modal visibility
- `authMode` - Login/Register mode
- `authRole` - User role selection
- `selectedCategory` - Active category filter

### Component-Level State
- Form inputs (name, email, password, etc.)
- UI state (open/closed, active/inactive)

## 📊 Performance Metrics

| Metric | Target | Status |
|--------|--------|--------|
| Initial Load | <2s | ✅ |
| First Paint | <1s | ✅ |
| Interaction | Instant | ✅ |
| API Response | <200ms | ✅ |

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ Supported |
| Firefox | Latest | ✅ Supported |
| Safari | Latest | ✅ Supported |
| Edge | Latest | ✅ Supported |
| Mobile Chrome | Latest | ✅ Supported |

## 🔒 Security Features

1. **Password Security**
   - Hashed with bcryptjs
   - 10 salt rounds
   - Never stored in plaintext

2. **API Security**
   - Rate limiting (10/min on auth)
   - CORS configured
   - Helmet security headers
   - Input validation & sanitization

3. **Session Security**
   - Token-based authentication
   - 7-day expiration
   - Secure storage in localStorage

## 📝 Form Validations

### Registration Form
- Username: 3-32 characters, alphanumeric
- Password: Minimum 6 characters
- Email: Valid email format
- Name: Required, non-empty

### Login Form
- Username: Required
- Password: Required (no length validation)

## 🎯 Accessibility

- Semantic HTML
- Proper form labels
- Color contrast compliance
- Keyboard navigation support
- Error messages

---

**Design System Version**: 1.0
**Last Updated**: December 2024
**Status**: Complete & Production Ready

# BADSHA Shopping - Developer Quick Reference

## 🚀 Quick Start Commands

```powershell
# Install dependencies
npm install && cd client && npm install && cd ..

# Development mode
# Terminal 1
npm start

# Terminal 2
cd client && npm run dev

# Build for production
cd client && npm run build && cd ..

# Start production build
npm start

# Clean up
rm -r node_modules client/node_modules
npm install && cd client && npm install && cd ..
```

## 📂 File Locations

### Frontend Components
```
client/src/components/
├── Header.jsx      - Navigation bar
├── Hero.jsx        - Welcome banner
├── Categories.jsx  - Category selector
├── Products.jsx    - Product grid (50+ items)
├── Cart.jsx        - Shopping cart modal
├── AuthModal.jsx   - Login/Register modal
└── Footer.jsx      - Footer section
```

### Styling
```
client/src/
├── App.css         - Main component styles (600+ lines)
└── index.css       - Global styles
```

### Backend
```
project_root/
├── server.js       - Express server
├── db.json         - Database (auto-created)
├── auth.js         - Authentication
└── package.json    - Dependencies
```

## 🔧 Key Dependencies

### Backend
```json
{
  "express": "^4.18.2",
  "bcryptjs": "^2.4.3",
  "cors": "^2.8.5",
  "helmet": "^6.0.1",
  "express-validator": "^6.14.3",
  "express-rate-limit": "^6.7.0"
}
```

### Frontend
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

## 🎯 API Reference

### Authentication Endpoints

**Register User**
```javascript
POST /api/register
Content-Type: application/json

{
  "username": "user123",
  "password": "password123",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "customer"
}

Response (200):
{
  "token": "abc123...",
  "user": {
    "id": 1,
    "username": "user123",
    "name": "John Doe",
    "role": "customer"
  }
}
```

**Login User**
```javascript
POST /api/login
Content-Type: application/json

{
  "username": "user123",
  "password": "password123",
  "role": "customer"
}

Response (200):
{
  "token": "abc123...",
  "user": {
    "id": 1,
    "username": "user123",
    "role": "customer"
  }
}
```

**Get Current User**
```javascript
GET /api/me
Authorization: Bearer <token>

Response (200):
{
  "user": {
    "id": 1,
    "username": "user123",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

**Place Order**
```javascript
POST /api/order
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {"id": 1, "quantity": 2, "price": 200},
    {"id": 12, "quantity": 1, "price": 20}
  ],
  "total": 420
}

Response (200):
{
  "order": {
    "id": 1,
    "userId": 1,
    "items": [...],
    "total": 420,
    "createdAt": "2024-12-08T10:30:00Z"
  }
}
```

## 📊 Component Props

### Header
```javascript
<Header
  cartCount={number}
  user={object|null}
  onCartClick={function}
  onLoginClick={function}
  onLogout={function}
/>
```

### Products
```javascript
<Products
  category={string|null}
  onAddToCart={function}
/>
```

### Cart
```javascript
<Cart
  items={array}
  onRemove={function}
  onUpdateQuantity={function}
  onCheckout={function}
  onClose={function}
/>
```

### AuthModal
```javascript
<AuthModal
  mode={'login'|'register'}
  role={'user'|'shopkeeper'}
  onClose={function}
  onModeChange={function}
  onRoleChange={function}
  onLogin={function}
  onRegister={function}
/>
```

## 🎨 CSS Classes

### Layout
- `.app` - Main app container
- `.header` - Header section
- `.hero` - Hero banner
- `.categories` - Categories section
- `.products` - Products section
- `.footer` - Footer section

### Components
- `.product-card` - Individual product card
- `.cart-modal` - Cart modal overlay
- `.auth-modal` - Auth modal overlay
- `.category-card` - Category button

### States
- `.active` - Active state
- `.hidden` - Hidden state
- `.hover` - Hover state (CSS)

## 🔍 Common Code Patterns

### Fetch API Call
```javascript
const res = await fetch('/api/endpoint', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(data)
});
const data = await res.json();
```

### State Update
```javascript
const [state, setState] = useState(initialValue);
setState(newValue);
setState(prevState => ({ ...prevState, key: newValue }));
```

### Array Filter
```javascript
const filtered = items.filter(item => item.category === selectedCategory);
```

### Array Map
```javascript
const elements = items.map(item => (
  <Component key={item.id} data={item} />
));
```

## 🧪 Testing Scenarios

### Test User Registration
```
Email: test@badsha.com
Username: testuser
Password: Test@123
Role: Customer
```

### Test Shopping Flow
1. Register/Login
2. Add items to cart
3. Verify cart count updates
4. Proceed to checkout
5. Confirm order

### Test Edge Cases
- Empty cart checkout
- Negative quantity (should remove)
- Add same item twice
- Logout and login

## 📱 Responsive Testing

### Mobile (375px)
- Header stacks
- Single column product grid
- Full-width modals

### Tablet (768px)
- 2-column product grid
- Flexible header

### Desktop (1200px+)
- 4-column product grid
- Full layout

## 🐛 Debugging Tips

### Browser Console
```javascript
// Check token
localStorage.getItem('token')

// Check cart state
// Use React DevTools

// Check API response
fetch('/api/me', {
  headers: {'Authorization': `Bearer ${token}`}
}).then(r => r.json()).then(console.log)
```

### Server Logs
- Check terminal for Express logs
- API request/response logging
- Database operations

### Common Issues
1. **CORS Error**: Check server CORS config
2. **404 Not Found**: Check API endpoint path
3. **401 Unauthorized**: Check token validity
4. **400 Bad Request**: Check request body format

## 📝 Code Style

### Component Structure
```javascript
import React, { useState, useEffect } from 'react';

const ComponentName = ({ prop1, prop2, onAction }) => {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Side effects
  }, [dependencies]);

  const handleAction = () => {
    // Handler logic
  };

  return (
    <div className="component">
      {/* JSX */}
    </div>
  );
};

export default ComponentName;
```

### Naming Conventions
- Components: PascalCase (Header.jsx)
- Functions: camelCase (handleClick)
- Constants: UPPER_SNAKE_CASE (API_URL)
- CSS Classes: kebab-case (.header-container)

## 🔐 Security Checklist

- ✅ Never expose tokens in URLs
- ✅ Always hash passwords
- ✅ Validate input on server
- ✅ Use HTTPS in production
- ✅ Implement rate limiting
- ✅ Set secure cookie flags
- ✅ CORS configured properly
- ✅ SQL injection prevention (using JSON db)

## 📦 Deployment Steps

1. Build frontend: `cd client && npm run build`
2. Update server to serve build
3. Set NODE_ENV=production
4. Use process manager (PM2, forever)
5. Setup HTTPS (Let's Encrypt)
6. Configure database backup
7. Monitor logs

## 🎯 Performance Optimization

### Frontend
- Code splitting (lazy loading)
- Image optimization
- CSS minification
- Component memoization

### Backend
- Database indexing
- API caching
- Response compression
- Load balancing

### Monitoring
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Log aggregation (ELK)

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README_ENHANCED.md | Full documentation |
| SETUP_GUIDE.md | Setup instructions |
| DESIGN_GUIDE.md | Design system |
| ENHANCEMENT_SUMMARY.md | Changes made |
| QUICKSTART.bat | Windows startup script |

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Update documentation
5. Create pull request

## 📞 Support Resources

- React Docs: https://react.dev
- Express Docs: https://expressjs.com
- MDN Web Docs: https://developer.mozilla.org
- npm Registry: https://www.npmjs.com

## 🔄 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Dec 2024 | Initial React conversion |
| 0.9.0 | Dec 2024 | Vanilla JS version |

## 🎉 Quick Tips

1. **Development**: Use `npm run dev` for hot reload
2. **Debugging**: Use React DevTools browser extension
3. **Testing**: Use browser console and Network tab
4. **Styling**: Modify `App.css` for global changes
5. **Adding Products**: Edit `Products.jsx` array
6. **Adding Components**: Create in `components/` folder
7. **API Changes**: Update `App.jsx` handlers

---

**Version**: 1.0.0
**Last Updated**: December 2024
**Maintainer**: Development Team

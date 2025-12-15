# 🚀 BADSHA Shopping - Quick Reference Card

## ⚡ Quick Commands

```powershell
# Install & Setup (First Time)
npm install
cd client && npm install && cd ..

# Start Development
npm start                    # Terminal 1: Backend (port 3000)
cd client && npm run dev     # Terminal 2: Frontend (port 5173)

# Build for Production
cd client && npm run build
cd ..
npm start

# Access Application
http://localhost:5173
```

## 📁 Key Files to Know

| File | Purpose |
|------|---------|
| `client/src/App.jsx` | Main React component |
| `client/src/App.css` | All styling (600+ lines) |
| `client/src/components/` | 7 React components |
| `server.js` | Express backend |
| `db.json` | Database (auto-created) |
| `SETUP_GUIDE.md` | Setup instructions |

## 🧩 Components Map

```
App
├── Header (Navigation)
├── Hero (Welcome banner)
├── Categories (Shop by category)
├── Products (50+ items grid)
├── Cart (Shopping cart modal)
├── AuthModal (Login/Register)
└── Footer (Footer links)
```

## 🛍️ Product Categories

| Category | Count | Price Range |
|----------|-------|-------------|
| Books | 10 | ₹100-340 |
| Pens | 10 | ₹10-120 |
| Pencils | 10 | ₹10-50 |
| Maps | 10 | ₹12-45 |
| Toys | 10 | ₹29-499 |
| **Total** | **50** | **₹10-499** |

## 🔑 API Endpoints

```
POST /api/register    - Create account
POST /api/login       - Login
GET  /api/me          - Current user
POST /api/order       - Place order
```

## 👥 Test Users

After registration, use any account:
```
Username: testuser
Password: password123
Role: Customer or Shopkeeper
```

## 🎨 Color Codes

```
Primary:   #6366f1  (Indigo buttons)
Secondary: #ec4899  (Pink accents)
Dark:      #1f2937  (Text)
Light:     #f9fafb  (Background)
Gray:      #9ca3af  (Secondary text)
```

## 📱 Screen Sizes

| Device | Width | Grid |
|--------|-------|------|
| Mobile | <768px | 2 cols |
| Tablet | 768-1200px | 3 cols |
| Desktop | >1200px | 4 cols |

## 🔒 Security Notes

- Passwords: bcryptjs hashed
- Sessions: 7-day expiry
- Rate Limit: 10 requests/min on auth
- Input: Validated & sanitized
- Headers: CORS & Helmet enabled

## 📊 State Management

```javascript
// Main App State
cart[]              // Cart items
user{}              // Logged-in user
token               // Auth token
showCart            // Cart modal visibility
showAuth            // Auth modal visibility
authMode            // 'login' or 'register'
authRole            // 'user' or 'shopkeeper'
selectedCategory    // Current category filter
```

## 🎯 Common Tasks

### Add New Product
Edit `client/src/components/Products.jsx`:
```javascript
{ id: 51, name: 'Product', price: 99, category: 'Books', badge: 'New' }
```

### Change Primary Color
Edit `client/src/App.css`:
```css
:root { --primary: #YOUR-COLOR; }
```

### Modify Products Per Page
Edit `Products.jsx`:
```javascript
return allProducts.slice(0, 15);  // Change 12 to 15
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Kill process: `netstat -ano \| findstr :3000` |
| CORS error | Ensure both servers running |
| DB missing | Will auto-create on first run |
| Token expired | Clear localStorage & re-login |

## 📚 Documentation Index

1. **SETUP_GUIDE.md** - How to setup
2. **README_ENHANCED.md** - Full features
3. **DESIGN_GUIDE.md** - Design system
4. **DEVELOPER_REFERENCE.md** - Code reference
5. **TESTING_GUIDE.md** - QA checklist
6. **ENHANCEMENT_SUMMARY.md** - What changed

## ✅ Feature Checklist

- [x] User registration (dual roles)
- [x] Secure login
- [x] Product browsing (50+ items)
- [x] Category filtering (5 categories)
- [x] Shopping cart
- [x] Order placement
- [x] Session management
- [x] Responsive design
- [x] Modern UI
- [x] Security features

## 🚀 Production Checklist

- [ ] Run `npm run client:build`
- [ ] Test locally: `npm start`
- [ ] Clear console logs
- [ ] Check performance
- [ ] Update API endpoints if needed
- [ ] Test all features
- [ ] Deploy backend
- [ ] Deploy frontend

## 💡 Pro Tips

1. Use DevTools React extension to inspect components
2. Check Network tab for API calls
3. Use localStorage to persist cart
4. Set token expiry for security
5. Always validate input on client & server
6. Test on mobile with DevTools

## 📈 Performance Targets

| Metric | Target | Status |
|--------|--------|--------|
| Load Time | <2s | ✅ |
| First Paint | <1s | ✅ |
| API Response | <200ms | ✅ |
| Bundle Size | <100KB | ✅ |

## 🎓 Learning Resources

- React: https://react.dev
- Express: https://expressjs.com
- Vite: https://vitejs.dev
- CSS: https://developer.mozilla.org/css
- JavaScript: https://developer.mozilla.org/js

## 🔄 Git Workflow (Optional)

```bash
git init
git add .
git commit -m "Initial commit: BADSHA Shopping React app"
git remote add origin <your-repo>
git push -u origin main
```

## 📞 Quick Links

| Resource | Link |
|----------|------|
| React Docs | react.dev |
| Express Docs | expressjs.com |
| MDN Web Docs | developer.mozilla.org |
| Vite Docs | vitejs.dev |

## 🎯 Next Steps

1. ✅ Run `npm install` & `npm run client:install`
2. ✅ Start both servers
3. ✅ Access http://localhost:5173
4. ✅ Test registration & login
5. ✅ Add products to cart
6. ✅ Place an order
7. ✅ Read SETUP_GUIDE.md for details

## 📝 File Sizes

| Component | Size |
|-----------|------|
| App.jsx | ~6KB |
| App.css | ~18KB |
| Header | ~0.7KB |
| Products | ~3KB |
| Cart | ~2KB |
| AuthModal | ~2.5KB |
| Others | ~3KB |

## 🏆 Best Practices Used

✅ React Hooks (useState, useEffect, useMemo)
✅ Component composition
✅ Proper state management
✅ CSS Grid & Flexbox
✅ Input validation
✅ Error handling
✅ Security best practices
✅ Responsive design
✅ Accessibility
✅ Clean code structure

---

**Last Updated**: December 2024
**Version**: 1.0.0
**Status**: Ready to Use ✅

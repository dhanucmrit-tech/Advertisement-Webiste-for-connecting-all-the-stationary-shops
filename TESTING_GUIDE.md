# BADSHA Shopping - Testing & QA Guide

## 🧪 Manual Testing Checklist

### Pre-Testing Setup
- [ ] Backend running on port 3000
- [ ] Frontend running on port 5173
- [ ] Fresh browser (no cached data)
- [ ] Console open for error checking

## 👤 User Registration Tests

### Test 1: Customer Registration
```
Steps:
1. Click "Login / Register" button
2. Verify "Customer" role is selected
3. Click "Register here" link
4. Fill form:
   - Username: testuser1
   - Password: password123
   - Full Name: John Doe
   - Email: john@example.com
5. Click "Register" button

Expected:
✓ No validation errors
✓ Modal closes
✓ Welcome message shows "John Doe"
✓ Token stored in localStorage
```

### Test 2: Shopkeeper Registration
```
Steps:
1. Click "Login / Register" button
2. Click "Shopkeeper" button
3. Click "Register here"
4. Fill form:
   - Username: shopkeeper1
   - Password: shop123456
   - Shop Name: My Shop
   - Email: shop@example.com
5. Click "Register"

Expected:
✓ Registration successful
✓ Welcome message shows "My Shop"
✓ Role stored as 'shopkeeper'
```

### Test 3: Registration Validation
```
Test Invalid Username (too short):
- Username: ab (only 2 chars)
Expected: Error message "username must be 3-32 chars"

Test Invalid Password (too short):
- Password: 12345 (only 5 chars)
Expected: Error message "password must be at least 6 chars"

Test Invalid Email:
- Email: notanemail
Expected: Error message "email is invalid"
```

## 🔑 Login Tests

### Test 4: Valid Login
```
Prerequisites: Created account with username "testuser1"
Steps:
1. Click "Login / Register"
2. Ensure "Customer" selected
3. Enter username: testuser1
4. Enter password: password123
5. Click "Login"

Expected:
✓ Modal closes
✓ User menu shows "Welcome, testuser1!"
✓ Logout button appears
✓ Token stored in localStorage
```

### Test 5: Invalid Credentials
```
Steps:
1. Click "Login / Register"
2. Enter username: testuser1
3. Enter password: wrongpassword
4. Click "Login"

Expected:
✓ Alert: "Login failed: invalid credentials"
✓ Modal stays open
✓ Form retains values
```

### Test 6: Non-existent User
```
Steps:
1. Click "Login / Register"
2. Enter username: nonexistent
3. Enter password: anypassword
4. Click "Login"

Expected:
✓ Alert: "Login failed: invalid credentials"
✓ Modal stays open
```

## 🛍️ Product Browsing Tests

### Test 7: View All Products
```
Steps:
1. Load homepage
2. Scroll to "Trending Products" section

Expected:
✓ 12 products displayed in 4-column grid
✓ All products have:
  - Product image (emoji)
  - Product name
  - Price in ₹
  - Badge (if applicable)
  - "Add to Cart" button
```

### Test 8: Filter by Category
```
Steps:
1. Scroll to "Shop by Category" section
2. Click "Books" category

Expected:
✓ Section title changes to "Books Products"
✓ Grid shows only Books (10 items)
✓ All prices are ₹ formatted
✓ Oxford Notebook (₹200) is visible

Test other categories:
- Pens (10 items)
- Pencil (10 items)
- Maps (10 items)
- Toys (10 items)
```

### Test 9: Product Badge Display
```
Steps:
1. View Products section
2. Look for product badges

Expected badges visible:
- 🆕 "New" badge (blue/pink)
- 🔥 "Hot" badge (red/orange)
- 💰 "Sale" badge (yellow)
- 👑 "Premium" badge (gold)
- No badge for regular items

Verify badge positioning: top-right corner of card
```

## 🛒 Shopping Cart Tests

### Test 10: Add Single Item to Cart
```
Steps:
1. Find "Oxford Notebook" (₹200)
2. Click "Add to Cart"
3. Check cart count in header

Expected:
✓ Cart count changes from 0 to 1
✓ Button shows "🛒 Cart (1)"
✓ Item added to internal cart
```

### Test 11: Add Multiple Items
```
Steps:
1. Add "Oxford Notebook" ✓
2. Add "Ballpoint Pen" ✓
3. Add "HB Pencil" ✓
4. Check cart count

Expected:
✓ Cart count shows "3"
✓ All three items in cart
```

### Test 12: Add Duplicate Item
```
Steps:
1. Add "Oxford Notebook" to cart
2. Click "Add to Cart" again for same item
3. View cart

Expected:
✓ Quantity increases to 2
✓ Item not duplicated in list
✓ Price shows correctly (₹200 x 2)
```

### Test 13: View Cart Contents
```
Steps:
1. Add items to cart
2. Click cart button (🛒 Cart)

Expected:
✓ Cart modal opens
✓ Shows all items with:
  - Item name
  - Price
  - Quantity controls (- and +)
  - Subtotal
  - Remove button (🗑️)
✓ Shows total at bottom
✓ "Proceed to Checkout" button visible
```

### Test 14: Manage Cart Quantities
```
Steps:
1. Open cart modal
2. Find item quantity controls
3. Click "+" to increase quantity
4. Observe subtotal updates

Expected:
✓ Quantity increases
✓ Subtotal updates (₹200 → ₹400 for 2 items)
✓ Total recalculates
✓ Cart count updates

Test decrease:
1. Click "-" button
Expected: Quantity decreases, totals update
```

### Test 15: Remove Item from Cart
```
Steps:
1. Open cart
2. Find item to remove
3. Click "🗑️" (remove) button

Expected:
✓ Item removed from cart
✓ Total recalculates
✓ Cart count updates
✓ If last item, "empty cart" message shows
```

### Test 16: Empty Cart State
```
Steps:
1. Remove all items from cart
2. View cart modal

Expected:
✓ Message: "Your cart is empty"
✓ No items listed
✓ No checkout button
✓ Can close and continue shopping
```

## 💳 Checkout Tests

### Test 17: Checkout Not Logged In
```
Steps:
1. Add items to cart (logged out)
2. Click "Proceed to Checkout"

Expected:
✓ Alert: "Please login to checkout"
✓ Login modal opens automatically
✓ Can login and proceed
```

### Test 18: Checkout with Empty Cart
```
Steps:
1. Login
2. Ensure cart is empty
3. Try to checkout (open cart, no items)

Expected:
✓ "Proceed to Checkout" button not visible
OR if clicked:
✓ Alert: "Cart is empty"
```

### Test 19: Successful Checkout
```
Prerequisites: Logged in, items in cart
Steps:
1. Click cart button
2. Click "Proceed to Checkout"
3. Verify order details

Expected:
✓ Alert: "Order placed successfully! Order ID: X"
✓ Cart clears
✓ Cart modal closes
✓ Cart count resets to 0
```

### Test 20: Order Storage
```
Steps:
1. Place order
2. Check database (db.json)
3. Look for order in "orders" array

Expected:
✓ Order exists with correct structure:
  {
    id: number,
    userId: number,
    items: [...],
    total: number,
    createdAt: ISO string
  }
✓ Items list matches cart
✓ Total is correct
```

## 👤 User Authentication Tests

### Test 21: Session Persistence
```
Steps:
1. Login to account
2. Refresh page (F5)
3. Check user status

Expected:
✓ User still logged in
✓ Token restored from localStorage
✓ User info displayed in header
```

### Test 22: Logout
```
Steps:
1. Login to account
2. Click "Logout" button

Expected:
✓ User logged out
✓ Button changes to "Login / Register"
✓ Cart clears
✓ Token removed from localStorage
```

### Test 23: Role Switching
```
Steps:
1. Register as Customer
2. Logout
3. Register as Shopkeeper
4. Check role in database

Expected:
✓ Can create accounts with different roles
✓ Role stored correctly
✓ Can login as either role
```

## 📱 Responsive Design Tests

### Test 24: Desktop View (>1200px)
```
Browser: Chrome, full screen
Expected:
✓ 4-column product grid
✓ Full header with search visible
✓ 5-column category grid
✓ Cart modal centered
✓ All content readable
```

### Test 25: Tablet View (768px-1200px)
```
Browser DevTools: iPad (768x1024)
Expected:
✓ 3-column product grid
✓ Header layout adjusted
✓ 3-column category grid
✓ Proper spacing maintained
✓ Modal responsive
```

### Test 26: Mobile View (<768px)
```
Browser DevTools: iPhone SE (375x667)
Expected:
✓ 2-column product grid
✓ Stacked header (search below nav)
✓ 2-column category grid
✓ Full-width cart modal
✓ Touch-friendly button sizes
✓ No horizontal scroll
```

## 🎨 UI/UX Tests

### Test 27: Color & Design
```
Check elements:
✓ Header: Gradient (Indigo → Pink)
✓ Buttons: Blue background with hover
✓ Product cards: White with shadows
✓ Badges: Correct colors (New=Blue, Hot=Red, etc.)
✓ Footer: Dark background
```

### Test 28: Hover Effects
```
Test on desktop:
✓ Product card lifts on hover
✓ Button color changes on hover
✓ Links underline on hover
✓ Smooth transitions (0.3s)
```

### Test 29: Form Validation Feedback
```
Steps:
1. Try to register with short username
2. Observe form feedback

Expected:
✓ Clear error messages
✓ Form highlights invalid field
✓ User can correct and resubmit
```

## 🔒 Security Tests

### Test 30: Password Hashing
```
Steps:
1. Register with password "test123"
2. Check database (db.json)
3. Search for "test123"

Expected:
✓ Password NOT visible in plain text
✓ Password is hashed (bcryptjs)
✓ Different hash each time (due to salt)
```

### Test 31: Token Security
```
Steps:
1. Login
2. Open DevTools → Storage → localStorage
3. Copy token and clear localStorage
4. Refresh page

Expected:
✓ User logged out (token removed)
✓ Can't use old token manually
✓ Must login again
```

### Test 32: CORS Validation
```
Steps:
1. Check Network tab in DevTools
2. Make API request

Expected:
✓ CORS headers present
✓ Request allowed from localhost:5173
✓ No CORS errors in console
```

## 🐛 Error Handling Tests

### Test 33: Server Connection Error
```
Steps:
1. Stop backend server
2. Try to login

Expected:
✓ Error message shown to user
✓ No crash or blank page
✓ Can restart server and retry
```

### Test 34: Invalid API Response
```
Steps:
1. Make request with invalid data
2. Submit malformed form

Expected:
✓ Validation error shown
✓ Clear error message
✓ User knows what to fix
```

## ⚡ Performance Tests

### Test 35: Page Load Time
```
Steps:
1. Open Network tab
2. Refresh page
3. Check load time

Expected:
✓ First paint: <1s
✓ Full load: <2s
```

### Test 36: Component Render
```
Steps:
1. Add product to cart
2. Open DevTools → React DevTools
3. Check render count

Expected:
✓ No unnecessary re-renders
✓ Smooth interactions
✓ No lag on product grid
```

## 📊 Database Tests

### Test 37: Database Persistence
```
Steps:
1. Create account (user1)
2. Place order
3. Restart server
4. Login as user1
5. Check db.json

Expected:
✓ User data persists
✓ Order data persists
✓ All data intact after restart
```

### Test 38: Concurrent Operations
```
Steps:
1. Open app in two browser tabs
2. Add to cart in tab 1
3. Login in tab 2
4. Perform operations simultaneously

Expected:
✓ Data consistent across tabs
✓ No data corruption
✓ Both sessions work independently
```

## Test Report Template

```
Date: ___________
Tester: ___________
Browser: ___________
OS: ___________

Tests Passed: ___ / 38
Tests Failed: ___

Failed Tests:
- Test #___: Description
  Issue: ___________
  Severity: Critical/High/Medium/Low

Notes:
___________________
```

---

**Testing Checklist Status**: 38 Tests  
**Last Updated**: December 2024  
**Version**: 1.0.0

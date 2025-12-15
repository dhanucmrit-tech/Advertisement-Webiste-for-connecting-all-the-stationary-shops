# BADSHA Shopping - Full Stack E-Commerce Application

A modern, full-stack e-commerce application built with React, Express, and Node.js. Features user authentication, product browsing, shopping cart, and order management.

## Features

### 🎯 Core Features
- **User Authentication**: Register and login with secure password hashing
- **Dual Role System**: Customer and Shopkeeper modes
- **Product Catalog**: Browse 50+ products across 5 categories
- **Shopping Cart**: Add/remove items and manage quantities
- **Order Management**: Place orders with order history
- **Session Management**: Token-based authentication with expiry

### 🛒 Product Categories
- Books & Notebooks
- Pens & Writing Tools
- Pencils & Art Supplies
- Maps & Geography
- Toys & Games

### 💻 Technical Features
- RESTful API with Express
- File-based JSON database
- Rate limiting on sensitive endpoints
- Input validation and sanitization
- CORS enabled
- Security headers with Helmet
- Responsive design with modern CSS

## Project Structure

```
project_entrepreneural/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Categories.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── AuthModal.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx           # Main App component
│   │   ├── App.css           # Global styles
│   │   ├── main.jsx          # React entry point
│   │   └── index.css
│   ├── vite.config.js        # Vite configuration
│   └── package.json
├── server.js                 # Express backend
├── db.json                   # Database file
├── package.json              # Backend dependencies
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone/Extract the project**
```bash
cd project_entrepreneural
```

2. **Install backend dependencies**
```bash
npm install
```

3. **Install frontend dependencies**
```bash
npm run client:install
```

## Running the Application

### Development Mode

**Terminal 1 - Start Backend (Port 3000)**
```bash
npm start
# or with auto-reload:
npm run dev
```

**Terminal 2 - Start Frontend (Port 5173)**
```bash
npm run client:dev
```

Access the application at: `http://localhost:5173`

### Production Build

```bash
# Build the frontend
npm run client:build

# Start the backend (will serve the built frontend)
npm start
```

## API Endpoints

### Authentication
- `POST /api/register` - Register new user/shopkeeper
- `POST /api/login` - Login user/shopkeeper
- `GET /api/me` - Get current user info (requires auth token)

### Orders
- `POST /api/order` - Place new order (requires auth token)

## Usage Guide

### For Customers
1. **Register**: Click "Register" and select "Customer" mode
2. **Browse**: Explore products by category or search
3. **Add to Cart**: Click "Add to Cart" on any product
4. **Checkout**: View cart and proceed to checkout
5. **Place Order**: Complete the purchase with order confirmation

### For Shopkeepers
1. **Register**: Select "Shopkeeper" mode during registration
2. **Manage**: (Future feature) Manage your shop and inventory

## Database Structure

### db.json
```json
{
  "users": [],
  "sessions": {},
  "orders": []
}
```

## Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **Rate Limiting**: Max 10 requests per minute on auth endpoints
- **Input Validation**: express-validator for data validation
- **CORS**: Properly configured CORS headers
- **Security Headers**: Helmet middleware for security headers
- **Session Expiry**: Sessions expire after 7 days

## Technologies Used

### Frontend
- React 18.2
- Vite (build tool)
- CSS3 (with modern grid/flexbox)
- Responsive Design

### Backend
- Express.js
- Node.js
- bcryptjs
- express-validator
- express-rate-limit
- Helmet
- CORS

## Environment Variables

Currently uses default configuration. For production:
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)

## Features Coming Soon

- Shopkeeper dashboard
- Product inventory management
- Payment gateway integration
- User profile management
- Order tracking
- Reviews and ratings
- Wishlist functionality
- Advanced search and filtering
- Admin dashboard

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### CORS Issues
Ensure the frontend is making requests to the correct backend URL.

### Database Issues
Delete `db.json` to reset the database.

## Contributing

Contributions are welcome! Please follow the existing code style and add tests for new features.

## License

ISC

## Support

For issues or questions, please create an issue in the project repository.

---

**Version**: 1.0.0  
**Last Updated**: December 2024  
**Built with ❤️ for entrepreneurs**

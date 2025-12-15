# Authentication System Documentation

## Overview

This document provides comprehensive documentation for the BADSHA Shopping authentication system, including setup, API reference, component usage, and testing guidelines.

**Tech Stack:**
- Backend: Express.js with Node.js
- Frontend: React 18.2 with Vite
- Database: JSON file-based (db.json)
- Security: bcryptjs, express-validator, Helmet, CORS, Rate Limiting

---

## Table of Contents

1. [Setup & Configuration](#setup--configuration)
2. [Backend API Reference](#backend-api-reference)
3. [Frontend Integration](#frontend-integration)
4. [Security Features](#security-features)
5. [Testing Guide](#testing-guide)
6. [Environment Variables](#environment-variables)
7. [Troubleshooting](#troubleshooting)

---

## Setup & Configuration

### Prerequisites

- Node.js 14+ installed
- npm or yarn package manager
- Git for version control

### Installation Steps

1. **Clone/Setup Project**
   ```bash
   cd project_entreprenual
   npm install
   cd client
   npm install
   cd ..
   ```

2. **Configure Environment**
   ```bash
   # Copy example to .env
   cp .env.example .env
   
   # Edit .env with your settings (optional for development)
   nano .env
   ```

3. **Start Servers**
   ```bash
   # Terminal 1: Backend
   npm start

   # Terminal 2: Frontend
   npm run client:dev
   ```

4. **Access Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

---

## Backend API Reference

### Authentication Endpoints

#### 1. Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "password": "SecurePass123!",
  "email": "john@example.com",
  "name": "John Doe",
  "role": "user"
}
```

**Response (201 Created):**
```json
{
  "message": "Registration successful. Check your email to verify.",
  "accessToken": "string",
  "refreshToken": "string",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user",
    "emailVerified": false
  }
}
```

**Validation Rules:**
- Username: 3-32 characters, alphanumeric
- Password: 8+ characters, uppercase letter, number
- Email: Valid email format
- Role: "user" or "shopkeeper"

---

#### 2. Verify Email
```http
POST /api/auth/verify-email
Content-Type: application/json

{
  "userId": 1,
  "code": "verification_code_from_email"
}
```

**Response (200 OK):**
```json
{
  "message": "Email verified successfully",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user",
    "emailVerified": true
  }
}
```

**Notes:**
- Verification code expires in 24 hours
- Code is sent to user's email during registration
- In development mode, code appears in console

---

#### 3. Resend Verification Email
```http
POST /api/auth/resend-verification
Content-Type: application/json

{
  "email": "john@example.com"
}
```

**Response (200 OK):**
```json
{
  "message": "Verification code sent to your email"
}
```

**Rate Limit:** 3 requests per hour per email

---

#### 4. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "johndoe",
  "password": "SecurePass123!"
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "accessToken": "string",
  "refreshToken": "string",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user",
    "emailVerified": true
  }
}
```

**Errors:**
- 401: Invalid username or password
- 429: Too many login attempts (rate limited)

---

#### 5. Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "user_refresh_token"
}
```

**Response (200 OK):**
```json
{
  "accessToken": "new_access_token",
  "refreshToken": "new_refresh_token",
  "user": { ... }
}
```

**Notes:**
- Refresh token valid for 30 days
- Use to get new access token when expired
- Returns new refresh token for extended sessions

---

#### 6. Get Current User
```http
GET /api/auth/me
Authorization: Bearer refresh_token
```

**Response (200 OK):**
```json
{
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user",
    "emailVerified": true
  }
}
```

**Errors:**
- 401: Invalid or expired token
- 404: User not found

---

#### 7. Forgot Password
```http
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

**Response (200 OK):**
```json
{
  "message": "If email exists, reset link has been sent"
}
```

**Notes:**
- Doesn't reveal if email exists (security)
- Reset code sent to email, expires in 1 hour
- Rate limited: 3 requests per hour

---

#### 8. Reset Password
```http
POST /api/auth/reset-password
Content-Type: application/json

{
  "userId": 1,
  "code": "reset_code_from_email",
  "password": "NewSecurePass123!"
}
```

**Response (200 OK):**
```json
{
  "message": "Password reset successful"
}
```

**Validation:**
- Password must be 8+ characters
- Must contain uppercase letter
- Must contain number

---

#### 9. Logout
```http
POST /api/auth/logout
Content-Type: application/json

{
  "userId": 1
}
```

**Response (200 OK):**
```json
{
  "message": "Logged out successfully"
}
```

---

## Frontend Integration

### Using the useAuth Hook

```jsx
import { useAuth } from './hooks/useAuth';

function MyComponent() {
  const auth = useAuth();
  
  // State
  const { user, loading, error, accessToken } = auth;
  
  // Methods
  const { 
    register, 
    login, 
    logout, 
    verifyEmail,
    resendVerification,
    forgotPassword,
    resetPassword,
    refreshAccessToken
  } = auth;

  // Register
  const handleRegister = async () => {
    const result = await register(
      'johndoe',
      'SecurePass123!',
      'john@example.com',
      'John Doe',
      'user'
    );
    
    if (result.success) {
      console.log('Registration successful');
    } else {
      console.error('Error:', result.error);
    }
  };

  // Login
  const handleLogin = async () => {
    const result = await login('johndoe', 'SecurePass123!');
    
    if (result.success) {
      console.log('Logged in as:', result.data.user.username);
    } else {
      console.error('Error:', result.error);
    }
  };

  // Verify Email
  const handleVerify = async () => {
    const result = await verifyEmail(user.id, 'verification_code');
    if (result.success) {
      console.log('Email verified');
    }
  };

  // Logout
  const handleLogout = () => {
    auth.logout();
  };

  return (
    <div>
      {user && <p>Welcome, {user.username}!</p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}
```

### Token Management

Tokens are automatically stored in localStorage:
```javascript
// Tokens stored as:
localStorage.getItem('accessToken')      // Current access token
localStorage.getItem('refreshToken')     // Refresh token
```

### Protected Routes

```jsx
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  
  return children;
}
```

---

## Security Features

### 1. Password Hashing
- **Algorithm:** bcryptjs with 10 salt rounds
- **Storage:** Hashed passwords never stored in plain text
- **Validation:** 8+ characters, uppercase letter, number required

### 2. Token Security
- **Access Token:** Used for API requests (short-lived)
- **Refresh Token:** Used to get new access tokens (long-lived)
- **Expiry:** Access 7 days, Refresh 30 days
- **Format:** Cryptographic random hex strings

### 3. Rate Limiting
- **Auth endpoints:** 5 requests per 15 minutes
- **Email endpoints:** 3 requests per hour
- **Global:** 100 requests per 15 minutes

### 4. Email Verification
- **Purpose:** Ensures valid email ownership
- **Expiry:** 24 hours
- **Code Format:** Cryptographic random hex string
- **Resend:** Available with rate limiting

### 5. Password Reset
- **Security:** Uses separate reset codes
- **Expiry:** 1 hour
- **Email Verification:** Confirms user identity
- **One-Time:** Codes invalidated after use

### 6. Input Validation
- **Username:** alphanumeric, 3-32 chars, escaped
- **Email:** RFC 5322 compliant, normalized
- **Password:** 8+ chars, uppercase, number
- **Role:** enum validation (user/shopkeeper)

### 7. CORS & Helmet
- **CORS:** Configurable origin restrictions
- **Helmet:** Security headers (CSP, X-Frame-Options, etc.)
- **HTTPS:** Enforced in production

---

## Testing Guide

### Running Authentication Tests

```bash
# Run the comprehensive test suite
node auth-tests.js
```

### Test Coverage

1. **Registration Tests**
   - ✓ Valid registration
   - ✓ Duplicate username rejection
   - ✓ Weak password rejection
   - ✓ Invalid email rejection

2. **Login Tests**
   - ✓ Valid login
   - ✓ Invalid password rejection
   - ✓ Nonexistent user rejection

3. **Token Tests**
   - ✓ Refresh token generation
   - ✓ Invalid token rejection
   - ✓ Token expiry handling

4. **Password Reset Tests**
   - ✓ Forgot password flow
   - ✓ Reset code validation
   - ✓ Password update

5. **Email Verification Tests**
   - ✓ Verification code generation
   - ✓ Code expiry validation
   - ✓ Resend functionality

### Manual Testing Checklist

- [ ] Register new user
- [ ] Verify email with code
- [ ] Login with credentials
- [ ] Logout from account
- [ ] Request password reset
- [ ] Reset password with code
- [ ] Refresh tokens
- [ ] Try invalid credentials
- [ ] Try rate limited requests
- [ ] Check email console output

---

## Environment Variables

### Required in Production

```bash
# Security
JWT_SECRET=your_secure_secret_key
REFRESH_TOKEN_SECRET=your_refresh_secret
NODE_ENV=production

# Email (choose one)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
ENABLE_SMTP=true
```

### Optional/Development

```bash
# Defaults to console logging in development
ENABLE_SMTP=false
LOG_LEVEL=debug
```

### Full .env Template

See `.env.example` in project root for complete template.

---

## Troubleshooting

### Common Issues

**Issue: "Invalid server response"**
- Ensure backend is running (`npm start`)
- Check API_URL in frontend configuration
- Verify CORS settings

**Issue: "Empty response from server"**
- Backend may have crashed
- Check server logs for errors
- Restart both servers

**Issue: Rate limit errors**
- Wait for rate limit window to reset
- In development, can adjust limits in server.js

**Issue: Verification email not received**
- In development mode, check console output
- Verify email address is correct
- Check spam folder

**Issue: Can't reset password**
- Ensure reset code hasn't expired (1 hour limit)
- Verify userId is correct
- Check password meets requirements

---

## Development Workflow

### Email in Development Mode

When `ENABLE_SMTP=false` (default), verification and reset codes are logged to console:

```
═══════════════════════════════════════
📧 EMAIL NOTIFICATION (Dev Mode)
═══════════════════════════════════════
To: user@example.com
Subject: Verify Your Email
────────────────────────────────────────
[HTML content with verification code]
═══════════════════════════════════════
```

Copy the verification code and use it in the verification modal.

### Database

User data stored in `db.json`:
```json
{
  "users": [
    {
      "id": 1,
      "username": "johndoe",
      "password": "hashed_password",
      "email": "john@example.com",
      "emailVerified": true,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "emailVerifications": {},
  "passwordResets": {},
  "refreshTokens": {}
}
```

---

## API Response Examples

### Success Response
```json
{
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user",
    "emailVerified": true
  }
}
```

### Error Response
```json
{
  "error": "Invalid username or password"
}
```

### Validation Error
```json
{
  "error": "Password must be at least 8 characters"
}
```

---

## Contributing

When adding authentication features:

1. Update API endpoints in `server.js`
2. Add corresponding React hook methods
3. Create/update components for UI
4. Add validation tests
5. Update this documentation
6. Test thoroughly with `auth-tests.js`

---

## Support

For issues or questions:
1. Check Troubleshooting section
2. Review server logs for errors
3. Check browser console for frontend errors
4. Verify all dependencies installed
5. Ensure .env is configured correctly

---

*Last Updated: December 2024*
*Version: 1.0.0*

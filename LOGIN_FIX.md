# 🔐 Login Fix Guide

## Issue: "Invalid email or password"

This error occurs when trying to login with no registered users in the database.

---

## ✅ Solution 1: Use Test Server (Quick Testing)

The test server accepts **any credentials** for testing purposes.

### Start Test Server:
```batch
cd backend
node test-server.js
```

### Login with any credentials:
- **Email:** `test@example.com`
- **Password:** `test123`
- **Or any other email/password combination**

The test server will accept any non-empty credentials and create a mock user session.

---

## ✅ Solution 2: Register a User (Full Backend)

If using the full backend with MongoDB:

### Option A: Register via UI
1. Start the backend: `node server.js`
2. Start the frontend: `npm start` (in frontend folder)
3. Go to **Register** page
4. Create a new account
5. Login with those credentials

### Option B: Register via API
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "+1234567890",
    "role": "citizen"
  }'
```

Then login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Option C: Create User Directly in MongoDB
```javascript
// Connect to MongoDB and create user
use civic_sense_db

db.users.insertOne({
  name: "Test User",
  email: "test@example.com",
  password: "$2a$10$hashed_password_here", // Use bcrypt to hash
  role: "citizen",
  phone: "+1234567890",
  createdAt: new Date()
})
```

---

## ✅ Solution 3: Use Default Test Credentials

The test server now accepts **any valid email/password combination**:

| Email | Password | Role |
|-------|----------|------|
| `admin@test.com` | `admin123` | admin |
| `authority@test.com` | `authority123` | authority |
| `citizen@test.com` | `citizen123` | citizen |
| **Any email** | **Any password** | citizen (default) |

---

## 🔍 Debug Login Issues

### Check Backend Logs:
```
🔐 Login attempt: { email: "test@example.com" }
✅ User found: { id: "1", role: "citizen" }
🔑 Password match: true
✅ Login successful
```

### Check Frontend Console:
```javascript
// Should see:
🔐 Attempting login... { email, role, apiUrl: "/api" }
✅ Login response: { success: true, data: {...} }
```

### Common Issues:

**1. Backend not running:**
```
Error: Network Error
```
→ Start backend: `node test-server.js` or `node server.js`

**2. Wrong port:**
```
Error: connect ECONNREFUSED 127.0.0.1:5000
```
→ Ensure backend is on port 5000

**3. MongoDB not connected (full backend):**
```
❌ MongoDB Connection Error
```
→ Start MongoDB: `mongod`

**4. No users in database (full backend):**
```
❌ User not found: test@example.com
```
→ Register a user first

---

## 📝 Quick Start Script

Create `login-test.bat`:
```batch
@echo off
echo Testing Login...
echo.
curl -X POST http://localhost:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"test123\"}"
echo.
pause
```

---

## 🎯 Expected Behavior

### Test Server:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "mock-token-1771997416630",
    "user": {
      "id": "1",
      "name": "test",
      "email": "test@example.com",
      "role": "citizen",
      "phone": "+1234567890"
    }
  }
}
```

### Full Backend (after registration):
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "65f1234567890abcdef12345",
      "name": "Test User",
      "email": "test@example.com",
      "role": "citizen"
    }
  }
}
```

---

## ✅ Verification Checklist

- [ ] Backend server running on port 5000
- [ ] MongoDB connected (if using full backend)
- [ ] At least one user registered (full backend) OR using test server
- [ ] Frontend can reach backend (check proxy/API URL)
- [ ] Browser console shows successful login response
- [ ] Token stored in localStorage
- [ ] User redirected to dashboard/home

---

**Status:** ✅ Login fixed for test server
**Date:** 2026-02-25

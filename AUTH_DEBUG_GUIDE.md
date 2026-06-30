# Authentication Debug Guide

## ✅ Fixes Applied

### Frontend Changes:
1. ✅ Added API_URL from environment variable
2. ✅ Added console logging for debugging
3. ✅ Added role selection in registration
4. ✅ Better error messages with emojis
5. ✅ Store user data in localStorage
6. ✅ Improved validation

### Backend Changes:
1. ✅ Added console logging
2. ✅ Handle role field in registration
3. ✅ Better error messages
4. ✅ Validate required fields
5. ✅ Return phone number in response

## 🧪 Test Registration

### Step 1: Open Registration Page
```
http://localhost:3000/register
```

### Step 2: Fill Form
```
Name: Test User
Email: test@example.com
Phone: 1234567890
Role: Citizen
Password: test123
Confirm Password: test123
```

### Step 3: Click Register
**Expected:**
- ✅ Success toast: "Registration successful!"
- ✅ Redirect to /dashboard
- ✅ User logged in automatically

**Check Console (F12):**
```javascript
Attempting registration... {email: "test@example.com"}
Registration response: {success: true, data: {...}}
```

## 🧪 Test Login

### Step 1: Open Login Page
```
http://localhost:3000/login
```

### Step 2: Fill Form
```
Email: test@example.com
Password: test123
```

### Step 3: Click Login
**Expected:**
- ✅ Success toast: "Login successful!"
- ✅ Redirect to /dashboard
- ✅ User data loaded

**Check Console (F12):**
```javascript
Attempting login... {email: "test@example.com"}
Login response: {success: true, data: {...}}
```

## 🔍 Common Errors & Solutions

### Error 1: "User already exists"
**Cause:** Email already registered

**Solution:**
```
Use different email
OR
Delete user from MongoDB:
mongosh
use civic_sense_db
db.users.deleteOne({email: "test@example.com"})
```

### Error 2: "Invalid email or password"
**Cause:** Wrong credentials or user doesn't exist

**Solution:**
```
1. Check email spelling
2. Check password
3. Register first if new user
4. Check MongoDB for user:
   db.users.findOne({email: "test@example.com"})
```

### Error 3: "Network Error"
**Cause:** Backend not running

**Solution:**
```bash
cd backend
npm start

# Should see: "Server running on port 5000"
```

### Error 4: "Cannot POST /api/auth/register"
**Cause:** Backend routes not loaded

**Solution:**
```
1. Check backend/server.js has:
   app.use('/api/auth', authRoutes);

2. Restart backend server
```

### Error 5: "JWT Secret not defined"
**Cause:** Missing JWT_SECRET in .env

**Solution:**
```
Edit backend/.env:
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

### Error 6: "MongoDB connection failed"
**Cause:** MongoDB not running

**Solution:**
```bash
# Start MongoDB
mongod

# Or start service
net start MongoDB

# Or use MongoDB Atlas
```

## 🔧 Manual Testing

### Test Backend Directly

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@test.com\",\"password\":\"test123\",\"phone\":\"1234567890\",\"role\":\"citizen\"}"
```

**Expected Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "Test User",
      "email": "test@test.com",
      "role": "citizen"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type": application/json" \
  -d "{\"email\":\"test@test.com\",\"password\":\"test123\"}"
```

## 📊 Check Database

```bash
# Open MongoDB shell
mongosh

# Use database
use civic_sense_db

# List all users
db.users.find().pretty()

# Find specific user
db.users.findOne({email: "test@test.com"})

# Delete user (for testing)
db.users.deleteOne({email: "test@test.com"})

# Count users
db.users.countDocuments()
```

## 🔍 Debug Checklist

### Frontend
- [ ] Backend URL correct in .env
- [ ] Browser console shows no errors
- [ ] Network tab shows API calls
- [ ] Token saved in localStorage
- [ ] User data saved in localStorage

### Backend
- [ ] Server running on port 5000
- [ ] MongoDB connected
- [ ] JWT_SECRET defined in .env
- [ ] Auth routes loaded
- [ ] Console shows login/register attempts

### Database
- [ ] MongoDB running
- [ ] civic_sense_db exists
- [ ] users collection exists
- [ ] User documents have required fields

## 🎯 Test Flow

### Complete Registration Flow:
```
1. Open /register
2. Fill form with valid data
3. Click Register
4. Check console for "Attempting registration..."
5. Check console for "Registration response"
6. Should see success toast
7. Should redirect to /dashboard
8. Check localStorage for token
9. Check MongoDB for new user
```

### Complete Login Flow:
```
1. Open /login
2. Enter registered email/password
3. Click Login
4. Check console for "Attempting login..."
5. Check console for "Login response"
6. Should see success toast
7. Should redirect to /dashboard
8. Check localStorage for token
9. User data should load
```

## 🔐 Token Verification

### Check Token in Browser:
```javascript
// Open Console (F12)
localStorage.getItem('token')
// Should show: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

localStorage.getItem('user')
// Should show: "{\"id\":\"...\",\"name\":\"...\",\"email\":\"...\"}"
```

### Decode Token:
```
Go to: https://jwt.io/
Paste token
Should show:
{
  "id": "user_id_here",
  "iat": timestamp,
  "exp": timestamp
}
```

## 🆘 Still Not Working?

### 1. Clear Everything
```bash
# Clear browser
- Clear cache (Ctrl+Shift+Delete)
- Clear localStorage
- Close all tabs

# Clear backend
cd backend
rmdir /s /q node_modules
npm install
npm start

# Clear database
mongosh
use civic_sense_db
db.users.deleteMany({})
```

### 2. Check Logs
```bash
# Backend terminal should show:
"Registration attempt: {name, email, phone, role}"
"User created: <user_id>"
"Login attempt: {email}"
"Login successful: <user_id>"

# Browser console should show:
"Attempting registration... {email}"
"Registration response: {success: true}"
"Attempting login... {email}"
"Login response: {success: true}"
```

### 3. Test with Postman
```
1. Download Postman
2. POST http://localhost:5000/api/auth/register
3. Body: raw JSON
4. Send registration data
5. Should get token in response
```

## ✅ Success Indicators

### Registration Success:
- ✅ Green toast: "Registration successful!"
- ✅ Console: "User created: <id>"
- ✅ Redirect to /dashboard
- ✅ Token in localStorage
- ✅ User in MongoDB

### Login Success:
- ✅ Green toast: "Login successful!"
- ✅ Console: "Login successful: <id>"
- ✅ Redirect to /dashboard
- ✅ Token in localStorage
- ✅ User data loaded

## 📞 Quick Test Commands

```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Test registration
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Test\",\"email\":\"test@test.com\",\"password\":\"test123\",\"phone\":\"123\",\"role\":\"citizen\"}"

# Test login
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"test@test.com\",\"password\":\"test123\"}"

# Check MongoDB
mongosh civic_sense_db --eval "db.users.find().pretty()"
```

---

**All authentication issues should now be fixed!**
**Test with the steps above and check console logs for debugging.**

# Connection Troubleshooting Guide

## 🔴 Error: "Unable to connect to localhost:3000"

This means the **frontend server is not running**.

## ✅ Quick Fix

### Option 1: Use Startup Script (Easiest)
```bash
# Double-click this file:
START_APP.bat

# Or run from command prompt:
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app"
START_APP.bat
```

### Option 2: Manual Start
```bash
# Terminal 1 - Backend
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app\backend"
npm install
npm start

# Terminal 2 - Frontend
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app\frontend"
npm install
npm start
```

## 🔍 Step-by-Step Diagnosis

### Step 1: Check Node.js
```bash
node --version
npm --version
```
**Expected:** v14.0.0 or higher

**If not installed:**
- Download from https://nodejs.org/
- Install LTS version
- Restart computer

### Step 2: Check if Frontend is Running
```bash
# Open Command Prompt
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app\frontend"
npm start
```

**Expected output:**
```
Compiled successfully!

You can now view civic-sense-app in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

**If you see errors, continue to Step 3**

### Step 3: Install Dependencies
```bash
cd frontend
npm install
```

**Wait for installation to complete (may take 2-5 minutes)**

### Step 4: Check for Port Conflicts
```bash
# Check if port 3000 is already in use
netstat -ano | findstr :3000
```

**If port is in use:**
```bash
# Kill the process using port 3000
taskkill /PID <PID_NUMBER> /F

# Or change port in package.json
set PORT=3001 && npm start
```

### Step 5: Clear Cache and Retry
```bash
cd frontend
rmdir /s /q node_modules
del package-lock.json
npm install
npm start
```

## 🐛 Common Issues & Solutions

### Issue 1: "npm is not recognized"
**Problem:** Node.js not installed or not in PATH

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart computer
3. Verify: `node --version`

### Issue 2: "EADDRINUSE: Port 3000 already in use"
**Problem:** Another app is using port 3000

**Solution:**
```bash
# Option A: Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Option B: Use different port
set PORT=3001
npm start
```

### Issue 3: "Module not found"
**Problem:** Dependencies not installed

**Solution:**
```bash
cd frontend
npm install
npm start
```

### Issue 4: "Cannot find module 'react'"
**Problem:** Corrupted node_modules

**Solution:**
```bash
cd frontend
rmdir /s /q node_modules
del package-lock.json
npm cache clean --force
npm install
npm start
```

### Issue 5: Frontend starts but shows blank page
**Problem:** Build error or missing .env

**Solution:**
```bash
# Check browser console (F12)
# Create .env file
cd frontend
copy .env.example .env
npm start
```

## 📋 Pre-Flight Checklist

Before starting the app:

- [ ] Node.js installed (v14+)
- [ ] npm installed
- [ ] MongoDB running (for backend)
- [ ] Port 3000 available
- [ ] Port 5000 available
- [ ] Internet connection (for npm packages)
- [ ] Antivirus not blocking Node.js
- [ ] Firewall allows localhost connections

## 🚀 Correct Startup Sequence

### 1. Start MongoDB (if using local)
```bash
# Windows
mongod

# Or start MongoDB service
net start MongoDB
```

### 2. Start Backend
```bash
cd backend
npm start
```
**Wait for:** "✅ MongoDB Connected Successfully"
**Wait for:** "🚀 Server running on port 5000"

### 3. Start Frontend
```bash
cd frontend
npm start
```
**Wait for:** "Compiled successfully!"
**Browser should auto-open:** http://localhost:3000

## 🔧 Advanced Troubleshooting

### Check Backend Connection
```bash
# Test backend API
curl http://localhost:5000/api/health

# Or open in browser
http://localhost:5000/api/health
```

**Expected response:**
```json
{
  "status": "OK",
  "message": "Civic Sense API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Check Frontend Build
```bash
cd frontend
npm run build
```

**Should complete without errors**

### Check Environment Variables
```bash
# Frontend
cd frontend
type .env

# Backend
cd backend
type .env
```

**Verify URLs match:**
- Frontend: `REACT_APP_API_URL=http://localhost:5000/api`
- Backend: `FRONTEND_URL=http://localhost:3000`

## 📱 Browser-Specific Issues

### Firefox
- Clear cache: Ctrl+Shift+Delete
- Disable extensions
- Try private window
- Check proxy settings

### Chrome
- Clear cache: Ctrl+Shift+Delete
- Disable extensions
- Try incognito mode
- Check for CORS errors in console

### Edge
- Clear cache
- Reset browser settings
- Try InPrivate mode

## 🆘 Still Not Working?

### 1. Complete Reset
```bash
# Stop all Node processes
taskkill /F /IM node.exe

# Clean everything
cd frontend
rmdir /s /q node_modules
del package-lock.json

cd ..\backend
rmdir /s /q node_modules
del package-lock.json

# Reinstall
cd ..\frontend
npm install

cd ..\backend
npm install

# Start fresh
cd ..\
START_APP.bat
```

### 2. Check System Requirements
- Windows 10/11
- 4GB RAM minimum
- 2GB free disk space
- Administrator privileges

### 3. Check Logs
```bash
# Frontend logs
cd frontend
npm start > frontend.log 2>&1

# Backend logs
cd backend
npm start > backend.log 2>&1

# Check log files for errors
```

### 4. Use Alternative Browser
- Try Chrome instead of Firefox
- Try Edge
- Try Brave

## 📞 Quick Commands Reference

```bash
# Check if servers are running
netstat -ano | findstr :3000
netstat -ano | findstr :5000

# Kill Node processes
taskkill /F /IM node.exe

# Start MongoDB
net start MongoDB

# Check Node version
node --version

# Check npm version
npm --version

# Clear npm cache
npm cache clean --force

# Update npm
npm install -g npm@latest
```

## ✅ Success Indicators

When everything is working:

1. **Backend Terminal:**
   ```
   ✅ MongoDB Connected Successfully
   🚀 Server running on port 5000
   📍 Environment: development
   ```

2. **Frontend Terminal:**
   ```
   Compiled successfully!
   webpack compiled with 0 warnings
   ```

3. **Browser:**
   - Opens automatically to http://localhost:3000
   - Shows Civic Sense homepage
   - No console errors (F12)

## 🎯 Final Checklist

- [ ] Node.js installed and working
- [ ] MongoDB running (if using local)
- [ ] Backend started on port 5000
- [ ] Frontend started on port 3000
- [ ] Browser opens to localhost:3000
- [ ] No errors in browser console
- [ ] Can navigate to different pages
- [ ] Can see homepage content

---

**If you've followed all steps and still have issues:**
1. Take screenshot of error
2. Check browser console (F12)
3. Check terminal output
4. Verify all prerequisites are met

**Most common solution:** Just run `START_APP.bat` and wait 15 seconds!

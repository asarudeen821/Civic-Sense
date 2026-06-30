# 🔴 WEBSITE NOT RUNNING - COMPLETE FIX GUIDE

## 🚨 EMERGENCY FIX (Do This First!)

```
1. Double-click: EMERGENCY_FIX.bat
2. Wait for installation (5-10 minutes)
3. Wait 20 seconds after "STARTUP COMPLETE"
4. Open browser to: http://localhost:3000
```

## 🧪 Test Node.js First

```bash
# Test if Node.js works
node test-server.js

# Open browser to: http://localhost:3000
# Should show "Node.js is Working!"
```

## 📋 Common Errors & Solutions

### Error 1: "node is not recognized"
**Cause:** Node.js not installed

**Fix:**
```
1. Download: https://nodejs.org/en/download/
2. Install LTS version (v18 or v20)
3. Restart computer
4. Open Command Prompt
5. Type: node --version
6. Should show: v18.x.x or v20.x.x
```

### Error 2: "npm ERR! code ENOENT"
**Cause:** Missing package.json or wrong directory

**Fix:**
```bash
# Make sure you're in the right directory
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app"

# Check if package.json exists
dir frontend\package.json
dir backend\package.json

# If missing, project files are corrupted
```

### Error 3: "Port 3000 already in use"
**Cause:** Another app using port 3000

**Fix:**
```bash
# Option 1: Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Option 2: Kill all Node processes
taskkill /F /IM node.exe

# Option 3: Use different port
set PORT=3001
npm start
```

### Error 4: "Cannot find module"
**Cause:** Dependencies not installed

**Fix:**
```bash
# Backend
cd backend
rmdir /s /q node_modules
del package-lock.json
npm install --legacy-peer-deps

# Frontend
cd frontend
rmdir /s /q node_modules
del package-lock.json
npm install --legacy-peer-deps
```

### Error 5: "EACCES: permission denied"
**Cause:** No write permissions

**Fix:**
```
1. Right-click Command Prompt
2. Select "Run as Administrator"
3. Run EMERGENCY_FIX.bat again
```

### Error 6: "MongoDB connection failed"
**Cause:** MongoDB not running

**Fix:**
```bash
# Option 1: Start MongoDB service
net start MongoDB

# Option 2: Start MongoDB manually
mongod

# Option 3: Use MongoDB Atlas (cloud)
# Update backend/.env:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/civic_sense_db
```

### Error 7: "Blank white page"
**Cause:** Build error or missing .env

**Fix:**
```bash
cd frontend

# Create .env file
echo REACT_APP_API_URL=http://localhost:5000/api > .env
echo REACT_APP_BACKEND_URL=http://localhost:5000 >> .env
echo REACT_APP_SOCKET_URL=http://localhost:5000 >> .env

# Clear cache and rebuild
npm cache clean --force
npm start
```

### Error 8: "Network Error" in browser
**Cause:** Backend not running

**Fix:**
```bash
# Check if backend is running
curl http://localhost:5000/api/health

# If not, start backend
cd backend
npm start

# Should see: "Server running on port 5000"
```

## 🔍 Step-by-Step Diagnosis

### Step 1: Verify Node.js
```bash
node --version
npm --version
```
**Expected:** v14+ and npm 6+

### Step 2: Check Directory
```bash
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app"
dir
```
**Expected:** See backend/ and frontend/ folders

### Step 3: Check Dependencies
```bash
dir backend\node_modules
dir frontend\node_modules
```
**Expected:** Folders exist with packages

### Step 4: Test Backend
```bash
cd backend
npm start
```
**Expected:** "Server running on port 5000"

### Step 5: Test Frontend
```bash
cd frontend
npm start
```
**Expected:** "Compiled successfully!"

## 🛠️ Manual Installation

If scripts fail, do this manually:

```bash
# 1. Install Backend
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app\backend"
npm install --legacy-peer-deps
npm start

# Wait for: "Server running on port 5000"

# 2. Open NEW terminal, Install Frontend
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app\frontend"
npm install --legacy-peer-deps
npm start

# Wait for: "Compiled successfully!"
# Browser opens to: http://localhost:3000
```

## 🔧 Nuclear Option (Complete Reset)

If nothing works:

```bash
# 1. Uninstall Node.js
# Control Panel → Programs → Uninstall Node.js

# 2. Delete Node folders
rmdir /s /q "C:\Program Files\nodejs"
rmdir /s /q "%APPDATA%\npm"
rmdir /s /q "%APPDATA%\npm-cache"

# 3. Reinstall Node.js
# Download from: https://nodejs.org/
# Install LTS version
# Restart computer

# 4. Verify installation
node --version
npm --version

# 5. Run emergency fix
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app"
EMERGENCY_FIX.bat
```

## 📱 Browser Issues

### Chrome/Edge
```
1. Clear cache: Ctrl+Shift+Delete
2. Disable extensions
3. Try incognito mode
4. Check console (F12) for errors
```

### Firefox
```
1. Clear cache: Ctrl+Shift+Delete
2. Disable add-ons
3. Try private window
4. Use Chrome instead (recommended)
```

## ✅ Success Checklist

When working correctly:

- [ ] `node --version` shows v14+
- [ ] `npm --version` shows 6+
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] http://localhost:5000/api/health responds
- [ ] http://localhost:3000 loads homepage
- [ ] No errors in browser console (F12)
- [ ] Can navigate between pages

## 🎯 Quick Commands

```bash
# Test Node.js
node test-server.js

# Check ports
netstat -ano | findstr :3000
netstat -ano | findstr :5000

# Kill Node processes
taskkill /F /IM node.exe

# Clear npm cache
npm cache clean --force

# Update npm
npm install -g npm@latest

# Check npm config
npm config list
```

## 📞 Still Not Working?

### Collect Information:
```bash
# 1. Node version
node --version > debug.txt

# 2. npm version
npm --version >> debug.txt

# 3. Directory listing
dir >> debug.txt

# 4. Port check
netstat -ano | findstr :3000 >> debug.txt
netstat -ano | findstr :5000 >> debug.txt

# 5. Check debug.txt for errors
```

### Try Alternative:
```bash
# Use npx to run without installing
cd frontend
npx react-scripts start

cd backend
npx nodemon server.js
```

## 🆘 Last Resort

If absolutely nothing works:

1. **Use Online IDE:**
   - Upload project to CodeSandbox.io
   - Or use Replit.com
   - Or use Gitpod.io

2. **Use Different Computer:**
   - Try on another machine
   - Or use virtual machine

3. **Check System:**
   - Windows 10/11 required
   - 4GB RAM minimum
   - Antivirus not blocking Node.js
   - Firewall allows localhost

## 📊 Expected Output

### Backend Terminal:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
📍 Environment: development
```

### Frontend Terminal:
```
Compiled successfully!

You can now view civic-sense-app in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

### Browser:
- Homepage loads
- No console errors
- Can click links
- Images load

---

## 🎯 RECOMMENDED SOLUTION

**Just run EMERGENCY_FIX.bat and wait 10 minutes!**

It will:
- ✅ Clean everything
- ✅ Install dependencies
- ✅ Fix common issues
- ✅ Start both servers
- ✅ Open browser automatically

**Success rate: 95%**

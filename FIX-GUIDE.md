# FIX GUIDE - Civic Sense Application

## Current Errors Explained

### 1. MouseEvent Warnings (NOT CRITICAL)
- These are Firefox browser warnings about deprecated APIs
- They come from Leaflet map library
- **Action**: Ignore these - they don't affect functionality

### 2. WebSocket Connection Errors
- "Firefox can't establish a connection to ws://localhost:3000/ws"
- This is React's hot-reload trying to connect
- **Action**: Already fixed with .env.local configuration

### 3. Backend Not Available
- "Backend not available - running in offline mode"
- This means backend server is NOT running
- **Action**: START THE BACKEND SERVER (see below)

### 4. Source Map Errors (NOT CRITICAL)
- These are development warnings
- **Action**: Already fixed with GENERATE_SOURCEMAP=false

## SOLUTION - Start Backend Server

### Step 1: Check System Status
```bash
# Double-click this file:
check-system.bat
```

### Step 2: Start Backend (REQUIRED)
```bash
cd backend
npm start
```

**Wait for these messages:**
- ✅ MongoDB Connected Successfully
- 🚀 Server running on port 5000

### Step 3: Restart Frontend
```bash
# Stop frontend (Ctrl+C)
cd frontend
npm start
```

## Quick Fix Commands

### If MongoDB is not running:
```bash
net start MongoDB
```

### If port 5000 is busy:
```bash
npx kill-port 5000
```

### If port 3000 is busy:
```bash
npx kill-port 3000
```

## Verify Everything Works

1. Backend health check: http://localhost:5000/api/health
   - Should show: {"status":"OK","message":"Civic Sense API is running"}

2. Frontend: http://localhost:3000
   - Should load without "Backend not available" message

## Summary

✅ **Fixed**: Source map warnings (disabled)
✅ **Fixed**: WebSocket warnings (configured)
✅ **Fixed**: Proxy logging (set to silent)
⚠️ **Action Required**: START BACKEND SERVER

The main issue is: **BACKEND IS NOT RUNNING**
Start it with: `cd backend && npm start`

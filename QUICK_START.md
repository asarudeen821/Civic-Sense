# Quick Start Guide

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally on port 27017)

## Start Both Servers

### Option 1: Start Backend First, Then Frontend

1. **Start Backend Server** (in one terminal):
```bash
cd backend
npm start
```

Wait for: `🚀 Server running on port 5000` and `✅ MongoDB Connected Successfully`

2. **Start Frontend Server** (in another terminal):
```bash
cd frontend
npm start
```

Wait for: `Compiled successfully!` and open http://localhost:3000

### Option 2: Use the Start Script

**Windows:**
```bash
start.bat
```

**Linux/Mac:**
```bash
./start.sh
```

## Expected Behavior

### ✅ Normal Console Output (Frontend):
- `✅ Socket connected: <socket_id>` - When Socket.IO connects successfully
- `🗺️ Loaded X public complaints` - Issues loaded from database

### ⚠️ Expected Warnings (Can be Ignored):
- `Backend not available - running in offline mode` - Shows if backend isn't running yet
- `Firefox can't establish a connection to the server at ws://localhost:3000/ws` - React HMR warning, normal in development
- `Source map error` - Normal in development, doesn't affect functionality

### ❌ Error Output (Should Not Appear After Fixes):
- ~~`MouseEvent.mozPressure is deprecated`~~ - **FIXED**
- ~~`MouseEvent.mozInputSource is deprecated`~~ - **FIXED**

## Troubleshooting

### MongoDB Not Running
```bash
# Start MongoDB (if not running)
mongod
```

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
npx kill-port 5000

# Kill process on port 3000 (frontend)
npx kill-port 3000
```

### Backend Connection Issues
1. Ensure MongoDB is running
2. Check backend is running on port 5000: http://localhost:5000/api/health
3. Check `.env` file in backend has correct `MONGODB_URI`

### Frontend Not Connecting to Backend
1. Backend must be running on port 5000
2. Check `REACT_APP_SOCKET_URL=http://localhost:5000` in frontend `.env`
3. Restart frontend after backend is running

## Features Working After Fix

✅ Custom cursor without deprecation warnings
✅ Socket.IO with proper reconnection handling
✅ Real-time issue updates
✅ Offline mode when backend unavailable
✅ Clean console output (minimal warnings)

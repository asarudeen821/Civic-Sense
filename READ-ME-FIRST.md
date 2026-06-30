# 🚀 QUICK START - READ THIS FIRST!

## The Error You're Seeing

The error "Error occurred while trying to proxy" means:
**THE BACKEND SERVER IS NOT RUNNING!**

## ✅ Solution (Choose ONE method)

### Method 1: Automatic (EASIEST)
1. Double-click `start-all.bat`
2. Wait for both servers to start
3. Browser will open automatically

### Method 2: Manual
Open TWO separate terminals:

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
Wait for: ✅ MongoDB Connected Successfully

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Method 3: Test Backend First
```bash
node test-backend.js
```
If it fails, backend is not running!

## 🔍 Verify Backend is Running

Open browser: http://localhost:5000/api/health

Should show:
```json
{"status":"OK","message":"Civic Sense API is running"}
```

## ⚠️ Common Issues

### "MongoDB Connection Error"
- Install MongoDB: https://www.mongodb.com/try/download/community
- Or start MongoDB service: `net start MongoDB`

### "Port 5000 already in use"
- Kill the process: `npx kill-port 5000`
- Or change port in backend/.env

### "Port 3000 already in use"
- Frontend will auto-start on 3001
- This is normal and will work fine

## 📝 Important Notes

1. **ALWAYS start backend BEFORE frontend**
2. Backend must show "MongoDB Connected" before it works
3. Keep both terminal windows open while using the app
4. Press Ctrl+C in terminals to stop servers

## 🆘 Still Having Issues?

Run this to check everything:
```bash
node test-backend.js
```

If backend test fails, the backend is not running properly.

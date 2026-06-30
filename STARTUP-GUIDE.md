# Civic Sense Application - Startup Guide

## Quick Start

### Option 1: Using Batch Files (Easiest)
1. **Start Backend**: Double-click `start-backend.bat`
2. **Start Frontend**: Double-click `start-frontend.bat`

### Option 2: Manual Start

#### Start Backend Server (Terminal 1)
```bash
cd backend
npm start
```
Wait until you see: `✅ MongoDB Connected Successfully` and `🚀 Server running on port 5000`

#### Start Frontend (Terminal 2)
```bash
cd frontend
npm start
```

## Important Notes

1. **Always start the BACKEND first**, then the frontend
2. Backend runs on: http://localhost:5000
3. Frontend runs on: http://localhost:3000
4. MongoDB must be running on your system

## Troubleshooting

### Error: "Cannot connect to server"
- Make sure backend is running first
- Check if MongoDB is running: `mongod` or start MongoDB service
- Verify backend shows: `✅ MongoDB Connected Successfully`

### Error: "Proxy error"
- Backend is not running - start it first
- Check backend terminal for errors

### Port Already in Use
- Backend (5000): Kill process using port 5000
- Frontend (3000): Kill process using port 3000

## Verify Backend is Running
Open browser: http://localhost:5000/api/health
Should show: `{"status":"OK","message":"Civic Sense API is running"}`

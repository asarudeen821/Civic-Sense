# 🚀 Quick Start Guide - Civic Sense Application

## Prerequisites Check
- [ ] Node.js installed (v14+)
- [ ] MongoDB installed and running
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

## Step-by-Step Setup (5 minutes)

### 1️⃣ Start MongoDB
```bash
# Windows
mongod

# Linux/Mac
sudo systemctl start mongodb

# Or use MongoDB Compass GUI
```

### 2️⃣ Backend Setup
```bash
# Navigate to backend folder
cd civic-sense-app/backend

# Install dependencies (first time only)
npm install

# Start the server
npm start
```

✅ Backend should be running on `http://localhost:5000`

### 3️⃣ Frontend Setup (New Terminal)
```bash
# Navigate to frontend folder
cd civic-sense-app/frontend

# Install dependencies (first time only)
npm install

# Start the React app
npm start
```

✅ Frontend should open automatically at `http://localhost:3000`

## 🎯 First Steps

### Create Your First Account
1. Click "Register" in the navbar
2. Fill in your details:
   - Name: Your Name
   - Email: your@email.com
   - Phone: Your phone number
   - Password: (min 6 characters)
3. Click "Register"

### Report Your First Issue
1. Click "Report Issue" in navbar
2. Click on the map to select location
3. Fill in the form:
   - Title: "Test Issue"
   - Category: Select any
   - Description: Describe the problem
   - Upload images (optional)
4. Click "Submit Report"

### View Issues on Map
1. Click "Map" in navbar
2. See all reported issues with colored markers
3. Click markers to view details
4. Use filters to narrow down issues

### Try the AI Chatbot
1. Click the robot icon (bottom-right)
2. Ask questions like:
   - "How to report an issue?"
   - "How does priority work?"
   - "Track my issues"

## 🔧 Troubleshooting

### Backend won't start
```bash
# Check if MongoDB is running
mongo --version

# Check if port 5000 is available
netstat -ano | findstr :5000  # Windows
lsof -i :5000                  # Mac/Linux
```

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Database connection error
- Ensure MongoDB is running
- Check MONGODB_URI in backend/.env
- Default: `mongodb://localhost:27017/civic_sense_db`

## 📱 Testing Features

### Test Priority System
1. Report multiple issues in same area
2. Use urgent keywords: "emergency", "critical", "danger"
3. Check priority scores on dashboard

### Test Real-time Updates
1. Open app in two browser windows
2. Report issue in one window
3. See it appear instantly in the other

### Test Frequency Analysis
1. Report 3-4 issues in same location
2. View analytics page
3. See frequency heatmap

## 🎨 Default Credentials

### Admin Account (Create manually)
After registration, update role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@civic.com" },
  { $set: { role: "admin" } }
)
```

## 📊 Sample Data (Optional)

To populate with sample data:
```bash
cd backend
node utils/seedData.js  # (Create this file if needed)
```

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 📱 Mobile Access

1. Get your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Update FRONTEND_URL in backend/.env
3. Access from mobile: `http://YOUR_IP:3000`
4. Scan QR code on homepage

## 🎓 Learning Path

1. ✅ Register and login
2. ✅ Report an issue with image
3. ✅ View issues on map
4. ✅ Upvote an issue
5. ✅ Add comments
6. ✅ Use chatbot
7. ✅ Check dashboard stats
8. ✅ View analytics (if admin)

## 🆘 Need Help?

- Check README.md for detailed documentation
- Use the AI chatbot in the app
- Check browser console for errors (F12)
- Check backend terminal for API errors

## 🎉 You're Ready!

Your Civic Sense application is now running. Start reporting issues and making your city better!

---

**Pro Tips:**
- Keep both terminals open while using the app
- Use Chrome DevTools for debugging (F12)
- Check Network tab for API calls
- MongoDB Compass for viewing database

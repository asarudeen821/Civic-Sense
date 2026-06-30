# Civic Sense - Setup & Connection Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running on localhost:27017 or MongoDB Atlas)
- npm or yarn

### Installation Steps

1. **Install all dependencies**
```bash
cd "civic sense/civic-sense-app"
npm run install-all
```

2. **Configure Backend (.env)**
```bash
cd backend
# Edit .env file with your MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/civic_sense_db
PORT=5000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your_secret_key_here
```

3. **Start MongoDB**
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

4. **Run the Application**

**Option A: Run Both Together (Recommended)**
```bash
# From root directory
npm start
```

**Option B: Run Separately**
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm start
```

## 🔗 Connection Details

### Backend
- **URL**: http://localhost:5000
- **API Base**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

### Frontend
- **URL**: http://localhost:3000
- **Connects to**: http://localhost:5000/api

### Database
- **MongoDB URI**: mongodb://localhost:27017/civic_sense_db
- **Database Name**: civic_sense_db
- **Collections**: users, issues, notifications

## 📡 API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - User login
- GET `/api/auth/me` - Get current user

### Issues
- GET `/api/issues` - Get all issues
- POST `/api/issues` - Create new issue
- GET `/api/issues/:id` - Get issue by ID
- PUT `/api/issues/:id/status` - Update issue status
- POST `/api/issues/:id/upvote` - Upvote issue
- POST `/api/issues/:id/comment` - Add comment

### Analytics
- GET `/api/analytics/frequency` - Get frequency analysis
- GET `/api/analytics/heatmap` - Get heatmap data
- GET `/api/analytics/trends` - Get trend analysis
- GET `/api/analytics/insights` - Get AI insights

### Admin
- GET `/api/admin/dashboard` - Admin dashboard stats
- PUT `/api/admin/issues/:id/assign` - Assign issue to staff
- GET `/api/admin/users` - Get all users
- POST `/api/admin/recalculate-priorities` - Recalculate priorities

### Chatbot
- POST `/api/chatbot/query` - Send message to chatbot
- GET `/api/chatbot/faq` - Get FAQ list

### Innovative Features
- GET `/api/innovative/leaderboard` - Get leaderboard
- GET `/api/innovative/civic-score/:userId` - Get user civic score
- POST `/api/innovative/verify-image` - Verify uploaded image
- GET `/api/innovative/predictions/hotspots` - Get hotspot predictions

## 🧪 Testing Connection

### Test Backend Connection
```bash
curl http://localhost:5000/api/health
```

Expected Response:
```json
{
  "status": "OK",
  "message": "Civic Sense API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Test Frontend Connection
1. Open browser: http://localhost:3000
2. Open Developer Console (F12)
3. Check for connection logs
4. No CORS errors should appear

### Test Database Connection
```bash
# MongoDB Shell
mongosh
use civic_sense_db
db.users.find().limit(1)
```

## 🔧 Troubleshooting

### Backend Not Starting
- Check if port 5000 is available
- Verify MongoDB is running
- Check .env file configuration
- Run: `cd backend && npm install`

### Frontend Not Connecting
- Verify backend is running on port 5000
- Check CORS settings in backend/server.js
- Clear browser cache
- Check API_BASE_URL in frontend/src/services/api.js

### Database Connection Failed
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity
- Check MongoDB logs

### CORS Errors
- Verify FRONTEND_URL in backend .env
- Check cors configuration in server.js
- Ensure both servers are running

## 📦 Project Structure

```
civic-sense-app/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── utils/
│   │   └── App.js
│   └── package.json
└── package.json (root)
```

## 🌐 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/civic_sense_db
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Health check endpoint responds
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Can view issues on map
- [ ] Real-time updates working
- [ ] Image upload working
- [ ] Analytics page loads

## 🆘 Support

If you encounter issues:
1. Check all services are running
2. Verify environment variables
3. Check console logs for errors
4. Ensure all dependencies are installed
5. Try restarting both servers

## 🎯 Default Test Credentials

After running the app, register with:
- **Email**: admin@civicsense.com
- **Password**: Admin@123
- **Role**: Select during registration

## 📱 Access Points

- **Homepage**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register
- **Dashboard**: http://localhost:3000/dashboard
- **Map**: http://localhost:3000/map
- **Analytics**: http://localhost:3000/analytics
- **About**: http://localhost:3000/about
- **Admin Panel**: http://localhost:3000/admin

---

**Note**: Make sure both backend and frontend are running simultaneously for full functionality.

# Environment Configuration Guide

## 📁 File Structure

```
civic-sense-app/
├── backend/
│   ├── .env                 # Backend environment variables
│   └── .env.example         # Backend template
└── frontend/
    ├── .env                 # Frontend environment variables
    └── .env.example         # Frontend template
```

## 🔧 Backend Configuration (.env)

### Location
`backend/.env`

### Variables

```env
# Server Configuration
PORT=5000                                    # Backend server port
NODE_ENV=development                         # Environment (development/production)
BACKEND_URL=http://localhost:5000           # Backend base URL

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/civic_sense_db
# For cloud: mongodb+srv://username:password@cluster.mongodb.net/civic_sense_db

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key        # Change in production!
JWT_EXPIRE=7d                               # Token expiration time

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password            # Use app-specific password

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# File Upload
MAX_FILE_SIZE=5242880                       # 5MB in bytes
UPLOAD_PATH=./uploads

# AI/NLP Configuration
NLP_CONFIDENCE_THRESHOLD=0.7
PRIORITY_HIGH_THRESHOLD=8
PRIORITY_MEDIUM_THRESHOLD=5

# Map Configuration
DEFAULT_MAP_CENTER_LAT=13.0827              # Chennai coordinates
DEFAULT_MAP_CENTER_LNG=80.2707
```

## 🎨 Frontend Configuration (.env)

### Location
`frontend/.env`

### Variables

```env
# Frontend Configuration
REACT_APP_NAME=Civic Sense
REACT_APP_VERSION=1.0.0

# Backend API URL
REACT_APP_API_URL=http://localhost:5000/api      # API endpoint
REACT_APP_BACKEND_URL=http://localhost:5000      # Backend base URL

# Socket.IO URL
REACT_APP_SOCKET_URL=http://localhost:5000       # WebSocket connection

# Map Configuration
REACT_APP_DEFAULT_LAT=13.0827
REACT_APP_DEFAULT_LNG=80.2707
REACT_APP_DEFAULT_ZOOM=13

# Feature Flags
REACT_APP_ENABLE_VOICE=true
REACT_APP_ENABLE_TRAVEL_MODE=true
REACT_APP_ENABLE_GAMIFICATION=true

# Environment
REACT_APP_ENV=development
```

## 🔗 URL Linking

### Development (Local)

**Backend:**
- Server: `http://localhost:5000`
- API: `http://localhost:5000/api`
- Socket: `http://localhost:5000`

**Frontend:**
- App: `http://localhost:3000`
- Connects to: `http://localhost:5000`

### Production

**Backend (.env):**
```env
PORT=5000
NODE_ENV=production
BACKEND_URL=https://api.civicsense.com
FRONTEND_URL=https://civicsense.com
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/civic_sense_db
```

**Frontend (.env):**
```env
REACT_APP_API_URL=https://api.civicsense.com/api
REACT_APP_BACKEND_URL=https://api.civicsense.com
REACT_APP_SOCKET_URL=https://api.civicsense.com
REACT_APP_ENV=production
```

## 🚀 Setup Instructions

### 1. Backend Setup

```bash
cd backend

# Copy example file
cp .env.example .env

# Edit .env file with your values
nano .env  # or use any text editor

# Install dependencies
npm install

# Start server
npm start
```

### 2. Frontend Setup

```bash
cd frontend

# Copy example file
cp .env.example .env

# Edit .env file with your values
nano .env  # or use any text editor

# Install dependencies
npm install

# Start app
npm start
```

### 3. Verify Connection

1. Backend should start on `http://localhost:5000`
2. Frontend should start on `http://localhost:3000`
3. Check browser console for connection logs
4. Visit `/test` page to verify connectivity

## 🔍 Troubleshooting

### CORS Errors

**Problem:** Frontend can't connect to backend

**Solution:**
1. Check `FRONTEND_URL` in backend `.env`
2. Ensure it matches frontend URL exactly
3. Restart backend server after changes

### API Connection Failed

**Problem:** API requests failing

**Solution:**
1. Verify `REACT_APP_API_URL` in frontend `.env`
2. Check backend is running on correct port
3. Test API with: `curl http://localhost:5000/api/health`

### Socket Connection Failed

**Problem:** Real-time updates not working

**Solution:**
1. Check `REACT_APP_SOCKET_URL` in frontend `.env`
2. Verify Socket.IO is enabled in backend
3. Check browser console for socket errors

### MongoDB Connection Failed

**Problem:** Database connection error

**Solution:**
1. Ensure MongoDB is running
2. Check `MONGODB_URI` in backend `.env`
3. Test connection: `mongosh mongodb://localhost:27017/civic_sense_db`

## 📝 Important Notes

### Security

- **Never commit `.env` files to Git**
- Use `.env.example` as template
- Change `JWT_SECRET` in production
- Use strong passwords
- Enable HTTPS in production

### Environment Variables

- Backend: Use `process.env.VARIABLE_NAME`
- Frontend: Must start with `REACT_APP_`
- Restart servers after changing `.env`
- Frontend needs rebuild for changes

### Port Configuration

**Default Ports:**
- Backend: 5000
- Frontend: 3000
- MongoDB: 27017

**Change Ports:**
1. Update `PORT` in backend `.env`
2. Update URLs in frontend `.env`
3. Update CORS settings in backend

## ✅ Verification Checklist

- [ ] Backend `.env` file created
- [ ] Frontend `.env` file created
- [ ] MongoDB URI configured
- [ ] JWT secret set
- [ ] Frontend URL matches in backend
- [ ] Backend URL matches in frontend
- [ ] Socket URL configured
- [ ] Both servers start without errors
- [ ] API health check responds
- [ ] Frontend connects to backend
- [ ] Socket.IO connects
- [ ] Database queries work

## 🔄 Quick Reference

### Check Backend Health
```bash
curl http://localhost:5000/api/health
```

### Check Environment Variables
```bash
# Backend
cd backend
node -e "require('dotenv').config(); console.log(process.env.PORT)"

# Frontend
cd frontend
npm run env
```

### Restart Services
```bash
# Backend
cd backend
npm start

# Frontend
cd frontend
npm start
```

## 📞 Support

If you encounter issues:
1. Check all URLs match between frontend and backend
2. Verify all services are running
3. Check browser console for errors
4. Test with `/test` page
5. Review server logs

---

**Developer:** Mohamed Asarudeen
**Last Updated:** 2024

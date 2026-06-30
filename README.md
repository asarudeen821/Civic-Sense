# 🏙️ Civic Sense - AI-Powered Civic Problem Detection & Resolution

A comprehensive MERN stack web application that uses AI and NLP to identify, categorize, and resolve civic issues efficiently.

## 🌟 Features

### Core Features
- **AI-Powered NLP Analysis**: Automatically categorizes issues into Minor, Major, and Critical priorities
- **Interactive Map System**: Real-time issue tracking with geolocation
- **Heatmap Visualization**: Identify problem hotspots across the city
- **Frequency Analysis**: Track patterns with charts and graphs
- **Image Verification**: AI validates uploaded photos using TensorFlow.js
- **Gamification**: Points, badges, trust scores, and leaderboards
- **24/7 AI Chatbot**: Instant assistance and guidance
- **Real-Time Notifications**: Socket.IO powered live updates
- **Three User Roles**: Citizen, Staff, and Admin with role-based access

### Innovative Features
- Predictive analytics for hotspot forecasting
- Resource allocation recommendations
- Privacy-first auto-blurring framework
- Mobile responsive with QR code access
- Dark mode support

## 🚀 Quick Start

### Prerequisites
```bash
- Node.js v14+
- MongoDB (local or Atlas)
- npm or yarn
```

### Installation

1. **Clone and Navigate**
```bash
cd "civic sense/civic-sense-app"
```

2. **Install Dependencies**
```bash
# Install all dependencies at once
npm run install-all

# Or install separately
cd backend && npm install
cd ../frontend && npm install
```

3. **Configure Backend**
```bash
cd backend
# Edit .env file
```

Required `.env` variables:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/civic_sense_db
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

4. **Start MongoDB**
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

5. **Run Application**

**Option A: Windows (Recommended)**
```bash
# Double-click start.bat
# Or run from command prompt:
start.bat
```

**Option B: Using npm**
```bash
# From root directory
npm start
```

**Option C: Manual Start**
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend  
cd frontend
npm start
```

## 🔗 Access URLs

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:3000 | Main application |
| Backend API | http://localhost:5000/api | REST API endpoints |
| Health Check | http://localhost:5000/api/health | Server status |
| MongoDB | mongodb://localhost:27017 | Database |

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Issues
- `GET /api/issues` - Get all issues
- `POST /api/issues` - Create new issue
- `GET /api/issues/:id` - Get issue details
- `PUT /api/issues/:id/status` - Update status
- `POST /api/issues/:id/upvote` - Upvote issue
- `POST /api/issues/:id/comment` - Add comment

### Analytics
- `GET /api/analytics/frequency` - Frequency analysis
- `GET /api/analytics/heatmap` - Heatmap data
- `GET /api/analytics/trends` - Trend analysis
- `GET /api/analytics/insights` - AI insights

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `PUT /api/admin/issues/:id/assign` - Assign to staff
- `GET /api/admin/users` - Get all users
- `POST /api/admin/recalculate-priorities` - Recalculate

### Chatbot
- `POST /api/chatbot/query` - Send message
- `GET /api/chatbot/faq` - Get FAQs

### Gamification
- `GET /api/innovative/leaderboard` - Leaderboard
- `GET /api/innovative/civic-score/:userId` - User score
- `POST /api/innovative/verify-image` - Verify image
- `GET /api/innovative/predictions/hotspots` - Predictions

## 🗂️ Project Structure

```
civic-sense-app/
├── backend/
│   ├── controllers/        # Request handlers
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── middleware/        # Auth & validation
│   ├── server.js          # Entry point
│   └── .env              # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   ├── styles/       # CSS files
│   │   ├── utils/        # Utilities
│   │   └── App.js        # Main app
│   └── package.json
├── start.bat             # Windows startup script
├── package.json          # Root package file
├── SETUP_GUIDE.md       # Detailed setup guide
└── README.md            # This file
```

## 🎨 User Roles

### 👤 Citizen
- Report civic issues with photos and location
- Track reported issues in real-time
- Upvote important problems
- Add comments and suggestions
- Earn points and badges
- View personal dashboard

### 👷 Staff
- View assigned issues on map
- Update issue status
- Access issue details and location
- Manage workload efficiently
- Track resolution metrics

### 👨‍💼 Admin
- Full system oversight and analytics
- Assign issues to staff members
- View heatmaps and frequency analysis
- Access AI-powered insights
- Manage users and permissions
- Generate reports

## 🛠️ Technology Stack

### Frontend
- React.js
- Framer Motion (animations)
- Leaflet (maps)
- Socket.IO Client
- Axios
- React Router

### Backend
- Node.js
- Express.js
- Socket.IO
- JWT Authentication
- Multer (file upload)

### Database
- MongoDB
- Mongoose ODM
- Geospatial indexing

### AI/ML
- TensorFlow.js
- COCO-SSD model
- Natural NLP
- Compromise.js

## 🧪 Testing Connection

### Test Backend
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Civic Sense API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Test Frontend
1. Open http://localhost:3000
2. Open Developer Console (F12)
3. Check for connection logs
4. No CORS errors should appear

### Test Database
```bash
mongosh
use civic_sense_db
db.users.find().limit(1)
```

## 🔧 Troubleshooting

### Backend Won't Start
- Check if port 5000 is available
- Verify MongoDB is running
- Check .env configuration
- Run `cd backend && npm install`

### Frontend Connection Issues
- Verify backend is running on port 5000
- Check CORS settings
- Clear browser cache
- Verify API_BASE_URL in api.js

### Database Connection Failed
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity
- Check MongoDB logs

### CORS Errors
- Verify FRONTEND_URL in .env
- Check cors configuration in server.js
- Ensure both servers are running

## 📱 Pages & Routes

| Route | Page | Access |
|-------|------|--------|
| `/` | Home | Public |
| `/about` | About Application | Public |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/map` | Interactive Map | Public |
| `/dashboard` | User Dashboard | Protected |
| `/report` | Report Issue | Protected |
| `/analytics` | Analytics & Heatmap | Protected |
| `/leaderboard` | Gamification | Protected |
| `/profile` | User Profile | Protected |
| `/admin` | Admin Panel | Admin Only |

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Backend starts without errors (port 5000)
- [ ] Frontend starts without errors (port 3000)
- [ ] Health check responds successfully
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Can view issues on map
- [ ] Real-time updates working
- [ ] Image upload working
- [ ] Analytics page loads
- [ ] About page displays correctly

## 🎯 Default Test Flow

1. **Start Services**: Run `start.bat` or `npm start`
2. **Open Browser**: Navigate to http://localhost:3000
3. **Register**: Create account with role selection
4. **Login**: Sign in with credentials
5. **Report Issue**: Add a civic problem with photo
6. **View Map**: See issue on interactive map
7. **Check Analytics**: View heatmap and frequency analysis
8. **Test Chatbot**: Ask questions to AI assistant

## 📞 Support & Documentation

- **Setup Guide**: See `SETUP_GUIDE.md` for detailed instructions
- **API Documentation**: Check individual route files in `backend/routes/`
- **Component Docs**: See comments in React components

## 🔐 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- CORS protection
- Auto-blurring for privacy
- Secure file upload

## 🌐 Environment Configuration

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/civic_sense_db
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

## 📊 Database Collections

- **users**: User accounts and profiles
- **issues**: Reported civic problems
- **notifications**: User notifications
- **comments**: Issue comments
- **badges**: Gamification badges

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Use MongoDB Atlas for database
3. Deploy to Heroku, AWS, or DigitalOcean
4. Update FRONTEND_URL in .env

### Frontend Deployment
1. Build production bundle: `npm run build`
2. Deploy to Netlify, Vercel, or AWS S3
3. Update API_BASE_URL to production backend

## 📄 License

MIT License - See LICENSE file for details

## 👥 Contributors

Civic Sense Development Team

## 🎉 Acknowledgments

- TensorFlow.js for AI capabilities
- Leaflet for mapping
- MongoDB for database
- React community for components

---

**Made with ❤️ for better cities**

For detailed setup instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)

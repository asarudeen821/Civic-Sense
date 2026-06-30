# 🚀 Civic Sense - Deployment & Configuration Guide

## 📋 Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Environment Configuration](#environment-configuration)
3. [Database Setup](#database-setup)
4. [Production Deployment](#production-deployment)
5. [Troubleshooting](#troubleshooting)

---

## 🏠 Local Development Setup

### Automated Installation

#### Windows
```bash
# Run the installation script
install.bat
```

#### Linux/Mac
```bash
# Make script executable
chmod +x install.sh

# Run the installation script
./install.sh
```

### Manual Installation

#### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

#### Step 2: Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/civic_sense_db
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

#### Step 3: Start Services

**Terminal 1 - MongoDB:**
```bash
mongod
```

**Terminal 2 - Backend:**
```bash
cd backend
npm start
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm start
```

---

## ⚙️ Environment Configuration

### Backend Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Backend server port | 5000 | Yes |
| `MONGODB_URI` | MongoDB connection string | localhost | Yes |
| `JWT_SECRET` | Secret key for JWT | - | Yes |
| `JWT_EXPIRE` | Token expiration time | 7d | Yes |
| `FRONTEND_URL` | Frontend URL for CORS | localhost:3000 | Yes |
| `EMAIL_HOST` | SMTP server host | - | No |
| `EMAIL_PORT` | SMTP server port | 587 | No |
| `EMAIL_USER` | Email username | - | No |
| `EMAIL_PASSWORD` | Email password | - | No |

### Frontend Configuration

Update API base URL in `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
// For production: 'https://your-api-domain.com/api'
```

Update Socket URL in `frontend/src/services/socketService.js`:
```javascript
const SOCKET_URL = 'http://localhost:5000';
// For production: 'https://your-api-domain.com'
```

---

## 💾 Database Setup

### Local MongoDB

#### Install MongoDB
- **Windows**: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- **Mac**: `brew install mongodb-community`
- **Linux**: `sudo apt-get install mongodb`

#### Start MongoDB
```bash
# Windows
mongod

# Mac/Linux
sudo systemctl start mongodb
```

#### Verify Connection
```bash
mongo
> show dbs
> use civic_sense_db
```

### MongoDB Atlas (Cloud)

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/civic_sense_db
```

### Database Indexes

The application automatically creates these indexes:
- `users.email` - Unique index
- `issues.location` - 2dsphere geospatial index
- `issues.status` - Regular index
- `issues.priority` - Regular index

---

## 🌐 Production Deployment

### Backend Deployment (Heroku)

#### 1. Install Heroku CLI
```bash
npm install -g heroku
```

#### 2. Login and Create App
```bash
heroku login
heroku create civic-sense-api
```

#### 3. Set Environment Variables
```bash
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_production_secret
heroku config:set FRONTEND_URL=https://your-frontend-domain.com
```

#### 4. Deploy
```bash
cd backend
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

### Backend Deployment (Railway)

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add environment variables
5. Deploy

### Frontend Deployment (Vercel)

#### 1. Install Vercel CLI
```bash
npm install -g vercel
```

#### 2. Deploy
```bash
cd frontend
vercel
```

#### 3. Configure
- Update API URLs in code
- Set environment variables in Vercel dashboard

### Frontend Deployment (Netlify)

1. Build the app:
```bash
cd frontend
npm run build
```

2. Deploy:
- Drag `build` folder to [netlify.com/drop](https://app.netlify.com/drop)
- Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## 🔧 Configuration Options

### Map Configuration

Update default map center in `backend/.env`:
```env
DEFAULT_MAP_CENTER_LAT=13.0827
DEFAULT_MAP_CENTER_LNG=80.2707
```

Update in frontend pages:
```javascript
// MapPage.js, ReportIssuePage.js
const [center] = useState([13.0827, 80.2707]); // [lat, lng]
```

### Email Configuration

#### Gmail Setup
1. Enable 2-factor authentication
2. Generate app password
3. Update `.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

#### Other Email Providers
- **Outlook**: smtp-mail.outlook.com:587
- **Yahoo**: smtp.mail.yahoo.com:587
- **SendGrid**: smtp.sendgrid.net:587

### File Upload Configuration

Update in `backend/.env`:
```env
MAX_FILE_SIZE=5242880  # 5MB in bytes
UPLOAD_PATH=./uploads
```

Update in `backend/controllers/issueController.js`:
```javascript
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    // Configure allowed file types
  }
});
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in `.env`
- Verify MongoDB service status

#### 2. Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

#### 3. CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Update `FRONTEND_URL` in backend `.env`
- Check CORS configuration in `server.js`

#### 4. JWT Token Invalid
```
Error: Token is invalid or expired
```
**Solution:**
- Clear browser localStorage
- Login again
- Check JWT_SECRET matches

#### 5. Image Upload Fails
```
Error: File too large
```
**Solution:**
- Check file size < 5MB
- Verify `uploads` folder exists
- Check file permissions

#### 6. Map Not Loading
```
Leaflet map not displaying
```
**Solution:**
- Check internet connection
- Verify Leaflet CSS is loaded
- Check browser console for errors

### Debug Mode

Enable detailed logging:

**Backend:**
```javascript
// server.js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

**Frontend:**
```javascript
// Add to any component
console.log('Debug:', data);
```

### Performance Optimization

#### Backend
```javascript
// Enable compression
const compression = require('compression');
app.use(compression());

// Enable caching
app.use(express.static('public', { maxAge: '1d' }));
```

#### Frontend
```javascript
// Lazy load components
const MapPage = React.lazy(() => import('./pages/MapPage'));

// Use React.memo for expensive components
export default React.memo(ExpensiveComponent);
```

---

## 📊 Monitoring & Logging

### Backend Logging

Install Winston:
```bash
npm install winston
```

Configure logger:
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Error Tracking

Use Sentry for production:
```bash
npm install @sentry/node
```

```javascript
const Sentry = require('@sentry/node');
Sentry.init({ dsn: 'your-sentry-dsn' });
```

---

## 🔒 Security Best Practices

### Production Checklist

- [ ] Change JWT_SECRET to strong random string
- [ ] Use HTTPS for all connections
- [ ] Enable rate limiting
- [ ] Implement input sanitization
- [ ] Use environment variables for secrets
- [ ] Enable CORS only for trusted domains
- [ ] Implement CSP headers
- [ ] Regular security updates
- [ ] Database backups
- [ ] Monitor logs for suspicious activity

### Rate Limiting

```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## 📈 Scaling

### Horizontal Scaling
- Use load balancer (Nginx, AWS ELB)
- Deploy multiple backend instances
- Use Redis for session storage
- Implement caching layer

### Database Scaling
- MongoDB replica sets
- Sharding for large datasets
- Read replicas
- Database indexing

### CDN for Static Assets
- Cloudflare
- AWS CloudFront
- Vercel Edge Network

---

## 🎯 Next Steps

1. ✅ Complete local setup
2. ✅ Test all features
3. ✅ Configure production environment
4. ✅ Deploy to cloud
5. ✅ Set up monitoring
6. ✅ Configure backups
7. ✅ Launch! 🚀

---

## 📞 Support

For issues and questions:
- Check documentation files
- Use in-app chatbot
- Review error logs
- Check GitHub issues

---

**Happy Deploying! 🎉**

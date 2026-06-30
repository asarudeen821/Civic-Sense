# 🚀 GitHub & Vercel Deployment Guide

## 📋 Overview

This guide will help you deploy your Civic Sense MERN stack application:
- **Frontend** → Vercel
- **Backend** → Railway (recommended) or Render
- **Database** → MongoDB Atlas (cloud)

---

## 📦 Phase 1: Prepare Your Code for GitHub

### Step 1: Create Environment-Specific Files

#### 1.1 Create `.env.example` in Backend Folder

Create `backend/.env.example`:
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_production_secret_key
JWT_EXPIRE=7d
FRONTEND_URL=https://your-app.vercel.app
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

#### 1.2 Create `.env.production` in Frontend Folder

Create `frontend/.env.production`:
```env
REACT_APP_API_URL=https://your-backend.railway.app
REACT_APP_SOCKET_URL=https://your-backend.railway.app
```

### Step 2: Update API Configuration

#### 2.1 Update `frontend/src/services/api.js`

Make the API URL dynamic:

```javascript
// Replace hardcoded localhost URL with environment variable
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = {
  baseURL: API_BASE_URL,
  // ... rest of the code
};
```

#### 2.2 Update `frontend/src/services/socketService.js`

```javascript
// Replace hardcoded localhost URL
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

export const socketService = {
  // ... use SOCKET_URL
};
```

### Step 3: Add CORS Configuration for Production

Update `backend/server.js`:

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### Step 4: Create Vercel Configuration

Create `vercel.json` in the **frontend** folder:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "build" }
    }
  ],
  "routes": [
    {
      "src": "/static/(.*)",
      "headers": { "cache-control": "s-maxage=31536000,immutable" },
      "dest": "/static/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ]
}
```

---

## 🗄️ Phase 2: Set Up MongoDB Atlas (Cloud Database)

### Step 1: Create MongoDB Atlas Account

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free
3. Create a new cluster (Free M0 tier)

### Step 2: Configure Database Access

1. Click **Database Access** in left sidebar
2. Click **Add New Database User**
3. Create username and password (save these!)
4. Set role to **Read and write to any database**

### Step 3: Configure Network Access

1. Click **Network Access**
2. Click **Add IP Address**
3. Click **Allow Access from Anywhere** (0.0.0.0/0)
4. Click **Confirm**

### Step 4: Get Connection String

1. Click **Database** → **Connect**
2. Choose **Connect your application**
3. Copy the connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. Replace `<username>` and `<password>` with your credentials
5. Add database name: `/civic_sense_db`

**Final connection string looks like:**
```
mongodb+srv://myuser:MyPassword123@cluster0.abc123.mongodb.net/civic_sense_db?retryWrites=true&w=majority
```

---

## 🚂 Phase 3: Deploy Backend (Railway - Recommended)

### Why Railway?
- ✅ Free tier available
- ✅ Easy deployment from GitHub
- ✅ Auto-deploys on git push
- ✅ Environment variables support
- ✅ No credit card needed

### Step 1: Push Backend to GitHub

#### 3.1.1 Initialize Git Repository

Open Command Prompt in your project folder:

```bash
cd "c:\Users\mohamed asarudeen\Downloads\civic sense\civic-sense-app"
git init
git add .
git commit -m "Initial commit - Civic Sense App"
```

#### 3.1.2 Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **+** → **New repository**
3. Name: `civic-sense-app`
4. Make it **Public** or **Private** (your choice)
5. **Don't** initialize with README (you already have code)
6. Click **Create repository**

#### 3.1.3 Connect Local Repo to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/civic-sense-app.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Railway

#### 3.2.1 Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click **Login** → **Sign in with GitHub**
3. Authorize Railway

#### 3.2.2 Create New Project

1. Click **New Project**
2. Select **Deploy from GitHub repo**
3. Select your `civic-sense-app` repository
4. Railway will detect your backend

#### 3.2.3 Configure Railway

1. Click on your project
2. Go to **Settings** tab
3. Set **Root Directory** to `backend`
4. Add **Environment Variables**:

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/civic_sense_db
JWT_SECRET=your_super_secret_production_key_12345
JWT_EXPIRE=7d
FRONTEND_URL=https://your-app.vercel.app
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
NODE_ENV=production
PORT=5000
```

5. Click **Deploy**

#### 3.2.4 Get Your Backend URL

After deployment:
1. Click **Settings** → **Domains**
2. Copy your URL: `https://civic-sense-app-production.up.railway.app`
3. **Save this URL** - you'll need it for Vercel!

---

## ⚡ Phase 4: Deploy Frontend to Vercel

### Step 1: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** → **Continue with GitHub**
3. Authorize Vercel

### Step 2: Import Your Repository

1. Click **Add New...** → **Project**
2. Under **Import Git Repository**, find `civic-sense-app`
3. Click **Import**

### Step 3: Configure Vercel

#### 3.3.1 Build Settings

- **Framework Preset**: Create React App
- **Root Directory**: `frontend` (click Edit and select frontend folder)
- **Build Command**: `npm run build`
- **Output Directory**: `build`

#### 3.3.2 Environment Variables

Click **Environment Variables** and add:

```
REACT_APP_API_URL=https://your-backend.railway.app
REACT_APP_SOCKET_URL=https://your-backend.railway.app
```

### Step 4: Deploy

1. Click **Deploy**
2. Wait 2-5 minutes for build
3. You'll get a URL: `https://civic-sense-app.vercel.app`

### Step 5: Update Backend CORS

**Important**: Update your backend's CORS to allow Vercel domain:

1. Go back to Railway
2. Add environment variable:
   ```
   FRONTEND_URL=https://civic-sense-app.vercel.app
   ```
3. Redeploy (Railway auto-redeploys)

---

## 🔄 Phase 5: Update & Redeploy

### Making Changes

```bash
# Make your code changes
git add .
git commit -m "Description of changes"
git push origin main
```

**Auto-Deploy**:
- ✅ Railway will auto-deploy backend changes
- ✅ Vercel will auto-deploy frontend changes

### Updating Environment Variables

1. **Railway**: Settings → Variables → Add/Edit → Redeploy
2. **Vercel**: Settings → Environment Variables → Edit → Redeploy

---

## 🧪 Phase 6: Test Your Deployment

### Checklist

- [ ] Frontend loads without errors
- [ ] Can register a new user
- [ ] Can login
- [ ] Can submit complaints
- [ ] Images upload correctly
- [ ] Real-time updates work (Socket.io)
- [ ] Email notifications work

### Debug Common Issues

#### Issue 1: CORS Errors

**Error**: "Access to XMLHttpRequest blocked by CORS policy"

**Solution**:
```javascript
// backend/server.js
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

#### Issue 2: API Calls Failing

**Error**: "Network Error" or 404

**Solution**:
- Check `REACT_APP_API_URL` in Vercel environment variables
- Ensure it matches your Railway URL exactly
- No trailing slash!

#### Issue 3: Socket Connection Fails

**Solution**:
```javascript
// frontend/src/services/socketService.js
import { io } from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

export const socket = io(SOCKET_URL, {
  transports: ['websocket', 'polling'],
  reconnection: true
});
```

#### Issue 4: Images Not Uploading

**Solution**:
Railway has ephemeral filesystem. For production:
- Use Cloudinary or AWS S3 for image storage
- Or disable image uploads temporarily

---

## 🎯 Alternative: Deploy Backend to Render

If you prefer Render over Railway:

### Step 1: Create Render Account

1. Go to [render.com](https://render.com)
2. Sign up with GitHub

### Step 2: Create Web Service

1. Click **New** → **Web Service**
2. Connect your repository
3. Configure:
   - **Name**: civic-sense-backend
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node

### Step 3: Add Environment Variables

Same as Railway (copy from Phase 3)

### Step 4: Deploy

Click **Create Web Service**

---

## 📊 Deployment Architecture

```
┌─────────────────┐
│   Users         │
└────────┬────────┘
         │
    ┌────▼────┐
    │ Vercel  │ (Frontend - React)
    │  CDN    │ https://civic-sense.vercel.app
    └────┬────┘
         │ API Calls
    ┌────▼────┐
    │ Railway │ (Backend - Express/Node)
    │  Cloud  │ https://civic-sense.up.railway.app
    └────┬────┘
         │
    ┌────▼────┐
    │ MongoDB │ (Database - Atlas)
    │  Atlas  │ Cloud Database
    └─────────┘
```

---

## 🔐 Security Best Practices

### 1. Never Commit Secrets

```bash
# These files are in .gitignore - NEVER commit them:
.env
.env.local
.env.production
```

### 2. Use Strong JWT Secret

Generate a strong secret:
```bash
# Node.js one-liner
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. Enable HTTPS

- ✅ Vercel: Automatic HTTPS
- ✅ Railway: Automatic HTTPS

### 4. Rate Limiting

Add to `backend/server.js`:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## 📈 Monitoring & Logs

### Vercel Logs

1. Go to your project dashboard
2. Click **Activity** tab
3. View deployment logs

### Railway Logs

1. Go to your project
2. Click **Deployments**
3. View real-time logs

### MongoDB Logs

1. Go to Atlas dashboard
2. Click **Logs**
3. View database operations

---

## 🎉 Quick Reference Commands

### Git Commands
```bash
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Your message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main
```

### Deployment Commands
```bash
# Vercel CLI (optional)
npm install -g vercel
vercel --prod

# Check Vercel deployment
vercel ls
```

---

## 🆘 Troubleshooting

### Problem: "Build failed on Vercel"

**Solution**:
1. Check build logs in Vercel dashboard
2. Common issues:
   - Missing dependencies → Check `package.json`
   - Build errors → Run `npm run build` locally first
   - Memory issues → Upgrade Vercel plan

### Problem: "Backend not responding"

**Solution**:
1. Check Railway logs
2. Verify MongoDB connection string
3. Check if all environment variables are set
4. Restart deployment

### Problem: "Cannot read property of undefined"

**Solution**:
- Add fallback values in frontend
- Check API responses match expected format
- Add error handling

---

## ✅ Final Checklist

Before going live:

- [ ] MongoDB Atlas cluster created
- [ ] Backend deployed to Railway/Render
- [ ] Frontend deployed to Vercel
- [ ] All environment variables configured
- [ ] CORS configured correctly
- [ ] User registration works
- [ ] User login works
- [ ] Can submit complaints
- [ ] Images upload (if using cloud storage)
- [ ] Real-time updates work
- [ ] Mobile responsive
- [ ] Error handling in place
- [ ] HTTPS enabled (automatic on Vercel/Railway)

---

## 📞 Support Resources

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Railway Docs**: [docs.railway.app](https://docs.railway.app)
- **MongoDB Atlas**: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)
- **React Deployment**: [reactjs.org/docs/deployment.html](https://reactjs.org/docs/deployment.html)

---

## 🚀 Next Steps

1. ✅ Complete this deployment guide
2. ✅ Test all features in production
3. ✅ Set up custom domain (optional)
4. ✅ Configure email notifications
5. ✅ Set up monitoring/alerts
6. ✅ Share your app! 🎉

---

**Need Help?** Check the logs, review error messages, and refer to the documentation links above.

**Happy Deploying! 🎊**

# Voice Assistance & Travel Map - Complete Guide

## 🎤 Voice Assistance Features

### How Voice Recognition Works

The voice assistance feature uses the **Web Speech API** (SpeechRecognition) built into modern browsers.

### Supported Browsers
- ✅ Google Chrome (Recommended)
- ✅ Microsoft Edge
- ✅ Opera
- ❌ Firefox (Limited support)
- ❌ Safari (Not supported)

### Voice Input Fields

1. **Issue Title** - Voice button next to title field
2. **Description** - Large voice button for detailed complaints
3. **Address** - Voice input for location details

### How to Use Voice Input

1. **Click Microphone Button** 🎤
   - Button turns red when recording
   - Pulsing animation indicates active recording

2. **Allow Microphone Permission**
   - Browser will ask for microphone access
   - Click "Allow" to enable voice input

3. **Speak Clearly**
   - Speak at normal pace
   - Stay close to microphone
   - Avoid background noise

4. **Stop Recording**
   - Click the stop button (red square icon)
   - Or recording auto-stops after silence

5. **Edit Text**
   - Voice text appears in the field
   - You can edit manually after recording

### Troubleshooting Voice Issues

**Problem: Voice not capturing**
- Solution: Use Chrome or Edge browser
- Check microphone permissions in browser settings
- Ensure microphone is not muted
- Test microphone with /test page

**Problem: Inaccurate transcription**
- Solution: Speak more clearly and slowly
- Reduce background noise
- Use better quality microphone
- Speak in English (default language)

**Problem: "Not supported" error**
- Solution: Switch to Chrome or Edge
- Update browser to latest version
- Check browser compatibility

## 🚗 Travel Map (Waze-Style) Features

### Real-Time Navigation

The travel map provides Waze-like navigation with real-time issue alerts.

### Key Features

1. **GPS Tracking**
   - Continuous location updates
   - Shows current speed (km/h)
   - Displays heading direction
   - Route trail visualization

2. **Issue Alerts**
   - Visual alerts (red banner)
   - Voice announcements
   - Distance calculations
   - Priority-based warnings

3. **Auto-Centering**
   - Map follows your movement
   - Toggle on/off with compass button
   - Smooth animations

4. **Alert Radius**
   - 200m - City driving
   - 500m - Default
   - 1km - Highway
   - 2km - Long distance

### How to Use Travel Mode

1. **Open Travel Map**
   - Click "Travel Mode" in navbar
   - Or access via /travel-map

2. **Allow GPS Permission**
   - Browser asks for location access
   - Click "Allow" for tracking

3. **Start Navigation**
   - Click "Start Navigation" button
   - Button turns green when active
   - Speed and alerts appear

4. **Drive Safely**
   - Map auto-centers on your location
   - Alerts appear when approaching issues
   - Voice announces warnings

5. **Adjust Settings**
   - Toggle voice on/off 🔊
   - Toggle auto-center 🧭
   - Change alert radius

### Alert System

**Visual Alerts:**
- Red banner at bottom of screen
- Shake animation for attention
- Shows issue type and distance

**Voice Alerts:**
- Speaks warning message
- Example: "Warning! Critical Pothole ahead in 250 meters"
- Can be toggled on/off

**Priority Levels:**
- 🛑 Critical - Red markers, urgent voice
- ⚠️ Major - Orange markers, warning voice
- ⚠️ Minor - Green markers, info voice

### MongoDB Integration

**Real-Time Updates:**
- Issues refresh every 30 seconds
- New reports appear automatically
- Status updates reflected instantly

**Database Query:**
- Fetches Pending and In Progress issues
- Filters by location and radius
- Sorts by priority score

**Data Flow:**
1. User reports issue → MongoDB
2. Travel map fetches from MongoDB
3. GPS checks nearby issues
4. Alerts triggered based on distance
5. Voice/visual notifications shown

## 🎨 Custom Cursor Design

The application features custom cursor icons:

- **Default Cursor**: Purple arrow pointer
- **Clickable Elements**: Star pointer
- **Text Fields**: Line cursor

## 🧪 Testing Features

### Test Page (/test)

Access the test page to verify:
- Voice recognition support
- Database connectivity
- Issue count in MongoDB
- Browser compatibility

### How to Test

1. Navigate to `/test`
2. Check voice recognition status
3. Test microphone with "Test Voice" button
4. Verify database connection
5. View issue count from MongoDB

## 📊 Database Connection

### MongoDB Setup

**Connection String:**
```
mongodb://localhost:27017/civic_sense_db
```

**Collections:**
- users - User accounts
- issues - Reported problems
- notifications - User alerts

### API Endpoints

**Get Issues:**
```
GET /api/issues?status=Pending,In Progress&limit=1000
```

**Create Issue:**
```
POST /api/issues
Body: FormData with title, description, location, images
```

**Update Status:**
```
PUT /api/issues/:id/status
Body: { status: "Resolved", message: "Fixed" }
```

## 🔧 Configuration

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/civic_sense_db
FRONTEND_URL=http://localhost:3000
```

### Frontend (api.js)
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## 🚀 Starting the Application

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm start
```

### Both Together
```bash
# From root directory
npm start
```

## ✅ Verification Checklist

- [ ] MongoDB running on port 27017
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Microphone permissions granted
- [ ] GPS permissions granted
- [ ] Using Chrome or Edge browser
- [ ] Issues visible in database
- [ ] Voice recognition working
- [ ] Travel map tracking location
- [ ] Alerts appearing correctly

## 🆘 Common Issues & Solutions

### Voice Not Working
1. Check browser (use Chrome/Edge)
2. Allow microphone permissions
3. Test on /test page
4. Check microphone hardware
5. Reduce background noise

### Travel Map Not Tracking
1. Allow GPS permissions
2. Check location services enabled
3. Ensure good GPS signal
4. Try outdoor location
5. Refresh page and retry

### No Issues Showing
1. Verify MongoDB is running
2. Check backend is running
3. Ensure issues exist in database
4. Check network connection
5. View browser console for errors

### Database Connection Failed
1. Start MongoDB service
2. Check connection string in .env
3. Verify port 27017 is available
4. Check MongoDB logs
5. Test with MongoDB Compass

## 📱 Mobile Usage

The application is fully responsive:
- Touch-friendly buttons
- Mobile GPS support
- Responsive layouts
- Optimized for small screens

## 🔒 Privacy & Security

- GPS data not stored permanently
- Voice data processed locally
- No audio recordings saved
- Location used only for alerts
- Government civic system notice displayed

## 📞 Support

For issues or questions:
- Check /test page for diagnostics
- View browser console for errors
- Ensure all services are running
- Verify permissions are granted

---

**Developer:** Mohamed Asarudeen
**System:** Government Civic Management
**Version:** 1.0.0

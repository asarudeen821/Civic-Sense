const express = require('express');
const cors = require('cors');
const { analyzePriority } = require('./services/aiPriorityService');

const app = express();
const PORT = 5000;

// Enhanced CORS configuration
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Length', 'X-Foo', 'X-Bar']
}));

// Handle preflight requests
app.options('*', cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Add explicit CORS headers for all responses
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Content-Length, X-Requested-With');
  res.header('Access-Control-Allow-Credentials', 'true');
  next();
});

// Test routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Civic Sense API is running',
    timestamp: new Date().toISOString()
  });
});

// Mock issues endpoint - All issues visible to all users
app.get('/api/issues', (req, res) => {
  const mockIssues = [
    {
      _id: '1',
      title: 'Large Pothole Causing Accidents',
      category: 'Pothole',
      description: 'Large pothole on main road causing vehicle damage',
      status: 'Pending',
      priority: { level: 'Major', score: 8, color: '#f59e0b' },
      location: {
        coordinates: [80.2707, 13.0827]
      },
      address: 'Main Street, Near City Mall',
      reportedBy: 'John Doe',
      reportedAt: '2024-01-15T10:30:00Z',
      upvotes: 15,
      comments: 8
    },
    {
      _id: '2',
      title: 'Traffic Signal Not Working - Emergency',
      category: 'Traffic Signal',
      description: 'Traffic signal not working - causing accidents',
      status: 'In Progress',
      priority: { level: 'Critical', score: 12, color: '#dc2626' },
      location: {
        coordinates: [80.2710, 13.0830]
      },
      address: 'Junction Road & Park Avenue',
      reportedBy: 'Jane Smith',
      reportedAt: '2024-01-14T08:15:00Z',
      upvotes: 32,
      comments: 12,
      assignedTo: 'Traffic Department',
      estimatedResolution: '2024-01-20T18:00:00Z'
    },
    {
      _id: '3',
      title: 'Street Lights Not Working',
      category: 'Street Light',
      description: 'Multiple street lights not working - safety concern',
      status: 'Pending',
      priority: { level: 'Major', score: 7, color: '#f59e0b' },
      location: {
        coordinates: [80.2705, 13.0825]
      },
      address: 'Residential Area, Block A',
      reportedBy: 'Mike Johnson',
      reportedAt: '2024-01-16T19:45:00Z',
      upvotes: 8,
      comments: 3
    },
    {
      _id: '4',
      title: 'Garbage Bins Overflowing',
      category: 'Garbage',
      description: 'Overflowing garbage bins - health hazard',
      status: 'Solved',
      priority: { level: 'Minor', score: 5, color: '#10b981' },
      location: {
        coordinates: [80.2715, 13.0835]
      },
      address: 'Market Street',
      reportedBy: 'Sarah Wilson',
      reportedAt: '2024-01-10T14:20:00Z',
      resolvedAt: '2024-01-12T16:30:00Z',
      upvotes: 5,
      comments: 2,
      assignedTo: 'Sanitation Department'
    },
    {
      _id: '5',
      title: 'No Water Supply - Urgent',
      category: 'Water Supply',
      description: 'No water supply for 3 days in the entire area',
      status: 'In Progress',
      priority: { level: 'Critical', score: 14, color: '#dc2626' },
      location: {
        coordinates: [80.2700, 13.0820]
      },
      address: 'Green Valley Colony',
      reportedBy: 'David Brown',
      reportedAt: '2024-01-17T06:00:00Z',
      upvotes: 45,
      comments: 20,
      assignedTo: 'Water Department',
      estimatedResolution: '2024-01-19T12:00:00Z'
    }
  ];
  
  // Filter based on query parameters but show all by default
  let filteredIssues = mockIssues;
  
  if (req.query.status) {
    const statusFilter = req.query.status.split(',');
    filteredIssues = mockIssues.filter(issue => statusFilter.includes(issue.status));
  }
  
  res.json({
    success: true,
    data: filteredIssues,
    total: filteredIssues.length,
    message: 'All public complaints visible to everyone until resolved'
  });
});

// Update issue status endpoint
app.put('/api/issues/:id/status', (req, res) => {
  const { status } = req.body;
  res.json({
    success: true,
    message: `Status updated to ${status}`,
    data: {
      _id: req.params.id,
      status: status,
      updatedAt: new Date().toISOString()
    }
  });
});

// Mock issue creation - Public complaints visible to all with AI priority
app.post('/api/issues', (req, res) => {
  const { title, description, category } = req.body;
  
  // AI analyzes priority based on content
  const priority = analyzePriority(title || '', description || '', category || 'Other');
  
  res.json({
    success: true,
    message: `Complaint reported successfully with ${priority.level} priority (${priority.confidence}% confidence)`,
    data: {
      _id: 'new-issue-' + Date.now(),
      title,
      description,
      category,
      status: 'Pending',
      priority: priority,
      reportedBy: req.body.reporterName || 'Anonymous',
      reportedAt: new Date().toISOString(),
      upvotes: 0,
      comments: 0,
      visibility: 'public',
      location: req.body.location
    }
  });
});

// Upvote/Support an issue
app.post('/api/issues/:id/upvote', (req, res) => {
  res.json({
    success: true,
    message: 'Your support has been recorded',
    data: {
      upvotes: Math.floor(Math.random() * 50) + 1
    }
  });
});

// Add comment to issue
app.post('/api/issues/:id/comments', (req, res) => {
  res.json({
    success: true,
    message: 'Comment added successfully',
    data: {
      _id: 'comment-' + Date.now(),
      text: req.body.text,
      author: req.body.author || 'Anonymous',
      createdAt: new Date().toISOString()
    }
  });
});

// Mock leaderboard endpoint
app.get('/api/innovative/leaderboard', (req, res) => {
  const mockLeaderboard = [
    {
      _id: 'user1',
      name: 'John Doe',
      points: 1250,
      level: 'Gold',
      issuesReported: 25,
      issuesResolved: 18
    },
    {
      _id: 'user2',
      name: 'Jane Smith',
      points: 980,
      level: 'Silver',
      issuesReported: 20,
      issuesResolved: 15
    },
    {
      _id: 'user3',
      name: 'Mike Johnson',
      points: 750,
      level: 'Bronze',
      issuesReported: 15,
      issuesResolved: 12
    }
  ];
  
  res.json({
    success: true,
    data: mockLeaderboard
  });
});

// Mock travel reports endpoint
app.get('/api/travel/reports', (req, res) => {
  const mockReports = [
    {
      _id: 'r1',
      type: 'traffic',
      description: 'Heavy traffic jam',
      location: {
        coordinates: [80.2708, 13.0828]
      },
      createdAt: new Date().toISOString()
    },
    {
      _id: 'r2',
      type: 'accident',
      description: 'Minor accident reported',
      location: {
        coordinates: [80.2712, 13.0832]
      },
      createdAt: new Date().toISOString()
    }
  ];
  
  res.json({
    success: true,
    data: mockReports
  });
});

// Mock travel report creation
app.post('/api/travel/reports', (req, res) => {
  res.json({
    success: true,
    message: 'Report created successfully',
    data: {
      _id: 'new-report-' + Date.now(),
      ...req.body,
      createdAt: new Date().toISOString()
    }
  });
});

// Mock route endpoint
app.post('/api/travel/route', (req, res) => {
  res.json({
    success: true,
    data: {
      distance: '5.2 km',
      duration: '12 mins',
      duration_in_traffic: '15 mins',
      summary: 'Main route via Highway',
      start_address: 'Current Location',
      end_address: req.body.destination || 'Destination',
      steps: [
        {
          instruction: 'Head north on Main Street',
          end_location: { lat: 13.0830, lng: 80.2710 }
        },
        {
          instruction: 'Turn right onto Highway',
          end_location: { lat: 13.0835, lng: 80.2715 }
        },
        {
          instruction: 'Continue straight for 3 km',
          end_location: { lat: 13.0840, lng: 80.2720 }
        }
      ],
      polyline_points: [
        { lat: 13.0827, lng: 80.2707 },
        { lat: 13.0830, lng: 80.2710 },
        { lat: 13.0835, lng: 80.2715 },
        { lat: 13.0840, lng: 80.2720 }
      ]
    }
  });
});

// Mock geocode endpoint
app.post('/api/travel/geocode', (req, res) => {
  res.json({
    success: true,
    data: {
      location: {
        lat: 13.0840 + Math.random() * 0.01,
        lng: 80.2720 + Math.random() * 0.01
      },
      address: req.body.address || 'Geocoded Location'
    }
  });
});

// Mock auth endpoints - Accept any credentials for testing
app.post('/api/auth/login', (req, res) => {
  const { email, role } = req.body;

  // Accept any email for testing (no password required)
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Please provide email'
    });
  }

  // Use the role from request or default to 'citizen'
  const userRole = role || 'citizen';

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      token: 'mock-token-' + Date.now(),
      user: {
        id: '1',
        name: email.split('@')[0] || 'Test User',
        email: email || 'test@example.com',
        role: userRole,
        phone: '+1234567890',
        avatar: null
      }
    }
  });
});

app.post('/api/auth/register', (req, res) => {
  const { email, name } = req.body;
  
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Please provide email'
    });
  }
  
  res.json({
    success: true,
    message: 'User registered successfully',
    data: {
      token: 'mock-token-' + Date.now(),
      user: {
        id: 'new-' + Date.now(),
        name: name || email.split('@')[0] || 'New User',
        email: email,
        role: 'citizen'
      }
    }
  });
});

// Mock user profile endpoint
app.get('/api/auth/me', (req, res) => {
  res.json({
    success: true,
    data: {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'user'
    }
  });
});

// Mock admin dashboard endpoint
app.get('/api/admin/dashboard', (req, res) => {
  res.json({
    success: true,
    data: {
      overview: {
        totalIssues: 125,
        pendingIssues: 35,
        inProgressIssues: 28,
        solvedIssues: 32,
        resolvedIssues: 30,
        criticalIssues: 10,
        recentIssues: 15,
        avgResolutionTime: '3.5 days'
      }
    }
  });
});

// Mock analytics endpoints
app.get('/api/analytics', (req, res) => {
  res.json({
    success: true,
    data: {
      totalReports: 125,
      resolvedReports: 52,
      pendingReports: 35,
      inProgressReports: 28,
      categoryBreakdown: {
        'Pothole': 35,
        'Traffic Signal': 20,
        'Street Light': 25,
        'Garbage': 15,
        'Water Supply': 30
      },
      monthlyTrend: [
        { month: 'Jan', count: 45 },
        { month: 'Feb', count: 52 },
        { month: 'Mar', count: 28 }
      ]
    }
  });
});

// Analytics heatmap endpoint
app.get('/api/analytics/heatmap', (req, res) => {
  const mockHeatmapData = [
    { lat: 13.0827, lng: 80.2707, intensity: 8, category: 'Pothole', status: 'Pending' },
    { lat: 13.0830, lng: 80.2710, intensity: 6, category: 'Traffic Signal', status: 'In Progress' },
    { lat: 13.0825, lng: 80.2705, intensity: 5, category: 'Street Light', status: 'Pending' },
    { lat: 13.0835, lng: 80.2715, intensity: 3, category: 'Garbage', status: 'Resolved' },
    { lat: 13.0820, lng: 80.2700, intensity: 9, category: 'Water Supply', status: 'In Progress' }
  ];
  res.json({
    success: true,
    data: mockHeatmapData,
    count: mockHeatmapData.length
  });
});

// Analytics trends endpoint
app.get('/api/analytics/trends', (req, res) => {
  const days = parseInt(req.query.days) || 30;
  const mockTrends = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    // Random categories for each day
    const categories = ['Pothole', 'Traffic Signal', 'Street Light', 'Garbage', 'Water Supply'];
    categories.forEach(category => {
      if (Math.random() > 0.5) {
        mockTrends.push({
          _id: { date: dateStr, category },
          count: Math.floor(Math.random() * 10) + 1
        });
      }
    });
  }
  
  res.json({
    success: true,
    data: mockTrends
  });
});

// Analytics insights endpoint (public for test server)
app.get('/api/analytics/insights', (req, res) => {
  res.json({
    success: true,
    data: {
      problematicAreas: [
        { _id: 'Main Street', count: 15, avgPriority: 8.5, categories: ['Pothole', 'Traffic Signal'] },
        { _id: 'Market Area', count: 12, avgPriority: 7.2, categories: ['Garbage', 'Street Light'] },
        { _id: 'Residential Zone', count: 8, avgPriority: 6.8, categories: ['Water Supply'] }
      ],
      commonIssues: [
        { _id: 'Pothole', count: 35 },
        { _id: 'Water Supply', count: 30 },
        { _id: 'Street Light', count: 25 },
        { _id: 'Traffic Signal', count: 20 },
        { _id: 'Garbage', count: 15 }
      ],
      resourceSuggestions: [
        { _id: 'Pothole', count: 12, avgPriority: 8.2 },
        { _id: 'Water Supply', count: 8, avgPriority: 7.5 }
      ],
      recommendations: [
        { type: 'area_focus', message: 'Focus resources on Main Street with 15 pending issues', priority: 'high' },
        { type: 'issue_type', message: 'Pothole is the most common issue type with 35 reports', priority: 'medium' }
      ]
    }
  });
});

// Analytics frequency endpoint
app.get('/api/analytics/frequency', (req, res) => {
  res.json({
    success: true,
    data: {
      total: 5,
      categories: {
        'Pothole': 2,
        'Traffic Signal': 1,
        'Street Light': 1,
        'Water Supply': 1
      }
    }
  });
});

// Catch all for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Test Server running on port ${PORT}`);
  console.log(`📍 Environment: test`);
  console.log('✅ CORS enabled for localhost:3000');
  console.log('🗺️ Mock endpoints available:');
  console.log('   - GET  /api/health');
  console.log('   - GET  /api/issues');
  console.log('   - POST /api/issues');
  console.log('   - PUT  /api/issues/:id/status');
  console.log('   - GET  /api/analytics');
  console.log('   - GET  /api/analytics/heatmap');
  console.log('   - GET  /api/analytics/trends');
  console.log('   - GET  /api/analytics/insights');
  console.log('   - GET  /api/analytics/frequency');
  console.log('   - GET  /api/travel/reports');
  console.log('   - POST /api/travel/reports');
  console.log('   - POST /api/travel/route');
  console.log('   - POST /api/travel/geocode');
  console.log('   - POST /api/auth/login');
  console.log('   - POST /api/auth/register');
  console.log('   - GET  /api/auth/me');
  console.log('   - GET  /api/innovative/leaderboard');
  console.log('   - GET  /api/admin/dashboard');
});
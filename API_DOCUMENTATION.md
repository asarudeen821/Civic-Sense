# 📡 Civic Sense API Documentation

Base URL: `http://localhost:5000/api`

## 🔐 Authentication

All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 📚 API Endpoints

### 1. Authentication APIs

#### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "address": {
    "street": "123 Main St",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "zipCode": "600001"
  }
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "citizen"
    },
    "token": "jwt_token_here"
  }
}
```

#### Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "citizen",
      "avatar": "default-avatar.png"
    },
    "token": "jwt_token_here"
  }
}
```

#### Get Current User
```http
GET /api/auth/me
```
🔒 **Protected Route**

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "citizen",
    "issuesReported": ["issue_id_1", "issue_id_2"]
  }
}
```

#### Update Profile
```http
PUT /api/auth/profile
```
🔒 **Protected Route**

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "+9876543210",
  "notificationPreferences": {
    "email": true,
    "push": false
  }
}
```

---

### 2. Issue APIs

#### Get All Issues
```http
GET /api/issues
```

**Query Parameters:**
- `status` - Filter by status (Pending, In Progress, Resolved)
- `category` - Filter by category
- `priority` - Filter by priority level
- `search` - Search in title/description
- `lat` - Latitude for location-based search
- `lng` - Longitude for location-based search
- `radius` - Search radius in meters (default: 5000)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20, max: 100)
- `fields` - Comma-separated fields to return (e.g., title,status,location,priority)

**Example:**
```http
GET /api/issues?status=Pending&category=Pothole&lat=13.0827&lng=80.2707&radius=1000&page=1&limit=20&fields=title,status,location,priority
```

**Response (200):**
```json
{
  "success": true,
  "count": 10,
  "page": 1,
  "totalPages": 5,
  "totalCount": 100,
  "data": [
    {
      "_id": "issue_id",
      "title": "Large pothole on Main Street",
      "description": "Dangerous pothole needs attention",
      "category": "Pothole",
      "location": {
        "type": "Point",
        "coordinates": [80.2707, 13.0827],
        "address": "Main Street, Chennai"
      },
      "reportedBy": {
        "_id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "status": "Pending",
      "priority": {
        "score": 7,
        "level": "High"
      },
      "upvotes": ["user_id_1", "user_id_2"],
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### Get Single Issue
```http
GET /api/issues/:id
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "issue_id",
    "title": "Large pothole",
    "description": "Detailed description",
    "category": "Pothole",
    "images": [
      {
        "url": "uploads/issue-123.jpg",
        "uploadedAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "comments": [
      {
        "user": {
          "_id": "user_id",
          "name": "Jane Doe"
        },
        "text": "This is really bad!",
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "updates": [
      {
        "message": "Issue assigned to authority",
        "updatedBy": "admin_id",
        "timestamp": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

#### Create Issue
```http
POST /api/issues
```
🔒 **Protected Route**

**Content-Type:** `multipart/form-data`

**Form Data:**
- `title` (required) - Issue title
- `description` (required) - Issue description
- `category` (required) - Issue category
- `address` - Location address
- `location[lat]` (required) - Latitude
- `location[lng]` (required) - Longitude
- `images` - Image files (max 5)

**Response (201):**
```json
{
  "success": true,
  "message": "Issue reported successfully",
  "data": {
    "_id": "new_issue_id",
    "title": "New Issue",
    "priority": {
      "score": 5,
      "level": "Medium"
    },
    "aiCategory": "Pothole"
  }
}
```

#### Update Issue Status
```http
PUT /api/issues/:id/status
```
🔒 **Protected Route** (Admin/Authority only)

**Request Body:**
```json
{
  "status": "In Progress",
  "message": "Work has started on this issue"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Issue status updated",
  "data": {
    "_id": "issue_id",
    "status": "In Progress",
    "updates": [...]
  }
}
```

#### Upvote Issue
```http
POST /api/issues/:id/upvote
```
🔒 **Protected Route**

**Response (200):**
```json
{
  "success": true,
  "message": "Issue upvoted",
  "data": {
    "upvotes": 5
  }
}
```

#### Add Comment
```http
POST /api/issues/:id/comment
```
🔒 **Protected Route**

**Request Body:**
```json
{
  "text": "This issue is really important!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Comment added",
  "data": {
    "comments": [...]
  }
}
```

---

### 3. Admin APIs

#### Get Dashboard Statistics
```http
GET /api/admin/dashboard
```
🔒 **Protected Route** (Admin/Authority only)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalIssues": 150,
      "pendingIssues": 45,
      "inProgressIssues": 30,
      "resolvedIssues": 75,
      "criticalIssues": 5,
      "highPriorityIssues": 15,
      "recentIssues": 20,
      "totalUsers": 500,
      "avgResolutionTime": "48 hours"
    },
    "issuesByCategory": [
      {
        "_id": "Pothole",
        "count": 50
      }
    ],
    "resolutionRate": "50.00"
  }
}
```

#### Get Priority Alerts
```http
GET /api/admin/alerts
```
🔒 **Protected Route** (Admin/Authority only)

**Response (200):**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "issue_id",
      "title": "Critical Issue",
      "priority": {
        "score": 9,
        "level": "Critical"
      },
      "reportedBy": {
        "name": "John Doe",
        "phone": "+1234567890"
      }
    }
  ]
}
```

#### Assign Issue
```http
PUT /api/admin/issues/:id/assign
```
🔒 **Protected Route** (Admin only)

**Request Body:**
```json
{
  "authorityId": "authority_user_id"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Issue assigned successfully",
  "data": {
    "_id": "issue_id",
    "assignedTo": "authority_user_id",
    "status": "In Progress"
  }
}
```

#### Get All Users
```http
GET /api/admin/users?role=citizen
```
🔒 **Protected Route** (Admin only)

**Response (200):**
```json
{
  "success": true,
  "count": 100,
  "data": [
    {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "citizen",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### Update User Role
```http
PUT /api/admin/users/:id/role
```
🔒 **Protected Route** (Admin only)

**Request Body:**
```json
{
  "role": "authority"
}
```

#### Recalculate Priorities
```http
POST /api/admin/recalculate-priorities
```
🔒 **Protected Route** (Admin only)

**Response (200):**
```json
{
  "success": true,
  "message": "Priorities recalculated for 50 issues"
}
```

---

### 4. Analytics APIs

#### Get Frequency Analysis
```http
GET /api/analytics/frequency?lat=13.0827&lng=80.2707&radius=500
```

**Query Parameters:**
| Parameter | Type   | Required | Description                              |
|-----------|--------|----------|------------------------------------------|
| lat       | number | Yes      | Latitude for location-based analysis     |
| lng       | number | Yes      | Longitude for location-based analysis    |
| radius    | number | No       | Search radius in meters (default: 500)   |
| cache     | boolean| No       | Use cached data (default: true, refreshes every 15 min) |

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalIssues": 15,
    "categoryBreakdown": {
      "Pothole": 8,
      "Drainage Block": 5,
      "Street Light": 2
    },
    "mostFrequentType": "Pothole",
    "frequencyScore": 8
  }
}
```

---

#### Get Heatmap Data
```http
GET /api/analytics/heatmap?category=Pothole&status=Pending
```

**Query Parameters:**
| Parameter | Type   | Required | Description                    |
|-----------|--------|----------|--------------------------------|
| category  | string | No       | Filter by category             |
| status    | string | No       | Filter by status               |
| cache     | boolean| No       | Use cached data (default: true, refreshes every 15 min) |

**Response (200):**
```json
{
  "success": true,
  "count": 50,
  "data": [
    {
      "lat": 13.0827,
      "lng": 80.2707,
      "intensity": 7,
      "category": "Pothole",
      "status": "Pending"
    }
  ]
}
```

**Use Case:** Visualize issue concentration on maps with intensity-based coloring.

---

#### Get Trends
```http
GET /api/analytics/trends?days=30
```

**Query Parameters:**
| Parameter | Type   | Required | Description                          |
|-----------|--------|----------|--------------------------------------|
| days      | number | No       | Number of days to analyze (default: 30) |

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": {
        "date": "2024-01-01",
        "category": "Pothole"
      },
      "count": 5
    },
    {
      "_id": {
        "date": "2024-01-01",
        "category": "Street Light"
      },
      "count": 3
    }
  ]
}
```

**Use Case:** Track issue reporting patterns over time for trend analysis.

---

#### Get Insights
```http
GET /api/analytics/insights
```
🔒 **Protected Route** (Admin/Authority only)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "problematicAreas": [
      {
        "_id": "Main Street, Chennai",
        "count": 25,
        "avgPriority": 7.5,
        "categories": ["Pothole", "Traffic Signal"]
      }
    ],
    "commonIssues": [
      {
        "_id": "Pothole",
        "count": 50,
        "avgResolutionTime": 172800000
      }
    ],
    "resourceSuggestions": [
      {
        "_id": "Pothole",
        "count": 12,
        "avgPriority": 8.2
      }
    ],
    "recommendations": [
      {
        "type": "area_focus",
        "message": "Focus resources on Main Street with 25 pending issues",
        "priority": "high"
      },
      {
        "type": "issue_type",
        "message": "Pothole is the most common issue type with 50 reports",
        "priority": "medium"
      }
    ]
  }
}
```

**Use Case:** AI-powered insights for resource allocation and priority planning.

---

#### Analytics Overview (Legacy)
```http
GET /api/analytics
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalReports": 125,
    "resolvedReports": 52,
    "pendingReports": 35,
    "inProgressReports": 28,
    "categoryBreakdown": {
      "Pothole": 35,
      "Traffic Signal": 20,
      "Street Light": 25,
      "Garbage": 15,
      "Water Supply": 30
    },
    "monthlyTrend": [
      { "month": "Jan", "count": 45 },
      { "month": "Feb", "count": 52 },
      { "month": "Mar", "count": 28 }
    ]
  }
}
```

> **Note:** This endpoint is deprecated. Use the specific endpoints above for detailed analytics.

---

### 5. Chatbot APIs

#### Send Query
```http
POST /api/chatbot/query
```

**Request Body:**
```json
{
  "message": "How do I report an issue?"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "query": "How do I report an issue?",
    "response": "To report an issue:\n1. Click on the 'Report Issue' button...",
    "confidence": 0.9
  }
}
```

#### Get FAQ
```http
GET /api/chatbot/faq
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "question": "HOW TO REPORT",
      "answer": "To report an issue:\n1. Click on..."
    }
  ]
}
```

---

## 🔌 WebSocket Events

### Connect to Socket.IO
```javascript
const socket = io('http://localhost:5000');
```

### Events

#### Listen for New Issues
```javascript
socket.on('newIssue', (issue) => {
  console.log('New issue reported:', issue);
});
```

#### Listen for Issue Updates
```javascript
socket.on('issueUpdated', (issue) => {
  console.log('Issue updated:', issue);
});
```

#### Listen for Issue Assignments
```javascript
socket.on('issueAssigned', ({ issue, authority }) => {
  console.log('Issue assigned:', issue, authority);
});
```

---

## ❌ Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "User role 'citizen' is not authorized"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal Server Error",
  "error": "Error details (development only)"
}
```

---

## 📝 Notes

- All timestamps are in ISO 8601 format
- Coordinates are in [longitude, latitude] format
- File uploads limited to 5MB per file
- Maximum 5 images per issue
- JWT tokens expire after 7 days (configurable)
- Rate limiting: 100 requests per 15 minutes per IP

---

## 🧪 Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "+1234567890"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Issues
```bash
curl -X GET http://localhost:5000/api/issues
```

### Create Issue (with auth)
```bash
curl -X POST http://localhost:5000/api/issues \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "title=Test Issue" \
  -F "description=Test Description" \
  -F "category=Pothole" \
  -F "location[lat]=13.0827" \
  -F "location[lng]=80.2707" \
  -F "address=Test Address"
```

---

**API Version: 1.0.0**
**Last Updated: 2024**

# Civic Sense Database Schema

## Collections

### 1. users
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phone: String (required),
  role: String (enum: ['citizen', 'admin', 'authority'], default: 'citizen'),
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String
  },
  avatar: String (default: 'default-avatar.png'),
  isVerified: Boolean (default: false),
  issuesReported: [ObjectId] (ref: 'Issue'),
  notificationPreferences: {
    email: Boolean (default: true),
    push: Boolean (default: true)
  },
  createdAt: Date (default: Date.now)
}
```

### 2. issues
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  category: String (enum: ['Pothole', 'Drainage Block', 'Street Light', 'Garbage', 'Water Supply', 'Road Damage', 'Traffic Signal', 'Other']),
  aiCategory: String (AI-generated category),
  location: {
    type: String (default: 'Point'),
    coordinates: [Number] ([longitude, latitude]),
    address: String (required)
  },
  images: [{
    url: String,
    uploadedAt: Date (default: Date.now)
  }],
  reportedBy: ObjectId (ref: 'User', required),
  status: String (enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'], default: 'Pending'),
  priority: {
    score: Number (0-10, default: 0),
    level: String (enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Low')
  },
  frequencyData: {
    occurrenceCount: Number (default: 1),
    nearbyIssuesCount: Number (default: 0),
    lastOccurrence: Date (default: Date.now)
  },
  assignedTo: ObjectId (ref: 'User', default: null),
  updates: [{
    message: String,
    updatedBy: ObjectId (ref: 'User'),
    timestamp: Date (default: Date.now)
  }],
  resolvedAt: Date (default: null),
  upvotes: [ObjectId] (ref: 'User'),
  comments: [{
    user: ObjectId (ref: 'User'),
    text: String,
    createdAt: Date (default: Date.now)
  }],
  isPublic: Boolean (default: true),
  createdAt: Date (default: Date.now)
}
```

## Indexes

### users collection
- `email`: unique index
- `role`: index for filtering

### issues collection
- `location`: 2dsphere index (for geospatial queries)
- `status, priority`: compound index (for filtering and sorting)
- `createdAt`: index (for time-based queries)

## Sample Data

### Sample User (Citizen)
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashedpassword123",
  "phone": "+1234567890",
  "role": "citizen",
  "address": {
    "street": "123 Main St",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "zipCode": "600001"
  }
}
```

### Sample Issue
```json
{
  "title": "Large pothole on Main Street",
  "description": "There is a dangerous pothole near the intersection that needs immediate attention",
  "category": "Pothole",
  "location": {
    "type": "Point",
    "coordinates": [80.2707, 13.0827],
    "address": "Main Street, Chennai"
  },
  "reportedBy": "user_id_here",
  "status": "Pending",
  "priority": {
    "score": 7,
    "level": "High"
  }
}
```

## Relationships

1. **User → Issues**: One-to-Many
   - A user can report multiple issues
   - `issuesReported` array in User model

2. **Issue → User (Reporter)**: Many-to-One
   - Each issue has one reporter
   - `reportedBy` field in Issue model

3. **Issue → User (Assigned)**: Many-to-One
   - Each issue can be assigned to one authority
   - `assignedTo` field in Issue model

4. **Issue → Users (Upvotes)**: Many-to-Many
   - Multiple users can upvote an issue
   - `upvotes` array in Issue model

## Geospatial Queries

The application uses MongoDB's geospatial features:

```javascript
// Find issues within radius
Issue.find({
  location: {
    $near: {
      $geometry: {
        type: 'Point',
        coordinates: [longitude, latitude]
      },
      $maxDistance: 5000 // meters
    }
  }
})
```

## Aggregation Pipelines

### Issues by Category
```javascript
Issue.aggregate([
  {
    $group: {
      _id: '$category',
      count: { $sum: 1 }
    }
  }
])
```

### Average Resolution Time
```javascript
Issue.aggregate([
  {
    $match: { status: 'Resolved' }
  },
  {
    $project: {
      resolutionTime: {
        $subtract: ['$resolvedAt', '$createdAt']
      }
    }
  },
  {
    $group: {
      _id: null,
      avgTime: { $avg: '$resolutionTime' }
    }
  }
])
```

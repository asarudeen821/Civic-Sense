const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide an issue title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide issue description']
  },
  category: {
    type: String,
    enum: ['Pothole', 'Drainage Block', 'Street Light', 'Garbage', 'Water Supply', 'Road Damage', 'Traffic Signal', 'Other'],
    required: true
  },
  aiCategory: {
    type: String,
    default: null
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },
  images: [{
    url: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Solved', 'Resolved', 'Rejected'],
    default: 'Pending'
  },
  priority: {
    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 10
    },
    level: {
      type: String,
      enum: ['Minor', 'Medium', 'High', 'Critical'],
      default: 'Minor'
    }
  },
  frequencyData: {
    occurrenceCount: {
      type: Number,
      default: 1
    },
    nearbyIssuesCount: {
      type: Number,
      default: 0
    },
    lastOccurrence: {
      type: Date,
      default: Date.now
    }
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  updates: [{
    message: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  resolvedAt: {
    type: Date,
    default: null
  },
  upvotes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    text: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  isPublic: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create geospatial index for location-based queries
issueSchema.index({ location: '2dsphere' });
issueSchema.index({ status: 1, 'priority.score': -1 });
issueSchema.index({ createdAt: -1 });
issueSchema.index({ category: 1 });
issueSchema.index({ reportedBy: 1 });

module.exports = mongoose.model('Issue', issueSchema);

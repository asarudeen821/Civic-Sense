const Issue = require('../models/Issue');
const User = require('../models/User');
const NLPService = require('../services/nlpService');
const PriorityService = require('../services/priorityService');
const multer = require('multer');
const path = require('path');
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 900 });

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `issue-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed'));
  }
}).array('images', 5);

// @desc    Create new issue
// @route   POST /api/issues
// @access  Private
exports.createIssue = async (req, res) => {
  try {
    const { title, description, category, location, address } = req.body;

    console.log('Creating issue:', { title, category, location, address });

    // Validate required fields
    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, and category'
      });
    }

    // Parse location
    let locationData;
    if (typeof location === 'string') {
      try {
        locationData = JSON.parse(location);
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: 'Invalid location format'
        });
      }
    } else {
      locationData = location;
    }

    if (!locationData || !locationData.lat || !locationData.lng) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid location coordinates'
      });
    }

    // AI Categorization — gracefully degrade if NLP fails
    let aiCategory = category; // Default to user-provided category
    try {
      const aiAnalysis = NLPService.categorizeIssue(description);
      if (aiAnalysis && aiAnalysis.category) {
        aiCategory = aiAnalysis.category;
      }
    } catch (nlpError) {
      console.error('AI categorization failed, using user-provided category:', nlpError.message);
    }
    
    // Create issue
    const issue = await Issue.create({
      title,
      description,
      category,
      aiCategory,
      location: {
        type: 'Point',
        coordinates: [parseFloat(locationData.lng), parseFloat(locationData.lat)],
        address: address || 'Unknown location'
      },
      reportedBy: req.user.id,
      images: req.files ? req.files.map(file => ({ url: file.path })) : [],
      isPublic: true
    });

    // Calculate priority — gracefully degrade if service fails
    try {
      const priority = await PriorityService.calculatePriorityScore(issue);
      issue.priority = priority;
    } catch (priorityError) {
      console.error('Priority calculation failed, using defaults:', priorityError.message);
      issue.priority = { score: 0, level: 'Minor', factors: {} };
    }

    // Analyze frequency — gracefully degrade if service fails
    try {
      const frequencyData = await PriorityService.analyzeFrequency(issue.location.coordinates);
      issue.frequencyData.nearbyIssuesCount = frequencyData?.totalIssues || 0;
    } catch (freqError) {
      console.error('Frequency analysis failed:', freqError.message);
      issue.frequencyData.nearbyIssuesCount = 0;
    }

    await issue.save();

    // Update user's reported issues
    await User.findByIdAndUpdate(req.user.id, {
      $push: { issuesReported: issue._id }
    });

    // Emit real-time update via Socket.IO
    const io = req.app.get('io');
    if (io) {
      io.emit('newIssue', issue);
    }

    console.log('Issue created successfully:', issue._id);

    res.status(201).json({
      success: true,
      message: 'Issue reported successfully',
      data: issue
    });
  } catch (error) {
    console.error('Error creating issue:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating issue',
      error: error.message
    });
  }
};

// @desc    Get all issues with filters
// @route   GET /api/issues
// @access  Public
exports.getIssues = async (req, res) => {
  try {
    const { status, category, priority, search, lat, lng, radius, page = 1, limit = 20, fields } = req.query;

    let query = { isPublic: true };

    // Apply filters
    if (status) {
      const statuses = status.split(',').map(s => s.trim());
      query.status = { $in: statuses };
    } else {
      query.status = { $ne: 'Resolved' };
    }
    if (category) query.category = category;
    if (priority) query['priority.level'] = priority;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Location-based query
    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radius) || 5000
        }
      };
    }

    const pageNum = parseInt(page);
    const limitNum = Math.min(parseInt(limit), 100);
    const skip = (pageNum - 1) * limitNum;

    let issuesQuery = Issue.find(query)
      .populate('reportedBy', 'name email avatar')
      .populate('assignedTo', 'name email')
      .sort({ 'priority.score': -1, createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    // Field selection
    if (fields) {
      issuesQuery = issuesQuery.select(fields.split(',').join(' '));
    }

    const [issues, totalCount] = await Promise.all([
      issuesQuery,
      Issue.countDocuments(query)
    ]);

    res.status(200).json({
      success: true,
      count: issues.length,
      page: pageNum,
      totalPages: Math.ceil(totalCount / limitNum),
      totalCount,
      data: issues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching issues',
      error: error.message
    });
  }
};

// @desc    Get single issue
// @route   GET /api/issues/:id
// @access  Public
exports.getIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate('reportedBy', 'name email avatar phone')
      .populate('assignedTo', 'name email')
      .populate('comments.user', 'name avatar');

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    res.status(200).json({
      success: true,
      data: issue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching issue',
      error: error.message
    });
  }
};

// @desc    Update issue status (ADMIN ONLY)
// @route   PUT /api/issues/:id/status
// @access  Private (Admin/Authority ONLY - enforced by authorize middleware)
exports.updateIssueStatus = async (req, res) => {
  try {
    const { status, message } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    const validStatuses = ['Pending', 'In Progress', 'Solved', 'Resolved', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value'
      });
    }

    const issue = await Issue.findById(req.params.id).populate('reportedBy', 'name email');
    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    const oldStatus = issue.status;
    issue.status = status;
    if (status === 'Resolved' || status === 'Solved') {
      issue.resolvedAt = Date.now();
    }

    issue.updates.push({
      message: message || `Status updated to ${status}`,
      updatedBy: req.user.id
    });

    await issue.save();

    // Create notification for issue reporter
    const Notification = require('../models/Notification');
    await Notification.create({
      user: issue.reportedBy._id,
      issue: issue._id,
      type: status === 'Resolved' || status === 'Solved' ? 'resolved' : 'status_update',
      message: `Your complaint "${issue.title}" status changed from ${oldStatus} to ${status}`
    });

    // Emit real-time update to all connected clients
    const io = req.app.get('io');
    if (io) {
      io.emit('issueUpdated', issue);
      io.emit('notification', {
        userId: issue.reportedBy._id,
        message: `Status updated: ${issue.title}`,
        issueId: issue._id
      });
    }

    res.status(200).json({
      success: true,
      message: 'Issue status updated',
      data: issue
    });
  } catch (error) {
    console.error('Error updating issue status:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating issue',
      error: error.message
    });
  }
};

// @desc    Upvote an issue
// @route   POST /api/issues/:id/upvote
// @access  Private
exports.upvoteIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    
    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // Check if already upvoted
    const alreadyUpvoted = issue.upvotes.includes(req.user.id);
    
    if (alreadyUpvoted) {
      // Remove upvote
      issue.upvotes = issue.upvotes.filter(id => id.toString() !== req.user.id.toString());
    } else {
      // Add upvote
      issue.upvotes.push(req.user.id);
    }

    // Recalculate priority
    const priority = await PriorityService.calculatePriorityScore(issue);
    issue.priority = priority;

    await issue.save();

    res.status(200).json({
      success: true,
      message: alreadyUpvoted ? 'Upvote removed' : 'Issue upvoted',
      data: { upvotes: issue.upvotes.length }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error upvoting issue',
      error: error.message
    });
  }
};

// @desc    Add comment to issue
// @route   POST /api/issues/:id/comment
// @access  Private
exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text || text.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Comment text is required'
      });
    }

    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    issue.comments.push({
      user: req.user.id,
      text: text.trim()
    });

    await issue.save();

    res.status(200).json({
      success: true,
      message: 'Comment added',
      data: issue.comments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding comment',
      error: error.message
    });
  }
};

exports.uploadMiddleware = upload;

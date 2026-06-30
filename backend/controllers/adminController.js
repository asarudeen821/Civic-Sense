const Issue = require('../models/Issue');
const User = require('../models/User');
const PriorityService = require('../services/priorityService');

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private (Admin/Authority)
exports.getDashboardStats = async (req, res) => {
  try {
    // Total issues by status
    const totalIssues = await Issue.countDocuments();
    const pendingIssues = await Issue.countDocuments({ status: 'Pending' });
    const inProgressIssues = await Issue.countDocuments({ status: 'In Progress' });
    const resolvedIssues = await Issue.countDocuments({ status: 'Resolved' });

    // Issues by priority
    const criticalIssues = await Issue.countDocuments({ 'priority.level': 'Critical' });
    const highPriorityIssues = await Issue.countDocuments({ 'priority.level': 'High' });

    // Issues by category
    const issuesByCategory = await Issue.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    // Recent issues (last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentIssues = await Issue.countDocuments({
      createdAt: { $gte: sevenDaysAgo }
    });

    // Average resolution time
    const resolvedWithTime = await Issue.find({
      status: 'Resolved',
      resolvedAt: { $exists: true }
    });

    let avgResolutionTime = 0;
    if (resolvedWithTime.length > 0) {
      const totalTime = resolvedWithTime.reduce((sum, issue) => {
        return sum + (new Date(issue.resolvedAt) - new Date(issue.createdAt));
      }, 0);
      avgResolutionTime = Math.round(totalTime / resolvedWithTime.length / (1000 * 60 * 60)); // in hours
    }

    // Total users
    const totalUsers = await User.countDocuments({ role: 'citizen' });

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalIssues,
          pendingIssues,
          inProgressIssues,
          resolvedIssues,
          criticalIssues,
          highPriorityIssues,
          recentIssues,
          totalUsers,
          avgResolutionTime: `${avgResolutionTime} hours`
        },
        issuesByCategory,
        resolutionRate: totalIssues > 0 ? ((resolvedIssues / totalIssues) * 100).toFixed(2) : 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard stats',
      error: error.message
    });
  }
};

// @desc    Get priority alerts
// @route   GET /api/admin/alerts
// @access  Private (Admin/Authority)
exports.getPriorityAlerts = async (req, res) => {
  try {
    const alerts = await Issue.find({
      status: { $in: ['Pending', 'In Progress'] },
      'priority.level': { $in: ['Critical', 'High'] }
    })
      .populate('reportedBy', 'name email phone')
      .sort({ 'priority.score': -1, createdAt: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      count: alerts.length,
      data: alerts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching alerts',
      error: error.message
    });
  }
};

// @desc    Assign issue to authority
// @route   PUT /api/admin/issues/:id/assign
// @access  Private (Admin)
exports.assignIssue = async (req, res) => {
  try {
    const { authorityId } = req.body;

    if (!authorityId) {
      return res.status(400).json({
        success: false,
        message: 'Authority ID is required'
      });
    }

    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    const authority = await User.findById(authorityId);
    if (!authority || (authority.role !== 'authority' && authority.role !== 'admin')) {
      return res.status(400).json({
        success: false,
        message: 'Invalid authority user'
      });
    }

    issue.assignedTo = authorityId;
    issue.status = 'In Progress';
    issue.updates.push({
      message: `Issue assigned to ${authority.name}`,
      updatedBy: req.user.id
    });

    await issue.save();

    // Emit real-time notification
    const io = req.app.get('io');
    if (io) {
      io.emit('issueAssigned', { issue, authority });
    }

    res.status(200).json({
      success: true,
      message: 'Issue assigned successfully',
      data: issue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error assigning issue',
      error: error.message
    });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
exports.getUsers = async (req, res) => {
  try {
    const { role } = req.query;
    const query = role ? { role } : {};

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message
    });
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private (Admin)
exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({
        success: false,
        message: 'Role is required'
      });
    }

    if (!['citizen', 'authority', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role. Must be citizen, authority, or admin'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User role updated',
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating user role',
      error: error.message
    });
  }
};

// @desc    Recalculate all priorities
// @route   POST /api/admin/recalculate-priorities
// @access  Private (Admin)
exports.recalculatePriorities = async (req, res) => {
  try {
    const count = await PriorityService.recalculateAllPriorities();

    res.status(200).json({
      success: true,
      message: `Priorities recalculated for ${count} issues`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error recalculating priorities',
      error: error.message
    });
  }
};

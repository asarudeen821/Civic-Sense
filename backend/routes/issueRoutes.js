const express = require('express');
const router = express.Router();
const {
  createIssue,
  getIssues,
  getIssue,
  updateIssueStatus,
  upvoteIssue,
  addComment,
  uploadMiddleware
} = require('../controllers/issueController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', getIssues);
router.get('/:id', getIssue);

// Protected routes
router.post('/', protect, uploadMiddleware, createIssue);
router.put('/:id/status', protect, authorize('admin', 'authority', 'staff'), updateIssueStatus);
router.post('/:id/upvote', protect, upvoteIssue);
router.post('/:id/comment', protect, addComment);

module.exports = router;

const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getPriorityAlerts,
  assignIssue,
  getUsers,
  updateUserRole,
  recalculatePriorities
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All routes are protected and require admin/authority role
router.use(protect);
router.use(authorize('admin', 'authority'));

router.get('/dashboard', getDashboardStats);
router.get('/alerts', getPriorityAlerts);
router.put('/issues/:id/assign', authorize('admin'), assignIssue);
router.get('/users', authorize('admin'), getUsers);
router.put('/users/:id/role', authorize('admin'), updateUserRole);
router.post('/recalculate-priorities', authorize('admin'), recalculatePriorities);

module.exports = router;

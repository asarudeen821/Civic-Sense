const express = require('express');
const router = express.Router();
const {
  getFrequencyAnalysis,
  getHeatmapData,
  getTrends,
  getInsights
} = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/frequency', getFrequencyAnalysis);
router.get('/heatmap', getHeatmapData);
router.get('/trends', getTrends);

// Protected routes (Admin/Authority only)
router.get('/insights', protect, authorize('admin', 'authority'), getInsights);

module.exports = router;

 const express = require('express');
const router = express.Router();
const {
  getCivicScore,
  getLeaderboard,
  getMyCivicScore,
  getPredictiveHotspots,
  getPredictiveResources,
  getSeasonalPatterns,
  verifyImage,
  predictResolutionTime,
  getAllBadges
} = require('../controllers/innovativeController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/civic-score/:userId', getCivicScore);
router.get('/leaderboard', getLeaderboard);
router.get('/badges', getAllBadges);
router.post('/predict-resolution', predictResolutionTime);

// Protected routes
router.get('/my-score', protect, getMyCivicScore);
router.post('/verify-image', protect, verifyImage);

// Admin/Authority routes
router.get('/predict-hotspots', protect, authorize('admin', 'staff'), getPredictiveHotspots);
router.get('/predict-resources', protect, authorize('admin', 'staff'), getPredictiveResources);
router.get('/seasonal-patterns', protect, authorize('admin', 'staff'), getSeasonalPatterns);

module.exports = router;

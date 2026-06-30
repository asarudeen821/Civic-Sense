const GamificationService = require('../services/gamificationService');
const PredictiveAnalyticsService = require('../services/predictiveAnalyticsService');
const ImageVerificationService = require('../services/imageVerificationService');

// @desc    Get user's civic score and badges
// @route   GET /api/innovative/civic-score/:userId
// @access  Public
exports.getCivicScore = async (req, res) => {
  try {
    const score = await GamificationService.calculateCivicScore(req.params.userId);
    
    res.status(200).json({
      success: true,
      data: score
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error calculating civic score',
      error: error.message
    });
  }
};

// @desc    Get leaderboard
// @route   GET /api/innovative/leaderboard
// @access  Public
exports.getLeaderboard = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const leaderboard = await GamificationService.getLeaderboard(parseInt(limit));
    
    res.status(200).json({
      success: true,
      count: leaderboard.length,
      data: leaderboard
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching leaderboard',
      error: error.message
    });
  }
};

// @desc    Get my civic score
// @route   GET /api/innovative/my-score
// @access  Private
exports.getMyCivicScore = async (req, res) => {
  try {
    const score = await GamificationService.calculateCivicScore(req.user.id);
    const eligibility = await GamificationService.checkRewardEligibility(req.user.id);
    
    res.status(200).json({
      success: true,
      data: {
        ...score,
        rewardEligibility: eligibility
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching your score',
      error: error.message
    });
  }
};

// @desc    Get predictive hotspots
// @route   GET /api/innovative/predict-hotspots
// @access  Private (Admin/Authority)
exports.getPredictiveHotspots = async (req, res) => {
  try {
    const { days = 7 } = req.query;
    const predictions = await PredictiveAnalyticsService.predictHotspots(parseInt(days));
    
    res.status(200).json({
      success: true,
      data: predictions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error generating predictions',
      error: error.message
    });
  }
};

// @desc    Get resource allocation predictions
// @route   GET /api/innovative/predict-resources
// @access  Private (Admin/Authority)
exports.getPredictiveResources = async (req, res) => {
  try {
    const resources = await PredictiveAnalyticsService.predictResourceNeeds();
    
    res.status(200).json({
      success: true,
      data: resources
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error predicting resources',
      error: error.message
    });
  }
};

// @desc    Get seasonal patterns
// @route   GET /api/innovative/seasonal-patterns
// @access  Private (Admin/Authority)
exports.getSeasonalPatterns = async (req, res) => {
  try {
    const patterns = await PredictiveAnalyticsService.analyzeSeasonalPatterns();
    
    res.status(200).json({
      success: true,
      data: patterns
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error analyzing patterns',
      error: error.message
    });
  }
};

// @desc    Verify image with AI
// @route   POST /api/innovative/verify-image
// @access  Private
exports.verifyImage = async (req, res) => {
  try {
    const { imagePath, category } = req.body;
    
    const verification = await ImageVerificationService.verifyImage(imagePath, category);
    
    res.status(200).json({
      success: true,
      data: verification
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error verifying image',
      error: error.message
    });
  }
};

// @desc    Get predicted resolution time
// @route   POST /api/innovative/predict-resolution
// @access  Public
exports.predictResolutionTime = async (req, res) => {
  try {
    const { category, priority } = req.body;
    
    const prediction = await PredictiveAnalyticsService.predictResolutionTime({
      category,
      priority
    });
    
    res.status(200).json({
      success: true,
      data: prediction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error predicting resolution time',
      error: error.message
    });
  }
};

// @desc    Get all badges
// @route   GET /api/innovative/badges
// @access  Public
exports.getAllBadges = async (req, res) => {
  try {
    const badges = Object.values(GamificationService.BADGES);
    
    res.status(200).json({
      success: true,
      data: badges
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching badges',
      error: error.message
    });
  }
};

module.exports = exports;

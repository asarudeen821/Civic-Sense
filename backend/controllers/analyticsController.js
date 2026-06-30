const Issue = require('../models/Issue');
const PriorityService = require('../services/priorityService');
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 900 });

// @desc    Get frequency analysis for a location
// @route   GET /api/analytics/frequency
// @access  Public
exports.getFrequencyAnalysis = async (req, res) => {
  try {
    const { lat, lng, radius, cache: useCache = 'true' } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required'
      });
    }

    const cacheKey = `freq_${lat}_${lng}_${radius}`;
    
    if (useCache === 'true') {
      const cached = cache.get(cacheKey);
      if (cached) {
        return res.status(200).json({
          success: true,
          data: cached,
          cached: true
        });
      }
    }

    const coordinates = [parseFloat(lng), parseFloat(lat)];
    const radiusInMeters = parseInt(radius) || 500;

    const frequencyData = await PriorityService.analyzeFrequency(coordinates, radiusInMeters);
    
    cache.set(cacheKey, frequencyData);

    res.status(200).json({
      success: true,
      data: frequencyData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error analyzing frequency',
      error: error.message
    });
  }
};

// @desc    Get heatmap data for issues
// @route   GET /api/analytics/heatmap
// @access  Public
exports.getHeatmapData = async (req, res) => {
  try {
    const { category, status, cache: useCache = 'true' } = req.query;

    const cacheKey = `heatmap_${category || 'all'}_${status || 'all'}`;
    
    if (useCache === 'true') {
      const cached = cache.get(cacheKey);
      if (cached) {
        return res.status(200).json({
          success: true,
          count: cached.length,
          data: cached,
          cached: true
        });
      }
    }

    const query = {};
    if (category) query.category = category;
    if (status) query.status = status;

    const issues = await Issue.find(query).select('location category priority status');

    const heatmapData = issues.map(issue => ({
      lat: issue.location.coordinates[1],
      lng: issue.location.coordinates[0],
      intensity: issue.priority.score,
      category: issue.category,
      status: issue.status
    }));
    
    cache.set(cacheKey, heatmapData);

    res.status(200).json({
      success: true,
      count: heatmapData.length,
      data: heatmapData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching heatmap data',
      error: error.message
    });
  }
};

// @desc    Get trends over time
// @route   GET /api/analytics/trends
// @access  Public
exports.getTrends = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const trends = await Issue.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            category: '$category'
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.date': 1 }
      }
    ]);

    res.status(200).json({
      success: true,
      data: trends
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching trends',
      error: error.message
    });
  }
};

// @desc    Get decision support insights
// @route   GET /api/analytics/insights
// @access  Private (Admin/Authority)
exports.getInsights = async (req, res) => {
  try {
    // Most problematic areas
    const problematicAreas = await Issue.aggregate([
      {
        $match: { status: { $ne: 'Resolved' } }
      },
      {
        $group: {
          _id: '$location.address',
          count: { $sum: 1 },
          avgPriority: { $avg: '$priority.score' },
          categories: { $push: '$category' }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 10
      }
    ]);

    // Most common issue types
    const commonIssues = await Issue.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgResolutionTime: {
            $avg: {
              $cond: [
                { $eq: ['$status', 'Resolved'] },
                { $subtract: ['$resolvedAt', '$createdAt'] },
                null
              ]
            }
          }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Resource allocation suggestions
    const resourceSuggestions = await Issue.aggregate([
      {
        $match: {
          status: { $in: ['Pending', 'In Progress'] },
          'priority.level': { $in: ['Critical', 'High'] }
        }
      },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgPriority: { $avg: '$priority.score' }
        }
      },
      {
        $sort: { avgPriority: -1, count: -1 }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        problematicAreas,
        commonIssues,
        resourceSuggestions,
        recommendations: generateRecommendations(problematicAreas, commonIssues)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error generating insights',
      error: error.message
    });
  }
};

// Helper function to generate recommendations
function generateRecommendations(areas, issues) {
  const recommendations = [];

  if (areas.length > 0) {
    recommendations.push({
      type: 'area_focus',
      message: `Focus resources on ${areas[0]._id} with ${areas[0].count} pending issues`,
      priority: 'high'
    });
  }

  if (issues.length > 0) {
    recommendations.push({
      type: 'issue_type',
      message: `${issues[0]._id} is the most common issue type with ${issues[0].count} reports`,
      priority: 'medium'
    });
  }

  return recommendations;
}

module.exports = exports;

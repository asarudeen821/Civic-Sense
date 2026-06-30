const Issue = require('../models/Issue');
const geolib = require('geolib');
const NLPService = require('./nlpService');

class PriorityService {
  // Calculate priority score for an issue
  static async calculatePriorityScore(issue) {
    let score = 0;
    const factors = {};

    // 1. Category-based base score (0-2 points)
    const categoryScores = {
      'Water Supply': 2,
      'Drainage Block': 1.8,
      'Road Damage': 1.5,
      'Pothole': 1.5,
      'Traffic Signal': 1.3,
      'Street Light': 1,
      'Garbage': 0.8,
      'Other': 0.5
    };
    factors.categoryScore = categoryScores[issue.category] || 0.5;
    score += factors.categoryScore;

    // 2. Frequency analysis (0-3 points)
    const nearbyIssues = await this.findNearbyIssues(
      issue.location.coordinates,
      issue.category,
      1000 // 1km radius
    );
    factors.frequencyScore = Math.min(nearbyIssues.length * 0.5, 3);
    score += factors.frequencyScore;

    // 3. Upvotes/Community impact (0-2 points)
    factors.upvoteScore = Math.min((issue.upvotes?.length || 0) * 0.2, 2);
    score += factors.upvoteScore;

    // 4. Time factor - older issues get higher priority (0-1 point)
    const daysSinceReport = (Date.now() - new Date(issue.createdAt)) / (1000 * 60 * 60 * 24);
    factors.timeScore = Math.min(daysSinceReport * 0.1, 1);
    score += factors.timeScore;

    // 5. NLP urgency detection (0-2 points)
    const urgency = NLPService.detectUrgency(issue.description);
    factors.urgencyScore = urgency.isUrgent ? (urgency.urgencyLevel === 'high' ? 2 : 1) : 0;
    score += factors.urgencyScore;

    // Normalize score to 0-10 scale
    const normalizedScore = Math.min(Math.round(score), 10);

    // Determine priority level
    let priorityLevel = 'Minor';
    if (normalizedScore >= 8) priorityLevel = 'Critical';
    else if (normalizedScore >= 5) priorityLevel = 'Major';
    else if (normalizedScore >= 3) priorityLevel = 'Minor';

    return {
      score: normalizedScore,
      level: priorityLevel,
      factors
    };
  }

  // Find nearby issues for frequency analysis
  static async findNearbyIssues(coordinates, category, radiusInMeters = 1000) {
    try {
      const issues = await Issue.find({
        category,
        status: { $ne: 'Resolved' },
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates
            },
            $maxDistance: radiusInMeters
          }
        }
      });

      return issues;
    } catch (error) {
      console.error('Error finding nearby issues:', error);
      return [];
    }
  }

  // Analyze frequency patterns in a location
  static async analyzeFrequency(coordinates, radiusInMeters = 500) {
    try {
      const issues = await Issue.find({
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates
            },
            $maxDistance: radiusInMeters
          }
        }
      });

      // Group by category
      const categoryCount = {};
      issues.forEach(issue => {
        categoryCount[issue.category] = (categoryCount[issue.category] || 0) + 1;
      });

      // Find most frequent issue type
      const mostFrequent = Object.keys(categoryCount).reduce((a, b) => 
        categoryCount[a] > categoryCount[b] ? a : b, 'None'
      );

      return {
        totalIssues: issues.length,
        categoryBreakdown: categoryCount,
        mostFrequentType: mostFrequent,
        frequencyScore: Math.min(issues.length, 10)
      };
    } catch (error) {
      console.error('Error analyzing frequency:', error);
      return null;
    }
  }

  // Update priority for all pending issues (can be run as cron job)
  static async recalculateAllPriorities() {
    try {
      const pendingIssues = await Issue.find({ 
        status: { $in: ['Pending', 'In Progress'] } 
      });

      for (const issue of pendingIssues) {
        const priority = await this.calculatePriorityScore(issue);
        issue.priority = priority;
        await issue.save();
      }

      console.log(`✅ Recalculated priorities for ${pendingIssues.length} issues`);
      return pendingIssues.length;
    } catch (error) {
      console.error('Error recalculating priorities:', error);
      throw error;
    }
  }
}

module.exports = PriorityService;

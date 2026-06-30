const User = require('../models/User');
const Issue = require('../models/Issue');

class GamificationService {
  // Point values for different actions
  static POINTS = {
    REPORT_ISSUE: 10,
    VERIFIED_REPORT: 25,
    ISSUE_RESOLVED: 50,
    UPVOTE_RECEIVED: 5,
    COMMENT_HELPFUL: 3,
    MONTHLY_ACTIVE: 20,
    FIRST_REPORT: 15
  };

  // Badge thresholds
  static BADGES = {
    ROOKIE: { points: 0, name: 'Rookie Reporter', icon: '🌱' },
    CONTRIBUTOR: { points: 100, name: 'Active Contributor', icon: '⭐' },
    CHAMPION: { points: 500, name: 'Civic Champion', icon: '🏆' },
    LEGEND: { points: 1000, name: 'Community Legend', icon: '👑' },
    GUARDIAN: { points: 2500, name: 'City Guardian', icon: '🛡️' }
  };

  // Calculate user's civic score
  static async calculateCivicScore(userId) {
    try {
      const user = await User.findById(userId).populate('issuesReported');
      const issues = await Issue.find({ reportedBy: userId });

      let score = 0;
      let breakdown = {
        reportsSubmitted: 0,
        verifiedReports: 0,
        resolvedIssues: 0,
        upvotesReceived: 0,
        trustScore: 100
      };

      // Points for reports
      breakdown.reportsSubmitted = issues.length * this.POINTS.REPORT_ISSUE;
      score += breakdown.reportsSubmitted;

      // Points for verified reports (AI validated)
      const verifiedIssues = issues.filter(i => i.aiCategory);
      breakdown.verifiedReports = verifiedIssues.length * this.POINTS.VERIFIED_REPORT;
      score += breakdown.verifiedReports;

      // Points for resolved issues
      const resolvedIssues = issues.filter(i => i.status === 'Resolved');
      breakdown.resolvedIssues = resolvedIssues.length * this.POINTS.ISSUE_RESOLVED;
      score += breakdown.resolvedIssues;

      // Points for upvotes received
      const totalUpvotes = issues.reduce((sum, issue) => sum + issue.upvotes.length, 0);
      breakdown.upvotesReceived = totalUpvotes * this.POINTS.UPVOTE_RECEIVED;
      score += breakdown.upvotesReceived;

      // Calculate trust score (0-100)
      const totalReports = issues.length;
      const rejectedReports = issues.filter(i => i.status === 'Rejected').length;
      breakdown.trustScore = totalReports > 0 
        ? Math.max(0, 100 - (rejectedReports / totalReports) * 50)
        : 100;

      return {
        totalScore: Math.round(score),
        breakdown,
        badge: this.getBadge(score),
        rank: await this.getUserRank(userId, score)
      };
    } catch (error) {
      console.error('Error calculating civic score:', error);
      return { totalScore: 0, breakdown: {}, badge: this.BADGES.ROOKIE };
    }
  }

  // Get user's badge based on points
  static getBadge(points) {
    const badges = Object.values(this.BADGES).sort((a, b) => b.points - a.points);
    return badges.find(badge => points >= badge.points) || this.BADGES.ROOKIE;
  }

  // Get user's rank among all users
  // Note: Uses a lightweight approach to avoid O(n²) recursive score calculation
  static async getUserRank(userId, userScore) {
    try {
      // Count users with more reported issues (proxy for higher scores)
      // This avoids recursively calling calculateCivicScore for every user
      const totalUsers = await User.countDocuments({ role: 'citizen' });
      const issues = await Issue.aggregate([
        { $group: { _id: '$reportedBy', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]);

      const userIndex = issues.findIndex(i => i._id?.toString() === userId.toString());
      const rank = userIndex >= 0 ? userIndex + 1 : totalUsers;
      
      return {
        rank,
        totalUsers,
        percentile: totalUsers > 0 ? Math.round((1 - rank / totalUsers) * 100) : 0
      };
    } catch (error) {
      console.error('Error calculating rank:', error);
      return { rank: 0, totalUsers: 0, percentile: 0 };
    }
  }

  // Award points for an action
  static async awardPoints(userId, action, metadata = {}) {
    try {
      const points = this.POINTS[action] || 0;
      
      // Log the achievement
      console.log(`🎉 User ${userId} earned ${points} points for ${action}`);

      // Check for badge upgrades
      const civicScore = await this.calculateCivicScore(userId);
      const newBadge = this.getBadge(civicScore.totalScore);

      return {
        pointsAwarded: points,
        totalScore: civicScore.totalScore,
        badge: newBadge,
        message: `You earned ${points} civic points!`
      };
    } catch (error) {
      console.error('Error awarding points:', error);
      return { pointsAwarded: 0 };
    }
  }

  // Get leaderboard
  static async getLeaderboard(limit = 10) {
    try {
      const users = await User.find({ role: 'citizen' }).limit(100);
      
      const leaderboard = await Promise.all(
        users.map(async (user) => {
          const score = await this.calculateCivicScore(user._id);
          return {
            userId: user._id,
            name: user.name,
            avatar: user.avatar,
            score: score.totalScore,
            badge: score.badge,
            trustScore: score.breakdown.trustScore
          };
        })
      );

      leaderboard.sort((a, b) => b.score - a.score);
      
      return leaderboard.slice(0, limit);
    } catch (error) {
      console.error('Error generating leaderboard:', error);
      return [];
    }
  }

  // Check if user is eligible for rewards
  static async checkRewardEligibility(userId) {
    try {
      const civicScore = await this.calculateCivicScore(userId);
      
      return {
        eligible: civicScore.totalScore >= 500 && civicScore.breakdown.trustScore >= 80,
        score: civicScore.totalScore,
        trustScore: civicScore.breakdown?.trustScore || 0,
        message: civicScore.totalScore >= 500 
          ? 'Eligible for civic rewards program!' 
          : `Need ${500 - civicScore.totalScore} more points`
      };
    } catch (error) {
      console.error('Error checking reward eligibility:', error);
      return {
        eligible: false,
        score: 0,
        trustScore: 0,
        message: 'Unable to check eligibility at this time'
      };
    }
  }
}

module.exports = GamificationService;

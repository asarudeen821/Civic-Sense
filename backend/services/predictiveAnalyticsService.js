const Issue = require('../models/Issue');

class PredictiveAnalyticsService {
  // Predict future issue hotspots based on historical data
  static async predictHotspots(daysAhead = 7) {
    try {
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      const issues = await Issue.find({
        createdAt: { $gte: thirtyDaysAgo }
      });

      // Group by location (rounded coordinates)
      const locationGroups = {};
      
      issues.forEach(issue => {
        const lat = Math.round(issue.location.coordinates[1] * 100) / 100;
        const lng = Math.round(issue.location.coordinates[0] * 100) / 100;
        const key = `${lat},${lng}`;

        if (!locationGroups[key]) {
          locationGroups[key] = {
            lat,
            lng,
            count: 0,
            categories: {},
            avgPriority: 0,
            trend: 0
          };
        }

        locationGroups[key].count++;
        locationGroups[key].categories[issue.category] = 
          (locationGroups[key].categories[issue.category] || 0) + 1;
        locationGroups[key].avgPriority += issue.priority?.score || 0;
      });

      // Calculate predictions
      const predictions = Object.values(locationGroups)
        .map(location => {
          location.avgPriority /= location.count;
          
          // Simple trend calculation (more issues = higher probability)
          location.probability = Math.min(
            (location.count / 30) * 100, // Normalize to percentage
            95
          );

          // Predict most likely issue type
          const categoryEntries = Object.entries(location.categories);
          location.predictedCategory = categoryEntries.length > 0
            ? categoryEntries.sort((a, b) => b[1] - a[1])[0][0]
            : 'Other';

          return location;
        })
        .filter(loc => loc.probability > 30) // Only show significant predictions
        .sort((a, b) => b.probability - a.probability)
        .slice(0, 10);

      return {
        predictions,
        daysAhead,
        confidence: this.calculateOverallConfidence(predictions),
        generatedAt: new Date()
      };
    } catch (error) {
      console.error('Prediction error:', error);
      return { predictions: [], confidence: 0 };
    }
  }

  // Predict resource allocation needs
  static async predictResourceNeeds() {
    try {
      const pendingIssues = await Issue.find({ 
        status: { $in: ['Pending', 'In Progress'] } 
      });

      const resourceNeeds = {
        byCategory: {},
        byPriority: {
          Critical: 0,
          Major: 0,
          Minor: 0
        },
        estimatedWorkload: 0,
        recommendations: []
      };

      pendingIssues.forEach(issue => {
        // Count by category
        resourceNeeds.byCategory[issue.category] = 
          (resourceNeeds.byCategory[issue.category] || 0) + 1;

        // Count by priority
        resourceNeeds.byPriority[issue.priority?.level || 'Minor']++;

        // Estimate workload (hours)
        const workloadHours = {
          Critical: 4,
          Major: 2,
          Minor: 1
        };
        resourceNeeds.estimatedWorkload += workloadHours[issue.priority?.level] || 1;
      });

      // Generate recommendations
      const sortedCategories = Object.entries(resourceNeeds.byCategory)
        .sort((a, b) => b[1] - a[1]);

      if (sortedCategories.length > 0) {
        resourceNeeds.recommendations.push({
          type: 'staff_allocation',
          message: `Allocate more staff to ${sortedCategories[0][0]} (${sortedCategories[0][1]} pending issues)`,
          priority: 'high'
        });
      }

      if (resourceNeeds.byPriority.Critical > 5) {
        resourceNeeds.recommendations.push({
          type: 'urgent_action',
          message: `${resourceNeeds.byPriority.Critical} critical issues require immediate attention`,
          priority: 'critical'
        });
      }

      return resourceNeeds;
    } catch (error) {
      console.error('Resource prediction error:', error);
      return { byCategory: {}, byPriority: {}, recommendations: [] };
    }
  }

  // Analyze seasonal patterns
  static async analyzeSeasonalPatterns() {
    try {
      const oneYearAgo = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000);
      const issues = await Issue.find({
        createdAt: { $gte: oneYearAgo }
      });

      const monthlyData = {};
      
      issues.forEach(issue => {
        const month = new Date(issue.createdAt).getMonth();
        const monthName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month];

        if (!monthlyData[monthName]) {
          monthlyData[monthName] = {
            total: 0,
            categories: {}
          };
        }

        monthlyData[monthName].total++;
        monthlyData[monthName].categories[issue.category] = 
          (monthlyData[monthName].categories[issue.category] || 0) + 1;
      });

      return {
        monthlyData,
        insights: this.generateSeasonalInsights(monthlyData)
      };
    } catch (error) {
      console.error('Seasonal analysis error:', error);
      return { monthlyData: {}, insights: [] };
    }
  }

  // Calculate overall confidence of predictions
  static calculateOverallConfidence(predictions) {
    if (predictions.length === 0) return 0;
    
    const avgProbability = predictions.reduce((sum, p) => sum + p.probability, 0) / predictions.length;
    const dataPoints = predictions.reduce((sum, p) => sum + p.count, 0);
    
    // Confidence increases with more data points
    const dataConfidence = Math.min(dataPoints / 100, 1);
    
    return Math.round((avgProbability * 0.7 + dataConfidence * 30));
  }

  // Generate insights from seasonal data
  static generateSeasonalInsights(monthlyData) {
    const insights = [];
    const months = Object.keys(monthlyData);

    if (months.length > 0) {
      const totals = months.map(m => monthlyData[m].total);
      const maxMonth = months[totals.indexOf(Math.max(...totals))];
      const minMonth = months[totals.indexOf(Math.min(...totals))];

      insights.push({
        type: 'peak_month',
        message: `${maxMonth} typically has the highest number of issues`,
        recommendation: `Increase staff allocation in ${maxMonth}`
      });

      insights.push({
        type: 'low_month',
        message: `${minMonth} has fewer issues - good time for preventive maintenance`,
        recommendation: `Schedule major repairs in ${minMonth}`
      });
    }

    return insights;
  }

  // Predict issue resolution time
  static async predictResolutionTime(issueData) {
    try {
      const { category, priority } = issueData;

      // Get historical data for similar issues
      const similarIssues = await Issue.find({
        category,
        'priority.level': priority,
        status: 'Resolved',
        resolvedAt: { $exists: true }
      }).limit(50);

      if (similarIssues.length === 0) {
        return {
          estimatedDays: 7,
          confidence: 'low',
          message: 'Insufficient historical data'
        };
      }

      // Calculate average resolution time
      const resolutionTimes = similarIssues.map(issue => {
        const created = new Date(issue.createdAt);
        const resolved = new Date(issue.resolvedAt);
        return (resolved - created) / (1000 * 60 * 60 * 24); // days
      });

      const avgDays = resolutionTimes.reduce((a, b) => a + b, 0) / resolutionTimes.length;

      return {
        estimatedDays: Math.round(avgDays),
        confidence: similarIssues.length > 20 ? 'high' : 'medium',
        message: `Based on ${similarIssues.length} similar cases`,
        range: {
          min: Math.round(Math.min(...resolutionTimes)),
          max: Math.round(Math.max(...resolutionTimes))
        }
      };
    } catch (error) {
      console.error('Resolution time prediction error:', error);
      return { estimatedDays: 7, confidence: 'low' };
    }
  }
}

module.exports = PredictiveAnalyticsService;

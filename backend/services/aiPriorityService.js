// Enhanced AI Priority Analysis Service

const analyzePriority = (title, description, category) => {
  // Validate inputs — return safe default if missing
  if (!title && !description && !category) {
    return {
      level: 'Minor',
      score: 0,
      color: '#10b981',
      confidence: 60,
      analysis: { criticalFactors: 0, majorFactors: 0, minorFactors: 0, categoryScore: 0 }
    };
  }
  const text = `${title || ''} ${description || ''} ${category || ''}`.toLowerCase();
  
  // Critical keywords - immediate danger to life/property
  const criticalKeywords = [
    'accident', 'death', 'fire', 'explosion', 'collapse', 'gas leak',
    'electric shock', 'electrocution', 'flood', 'major leak', 'burst pipe',
    'building collapse', 'bridge damage', 'road collapse', 'landslide',
    'chemical spill', 'toxic', 'hazardous', 'emergency', 'urgent',
    'life threatening', 'dangerous', 'severe', 'critical', 'fatal',
    'no water supply', 'water crisis', 'sewage overflow', 'major accident'
  ];
  
  // Major keywords - significant impact on community
  const majorKeywords = [
    'broken', 'damaged', 'not working', 'malfunctioning', 'blocked',
    'overflowing', 'large pothole', 'deep pothole', 'big hole',
    'traffic jam', 'signal not working', 'multiple', 'many',
    'entire street', 'whole area', 'complete', 'total',
    'affecting many', 'community', 'public safety', 'health hazard',
    'spreading', 'growing', 'worsening', 'getting worse',
    'days', 'weeks', 'long time', 'persistent', 'recurring'
  ];
  
  // Minor keywords - routine maintenance
  const minorKeywords = [
    'small', 'minor', 'little', 'slight', 'needs cleaning',
    'maintenance', 'repair needed', 'fix', 'improve',
    'single', 'one', 'small crack', 'minor damage'
  ];
  
  // Category-based priority scoring
  const categoryScores = {
    'Water Supply': 8,
    'Traffic Signal': 7,
    'Drainage Block': 6,
    'Street Light': 5,
    'Pothole': 5,
    'Road Damage': 6,
    'Garbage': 4,
    'Other': 3
  };
  
  let score = categoryScores[category] || 3;
  
  // Check for critical keywords
  const criticalCount = criticalKeywords.filter(keyword => text.includes(keyword)).length;
  if (criticalCount > 0) {
    score += criticalCount * 3;
  }
  
  // Check for major keywords
  const majorCount = majorKeywords.filter(keyword => text.includes(keyword)).length;
  if (majorCount > 0) {
    score += majorCount * 2;
  }
  
  // Check for minor keywords (reduces score)
  const minorCount = minorKeywords.filter(keyword => text.includes(keyword)).length;
  if (minorCount > 0) {
    score -= minorCount * 1;
  }
  
  // Analyze urgency words
  if (text.includes('urgent') || text.includes('immediately') || text.includes('asap')) {
    score += 3;
  }
  
  // Analyze time duration
  if (text.includes('days') || text.includes('weeks') || text.includes('months')) {
    score += 2;
  }
  
  // Analyze impact scope
  if (text.includes('entire') || text.includes('whole') || text.includes('all') || text.includes('multiple')) {
    score += 2;
  }
  
  // Determine priority level based on score
  let level, color;
  if (score >= 10) {
    level = 'Critical';
    color = '#dc2626';
  } else if (score >= 7) {
    level = 'Major';
    color = '#f59e0b';
  } else {
    level = 'Minor';
    color = '#10b981';
  }
  
  return {
    level,
    score,
    color,
    confidence: Math.min(95, 60 + (score * 3)),
    analysis: {
      criticalFactors: criticalCount,
      majorFactors: majorCount,
      minorFactors: minorCount,
      categoryScore: categoryScores[category] || 3
    }
  };
};

module.exports = { analyzePriority };

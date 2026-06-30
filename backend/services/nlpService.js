const natural = require('natural');
const compromise = require('compromise');

// Initialize NLP tools
const tokenizer = new natural.WordTokenizer();
const TfIdf = natural.TfIdf;
const classifier = new natural.BayesClassifier();

// Training data for issue categorization
const trainingData = {
  'Pothole': [
    'road has hole', 'pothole on street', 'damaged road', 'crater in road', 
    'road depression', 'hole in pavement', 'broken asphalt', 'road cavity'
  ],
  'Drainage Block': [
    'drain blocked', 'water not flowing', 'clogged drain', 'drainage issue',
    'water overflow', 'blocked sewer', 'drain overflow', 'water stagnation'
  ],
  'Street Light': [
    'light not working', 'street lamp broken', 'dark street', 'no lighting',
    'bulb not working', 'street light off', 'lamp post damaged'
  ],
  'Garbage': [
    'trash pile', 'garbage not collected', 'waste accumulation', 'litter problem',
    'garbage overflow', 'trash bin full', 'waste disposal issue', 'dirty area'
  ],
  'Water Supply': [
    'no water', 'water shortage', 'tap not working', 'water leak',
    'pipe burst', 'water pressure low', 'contaminated water'
  ],
  'Road Damage': [
    'road broken', 'pavement damaged', 'road crack', 'surface damage',
    'road deterioration', 'broken road surface'
  ],
  'Traffic Signal': [
    'signal not working', 'traffic light broken', 'signal malfunction',
    'red light stuck', 'traffic light issue'
  ]
};

// Train the classifier
let classifierReady = false;
try {
  Object.keys(trainingData).forEach(category => {
    trainingData[category].forEach(text => {
      classifier.addDocument(text.toLowerCase(), category);
    });
  });
  classifier.train();
  classifierReady = true;
  console.log('✅ NLP classifier trained successfully');
} catch (error) {
  console.error('❌ NLP classifier training failed:', error.message);
  // Server will still start; methods that need the classifier will return safe defaults
}

class NLPService {
  // Categorize issue using AI
  static categorizeIssue(text) {
    if (!text || typeof text !== 'string') {
      console.warn('NLPService.categorizeIssue: Invalid input, returning default category');
      return { category: 'Other', confidence: 0, allCategories: [] };
    }
    if (!classifierReady) {
      console.warn('NLPService.categorizeIssue: Classifier not ready, returning default');
      return { category: 'Other', confidence: 0, allCategories: [] };
    }
    try {
      const cleanText = text.toLowerCase().trim();
      const category = classifier.classify(cleanText);
      const classifications = classifier.getClassifications(cleanText);
      return {
        category,
        confidence: classifications[0]?.value || 0,
        allCategories: classifications
      };
    } catch (error) {
      console.error('NLPService.categorizeIssue error:', error.message);
      return { category: 'Other', confidence: 0, allCategories: [] };
    }
  }

  // Extract keywords from text
  static extractKeywords(text) {
    if (!text || typeof text !== 'string') {
      return [];
    }
    try {
      const tokens = tokenizer.tokenize(text.toLowerCase());
      if (!tokens || tokens.length === 0) return [];
      const tfidf = new TfIdf();
      tfidf.addDocument(tokens);
      
      const keywords = [];
      tfidf.listTerms(0).slice(0, 5).forEach(item => {
        keywords.push(item.term);
      });
      
      return keywords;
    } catch (error) {
      console.error('NLPService.extractKeywords error:', error.message);
      return [];
    }
  }

  // Analyze sentiment (positive/negative/neutral)
  static analyzeSentiment(text) {
    if (!text || typeof text !== 'string') {
      return { sentiment: 'neutral', score: 0 };
    }
    try {
      const analyzer = new natural.SentimentAnalyzer('English', natural.PorterStemmer, 'afinn');
      const tokens = tokenizer.tokenize(text);
      if (!tokens || tokens.length === 0) return { sentiment: 'neutral', score: 0 };
      const score = analyzer.getSentiment(tokens);
      
      let sentiment = 'neutral';
      if (score > 0.2) sentiment = 'positive';
      else if (score < -0.2) sentiment = 'negative';
      
      return { sentiment, score };
    } catch (error) {
      console.error('NLPService.analyzeSentiment error:', error.message);
      return { sentiment: 'neutral', score: 0 };
    }
  }

  // Extract location entities from text
  static extractLocations(text) {
    if (!text || typeof text !== 'string') {
      return [];
    }
    try {
      const doc = compromise(text);
      const places = doc.places().out('array');
      return places;
    } catch (error) {
      console.error('NLPService.extractLocations error:', error.message);
      return [];
    }
  }

  // Calculate text similarity
  static calculateSimilarity(text1, text2) {
    if (!text1 || !text2 || typeof text1 !== 'string' || typeof text2 !== 'string') {
      return 0;
    }
    try {
      const distance = natural.JaroWinklerDistance(text1.toLowerCase(), text2.toLowerCase());
      return distance;
    } catch (error) {
      console.error('NLPService.calculateSimilarity error:', error.message);
      return 0;
    }
  }

  // Detect urgency level from text
  static detectUrgency(text) {
    if (!text || typeof text !== 'string') {
      return { isUrgent: false, urgencyLevel: 'low', score: 0 };
    }
    try {
      const urgentKeywords = ['urgent', 'emergency', 'critical', 'immediate', 'danger', 'severe', 'serious'];
      const lowercaseText = text.toLowerCase();
      
      const urgencyScore = urgentKeywords.reduce((score, keyword) => {
        return score + (lowercaseText.includes(keyword) ? 1 : 0);
      }, 0);
      
      return {
        isUrgent: urgencyScore > 0,
        urgencyLevel: urgencyScore > 2 ? 'high' : urgencyScore > 0 ? 'medium' : 'low',
        score: urgencyScore
      };
    } catch (error) {
      console.error('NLPService.detectUrgency error:', error.message);
      return { isUrgent: false, urgencyLevel: 'low', score: 0 };
    }
  }
}

module.exports = NLPService;

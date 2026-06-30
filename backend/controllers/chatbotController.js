const NLPService = require('../services/nlpService');
const axios = require('axios');

// Predefined responses for common queries
const knowledgeBase = {
  'how to report': {
    keywords: ['report', 'submit', 'create', 'file', 'complaint'],
    response: `To report an issue:
1. Click on the "Report Issue" button
2. Select the issue location on the map
3. Choose the issue category (Pothole, Drainage, etc.)
4. Add a description and upload photos
5. Submit your report

Your issue will be automatically categorized and prioritized using AI!`
  },
  'track issue': {
    keywords: ['track', 'status', 'check', 'follow', 'monitor'],
    response: `To track your reported issues:
1. Go to "My Issues" in your profile
2. Click on any issue to see its current status
3. You'll receive real-time notifications when status changes
4. View the issue location on the public map

Issue statuses: Pending → In Progress → Resolved`
  },
  'priority system': {
    keywords: ['priority', 'urgent', 'important', 'score'],
    response: `Our AI-powered priority system considers:
- Issue category and severity
- Frequency of similar issues in the area
- Community upvotes
- Time since reported
- Urgency keywords in description

Priority Levels: Low → Medium → High → Critical`
  },
  'map features': {
    keywords: ['map', 'location', 'navigate', 'view'],
    response: `Map Features:
- View all reported issues in your area
- Filter by category, status, or priority
- Click markers to see issue details
- Use heatmap to identify problem areas
- Track issue resolution in real-time`
  },
  'account': {
    keywords: ['account', 'profile', 'register', 'login', 'password'],
    response: `Account Management:
- Register with email and phone number
- Secure authentication with JWT tokens
- Update profile and notification preferences
- View your reporting history
- Track your contribution to civic improvement`
  },
  'categories': {
    keywords: ['category', 'type', 'kind', 'issue types'],
    response: `Issue Categories:
🕳️ Pothole - Road holes and damage
💧 Drainage Block - Water drainage issues
💡 Street Light - Lighting problems
🗑️ Garbage - Waste management
💦 Water Supply - Water-related issues
🚦 Traffic Signal - Signal malfunctions
🛣️ Road Damage - General road issues`
  },
  'frequency analysis': {
    keywords: ['frequency', 'repeated', 'common', 'analysis'],
    response: `Frequency Analysis shows:
- How many similar issues exist in an area
- Most common problem types
- Recurring issue patterns
- Helps authorities prioritize resources
- Identifies systemic problems`
  },
  'admin': {
    keywords: ['admin', 'authority', 'dashboard', 'manage'],
    response: `Admin Dashboard Features:
- View all issues with priority alerts
- Assign issues to authorities
- Track resolution metrics
- Access analytics and insights
- Manage users and permissions
- Generate reports for decision-making`
  }
};

const BOT_SYSTEM_PROMPT = `You are the Civic Sense AI assistant.
Help users with civic issue reporting, tracking, map usage, and account help.
Be concise, practical, and clear.
If users ask non-civic questions, reply briefly and steer them back to Civic Sense tasks.`;

const buildFallbackResponse = (message) => {
  // Extract NLP keywords to augment keyword matching
  const extractedKeywords = NLPService.extractKeywords(message.toLowerCase());

  let bestMatch = null;
  let highestScore = 0;

  for (const value of Object.values(knowledgeBase)) {
    let matchScore = value.keywords.reduce((score, keyword) => {
      return score + (message.toLowerCase().includes(keyword) ? 1 : 0);
    }, 0);

    // Boost score if NLP-extracted keywords overlap with knowledge base keywords
    if (extractedKeywords.length > 0) {
      const keywordOverlap = extractedKeywords.filter((kw) =>
        value.keywords.some((vkw) => kw.includes(vkw) || vkw.includes(kw))
      );
      matchScore += keywordOverlap.length * 0.5;
    }

    if (matchScore > highestScore) {
      highestScore = matchScore;
      bestMatch = value.response;
    }
  }

  if (!bestMatch || highestScore === 0) {
    return {
      response: `I'm here to help! You can ask me about:
- How to report an issue
- Tracking your issues
- Understanding the priority system
- Using the map features
- Managing your account
- Issue categories
- Frequency analysis
- Admin dashboard

What would you like to know?`,
      confidence: 0.5
    };
  }

  return {
    response: bestMatch,
    confidence: Math.min(highestScore / 5, 1)
  };
};

const normalizeHistory = (history) => {
  if (!Array.isArray(history)) return [];
  return history
    .filter((item) => item && typeof item.content === 'string' && item.content.trim())
    .map((item) => ({
      role: item.role === 'assistant' ? 'assistant' : 'user',
      content: item.content.trim()
    }))
    .slice(-10);
};

const queryGemini = async (message, history) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const contents = [
    ...history.map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.content }]
    })),
    {
      role: 'user',
      parts: [{ text: message }]
    }
  ];

  const response = await axios.post(
    endpoint,
    {
      systemInstruction: {
        parts: [{ text: BOT_SYSTEM_PROMPT }]
      },
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 500
      }
    },
    { timeout: 15000 }
  );

  const text = response?.data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || '')
    .join('')
    .trim();

  return text || null;
};

const queryOpenRouter = async (message, history) => {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return null;

  const model = process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini';
  const response = await axios.post(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      model,
      messages: [
        { role: 'system', content: BOT_SYSTEM_PROMPT },
        ...history.map((item) => ({
          role: item.role === 'assistant' ? 'assistant' : 'user',
          content: item.content
        })),
        { role: 'user', content: message }
      ],
      temperature: 0.4,
      max_tokens: 500
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 15000
    }
  );

  return response?.data?.choices?.[0]?.message?.content?.trim() || null;
};

const getAIResponse = async (message, history) => {
  const provider = (process.env.AI_PROVIDER || '').toLowerCase();

  if (!provider) {
    console.warn('Chatbot: No AI_PROVIDER configured, using fallback responses only');
    return null;
  }

  try {
    if (provider === 'gemini') {
      return await queryGemini(message, history);
    }
    if (provider === 'openrouter') {
      return await queryOpenRouter(message, history);
    }
    console.warn(`Chatbot: Unknown AI_PROVIDER "${provider}", falling back`);
    return null;
  } catch (error) {
    const statusCode = error.response?.status;
    const errorBody = error.response?.data;
    console.error(`Chatbot AI error [provider=${provider}, status=${statusCode || 'N/A'}]:`, errorBody || error.message);

    // Surface rate-limit info if available
    if (statusCode === 429) {
      console.warn('Chatbot: AI provider rate limit hit, returning fallback');
    }
    return null;
  }
};

// @desc    Handle chatbot queries
// @route   POST /api/chatbot/query
// @access  Public
exports.handleQuery = async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a message'
      });
    }

    const normalizedHistory = normalizeHistory(history);
    const aiResponse = await getAIResponse(message, normalizedHistory);
    const fallback = buildFallbackResponse(message);
    const responseText = aiResponse || fallback.response;

    res.status(200).json({
      success: true,
      data: {
        query: message,
        response: responseText,
        confidence: aiResponse ? 0.9 : fallback.confidence,
        source: aiResponse ? 'ai' : 'fallback'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error processing query',
      error: error.message
    });
  }
};

// @desc    Get FAQ list
// @route   GET /api/chatbot/faq
// @access  Public
exports.getFAQ = async (req, res) => {
  try {
    const faq = Object.keys(knowledgeBase).map(key => ({
      question: key.replace(/_/g, ' ').toUpperCase(),
      answer: knowledgeBase[key].response
    }));

    res.status(200).json({
      success: true,
      data: faq
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching FAQ',
      error: error.message
    });
  }
};

module.exports = exports;

const express = require('express');
const router = express.Router();
const { handleQuery, getFAQ } = require('../controllers/chatbotController');

// Public routes
router.post('/query', handleQuery);
router.get('/faq', getFAQ);

module.exports = router;

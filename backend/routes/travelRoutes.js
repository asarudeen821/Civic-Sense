const express = require('express');
const router = express.Router();
const { geocode, route, createReport, getReports } = require('../controllers/travelController');
const { protect } = require('../middleware/auth');

router.get('/geocode', geocode);
router.post('/route', route);
router.get('/reports', getReports);
router.post('/reports', protect, createReport);

module.exports = router;

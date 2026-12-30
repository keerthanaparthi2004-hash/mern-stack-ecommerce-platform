const express = require('express');
const router = express.Router();
const { getAnalytics, getRecommendations } = require('../controllers/analyticsController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, adminOnly, getAnalytics);
router.get('/recommendations', protect, getRecommendations);

module.exports = router;
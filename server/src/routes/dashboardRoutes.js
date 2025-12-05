const express = require('express');
const router = express.Router();
const { getDashboardStats, getActivityTimeline } = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

router.get('/stats', protect, getDashboardStats);
router.get('/activity', protect, getActivityTimeline);

module.exports = router;


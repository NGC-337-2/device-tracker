const express = require('express');
const router = express.Router();
const { authUser, registerUser, refreshToken, updateProfile, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/refresh', protect, refreshToken);
router.put('/profile', protect, updateProfile);
router.get('/me', protect, getMe);

module.exports = router;


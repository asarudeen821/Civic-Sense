const express = require('express');
const router = express.Router();
const { register, login, getMe, updateProfile, forgotPassword, verifyOTP, resetPassword, resetPasswordSimple } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOTP);
router.post('/reset-password', resetPassword);
router.post('/reset-password-simple', resetPasswordSimple);

// Protected routes
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);

module.exports = router;

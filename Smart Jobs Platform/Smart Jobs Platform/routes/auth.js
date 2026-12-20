const express = require('express');
const router = express.Router();
const {
    register,
    verifyOTP,
    resendOTP,
    login,
    refreshToken,
    logout,
    forgotPassword,
    resetPassword
} = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');

router.post('/register', register);
router.post('/verify-otp', verifyOTP);
router.post('/resend-otp', resendOTP);
router.post('/login', login);
router.post('/refresh-token', authenticateToken, refreshToken);
router.post('/logout', logout);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);

module.exports = router;

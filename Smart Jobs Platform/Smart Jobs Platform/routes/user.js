const express = require('express');
const router = express.Router();
const {
    getProfile,
    updateProfile,
    changePassword,
    uploadResume,
    uploadPhoto,
    getDashboard
} = require('../controllers/userController');

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/change-password', changePassword);
router.post('/upload-resume', uploadResume);
router.post('/upload-photo', uploadPhoto);
router.get('/dashboard', getDashboard);

module.exports = router;

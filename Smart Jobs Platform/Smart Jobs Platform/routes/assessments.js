const express = require('express');
const router = express.Router();
const {
    getAssessment,
    startAssessment,
    saveAnswer,
    submitAssessment,
    getAssessmentResult,
    getAssessmentHistory,
    trackActivity
} = require('../controllers/assessmentController');

router.get('/history', getAssessmentHistory);
router.get('/:applicationId', getAssessment);
router.post('/:applicationId/start', startAssessment);
router.post('/attempt/:attemptId/answer', saveAnswer);
router.post('/attempt/:attemptId/submit', submitAssessment);
router.get('/attempt/:attemptId/result', getAssessmentResult);
router.post('/attempt/:attemptId/track', trackActivity);

module.exports = router;

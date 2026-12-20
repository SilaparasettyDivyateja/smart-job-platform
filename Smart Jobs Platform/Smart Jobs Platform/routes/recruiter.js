const express = require('express');
const router = express.Router();
const {
    createJob,
    updateJob,
    deleteJob,
    getMyJobs,
    getJobApplications,
    getApplicationDetails,
    updateApplicationStatus,
    scheduleInterview,
    createAssessment,
    getDashboardStats
} = require('../controllers/recruiterController');

router.get('/dashboard', getDashboardStats);
router.get('/jobs', getMyJobs);
router.post('/jobs', createJob);
router.put('/jobs/:jobId', updateJob);
router.delete('/jobs/:jobId', deleteJob);
router.get('/jobs/:jobId/applications', getJobApplications);
router.post('/jobs/:jobId/assessment', createAssessment);
router.get('/applications/:applicationId', getApplicationDetails);
router.put('/applications/:applicationId/status', updateApplicationStatus);
router.post('/applications/:applicationId/interview', scheduleInterview);

module.exports = router;

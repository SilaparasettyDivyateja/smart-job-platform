const express = require('express');
const router = express.Router();
const {
    getAllJobs,
    getJobById,
    getJobsByCompany,
    getCompanies,
    applyForJob,
    getMyApplications,
    withdrawApplication
} = require('../controllers/jobController');
const { authenticateToken } = require('../middleware/auth');

router.get('/', getAllJobs);
router.get('/companies', getCompanies);
router.get('/my-applications', authenticateToken, getMyApplications);
router.get('/company/:company', getJobsByCompany);
router.get('/:id', getJobById);
router.post('/:jobId/apply', authenticateToken, applyForJob);
router.put('/applications/:applicationId/withdraw', authenticateToken, withdrawApplication);

module.exports = router;

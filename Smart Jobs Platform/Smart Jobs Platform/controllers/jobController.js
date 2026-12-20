const Job = require('../models/Job');
const Application = require('../models/Application');
const Assessment = require('../models/Assessment');
const Notification = require('../models/Notification');

// @desc    Get all jobs (with filters)
exports.getAllJobs = async (req, res, next) => {
    try {
        const { 
            department, 
            company, 
            location, 
            jobType, 
            search,
            page = 1,
            limit = 12,
            sortBy = '-createdAt'
        } = req.query;

        // Build query
        const query = { status: 'active', deadline: { $gte: new Date() } };

        if (department) query.department = department;
        if (company) query.company = new RegExp(company, 'i');
        if (location) query.location = new RegExp(location, 'i');
        if (jobType) query.jobType = jobType;
        if (search) {
            query.$text = { $search: search };
        }

        // Execute query with pagination
        const jobs = await Job.find(query)
            .populate('postedBy', 'fullName company')
            .sort(sortBy)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .lean();

        const count = await Job.countDocuments(query);

        res.status(200).json({
            status: 'success',
            data: {
                jobs,
                totalPages: Math.ceil(count / limit),
                currentPage: page,
                total: count
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get job by ID
exports.getJobById = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate('postedBy', 'fullName company email')
            .populate('assessmentId');

        if (!job) {
            return res.status(404).json({
                status: 'error',
                message: 'Job not found'
            });
        }

        // Increment views
        await job.incrementViews();

        res.status(200).json({
            status: 'success',
            data: { job }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get jobs by company
exports.getJobsByCompany = async (req, res, next) => {
    try {
        const { company } = req.params;
        const { department } = req.query;

        const query = {
            company: new RegExp(company, 'i'),
            status: 'active',
            deadline: { $gte: new Date() }
        };

        if (department) query.department = department;

        const jobs = await Job.find(query)
            .populate('postedBy', 'fullName company')
            .sort('-createdAt');

        res.status(200).json({
            status: 'success',
            data: {
                company,
                count: jobs.length,
                jobs
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get companies list
exports.getCompanies = async (req, res, next) => {
    try {
        const { department } = req.query;

        const query = { status: 'active', deadline: { $gte: new Date() } };
        if (department) query.department = department;

        const companies = await Job.aggregate([
            { $match: query },
            {
                $group: {
                    _id: '$company',
                    jobCount: { $sum: 1 },
                    department: { $first: '$department' }
                }
            },
            { $sort: { jobCount: -1 } }
        ]);

        res.status(200).json({
            status: 'success',
            data: { companies }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Apply for a job
exports.applyForJob = async (req, res, next) => {
    try {
        const { jobId } = req.params;
        const userId = req.user._id;
        const { coverLetter, expectedSalary, availableFrom } = req.body;

        // Check if job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                status: 'error',
                message: 'Job not found'
            });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({ userId, jobId });
        if (existingApplication) {
            return res.status(400).json({
                status: 'error',
                message: 'You have already applied for this job'
            });
        }

        // Check if deadline passed
        if (job.deadline < new Date()) {
            return res.status(400).json({
                status: 'error',
                message: 'Application deadline has passed'
            });
        }

        // Create application
        const application = await Application.create({
            userId,
            jobId,
            coverLetter,
            expectedSalary,
            availableFrom,
            assessmentId: job.assessmentId
        });

        // Increment job applications count
        await job.incrementApplications();

        // Create notification
        await Notification.createNotification({
            userId,
            type: 'application_status',
            title: 'Application Submitted',
            message: `Your application for ${job.title} at ${job.company} has been submitted successfully.`,
            icon: 'check-circle',
            link: `/applications/${application._id}`
        });

        res.status(201).json({
            status: 'success',
            message: 'Application submitted successfully',
            data: { application }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get user's applications
exports.getMyApplications = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { status, page = 1, limit = 10 } = req.query;

        const query = { userId };
        if (status) query.status = status;

        const applications = await Application.find(query)
            .populate('jobId')
            .populate('assessmentAttemptId')
            .sort('-createdAt')
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const count = await Application.countDocuments(query);

        res.status(200).json({
            status: 'success',
            data: {
                applications,
                totalPages: Math.ceil(count / limit),
                currentPage: page,
                total: count
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Withdraw application
exports.withdrawApplication = async (req, res, next) => {
    try {
        const { applicationId } = req.params;
        const { reason } = req.body;

        const application = await Application.findOne({
            _id: applicationId,
            userId: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                status: 'error',
                message: 'Application not found'
            });
        }

        if (application.status === 'withdrawn') {
            return res.status(400).json({
                status: 'error',
                message: 'Application already withdrawn'
            });
        }

        application.status = 'withdrawn';
        application.withdrawnAt = new Date();
        application.withdrawalReason = reason;
        await application.save();

        res.status(200).json({
            status: 'success',
            message: 'Application withdrawn successfully'
        });
    } catch (error) {
        next(error);
    }
};

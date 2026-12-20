const Job = require('../models/Job');
const Application = require('../models/Application');
const Assessment = require('../models/Assessment');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { sendEmail, emailTemplates } = require('../utils/email');
const { sendSMS, smsTemplates } = require('../utils/sms');

// @desc    Create job posting
exports.createJob = async (req, res, next) => {
    try {
        const jobData = {
            ...req.body,
            postedBy: req.user._id
        };

        const job = await Job.create(jobData);

        res.status(201).json({
            status: 'success',
            message: 'Job posted successfully',
            data: { job }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update job
exports.updateJob = async (req, res, next) => {
    try {
        const { jobId } = req.params;

        const job = await Job.findOne({
            _id: jobId,
            postedBy: req.user._id
        });

        if (!job) {
            return res.status(404).json({
                status: 'error',
                message: 'Job not found or unauthorized'
            });
        }

        Object.assign(job, req.body);
        await job.save();

        res.status(200).json({
            status: 'success',
            message: 'Job updated successfully',
            data: { job }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete job
exports.deleteJob = async (req, res, next) => {
    try {
        const { jobId } = req.params;

        const job = await Job.findOne({
            _id: jobId,
            postedBy: req.user._id
        });

        if (!job) {
            return res.status(404).json({
                status: 'error',
                message: 'Job not found or unauthorized'
            });
        }

        job.status = 'closed';
        await job.save();

        res.status(200).json({
            status: 'success',
            message: 'Job closed successfully'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get recruiter's jobs
exports.getMyJobs = async (req, res, next) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;

        const query = { postedBy: req.user._id };
        if (status) query.status = status;

        const jobs = await Job.find(query)
            .sort('-createdAt')
            .limit(limit * 1)
            .skip((page - 1) * limit);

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

// @desc    Get applications for a job
exports.getJobApplications = async (req, res, next) => {
    try {
        const { jobId } = req.params;
        const { status, minScore, page = 1, limit = 20 } = req.query;

        // Verify job belongs to recruiter
        const job = await Job.findOne({
            _id: jobId,
            postedBy: req.user._id
        });

        if (!job) {
            return res.status(404).json({
                status: 'error',
                message: 'Job not found or unauthorized'
            });
        }

        const query = { jobId };
        if (status) query.status = status;
        if (minScore) query.assessmentScore = { $gte: parseInt(minScore) };

        const applications = await Application.find(query)
            .populate('userId', 'fullName email mobile resume photo')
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

// @desc    Get application details
exports.getApplicationDetails = async (req, res, next) => {
    try {
        const { applicationId } = req.params;

        const application = await Application.findById(applicationId)
            .populate('userId')
            .populate('jobId')
            .populate('assessmentAttemptId');

        if (!application) {
            return res.status(404).json({
                status: 'error',
                message: 'Application not found'
            });
        }

        // Verify job belongs to recruiter
        if (application.jobId.postedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                status: 'error',
                message: 'Unauthorized'
            });
        }

        res.status(200).json({
            status: 'success',
            data: { application }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update application status
exports.updateApplicationStatus = async (req, res, next) => {
    try {
        const { applicationId } = req.params;
        const { status, notes } = req.body;

        const application = await Application.findById(applicationId)
            .populate('jobId')
            .populate('userId');

        if (!application) {
            return res.status(404).json({
                status: 'error',
                message: 'Application not found'
            });
        }

        // Verify authorization
        if (application.jobId.postedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                status: 'error',
                message: 'Unauthorized'
            });
        }

        await application.updateStatus(status, req.user._id, notes);

        // Send notification to candidate
        await Notification.createNotification({
            userId: application.userId._id,
            type: 'application_status',
            title: 'Application Status Updated',
            message: `Your application for ${application.jobId.title} has been ${status}`,
            icon: status === 'shortlisted' ? 'check-circle' : 'info-circle',
            link: `/applications/${application._id}`
        });

        // Send email
        await sendEmail({
            to: application.userId.email,
            subject: `Application Status Update - ${application.jobId.title}`,
            html: `
                <h2>Application Status Update</h2>
                <p>Hi ${application.userId.fullName},</p>
                <p>Your application for <strong>${application.jobId.title}</strong> at <strong>${application.jobId.company}</strong> has been <strong>${status}</strong>.</p>
                ${notes ? `<p>Notes: ${notes}</p>` : ''}
                <p>Best regards,<br>The Hexinone Team</p>
            `
        });

        res.status(200).json({
            status: 'success',
            message: 'Application status updated successfully'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Schedule interview
exports.scheduleInterview = async (req, res, next) => {
    try {
        const { applicationId } = req.params;
        const { date, time, mode, location, meetingLink } = req.body;

        const application = await Application.findById(applicationId)
            .populate('jobId')
            .populate('userId');

        if (!application) {
            return res.status(404).json({
                status: 'error',
                message: 'Application not found'
            });
        }

        // Verify authorization
        if (application.jobId.postedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                status: 'error',
                message: 'Unauthorized'
            });
        }

        application.interviewSchedule = {
            date,
            time,
            mode,
            location,
            meetingLink
        };
        application.status = 'interview_scheduled';
        await application.save();

        // Send notification
        await Notification.createNotification({
            userId: application.userId._id,
            type: 'interview_scheduled',
            title: 'Interview Scheduled',
            message: `Interview scheduled for ${application.jobId.title} on ${date} at ${time}`,
            icon: 'calendar',
            link: `/applications/${application._id}`
        });

        // Send email
        await sendEmail({
            to: application.userId.email,
            subject: `Interview Scheduled - ${application.jobId.title}`,
            html: emailTemplates.interviewScheduled(
                application.userId.fullName,
                application.jobId.title,
                date,
                time,
                mode,
                meetingLink
            )
        });

        // Send SMS
        await sendSMS(
            application.userId.mobile,
            smsTemplates.interviewScheduled(date, time)
        );

        res.status(200).json({
            status: 'success',
            message: 'Interview scheduled successfully'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create assessment for job
exports.createAssessment = async (req, res, next) => {
    try {
        const { jobId } = req.params;

        // Verify job belongs to recruiter
        const job = await Job.findOne({
            _id: jobId,
            postedBy: req.user._id
        });

        if (!job) {
            return res.status(404).json({
                status: 'error',
                message: 'Job not found or unauthorized'
            });
        }

        const assessmentData = {
            ...req.body,
            jobId,
            createdBy: req.user._id
        };

        const assessment = await Assessment.create(assessmentData);

        // Update job with assessment ID
        job.assessmentId = assessment._id;
        await job.save();

        res.status(201).json({
            status: 'success',
            message: 'Assessment created successfully',
            data: { assessment }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get recruiter dashboard stats
exports.getDashboardStats = async (req, res, next) => {
    try {
        const recruiterId = req.user._id;

        // Get all jobs by recruiter
        const jobs = await Job.find({ postedBy: recruiterId });
        const jobIds = jobs.map(j => j._id);

        // Get applications
        const applications = await Application.find({ jobId: { $in: jobIds } });

        const stats = {
            activeJobs: jobs.filter(j => j.status === 'active').length,
            totalApplications: applications.length,
            shortlisted: applications.filter(a => a.status === 'shortlisted').length,
            interviewScheduled: applications.filter(a => a.status === 'interview_scheduled').length,
            selected: applications.filter(a => a.status === 'selected').length
        };

        res.status(200).json({
            status: 'success',
            data: { stats }
        });
    } catch (error) {
        next(error);
    }
};

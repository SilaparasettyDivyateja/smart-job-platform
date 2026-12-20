const User = require('../models/User');
const Application = require('../models/Application');
const AssessmentAttempt = require('../models/AssessmentAttempt');
const { uploadToS3, getSignedUrl } = require('../utils/s3');

// @desc    Get user profile
exports.getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        // Generate signed URLs for private files
        if (user.resume && user.resume.key) {
            user.resume.signedUrl = await getSignedUrl(user.resume.key);
        }
        if (user.photo && user.photo.key) {
            user.photo.signedUrl = await getSignedUrl(user.photo.key);
        }

        res.status(200).json({
            status: 'success',
            data: { user }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update user profile
exports.updateProfile = async (req, res, next) => {
    try {
        const allowedUpdates = ['fullName', 'email', 'mobile'];
        const updates = {};

        Object.keys(req.body).forEach(key => {
            if (allowedUpdates.includes(key)) {
                updates[key] = req.body[key];
            }
        });

        const user = await User.findByIdAndUpdate(
            req.user._id,
            updates,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            status: 'success',
            message: 'Profile updated successfully',
            data: { user }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Change password
exports.changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        const user = await User.findById(req.user._id).select('+password');

        // Verify current password
        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch) {
            return res.status(400).json({
                status: 'error',
                message: 'Current password is incorrect'
            });
        }

        // Update password
        user.password = newPassword;
        await user.save();

        res.status(200).json({
            status: 'success',
            message: 'Password changed successfully'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Upload resume
exports.uploadResume = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                status: 'error',
                message: 'No file uploaded'
            });
        }

        const resume = await uploadToS3(req.file, 'resumes');

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { resume },
            { new: true }
        );

        res.status(200).json({
            status: 'success',
            message: 'Resume uploaded successfully',
            data: { resume }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Upload photo
exports.uploadPhoto = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                status: 'error',
                message: 'No file uploaded'
            });
        }

        const photo = await uploadToS3(req.file, 'photos');

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { photo },
            { new: true }
        );

        res.status(200).json({
            status: 'success',
            message: 'Photo uploaded successfully',
            data: { photo }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get dashboard data
exports.getDashboard = async (req, res, next) => {
    try {
        const userId = req.user._id;

        // Get applications count
        const applicationsCount = await Application.countDocuments({ userId });

        // Get completed assessments
        const completedAssessments = await AssessmentAttempt.countDocuments({
            userId,
            status: 'completed'
        });

        // Get pending assessments
        const pendingAssessments = await Application.countDocuments({
            userId,
            assessmentStatus: 'pending'
        });

        // Calculate average score
        const assessments = await AssessmentAttempt.find({
            userId,
            status: 'completed'
        });

        const avgScore = assessments.length > 0
            ? assessments.reduce((sum, a) => sum + a.percentage, 0) / assessments.length
            : 0;

        // Get recent applications
        const recentApplications = await Application.find({ userId })
            .populate('jobId', 'title company')
            .sort('-createdAt')
            .limit(5);

        res.status(200).json({
            status: 'success',
            data: {
                stats: {
                    appliedJobs: applicationsCount,
                    completedAssessments,
                    pendingAssessments,
                    avgScore: avgScore.toFixed(2)
                },
                recentApplications
            }
        });
    } catch (error) {
        next(error);
    }
};

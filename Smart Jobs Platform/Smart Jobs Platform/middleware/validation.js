const { body, param, query, validationResult } = require('express-validator');

// Validation middleware
exports.validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            status: 'error',
            message: 'Validation failed',
            errors: errors.array().map(err => ({
                field: err.param,
                message: err.msg
            }))
        });
    }
    next();
};

// Registration validation
exports.validateRegistration = [
    body('fullName')
        .trim()
        .notEmpty().withMessage('Full name is required')
        .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email')
        .normalizeEmail(),
    
    body('mobile')
        .trim()
        .notEmpty().withMessage('Mobile number is required')
        .matches(/^[0-9]{10}$/).withMessage('Please provide a valid 10-digit mobile number'),
    
    body('aadhaarNumber')
        .trim()
        .notEmpty().withMessage('Aadhaar number is required')
        .matches(/^[0-9]{12}$/).withMessage('Please provide a valid 12-digit Aadhaar number'),
    
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
        .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'),
    
    body('confirmPassword')
        .notEmpty().withMessage('Confirm password is required')
        .custom((value, { req }) => value === req.body.password)
        .withMessage('Passwords do not match')
];

// Login validation
exports.validateLogin = [
    body('identifier')
        .trim()
        .notEmpty().withMessage('Email or mobile number is required'),
    
    body('password')
        .notEmpty().withMessage('Password is required')
];

// OTP validation
exports.validateOTP = [
    body('emailOTP')
        .trim()
        .notEmpty().withMessage('Email OTP is required')
        .isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits'),
    
    body('mobileOTP')
        .trim()
        .notEmpty().withMessage('Mobile OTP is required')
        .isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits')
];

// Job posting validation
exports.validateJobPost = [
    body('title')
        .trim()
        .notEmpty().withMessage('Job title is required')
        .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    
    body('company')
        .trim()
        .notEmpty().withMessage('Company name is required'),
    
    body('department')
        .notEmpty().withMessage('Department is required')
        .isIn(['IT', 'Non-IT']).withMessage('Department must be IT or Non-IT'),
    
    body('description')
        .trim()
        .notEmpty().withMessage('Job description is required'),
    
    body('location')
        .trim()
        .notEmpty().withMessage('Location is required'),
    
    body('jobType')
        .notEmpty().withMessage('Job type is required')
        .isIn(['Full-time', 'Part-time', 'Contract', 'Internship']).withMessage('Invalid job type'),
    
    body('deadline')
        .notEmpty().withMessage('Application deadline is required')
        .isISO8601().withMessage('Invalid date format')
];

// Assessment submission validation
exports.validateAssessmentSubmission = [
    body('answers')
        .isArray().withMessage('Answers must be an array')
        .notEmpty().withMessage('Answers are required'),
    
    body('answers.*.questionId')
        .notEmpty().withMessage('Question ID is required'),
    
    body('answers.*.selectedAnswer')
        .isInt({ min: 0, max: 3 }).withMessage('Selected answer must be between 0 and 3')
];

// ID parameter validation
exports.validateId = [
    param('id')
        .isMongoId().withMessage('Invalid ID format')
];

// Pagination validation
exports.validatePagination = [
    query('page')
        .optional()
        .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    
    query('limit')
        .optional()
        .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
];

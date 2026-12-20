// Hexinone Configuration
const CONFIG = {
    // Application Settings
    APP_NAME: 'Hexinone',
    APP_VERSION: '1.0.0',
    
    // Assessment Settings
    DEFAULT_EXAM_DURATION: 3600, // 60 minutes in seconds
    QUESTIONS_PER_PAGE: 1,
    AUTO_SAVE_INTERVAL: 30000, // 30 seconds
    
    // Validation Rules
    MOBILE_PATTERN: /^[0-9]{10}$/,
    AADHAAR_PATTERN: /^[0-9]{12}$/,
    PASSWORD_MIN_LENGTH: 8,
    
    // File Upload Limits
    MAX_RESUME_SIZE: 5 * 1024 * 1024, // 5MB
    MAX_PHOTO_SIZE: 2 * 1024 * 1024, // 2MB
    ALLOWED_RESUME_TYPES: ['.pdf', '.doc', '.docx'],
    ALLOWED_IMAGE_TYPES: ['.jpg', '.jpeg', '.png'],
    
    // API Endpoints (for production)
    API_BASE_URL: 'https://api.hexinone.com',
    ENDPOINTS: {
        LOGIN: '/auth/login',
        SIGNUP: '/auth/signup',
        VERIFY_OTP: '/auth/verify-otp',
        JOBS: '/jobs',
        APPLY: '/jobs/apply',
        ASSESSMENTS: '/assessments',
        SUBMIT_ASSESSMENT: '/assessments/submit',
        PROFILE: '/user/profile',
        RECRUITER: '/recruiter'
    },
    
    // Feature Flags
    FEATURES: {
        LIVE_PHOTO_CAPTURE: true,
        VOICE_RECOGNITION: true,
        AI_CHATBOT: true,
        REAL_TIME_NOTIFICATIONS: true,
        ANALYTICS_DASHBOARD: true
    },
    
    // UI Settings
    THEME: {
        PRIMARY_COLOR: '#2563eb',
        SECONDARY_COLOR: '#1e40af',
        SUCCESS_COLOR: '#10b981',
        WARNING_COLOR: '#f59e0b',
        DANGER_COLOR: '#ef4444'
    },
    
    // Notification Settings
    NOTIFICATION_DURATION: 5000, // 5 seconds
    
    // Pagination
    JOBS_PER_PAGE: 12,
    APPLICATIONS_PER_PAGE: 20,
    
    // Session Settings
    SESSION_TIMEOUT: 3600000, // 1 hour in milliseconds
    
    // Company Categories
    DOMAINS: ['IT', 'Non-IT'],
    
    // Job Types
    JOB_TYPES: ['Full-time', 'Part-time', 'Contract', 'Internship'],
    
    // Assessment Status
    ASSESSMENT_STATUS: {
        PENDING: 'pending',
        IN_PROGRESS: 'in_progress',
        COMPLETED: 'completed',
        EXPIRED: 'expired'
    },
    
    // Application Status
    APPLICATION_STATUS: {
        APPLIED: 'applied',
        UNDER_REVIEW: 'under_review',
        SHORTLISTED: 'shortlisted',
        REJECTED: 'rejected',
        INTERVIEW_SCHEDULED: 'interview_scheduled',
        SELECTED: 'selected'
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}

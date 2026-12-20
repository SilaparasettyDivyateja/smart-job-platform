const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Configure storage
const storage = multer.memoryStorage();

// File filter
const fileFilter = (req, file, cb) => {
    // Allowed file types
    const allowedTypes = {
        resume: ['.pdf', '.doc', '.docx'],
        image: ['.jpg', '.jpeg', '.png'],
        voice: ['.mp3', '.wav', '.ogg', '.webm']
    };

    const ext = path.extname(file.originalname).toLowerCase();
    
    if (file.fieldname === 'resume' && allowedTypes.resume.includes(ext)) {
        cb(null, true);
    } else if ((file.fieldname === 'photo' || file.fieldname === 'livePhoto') && allowedTypes.image.includes(ext)) {
        cb(null, true);
    } else if (file.fieldname === 'voiceRecording' && allowedTypes.voice.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error(`Invalid file type for ${file.fieldname}. Allowed: ${Object.values(allowedTypes).flat().join(', ')}`), false);
    }
};

// Create multer upload instance
const upload = multer({
    storage: storage,
    limits: {
        fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB default
    },
    fileFilter: fileFilter
});

// Upload configurations
exports.uploadResume = upload.single('resume');
exports.uploadPhoto = upload.single('photo');
exports.uploadLivePhoto = upload.single('livePhoto');
exports.uploadVoice = upload.single('voiceRecording');

exports.uploadRegistrationFiles = upload.fields([
    { name: 'resume', maxCount: 1 },
    { name: 'photo', maxCount: 1 },
    { name: 'livePhoto', maxCount: 1 },
    { name: 'voiceRecording', maxCount: 1 }
]);

// Handle multer errors
exports.handleUploadError = (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                status: 'error',
                message: 'File size too large. Maximum size is 5MB'
            });
        }
        return res.status(400).json({
            status: 'error',
            message: err.message
        });
    } else if (err) {
        return res.status(400).json({
            status: 'error',
            message: err.message
        });
    }
    next();
};

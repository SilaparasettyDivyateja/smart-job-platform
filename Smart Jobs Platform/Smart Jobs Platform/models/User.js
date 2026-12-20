const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
    },
    mobile: {
        type: String,
        required: [true, 'Mobile number is required'],
        unique: true,
        match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit mobile number']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters'],
        select: false
    },
    aadhaarNumber: {
        type: String,
        unique: true,
        sparse: true
    },
    aadhaarEncrypted: {
        type: String,
        select: false
    },
    resume: {
        filename: String,
        url: String,
        uploadedAt: Date
    },
    photo: {
        filename: String,
        url: String,
        uploadedAt: Date
    },
    livePhoto: {
        filename: String,
        url: String,
        capturedAt: Date
    },
    voiceRecording: {
        filename: String,
        url: String,
        recordedAt: Date
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    isMobileVerified: {
        type: Boolean,
        default: false
    },
    isProfileComplete: {
        type: Boolean,
        default: false
    },
    role: {
        type: String,
        enum: ['user', 'recruiter', 'admin'],
        default: 'user'
    },
    company: {
        type: String,
        required: function() { return this.role === 'recruiter'; }
    },
    emailOTP: {
        code: String,
        expiresAt: Date
    },
    mobileOTP: {
        code: String,
        expiresAt: Date
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    lastLogin: Date,
    loginAttempts: {
        type: Number,
        default: 0
    },
    lockUntil: Date,
    refreshToken: String,

    // ── Profile extras ──────────────────────────────────────────
    panId:        { type: String, trim: true },
    dob:          { type: String },
    age:          { type: Number },
    gender:       { type: String },
    address:      { type: String },
    city:         { type: String },
    state:        { type: String },
    pincode:      { type: String },
    country:      { type: String, default: 'India' },
    degree:       { type: String },
    domain:       { type: String },
    eduLevel:     { type: String },
    semester:     { type: String },
    joiningYear:  { type: String },
    graduateYear: { type: String },
    passingYear:  { type: String },
    college:      { type: String },
    prevWork:     { type: String, default: 'no' },
    companyName:  { type: String },
    experience:   { type: String, default: '0' },
    skills:       [{ type: String }],
    resumeSkills: [{ type: String }],
    photoData:    { type: String, select: false },
    signatureData:{ type: String, select: false },
    resumeName:   { type: String },
    resumeData:   { type: String, select: false },
    marksheet10Name: { type: String },
    marksheet12Name: { type: String },

    // ── Payment / Plan ──────────────────────────────────────────
    activePlan: {
        type:           { type: String, enum: ['monthly', 'pack', 'single'] },
        name:           String,
        amount:         String,
        expiresAt:      Date,
        testsRemaining: Number,
        txn:            String,
        activatedAt:    { type: Date, default: Date.now }
    },
    payments: [{
        txn:       String,
        plan:      String,
        amount:    String,
        utr:       String,
        method:    String,
        paidAt:    { type: Date, default: Date.now }
    }]
}, {
    timestamps: true
});

// Encrypt Aadhaar before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('aadhaarNumber')) return next();
    
    const algorithm = 'aes-256-cbc';
    const key = Buffer.from(process.env.AADHAAR_ENCRYPTION_KEY || 'default32characterencryptionkey!', 'utf8');
    const iv = crypto.randomBytes(16);
    
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(this.aadhaarNumber, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    this.aadhaarEncrypted = iv.toString('hex') + ':' + encrypted;
    this.aadhaarNumber = this.aadhaarNumber.slice(-4).padStart(12, 'X');
    
    next();
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Generate OTP
userSchema.methods.generateOTP = function() {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    return otp;
};

// Check if account is locked
userSchema.methods.isLocked = function() {
    return !!(this.lockUntil && this.lockUntil > Date.now());
};

// Increment login attempts
userSchema.methods.incLoginAttempts = function() {
    if (this.lockUntil && this.lockUntil < Date.now()) {
        return this.updateOne({
            $set: { loginAttempts: 1 },
            $unset: { lockUntil: 1 }
        });
    }
    
    const updates = { $inc: { loginAttempts: 1 } };
    const maxAttempts = 5;
    const lockTime = 2 * 60 * 60 * 1000; // 2 hours
    
    if (this.loginAttempts + 1 >= maxAttempts && !this.isLocked()) {
        updates.$set = { lockUntil: Date.now() + lockTime };
    }
    
    return this.updateOne(updates);
};

// Reset login attempts
userSchema.methods.resetLoginAttempts = function() {
    return this.updateOne({
        $set: { loginAttempts: 0 },
        $unset: { lockUntil: 1 }
    });
};

// Generate password reset token
userSchema.methods.getResetPasswordToken = function() {
    const resetToken = crypto.randomBytes(32).toString('hex');
    
    this.resetPasswordToken = crypto
        .createHash('sha256')
        .update(resetToken)
        .digest('hex');
    
    this.resetPasswordExpire = Date.now() + 30 * 60 * 1000; // 30 minutes
    
    return resetToken;
};

// Decrypt Aadhaar (for admin purposes only)
userSchema.methods.decryptAadhaar = function() {
    if (!this.aadhaarEncrypted) return null;
    
    const algorithm = 'aes-256-cbc';
    const key = Buffer.from(process.env.AADHAAR_ENCRYPTION_KEY || 'default32characterencryptionkey!', 'utf8');
    
    const parts = this.aadhaarEncrypted.split(':');
    const iv = Buffer.from(parts[0], 'hex');
    const encrypted = parts[1];
    
    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
};

module.exports = mongoose.model('User', userSchema);

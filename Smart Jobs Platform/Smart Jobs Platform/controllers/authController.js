const User = require('../models/User');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { sendEmail } = require('../utils/email');
const { sendSMS } = require('../utils/sms');
const { uploadToS3 } = require('../utils/s3');

// Generate JWT tokens
const generateTokens = (userId) => {
    const accessToken = jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    const refreshToken = jwt.sign(
        { id: userId },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: process.env.JWT_REFRESH_EXPIRE || '30d' }
    );

    return { accessToken, refreshToken };
};

// @desc    Register new user
exports.register = async (req, res, next) => {
    try {
        const { fullName, email, mobile, aadhaarNumber, password, role, company } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [{ email }, { mobile }, { aadhaarNumber }]
        });

        if (existingUser) {
            return res.status(400).json({
                status: 'error',
                message: 'User with this email, mobile, or Aadhaar already exists'
            });
        }

        // Upload files to S3
        const files = {};
        if (req.files) {
            if (req.files.resume) {
                files.resume = await uploadToS3(req.files.resume[0], 'resumes');
            }
            if (req.files.photo) {
                files.photo = await uploadToS3(req.files.photo[0], 'photos');
            }
            if (req.files.livePhoto) {
                files.livePhoto = await uploadToS3(req.files.livePhoto[0], 'live-photos');
            }
            if (req.files.voiceRecording) {
                files.voiceRecording = await uploadToS3(req.files.voiceRecording[0], 'voice');
            }
        }

        // Create user
        const user = await User.create({
            fullName,
            email,
            mobile,
            aadhaarNumber,
            password,
            role: role || 'user',
            company,
            resume: files.resume,
            photo: files.photo,
            livePhoto: files.livePhoto,
            voiceRecording: files.voiceRecording
        });

        // Generate OTPs
        const emailOTP = user.generateOTP();
        const mobileOTP = user.generateOTP();

        user.emailOTP = {
            code: emailOTP,
            expiresAt: new Date(Date.now() + parseInt(process.env.OTP_EXPIRY_MINUTES || 10) * 60 * 1000)
        };

        user.mobileOTP = {
            code: mobileOTP,
            expiresAt: new Date(Date.now() + parseInt(process.env.OTP_EXPIRY_MINUTES || 10) * 60 * 1000)
        };

        await user.save();

        // Send OTPs
        await sendEmail({
            to: email,
            subject: 'Verify Your Email - Hexinone',
            html: `
                <h2>Welcome to Hexinone!</h2>
                <p>Your email verification OTP is: <strong>${emailOTP}</strong></p>
                <p>This OTP will expire in ${process.env.OTP_EXPIRY_MINUTES || 10} minutes.</p>
            `
        });

        await sendSMS(mobile, `Your Hexinone mobile verification OTP is: ${mobileOTP}. Valid for ${process.env.OTP_EXPIRY_MINUTES || 10} minutes.`);

        res.status(201).json({
            status: 'success',
            message: 'Registration successful. Please verify your email and mobile with the OTPs sent.',
            data: {
                userId: user._id,
                email: user.email,
                mobile: user.mobile
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Verify OTP
exports.verifyOTP = async (req, res, next) => {
    try {
        const { userId, emailOTP, mobileOTP } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }

        // Check if OTPs are expired
        if (user.emailOTP.expiresAt < new Date() || user.mobileOTP.expiresAt < new Date()) {
            return res.status(400).json({
                status: 'error',
                message: 'OTP expired. Please request a new one.'
            });
        }

        // Verify OTPs
        if (user.emailOTP.code !== emailOTP || user.mobileOTP.code !== mobileOTP) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid OTP'
            });
        }

        // Mark as verified
        user.isEmailVerified = true;
        user.isMobileVerified = true;
        user.isProfileComplete = true;
        user.emailOTP = undefined;
        user.mobileOTP = undefined;

        await user.save();

        // Generate tokens
        const { accessToken, refreshToken } = generateTokens(user._id);
        user.refreshToken = refreshToken;
        await user.save();

        res.status(200).json({
            status: 'success',
            message: 'Verification successful',
            data: {
                user: {
                    id: user._id,
                    fullName: user.fullName,
                    email: user.email,
                    mobile: user.mobile,
                    role: user.role
                },
                accessToken,
                refreshToken
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Resend OTP
exports.resendOTP = async (req, res, next) => {
    try {
        const { userId } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }

        // Generate new OTPs
        const emailOTP = user.generateOTP();
        const mobileOTP = user.generateOTP();

        user.emailOTP = {
            code: emailOTP,
            expiresAt: new Date(Date.now() + parseInt(process.env.OTP_EXPIRY_MINUTES || 10) * 60 * 1000)
        };

        user.mobileOTP = {
            code: mobileOTP,
            expiresAt: new Date(Date.now() + parseInt(process.env.OTP_EXPIRY_MINUTES || 10) * 60 * 1000)
        };

        await user.save();

        // Send OTPs
        await sendEmail({
            to: user.email,
            subject: 'Verify Your Email - Hexinone',
            html: `<p>Your new email verification OTP is: <strong>${emailOTP}</strong></p>`
        });

        await sendSMS(user.mobile, `Your new Hexinone OTP is: ${mobileOTP}`);

        res.status(200).json({
            status: 'success',
            message: 'New OTPs sent successfully'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Login user
exports.login = async (req, res, next) => {
    try {
        const { identifier, password } = req.body;

        // Find user by email or mobile
        const user = await User.findOne({
            $or: [{ email: identifier }, { mobile: identifier }]
        }).select('+password');

        if (!user) {
            return res.status(401).json({
                status: 'error',
                message: 'Invalid credentials'
            });
        }

        // Check if account is locked
        if (user.isLocked()) {
            return res.status(423).json({
                status: 'error',
                message: 'Account is locked due to multiple failed login attempts. Please try again later.'
            });
        }

        // Check password
        const isPasswordMatch = await user.comparePassword(password);

        if (!isPasswordMatch) {
            await user.incLoginAttempts();
            return res.status(401).json({
                status: 'error',
                message: 'Invalid credentials'
            });
        }

        // Check if verified
        if (!user.isEmailVerified || !user.isMobileVerified) {
            return res.status(403).json({
                status: 'error',
                message: 'Please verify your email and mobile number first'
            });
        }

        // Reset login attempts
        await user.resetLoginAttempts();

        // Update last login
        user.lastLogin = new Date();

        // Generate tokens
        const { accessToken, refreshToken } = generateTokens(user._id);
        user.refreshToken = refreshToken;
        await user.save();

        res.status(200).json({
            status: 'success',
            message: 'Login successful',
            data: {
                user: {
                    id: user._id,
                    fullName: user.fullName,
                    email: user.email,
                    mobile: user.mobile,
                    role: user.role,
                    company: user.company
                },
                accessToken,
                refreshToken
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Refresh access token
exports.refreshToken = async (req, res, next) => {
    try {
        const user = req.user;

        // Generate new tokens
        const { accessToken, refreshToken } = generateTokens(user._id);
        
        user.refreshToken = refreshToken;
        await user.save();

        res.status(200).json({
            status: 'success',
            data: {
                accessToken,
                refreshToken
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Logout user
exports.logout = async (req, res, next) => {
    try {
        const { userId } = req.body;

        await User.findByIdAndUpdate(userId, {
            $unset: { refreshToken: 1 }
        });

        res.status(200).json({
            status: 'success',
            message: 'Logout successful'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Forgot password
exports.forgotPassword = async (req, res, next) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'No user found with this email'
            });
        }

        // Generate reset token
        const resetToken = user.getResetPasswordToken();
        await user.save();

        // Create reset URL
        const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        await sendEmail({
            to: email,
            subject: 'Password Reset - Hexinone',
            html: `
                <h2>Password Reset Request</h2>
                <p>Click the link below to reset your password:</p>
                <a href="${resetUrl}">${resetUrl}</a>
                <p>This link will expire in 30 minutes.</p>
            `
        });

        res.status(200).json({
            status: 'success',
            message: 'Password reset link sent to your email'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Reset password
exports.resetPassword = async (req, res, next) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        const resetPasswordToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid or expired reset token'
            });
        }

        // Set new password
        user.password = password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();

        res.status(200).json({
            status: 'success',
            message: 'Password reset successful'
        });
    } catch (error) {
        next(error);
    }
};

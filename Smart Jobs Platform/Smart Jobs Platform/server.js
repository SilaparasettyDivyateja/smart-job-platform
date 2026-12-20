const express = require('express');
const nodemailer = require('nodemailer');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const http = require('http');
const socketIO = require('socket.io');
require('dotenv').config();

// â”€â”€ Nodemailer (Gmail SMTP)
const mailer = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER || '', pass: process.env.EMAIL_PASS || '' }
});

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const jobRoutes = require('./routes/jobs');
const assessmentRoutes = require('./routes/assessments');
const recruiterRoutes = require('./routes/recruiter');
const notificationRoutes = require('./routes/notifications');

// Import models
const User = require('./models/User');

// Import middleware
const errorHandler = require('./middleware/errorHandler');
const { authenticateToken } = require('./middleware/auth');

// Initialize Express app
const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
    cors: {
        origin: process.env.CORS_ORIGIN?.split(',') || '*',
        methods: ['GET', 'POST']
    }
});

// Make io accessible to routes
app.set('io', io);

// Serve static frontend files (before security middleware)
const path = require('path');
// Use __filename to get the exact directory this server.js is in
const serverDir = path.dirname(require.resolve('./server.js') || __filename);
const staticDir = path.resolve(path.dirname(process.argv[1] || __filename));
console.log('📁 server.js location:', __filename);
console.log('📁 Static dir:', staticDir);
app.use(express.static(staticDir));
// Also serve from __dirname as fallback
app.use(express.static(__dirname));

// Security middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
    credentials: true
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Body parser middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Compression middleware
app.use(compression());

// Logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
} else {
    app.use(morgan('combined'));
}

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hexinone', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => {
    console.error('âŒ MongoDB Connection Error:', err);
    process.exit(1);
});

// â”€â”€ AdminInterview Schema
const adminInterviewSchema = new mongoose.Schema({
    adminEmail:  { type: String, lowercase: true },
    companyName: String,
    candidate:   String,
    email:       { type: String, lowercase: true },
    role:        String,
    date:        String,
    time:        String,
    mode:        String,
    round:       String,
    notes:       String,
    meetLink:    String,
    meetId:      String,
    meetPasscode:String,
    status:      { type: String, default: 'scheduled' },
    result:      { type: String, default: '' },   // selected | rejected | on-hold
    feedback:    { type: String, default: '' },
    resultAt:    { type: Date },
    createdAt:   { type: Date, default: Date.now }
});
const AdminInterview = mongoose.model('AdminInterview', adminInterviewSchema);

// â”€â”€ AdminJob Schema
const adminJobSchema = new mongoose.Schema({
    adminEmail:  { type: String, lowercase: true },
    companyName: String,
    title:       String,
    location:    String,
    status:      { type: String, default: 'active' },
    createdAt:   { type: Date, default: Date.now }
});
const AdminJob = mongoose.model('AdminJob', adminJobSchema);

// â”€â”€ AssessmentResult Schema
const assessmentResultSchema = new mongoose.Schema({
    email:     { type: String, lowercase: true, index: true },
    jobTitle:  String,
    company:   String,
    pct:       Number,
    correct:   Number,
    wrong:     Number,
    skipped:   Number,
    pass:      Boolean,
    sector:    String,
    date:      { type: Date, default: Date.now }
});
const AssessmentResult = mongoose.models.AssessmentResult || mongoose.model('AssessmentResult', assessmentResultSchema);

// â”€â”€ InterviewConfirmation Schema
const interviewConfirmSchema = new mongoose.Schema({
    email:            { type: String, lowercase: true, index: true },
    jobTitle:         String,
    company:          String,
    status:           { type: String, default: 'pending' },
    rescheduleReason: String,
    updatedAt:        { type: Date, default: Date.now }
});
const InterviewConfirmation = mongoose.models.InterviewConfirmation || mongoose.model('InterviewConfirmation', interviewConfirmSchema);

// â”€â”€ UserPlan Schema
const userPlanSchema = new mongoose.Schema({
    email:          { type: String, lowercase: true, unique: true },
    type:           String,
    name:           String,
    amount:         String,
    txn:            String,
    expiresAt:      Date,
    activatedAt:    { type: Date, default: Date.now },
    testsRemaining: Number
});
const UserPlan = mongoose.models.UserPlan || mongoose.model('UserPlan', userPlanSchema);

// â”€â”€ In-memory OTP store (keyed by email)
const otpStore = {};

// â”€â”€ /api/auth/send-otp  (called by signup.html)
app.post('/api/auth/send-otp', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required' });

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) return res.status(400).json({ error: 'This email is already registered. Please login instead.' });

        const emailOTP  = String(Math.floor(100000 + Math.random() * 900000));
        const mobileOTP = String(Math.floor(100000 + Math.random() * 900000));

        otpStore[email.toLowerCase()] = {
            emailOTP, mobileOTP,
            userData: req.body,
            expiresAt: Date.now() + 10 * 60 * 1000
        };

        res.json({ emailOTP, mobileOTP });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ /api/auth/verify-otp  (called by signup.html after user enters OTPs)
app.post('/api/auth/verify-otp', async (req, res) => {
    try {
        const { email, emailOTP, mobileOTP } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required' });

        const record = otpStore[email.toLowerCase()];
        if (!record) return res.status(400).json({ error: 'OTP session expired. Please sign up again.' });
        if (Date.now() > record.expiresAt) {
            delete otpStore[email.toLowerCase()];
            return res.status(400).json({ error: 'OTP expired. Please sign up again.' });
        }
        if (record.emailOTP !== emailOTP || record.mobileOTP !== mobileOTP) {
            return res.status(400).json({ error: 'Incorrect OTP. Try again.' });
        }

        delete otpStore[email.toLowerCase()];
        res.json({ success: true, message: 'OTP verified successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ /api/auth/register-user  (saves full signup data to MongoDB)
app.post('/api/auth/register-user', async (req, res) => {
    try {
        const d = req.body;
        if (!d.email || !d.password) return res.status(400).json({ error: 'Email and password required' });

        const existing = await User.findOne({ $or: [{ email: d.email.toLowerCase() }, { mobile: d.mobile }] });
        if (existing) return res.status(400).json({ error: 'This email or mobile is already registered.' });

        const user = await User.create({
            fullName: d.fullName, email: d.email.toLowerCase(), mobile: d.mobile,
            password: d.password, aadhaarNumber: d.aadhaar, panId: d.panId,
            age: d.age, gender: d.gender, address: d.address, city: d.city,
            state: d.state, pincode: d.pincode, country: d.country || 'India',
            degree: d.degree, domain: d.domain, eduLevel: d.eduLevel,
            semester: d.semester, joiningYear: d.joiningYear,
            graduateYear: d.graduateYear, passingYear: d.passingYear, college: d.college,
            prevWork: d.prevWork, companyName: d.companyName, experience: d.experience,
            skills: d.skills || [], resumeSkills: d.resumeSkills || [],
            resumeName: d.resumeName, marksheet10Name: d.marksheet10Name,
            marksheet12Name: d.marksheet12Name,
            photoData: d.photoData, signatureData: d.signatureData,
            isEmailVerified: true, isMobileVerified: true, isProfileComplete: true,
            role: d.role || 'user'
        });

        res.status(201).json({ success: true, userId: user._id, message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ PUT /api/auth/update-profile  â€” update user details in MongoDB
app.put('/api/auth/update-profile', async (req, res) => {
    try {
        const { email, ...fields } = req.body;
        if (!email) return res.status(400).json({ error: 'email required' });

        const allowed = [
            'fullName','mobile','aadhaarNumber','panId','age','gender',
            'address','city','state','pincode','country',
            'eduLevel','degree','domain','semester','joiningYear','graduateYear','passingYear','college',
            'prevWork','companyName','experience',
            'skills','resumeSkills',
            'photoData','signatureData',
            'resumeName','resumeData','marksheet10Name','marksheet12Name'
        ];
        const update = {};
        allowed.forEach(k => { if (fields[k] !== undefined) update[k] = fields[k]; });
        // map aadhaar â†’ aadhaarNumber
        if (fields.aadhaar !== undefined) update.aadhaarNumber = fields.aadhaar;

        const user = await User.findOneAndUpdate(
            { email: email.toLowerCase() },
            { $set: update },
            { new: true, runValidators: false }
        ).select('-password');

        if (!user) return res.status(404).json({ error: 'User not found' });
        console.log(`✅ Profile updated: ${user.fullName} (${user.email})`);
        res.json({ success: true, user });
    } catch (err) {
        console.error('update-profile error:', err);
        res.status(500).json({ error: err.message });
    }
});

// ── /api/user/resume/:email  (admin: get candidate resume)
app.get('/api/user/resume/:email', async (req, res) => {
    try {
        const email = req.params.email.toLowerCase().trim();
        const user = await User.findOne({ email }).select('+resumeData resumeName').lean();
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json({ resumeName: user.resumeName || null, resumeData: user.resumeData || null });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── /api/user/save-resume  (save resume data separately)
app.post('/api/user/save-resume', async (req, res) => {
    try {
        const { email, resumeName, resumeData } = req.body;
        if (!email) return res.status(400).json({ error: 'email required' });
        const result = await User.updateOne(
            { email: email.toLowerCase() },
            { $set: { resumeName: resumeName || '', resumeData: resumeData || '' } },
            { strict: false }
        );
        if (result.matchedCount === 0) return res.status(404).json({ error: 'User not found: ' + email });
        res.json({ success: true, modified: result.modifiedCount });
    } catch (err) {
        console.error('save-resume error:', err.message);
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ /api/auth/login-user  (login with email/mobile + password)
app.post('/api/auth/login-user', async (req, res) => {
    try {
        const { identifier, password } = req.body;
        if (!identifier || !password) return res.status(400).json({ error: 'Identifier and password required' });

        const user = await User.findOne({
            $or: [{ email: identifier.toLowerCase() }, { mobile: identifier }]
        }).select('+password');

        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        const match = await user.comparePassword(password);
        if (!match) return res.status(401).json({ error: 'Invalid credentials' });

        // Update lastLogin without triggering full document validation
        await User.updateOne(
            { _id: user._id },
            { $set: { lastLogin: new Date() } }
        );

        res.json({
            success: true,
            user: {
                id: user._id,
                identifier: user.email,
                fullName:   user.fullName,
                email:      user.email,
                mobile:     user.mobile,
                role:       user.role,
                skills:     user.skills || [],
                resumeSkills: user.resumeSkills || [],
                degree:     user.degree,
                domain:     user.domain,
                college:    user.college,
                city:       user.city,
                experience: user.experience,
                passingYear: user.passingYear,
                photoData:  user.photoData,
                loggedIn:   true,
                loginTime:  new Date().toLocaleString()
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ /api/payment/save  (save payment record to user in MongoDB)
app.post('/api/payment/save', async (req, res) => {
    try {
        const { identifier, plan, amount, utr, method, txn } = req.body;
        if (!identifier) return res.status(400).json({ error: 'identifier required' });

        const planDurations = { monthly: 30, pack: 90, single: 7 };
        const planTests     = { pack: 5, single: 1 };
        const days = planDurations[plan] || 7;

        const planData = {
            type: plan, name: req.body.planName || plan,
            amount, txn,
            expiresAt: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
            activatedAt: new Date()
        };
        if (plan !== 'monthly') planData.testsRemaining = planTests[plan] || 1;

        await User.findOneAndUpdate(
            { $or: [{ email: identifier.toLowerCase() }, { mobile: identifier }] },
            {
                $set: { activePlan: planData },
                $push: { payments: { txn, plan, amount, utr, method, paidAt: new Date() } }
            }
        );

        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ /api/user/profile  (get own profile â€” identifier must match session)
app.get('/api/user/profile', async (req, res) => {
    try {
        const { identifier } = req.query;
        if (!identifier) return res.status(400).json({ error: 'identifier required' });

        const user = await User.findOne({
            $or: [{ email: identifier.toLowerCase() }, { mobile: identifier }]
        }).select('-password -aadhaarEncrypted -photoData -signatureData +resumeData').lean();

        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json({ success: true, user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ /api/feedback/submit
app.post('/api/feedback/submit', async (req, res) => {
    try {
        const { identifier, fullName, rating, text, jobTitle, company } = req.body;
        // Store in a simple Feedback collection
        const FeedbackSchema = new mongoose.Schema({
            identifier: String, fullName: String,
            rating: Number, text: String,
            jobTitle: String, company: String,
            createdAt: { type: Date, default: Date.now }
        });
        const Feedback = mongoose.models.Feedback || mongoose.model('Feedback', FeedbackSchema);
        await Feedback.create({ identifier, fullName, rating, text, jobTitle, company });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Hexinone API is running',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV
    });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', authenticateToken, userRoutes);
app.use('/api/v1/jobs', jobRoutes);
app.use('/api/v1/assessments', authenticateToken, assessmentRoutes);
app.use('/api/v1/recruiter', authenticateToken, recruiterRoutes);
app.use('/api/v1/notifications', authenticateToken, notificationRoutes);

// Root endpoint — serve index.html
app.get('/', (req, res) => {
    res.redirect('/index.html');
});

app.get('/api/admin/interviews/load', async (req, res) => {
    try {
        const adminEmail = (req.query.adminEmail || '').toLowerCase().trim();
        if (!adminEmail) return res.status(400).json({ error: 'adminEmail required' });
        const interviews = await AdminInterview.find({ adminEmail }).sort({ createdAt: -1 }).lean();
        res.json({ interviews });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/admin/jobs/load', async (req, res) => {
    try {
        const adminEmail = (req.query.adminEmail || '').toLowerCase().trim();
        if (!adminEmail) return res.status(400).json({ error: 'adminEmail required' });
        const jobs = await AdminJob.find({ adminEmail }).sort({ createdAt: -1 }).lean();
        res.json({ jobs });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ Interview & Job sync routes (shared with admin panel)
app.post('/api/admin/interviews/sync', async (req, res) => {
    try {
        const { adminEmail, companyName, interviews } = req.body;
        if (!adminEmail) return res.status(400).json({ error: 'adminEmail required' });
        const key = adminEmail.toLowerCase().trim();
        // Only delete interviews without a result (preserve completed/selected/rejected history)
        await AdminInterview.deleteMany({ adminEmail: key, result: { $in: ['', null, undefined] }, status: { $nin: ['completed', 'cancelled'] } });
        if (interviews && interviews.length) {
            const docs = interviews.map(iv => ({ ...iv, adminEmail: key, companyName: companyName || iv.company }));
            // Upsert each interview by email+role to avoid duplicates
            for (const doc of docs) {
                await AdminInterview.findOneAndUpdate(
                    { adminEmail: key, email: (doc.email || '').toLowerCase(), role: doc.role },
                    { $set: doc },
                    { upsert: true }
                );
            }
        }
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/interviews/:email', async (req, res) => {
    try {
        const email = req.params.email.toLowerCase().trim();
        // Include cancelled/rejected so user panel can show the rejection banner
        const interviews = await AdminInterview.find({ email }).sort({ createdAt: -1 }).lean();
        res.json({ interviews });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/interview/action', async (req, res) => {
    try {
        const { candidateEmail, jobTitle, company, action, reason } = req.body;
        await AdminInterview.updateMany(
            { email: candidateEmail.toLowerCase(), role: jobTitle },
            { status: action === 'confirmed' ? 'confirmed' : 'reschedule-req' }
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ GET /api/notifications/interview-result/:email  â€” candidate fetches their interview results
app.get('/api/notifications/interview-result/:email', async (req, res) => {
    try {
        const email = req.params.email.toLowerCase().trim();
        const Notification = mongoose.models.Notification ||
            mongoose.model('Notification', new mongoose.Schema({
                email: String, type: String, title: String,
                message: String, role: String, company: String,
                decision: String, read: Boolean, createdAt: Date
            }));
        const notifications = await Notification.find({
            email, type: 'interview_result'
        }).sort({ createdAt: -1 }).lean();
        res.json({ notifications });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ POST /api/interview/result-notify  â€” store interview decision + send email & WhatsApp
app.post('/api/interview/result-notify', async (req, res) => {
    try {
        const { candidateEmail, role, company, decision, message, adminEmail } = req.body;
        if (!candidateEmail || !decision) return res.status(400).json({ error: 'candidateEmail and decision required' });

        const isSelected = decision === 'selected';
        const subject = isSelected
            ? `ðŸŽ‰ Congratulations! You're Selected â€” ${role} at ${company}`
            : `Interview Result â€” ${role} at ${company}`;

        const emailHtml = isSelected
            ? `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f0fdf4;border-radius:12px;border:2px solid #86efac;">
                <h2 style="color:#166534;margin:0 0 12px;">ðŸŽ‰ Congratulations! You're Selected!</h2>
                <p style="color:#374151;font-size:15px;line-height:1.7;">Dear Candidate,</p>
                <p style="color:#374151;font-size:15px;line-height:1.7;">We are thrilled to inform you that you have been <strong>selected</strong> for the <strong>${role}</strong> position at <strong>${company}</strong>.</p>
                <p style="color:#374151;font-size:15px;line-height:1.7;">Our HR team will contact you shortly with further details regarding your joining date and onboarding process. Welcome aboard!</p>
                <p style="color:#6b7280;font-size:13px;margin-top:20px;">Best regards,<br><strong>Hexinone Recruitment Team</strong></p>
              </div>`
            : `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#fef2f2;border-radius:12px;border:2px solid #fca5a5;">
                <h2 style="color:#991b1b;margin:0 0 12px;">Interview Result</h2>
                <p style="color:#374151;font-size:15px;line-height:1.7;">Dear Candidate,</p>
                <p style="color:#374151;font-size:15px;line-height:1.7;">Thank you for taking the time to interview for the <strong>${role}</strong> position at <strong>${company}</strong>.</p>
                <p style="color:#374151;font-size:15px;line-height:1.7;">After careful consideration, we regret to inform you that we will not be moving forward with your application at this time. We encourage you to keep improving your skills and wish you the very best in your career journey. <strong>Better luck next time!</strong></p>
                <p style="color:#6b7280;font-size:13px;margin-top:20px;">Best regards,<br><strong>Hexinone Recruitment Team</strong></p>
              </div>`;

        // 1. Send email
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            mailer.sendMail({
                from: `"Hexinone Recruitment" <${process.env.EMAIL_USER}>`,
                to: candidateEmail,
                subject,
                html: emailHtml
            }).catch(e => console.error('Email error:', e.message));
        } else {
            console.log(`[Email skipped â€” no EMAIL_USER/EMAIL_PASS] Result for ${candidateEmail}`);
        }

        // 2. Fetch candidate's mobile/whatsapp from DB and send WhatsApp message
        const candidate = await User.findOne({ email: candidateEmail.toLowerCase() }).select('mobile whatsapp fullName').lean();
        const whatsappNum = candidate?.whatsapp || candidate?.mobile;
        const smsText = isSelected
            ? `Hi ${candidate?.fullName || 'Candidate'}, Congratulations! You have been SELECTED for the ${role} position at ${company}. Our HR team will contact you shortly. - Hexinone`
            : `Hi ${candidate?.fullName || 'Candidate'}, Thank you for interviewing for ${role} at ${company}. Unfortunately, we will not be moving forward at this time. Better luck next time! - Hexinone`;

        if (whatsappNum && process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
            // Twilio WhatsApp
            const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
            twilio.messages.create({
                from: `whatsapp:${process.env.TWILIO_WHATSAPP_FROM || '+14155238886'}`,
                to:   `whatsapp:+91${whatsappNum.replace(/\D/g,'')}`,
                body: smsText
            }).catch(e => console.error('WhatsApp error:', e.message));
        } else {
            console.log(`[WhatsApp skipped â€” Twilio not configured] Would send to: ${whatsappNum}`);
            console.log(`Message: ${smsText}`);
        }

        // 3. Store notification in DB
        const Notification = mongoose.models.Notification ||
            mongoose.model('Notification', new mongoose.Schema({
                email: { type: String, lowercase: true }, type: String,
                title: String, message: String, role: String,
                company: String, decision: String,
                read: { type: Boolean, default: false },
                createdAt: { type: Date, default: Date.now }
            }));
        await Notification.findOneAndUpdate(
            { email: candidateEmail.toLowerCase(), type: 'interview_result', role, company },
            { $set: { title: isSelected ? '🎉 Interview Result: Selected!' : '📋 Interview Result', message, decision, read: false, createdAt: new Date() } },
            { upsert: true }
        );

        // 4. Update AdminInterview in DB
        await AdminInterview.updateMany(
            { email: candidateEmail.toLowerCase(), role },
            { $set: { result: decision, status: 'completed' } }
        );

        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ POST /api/interview/result  â€” admin records interview outcome
app.post('/api/interview/result', async (req, res) => {
    try {
        const { adminEmail, interviewId, result, feedback } = req.body;
        if (!adminEmail || !interviewId) return res.status(400).json({ error: 'adminEmail and interviewId required' });
        const updated = await AdminInterview.findOneAndUpdate(
            { _id: interviewId, adminEmail: adminEmail.toLowerCase() },
            { $set: { result, feedback: feedback || '', resultAt: new Date(), status: result === 'selected' ? 'completed' : result === 'rejected' ? 'cancelled' : 'completed' } },
            { new: true }
        );
        if (!updated) return res.status(404).json({ error: 'Interview not found' });
        res.json({ success: true, interview: updated });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/jobs/sync', async (req, res) => {
    try {
        const { adminEmail, companyName, jobs } = req.body;
        if (!adminEmail) return res.status(400).json({ error: 'adminEmail required' });
        const key = adminEmail.toLowerCase().trim();
        await AdminJob.deleteMany({ adminEmail: key });
        if (jobs && jobs.length) {
            const docs = jobs.map(j => ({ ...j, adminEmail: key, companyName: companyName || j.company }));
            await AdminJob.insertMany(docs);
        }
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/jobs', async (req, res) => {
    try {
        const company = req.query.company;
        const filter = { status: 'active' };
        if (company) filter.companyName = new RegExp('^' + company.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i');
        const jobs = await AdminJob.find(filter).sort({ createdAt: -1 }).lean();
        res.json({ jobs });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ Assessment Results â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.post('/api/assessment/save-result', async (req, res) => {
    try {
        const { email, jobTitle, company, pct, correct, wrong, skipped, pass, sector } = req.body;
        if (!email) return res.status(400).json({ error: 'email required' });
        await AssessmentResult.create({ email: email.toLowerCase(), jobTitle, company, pct, correct, wrong, skipped, pass, sector });
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/assessment/history/:email', async (req, res) => {
    try {
        const results = await AssessmentResult.find({ email: req.params.email.toLowerCase() }).sort({ date: -1 }).lean();
        res.json({ results });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// â”€â”€ Interview Confirmations â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.post('/api/interview/confirm', async (req, res) => {
    try {
        const { email, jobTitle, company, status, rescheduleReason } = req.body;
        if (!email) return res.status(400).json({ error: 'email required' });
        await InterviewConfirmation.findOneAndUpdate(
            { email: email.toLowerCase(), jobTitle, company },
            { $set: { status, rescheduleReason: rescheduleReason || '', updatedAt: new Date() } },
            { upsert: true, new: true }
        );
        // Also update AdminInterview status
        await AdminInterview.updateMany(
            { email: email.toLowerCase(), role: jobTitle },
            { $set: { status: status === 'confirmed' ? 'confirmed' : 'reschedule-req' } }
        );
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/interview/confirmations/:email', async (req, res) => {
    try {
        const confs = await InterviewConfirmation.find({ email: req.params.email.toLowerCase() }).lean();
        res.json({ confirmations: confs });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// â”€â”€ User Plan â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.post('/api/plan/save', async (req, res) => {
    try {
        const { email, type, name, amount, txn, expiresAt, testsRemaining } = req.body;
        if (!email) return res.status(400).json({ error: 'email required' });
        await UserPlan.findOneAndUpdate(
            { email: email.toLowerCase() },
            { $set: { type, name, amount, txn, expiresAt: new Date(expiresAt), activatedAt: new Date(), testsRemaining } },
            { upsert: true, new: true }
        );
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/plan/:email', async (req, res) => {
    try {
        const plan = await UserPlan.findOne({ email: req.params.email.toLowerCase() }).lean();
        res.json({ plan: plan || null });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// â”€â”€ Admin Jobs â€” load all active for candidates â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.get('/api/admin/jobs/all', async (req, res) => {
    try {
        const jobs = await AdminJob.find({ status: 'active' }).sort({ createdAt: -1 }).lean();
        res.json({ jobs });
    } catch (err) { res.status(500).json({ error: err.message }); }
});


// â”€â”€ JobStatus Schema (for platform job active/inactive overrides)
const jobStatusSchema = new mongoose.Schema({
    companyName: { type: String, lowercase: true },
    title:       { type: String },
    status:      { type: String, default: 'active' },
    updatedAt:   { type: Date, default: Date.now }
});
jobStatusSchema.index({ companyName: 1, title: 1 }, { unique: true });
const JobStatus = mongoose.models.JobStatus || mongoose.model('JobStatus', jobStatusSchema);

// â”€â”€ POST /api/jobs/statuses  â€” bulk save job statuses from admin panel
app.post('/api/jobs/statuses', async (req, res) => {
    try {
        const { companyName, jobs } = req.body;
        if (!companyName || !Array.isArray(jobs)) return res.status(400).json({ error: 'companyName and jobs array required' });
        const key = companyName.toLowerCase();
        for (const j of jobs) {
            if (!j.title) continue;
            await JobStatus.findOneAndUpdate(
                { companyName: key, title: j.title },
                { $set: { status: j.status || 'active', updatedAt: new Date() } },
                { upsert: true, new: true }
            );
        }
        res.json({ success: true });
    } catch (err) {
        console.error('jobs/statuses error:', err.message);
        res.status(500).json({ error: err.message });
    }
});

// â”€â”€ GET /api/jobs/statuses  â€” get all job statuses for a company (admin panel load)
app.get('/api/jobs/statuses', async (req, res) => {
    try {
        const company = (req.query.company || '').toLowerCase();
        const records = await JobStatus.find({ companyName: company }).lean();
        const statusMap = {};
        records.forEach(r => { statusMap[r.title.toLowerCase()] = r.status; });
        res.json({ statusMap });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// â”€â”€ GET /api/jobs/inactive/:company  â€” get inactive job titles (used by user panel)
app.get('/api/jobs/inactive/:company', async (req, res) => {
    try {
        const company = decodeURIComponent(req.params.company).toLowerCase();
        const records = await JobStatus.find({ companyName: company, status: 'inactive' }).lean();
        res.json({ inactiveTitles: records.map(r => r.title.toLowerCase()) });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Serve HTML files for any unmatched routes (before 404)
const fs = require('fs');
app.use((req, res, next) => {
    // Only handle requests that look like HTML page requests (no extension or .html)
    const reqPath = req.path;
    if (reqPath.includes('.') && !reqPath.endsWith('.html')) {
        return next(); // skip for assets like .js, .css, .png
    }
    // Try to serve the HTML file directly
    const htmlFile = path.join(__dirname, reqPath.endsWith('.html') ? reqPath : reqPath + '.html');
    if (fs.existsSync(htmlFile)) {
        return res.sendFile(htmlFile);
    }
    // Fallback: serve index.html
    const indexFile = path.join(__dirname, 'index.html');
    if (fs.existsSync(indexFile)) {
        return res.sendFile(indexFile);
    }
    next();
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        message: 'Route not found'
    });
});

// Error handling middleware
app.use(errorHandler);

// Socket.IO connection handling
io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('join', (userId) => {
        socket.join(userId);
        console.log(`User ${userId} joined their room`);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    process.exit(1);
});

module.exports = { app, server, io };







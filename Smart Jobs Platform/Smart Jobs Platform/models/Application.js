const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true
    },
    status: {
        type: String,
        enum: ['applied', 'under_review', 'shortlisted', 'rejected', 'interview_scheduled', 'selected', 'withdrawn'],
        default: 'applied'
    },
    assessmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Assessment'
    },
    assessmentAttemptId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'AssessmentAttempt'
    },
    assessmentScore: {
        type: Number,
        min: 0,
        max: 100
    },
    assessmentStatus: {
        type: String,
        enum: ['pending', 'in_progress', 'completed', 'expired'],
        default: 'pending'
    },
    coverLetter: {
        type: String,
        maxlength: 2000
    },
    expectedSalary: {
        type: Number
    },
    availableFrom: {
        type: Date
    },
    interviewSchedule: {
        date: Date,
        time: String,
        mode: {
            type: String,
            enum: ['online', 'offline']
        },
        location: String,
        meetingLink: String
    },
    recruiterNotes: {
        type: String,
        maxlength: 1000
    },
    statusHistory: [{
        status: String,
        changedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        changedAt: {
            type: Date,
            default: Date.now
        },
        notes: String
    }],
    withdrawnAt: Date,
    withdrawalReason: String
}, {
    timestamps: true
});

// Indexes for performance
applicationSchema.index({ userId: 1, jobId: 1 }, { unique: true });
applicationSchema.index({ status: 1 });
applicationSchema.index({ assessmentScore: -1 });

// Method to update status
applicationSchema.methods.updateStatus = function(newStatus, changedBy, notes) {
    this.status = newStatus;
    this.statusHistory.push({
        status: newStatus,
        changedBy,
        notes
    });
    return this.save();
};

module.exports = mongoose.model('Application', applicationSchema);

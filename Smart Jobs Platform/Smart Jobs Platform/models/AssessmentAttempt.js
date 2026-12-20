const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
    questionId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    selectedAnswer: {
        type: Number,
        min: 0,
        max: 3
    },
    isCorrect: Boolean,
    marksObtained: Number,
    timeTaken: Number // in seconds
});

const assessmentAttemptSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assessmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Assessment',
        required: true
    },
    applicationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application',
        required: true
    },
    startedAt: {
        type: Date,
        default: Date.now
    },
    submittedAt: Date,
    status: {
        type: String,
        enum: ['in_progress', 'completed', 'expired', 'abandoned'],
        default: 'in_progress'
    },
    answers: [answerSchema],
    totalScore: {
        type: Number,
        default: 0
    },
    percentage: {
        type: Number,
        default: 0
    },
    isPassed: {
        type: Boolean,
        default: false
    },
    timeTaken: {
        type: Number // total time in seconds
    },
    feedback: {
        rating: {
            type: Number,
            min: 1,
            max: 5
        },
        comments: String,
        submittedAt: Date
    },
    markedForReview: [{
        type: mongoose.Schema.Types.ObjectId
    }],
    tabSwitchCount: {
        type: Number,
        default: 0
    },
    suspiciousActivity: [{
        type: {
            type: String,
            enum: ['tab_switch', 'copy_paste', 'right_click', 'fullscreen_exit']
        },
        timestamp: Date
    }],
    ipAddress: String,
    userAgent: String
}, {
    timestamps: true
});

// Index for queries
assessmentAttemptSchema.index({ userId: 1, assessmentId: 1 });
assessmentAttemptSchema.index({ status: 1 });

// Method to calculate score
assessmentAttemptSchema.methods.calculateScore = async function() {
    const assessment = await mongoose.model('Assessment').findById(this.assessmentId);
    
    let totalScore = 0;
    let correctAnswers = 0;
    
    this.answers.forEach(answer => {
        const question = assessment.questions.id(answer.questionId);
        if (question && answer.selectedAnswer === question.correctAnswer) {
            answer.isCorrect = true;
            answer.marksObtained = question.marks;
            totalScore += question.marks;
            correctAnswers++;
        } else {
            answer.isCorrect = false;
            answer.marksObtained = 0;
        }
    });
    
    this.totalScore = totalScore;
    this.percentage = (totalScore / assessment.totalMarks) * 100;
    this.isPassed = totalScore >= assessment.passingMarks;
    
    return this.save();
};

// Method to submit attempt
assessmentAttemptSchema.methods.submit = async function() {
    this.submittedAt = new Date();
    this.status = 'completed';
    this.timeTaken = Math.floor((this.submittedAt - this.startedAt) / 1000);
    
    await this.calculateScore();
    
    // Update application
    await mongoose.model('Application').findByIdAndUpdate(this.applicationId, {
        assessmentAttemptId: this._id,
        assessmentScore: this.percentage,
        assessmentStatus: 'completed'
    });
    
    return this;
};

module.exports = mongoose.model('AssessmentAttempt', assessmentAttemptSchema);

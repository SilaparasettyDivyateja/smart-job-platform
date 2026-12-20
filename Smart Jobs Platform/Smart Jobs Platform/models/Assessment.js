const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },
    options: [{
        type: String,
        required: true
    }],
    correctAnswer: {
        type: Number,
        required: true,
        min: 0,
        max: 3
    },
    marks: {
        type: Number,
        default: 1
    },
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium'
    },
    category: String
});

const assessmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Assessment title is required'],
        trim: true
    },
    description: {
        type: String,
        maxlength: 1000
    },
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true
    },
    duration: {
        type: Number,
        required: [true, 'Duration is required'],
        min: 1
    },
    totalMarks: {
        type: Number,
        required: true
    },
    passingMarks: {
        type: Number,
        required: true
    },
    questions: [questionSchema],
    instructions: [{
        type: String
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    attemptsAllowed: {
        type: Number,
        default: 1
    },
    randomizeQuestions: {
        type: Boolean,
        default: true
    },
    showResults: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Method to get questions without correct answers
assessmentSchema.methods.getQuestionsForUser = function() {
    return this.questions.map(q => ({
        _id: q._id,
        question: q.question,
        options: q.options,
        marks: q.marks
    }));
};

module.exports = mongoose.model('Assessment', assessmentSchema);

const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Job title is required'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    company: {
        type: String,
        required: [true, 'Company name is required'],
        trim: true
    },
    department: {
        type: String,
        required: [true, 'Department is required'],
        enum: ['IT', 'Non-IT']
    },
    description: {
        type: String,
        required: [true, 'Job description is required'],
        maxlength: [5000, 'Description cannot exceed 5000 characters']
    },
    requirements: {
        type: String,
        maxlength: [3000, 'Requirements cannot exceed 3000 characters']
    },
    skills: [{
        type: String,
        trim: true
    }],
    experience: {
        min: {
            type: Number,
            required: true,
            min: 0
        },
        max: {
            type: Number,
            required: true
        }
    },
    salary: {
        min: {
            type: Number,
            required: true
        },
        max: {
            type: Number,
            required: true
        },
        currency: {
            type: String,
            default: 'INR'
        }
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
        trim: true
    },
    jobType: {
        type: String,
        required: true,
        enum: ['Full-time', 'Part-time', 'Contract', 'Internship']
    },
    deadline: {
        type: Date,
        required: [true, 'Application deadline is required']
    },
    status: {
        type: String,
        enum: ['active', 'closed', 'draft'],
        default: 'active'
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    applicationsCount: {
        type: Number,
        default: 0
    },
    viewsCount: {
        type: Number,
        default: 0
    },
    assessmentRequired: {
        type: Boolean,
        default: true
    },
    assessmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Assessment'
    }
}, {
    timestamps: true
});

// Index for search optimization
jobSchema.index({ title: 'text', company: 'text', skills: 'text' });
jobSchema.index({ department: 1, status: 1 });
jobSchema.index({ deadline: 1 });

// Virtual for checking if job is expired
jobSchema.virtual('isExpired').get(function() {
    return this.deadline < new Date();
});

// Method to increment views
jobSchema.methods.incrementViews = function() {
    this.viewsCount += 1;
    return this.save();
};

// Method to increment applications
jobSchema.methods.incrementApplications = function() {
    this.applicationsCount += 1;
    return this.save();
};

module.exports = mongoose.model('Job', jobSchema);

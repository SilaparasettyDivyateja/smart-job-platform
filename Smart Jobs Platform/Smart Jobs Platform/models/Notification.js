const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['job_update', 'assessment_scheduled', 'assessment_result', 'application_status', 'interview_scheduled', 'system'],
        required: true
    },
    title: {
        type: String,
        required: true,
        maxlength: 200
    },
    message: {
        type: String,
        required: true,
        maxlength: 1000
    },
    icon: {
        type: String,
        default: 'bell'
    },
    link: {
        type: String
    },
    isRead: {
        type: Boolean,
        default: false
    },
    readAt: Date,
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },
    metadata: {
    type: Object,
    default: {}
}
}, {
    timestamps: true
});

// Indexes
notificationSchema.index({ userId: 1, isRead: 1 });
notificationSchema.index({ createdAt: -1 });

// Method to mark as read
notificationSchema.methods.markAsRead = function() {
    this.isRead = true;
    this.readAt = new Date();
    return this.save();
};

// Static method to create notification
notificationSchema.statics.createNotification = async function(data) {
    const notification = await this.create(data);
    
    // Emit socket event for real-time notification
    const io = require('../server').io;
    if (io) {
        io.to(data.userId.toString()).emit('notification', notification);
    }
    
    return notification;
};

module.exports = mongoose.model('Notification', notificationSchema);

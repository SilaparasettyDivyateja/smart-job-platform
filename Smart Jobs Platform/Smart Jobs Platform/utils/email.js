const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async ({ to, subject, html }) => {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_FROM || 'noreply@hexinone.com',
            to,
            subject,
            html
        });
    } catch (error) {
        console.error('Email send error:', error.message);
    }
};

const emailTemplates = {
    interviewScheduled: (name, jobTitle, date, time, mode, meetingLink) => `
        <h2>Interview Scheduled</h2>
        <p>Hi ${name},</p>
        <p>Your interview for <strong>${jobTitle}</strong> has been scheduled.</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Mode:</strong> ${mode}</p>
        ${meetingLink ? `<p><strong>Meeting Link:</strong> <a href="${meetingLink}">${meetingLink}</a></p>` : ''}
        <p>Best regards,<br>The Hexinone Team</p>
    `
};

module.exports = { sendEmail, emailTemplates };

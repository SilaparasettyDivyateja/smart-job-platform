const sendSMS = async (mobile, message) => {
    try {
        if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
            console.log(`[SMS] To: ${mobile} | Message: ${message}`);
            return;
        }
        const twilio = require('twilio');
        const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
        await client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: mobile
        });
    } catch (error) {
        console.error('SMS send error:', error.message);
    }
};

const smsTemplates = {
    interviewScheduled: (date, time) =>
        `Your Hexinone interview is scheduled on ${date} at ${time}. Good luck!`
};

module.exports = { sendSMS, smsTemplates };

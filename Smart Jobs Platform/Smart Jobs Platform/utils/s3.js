const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const s3 = new AWS.S3({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: process.env.AWS_REGION || 'us-east-1'
});

const uploadToS3 = async (file, folder) => {
    if (!process.env.AWS_S3_BUCKET) {
        // Return a mock object if S3 is not configured
        return { key: `${folder}/${uuidv4()}`, url: null };
    }

    const ext = path.extname(file.originalname);
    const key = `${folder}/${uuidv4()}${ext}`;

    await s3.upload({
        Bucket: process.env.AWS_S3_BUCKET,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype
    }).promise();

    return { key, url: `https://${process.env.AWS_S3_BUCKET}.s3.amazonaws.com/${key}` };
};

const getSignedUrl = async (key) => {
    if (!process.env.AWS_S3_BUCKET) return null;

    return s3.getSignedUrlPromise('getObject', {
        Bucket: process.env.AWS_S3_BUCKET,
        Key: key,
        Expires: 3600
    });
};

module.exports = { uploadToS3, getSignedUrl };

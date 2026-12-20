# Hexinone Backend API

Complete backend architecture for the Hexinone job and exam platform.

## 🚀 Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with refresh tokens
- **File Storage**: AWS S3
- **Email**: Nodemailer
- **SMS**: Twilio
- **Real-time**: Socket.IO
- **Security**: Helmet, bcrypt, rate limiting

## 📁 Project Structure

```
backend/
├── controllers/          # Request handlers
│   ├── authController.js
│   ├── userController.js
│   ├── jobController.js
│   ├── assessmentController.js
│   ├── recruiterController.js
│   └── notificationController.js
├── models/              # Database models
│   ├── User.js
│   ├── Job.js
│   ├── Application.js
│   ├── Assessment.js
│   ├── AssessmentAttempt.js
│   └── Notification.js
├── routes/              # API routes
│   ├── auth.js
│   ├── user.js
│   ├── jobs.js
│   ├── assessments.js
│   ├── recruiter.js
│   └── notifications.js
├── middleware/          # Custom middleware
│   ├── auth.js
│   ├── validation.js
│   ├── upload.js
│   └── errorHandler.js
├── utils/               # Utility functions
│   ├── email.js
│   ├── sms.js
│   └── s3.js
├── server.js            # Entry point
├── package.json
└── .env.example
```

## 🔧 Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Configure the following variables:

```env
# Server
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/hexinone

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRE=30d

# Email (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@hexinone.com

# Twilio SMS
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# AWS S3
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=hexinone-uploads

# Encryption
AADHAAR_ENCRYPTION_KEY=your_32_character_key_here

# Frontend
FRONTEND_URL=http://localhost:3000
```

### 3. Start MongoDB

```bash
# Using MongoDB locally
mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

### 4. Run Server

```bash
# Development
npm run dev

# Production
npm start
```

Server will run on `http://localhost:5000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: multipart/form-data

Body:
- fullName: string
- email: string
- mobile: string (10 digits)
- aadhaarNumber: string (12 digits)
- password: string (min 8 chars)
- confirmPassword: string
- resume: file (PDF/DOC)
- photo: file (JPG/PNG)
- livePhoto: file (JPG/PNG)
- voiceRecording: file (MP3/WAV)
```

#### Verify OTP
```http
POST /auth/verify-otp

Body:
{
  "userId": "user_id",
  "emailOTP": "123456",
  "mobileOTP": "123456"
}
```

#### Login
```http
POST /auth/login

Body:
{
  "identifier": "email or mobile",
  "password": "password"
}
```

#### Refresh Token
```http
POST /auth/refresh-token

Body:
{
  "refreshToken": "refresh_token"
}
```

### Job Endpoints

#### Get All Jobs
```http
GET /jobs?department=IT&page=1&limit=12
```

#### Get Companies
```http
GET /jobs/companies?department=IT
```

#### Get Jobs by Company
```http
GET /jobs/company/Infosys
```

#### Apply for Job
```http
POST /jobs/:jobId/apply
Authorization: Bearer {token}

Body:
{
  "coverLetter": "string",
  "expectedSalary": 800000,
  "availableFrom": "2024-04-01"
}
```

### Assessment Endpoints

#### Get Assessment
```http
GET /assessments/application/:applicationId
Authorization: Bearer {token}
```

#### Start Assessment
```http
POST /assessments/application/:applicationId/start
Authorization: Bearer {token}
```

#### Save Answer
```http
POST /assessments/attempt/:attemptId/answer
Authorization: Bearer {token}

Body:
{
  "questionId": "question_id",
  "selectedAnswer": 2
}
```

#### Submit Assessment
```http
POST /assessments/attempt/:attemptId/submit
Authorization: Bearer {token}

Body:
{
  "feedback": {
    "rating": 5,
    "comments": "Great experience"
  }
}
```

#### Get Assessment History
```http
GET /assessments/history
Authorization: Bearer {token}
```

### Recruiter Endpoints

#### Create Job
```http
POST /recruiter/jobs
Authorization: Bearer {token}

Body:
{
  "title": "Software Developer",
  "company": "Infosys",
  "department": "IT",
  "description": "Job description",
  "skills": ["JavaScript", "React"],
  "experience": { "min": 2, "max": 5 },
  "salary": { "min": 600000, "max": 1000000 },
  "location": "Bangalore",
  "jobType": "Full-time",
  "deadline": "2024-12-31"
}
```

#### Get Job Applications
```http
GET /recruiter/jobs/:jobId/applications?status=shortlisted&minScore=70
Authorization: Bearer {token}
```

#### Update Application Status
```http
PUT /recruiter/applications/:applicationId/status
Authorization: Bearer {token}

Body:
{
  "status": "shortlisted",
  "notes": "Good candidate"
}
```

#### Schedule Interview
```http
POST /recruiter/applications/:applicationId/interview
Authorization: Bearer {token}

Body:
{
  "date": "2024-04-15",
  "time": "10:00 AM",
  "mode": "online",
  "meetingLink": "https://meet.google.com/xxx"
}
```

### User Endpoints

#### Get Profile
```http
GET /users/profile
Authorization: Bearer {token}
```

#### Update Profile
```http
PUT /users/profile
Authorization: Bearer {token}

Body:
{
  "fullName": "New Name",
  "email": "newemail@example.com"
}
```

#### Get Dashboard
```http
GET /users/dashboard
Authorization: Bearer {token}
```

### Notification Endpoints

#### Get Notifications
```http
GET /notifications?page=1&limit=20
Authorization: Bearer {token}
```

#### Mark as Read
```http
PUT /notifications/:id/read
Authorization: Bearer {token}
```

## 🔒 Security Features

1. **Password Hashing**: bcrypt with salt rounds
2. **JWT Authentication**: Access & refresh tokens
3. **Aadhaar Encryption**: AES-256-CBC encryption
4. **Rate Limiting**: Prevents brute force attacks
5. **Input Validation**: express-validator
6. **Helmet**: Security headers
7. **CORS**: Configured origins
8. **File Upload**: Size and type restrictions

## 🗄️ Database Models

### User
- Authentication credentials
- Personal information
- Encrypted Aadhaar
- File uploads (resume, photos, voice)
- Verification status

### Job
- Job details
- Company information
- Requirements and skills
- Application deadline
- Assessment linkage

### Application
- User-Job relationship
- Application status
- Assessment results
- Interview schedule

### Assessment
- Questions and answers
- Duration and marks
- Instructions
- Randomization settings

### AssessmentAttempt
- User answers
- Score calculation
- Time tracking
- Suspicious activity monitoring

### Notification
- Real-time notifications
- Read status
- Priority levels

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage
```

## 📦 Deployment

### Using PM2

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start server.js --name hexinone-api

# Monitor
pm2 monit

# Logs
pm2 logs hexinone-api
```

### Using Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

```bash
# Build
docker build -t hexinone-api .

# Run
docker run -p 5000:5000 --env-file .env hexinone-api
```

## 🔄 Real-time Features

Socket.IO is integrated for:
- Real-time notifications
- Assessment updates
- Application status changes

### Client Connection

```javascript
const socket = io('http://localhost:5000');

socket.emit('join', userId);

socket.on('notification', (notification) => {
  console.log('New notification:', notification);
});
```

## 📧 Email Templates

Pre-built templates for:
- Welcome email
- OTP verification
- Application received
- Assessment scheduled
- Assessment results
- Interview scheduled

## 📱 SMS Integration

Twilio integration for:
- OTP verification
- Application updates
- Interview reminders

## ☁️ AWS S3 Integration

Secure file storage for:
- Resumes (PDF/DOC)
- Photos (JPG/PNG)
- Live photos
- Voice recordings

Files are stored with:
- Private ACL
- Signed URLs for access
- Organized folder structure

## 🛠️ Development

```bash
# Install nodemon for auto-restart
npm install -g nodemon

# Run in development mode
npm run dev
```

## 📝 License

MIT License - Hexinone © 2024

## 🤝 Support

For issues or questions:
- Email: support@hexinone.com
- Documentation: /api/docs

# Hexinone API Testing Guide

## 🧪 Testing with Postman/Thunder Client

### Setup

1. Import the collection below
2. Set environment variables:
   - `BASE_URL`: http://localhost:5000/api/v1
   - `ACCESS_TOKEN`: (will be set after login)

## 📝 Test Scenarios

### 1. User Registration Flow

#### Step 1: Register User
```http
POST {{BASE_URL}}/auth/register
Content-Type: multipart/form-data

Body (form-data):
fullName: John Doe
email: john.doe@example.com
mobile: 9876543210
aadhaarNumber: 123456789012
password: Test@123
confirmPassword: Test@123
resume: [file]
photo: [file]
```

Expected Response:
```json
{
  "status": "success",
  "message": "Registration successful. Please verify your email and mobile with the OTPs sent.",
  "data": {
    "userId": "user_id",
    "email": "john.doe@example.com",
    "mobile": "9876543210"
  }
}
```

#### Step 2: Verify OTP
```http
POST {{BASE_URL}}/auth/verify-otp
Content-Type: application/json

{
  "userId": "user_id_from_step1",
  "emailOTP": "123456",
  "mobileOTP": "123456"
}
```

Expected Response:
```json
{
  "status": "success",
  "message": "Verification successful",
  "data": {
    "user": {...},
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

### 2. Login Flow

```http
POST {{BASE_URL}}/auth/login
Content-Type: application/json

{
  "identifier": "john.doe@example.com",
  "password": "Test@123"
}
```

### 3. Get Jobs

```http
GET {{BASE_URL}}/jobs?department=IT&page=1&limit=12
```

### 4. Apply for Job

```http
POST {{BASE_URL}}/jobs/{{jobId}}/apply
Authorization: Bearer {{ACCESS_TOKEN}}
Content-Type: application/json

{
  "coverLetter": "I am interested in this position...",
  "expectedSalary": 800000,
  "availableFrom": "2024-04-01"
}
```

### 5. Start Assessment

```http
POST {{BASE_URL}}/assessments/application/{{applicationId}}/start
Authorization: Bearer {{ACCESS_TOKEN}}
```

### 6. Submit Answer

```http
POST {{BASE_URL}}/assessments/attempt/{{attemptId}}/answer
Authorization: Bearer {{ACCESS_TOKEN}}
Content-Type: application/json

{
  "questionId": "question_id",
  "selectedAnswer": 2
}
```

### 7. Submit Assessment

```http
POST {{BASE_URL}}/assessments/attempt/{{attemptId}}/submit
Authorization: Bearer {{ACCESS_TOKEN}}
Content-Type: application/json

{
  "feedback": {
    "rating": 5,
    "comments": "Great assessment"
  }
}
```

## 🔐 Recruiter Testing

### 1. Login as Recruiter

```http
POST {{BASE_URL}}/auth/login
Content-Type: application/json

{
  "identifier": "recruiter@infosys.com",
  "password": "Recruiter@123"
}
```

### 2. Create Job

```http
POST {{BASE_URL}}/recruiter/jobs
Authorization: Bearer {{ACCESS_TOKEN}}
Content-Type: application/json

{
  "title": "Full Stack Developer",
  "company": "Infosys",
  "department": "IT",
  "description": "We are looking for a full stack developer...",
  "requirements": "5+ years experience in React and Node.js",
  "skills": ["React", "Node.js", "MongoDB", "AWS"],
  "experience": {
    "min": 3,
    "max": 7
  },
  "salary": {
    "min": 800000,
    "max": 1500000,
    "currency": "INR"
  },
  "location": "Bangalore",
  "jobType": "Full-time",
  "deadline": "2024-12-31"
}
```

### 3. Get Applications

```http
GET {{BASE_URL}}/recruiter/jobs/{{jobId}}/applications?status=shortlisted&minScore=70
Authorization: Bearer {{ACCESS_TOKEN}}
```

### 4. Update Application Status

```http
PUT {{BASE_URL}}/recruiter/applications/{{applicationId}}/status
Authorization: Bearer {{ACCESS_TOKEN}}
Content-Type: application/json

{
  "status": "shortlisted",
  "notes": "Strong candidate, proceed to interview"
}
```

### 5. Schedule Interview

```http
POST {{BASE_URL}}/recruiter/applications/{{applicationId}}/interview
Authorization: Bearer {{ACCESS_TOKEN}}
Content-Type: application/json

{
  "date": "2024-04-15",
  "time": "10:00 AM",
  "mode": "online",
  "meetingLink": "https://meet.google.com/abc-defg-hij"
}
```

## 🧪 cURL Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -F "fullName=John Doe" \
  -F "email=john@example.com" \
  -F "mobile=9876543210" \
  -F "aadhaarNumber=123456789012" \
  -F "password=Test@123" \
  -F "confirmPassword=Test@123" \
  -F "resume=@/path/to/resume.pdf" \
  -F "photo=@/path/to/photo.jpg"
```

### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "john@example.com",
    "password": "Test@123"
  }'
```

### Get Jobs
```bash
curl -X GET "http://localhost:5000/api/v1/jobs?department=IT&page=1&limit=12"
```

### Apply for Job (with auth)
```bash
curl -X POST http://localhost:5000/api/v1/jobs/JOB_ID/apply \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "coverLetter": "I am interested...",
    "expectedSalary": 800000
  }'
```

## 🔍 Testing Checklist

### Authentication
- [ ] User registration with all fields
- [ ] OTP verification (email + mobile)
- [ ] Login with email
- [ ] Login with mobile
- [ ] Refresh token
- [ ] Logout
- [ ] Forgot password
- [ ] Reset password

### Jobs
- [ ] Get all jobs
- [ ] Filter by department
- [ ] Filter by company
- [ ] Search jobs
- [ ] Get job by ID
- [ ] Get companies list
- [ ] Apply for job
- [ ] Get my applications
- [ ] Withdraw application

### Assessments
- [ ] Get assessment details
- [ ] Start assessment
- [ ] Save answers
- [ ] Submit assessment
- [ ] Get assessment result
- [ ] Get assessment history
- [ ] Track suspicious activity

### Recruiter
- [ ] Create job posting
- [ ] Update job
- [ ] Get my jobs
- [ ] Get job applications
- [ ] Filter applications
- [ ] View application details
- [ ] Update application status
- [ ] Schedule interview
- [ ] Create assessment

### User Profile
- [ ] Get profile
- [ ] Update profile
- [ ] Change password
- [ ] Upload resume
- [ ] Upload photo
- [ ] Get dashboard data

### Notifications
- [ ] Get notifications
- [ ] Mark as read
- [ ] Mark all as read
- [ ] Delete notification

## 🐛 Common Issues

### 1. Token Expired
**Error**: `Token expired`
**Solution**: Use refresh token endpoint to get new access token

### 2. Validation Error
**Error**: `Validation failed`
**Solution**: Check request body matches validation rules

### 3. Unauthorized
**Error**: `Access token required`
**Solution**: Include Authorization header with Bearer token

### 4. File Upload Error
**Error**: `Invalid file type`
**Solution**: Ensure file type matches allowed types (PDF for resume, JPG/PNG for photos)

## 📊 Load Testing

### Using Apache Bench
```bash
# Test login endpoint
ab -n 1000 -c 10 -p login.json -T application/json http://localhost:5000/api/v1/auth/login

# Test get jobs endpoint
ab -n 1000 -c 10 http://localhost:5000/api/v1/jobs
```

### Using Artillery
```yaml
# artillery-config.yml
config:
  target: 'http://localhost:5000'
  phases:
    - duration: 60
      arrivalRate: 10
scenarios:
  - name: "Get Jobs"
    flow:
      - get:
          url: "/api/v1/jobs"
```

```bash
artillery run artillery-config.yml
```

## 🎯 Performance Benchmarks

Expected response times:
- Authentication: < 500ms
- Get Jobs: < 200ms
- Apply for Job: < 300ms
- Start Assessment: < 400ms
- Submit Assessment: < 500ms

## 📝 Notes

- All timestamps are in ISO 8601 format
- Pagination starts from page 1
- Default limit is 10 items per page
- File uploads have size limits (5MB for resumes, 2MB for images)
- OTP expires in 10 minutes
- Access token expires in 7 days
- Refresh token expires in 30 days

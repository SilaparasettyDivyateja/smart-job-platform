# Hexinone Backend - Complete Setup Guide

## 🎯 Prerequisites

Before you begin, ensure you have:

- **Node.js** 18+ installed ([Download](https://nodejs.org/))
- **MongoDB** installed ([Download](https://www.mongodb.com/try/download/community))
- **Git** installed
- **Code Editor** (VS Code recommended)
- **Postman** or Thunder Client for API testing (optional)

## 📥 Step 1: Clone or Setup Project

```bash
# If you have the files, navigate to the directory
cd hexinone-backend

# Or if cloning from repository
git clone <repository-url>
cd hexinone-backend
```

## 📦 Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- nodemailer
- twilio
- aws-sdk
- socket.io
- And more...

## ⚙️ Step 3: Environment Configuration

### Create .env file

```bash
cp .env.example .env
```

### Edit .env with your settings

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/hexinone

# JWT Secrets (Generate strong secrets)
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_refresh_token_secret_min_32_characters
JWT_REFRESH_EXPIRE=30d

# Email Configuration (Gmail Example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=noreply@hexinone.com

# SMS Configuration (Twilio)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# AWS S3 Configuration
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=hexinone-uploads

# Encryption Keys (Generate 32 character keys)
AADHAAR_ENCRYPTION_KEY=your_32_character_encryption_key

# Frontend URL
FRONTEND_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:3000

# OTP Configuration
OTP_EXPIRY_MINUTES=10

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 🔑 How to Get Credentials

#### Gmail App Password
1. Go to Google Account settings
2. Security → 2-Step Verification
3. App passwords → Generate
4. Use generated password in EMAIL_PASSWORD

#### Twilio
1. Sign up at [twilio.com](https://www.twilio.com/)
2. Get Account SID and Auth Token from dashboard
3. Get a phone number

#### AWS S3
1. Sign up at [aws.amazon.com](https://aws.amazon.com/)
2. Create IAM user with S3 access
3. Generate access keys
4. Create S3 bucket

#### Generate Secrets
```bash
# Generate random secrets
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 🗄️ Step 4: Start MongoDB

### Option A: Local MongoDB

```bash
# Start MongoDB service
mongod

# Or on macOS with Homebrew
brew services start mongodb-community

# Or on Linux
sudo systemctl start mongod
```

### Option B: MongoDB Atlas (Cloud)

1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string
4. Update MONGODB_URI in .env

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hexinone?retryWrites=true&w=majority
```

### Option C: Docker MongoDB

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## 🌱 Step 5: Seed Database (Optional but Recommended)

```bash
npm run seed
```

This creates:
- **Admin User**
  - Email: admin@hexinone.com
  - Password: Admin@123

- **Recruiter User**
  - Email: recruiter@infosys.com
  - Password: Recruiter@123

- **4 Sample Jobs** (IT and Non-IT)
- **1 Sample Assessment**

## 🚀 Step 6: Start the Server

### Development Mode (with auto-restart)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

You should see:
```
✅ MongoDB Connected
🚀 Server running on port 5000 in development mode
```

## ✅ Step 7: Verify Installation

### Test Health Endpoint

```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "success",
  "message": "Hexinone API is running",
  "timestamp": "2024-03-10T...",
  "environment": "development"
}
```

### Test API Root

```bash
curl http://localhost:5000/
```

## 🧪 Step 8: Test API Endpoints

### Using cURL

#### 1. Login with Seeded User

```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "admin@hexinone.com",
    "password": "Admin@123"
  }'
```

Save the `accessToken` from response.

#### 2. Get Jobs

```bash
curl http://localhost:5000/api/v1/jobs
```

#### 3. Get Profile (with token)

```bash
curl http://localhost:5000/api/v1/users/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Using Postman

1. Import collection from `API_TESTING.md`
2. Set environment variable `BASE_URL` to `http://localhost:5000/api/v1`
3. Test endpoints

## 🐳 Alternative: Docker Setup

### Quick Start with Docker

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f api

# Stop services
docker-compose down
```

This starts:
- MongoDB on port 27017
- API on port 5000
- Redis on port 6379

## 🔧 Troubleshooting

### Issue: MongoDB Connection Failed

**Solution 1**: Check if MongoDB is running
```bash
# Check status
sudo systemctl status mongod

# Start if not running
sudo systemctl start mongod
```

**Solution 2**: Check connection string in .env
```env
MONGODB_URI=mongodb://localhost:27017/hexinone
```

### Issue: Port 5000 Already in Use

**Solution**: Change port in .env
```env
PORT=5001
```

Or kill process using port 5000:
```bash
# Find process
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Issue: Module Not Found

**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: JWT Secret Error

**Solution**: Ensure JWT_SECRET is set in .env
```bash
# Generate new secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Issue: Email/SMS Not Working

**Solution**: For development, you can skip email/SMS verification
- Comment out email/SMS sending in controllers
- Or use test credentials

## 📁 Project Structure Overview

```
hexinone-backend/
├── controllers/      # Request handlers
├── models/          # Database schemas
├── routes/          # API routes
├── middleware/      # Custom middleware
├── utils/           # Helper functions
├── scripts/         # Utility scripts
└── server.js        # Entry point
```

## 🎓 Next Steps

### 1. Explore API Documentation
Read `README_BACKEND.md` for complete API documentation

### 2. Test All Endpoints
Follow `API_TESTING.md` for testing guide

### 3. Customize Configuration
Modify `config.js` for your needs

### 4. Deploy to Production
Follow `DEPLOYMENT.md` for deployment guides

## 📚 Learning Path

### Beginner
1. Start server locally
2. Test with seeded data
3. Explore API endpoints
4. Understand authentication flow

### Intermediate
1. Modify existing endpoints
2. Add new features
3. Customize validation rules
4. Integrate with frontend

### Advanced
1. Deploy to cloud
2. Set up CI/CD
3. Implement caching
4. Scale horizontally

## 🔐 Security Checklist

Before going to production:

- [ ] Change all default passwords
- [ ] Use strong JWT secrets
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable security headers
- [ ] Use environment variables
- [ ] Set up monitoring
- [ ] Configure backups
- [ ] Review security logs

## 📊 Monitoring

### View Logs

```bash
# Development logs (console)
npm run dev

# Production logs (PM2)
pm2 logs hexinone-api

# Docker logs
docker-compose logs -f api
```

### Monitor Performance

```bash
# Using PM2
pm2 monit

# Check memory usage
pm2 show hexinone-api
```

## 🆘 Getting Help

### Documentation
- `README_BACKEND.md` - Complete API docs
- `API_TESTING.md` - Testing guide
- `DEPLOYMENT.md` - Deployment guide
- `BACKEND_SUMMARY.md` - Feature summary

### Common Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# Seed database
npm run seed

# Run tests
npm test

# Docker commands
npm run docker:up
npm run docker:down
npm run docker:logs
```

## ✨ Success Indicators

You're ready when:
- ✅ Server starts without errors
- ✅ MongoDB connection successful
- ✅ Health endpoint returns 200
- ✅ Can login with seeded users
- ✅ Can fetch jobs list
- ✅ API responds to requests

## 🎉 Congratulations!

Your Hexinone backend is now running! 

**API Base URL**: `http://localhost:5000/api/v1`

Start building amazing features! 🚀

---

**Need Help?**
- Check documentation files
- Review error logs
- Test with Postman
- Verify environment variables

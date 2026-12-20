# Hexinone - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Open the Application
Simply open `index.html` in your web browser (Chrome, Firefox, Safari, or Edge).

### Step 2: Explore or Sign Up
- **Browse Jobs**: Scroll down to see featured job listings (no login required)
- **Create Account**: Click "Sign Up" button to register

### Step 3: Start Your Journey
After login, access your dashboard to apply for jobs and take assessments.

---

## 📋 Demo Credentials

### For Job Seekers (Testing)
- **Email/Mobile**: Any valid format
- **Password**: Any password (min 8 characters)
- **OTP**: Any 6-digit number (demo mode)

### For Recruiters
- Access `recruiter.html` directly in your browser

---

## 🎯 Key Features to Try

### 1. Job Search
- Click on "IT Jobs" or "Non-IT Jobs" cards
- Browse company listings
- View job details

### 2. Account Creation
- Fill all required fields
- Upload resume (PDF/DOC)
- Upload photo
- Set password
- Verify with OTP

### 3. Dashboard
Navigate through:
- **Home**: View stats and notifications
- **Job Profile**: Browse IT/Non-IT companies
- **My Assessment**: Track exam history
- **My Profile**: View your details

### 4. Apply for Jobs
1. Go to "Job Profile"
2. Select domain (IT/Non-IT)
3. Click on a company
4. Click "Apply Now" on any job
5. Start the assessment

### 5. Take Assessment
- Read instructions carefully
- Click "Start Assessment"
- Answer questions (use navigation buttons)
- Mark questions for review
- Submit when done
- Provide feedback

### 6. AI Chatbot
- Click the chatbot icon (bottom-right)
- Ask questions about jobs, applications, or assessments
- Get instant assistance

---

## 🏢 Recruiter Portal

### Access
Open `recruiter.html` in your browser

### Features
1. **Dashboard**: View hiring statistics
2. **Post Job**: Create new job listings
3. **Applications**: Review candidate profiles
4. **Interviews**: Schedule and manage interviews

### Post a Job
1. Click "Post Job" in navigation
2. Fill job details (title, department, location, etc.)
3. Add job description and required skills
4. Set application deadline
5. Click "Post Job"

### Review Applications
1. Go to "Applications" section
2. Filter by job or status
3. Click "View Details" on any candidate
4. Shortlist or schedule interview

---

## 🎨 Customization

### Change Logo
Replace `logo.svg` with your own logo file (recommended size: 200x60px)

### Modify Colors
Edit `styles.css` - look for CSS variables:
```css
:root {
    --primary-blue: #2563eb;  /* Change this */
    --dark-blue: #1e40af;     /* And this */
}
```

### Add More Jobs
Edit `script.js` - find `jobsData` array and add entries:
```javascript
{
    id: 7,
    title: 'Your Job Title',
    company: 'Company Name',
    location: 'City',
    experience: '2-5 years',
    salary: '6-10 LPA',
    type: 'IT' // or 'Non-IT'
}
```

### Add Assessment Questions
Edit `assessment.js` - find `questionsDB` array:
```javascript
{
    id: 4,
    question: "Your question here?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: 0 // Index of correct answer (0-3)
}
```

---

## 📱 Mobile Testing

1. Open browser DevTools (F12)
2. Click device toolbar icon
3. Select mobile device
4. Test responsive design

---

## 🔧 Troubleshooting

### Logo Not Showing?
- Ensure `logo.svg` is in the same folder as HTML files
- Check browser console for errors (F12)

### Styles Not Loading?
- Verify `styles.css` is in the same directory
- Clear browser cache (Ctrl+Shift+Delete)

### JavaScript Not Working?
- Check browser console for errors
- Ensure all `.js` files are present
- Try a different browser

### Modal Not Opening?
- Check if JavaScript is enabled
- Look for console errors
- Refresh the page

---

## 🌐 Browser Compatibility

✅ **Recommended**: Google Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Microsoft Edge (latest)
⚠️ Internet Explorer: Not supported

---

## 📂 File Structure

```
hexinone/
├── index.html              # Main landing page
├── dashboard.html          # User dashboard
├── assessment.html         # Exam interface
├── recruiter.html          # Recruiter portal
├── styles.css              # All styles
├── script.js               # Main page logic
├── dashboard.js            # Dashboard functionality
├── assessment.js           # Assessment system
├── recruiter.js            # Recruiter features
├── config.js               # Configuration
├── logo.svg                # Company logo
├── README.md               # Full documentation
└── QUICKSTART.md          # This file
```

---

## 🎓 User Flow Example

1. **Visit** index.html
2. **Click** "Sign Up"
3. **Fill** registration form
4. **Verify** OTP (any 6 digits in demo)
5. **Login** automatically redirected
6. **Browse** Job Profile section
7. **Select** IT Domain
8. **Click** on "Infosys"
9. **Apply** for "Software Developer"
10. **Take** assessment
11. **Submit** and provide feedback
12. **View** results in "My Assessment"

---

## 💡 Tips

- Use Chrome DevTools to inspect elements
- Check console for any errors
- Test on different screen sizes
- Try all navigation options
- Explore the AI chatbot
- Test both IT and Non-IT job flows

---

## 🚀 Next Steps

### For Development
1. Set up a backend API (Node.js/Python/Java)
2. Integrate a database (PostgreSQL/MongoDB)
3. Implement real OTP service (Twilio/AWS SNS)
4. Add file upload to cloud storage (AWS S3)
5. Implement authentication (JWT)
6. Deploy to cloud (AWS/Azure/Heroku)

### For Production
- Add HTTPS certificate
- Implement real camera/microphone access
- Set up email service
- Add payment gateway (if needed)
- Implement analytics tracking
- Add error logging and monitoring

---

## 📞 Support

For questions or issues:
- Check README.md for detailed documentation
- Review browser console for errors
- Test in different browsers

---

## ✨ Features Checklist

- ✅ Landing page with job listings
- ✅ User registration with validation
- ✅ OTP verification flow
- ✅ Login system
- ✅ User dashboard
- ✅ IT/Non-IT job categories
- ✅ Company listings
- ✅ Job application flow
- ✅ Timed assessment system
- ✅ Question navigation
- ✅ Review before submit
- ✅ Feedback collection
- ✅ Assessment history
- ✅ User profile display
- ✅ Recruiter portal
- ✅ Job posting
- ✅ Application management
- ✅ AI Chatbot
- ✅ Responsive design
- ✅ Modern UI/UX

---

**Ready to explore? Open `index.html` and start your Hexinone journey!** 🎉

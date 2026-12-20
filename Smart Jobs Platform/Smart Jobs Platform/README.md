# Hexinone - Professional Job & Exam Platform

A comprehensive job and assessment platform connecting job seekers with top companies.

## Features

### For Job Seekers
- **Free Exploration**: Browse jobs without registration (limited access)
- **Secure Registration**: Multi-step verification with OTP, Aadhaar, photo, and voice
- **Smart Dashboard**: Track applications, assessments, and performance
- **IT & Non-IT Jobs**: Access opportunities across all domains
- **Online Assessments**: Timed exams with review and feedback options
- **AI Chatbot**: 24/7 assistance for queries and guidance
- **Performance Analytics**: Track your assessment scores and progress

### For Recruiters
- **Company Portal**: Post jobs and manage applications
- **Candidate Management**: View profiles, resumes, and assessment scores
- **Shortlisting Tools**: Filter and shortlist candidates efficiently
- **Interview Scheduling**: Schedule and track interviews
- **Analytics Dashboard**: Monitor hiring metrics and trends

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Design**: Modern, responsive UI with mobile-first approach
- **Storage**: LocalStorage for demo (production: backend database)
- **Icons**: Font Awesome 6.4.0
- **Color Scheme**: Professional blue & white theme
 
## File Structure

```
hexinone/
├── index.html          # Landing page with login/signup
├── dashboard.html      # User dashboard
├── assessment.html     # Assessment/exam interface
├── recruiter.html      # Recruiter portal
├── styles.css          # Complete styling
├── script.js           # Main page functionality
├── dashboard.js        # Dashboard logic
├── assessment.js       # Assessment system
├── recruiter.js        # Recruiter features
├── logo.png           # Company logo (add your image)
└── README.md          # Documentation
```

## Getting Started

1. **Setup**: Place all files in a directory
2. **Logo**: Add your Hexinone logo as `logo.png` (40px height recommended)
3. **Open**: Launch `index.html` in a web browser
4. **Explore**: Browse jobs without login or create an account

## User Flow

1. **Landing Page** → Browse limited job listings
2. **Sign Up** → Complete registration with verification
3. **Login** → Access full dashboard
4. **Job Profile** → Explore IT/Non-IT companies and roles
5. **Apply** → Start assessment process
6. **Assessment** → Complete timed exam
7. **Review** → Check answers before submission
8. **Feedback** → Share experience
9. **My Assessment** → View results and analytics

## Recruiter Flow

1. **Recruiter Login** → Access recruiter portal
2. **Post Job** → Create job listings
3. **View Applications** → Review candidate profiles
4. **Shortlist** → Select candidates
5. **Schedule Interviews** → Set up interview slots
6. **Track Progress** → Monitor hiring pipeline

## Key Features Implementation

### Security
- Password validation and confirmation
- OTP verification (mobile + email)
- Aadhaar number validation
- Secure data handling

### Assessment System
- Timed examinations
- Question palette navigation
- Mark for review functionality
- Auto-save progress
- Review before submission
- Feedback collection

### User Experience
- Responsive design (mobile/tablet/desktop)
- Real-time notifications
- AI chatbot assistance
- Clean, modern interface
- Intuitive navigation

## Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-blue: #2563eb;
    --dark-blue: #1e40af;
    /* Modify as needed */
}
```

### Content
- Update job listings in `script.js` → `jobsData`
- Modify questions in `assessment.js` → `questionsDB`
- Customize companies in `dashboard.js` → `companies`

## Production Deployment

For production use, implement:
1. **Backend API**: Node.js/Python/Java server
2. **Database**: PostgreSQL/MongoDB for data storage
3. **Authentication**: JWT tokens, OAuth
4. **File Storage**: AWS S3/Azure Blob for resumes/photos
5. **Email/SMS**: Twilio, SendGrid for OTP
6. **Security**: HTTPS, encryption, input sanitization
7. **Hosting**: AWS, Azure, or cloud platform

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Notes

- Current version uses LocalStorage (demo purposes)
- Camera/microphone features require HTTPS in production
- Voice recognition needs Web Speech API implementation
- Live photo capture requires WebRTC implementation

## Future Enhancements

- Video interview integration
- Resume parsing with AI
- Advanced analytics dashboard
- Mobile app (React Native/Flutter)
- Multi-language support
- Payment gateway for premium features
- Social media integration
- Referral system

## Support

For issues or questions, contact: support@hexinone.com

## License

© 2024 Hexinone. All rights reserved.

// Recruiter dashboard functionality
window.addEventListener('DOMContentLoaded', () => {
    initRecruiterDashboard();
    loadRecentApplications();
});

function initRecruiterDashboard() {
    // Load stats
    document.getElementById('activeJobs').textContent = '12';
    document.getElementById('totalApplications').textContent = '156';
    document.getElementById('shortlisted').textContent = '34';
    document.getElementById('scheduledInterviews').textContent = '8';
    
    setupNavigation();
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            document.querySelectorAll('.recruiter-section').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(target).classList.add('active');
        });
    });
}

function loadRecentApplications() {
    const applications = [
        { name: 'John Doe', position: 'Software Developer', date: '2024-03-10', status: 'Pending' },
        { name: 'Jane Smith', position: 'Data Analyst', date: '2024-03-09', status: 'Shortlisted' },
        { name: 'Mike Johnson', position: 'Full Stack Dev', date: '2024-03-08', status: 'Pending' }
    ];
    
    const container = document.getElementById('recentApplications');
    container.innerHTML = applications.map(app => `
        <div class="application-item">
            <div class="applicant-info">
                <h4>${app.name}</h4>
                <p>${app.position}</p>
                <small>${app.date}</small>
            </div>
            <div class="application-status ${app.status.toLowerCase()}">
                ${app.status}
            </div>
            <button class="btn-primary" onclick="viewCandidate('${app.name}')">View Details</button>
        </div>
    `).join('');
}

// Post job form handler
document.addEventListener('DOMContentLoaded', () => {
    const postJobForm = document.getElementById('postJobForm');
    if (postJobForm) {
        postJobForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const jobData = {
                title: document.getElementById('jobTitle').value,
                department: document.getElementById('department').value,
                experience: document.getElementById('experience').value,
                location: document.getElementById('location').value,
                salary: document.getElementById('salary').value,
                type: document.getElementById('jobType').value,
                description: document.getElementById('jobDescription').value,
                skills: document.getElementById('skills').value,
                deadline: document.getElementById('deadline').value
            };
            
            alert('Job posted successfully!');
            postJobForm.reset();
        });
    }
});

function viewCandidate(name) {
    const modal = document.getElementById('candidateModal');
    const details = document.getElementById('candidateDetails');
    
    details.innerHTML = `
        <h2>${name}</h2>
        <div class="candidate-profile">
            <p><strong>Email:</strong> ${name.toLowerCase().replace(' ', '.')}@email.com</p>
            <p><strong>Phone:</strong> +91 9876543210</p>
            <p><strong>Experience:</strong> 3 years</p>
            <p><strong>Skills:</strong> JavaScript, React, Node.js</p>
            <p><strong>Assessment Score:</strong> 85%</p>
        </div>
        <div class="candidate-actions">
            <button class="btn-primary" onclick="shortlistCandidate('${name}')">Shortlist</button>
            <button class="btn-secondary" onclick="scheduleInterview('${name}')">Schedule Interview</button>
            <button class="btn-secondary" onclick="downloadResume('${name}')">Download Resume</button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function shortlistCandidate(name) {
    alert(`${name} has been shortlisted!`);
    closeModal('candidateModal');
}

function scheduleInterview(name) {
    alert(`Opening interview scheduler for ${name}`);
}

function downloadResume(name) {
    alert(`Downloading resume for ${name}`);
}

function filterApplications() {
    // Filter logic here
    loadRecentApplications();
}

function toggleUserMenu() {
    alert('User menu');
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

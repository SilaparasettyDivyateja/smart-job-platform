// Job data (mirrors jobs.html full dataset)
const jobsData = [
    // IT
    { id: 1,  title: 'Software Developer',      company: 'Infosys',   location: 'Bangalore', experience: '2-5 years', salary: '6-10 LPA',  type: 'IT' },
    { id: 2,  title: 'Data Analyst',             company: 'TCS',       location: 'Mumbai',    experience: '1-3 years', salary: '5-8 LPA',   type: 'IT' },
    { id: 3,  title: 'Full Stack Developer',     company: 'Cognizant', location: 'Chennai',   experience: '3-7 years', salary: '8-15 LPA',  type: 'IT' },
    { id: 4,  title: 'Cloud Engineer',           company: 'Wipro',     location: 'Hyderabad', experience: '2-4 years', salary: '7-12 LPA',  type: 'IT' },
    { id: 5,  title: 'DevOps Engineer',          company: 'Accenture', location: 'Pune',      experience: '3-6 years', salary: '9-14 LPA',  type: 'IT' },
    { id: 6,  title: 'AI/ML Engineer',           company: 'IBM',       location: 'Bangalore', experience: '2-5 years', salary: '10-18 LPA', type: 'IT' },
    { id: 7,  title: 'Backend Developer',        company: 'Capgemini', location: 'Delhi',     experience: '2-4 years', salary: '7-11 LPA',  type: 'IT' },
    { id: 8,  title: 'Database Administrator',   company: 'Oracle',    location: 'Hyderabad', experience: '3-6 years', salary: '8-13 LPA',  type: 'IT' },
    { id: 9,  title: 'Software Engineer',        company: 'Google',    location: 'Bangalore', experience: '2-6 years', salary: '20-40 LPA', type: 'IT' },
    { id: 10, title: 'Product Manager',          company: 'Microsoft', location: 'Hyderabad', experience: '4-8 years', salary: '18-30 LPA', type: 'IT' },
    { id: 11, title: 'Security Analyst',         company: 'Deloitte',  location: 'Mumbai',    experience: '2-5 years', salary: '8-14 LPA',  type: 'IT' },
    { id: 12, title: 'Systems Analyst',          company: 'Amazon',    location: 'Bangalore', experience: '3-5 years', salary: '12-20 LPA', type: 'IT' },
    // Non-IT
    { id: 13, title: 'Customer Support Executive', company: 'Infosys',   location: 'Bangalore', experience: '0-2 years', salary: '3-5 LPA',   type: 'Non-IT' },
    { id: 14, title: 'HR Manager',                 company: 'Wipro',     location: 'Pune',      experience: '3-6 years', salary: '7-12 LPA',  type: 'Non-IT' },
    { id: 15, title: 'Operations Manager',         company: 'Accenture', location: 'Delhi',     experience: '4-7 years', salary: '9-14 LPA',  type: 'Non-IT' },
    { id: 16, title: 'Sales Executive',            company: 'Capgemini', location: 'Mumbai',    experience: '1-3 years', salary: '4-7 LPA',   type: 'Non-IT' },
    { id: 17, title: 'Finance Associate',          company: 'Deloitte',  location: 'Hyderabad', experience: '2-5 years', salary: '6-11 LPA',  type: 'Non-IT' },
    { id: 18, title: 'Marketing Manager',          company: 'Amazon',    location: 'Bangalore', experience: '3-6 years', salary: '8-14 LPA',  type: 'Non-IT' },
    { id: 19, title: 'HR Executive',               company: 'IBM',       location: 'Chennai',   experience: '1-3 years', salary: '4-7 LPA',   type: 'Non-IT' },
    { id: 20, title: 'Business Analyst',           company: 'TCS',       location: 'Mumbai',    experience: '2-4 years', salary: '6-10 LPA',  type: 'Non-IT' }
];

window.addEventListener('DOMContentLoaded', () => {
    loadJobs();
    initChatbot();
    // Update opening counts from live data
    const itCount    = jobsData.filter(j => j.type === 'IT').length;
    const nonItCount = jobsData.filter(j => j.type === 'Non-IT').length;
    const itEl    = document.getElementById('itCount');
    const nonItEl = document.getElementById('nonItCount');
    if (itEl)    itEl.textContent    = itCount    + ' Openings';
    if (nonItEl) nonItEl.textContent = nonItCount + ' Openings';
});

function loadJobs() {
    const jobsGrid = document.getElementById('jobsGrid');
    if (!jobsGrid) return;
    jobsData.slice(0, 6).forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.style.cursor = 'pointer';
        card.innerHTML = `
            <h3>${job.title}</h3>
            <p class="company"><i class="fas fa-building"></i> ${job.company}</p>
            <div class="details">
                <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                <span><i class="fas fa-briefcase"></i> ${job.experience}</span>
                <span><i class="fas fa-rupee-sign"></i> ${job.salary}</span>
            </div>
            <button onclick="window.location.href='jobs.html?search=${encodeURIComponent(job.title)}'" style="margin-top:12px;width:100%;padding:9px;background:var(--primary-blue);color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;">
                <i class="fas fa-briefcase"></i> View Job
            </button>
        `;
        jobsGrid.appendChild(card);
    });
}

const jobDescriptions = {
    'Software Developer':     'Design, develop and maintain software applications. Work with cross-functional teams to define and ship new features.',
    'Data Analyst':           'Analyze large datasets to extract insights. Build dashboards and reports to support business decisions.',
    'Full Stack Developer':   'Build end-to-end web applications using modern frontend and backend technologies.',
    'Cloud Engineer':         'Design and manage cloud infrastructure on AWS/Azure/GCP. Ensure scalability and security.',
    'DevOps Engineer':        'Automate CI/CD pipelines, manage containerized deployments, and maintain system reliability.',
    'AI/ML Engineer':         'Develop machine learning models and AI solutions. Work with large datasets and deep learning frameworks.',
    'Backend Developer':      'Build robust server-side APIs and services. Optimize database queries and system performance.',
    'Database Administrator': 'Manage and optimize relational databases. Ensure data integrity, backup, and recovery.',
    'Software Engineer':      'Solve complex engineering problems and build scalable systems used by millions of users.',
    'Product Manager':        'Define product vision, roadmap, and work with engineering and design teams to deliver features.',
    'Security Analyst':       'Identify vulnerabilities, monitor threats, and implement security measures across systems.',
    'Systems Analyst':        'Analyze business requirements and design technical solutions to improve system efficiency.',
    'Customer Support Executive': 'Handle customer queries, resolve issues, and ensure high customer satisfaction.',
    'HR Manager':             'Oversee recruitment, employee relations, performance management, and HR policies.',
    'Operations Manager':     'Manage day-to-day operations, optimize processes, and lead cross-functional teams.',
    'Sales Executive':        'Drive revenue by identifying prospects, building relationships, and closing deals.',
    'Finance Associate':      'Support financial planning, analysis, reporting, and compliance activities.',
    'Marketing Manager':      'Plan and execute marketing campaigns, manage brand presence, and drive growth.',
    'HR Executive':           'Support recruitment, onboarding, employee engagement, and HR administration.',
    'Business Analyst':       'Bridge business needs and technical solutions through data analysis and process improvement.'
};

function openJobDetail(id) {
    const job = jobsData.find(j => j.id === id);
    if (!job) return;
    const userData  = JSON.parse(localStorage.getItem('user') || '{}');
    const userSkills = userData.skills || [];
    const matched   = (job.skills || []).filter(s => userSkills.some(u => u.toLowerCase() === s.toLowerCase()));
    const desc      = jobDescriptions[job.title] || 'Work on exciting projects and grow your career with a leading organization.';
    const eligibility = job.type === 'IT'
        ? ['Bachelor\'s degree in Computer Science, IT, or related field', 'Strong analytical and problem-solving skills', 'Good communication skills', 'Ability to work in a team environment']
        : ['Bachelor\'s degree in relevant field', 'Strong communication and interpersonal skills', 'Proficiency in MS Office', 'Ability to work under pressure'];

    document.getElementById('jobDetailBody').innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px;flex-wrap:wrap;gap:10px;">
            <div>
                <h2 style="font-size:20px;color:#1f2937;margin:0 0 4px;">${job.title}</h2>
                <p style="color:#6b7280;font-size:14px;margin:0;"><i class="fas fa-building"></i> ${job.company}</p>
            </div>
            <span style="padding:5px 14px;background:${job.type==='IT'?'#eff6ff':'#f0fdf4'};color:${job.type==='IT'?'#2563eb':'#166534'};border-radius:20px;font-size:12px;font-weight:700;">${job.type}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:18px;">
            <span style="display:flex;align-items:center;gap:5px;font-size:13px;color:#374151;background:#f9fafb;padding:6px 12px;border-radius:8px;"><i class="fas fa-map-marker-alt" style="color:#2563eb;"></i>${job.location}</span>
            <span style="display:flex;align-items:center;gap:5px;font-size:13px;color:#374151;background:#f9fafb;padding:6px 12px;border-radius:8px;"><i class="fas fa-briefcase" style="color:#2563eb;"></i>${job.experience}</span>
            <span style="display:flex;align-items:center;gap:5px;font-size:13px;color:#374151;background:#f9fafb;padding:6px 12px;border-radius:8px;"><i class="fas fa-rupee-sign" style="color:#2563eb;"></i>${job.salary}</span>
        </div>
        <div style="margin-bottom:16px;">
            <p style="font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase;margin:0 0 6px;"><i class="fas fa-align-left" style="color:#2563eb;margin-right:5px;"></i>Description</p>
            <p style="font-size:14px;color:#4b5563;line-height:1.7;margin:0;">${desc}</p>
        </div>
        <div style="margin-bottom:16px;">
            <p style="font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase;margin:0 0 6px;"><i class="fas fa-check-circle" style="color:#2563eb;margin-right:5px;"></i>Eligibility</p>
            <ul style="margin:0;padding-left:18px;">${eligibility.map(e=>`<li style="font-size:13px;color:#4b5563;margin-bottom:4px;">${e}</li>`).join('')}</ul>
        </div>
        ${job.skills && job.skills.length ? `
        <div style="margin-bottom:16px;">
            <p style="font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase;margin:0 0 8px;"><i class="fas fa-tools" style="color:#2563eb;margin-right:5px;"></i>Required Skills</p>
            <div>${job.skills.map(s=>`<span style="display:inline-block;padding:3px 10px;border-radius:10px;font-size:12px;font-weight:600;margin:3px 3px 0 0;background:${matched.includes(s)?'#dcfce7':'#eff6ff'};color:${matched.includes(s)?'#166534':'#2563eb'};">${s}</span>`).join('')}</div>
            ${matched.length ? `<p style="font-size:12px;color:#16a34a;margin:8px 0 0;"><i class="fas fa-check-circle"></i> You match ${matched.length} of ${job.skills.length} skills</p>` : ''}
        </div>` : ''}
        <div style="margin-bottom:20px;">
            <p style="font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase;margin:0 0 6px;"><i class="fas fa-star" style="color:#2563eb;margin-right:5px;"></i>Benefits</p>
            <ul style="margin:0;padding-left:18px;">
                <li style="font-size:13px;color:#4b5563;margin-bottom:4px;">Health insurance &amp; medical benefits</li>
                <li style="font-size:13px;color:#4b5563;margin-bottom:4px;">Performance bonuses &amp; incentives</li>
                <li style="font-size:13px;color:#4b5563;margin-bottom:4px;">Learning &amp; development programs</li>
                <li style="font-size:13px;color:#4b5563;">Flexible work arrangements</li>
            </ul>
        </div>
        <a href="jobs.html?search=${encodeURIComponent(job.title)}" style="display:block;text-align:center;padding:11px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;">
            <i class="fas fa-briefcase"></i> Apply on Jobs Page
        </a>
    `;
    document.getElementById('jobDetailPanel').style.transform = 'translateX(0)';
    document.getElementById('jobDetailOverlay').style.display = 'block';
}

function closeJobDetail() {
    document.getElementById('jobDetailPanel').style.transform = 'translateX(100%)';
    document.getElementById('jobDetailOverlay').style.display = 'none';
}

// Hero search bar
function runHeroSearch() {
    const query = document.getElementById('heroSearchInput').value.trim();
    if (!query) return;
    closeSearchDropdown();
    window.location.href = `jobs.html?search=${encodeURIComponent(query)}`;
}

let _selectedIdx = -1;

function showSearchSuggestions(val) {
    const dropdown = document.getElementById('searchDropdown');
    _selectedIdx = -1;
    const q = val.trim().toLowerCase();
    if (!q) { closeSearchDropdown(); return; }

    // Job matches
    const matches = jobsData.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q)
    ).slice(0, 6);

    // Assessment result matches from localStorage
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const historyKey = userData.identifier
        ? 'assessmentHistory_' + userData.identifier
        : 'assessmentHistory_guest';
    const history = JSON.parse(localStorage.getItem(historyKey) || '[]');
    const resultMatches = history.filter(r =>
        (r.jobTitle || '').toLowerCase().includes(q) ||
        (r.company  || '').toLowerCase().includes(q)
    ).slice(0, 3);

    if (!matches.length && !resultMatches.length) { closeSearchDropdown(); return; }

    let html = '';

    // Results section
    if (resultMatches.length) {
        html += `<div style="padding:8px 16px 4px;font-size:11px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:.5px;background:#fafafa;border-bottom:1px solid #f3f4f6;">
            <i class="fas fa-poll" style="margin-right:5px;color:#6b7280;"></i>My Assessment Results
        </div>`;
        resultMatches.forEach((r, i) => {
            const pass  = r.pct >= 50;
            const color = pass ? '#16a34a' : '#dc2626';
            const bg    = pass ? '#f0fdf4' : '#fef2f2';
            const idx   = matches.length + i;
            html += `
            <div class="search-suggestion-item" data-idx="${idx}"
                onmousedown="closeSearchDropdown();openResultPanel();"
                onmouseover="highlightSuggestion(${idx})"
                style="display:flex;align-items:center;gap:12px;padding:11px 16px;cursor:pointer;border-bottom:1px solid #f3f4f6;transition:background 0.15s;">
                <span style="width:34px;height:34px;border-radius:8px;background:${bg};display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:13px;font-weight:700;color:${color};">
                    ${r.pct}%
                </span>
                <div style="flex:1;min-width:0;">
                    <div style="font-size:14px;font-weight:600;color:#1f2937;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${highlight(r.jobTitle || 'Assessment', q)}</div>
                    <div style="font-size:12px;color:#6b7280;margin-top:2px;">
                        <i class="fas fa-building" style="margin-right:4px;"></i>${highlight(r.company || 'Hexinone', q)}
                        &nbsp;·&nbsp;${pass ? '✅ Qualified' : '❌ Not Qualified'}
                        &nbsp;·&nbsp;<i class="fas fa-calendar-alt" style="margin-right:3px;"></i>${new Date(r.date).toLocaleDateString('en-IN')}
                    </div>
                </div>
                <span style="font-size:11px;font-weight:700;padding:3px 9px;border-radius:10px;background:${bg};color:${color};flex-shrink:0;">Result</span>
            </div>`;
        });
    }

    // Jobs section header (only if both sections present)
    if (matches.length && resultMatches.length) {
        html += `<div style="padding:8px 16px 4px;font-size:11px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:.5px;background:#fafafa;border-bottom:1px solid #f3f4f6;">
            <i class="fas fa-briefcase" style="margin-right:5px;color:#6b7280;"></i>Jobs
        </div>`;
    }

    // Job suggestion rows
    html += matches.map((j, i) => `
        <div class="search-suggestion-item" data-idx="${i}"
            onmousedown="selectSuggestion('${encodeURIComponent(j.title + ' ' + j.company)}')"
            onmouseover="highlightSuggestion(${i})"
            style="display:flex;align-items:center;gap:12px;padding:11px 16px;cursor:pointer;border-bottom:1px solid #f3f4f6;transition:background 0.15s;">
            <span style="width:34px;height:34px;border-radius:8px;background:#eff6ff;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <i class="fas fa-${j.type==='IT'?'laptop-code':'briefcase'}" style="color:#2563eb;font-size:14px;"></i>
            </span>
            <div style="flex:1;min-width:0;">
                <div style="font-size:14px;font-weight:600;color:#1f2937;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${highlight(j.title, q)}</div>
                <div style="font-size:12px;color:#6b7280;margin-top:2px;">
                    <i class="fas fa-building" style="margin-right:4px;"></i>${highlight(j.company, q)}
                    &nbsp;·&nbsp;<i class="fas fa-map-marker-alt" style="margin-right:4px;"></i>${j.location}
                    &nbsp;·&nbsp;<i class="fas fa-rupee-sign" style="margin-right:4px;"></i>${j.salary}
                </div>
            </div>
            <span style="font-size:11px;font-weight:700;padding:3px 9px;border-radius:10px;background:${j.type==='IT'?'#eff6ff':'#f0fdf4'};color:${j.type==='IT'?'#2563eb':'#166534'};flex-shrink:0;">${j.type}</span>
        </div>
    `).join('');

    // "See all results" footer
    html += `<div onmousedown="runHeroSearch()"
        style="padding:11px 16px;text-align:center;font-size:13px;font-weight:600;color:#2563eb;cursor:pointer;background:#f9fafb;display:flex;align-items:center;justify-content:center;gap:6px;">
        <i class="fas fa-search"></i> See all results for "<span style="font-style:italic;">${val.trim()}</span>"
    </div>`;

    dropdown.innerHTML = html;
    dropdown.style.display = 'block';
}

function highlight(text, q) {
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return text;
    return text.slice(0, idx) +
        `<mark style="background:#dbeafe;color:#1d4ed8;border-radius:3px;padding:0 2px;">${text.slice(idx, idx + q.length)}</mark>` +
        text.slice(idx + q.length);
}

function highlightSuggestion(idx) {
    _selectedIdx = idx;
    document.querySelectorAll('.search-suggestion-item').forEach((el, i) => {
        el.style.background = i === idx ? '#eff6ff' : '';
    });
}

function handleSearchKey(e) {
    const items = document.querySelectorAll('.search-suggestion-item');
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        _selectedIdx = Math.min(_selectedIdx + 1, items.length - 1);
        items.forEach((el, i) => el.style.background = i === _selectedIdx ? '#eff6ff' : '');
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        _selectedIdx = Math.max(_selectedIdx - 1, 0);
        items.forEach((el, i) => el.style.background = i === _selectedIdx ? '#eff6ff' : '');
    } else if (e.key === 'Enter') {
        if (_selectedIdx >= 0 && items[_selectedIdx]) {
            items[_selectedIdx].dispatchEvent(new MouseEvent('mousedown'));
        } else {
            runHeroSearch();
        }
    } else if (e.key === 'Escape') {
        closeSearchDropdown();
    }
}

function selectSuggestion(encoded) {
    const val = decodeURIComponent(encoded);
    document.getElementById('heroSearchInput').value = val;
    closeSearchDropdown();
    window.location.href = `jobs.html?search=${encodeURIComponent(val)}`;
}

function closeSearchDropdown() {
    const d = document.getElementById('searchDropdown');
    if (d) d.style.display = 'none';
}

// Close dropdown on outside click
document.addEventListener('click', function(e) {
    const box = document.querySelector('.search-box');
    if (box && !box.contains(e.target)) closeSearchDropdown();
});

// Explore jobs — go directly, login only required when applying
function exploreJobs(type) {
    window.location.href = `jobs.html?type=${type}`;
}

// Chatbot
function initChatbot() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        chatMessages.innerHTML = '<div class="bot-message">Hi! I\'m your AI assistant. How can I help you today?</div>';
    }
}

function toggleChat() {
    const chatBody = document.getElementById('chatbotBody');
    if (chatBody) chatBody.classList.toggle('active');
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (message) {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML += `<div class="user-message">${message}</div>`;
        setTimeout(() => {
            chatMessages.innerHTML += '<div class="bot-message">I can help you with job search, application process, and assessments. What would you like to know?</div>';
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
        input.value = '';
    }
}

function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const ham = document.querySelector('.hamburger');
    if (!navLinks) return;
    // clear any inline style so CSS class takes over
    navLinks.style.display = '';
    const open = navLinks.classList.toggle('open');
    if (ham) ham.innerHTML = open
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
}

function togglePracticeDropdown(e) {
    e.preventDefault();
    e.stopPropagation();
    const menu = document.getElementById('practiceDropdown');
    if (menu) menu.classList.toggle('open');
}
document.addEventListener('click', function(e) {
    const menu = document.getElementById('practiceDropdown');
    if (menu && !e.target.closest('.nav-dropdown')) menu.classList.remove('open');
});
    if (menu && !e.target.closest('.nav-dropdown')) menu.classList.remove('open');
});
}

function toggleChatbot(e) {
    if (e) e.stopPropagation();
    const chat = document.getElementById('chatbotPopup');
    if (chat) chat.style.display = (chat.style.display === 'block') ? 'none' : 'block';
}

// Close chatbot when clicking anywhere outside it
document.addEventListener('click', function(ev) {
    const p = document.getElementById('chatbotPopup');
    const icon = document.querySelector('.chatbot-icon');
    if (p && p.style.display === 'block' && icon && !p.contains(ev.target) && !icon.contains(ev.target)) {
        p.style.display = 'none';
    }
});

// Close chatbot on scroll
window.addEventListener('scroll', function () {
    const chat = document.getElementById('chatbotPopup');
    if (chat) chat.style.display = 'none';
});

// Close modals on outside click — chatbot is intentionally excluded
document.addEventListener('click', function (event) {
    const target = event.target;
    if (
        target.classList.contains('modal') &&
        target.id !== 'chatbotPopup'
    ) {
        target.style.display = 'none';
    }
});

// ── Auth guard ────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user || !user.loggedIn) { window.location.href = 'index.html'; return; }
    initDashboard(user);
    loadNotifications(user);
    loadJobProfiles();
    loadAssessments(user);
    loadInterviews(user);
    loadProfile(user);
    setupNavigation();
});

// ── Init ──────────────────────────────────────────────────────────
function initDashboard(user) {
    const nameEl = document.getElementById('userName');
    if (nameEl) nameEl.textContent = user.fullName || user.identifier || 'User';

    const histKey  = user.identifier ? 'assessmentHistory_' + user.identifier : 'assessmentHistory_guest';
    const history  = JSON.parse(localStorage.getItem(histKey) || '[]');
    const passed   = history.filter(r => r.pct >= 50 && !r.autoSubmitted).length;
    const avg      = history.length ? Math.round(history.reduce((s, r) => s + r.pct, 0) / history.length) : 0;

    const planKey  = 'userPlan_' + (user.identifier || 'guest');
    const plan     = JSON.parse(localStorage.getItem(planKey) || 'null');
    const hasPlan  = plan && Date.now() < plan.expiresAt;

    _set('appliedJobs',            history.length);
    _set('completedAssessments',   passed);
    _set('pendingAssessments',     history.filter(r => r.autoSubmitted).length);
    _set('avgScore',               history.length ? avg + '%' : '—');
    _set('activePlanBadge',        hasPlan ? plan.name : 'No Plan');
}

function _set(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

// ── Navigation ────────────────────────────────────────────────────
function setupNavigation() {
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);
            document.querySelectorAll('.nav-menu a').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            document.querySelectorAll('.dashboard-section').forEach(s => s.classList.remove('active'));
            const sec = document.getElementById(target);
            if (sec) sec.classList.add('active');
        });
    });
}

// ── Notifications ─────────────────────────────────────────────────
function loadNotifications(user) {
    const histKey  = user.identifier ? 'assessmentHistory_' + user.identifier : 'assessmentHistory_guest';
    const history  = JSON.parse(localStorage.getItem(histKey) || '[]');
    const schedKey = user.identifier ? 'interviewSchedule_' + user.identifier : null;
    const schedules = schedKey ? JSON.parse(localStorage.getItem(schedKey) || '{}') : {};

    const notifications = [];

    // Latest assessment result
    if (history.length) {
        const r = history[0];
        notifications.push({
            icon: r.pct >= 50 ? 'check-circle' : 'times-circle',
            text: `Assessment result: <b>${r.jobTitle || 'General'}</b> at ${r.company || 'Hexinone'} — ${r.pct}% (${r.pct >= 50 ? 'Qualified' : 'Not Qualified'})`,
            time: new Date(r.date).toLocaleString('en-IN')
        });
    }

    // Upcoming interviews
    Object.values(schedules).forEach(s => {
        notifications.push({
            icon: 'calendar-check',
            text: `Interview scheduled: <b>${s.role || s.jobTitle || 'Role'}</b> at ${s.company || '—'} on ${s.date || 'TBD'}`,
            time: s.scheduledAt ? new Date(s.scheduledAt).toLocaleString('en-IN') : 'Scheduled'
        });
    });

    if (!notifications.length) {
        notifications.push({ icon: 'bell', text: 'No new notifications', time: 'Now' });
    }

    const el = document.getElementById('notificationsList');
    if (!el) return;
    el.innerHTML = notifications.map(n => `
        <div class="notification-item">
            <i class="fas fa-${n.icon}"></i>
            <div><p>${n.text}</p><small>${n.time}</small></div>
        </div>`).join('');
}

// ── Job Profiles ──────────────────────────────────────────────────
const companies = {
    IT: [
        { name: 'Infosys', logo: '🏢', jobs: 15 }, { name: 'TCS', logo: '🏢', jobs: 12 },
        { name: 'Wipro', logo: '🏢', jobs: 10 },   { name: 'Cognizant', logo: '🏢', jobs: 8 }
    ],
    'Non-IT': [
        { name: 'HDFC Bank', logo: '🏦', jobs: 7 }, { name: 'ICICI', logo: '🏦', jobs: 5 },
        { name: 'Reliance', logo: '🏢', jobs: 9 },  { name: 'Aditya Birla', logo: '🏢', jobs: 6 }
    ]
};

function loadJobProfiles() { switchDomain('IT'); }

function switchDomain(domain) {
    const grid = document.getElementById('companiesGrid');
    if (!grid) return;
    grid.innerHTML = companies[domain].map(c => `
        <div class="company-card" onclick="loadCompanyJobs('${c.name}')">
            <div class="company-logo">${c.logo}</div>
            <h3>${c.name}</h3>
            <p>${c.jobs} open positions</p>
        </div>`).join('');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');
}

function loadCompanyJobs(companyName) {
    const jobs = [
        { title: 'Software Developer', experience: '2-5 years', location: 'Bangalore', salary: '6-10 LPA' },
        { title: 'Senior Engineer',    experience: '5-8 years', location: 'Mumbai',    salary: '12-18 LPA' },
        { title: 'Team Lead',          experience: '7-10 years', location: 'Pune',     salary: '18-25 LPA' }
    ];
    const el = document.getElementById('jobsList');
    if (!el) return;
    el.innerHTML = `<h3>Open Positions at ${companyName}</h3>` +
        jobs.map(j => `
        <div class="job-item">
            <h4>${j.title}</h4>
            <div class="job-details">
                <span><i class="fas fa-briefcase"></i> ${j.experience}</span>
                <span><i class="fas fa-map-marker-alt"></i> ${j.location}</span>
                <span><i class="fas fa-rupee-sign"></i> ${j.salary}</span>
            </div>
            <button class="btn-primary" onclick="applyJob('${j.title}','${companyName}')">Apply Now</button>
        </div>`).join('');
}

function applyJob(jobTitle, company) {
    if (confirm(`Apply for ${jobTitle} at ${company}?`)) {
        localStorage.setItem('currentAssessment', JSON.stringify({ jobTitle, company }));
        window.location.href = 'assessment.html';
    }
}

// ── Assessments (real data) ───────────────────────────────────────
function loadAssessments(user) {
    const histKey  = user.identifier ? 'assessmentHistory_' + user.identifier : 'assessmentHistory_guest';
    const history  = JSON.parse(localStorage.getItem(histKey) || '[]');
    const el = document.getElementById('assessmentsList');
    if (!el) return;

    if (!history.length) {
        el.innerHTML = `<div style="text-align:center;padding:30px;color:#9ca3af;">
            <i class="fas fa-clipboard-list" style="font-size:36px;margin-bottom:12px;display:block;"></i>
            No assessments taken yet. <a href="jobs.html" style="color:#16a34a;font-weight:600;">Browse Jobs</a>
        </div>`;
        return;
    }

    // Build interview lookup to tag assessments that led to an interview
    const schedKey  = user.identifier ? 'interviewSchedule_' + user.identifier : null;
    const schedules = schedKey ? JSON.parse(localStorage.getItem(schedKey) || '{}') : {};

    // Fetch server interviews to build lookup
    const renderWithLookup = (interviewList) => {
        const interviewKeys = new Set();
        interviewList.forEach(iv => {
            const k = (iv.role || iv.jobTitle || '').toLowerCase().trim() + '|||' + (iv.companyName || iv.company || '').toLowerCase().trim();
            interviewKeys.add(k);
        });
        // Also add local schedule keys
        Object.keys(schedules).forEach(k => interviewKeys.add(k.toLowerCase()));

        el.innerHTML = history.map(r => {
            const pass  = r.pct >= 50 && !r.autoSubmitted;
            const color = r.autoSubmitted ? '#d97706' : (pass ? '#16a34a' : '#dc2626');
            const badge = r.autoSubmitted
                ? '<span style="background:#fef3c7;color:#92400e;padding:3px 10px;border-radius:12px;font-size:11px;font-weight:700;">Auto-Submitted</span>'
                : `<span style="background:${pass ? '#dcfce7' : '#fee2e2'};color:${pass ? '#166534' : '#991b1b'};padding:3px 10px;border-radius:12px;font-size:11px;font-weight:700;">${pass ? '✅ Qualified' : '❌ Not Qualified'}</span>`;
            const date = new Date(r.date).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });

            // Check if this assessment led to an interview
            const rKey = (r.jobTitle || '').toLowerCase().trim() + '|||' + (r.company || '').toLowerCase().trim();
            const hasInterview = interviewKeys.has(rKey);
            const interviewTag = hasInterview
                ? `<span style="background:#ede9fe;color:#7c3aed;padding:3px 10px;border-radius:12px;font-size:11px;font-weight:700;"><i class="fas fa-calendar-check" style="margin-right:3px;"></i>Interview Scheduled</span>`
                : '';

            return `<div class="assessment-card" style="border-left:4px solid ${color};">
                <h4>${esc(r.jobTitle || 'General Assessment')}</h4>
                <p style="color:#6b7280;font-size:13px;margin:2px 0 8px;"><i class="fas fa-building" style="margin-right:4px;"></i>${esc(r.company || 'Hexinone')}</p>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    ${badge}
                    <span style="font-size:13px;font-weight:700;color:${color};">${r.pct}%</span>
                    <span style="font-size:12px;color:#9ca3af;"><i class="fas fa-check" style="margin-right:3px;color:#16a34a;"></i>${r.correct||0}</span>
                    <span style="font-size:12px;color:#9ca3af;"><i class="fas fa-times" style="margin-right:3px;color:#dc2626;"></i>${r.wrong||0}</span>
                    ${interviewTag}
                </div>
                <small style="color:#9ca3af;margin-top:6px;display:block;"><i class="fas fa-calendar-alt" style="margin-right:4px;"></i>${date}</small>
            </div>`;
        }).join('');
    };

    if (user.identifier) {
        fetch('/api/interviews/' + encodeURIComponent(user.identifier))
            .then(r => r.json())
            .then(data => renderWithLookup(data.interviews || []))
            .catch(() => renderWithLookup([]));
    } else {
        renderWithLookup([]);
    }
}

function filterAssessments(filter) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const histKey = user.identifier ? 'assessmentHistory_' + user.identifier : 'assessmentHistory_guest';
    const history = JSON.parse(localStorage.getItem(histKey) || '[]');
    const el = document.getElementById('assessmentsList');
    if (!el) return;

    const filtered = filter === 'all' ? history
        : filter === 'pass' ? history.filter(r => r.pct >= 50 && !r.autoSubmitted)
        : filter === 'fail' ? history.filter(r => r.pct < 50 && !r.autoSubmitted)
        : history.filter(r => r.autoSubmitted);

    if (!filtered.length) {
        el.innerHTML = `<div style="text-align:center;padding:20px;color:#9ca3af;">No results for this filter.</div>`;
        return;
    }
    loadAssessments(user);
}

// ── Interviews (real data — merged with assessment scores) ────────
function loadInterviews(user) {
    const el = document.getElementById('interviewsList');
    if (!el) return;

    const histKey  = user.identifier ? 'assessmentHistory_' + user.identifier : 'assessmentHistory_guest';
    const history  = JSON.parse(localStorage.getItem(histKey) || '[]');

    // Build score lookup: "jobtitle|||company" → best pct
    const scoreLookup = {};
    history.forEach(r => {
        const k = (r.jobTitle || '').toLowerCase().trim() + '|||' + (r.company || '').toLowerCase().trim();
        if (!scoreLookup[k] || r.pct > scoreLookup[k]) scoreLookup[k] = { pct: r.pct, date: r.date, correct: r.correct, wrong: r.wrong };
    });

    // Local schedule statuses
    const schedKey  = user.identifier ? 'interviewSchedule_' + user.identifier : null;
    const schedules = schedKey ? JSON.parse(localStorage.getItem(schedKey) || '{}') : {};

    if (user.identifier) {
        fetch('/api/interviews/' + encodeURIComponent(user.identifier))
            .then(r => r.json())
            .then(data => renderInterviews(el, data.interviews || [], scoreLookup, schedules))
            .catch(() => renderInterviews(el, Object.values(schedules), scoreLookup, schedules));
    } else {
        renderInterviews(el, [], scoreLookup, schedules);
    }
}

function renderInterviews(el, list, scoreLookup, schedules) {
    if (!list.length) {
        el.innerHTML = `<div style="text-align:center;padding:24px;color:#9ca3af;">
            <i class="fas fa-calendar-times" style="font-size:32px;margin-bottom:10px;display:block;"></i>
            No interviews scheduled yet.
        </div>`;
        return;
    }

    const statusColor = { scheduled:'#2563eb', confirmed:'#16a34a', pending:'#d97706', 'reschedule-req':'#d97706', cancelled:'#dc2626' };

    el.innerHTML = list.map(iv => {
        const role    = iv.role || iv.jobTitle || 'Interview';
        const company = iv.companyName || iv.company || '—';
        const date    = iv.date || iv.interviewDate || 'TBD';
        const time    = iv.time || '';
        const mode    = iv.mode || iv.assignedMode || '';
        const round   = iv.round || '';
        const meet    = iv.meetLink || iv.adminMeetLink || '';
        const sched   = schedules[role + '|||' + company] || {};
        const status  = iv.status || sched.status || 'scheduled';
        const color   = statusColor[status] || '#6b7280';

        // Linked assessment score
        const scoreKey = role.toLowerCase().trim() + '|||' + company.toLowerCase().trim();
        const score    = scoreLookup[scoreKey];
        const scoreHtml = score
            ? `<div style="margin-top:8px;background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:8px 12px;font-size:12px;color:#166534;">
                <i class="fas fa-chart-bar" style="margin-right:5px;"></i>
                <b>Assessment Score: ${score.pct}%</b>
                <span style="color:#6b7280;margin-left:8px;">${score.correct||0} correct · ${score.wrong||0} wrong</span>
                <span style="color:#9ca3af;margin-left:8px;">${new Date(score.date).toLocaleDateString('en-IN')}</span>
              </div>`
            : `<div style="margin-top:8px;background:#fef9c3;border:1px solid #fde047;border-radius:8px;padding:7px 12px;font-size:12px;color:#854d0e;">
                <i class="fas fa-exclamation-circle" style="margin-right:5px;"></i>Assessment not taken yet for this role
              </div>`;

        return `<div class="assessment-card" style="border-left:4px solid ${color};">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
                <div>
                    <h4 style="margin:0 0 2px;">${esc(role)}</h4>
                    <p style="color:#6b7280;font-size:12px;margin:0;"><i class="fas fa-building" style="margin-right:3px;"></i>${esc(company)}</p>
                </div>
                <span style="background:${color}22;color:${color};padding:3px 10px;border-radius:12px;font-size:11px;font-weight:700;white-space:nowrap;text-transform:capitalize;">${status.replace('-',' ')}</span>
            </div>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px;font-size:12px;color:#6b7280;">
                <span><i class="fas fa-calendar-alt" style="margin-right:3px;color:#2563eb;"></i>${esc(date)} ${esc(time)}</span>
                ${mode  ? `<span><i class="fas fa-video" style="margin-right:3px;color:#7c3aed;"></i>${esc(mode)}</span>` : ''}
                ${round ? `<span><i class="fas fa-layer-group" style="margin-right:3px;color:#d97706;"></i>${esc(round)}</span>` : ''}
            </div>
            ${scoreHtml}
            ${meet ? `<a href="${meet}" target="_blank" style="display:inline-block;margin-top:8px;padding:5px 12px;background:#2563eb;color:#fff;border-radius:7px;font-size:12px;font-weight:600;text-decoration:none;"><i class="fas fa-video" style="margin-right:4px;"></i>Join Meeting</a>` : ''}
        </div>`;
    }).join('');
}

// ── Profile (real data) ───────────────────────────────────────────
function loadProfile(user) {
    const el = document.getElementById('profileDetails');
    if (!el) return;

    const planKey = 'userPlan_' + (user.identifier || 'guest');
    const plan    = JSON.parse(localStorage.getItem(planKey) || 'null');
    const hasPlan = plan && Date.now() < plan.expiresAt;
    const planExp = hasPlan ? new Date(plan.expiresAt).toLocaleDateString('en-IN') : '—';

    el.innerHTML = `
        <div class="detail-row"><label>Full Name</label><span>${esc(user.fullName || '—')}</span></div>
        <div class="detail-row"><label>Email</label><span>${esc(user.identifier || '—')}</span></div>
        <div class="detail-row"><label>Mobile</label><span>${esc(user.mobile || '—')}</span></div>
        <div class="detail-row"><label>City / State</label><span>${esc([user.city, user.state].filter(Boolean).join(', ') || '—')}</span></div>
        <div class="detail-row"><label>Degree</label><span>${esc([user.degree, user.domain].filter(Boolean).join(' — ') || '—')}</span></div>
        <div class="detail-row"><label>College</label><span>${esc(user.college || '—')}</span></div>
        <div class="detail-row"><label>Experience</label><span>${esc(user.experience ? user.experience + ' year(s)' : 'Fresher')}</span></div>
        <div class="detail-row"><label>Skills</label><span>${(user.skills || []).length ? user.skills.map(s => `<span style="display:inline-block;background:#eff6ff;color:#2563eb;padding:2px 8px;border-radius:10px;font-size:12px;margin:2px;">${esc(s)}</span>`).join('') : '—'}</span></div>
        <div class="detail-row"><label>Active Plan</label><span style="color:${hasPlan ? '#16a34a' : '#9ca3af'};font-weight:600;">${hasPlan ? plan.name + ' (expires ' + planExp + ')' : 'No active plan'}</span></div>
        ${user.resumeName ? `<div class="detail-row"><label>Resume</label><span><i class="fas fa-file-pdf" style="color:#dc2626;margin-right:5px;"></i>${esc(user.resumeName)}</span></div>` : ''}
        <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
            <a href="update-profile.html" style="padding:8px 18px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;font-size:13px;font-weight:600;"><i class="fas fa-user-edit" style="margin-right:5px;"></i>Edit Profile</a>
            <a href="results.html" style="padding:8px 18px;background:#16a34a;color:#fff;border-radius:8px;text-decoration:none;font-size:13px;font-weight:600;"><i class="fas fa-chart-bar" style="margin-right:5px;"></i>Full Results</a>
            <a href="interview.html" style="padding:8px 18px;background:#7c3aed;color:#fff;border-radius:8px;text-decoration:none;font-size:13px;font-weight:600;"><i class="fas fa-calendar-check" style="margin-right:5px;"></i>My Interviews</a>
        </div>`;
}

// ── Helpers ───────────────────────────────────────────────────────
function esc(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function toggleUserMenu() {
    const d = document.getElementById('userDropdown');
    if (d) d.style.display = d.style.display === 'block' ? 'none' : 'block';
}

function logout() {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

window.onclick = function(e) {
    if (!e.target.matches('.user-menu, .user-menu *')) {
        const d = document.getElementById('userDropdown');
        if (d) d.style.display = 'none';
    }
};

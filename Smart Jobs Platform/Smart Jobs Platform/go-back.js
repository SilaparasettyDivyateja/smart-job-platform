/**
 * go-back.js
 * Smart Previous button — goes back in history or falls back to a default page.
 */

// Page-specific fallback destinations
var _pageFallbacks = {
  'interview.html':     'index.html',
  'results.html':       'index.html',
  'learning-hub.html':  'practice.html',
  'practice.html':      'index.html',
  'jobs.html':          'index.html',
  'dashboard.html':     'index.html',
  'recruiter.html':     'index.html',
  'company.html':       'jobs.html',
  'login.html':         'index.html',
  'signup.html':        'role-select.html',
  'assessment.html':    'jobs.html',
  'payment.html':       'dashboard.html',
  'update-profile.html':'dashboard.html',
  'camera_voice.html':  'assessment.html',
  'role-select.html':   'index.html'
};

function smartGoBack() {
  // If there's real browser history, use it
  if (document.referrer && document.referrer !== window.location.href) {
    window.history.back();
    return;
  }

  // Otherwise use page-specific fallback
  var page = window.location.pathname.split('/').pop() || 'index.html';
  var fallback = _pageFallbacks[page] || 'index.html';
  window.location.href = fallback;
}

// Also expose as goBack for pages that call goBack()
window.goBack = smartGoBack;

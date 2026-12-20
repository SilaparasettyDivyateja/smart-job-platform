/**
 * mobile-view.js
 * Three modes detected via URL param:
 *  ?mvchat=1  → chatbot iframe: hide everything, return
 *  ?mvframe=1 → main page inside phone frame: fix hamburger, add robot btn
 *  (none)     → desktop page: show "Mobile View" button + phone overlay
 */
(function () {

  var params = window.location.search;
  var IS_CHAT  = params.indexOf('mvchat=1')  !== -1;
  var IS_FRAME = params.indexOf('mvframe=1') !== -1;

  /* ── CHATBOT IFRAME: hide all UI, done ── */
  if (IS_CHAT) {
    var s = document.createElement('style');
    s.textContent =
      '#mvToggleBtn,#mv-chatbot-icon,#mv-desktop-btn,' +
      '.chatbot-icon,.chatbot-popup,#chatbotIcon,#chatbotPopup' +
      '{display:none!important;}';
    document.head.appendChild(s);
    return;
  }

  /* ── MAIN PAGE INSIDE PHONE FRAME ── */
  if (IS_FRAME) {

    /* force 390px viewport */
    var vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.content = 'width=390,initial-scale=1,maximum-scale=1';

    /* styles */
    var fs = document.createElement('style');
    fs.textContent =
      /* hide toggle btn + original chatbot + overlay (no nested frame) */
      '#mvToggleBtn,.chatbot-icon,.chatbot-popup,#chatbotIcon,#chatbotPopup,' +
      '#mvOverlay' +
      '{display:none!important;}' +

      /* hamburger always visible in mobile frame */
      '.hamburger{display:block!important;}' +

      /* robot button */
      '#mv-chatbot-icon{' +
        'position:fixed;bottom:20px;right:16px;' +
        'width:56px;height:56px;background:#00ff88;border-radius:50%;' +
        'display:flex;align-items:center;justify-content:center;' +
        'font-size:26px;cursor:pointer;border:none;' +
        'box-shadow:0 5px 15px rgba(0,0,0,.3);z-index:99999;' +
        'transition:transform .2s;}' +
      '#mv-chatbot-icon:hover{transform:scale(1.08);}' +

      /* desktop toggle button is inside bottom nav bar */

      /* chatbot panel */
      '#mv-chat-panel{' +
        'display:none;position:fixed;' +
        'bottom:84px;right:10px;' +
        'width:calc(100% - 20px);height:62%;' +
        'background:#121212;z-index:99998;' +
        'border-radius:14px;overflow:hidden;' +
        'box-shadow:0 8px 28px rgba(0,0,0,.5);' +
        'border:2px solid #00ff88;}' +

      /* push content above robot button — handled by bottom nav */
    document.head.appendChild(fs);

    /* ── Admin panel mobile fix: inject hamburger + slide-out sidebar ── */
    function fixAdminPanel() {
      var topbar  = document.querySelector('.topbar');
      var sidebar = document.querySelector('.sidebar');
      if (!topbar || !sidebar) return; /* not admin panel */

      /* slide sidebar off-screen */
      sidebar.style.cssText =
        'position:fixed!important;top:64px;left:-240px;' +
        'height:calc(100vh - 64px);width:230px;' +
        'z-index:9999;overflow-y:auto;' +
        'transition:left .25s ease;' +
        'background:#fff;box-shadow:4px 0 20px rgba(0,0,0,.18);';

      /* dim overlay */
      var ov = document.createElement('div');
      ov.id = 'mv-sidebar-ov';
      ov.style.cssText =
        'display:none;position:fixed;inset:0;' +
        'background:rgba(0,0,0,.45);z-index:9998;';
      document.body.appendChild(ov);

      /* hamburger button */
      var ham = document.createElement('button');
      ham.id = 'mv-admin-ham';
      ham.innerHTML = '<i class="fas fa-bars" style="font-size:20px;"></i>';
      ham.style.cssText =
        'background:none;border:none;cursor:pointer;' +
        'padding:6px 12px 6px 0;color:#1f2937;flex-shrink:0;';

      var open = false;

      function openSB() {
        open = true;
        sidebar.style.left = '0';
        ov.style.display = 'block';
        ham.innerHTML = '<i class="fas fa-times" style="font-size:20px;"></i>';
      }
      function closeSB() {
        open = false;
        sidebar.style.left = '-240px';
        ov.style.display = 'none';
        ham.innerHTML = '<i class="fas fa-bars" style="font-size:20px;"></i>';
      }

      ham.addEventListener('click', function(e) {
        e.stopPropagation();
        open ? closeSB() : openSB();
      });
      ov.addEventListener('click', closeSB);

      /* close when nav item clicked */
      sidebar.addEventListener('click', function(e) {
        if (e.target.closest('.nav-item')) setTimeout(closeSB, 200);
      });

      /* prepend hamburger to topbar */
      topbar.insertBefore(ham, topbar.firstChild);

      /* make main content full width */
      var layout = document.querySelector('.layout');
      if (layout) layout.style.cssText = 'display:block;';
      var main = document.querySelector('.main');
      if (main) main.style.cssText = 'width:100%;padding:12px;box-sizing:border-box;';
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fixAdminPanel);
    } else {
      fixAdminPanel();
    }
    /* retry after scripts finish */
    setTimeout(fixAdminPanel, 500);

    /* intercept link clicks to keep ?mvframe=1 on navigation */
    document.addEventListener('click', function (e) {
      if (e.target.closest('.hamburger')) return;
      if (e.target.tagName === 'BUTTON' && !e.target.closest('a')) return;
      var a = e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href === '#' || href.startsWith('javascript') ||
          href.startsWith('http') || href.startsWith('mailto') ||
          href.startsWith('//')) return;
      e.preventDefault();
      try {
        var u = new URL(href, window.location.href);
        u.searchParams.set('mvframe', '1');
        window.location.href = u.toString();
      } catch(err) {}
    });

    /* intercept JS href assignments via MutationObserver on location changes */
    /* Use a polling approach as a safety net */
    setInterval(function() {
      if (window.location.search.indexOf('mvframe=1') === -1 &&
          window.location.search.indexOf('mvchat=1') === -1) {
        var u = new URL(window.location.href);
        u.searchParams.set('mvframe', '1');
        window.history.replaceState(null, '', u.toString());
      }
    }, 300);
    (function() {
      var origAssign   = window.location.assign.bind(window.location);
      var origReplace  = window.location.replace.bind(window.location);
      function addParam(url) {
        try {
          var u = new URL(url, window.location.href);
          if (u.hostname === window.location.hostname) {
            u.searchParams.set('mvframe', '1');
            return u.toString();
          }
        } catch(e) {}
        return url;
      }
      /* override assign and replace */
      try {
        window.location.assign  = function(url) { origAssign(addParam(url)); };
        window.location.replace = function(url) { origReplace(addParam(url)); };
      } catch(e) {}

      /* intercept form submissions */
      document.addEventListener('submit', function(e) {
        var form = e.target;
        if (form && form.method && form.method.toLowerCase() === 'get') {
          var action = form.getAttribute('action') || '';
          if (!action.startsWith('http')) {
            try {
              var u = new URL(action || window.location.href, window.location.href);
              u.searchParams.set('mvframe', '1');
              form.action = u.toString();
            } catch(err) {}
          }
        }
      });
    })();

    /* close nav on outside click */
    document.addEventListener('click', function (e) {
      var nav = document.querySelector('.nav-links');
      var ham = document.querySelector('.hamburger');
      if (nav && ham && nav.style.display === 'flex' &&
          !nav.contains(e.target) && !ham.contains(e.target)) {
        nav.style.cssText = 'display:none!important';
        ham.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });

    function buildChatbot() {
      /* remove original chatbot elements */
      document.querySelectorAll(
        '.chatbot-icon,.chatbot-popup,#chatbotIcon,#chatbotPopup'
      ).forEach(function (el) { el.remove(); });

      /* chatbot panel */
      var panel = document.createElement('div');
      panel.id = 'mv-chat-panel';
      var iframe = document.createElement('iframe');
      iframe.src = 'AI chatbot.html?mvchat=1';
      iframe.style.cssText = 'width:100%;height:100%;border:none;display:block;';
      panel.appendChild(iframe);
      document.body.appendChild(panel);

      /* green robot button — bottom-right */
      var chatBtn = document.createElement('button');
      chatBtn.id = 'mv-chatbot-icon';
      chatBtn.innerHTML = '<i class="fas fa-robot"></i>';

      function closeChat() {
        panel.style.display = 'none';
        chatBtn.innerHTML = '<i class="fas fa-robot"></i>';
      }

      chatBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = panel.style.display === 'block';
        panel.style.display = isOpen ? 'none' : 'block';
        chatBtn.innerHTML = isOpen
          ? '<i class="fas fa-robot"></i>'
          : '<i class="fas fa-times"></i>';
      });
      document.body.appendChild(chatBtn);

      /* close chatbot on outside click only — NOT on scroll */
      document.addEventListener('click', function (e) {
        if (panel.style.display !== 'block') return;
        if (!panel.contains(e.target) && e.target !== chatBtn && !chatBtn.contains(e.target)) {
          closeChat();
        }
      });

      /* ── bottom nav bar ── */
      var bottomNav = document.createElement('div');
      bottomNav.id = 'mv-bottom-nav';
      bottomNav.innerHTML =
        '<a href="index.html" class="mv-nav-item">' +
          '<i class="fas fa-home"></i><span>Home</span>' +
        '</a>' +
        '<a href="jobs.html" class="mv-nav-item">' +
          '<i class="fas fa-briefcase"></i><span>Jobs</span>' +
        '</a>' +
        '<a href="results.html" class="mv-nav-item">' +
          '<i class="fas fa-chart-bar"></i><span>Results</span>' +
        '</a>' +
        '<a href="interview.html" class="mv-nav-item">' +
          '<i class="fas fa-calendar-check"></i><span>Interviews</span>' +
        '</a>' +
        '<a href="practice.html" class="mv-nav-item">' +
          '<i class="fas fa-book-open"></i><span>Practice</span>' +
        '</a>' +
        '<button id="mv-desktop-toggle" class="mv-nav-item" title="Desktop View">' +
          '<i class="fas fa-desktop"></i><span>Desktop</span>' +
        '</button>';

      var navStyle = document.createElement('style');
      navStyle.textContent =
        '#mv-bottom-nav{' +
          'position:fixed;bottom:0;left:0;right:0;height:58px;' +
          'background:#fff;border-top:1.5px solid #e5e7eb;' +
          'display:flex;align-items:center;justify-content:space-around;' +
          'z-index:99990;box-shadow:0 -2px 10px rgba(0,0,0,.08);}' +
        '.mv-nav-item{' +
          'display:flex;flex-direction:column;align-items:center;' +
          'gap:2px;text-decoration:none;color:#6b7280;' +
          'font-size:9px;font-weight:600;padding:6px 6px;' +
          'font-family:"Inter","Segoe UI",sans-serif;' +
          'transition:color .15s;flex:1;' +
          'background:none;border:none;cursor:pointer;}' +
        '.mv-nav-item i{font-size:17px;}' +
        '.mv-nav-item:hover,.mv-nav-item.active{color:#16a34a;}' +
        '#mv-desktop-toggle{color:#6b7280;}' +
        '#mv-desktop-toggle:hover{color:#1f2937;}' +
        /* push page content above bottom nav */
        'body{padding-bottom:64px;}' +
        /* ensure page scrolls freely */
        'html,body{overflow-y:auto!important;-webkit-overflow-scrolling:touch;}' +
        /* chatbot button above nav */
        '#mv-chatbot-icon{bottom:66px!important;}';
      document.head.appendChild(navStyle);

      /* highlight active page */
      var curPage = window.location.pathname.split('/').pop().split('?')[0] || 'index.html';
      bottomNav.querySelectorAll('.mv-nav-item[href]').forEach(function(a) {
        var page = a.getAttribute('href').split('?')[0];
        if (page === curPage) a.classList.add('active');
      });

      document.body.appendChild(bottomNav);

      /* wire desktop toggle inside nav */
      document.getElementById('mv-desktop-toggle').addEventListener('click', function(e) {
        e.stopPropagation();
        try { window.top.closeMobileView(); }
        catch (err) { window.top.location.href = '/index.html'; }
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', buildChatbot);
    } else {
      buildChatbot();
    }

    return;
  }

  /* ── DESKTOP PAGE ── */

  var ds = document.createElement('style');
  ds.textContent =
    '#mvToggleBtn{' +
      'position:fixed;bottom:24px;left:24px;z-index:99999;' +
      'display:flex;align-items:center;gap:8px;' +
      'padding:10px 18px;background:#1f2937;color:#fff;' +
      'border:none;border-radius:50px;font-size:13px;font-weight:700;' +
      'font-family:"Inter","Segoe UI",sans-serif;cursor:pointer;' +
      'box-shadow:0 4px 18px rgba(0,0,0,.35);' +
      'transition:background .2s,transform .15s;letter-spacing:.2px;}' +
    '#mvToggleBtn:hover{background:#111827;transform:translateY(-2px);}' +
    '#mvToggleBtn i{font-size:15px;}' +

    '#mvOverlay{' +
      'display:none;position:fixed;inset:0;' +
      'background:rgba(10,10,20,.85);z-index:99990;' +
      'align-items:center;justify-content:center;' +
      'backdrop-filter:blur(6px);}' +
    '#mvOverlay.active{display:flex;}' +

    /* hide desktop chatbot + toggle btn while frame open */
    'body.mv-open .chatbot-icon,' +
    'body.mv-open .chatbot-popup,' +
    'body.mv-open #chatbotIcon,' +
    'body.mv-open #chatbotPopup,' +
    'body.mv-open #mvToggleBtn' +
    '{display:none!important;}' +

    '#mvFrame{' +
      'position:relative;width:390px;height:844px;max-height:92vh;' +
      'background:#000;border-radius:48px;' +
      'box-shadow:0 0 0 10px #1a1a1a,0 0 0 12px #333,0 30px 80px rgba(0,0,0,.7);' +
      'overflow:hidden;display:flex;flex-direction:column;}' +
    '#mvFrame::before{' +
      'content:"";position:absolute;top:12px;left:50%;transform:translateX(-50%);' +
      'width:120px;height:28px;background:#000;border-radius:20px;z-index:10;}' +
    '#mvStatusBar{' +
      'height:44px;background:#fff;flex-shrink:0;z-index:5;' +
      'display:flex;align-items:center;justify-content:space-between;' +
      'padding:0 24px;font-size:12px;font-weight:700;' +
      'font-family:"Inter",sans-serif;color:#111;}' +
    '#mvStatusBar .mv-time{font-size:14px;font-weight:800;}' +
    '#mvStatusBar .mv-icons{display:flex;align-items:center;gap:5px;font-size:13px;}' +
    '#mvIframe{flex:1;width:100%;border:none;background:#fff;}' +
    '#mvHomeBar{height:28px;background:#fff;flex-shrink:0;' +
      'display:flex;align-items:center;justify-content:center;}' +
    '#mvHomeBar::after{content:"";width:120px;height:4px;background:#111;border-radius:10px;}' +
    '#mvCloseBtn{' +
      'position:absolute;top:16px;right:-56px;width:44px;height:44px;' +
      'background:rgba(255,255,255,.15);border:1.5px solid rgba(255,255,255,.25);' +
      'color:#fff;border-radius:50%;font-size:18px;cursor:pointer;' +
      'display:flex;align-items:center;justify-content:center;transition:background .2s;}' +
    '#mvCloseBtn:hover{background:rgba(255,255,255,.3);}' +
    '#mvDeviceLabel{' +
      'position:absolute;bottom:-36px;left:50%;transform:translateX(-50%);' +
      'color:rgba(255,255,255,.5);font-size:12px;' +
      'font-family:"Inter",sans-serif;white-space:nowrap;}';
  document.head.appendChild(ds);

  /* overlay */
  var overlay = document.createElement('div');
  overlay.id = 'mvOverlay';
  overlay.innerHTML =
    '<div id="mvFrame">' +
      '<div id="mvStatusBar">' +
        '<span class="mv-time" id="mvClock">9:41</span>' +
        '<div class="mv-icons">' +
          '<i class="fas fa-signal"></i>' +
          '<i class="fas fa-wifi"></i>' +
          '<i class="fas fa-battery-three-quarters"></i>' +
        '</div>' +
      '</div>' +
      '<iframe id="mvIframe" title="Mobile Preview"></iframe>' +
      '<div id="mvHomeBar"></div>' +
      '<button id="mvCloseBtn"><i class="fas fa-times"></i></button>' +
      '<div id="mvDeviceLabel">iPhone 14 Pro · 390×844</div>' +
    '</div>';
  document.body.appendChild(overlay);

  /* toggle button — only show on home page */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var isHomePage  = currentPage === 'index.html' || currentPage === '';

  var toggleBtn = document.createElement('button');
  toggleBtn.id = 'mvToggleBtn';
  toggleBtn.innerHTML = '<i class="fas fa-mobile-alt"></i> Mobile View';
  if (!isHomePage) toggleBtn.style.display = 'none';
  document.body.appendChild(toggleBtn);

  /* clock */
  function tick() {
    var now = new Date(), h = now.getHours() % 12 || 12;
    var el = document.getElementById('mvClock');
    if (el) el.textContent = h + ':' + String(now.getMinutes()).padStart(2, '0');
  }
  tick();
  setInterval(tick, 10000);

  function frameUrl() {
    var u = new URL(window.location.href);
    u.searchParams.set('mvframe', '1');
    return u.toString();
  }

  function openMobile() {
    document.getElementById('mvIframe').src = frameUrl();
    overlay.classList.add('active');
    document.body.classList.add('mv-open');
  }

  window.closeMobileView = function () {
    overlay.classList.remove('active');
    document.body.classList.remove('mv-open');
    document.getElementById('mvIframe').src = 'about:blank';
  };

  toggleBtn.addEventListener('click', openMobile);
  document.getElementById('mvCloseBtn').addEventListener('click', window.closeMobileView);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) window.closeMobileView();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.closeMobileView();
  });

})();

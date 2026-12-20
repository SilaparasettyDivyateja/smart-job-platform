// â”€â”€ Question Banks â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

// Mock questions (IT-flavoured warm-up, shown to everyone)
const mockQuestions = [
    { type:'mcq', q: "What does CPU stand for?", opts: ["Central Processing Unit","Central Program Utility","Computer Processing Unit","Core Processing Unit"], ans: 0 },
    { type:'mcq', q: "Which language runs in a web browser?", opts: ["Java","C++","JavaScript","Python"], ans: 2 },
    { type:'mcq', q: "What does HTML stand for?", opts: ["Hyper Text Markup Language","High Tech Modern Language","Home Tool Markup Language","Hyperlinks Text Markup Language"], ans: 0 },
    { type:'mcq', q: "Which data structure uses LIFO?", opts: ["Queue","Stack","Array","Tree"], ans: 1 },
    { type:'mcq', q: "What is the binary of 5?", opts: ["101","110","011","100"], ans: 0 },
    { type:'mcq', q: "Which symbol is used for comments in Python?", opts: ["//","/*","#","--"], ans: 2 },
    { type:'mcq', q: "What does RAM stand for?", opts: ["Random Access Memory","Read Access Memory","Run Access Memory","Random Array Memory"], ans: 0 },
    { type:'mcq', q: "Which tag creates a hyperlink in HTML?", opts: ["<link>","<a>","<href>","<url>"], ans: 1 },
    { type:'mcq', q: "What is 2^10?", opts: ["512","1024","2048","256"], ans: 1 },
    { type:'mcq', q: "Which company made the Java language?", opts: ["Microsoft","Apple","Sun Microsystems","IBM"], ans: 2 }
];

// â”€â”€ IT Real Assessment: 20 MCQ (technical) + 4 Coding = 24 questions â”€â”€â”€â”€â”€â”€â”€â”€â”€
const realQuestionsIT = [
    { type:'mcq', q: "What is the time complexity of binary search?", opts: ["O(n)","O(log n)","O(nÂ²)","O(1)"], ans: 1 },
    { type:'mcq', q: "Which HTTP method is used to update a resource?", opts: ["GET","POST","PUT","DELETE"], ans: 2 },
    { type:'mcq', q: "What does SQL stand for?", opts: ["Structured Query Language","Simple Query Language","Standard Query Logic","Structured Question Language"], ans: 0 },
    { type:'mcq', q: "What is a primary key in a database?", opts: ["A key that can be null","A unique identifier for a record","A foreign key reference","A duplicate key"], ans: 1 },
    { type:'mcq', q: "Which protocol is used for secure web browsing?", opts: ["HTTP","FTP","HTTPS","SMTP"], ans: 2 },
    { type:'mcq', q: "What does OOP stand for?", opts: ["Object Oriented Programming","Open Oriented Protocol","Object Output Processing","Ordered Object Programming"], ans: 0 },
    { type:'mcq', q: "Which sorting algorithm has O(n log n) average complexity?", opts: ["Bubble Sort","Selection Sort","Merge Sort","Insertion Sort"], ans: 2 },
    { type:'mcq', q: "What is a REST API?", opts: ["A database type","An architectural style for web services","A programming language","A CSS framework"], ans: 1 },
    { type:'mcq', q: "Which keyword declares a constant in JavaScript?", opts: ["var","let","const","static"], ans: 2 },
    { type:'mcq', q: "Which data structure is used for BFS?", opts: ["Stack","Queue","Tree","Graph"], ans: 1 },
    { type:'mcq', q: "What is encapsulation in OOP?", opts: ["Hiding implementation details","Inheriting from a class","Overriding methods","Creating objects"], ans: 0 },
    { type:'mcq', q: "Which loop is guaranteed to execute at least once?", opts: ["for","while","do-while","foreach"], ans: 2 },
    { type:'mcq', q: "What does DNS stand for?", opts: ["Domain Name System","Data Network Service","Dynamic Name Server","Domain Node System"], ans: 0 },
    { type:'mcq', q: "Which of these is NOT a JavaScript data type?", opts: ["String","Boolean","Float","Undefined"], ans: 2 },
    { type:'mcq', q: "What is the output of typeof null in JavaScript?", opts: ["null","undefined","object","string"], ans: 2 },
    { type:'mcq', q: "Which CSS property is used to change text color?", opts: ["font-color","text-color","color","foreground"], ans: 2 },
    { type:'mcq', q: "What does API stand for?", opts: ["Application Programming Interface","Applied Program Integration","Automated Process Interface","Application Process Integration"], ans: 0 },
    { type:'mcq', q: "Which symbol is used for single-line comments in JavaScript?", opts: ["#","//","--","/* */"], ans: 1 },
    { type:'mcq', q: "What is the default port for HTTP?", opts: ["443","8080","21","80"], ans: 3 },
    { type:'mcq', q: "Which HTML tag is used to define an internal style sheet?", opts: ["<css>","<script>","<style>","<link>"], ans: 2 },
    // Coding Q21
    {
        type:'coding', lang: "JavaScript / Python / Java / C++",
        q: "Write a function to reverse a string.",
        hint: "Input: 'hello' â†’ Output: 'olleh'",
        testCases: [
            { input: '"hello"',      expected: '"olleh"',   fn: 'reverseString', args: ['hello'] },
            { input: '"abcde"',      expected: '"edcba"',   fn: 'reverseString', args: ['abcde'] },
            { input: '"racecar"',    expected: '"racecar"', fn: 'reverseString', args: ['racecar'] },
            { input: '""',           expected: '""',        fn: 'reverseString', args: [''] },
            { input: '"JavaScript"', expected: '"tpircSavaJ"', fn: 'reverseString', args: ['JavaScript'] }
        ]
    },
    // Coding Q22
    {
        type:'coding', lang: "JavaScript / Python / Java / C++",
        q: "Write a function to check if a number is prime.",
        hint: "isPrime(7) â†’ true, isPrime(4) â†’ false",
        testCases: [
            { input: '7',  expected: 'true',  fn: 'isPrime', args: [7] },
            { input: '4',  expected: 'false', fn: 'isPrime', args: [4] },
            { input: '2',  expected: 'true',  fn: 'isPrime', args: [2] },
            { input: '1',  expected: 'false', fn: 'isPrime', args: [1] },
            { input: '13', expected: 'true',  fn: 'isPrime', args: [13] },
            { input: '25', expected: 'false', fn: 'isPrime', args: [25] }
        ]
    },
    // Coding Q23
    {
        type:'coding', lang: "JavaScript / Python / Java / C++",
        q: "Write a function to find the maximum element in an array.",
        hint: "findMax([3, 1, 9, 2]) â†’ 9",
        testCases: [
            { input: '[3, 1, 9, 2]',    expected: '9',    fn: 'findMax', args: [[3,1,9,2]] },
            { input: '[-5, -1, -3]',    expected: '-1',   fn: 'findMax', args: [[-5,-1,-3]] },
            { input: '[42]',            expected: '42',   fn: 'findMax', args: [[42]] },
            { input: '[0, 0, 0]',       expected: '0',    fn: 'findMax', args: [[0,0,0]] },
            { input: '[100, 99, 101]',  expected: '101',  fn: 'findMax', args: [[100,99,101]] }
        ]
    },
    // Coding Q24
    {
        type:'coding', lang: "JavaScript / Python / Java / C++",
        q: "Write a function to count the occurrences of each character in a string.",
        hint: "charCount('aab') â†’ {a:2, b:1}",
        testCases: [
            { input: '"aab"',   expected: '{a:2, b:1}',       fn: 'charCount', args: ['aab'] },
            { input: '"hello"', expected: '{h:1, e:1, l:2, o:1}', fn: 'charCount', args: ['hello'] },
            { input: '"aaa"',   expected: '{a:3}',             fn: 'charCount', args: ['aaa'] },
            { input: '""',      expected: '{}',                fn: 'charCount', args: [''] }
        ]
    }
];

// â”€â”€ Non-IT Real Assessment: 20 MCQ (aptitude/HR/business) + 4 Scenario = 24 â”€
const realQuestionsNonIT = [
    // Aptitude
    { type:'mcq', q: "If a train travels 240 km in 4 hours, what is its speed?", opts: ["50 km/h","60 km/h","70 km/h","80 km/h"], ans: 1 },
    { type:'mcq', q: "A product costs â‚¹800 and is sold at â‚¹1000. What is the profit percentage?", opts: ["20%","25%","15%","30%"], ans: 1 },
    { type:'mcq', q: "If 6 workers complete a task in 12 days, how many days will 9 workers take?", opts: ["6","8","9","10"], ans: 1 },
    { type:'mcq', q: "What is 15% of 400?", opts: ["50","55","60","65"], ans: 2 },
    { type:'mcq', q: "A pipe fills a tank in 6 hours. Another empties it in 12 hours. How long to fill if both are open?", opts: ["6 hrs","10 hrs","12 hrs","8 hrs"], ans: 2 },
    // Verbal / English
    { type:'mcq', q: "Choose the correct sentence:", opts: ["She don't know the answer.","She doesn't knows the answer.","She doesn't know the answer.","She not know the answer."], ans: 2 },
    { type:'mcq', q: "What is the antonym of 'Diligent'?", opts: ["Hardworking","Lazy","Careful","Sincere"], ans: 1 },
    { type:'mcq', q: "Which word is a synonym of 'Eloquent'?", opts: ["Silent","Fluent","Confused","Rude"], ans: 1 },
    // HR / Behavioural
    { type:'mcq', q: "What does KPI stand for in a business context?", opts: ["Key Performance Indicator","Key Process Integration","Knowledge Performance Index","Key Product Insight"], ans: 0 },
    { type:'mcq', q: "Which management style involves employees in decision-making?", opts: ["Autocratic","Laissez-faire","Democratic","Transactional"], ans: 2 },
    { type:'mcq', q: "What is the primary purpose of an appraisal system?", opts: ["Increase workload","Evaluate and improve employee performance","Reduce salaries","Assign new roles"], ans: 1 },
    { type:'mcq', q: "Which of the following best describes 'attrition' in HR?", opts: ["Hiring new employees","Reduction in workforce through resignation or retirement","Promoting employees","Training programs"], ans: 1 },
    // Business / Finance
    { type:'mcq', q: "What does ROI stand for?", opts: ["Return on Investment","Rate of Interest","Revenue on Income","Return on Inventory"], ans: 0 },
    { type:'mcq', q: "Which financial statement shows a company's revenues and expenses?", opts: ["Balance Sheet","Cash Flow Statement","Income Statement","Equity Statement"], ans: 2 },
    { type:'mcq', q: "What is 'working capital'?", opts: ["Total assets minus total liabilities","Current assets minus current liabilities","Fixed assets minus depreciation","Revenue minus expenses"], ans: 1 },
    { type:'mcq', q: "Which of these is an example of a fixed cost?", opts: ["Raw materials","Sales commission","Office rent","Packaging costs"], ans: 2 },
    // Marketing / Operations
    { type:'mcq', q: "What does CRM stand for?", opts: ["Customer Relationship Management","Cost Reduction Method","Corporate Resource Management","Customer Retention Model"], ans: 0 },
    { type:'mcq', q: "Which of the 4 Ps of marketing refers to distribution channels?", opts: ["Product","Price","Place","Promotion"], ans: 2 },
    { type:'mcq', q: "What is the purpose of a SWOT analysis?", opts: ["Financial forecasting","Evaluating strengths, weaknesses, opportunities and threats","Measuring employee performance","Setting sales targets"], ans: 1 },
    { type:'mcq', q: "Which term describes the process of improving business processes to reduce waste?", opts: ["Outsourcing","Lean Management","Benchmarking","Diversification"], ans: 1 },
    // Written Q21 â€” Email Writing
    {
        type: 'written',
        subtype: 'email',
        q: "You are a customer support executive. A client is angry about a delayed order. Write a professional response email addressing their concern and offering a resolution.",
        hint: "Include: subject line, greeting, acknowledgement, apology, brief reason, resolution offered, polite closing.",
        wordLimit: 200
    },
    // Written Q22 â€” Report / Action Plan
    {
        type: 'written',
        subtype: 'report',
        q: "Your team missed a project deadline due to unclear requirements. As the team lead, write a brief incident report and action plan to your manager.",
        hint: "Cover: what happened, root cause, immediate steps taken, preventive measures for the future.",
        wordLimit: 250
    },
    // Written Q23 â€” Memo
    {
        type: 'written',
        subtype: 'memo',
        q: "You notice a colleague is consistently underperforming and affecting team morale. Write an internal memo to HR outlining the situation and requesting support.",
        hint: "Include: To/From/Date/Subject header, description of issue, impact on team, requested HR action.",
        wordLimit: 200
    },
    // Written Q24 â€” Business Proposal
    {
        type: 'written',
        subtype: 'proposal',
        q: "Your company wants to launch a new product in a competitive market. Write a brief go-to-market proposal for your marketing team.",
        hint: "Include: product overview, target audience, pricing strategy, marketing channels, success metrics.",
        wordLimit: 300
    }
];

// Active question set â€” set in beginRealAfterSetup() based on job type
var realQuestions = realQuestionsIT;

// â”€â”€ State â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

var camStream = null;
var mockAnswers = {}, realAnswers = {}, realMarked = new Set();
var mockIdx = 0, realIdx = 0;
var mockTimerSec = 600, realTimerSec = 1800;
var mockInterval, realInterval;

// â”€â”€ Init â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

window.addEventListener('DOMContentLoaded', function() {
    var assessment = JSON.parse(localStorage.getItem('currentAssessment') || '{}');

    // If this assessment was auto-submitted, block re-entry on refresh
    var asKey = 'autoSubmitted_' + (assessment.jobTitle || '') + '_' + (assessment.company || '');
    if (localStorage.getItem(asKey)) {
        window.location.replace('index.html');
        return;
    }

    // Inject registered photo into both monitor bars
    var userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (userData.photoData) {
        ['Mock', 'Real'].forEach(function(suffix) {
            var wrap = document.getElementById('regPhoto' + suffix);
            var img  = document.getElementById('regPhotoImg' + suffix);
            if (wrap && img) {
                img.src = userData.photoData;
                wrap.style.display = 'flex';
            }
        });
    }

    var jobTitle = document.getElementById('jobTitleText');
    var companyEl = document.getElementById('companyText');
    if (jobTitle) jobTitle.textContent = assessment.jobTitle || 'General';
    if (companyEl) companyEl.textContent = assessment.company || 'Hexinone';

    var isNonIT = (assessment.type === 'Non-IT');

    // Hide coding section items on instruction pages for Non-IT jobs
    var instrCoding     = document.getElementById('instrCodingItem');
    var realInstrCoding = document.getElementById('realInstrCodingItem');
    var instrWritten     = document.getElementById('instrWrittenItem');
    var realInstrWritten = document.getElementById('realInstrWrittenItem');
    if (isNonIT) {
        if (instrCoding)      instrCoding.style.display      = 'none';
        if (realInstrCoding)  realInstrCoding.style.display  = 'none';
        if (instrWritten)     instrWritten.style.display     = 'list-item';
        if (realInstrWritten) realInstrWritten.style.display = 'list-item';
    }

    // Update instruction counts
    var totalEl = document.querySelector('.instr-list .total-q');
    if (totalEl) totalEl.textContent = isNonIT ? '20' : '24';

    // Run tab gate â€” hides instructions if other tabs are open
    _runTabGate();
});

// â”€â”€ Page helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function showPage(id) {
    document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
    var el = document.getElementById(id);
    if (el) { el.classList.add('active'); }
    window.scrollTo(0, 0);
}

// â”€â”€ Tab registry â€” track open tabs via localStorage â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
var TAB_KEY = 'hexinone_open_tabs';
var TAB_ID  = 'tab_' + Date.now() + '_' + Math.random().toString(36).slice(2);

function registerTab() {
    var tabs = JSON.parse(localStorage.getItem(TAB_KEY) || '{}');
    tabs[TAB_ID] = Date.now();
    localStorage.setItem(TAB_KEY, JSON.stringify(tabs));
}

function unregisterTab() {
    var tabs = JSON.parse(localStorage.getItem(TAB_KEY) || '{}');
    delete tabs[TAB_ID];
    localStorage.setItem(TAB_KEY, JSON.stringify(tabs));
}

function getOpenTabCount() {
    // Prune stale tabs (older than 10s — heartbeat keeps them fresh)
    // Exclude THIS tab from the count — only count OTHER open tabs
    var tabs = JSON.parse(localStorage.getItem(TAB_KEY) || '{}');
    var now  = Date.now();
    var active = {};
    Object.keys(tabs).forEach(function(id) {
        if (id !== TAB_ID && now - tabs[id] < 10000) active[id] = tabs[id];
    });
    localStorage.setItem(TAB_KEY, JSON.stringify(active));
    return Object.keys(active).length;
}


// Heartbeat â€” keep this tab's timestamp fresh every 3s
registerTab();
setInterval(function() { registerTab(); }, 3000);
window.addEventListener('beforeunload', unregisterTab);
window.addEventListener('pagehide',     unregisterTab);

// â”€â”€ Tab warning before start â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

var tabWarnTimer    = null;
var tabCheckInterval = null;

function checkTabsBeforeStart() {
    showCameraSetup();
}

function startCountdownAndChecklist() {
    clearInterval(tabWarnTimer);
    document.getElementById('twCountdownWrap').style.display = 'block';
    document.getElementById('twTabWarning').style.display = 'none';
    document.getElementById('twProceedBtn').disabled = false;
    document.getElementById('twProceedBtn').style.background = '#2563eb';
    document.getElementById('twProceedBtn').innerHTML = "I'm Ready, Start";

    // Animate checklist items
    setTimeout(function() { markCheck('twCheck1'); }, 600);
    setTimeout(function() { markCheck('twCheck2'); }, 1200);
    setTimeout(function() { markCheck('twCheck3'); }, 1800);

    // 5-second countdown then auto-proceed
    var count = 5;
    document.getElementById('twCountdown').textContent = count;
    tabWarnTimer = setInterval(function() {
        if (document.hidden) return;
        // Re-check tabs on every tick â€” block if another tab opened
        if (getOpenTabCount() > 1) {
            clearInterval(tabWarnTimer);
            resetTabChecklist();
            showTabStillOpenWarning();
            startTabPolling();
            return;
        }
        count--;
        document.getElementById('twCountdown').textContent = count;
        if (count <= 0) {
            clearInterval(tabWarnTimer);
            stopTabPolling();
            cleanupTabModal();
            proceedToAssessment();
        }
    }, 1000);
}

// Poll for other tabs closing so we can re-enable the button
function startTabPolling() {
    stopTabPolling();
    tabCheckInterval = setInterval(function() {
        if (getOpenTabCount() <= 1 && !document.hidden) {
            stopTabPolling();
            resetTabChecklist();
            startCountdownAndChecklist();
        }
    }, 1000);
}

function stopTabPolling() {
    if (tabCheckInterval) { clearInterval(tabCheckInterval); tabCheckInterval = null; }
}

function onTabSwitchDuringModal() {
    if (document.hidden) {
        clearInterval(tabWarnTimer);
        resetTabChecklist();
        showTabStillOpenWarning();
        startTabPolling();
    } else {
        // User came back â€” check if other tabs still open
        if (getOpenTabCount() > 1) {
            showTabStillOpenWarning();
            startTabPolling();
            return;
        }
        resetTabChecklist();
        startCountdownAndChecklist();
    }
}

function showTabStillOpenWarning() {
    document.getElementById('twCountdownWrap').style.display = 'none';
    document.getElementById('twTabWarning').style.display = 'flex';
    document.getElementById('twProceedBtn').disabled = false;
    document.getElementById('twProceedBtn').style.background = '#dc2626';
    document.getElementById('twProceedBtn').innerHTML = 'Start Anyway';
    document.getElementById('twProceedBtn').onclick = function() {
        stopTabPolling();
        cleanupTabModal();
        proceedToAssessment();
    };
}

function resetTabChecklist() {
    ['twCheck1','twCheck2','twCheck3'].forEach(function(id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.querySelector('i').className = 'fas fa-circle-notch fa-spin';
        el.querySelector('i').style.color = '#d97706';
        el.style.color = '#374151';
    });
}

function cleanupTabModal() {
    document.removeEventListener('visibilitychange', onTabSwitchDuringModal);
    stopTabPolling();
    document.getElementById('tabWarnOverlay').style.display = 'none';
}

function markCheck(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.querySelector('i').className = 'fas fa-check-circle';
    el.querySelector('i').style.color = '#16a34a';
    el.style.color = '#16a34a';
}

function dismissTabWarn() {
    clearInterval(tabWarnTimer);
    stopTabPolling();
    cleanupTabModal();
}

function proceedToAssessment() {
    clearInterval(tabWarnTimer);
    stopTabPolling();
    cleanupTabModal();
    showCameraSetup();
}

// â”€â”€ Camera Setup â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function showCameraSetup() {
    showPage('pageSetup');
    // Reset step 1
    document.getElementById('setupStep1').style.display = 'block';
    document.getElementById('setupStep2').style.display = 'none';
    document.getElementById('startAssessBtn').style.display = 'none';
    document.getElementById('startPermBtn').style.display = 'block';
    document.getElementById('startPermBtn').innerHTML = '<i class="fas fa-lock-open"></i> Allow Camera';
    document.getElementById('btnCapturePhoto').style.display = 'none';
    document.getElementById('btnRetakePhoto').style.display = 'none';
    document.getElementById('btnGoToVoice').style.display = 'none';
    document.getElementById('camStatus').className = 'status-badge pending';
    document.getElementById('camStatus').innerHTML = '<i class="fas fa-spinner fa-spin"></i> Waiting...';
    document.getElementById('captureStatus').className = 'status-badge pending';
    document.getElementById('captureStatus').innerHTML = '<i class="fas fa-spinner fa-spin"></i> Not captured';
    document.getElementById('capturePreviewImg').style.display = 'none';
    document.getElementById('capturePreviewPlaceholder').style.display = 'block';
    // Reset step 2
    document.getElementById('micStatus').className = 'status-badge pending';
    document.getElementById('micStatus').innerHTML = '<i class="fas fa-spinner fa-spin"></i> Waiting...';
    document.getElementById('voicePlayback').style.display = 'none';
    document.getElementById('btnStopVoice').disabled = true;
    document.getElementById('btnStopVoice').style.opacity = '0.4';
    // Reset step indicators
    document.getElementById('stepNum2').style.background = '#e5e7eb';
    document.getElementById('stepNum2').style.color = '#9ca3af';
    document.getElementById('stepLabel2').style.color = '#9ca3af';
}

function requestPermissions() {
    document.getElementById('startPermBtn').style.display = 'none';
    document.getElementById('camStatus').innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';

    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(function(stream) {
            camStream = stream;
            var video = document.getElementById('setupVideo');
            video.srcObject = stream;
            video.onloadedmetadata = function() {
                document.getElementById('camStatus').className = 'status-badge ok';
                document.getElementById('camStatus').innerHTML = '<i class="fas fa-check"></i> Camera Ready';
                document.getElementById('btnCapturePhoto').style.display = 'block';
                startFaceOverlay();
            };

            // Store analyser for mic visualizer
            var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            var analyser = audioCtx.createAnalyser();
            audioCtx.createMediaStreamSource(stream).connect(analyser);
            analyser.fftSize = 256;
            window._setupAnalyser = analyser;
        })
        .catch(function() {
            document.getElementById('camStatus').className = 'status-badge err';
            document.getElementById('camStatus').innerHTML = '<i class="fas fa-times"></i> Camera Denied';
            var permBtn = document.getElementById('startPermBtn');
            permBtn.style.display = 'block';
            permBtn.innerHTML = '<i class="fas fa-redo"></i> Retry';
        });
}

var _faceOverlayActive = false;
var _lastDetections    = [];
var _scanLineY         = 0;
var _scanDir           = 1;

function startFaceOverlay() {
    _faceOverlayActive = true;
    _lastDetections    = [];

    var video      = document.getElementById('setupVideo');
    var canvas     = document.getElementById('liveFeedCanvas');
    var ctx        = canvas.getContext('2d');
    var captureBtn = document.getElementById('btnCapturePhoto');

    var useFaceDetector = ('FaceDetector' in window);
    var detector = useFaceDetector ? new FaceDetector({ fastMode: true, maxDetectedFaces: 5 }) : null;

    // ── Render loop: 60fps — draws video + scan line + bounding boxes ──
    function renderLoop() {
        if (!_faceOverlayActive) return;
        requestAnimationFrame(renderLoop);

        if (video.readyState < 2) return;
        var vw = video.videoWidth, vh = video.videoHeight;
        if (!vw || !vh) return;

        canvas.width  = vw;
        canvas.height = vh;

        // 1. Draw mirrored video
        ctx.save();
        ctx.translate(vw, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, vw, vh);
        ctx.restore();

        // 2. Scanning line animation
        _scanLineY += _scanDir * 3;
        if (_scanLineY >= vh) { _scanLineY = vh; _scanDir = -1; }
        if (_scanLineY <= 0)  { _scanLineY = 0;  _scanDir =  1; }

        var grad = ctx.createLinearGradient(0, _scanLineY - 20, 0, _scanLineY + 20);
        grad.addColorStop(0,   'rgba(34,197,94,0)');
        grad.addColorStop(0.5, 'rgba(34,197,94,0.6)');
        grad.addColorStop(1,   'rgba(34,197,94,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, _scanLineY - 20, vw, 40);

        // 3. Bounding boxes
        _lastDetections.forEach(function(det, i) {
            var b  = det.boundingBox || det.box;
            if (!b) return;
            // Mirror X since video is mirrored
            var mx = vw - b.x - b.width;
            var cs = Math.min(b.width, b.height) * 0.22;
            var multi = _lastDetections.length > 1;
            var col   = multi ? '#ef4444' : '#22c55e';

            ctx.fillStyle = multi ? 'rgba(239,68,68,0.12)' : 'rgba(34,197,94,0.08)';
            ctx.fillRect(mx, b.y, b.width, b.height);

            ctx.strokeStyle = col;
            ctx.lineWidth   = 3;
            ctx.lineJoin    = 'round';
            ctx.beginPath();
            ctx.moveTo(mx,              b.y + cs);             ctx.lineTo(mx,            b.y);             ctx.lineTo(mx + cs,           b.y);
            ctx.moveTo(mx + b.width-cs, b.y);                  ctx.lineTo(mx + b.width,  b.y);             ctx.lineTo(mx + b.width,      b.y + cs);
            ctx.moveTo(mx + b.width,    b.y + b.height - cs);  ctx.lineTo(mx + b.width,  b.y + b.height);  ctx.lineTo(mx + b.width - cs, b.y + b.height);
            ctx.moveTo(mx + cs,         b.y + b.height);       ctx.lineTo(mx,            b.y + b.height);  ctx.lineTo(mx,                b.y + b.height - cs);
            ctx.stroke();

            if (multi) {
                ctx.fillStyle = '#ef4444';
                ctx.font = 'bold 12px sans-serif';
                ctx.fillText('Face ' + (i+1), mx + 4, b.y > 16 ? b.y - 5 : b.y + 14);
            }
        });
    }
    renderLoop();

    // ── Detection loop: every 400ms ──
    function detectLoop() {
        if (!_faceOverlayActive) return;
        if (video.readyState < 2) { setTimeout(detectLoop, 200); return; }

        var warnMulti = document.getElementById('warnMultiFace');
        var warnNone  = document.getElementById('warnNoFace');
        var warnBg    = document.getElementById('warnBackground');

        function applyResults(faces) {
            _lastDetections = faces;
            warnMulti.style.display = 'none';
            warnNone.style.display  = 'none';

            var bgBright = checkBackgroundBrightness(video);
            warnBg.style.display = bgBright ? 'none' : 'flex';

            if (faces.length === 0) {
                warnNone.style.display = 'flex';
                document.getElementById('camStatus').className = 'status-badge err';
                document.getElementById('camStatus').innerHTML = '<i class="fas fa-times-circle"></i> No face detected';
                captureBtn.disabled = true; captureBtn.style.opacity = '0.4';
            } else if (faces.length > 1) {
                warnMulti.style.display = 'flex';
                document.getElementById('camStatus').className = 'status-badge err';
                document.getElementById('camStatus').innerHTML = '<i class="fas fa-exclamation-triangle"></i> Only 1 face allowed';
                captureBtn.disabled = true; captureBtn.style.opacity = '0.4';
            } else if (!bgBright) {
                document.getElementById('camStatus').className = 'status-badge err';
                document.getElementById('camStatus').innerHTML = '<i class="fas fa-exclamation-triangle"></i> Use plain white background';
                captureBtn.disabled = true; captureBtn.style.opacity = '0.4';
            } else {
                document.getElementById('camStatus').className = 'status-badge ok';
                document.getElementById('camStatus').innerHTML = '<i class="fas fa-check"></i> Face Detected';
                captureBtn.disabled = false; captureBtn.style.opacity = '1';
            }
            setTimeout(detectLoop, 400);
        }

        if (detector) {
            detector.detect(video)
                .then(applyResults)
                .catch(function() { applyResults([]); setTimeout(detectLoop, 600); });
        } else {
            // face-api.js fallback
            if (typeof faceapi !== 'undefined' && faceapi.nets && faceapi.nets.tinyFaceDetector.isLoaded) {
                var opts = new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.4 });
                faceapi.detectAllFaces(video, opts)
                    .then(function(dets) {
                        applyResults(dets.map(function(d) {
                            return { boundingBox: d.box, box: d.box };
                        }));
                    })
                    .catch(function() { applyResults([]); });
            } else if (typeof faceapi !== 'undefined') {
                // Load models then retry
                var MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';
                faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL)
                    .then(function() { setTimeout(detectLoop, 100); })
                    .catch(function() {
                        // No detection available — just allow capture
                        captureBtn.disabled = false; captureBtn.style.opacity = '1';
                        document.getElementById('camStatus').className = 'status-badge ok';
                        document.getElementById('camStatus').innerHTML = '<i class="fas fa-check"></i> Camera Ready';
                    });
            } else {
                captureBtn.disabled = false; captureBtn.style.opacity = '1';
            }
        }
    }
    detectLoop();
}

// Samples corner regions of the video to estimate if background is bright/white
function checkBackgroundBrightness(video) {
    if (video.readyState < 2 || !video.videoWidth) return true;
    var s = 40;
    var tmp = document.createElement('canvas');
    tmp.width = video.videoWidth; tmp.height = video.videoHeight;
    var tc = tmp.getContext('2d');
    tc.drawImage(video, 0, 0);
    var vw = tmp.width, vh = tmp.height;
    var corners = [
        tc.getImageData(0,      0,      s, s),
        tc.getImageData(vw - s, 0,      s, s),
        tc.getImageData(0,      vh - s, s, s),
        tc.getImageData(vw - s, vh - s, s, s)
    ];
    var total = 0, count = 0;
    corners.forEach(function(d) {
        for (var i = 0; i < d.data.length; i += 4) {
            total += 0.299 * d.data[i] + 0.587 * d.data[i+1] + 0.114 * d.data[i+2];
            count++;
        }
    });
    return (total / count) >= 160; // 160+/255 = light/white
}

function captureSetupPhoto() {
    var video       = document.getElementById('setupVideo');
    var feedCanvas  = document.getElementById('liveFeedCanvas');
    var canvas      = document.getElementById('setupCaptureCanvas');
    var img         = document.getElementById('capturePreviewImg');
    var placeholder = document.getElementById('capturePreviewPlaceholder');

    var vw = video.videoWidth  || feedCanvas.width  || 640;
    var vh = video.videoHeight || feedCanvas.height || 480;

    canvas.width  = vw;
    canvas.height = vh;
    var ctx = canvas.getContext('2d');

    if (feedCanvas.width > 0 && feedCanvas.height > 0) {
        ctx.drawImage(feedCanvas, 0, 0, vw, vh);
    } else {
        ctx.save();
        ctx.translate(vw, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, vw, vh);
        ctx.restore();
    }

    // ── Replace background with plain white using face bounding box ──
    try {
        var imageData = ctx.getImageData(0, 0, vw, vh);
        var data = imageData.data;

        // Determine face region from last detections
        var faceX = vw * 0.15, faceY = vh * 0.02;
        var faceW = vw * 0.7,  faceH = vh * 0.96;

        if (_lastDetections && _lastDetections.length > 0) {
            var bb = _lastDetections[0].boundingBox || _lastDetections[0].box;
            if (bb) {
                // Video is mirrored — mirror the X coordinate back
                var mirroredX = vw - bb.x - bb.width;
                // Expand box generously to include hair and shoulders
                var padX = bb.width  * 0.5;
                var padY = bb.height * 0.6;
                faceX = Math.max(0, mirroredX - padX);
                faceY = Math.max(0, bb.y - padY);
                faceW = Math.min(vw - faceX, bb.width  + padX * 2);
                faceH = Math.min(vh - faceY, bb.height + padY * 2);
            }
        }

        var faceRight  = faceX + faceW;
        var faceBottom = faceY + faceH;

        for (var py = 0; py < vh; py++) {
            for (var px = 0; px < vw; px++) {
                if (px < faceX || px > faceRight || py < faceY || py > faceBottom) {
                    var idx = (py * vw + px) * 4;
                    data[idx]     = 255;
                    data[idx + 1] = 255;
                    data[idx + 2] = 255;
                }
            }
        }
        ctx.putImageData(imageData, 0, 0);
    } catch(e) {
        console.warn('[Capture] Background replace failed:', e);
    }

    var dataURL = canvas.toDataURL('image/jpeg', 0.92);
    img.src = dataURL;
    img.style.display = 'block';
    placeholder.style.display = 'none';

    sessionStorage.setItem('examLivePhoto', dataURL);
    try {
        ['Mock','Real'].forEach(function(s) {
            var imgEl = document.getElementById('regPhotoImg' + s);
            if (imgEl) imgEl.src = dataURL;
            var wrap = document.getElementById('regPhoto' + s);
            if (wrap) wrap.style.display = 'flex';
        });
    } catch(e) {}

    _faceOverlayActive = false;
    _lastDetections = [];
    ['warnMultiFace','warnNoFace','warnBackground'].forEach(function(id) {
        document.getElementById(id).style.display = 'none';
    });

    document.getElementById('captureStatus').className = 'status-badge ok';
    document.getElementById('captureStatus').innerHTML = '<i class="fas fa-check"></i> Photo Captured';
    document.getElementById('btnCapturePhoto').style.display = 'none';
    document.getElementById('btnRetakePhoto').style.display = 'block';
    document.getElementById('btnGoToVoice').style.display = 'block';
}

function retakeSetupPhoto() {
    document.getElementById('capturePreviewImg').style.display = 'none';
    document.getElementById('capturePreviewPlaceholder').style.display = 'block';
    document.getElementById('captureStatus').className = 'status-badge pending';
    document.getElementById('captureStatus').innerHTML = '<i class="fas fa-spinner fa-spin"></i> Not captured';
    document.getElementById('btnRetakePhoto').style.display = 'none';
    document.getElementById('btnGoToVoice').style.display = 'none';
    document.getElementById('btnCapturePhoto').style.display = 'block';
    // Restart face overlay
    startFaceOverlay();
}

function goToVoiceStep() {
    document.getElementById('setupStep1').style.display = 'none';
    document.getElementById('setupStep2').style.display = 'block';
    // Activate step 2 indicator
    document.getElementById('stepNum2').style.background = '#2563eb';
    document.getElementById('stepNum2').style.color = '#fff';
    document.getElementById('stepLabel2').style.color = '#2563eb';
    // Start mic visualizer
    startMicVisualizer();
}

function startMicVisualizer() {
    var analyser = window._setupAnalyser;
    if (!analyser) return;
    var canvas = document.getElementById('micCanvas');
    var ctx    = canvas.getContext('2d');
    analyser.fftSize = 2048;
    var bufLen  = analyser.fftSize;
    var dataArr = new Float32Array(bufLen);

    function draw() {
        if (!window._micVizActive) return;
        requestAnimationFrame(draw);
        analyser.getFloatTimeDomainData(dataArr);

        var w = canvas.width, h = canvas.height;
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(0, 0, w, h);

        // Single waveform line
        ctx.lineWidth   = 2;
        ctx.strokeStyle = '#22c55e';
        ctx.shadowColor = '#22c55e';
        ctx.shadowBlur  = 6;
        ctx.beginPath();
        var sliceW = w / bufLen;
        var x = 0;
        for (var i = 0; i < bufLen; i++) {
            var v = dataArr[i]; // -1 to 1
            var y = (v * h * 0.8) / 2 + h / 2;
            if (i === 0) ctx.moveTo(x, y);
            else         ctx.lineTo(x, y);
            x += sliceW;
        }
        ctx.lineTo(w, h / 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
    }
    window._micVizActive = true;
    draw();
}

var _mediaRecorder = null;
var _voiceChunks   = [];
var _voiceTimerInterval = null;
var _voiceSeconds  = 0;
var VOICE_MAX_SEC  = 8;

function startVoiceRecord() {
    if (!camStream) return;
    _voiceChunks = [];
    var audioTracks = camStream.getAudioTracks();
    if (!audioTracks.length) return;
    var audioStream = new MediaStream(audioTracks);
    _mediaRecorder = new MediaRecorder(audioStream);
    _mediaRecorder.ondataavailable = function(e) { if (e.data.size > 0) _voiceChunks.push(e.data); };
    _mediaRecorder.onstop = function() {
        clearInterval(_voiceTimerInterval);
        var blob = new Blob(_voiceChunks, { type: 'audio/webm' });
        var url  = URL.createObjectURL(blob);
        var audio = document.getElementById('voicePlayback');
        audio.src = url;
        audio.style.display = 'block';
        document.getElementById('micStatus').className = 'status-badge ok';
        document.getElementById('micStatus').innerHTML = '<i class="fas fa-check"></i> Voice Recorded';
        document.getElementById('voiceTimer').style.display = 'none';
        document.getElementById('btnStartVoice').innerHTML = '<i class="fas fa-redo"></i> Re-record';
        document.getElementById('btnStopVoice').disabled = true;
        document.getElementById('btnStopVoice').style.opacity = '0.4';
        var btn = document.getElementById('startAssessBtn');
        btn.style.display = 'block';
        btn.onclick = startMockAssessment;
    };
    _mediaRecorder.start();

    // Timer — max 8 seconds
    _voiceSeconds = 0;
    document.getElementById('voiceTimer').style.display = 'inline-flex';
    document.getElementById('voiceTimerText').textContent = '0:00';
    _voiceTimerInterval = setInterval(function() {
        _voiceSeconds++;
        var s = _voiceSeconds % 60;
        document.getElementById('voiceTimerText').textContent = '0:' + (s < 10 ? '0' : '') + s;
        if (_voiceSeconds >= VOICE_MAX_SEC) stopVoiceRecord();
    }, 1000);

    document.getElementById('micStatus').className = 'status-badge pending';
    document.getElementById('micStatus').innerHTML = '<span style="color:#dc2626;"><i class="fas fa-circle" style="animation:blink 1s infinite;margin-right:4px;"></i>Recording...</span>';
    document.getElementById('btnStopVoice').disabled = false;
    document.getElementById('btnStopVoice').style.opacity = '1';
    document.getElementById('voicePlayback').style.display = 'none';
    document.getElementById('startAssessBtn').style.display = 'none';
}

function stopVoiceRecord() {
    if (_mediaRecorder && _mediaRecorder.state !== 'inactive') {
        _mediaRecorder.stop();
    }
}

function attachMonitor(videoId) {
    var v = document.getElementById(videoId);
    if (camStream && v) v.srcObject = camStream;
}

// â”€â”€ Mock Assessment â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function startMockAssessment() {
    mockAnswers = {}; mockIdx = 0;
    mockAssessmentActive = true;
    proctorWarnCount = 0;
    showPage('pageMock');
    attachMonitor('monitorVideoMock');
    document.getElementById('mockQTotal').textContent = mockQuestions.length;
    buildPalette('mockPalette', mockQuestions.length, mockIdx, mockAnswers, new Set(), loadMockQ);
    loadMockQ(0);
    startMockTimer();
    startFaceMatch();
}

function startMockTimer() {
    mockTimerSec = 600; clearInterval(mockInterval);
    mockInterval = setInterval(function() {
        mockTimerSec--;
        updateTimerDisplay('mockTimerText', 'mockTimer', mockTimerSec);
        if (mockTimerSec <= 0) { clearInterval(mockInterval); finishMock(); }
    }, 1000);
}

function loadMockQ(idx) {
    mockIdx = idx;
    var q = mockQuestions[idx];
    document.getElementById('mockQNum').textContent = idx + 1;
    document.getElementById('mockQText').textContent = q.q;
    renderOptions('mockOptions', q.opts, mockAnswers[idx], function(val) {
        mockAnswers[idx] = val;
        buildPalette('mockPalette', mockQuestions.length, mockIdx, mockAnswers, new Set(), loadMockQ);
    });
    document.getElementById('mockPrevBtn').disabled = (idx === 0);
    document.getElementById('mockNextBtn').textContent = (idx === mockQuestions.length - 1) ? 'Submit' : 'Next';
    buildPalette('mockPalette', mockQuestions.length, mockIdx, mockAnswers, new Set(), loadMockQ);
}

function mockNext()  { if (mockIdx < mockQuestions.length - 1) loadMockQ(mockIdx + 1); else finishMock(); }
function mockPrev()  { if (mockIdx > 0) loadMockQ(mockIdx - 1); }
function mockClear() { delete mockAnswers[mockIdx]; loadMockQ(mockIdx); }
function finishMock() {
    clearInterval(mockInterval);
    mockAssessmentActive = false;
    stopFaceMatch();
    var banner = document.getElementById('proctorTopBanner');
    if (banner) banner.style.display = 'none';
    var userData = JSON.parse(localStorage.getItem('user') || '{}');
    var name = userData.fullName || userData.name || 'Candidate';
    var el = document.getElementById('sampleCompleteName');
    if (el) el.textContent = name + ',';
    showPage('pageRealInstructions');
}

// â”€â”€ Real Assessment â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

// Split questions into MCQ and Coding arrays with their original indices
var mcqQuestions    = [];  // { origIdx, q }
var codingQuestions = [];  // { origIdx, q }
var writtenQuestions = []; // { origIdx, q }
var mcqIdx    = 0;
var codingIdx = 0;
var writtenIdx = 0;
var activeSection = 'mcq'; // 'mcq' | 'coding' | 'written'
var realAssessmentActive = false; // true only while real exam is running
var mockAssessmentActive = false; // true only while mock exam is running

// â”€â”€ Auto-submit on tab switch / navigation away â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

document.addEventListener('visibilitychange', function() {
    if (document.hidden && realAssessmentActive) {
        triggerAutoSubmit('Tab switch detected');
    }
});

window.addEventListener('blur', function() {
    if (realAssessmentActive) {
        triggerAutoSubmit('Window focus lost');
    }
});

window.addEventListener('beforeunload', function(e) {
    if (realAssessmentActive) {
        // Mark as auto-submitted so refresh can't re-open the assessment
        var _as = JSON.parse(localStorage.getItem('currentAssessment') || '{}');
        var _asKey = 'autoSubmitted_' + (_as.jobTitle || '') + '_' + (_as.company || '');
        localStorage.setItem(_asKey, '1');

        // Try to auto-submit synchronously before page unloads
        realAssessmentActive = false;
        clearInterval(realInterval);
        stopVoiceTimer();
        stopCamera();
        // Can't show UI here, but save what we have
        e.preventDefault();
        e.returnValue = 'Your assessment will be auto-submitted if you leave.';
    }
});

function triggerAutoSubmit(reason) {
    if (!realAssessmentActive) return;
    realAssessmentActive = false;

    // Stop timers immediately
    clearInterval(realInterval);
    stopVoiceTimer();
    stopFaceMatch();
    if (_headMoveInterval) { clearInterval(_headMoveInterval); _headMoveInterval = null; }

    // Mark this assessment as auto-submitted so refresh can't re-open it
    var _as = JSON.parse(localStorage.getItem('currentAssessment') || '{}');
    var _asKey = 'autoSubmitted_' + (_as.jobTitle || '') + '_' + (_as.company || '');
    localStorage.setItem(_asKey, '1');

    // â”€â”€ Save history IMMEDIATELY (don't wait for countdown) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    (function saveAutoHistory() {
        var mcqIdxs = [];
        realQuestions.forEach(function(q, i) { if (q.type === 'mcq') mcqIdxs.push(i); });
        var correct = 0, wrong = 0, skipped = 0;
        mcqIdxs.forEach(function(i) {
            var q = realQuestions[i];
            if (realAnswers[i] === undefined) skipped++;
            else if (realAnswers[i] === q.ans) correct++;
            else wrong++;
        });
        var nonMcqAnswered = realQuestions.filter(function(q, i) {
            return q.type === 'coding' && realAnswers[i] !== undefined;
        }).length;
        var nonMcqTotal = realQuestions.filter(function(q) { return q.type === 'coding'; }).length;
        correct += nonMcqAnswered;
        skipped += (nonMcqTotal - nonMcqAnswered);
        var total = realQuestions.filter(function(q) { return q.type === 'mcq' || q.type === 'coding'; }).length;
        var pct  = total > 0 ? Math.round((correct / total) * 100) : 0;
        var pass = pct >= 50;

        var assessment = JSON.parse(localStorage.getItem('currentAssessment') || '{}');
        var userData0  = JSON.parse(localStorage.getItem('user') || '{}');
        var hKey0 = userData0.identifier ? 'assessmentHistory_' + userData0.identifier : 'assessmentHistory_guest';
        var hist0 = JSON.parse(localStorage.getItem(hKey0) || '[]');

        // Avoid duplicate entries for the same assessment
        var alreadySaved = hist0.some(function(h) {
            return h.autoSubmitted && h.jobTitle === (assessment.jobTitle || 'General') && h.company === (assessment.company || 'Hexinone');
        });
        if (!alreadySaved) {
            hist0.unshift({
                pct: pct, correct: correct, wrong: wrong, skipped: skipped,
                jobTitle: assessment.jobTitle || 'General',
                company:  assessment.company  || 'Hexinone',
                date: new Date().toISOString(),
                autoSubmitted: true
            });
            localStorage.setItem(hKey0, JSON.stringify(hist0));
        }

        // Also push to server
        if (userData0.identifier) {
            fetch('/api/assessment/submit', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: userData0.identifier,
                    fullName: userData0.fullName || userData0.name || 'Candidate',
                    jobTitle: assessment.jobTitle || 'General',
                    company:  assessment.company  || 'Hexinone',
                    pct: pct, pass: false, autoSubmitted: true
                })
            }).catch(function() {});
        }
    })();

    var countdown = 5;

    // Show warning overlay with reason and 10s countdown
    var overlay = document.createElement('div');
    overlay.id = 'autoSubmitOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:9999;display:flex;align-items:center;justify-content:center;';
    overlay.innerHTML =
        '<div style="background:#fff;border-radius:16px;padding:36px 32px;max-width:420px;width:90%;text-align:center;">' +
            '<div style="width:64px;height:64px;border-radius:50%;background:#fee2e2;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">' +
                '<i class="fas fa-exclamation-triangle" style="font-size:28px;color:#dc2626;"></i>' +
            '</div>' +
            '<h3 style="font-size:18px;color:#1f2937;margin:0 0 10px;">Assessment Auto-Submitted</h3>' +
            '<div style="background:#fef2f2;border:1.5px solid #fecaca;border-radius:8px;padding:10px 14px;margin:0 0 14px;">' +
                '<p style="font-size:13px;color:#991b1b;font-weight:700;margin:0 0 2px;"><i class="fas fa-ban" style="margin-right:5px;"></i>Reason</p>' +
                '<p style="font-size:14px;color:#dc2626;margin:0;">' + reason + '</p>' +
            '</div>' +
            '<p style="font-size:13px;color:#6b7280;margin:0 0 18px;">Your answers have been saved and submitted automatically.</p>' +
            '<div style="background:#f3f4f6;border-radius:10px;padding:12px;">' +
                '<p style="font-size:12px;color:#6b7280;margin:0 0 6px;">Redirecting to home in</p>' +
                '<div id="autoSubmitCountdown" style="font-size:32px;font-weight:800;color:#dc2626;line-height:1;">5</div>' +
                '<p style="font-size:11px;color:#9ca3af;margin:6px 0 0;">seconds</p>' +
            '</div>' +
        '</div>';
    document.body.appendChild(overlay);

    var countEl = document.getElementById('autoSubmitCountdown');
    var iv = setInterval(function() {
        countdown--;
        if (countEl) countEl.textContent = countdown;
        if (countdown <= 0) {
            clearInterval(iv);
            window.location.href = 'index.html';
        }
    }, 1000);
}

function startRealAssessment() { beginRealAfterSetup(); }

function beginRealAfterSetup() {
    realAnswers = {}; realMarked = new Set(); realIdx = 0;
    realAssessmentActive = true;

    // Select question bank based on job type
    var assessment = JSON.parse(localStorage.getItem('currentAssessment') || '{}');

    // Guard: block if already attempted this role+company
    var userData = JSON.parse(localStorage.getItem('user') || '{}');
    var histKey  = 'assessmentHistory_' + (userData.identifier || 'guest');
    var history  = JSON.parse(localStorage.getItem(histKey) || '[]');
    var alreadyTaken = history.some(function(h) {
        return h.jobTitle === assessment.jobTitle && h.company === assessment.company;
    });
    if (alreadyTaken) {
        showPage('pageInstructions'); // send back to start
        var banner = document.createElement('div');
        banner.style.cssText = 'background:#fee2e2;border:1.5px solid #fca5a5;border-radius:10px;padding:14px 18px;margin:16px 0;display:flex;align-items:center;gap:12px;font-size:14px;color:#991b1b;font-weight:600;';
        banner.innerHTML = '<i class="fas fa-lock" style="font-size:20px;flex-shrink:0;"></i> You have already taken the assessment for <strong style="margin:0 4px;">' + (assessment.jobTitle || 'this role') + '</strong> at <strong style="margin:0 4px;">' + (assessment.company || '') + '</strong>. Each role can only be attempted once.';
        var card = document.querySelector('#pageInstructions .card');
        if (card) card.insertBefore(banner, card.firstChild);
        return;
    }

    realQuestions = (assessment.type === 'Non-IT') ? realQuestionsNonIT : realQuestionsIT;
    var isNonIT = (assessment.type === 'Non-IT');

    // For Non-IT: hide coding panel, show written panel. For IT: show coding, hide written.
    var codingPanelEl    = document.getElementById('codingPanel');
    var codingPaletteEl  = document.getElementById('codingPaletteInline');
    var codingPaletteLabel = document.getElementById('codingPaletteLabel');
    var codingSwitchBtn  = document.getElementById('codingSwitchBtn');
    var writtenPanelEl   = document.getElementById('writtenPanel');
    var writtenPaletteEl = document.getElementById('writtenPaletteInline');
    var writtenPaletteLabel = document.getElementById('writtenPaletteLabel');
    if (isNonIT) {
        if (codingPanelEl)      codingPanelEl.style.display      = 'none';
        if (codingPaletteEl)    codingPaletteEl.style.display    = 'none';
        if (codingPaletteLabel) codingPaletteLabel.style.display = 'none';
        if (codingSwitchBtn)    codingSwitchBtn.style.display    = 'none';
        if (writtenPanelEl)     writtenPanelEl.style.display     = 'none'; // hidden until MCQ done
        if (writtenPaletteEl)   writtenPaletteEl.style.display   = 'flex';
        if (writtenPaletteLabel) writtenPaletteLabel.style.display = 'block';
    } else {
        if (codingPanelEl)      codingPanelEl.style.display      = 'none'; // hidden until MCQ done
        if (codingPaletteEl)    codingPaletteEl.style.display    = 'flex';
        if (codingPaletteLabel) codingPaletteLabel.style.display = 'block';
        if (codingSwitchBtn)    codingSwitchBtn.style.display    = '';
        if (writtenPanelEl)     writtenPanelEl.style.display     = 'none';
        if (writtenPaletteEl)   writtenPaletteEl.style.display   = 'none';
        if (writtenPaletteLabel) writtenPaletteLabel.style.display = 'none';
    }

    // Update coding section label for IT
    var codingLabel = document.getElementById('codingSectionLabel');
    var codingIcon  = document.getElementById('codingSectionIcon');
    if (codingLabel) codingLabel.textContent = 'Coding';
    if (codingIcon)  codingIcon.className = 'fas fa-code';

    // Reset voice auth state
    voiceAuthDone    = new Set();
    voiceAuthFails   = 0;
    voiceAuthTotal   = 0;
    voiceBaselineProfile = null;
    voiceProfileHistory  = [];

    // Build section arrays
    mcqQuestions = []; codingQuestions = []; writtenQuestions = [];
    realQuestions.forEach(function(q, i) {
        if (q.type === 'mcq')                          mcqQuestions.push({ origIdx: i, q: q });
        else if (q.type === 'coding' && !isNonIT)      codingQuestions.push({ origIdx: i, q: q });
        else if (q.type === 'written' && isNonIT)      writtenQuestions.push({ origIdx: i, q: q });
    });
    mcqIdx = 0; codingIdx = 0; writtenIdx = 0;

    showPage('pageReal');
    attachMonitor('monitorVideoReal');
    startFaceMatch();
    startHeadMovementMonitor();
    switchSection('mcq');
    startRealTimer();
}

// ── Head Movement Monitor ─────────────────────────────────────────
var _headMoveInterval  = null;
var _lastFaceCenter    = null;
var _headMoveWarnCount = 0;
var HEAD_MOVE_THRESHOLD = 0.18; // fraction of frame width
var HEAD_MOVE_MAX_WARNS = 3;

function startHeadMovementMonitor() {
    _headMoveWarnCount = 0;
    _lastFaceCenter    = null;
    if (_headMoveInterval) clearInterval(_headMoveInterval);

    _headMoveInterval = setInterval(function() {
        if (!realAssessmentActive) { clearInterval(_headMoveInterval); return; }

        var video = document.getElementById('monitorVideoReal');
        if (!video || video.readyState < 2 || !('FaceDetector' in window)) return;

        var detector = new FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
        detector.detect(video).then(function(faces) {
            if (!faces || faces.length === 0) return;
            var b = faces[0].boundingBox;
            var cx = (b.x + b.width  / 2) / (video.videoWidth  || 640);
            var cy = (b.y + b.height / 2) / (video.videoHeight || 480);

            if (_lastFaceCenter) {
                var dx = Math.abs(cx - _lastFaceCenter.x);
                var dy = Math.abs(cy - _lastFaceCenter.y);
                if (dx > HEAD_MOVE_THRESHOLD || dy > HEAD_MOVE_THRESHOLD) {
                    _headMoveWarnCount++;
                    _lastFaceCenter = { x: cx, y: cy };

                    if (_headMoveWarnCount >= HEAD_MOVE_MAX_WARNS) {
                        clearInterval(_headMoveInterval);
                        triggerAutoSubmit('Excessive head movement detected ' + HEAD_MOVE_MAX_WARNS + ' times — candidate may be looking away or cheating.');
                        return;
                    }
                    showProctorWarning(
                        'fa-arrows-alt',
                        'Excessive Head Movement',
                        'Please keep your head still and face the camera directly.',
                        _headMoveWarnCount,
                        HEAD_MOVE_MAX_WARNS
                    );
                    return;
                }
            }
            _lastFaceCenter = { x: cx, y: cy };
        }).catch(function() {});
    }, 5000);
}

// ── Unified proctor warning overlay ──────────────────────────────
function showProctorWarning(icon, title, detail, warnNum, maxWarns) {
    var remaining  = maxWarns - warnNum;
    var warnColor  = warnNum >= maxWarns - 1 ? '#dc2626' : '#d97706';
    var overlay    = document.getElementById('faceWarnOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'faceWarnOverlay';
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.82);z-index:9998;display:flex;align-items:center;justify-content:center;';
        document.body.appendChild(overlay);
    }
    overlay.innerHTML =
        '<div style="background:#fff;border-radius:16px;padding:32px 28px;max-width:420px;width:92%;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.4);">' +
            '<div style="width:68px;height:68px;border-radius:50%;background:#fee2e2;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">' +
                '<i class="fas ' + icon + '" style="font-size:30px;color:#dc2626;"></i>' +
            '</div>' +
            '<h3 style="font-size:18px;color:#1f2937;margin:0 0 10px;">⚠️ ' + title + '</h3>' +
            '<div style="background:#fef2f2;border:1.5px solid #fecaca;border-radius:8px;padding:12px 14px;margin:0 0 12px;font-size:13px;color:#991b1b;text-align:left;">' +
                '<p style="margin:0 0 4px;font-weight:700;">Warning ' + warnNum + ' of ' + maxWarns + '</p>' +
                '<p style="margin:0;">' + detail + '</p>' +
            '</div>' +
            '<div style="background:#f3f4f6;border-radius:8px;padding:10px 14px;margin-bottom:18px;">' +
                '<p style="font-size:13px;color:' + warnColor + ';margin:0;font-weight:700;">' +
                    (remaining > 0
                        ? remaining + ' warning' + (remaining > 1 ? 's' : '') + ' remaining before exam is auto-closed'
                        : 'Next violation will auto-close your exam and redirect to home') +
                '</p>' +
            '</div>' +
            '<button onclick="document.getElementById(\'faceWarnOverlay\').style.display=\'none\'" style="width:100%;padding:13px;background:' + warnColor + ';color:#fff;border:none;border-radius:8px;font-size:15px;font-weight:700;cursor:pointer;">' +
                'I Understand — Continue Exam' +
            '</button>' +
        '</div>';
    overlay.style.display = 'flex';
}

function startRealTimer() {
    realTimerSec = 1800; clearInterval(realInterval);
    realInterval = setInterval(function() {
        realTimerSec--;
        updateTimerDisplay('realTimerText', 'realTimer', realTimerSec);
        if (realTimerSec <= 0) { clearInterval(realInterval); finalSubmit(false, true); }
    }, 1000);
}

// â”€â”€ Voice Authentication System â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

var voiceAuthCheckpoints = [7, 14]; // 2 checks: after MCQ Q7 and Q14 (1-based)
var voiceAuthDone        = new Set();        // which checkpoints already triggered
var voiceAuthFails       = 0;               // total failed checks
var voiceAuthTotal       = 0;               // total checks done
var voiceAuthInterval    = null;
var voiceAuthRecorder    = null;
var voiceAuthChunks      = [];
var voiceAuthCallback    = null;            // called after modal closes

// Voice fingerprint comparison
var voiceBaselineProfile = null;  // frequency profile from first recording
var voiceProfileHistory  = [];    // all profiles collected so far

// Larger pool â€” one is picked randomly each time
var voiceAuthPhrases = [
    "I am taking the Hexinone assessment and I confirm my identity.",
    "My name is [name] and I am the registered candidate.",
    "I confirm that I am the person registered for this assessment.",
    "I am completing this test honestly without any external help.",
    "This is my voice confirming my identity for Hexinone.",
    "I, [name], am the authorised candidate for this assessment.",
    "I am present and taking this test on my own.",
    "Hexinone assessment â€” I confirm this is my voice.",
    "I am [name] and I agree to complete this test with integrity.",
    "This voice verification confirms I am the registered applicant."
];

function checkVoiceAuthTrigger(mcqLocalIdx, onContinue) {
    // mcqLocalIdx is 0-based; checkpoint is 1-based
    var questionNum = mcqLocalIdx + 1;
    if (voiceAuthCheckpoints.indexOf(questionNum) !== -1 && !voiceAuthDone.has(questionNum)) {
        voiceAuthDone.add(questionNum);
        var userData = JSON.parse(localStorage.getItem('user') || '{}');
        var name     = userData.fullName || 'Candidate';
        // Pick a random phrase from the pool each time
        var randomPhrase = voiceAuthPhrases[Math.floor(Math.random() * voiceAuthPhrases.length)];
        var phrase = randomPhrase.replace('[name]', name);
        showVoiceAuthModal(phrase, questionNum, onContinue);
    } else {
        if (onContinue) onContinue();
    }
}

function showVoiceAuthModal(phrase, checkpoint, callback) {
    voiceAuthCallback = callback;
    voiceAuthTotal++;

    // Set phrase and counter
    document.getElementById('voiceAuthPhrase').textContent = '"' + phrase + '"';
    document.getElementById('voiceAuthCounter').textContent =
        'Authentication check ' + voiceAuthTotal + ' of 2';
    document.getElementById('voiceAuthStatus').textContent = '';

    // Show modal
    document.getElementById('voiceAuthOverlay').style.display = 'flex';

    // Phase 1: 5-second countdown before recording
    startVoiceAuthCountdown(5, function() {
        // Phase 2: 15-second recording
        startVoiceAuth();
    });
}

function startVoiceAuthCountdown(seconds, onDone) {
    var timeLeft = seconds;

    // UI â€” prepare phase
    document.getElementById('voiceAuthIcon').style.background = '#fef9c3';
    document.getElementById('voiceAuthIcon').innerHTML = '<i class="fas fa-hourglass-half" style="font-size:30px;color:#d97706;"></i>';
    document.getElementById('voiceAuthTitle').textContent = 'Voice Authentication';
    document.getElementById('voiceAuthSubtitle').textContent = 'Read the phrase below when recording starts';
    document.getElementById('voiceAuthPhaseLabel').textContent = 'Recording starts in';
    document.getElementById('voiceAuthBigCount').style.color = '#d97706';
    document.getElementById('voiceAuthBigCount').textContent = timeLeft;
    document.getElementById('voiceAuthBarLabel').textContent = 'Preparing...';
    document.getElementById('voiceAuthTimerText').textContent = timeLeft + 's';
    document.getElementById('voiceAuthTimerFill').style.width = '100%';
    document.getElementById('voiceAuthTimerFill').style.background = '#f59e0b';

    var iv = setInterval(function() {
        timeLeft--;
        var pct = (timeLeft / seconds) * 100;
        document.getElementById('voiceAuthBigCount').textContent = timeLeft > 0 ? timeLeft : 'ðŸŽ™';
        document.getElementById('voiceAuthTimerText').textContent = timeLeft > 0 ? timeLeft + 's' : '0s';
        document.getElementById('voiceAuthTimerFill').style.width = pct + '%';

        if (timeLeft <= 0) {
            clearInterval(iv);
            onDone();
        }
    }, 1000);
}

function startVoiceAuth() {
    var totalTime = 15;
    var timeLeft  = totalTime;
    var audioDetected = false;

    // Collect frequency samples during recording for fingerprinting
    var freqSamples = [];

    // UI â€” recording phase
    document.getElementById('voiceAuthIcon').style.background = '#fef2f2';
    document.getElementById('voiceAuthIcon').innerHTML = '<i class="fas fa-microphone" style="font-size:30px;color:#dc2626;animation:blink 0.8s infinite;"></i>';
    document.getElementById('voiceAuthTitle').textContent = 'Recording Now';
    document.getElementById('voiceAuthSubtitle').textContent = 'Speak clearly into your microphone';
    document.getElementById('voiceAuthPhaseLabel').textContent = 'Recording time remaining';
    document.getElementById('voiceAuthBigCount').style.color = '#dc2626';
    document.getElementById('voiceAuthBigCount').textContent = timeLeft;
    document.getElementById('voiceAuthBarLabel').textContent = 'Recording...';
    document.getElementById('voiceAuthTimerText').textContent = timeLeft + 's';
    document.getElementById('voiceAuthTimerFill').style.width = '100%';
    document.getElementById('voiceAuthTimerFill').style.background = '#16a34a';
    document.getElementById('voiceAuthStatus').innerHTML =
        '<span style="color:#dc2626;font-weight:600;"><i class="fas fa-circle" style="animation:blink 0.8s infinite;margin-right:5px;"></i>Speak now...</span>';

    if (!camStream) { onVoiceAuthFail('no_mic'); return; }

    // Audio analyser â€” captures frequency profile every 200ms
    var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    var analyser = audioCtx.createAnalyser();
    analyser.fftSize = 512;
    audioCtx.createMediaStreamSource(camStream).connect(analyser);
    var dataArr = new Uint8Array(analyser.frequencyBinCount);

    var energyInterval = setInterval(function() {
        analyser.getByteFrequencyData(dataArr);
        var avg = dataArr.reduce(function(s, v) { return s + v; }, 0) / dataArr.length;
        if (avg > 8) {
            audioDetected = true;
            // Store a snapshot of the frequency bands (8 bands for lightweight fingerprint)
            var bands = buildFreqBands(dataArr, 8);
            freqSamples.push(bands);
        }
    }, 200);

    try {
        voiceAuthRecorder = new MediaRecorder(camStream);
        voiceAuthChunks = [];
        voiceAuthRecorder.ondataavailable = function(e) { if (e.data.size > 0) voiceAuthChunks.push(e.data); };
        voiceAuthRecorder.onstop = function() {
            clearInterval(energyInterval);
            audioCtx.close();

            if (!audioDetected || freqSamples.length < 3) {
                onVoiceAuthFail('no_voice');
                return;
            }

            // Build average frequency profile for this recording
            var currentProfile = averageProfile(freqSamples);

            if (voiceBaselineProfile === null) {
                // First recording â€” store as baseline
                voiceBaselineProfile = currentProfile;
                voiceProfileHistory.push(currentProfile);
                onVoiceAuthSuccess();
            } else {
                // Compare against baseline
                var similarity = cosineSimilarity(voiceBaselineProfile, currentProfile);
                voiceProfileHistory.push(currentProfile);

                // Threshold: 0.60 â€” relaxed for browser mic variability
                // Same speaker typically scores 0.70+, different speaker below 0.50
                if (similarity >= 0.60) {
                    onVoiceAuthSuccess();
                } else {
                    onVoiceAuthFail('mismatch', similarity);
                }
            }
        };
        voiceAuthRecorder.start();
    } catch(e) {
        clearInterval(energyInterval);
        onVoiceAuthFail('no_mic'); return;
    }

    voiceAuthInterval = setInterval(function() {
        timeLeft--;
        var pct = (timeLeft / totalTime) * 100;
        document.getElementById('voiceAuthBigCount').textContent = timeLeft > 0 ? timeLeft : 'âœ“';
        document.getElementById('voiceAuthTimerText').textContent = timeLeft + 's';
        document.getElementById('voiceAuthTimerFill').style.width = pct + '%';
        document.getElementById('voiceAuthTimerFill').style.background =
            timeLeft <= 3 ? '#dc2626' : timeLeft <= 7 ? '#f59e0b' : '#16a34a';
        document.getElementById('voiceAuthBigCount').style.color =
            timeLeft <= 3 ? '#dc2626' : timeLeft <= 7 ? '#f59e0b' : '#dc2626';

        if (timeLeft <= 0) {
            clearInterval(voiceAuthInterval);
            if (voiceAuthRecorder && voiceAuthRecorder.state === 'recording') voiceAuthRecorder.stop();
        }
    }, 1000);
}

// â”€â”€ Voice fingerprint helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

// Collapse full FFT into N equal-width bands, return normalised array
function buildFreqBands(fftData, numBands) {
    var bands = [];
    var step  = Math.floor(fftData.length / numBands);
    for (var b = 0; b < numBands; b++) {
        var sum = 0;
        for (var i = b * step; i < (b + 1) * step; i++) sum += fftData[i];
        bands.push(sum / step / 255); // normalise 0â€“1
    }
    return bands;
}

// Average multiple frequency snapshots into one profile
function averageProfile(samples) {
    var len    = samples[0].length;
    var result = new Array(len).fill(0);
    samples.forEach(function(s) { s.forEach(function(v, i) { result[i] += v; }); });
    return result.map(function(v) { return v / samples.length; });
}

// Cosine similarity between two equal-length vectors (0â€“1)
function cosineSimilarity(a, b) {
    var dot = 0, magA = 0, magB = 0;
    for (var i = 0; i < a.length; i++) {
        dot  += a[i] * b[i];
        magA += a[i] * a[i];
        magB += b[i] * b[i];
    }
    if (magA === 0 || magB === 0) return 0;
    return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function onVoiceAuthSuccess() {
    document.getElementById('voiceAuthIcon').style.background = '#dcfce7';
    document.getElementById('voiceAuthIcon').innerHTML = '<i class="fas fa-check-circle" style="font-size:30px;color:#16a34a;"></i>';
    document.getElementById('voiceAuthTitle').textContent = 'Voice Verified!';
    document.getElementById('voiceAuthSubtitle').textContent = 'Authentication successful';
    document.getElementById('voiceAuthBigCount').textContent = 'âœ“';
    document.getElementById('voiceAuthBigCount').style.color = '#16a34a';
    document.getElementById('voiceAuthPhaseLabel').textContent = 'Continuing assessment...';
    document.getElementById('voiceAuthTimerFill').style.width = '100%';
    document.getElementById('voiceAuthTimerFill').style.background = '#16a34a';
    document.getElementById('voiceAuthStatus').innerHTML =
        '<span style="color:#16a34a;font-weight:700;"><i class="fas fa-check-circle" style="margin-right:5px;"></i>Voice verified successfully!</span>';
    setTimeout(function() {
        document.getElementById('voiceAuthOverlay').style.display = 'none';
        if (voiceAuthCallback) voiceAuthCallback();
    }, 1500);
}

function onVoiceAuthFail(reason, similarity) {
    voiceAuthFails++;
    document.getElementById('voiceAuthOverlay').style.display = 'none';

    var title, msg, btnText, severe;

    if (reason === 'mismatch') {
        severe = voiceAuthFails >= 2;
        var pct = similarity ? Math.round(similarity * 100) : 0;
        title   = severe ? 'ðŸš¨ Voice Identity Mismatch' : 'âš ï¸ Voice Mismatch Detected';
        msg     = 'Your voice in this recording does not match your earlier voice sample ' +
                  '(similarity: ' + pct + '%). ' +
                  (severe
                    ? 'This is your ' + voiceAuthFails + (voiceAuthFails === 2 ? 'nd' : 'rd') + ' mismatch. This incident has been flagged for review. Your assessment will continue but a report will be generated.'
                    : 'Please ensure you are the registered candidate. Speak clearly in the next check.');
        btnText = severe ? 'I Understand, Continue' : 'Continue Assessment';
        document.getElementById('voiceWarnBtn').style.background = severe ? '#dc2626' : '#d97706';

        // Show similarity meter
        document.getElementById('voiceWarnMeter').style.display = 'block';
        document.getElementById('voiceWarnPct').textContent = pct + '%';
        var fill = document.getElementById('voiceWarnMeterFill');
        fill.style.width = pct + '%';
        fill.style.background = pct >= 72 ? '#16a34a' : pct >= 50 ? '#f59e0b' : '#dc2626';

        // Icon: red person-slash for mismatch
        document.getElementById('voiceWarnIconWrap').style.background = severe ? '#fee2e2' : '#fef9c3';
        document.getElementById('voiceWarnIcon').className = 'fas fa-user-slash';
        document.getElementById('voiceWarnIcon').style.color = severe ? '#dc2626' : '#d97706';
    } else if (reason === 'no_voice') {
        title   = 'âš ï¸ No Voice Detected';
        msg     = 'We could not detect any voice in this authentication check (' + voiceAuthFails +
                  ' of ' + voiceAuthTotal + ' checks failed). Please ensure your microphone is working and speak clearly.';
        btnText = 'Continue Assessment';
        document.getElementById('voiceWarnBtn').style.background = '#2563eb';
        document.getElementById('voiceWarnMeter').style.display = 'none';
        document.getElementById('voiceWarnIconWrap').style.background = '#fef9c3';
        document.getElementById('voiceWarnIcon').className = 'fas fa-microphone-slash';
        document.getElementById('voiceWarnIcon').style.color = '#d97706';
    } else {
        title   = 'âš ï¸ Microphone Unavailable';
        msg     = 'Could not access your microphone for voice authentication. Please check your microphone permissions.';
        btnText = 'Continue Assessment';
        document.getElementById('voiceWarnBtn').style.background = '#2563eb';
        document.getElementById('voiceWarnMeter').style.display = 'none';
        document.getElementById('voiceWarnIconWrap').style.background = '#fef9c3';
        document.getElementById('voiceWarnIcon').className = 'fas fa-microphone-slash';
        document.getElementById('voiceWarnIcon').style.color = '#d97706';
    }

    document.getElementById('voiceWarnTitle').textContent = title;
    document.getElementById('voiceWarnMsg').textContent   = msg;
    document.getElementById('voiceWarnBtn').textContent   = btnText;
    document.getElementById('voiceWarnOverlay').style.display = 'flex';

    // Also show/update the persistent banner on the exam screen
    var banner = document.getElementById('voiceMismatchBanner');
    if (banner) {
        banner.style.display = 'flex';
        var bannerTitle = document.getElementById('voiceBannerTitle');
        var bannerMsg   = document.getElementById('voiceBannerMsg');
        var bannerCount = document.getElementById('voiceBannerCount');
        if (reason === 'mismatch') {
            var pctVal = similarity ? Math.round(similarity * 100) : 0;
            bannerTitle.textContent = voiceAuthFails >= 2 ? 'ðŸš¨ Multiple Voice Mismatches' : 'âš ï¸ Voice Mismatch Detected';
            bannerMsg.textContent   = 'Voice similarity: ' + pctVal + '% â€” does not match registered candidate.';
            banner.style.background = voiceAuthFails >= 2 ? '#fef2f2' : '#fefce8';
            banner.style.borderBottomColor = voiceAuthFails >= 2 ? '#fecaca' : '#fde047';
            bannerTitle.style.color = voiceAuthFails >= 2 ? '#dc2626' : '#d97706';
        } else {
            bannerTitle.textContent = 'âš ï¸ Voice Not Detected';
            bannerMsg.textContent   = 'No voice was detected during authentication check.';
            banner.style.background = '#fefce8';
            banner.style.borderBottomColor = '#fde047';
            bannerTitle.style.color = '#d97706';
        }
        bannerCount.textContent = voiceAuthFails + ' fail' + (voiceAuthFails > 1 ? 's' : '') + ' / ' + voiceAuthTotal + ' checks';
    }
}

function dismissVoiceWarn() {
    document.getElementById('voiceWarnOverlay').style.display = 'none';
    if (voiceAuthCallback) voiceAuthCallback();
}



function switchSection(section) {
    activeSection = section;
    var mcqPanel     = document.getElementById('mcqPanel');
    var codingPanel  = document.getElementById('codingPanel');
    var writtenPanel = document.getElementById('writtenPanel');

    if (mcqPanel) mcqPanel.style.display = (section === 'mcq') ? 'block' : 'none';
    if (codingPanel  && codingQuestions.length  > 0) codingPanel.style.display  = (section === 'coding')  ? 'block' : 'none';
    if (writtenPanel && writtenQuestions.length > 0) writtenPanel.style.display = (section === 'written') ? 'block' : 'none';

    loadMCQQ(mcqIdx);
    if (section === 'coding')  loadCodingQ(codingIdx);
    if (section === 'written') loadWrittenQ(writtenIdx);
    updateSectionProgress();
}

function updateSectionProgress() {
    var mcqAnswered = mcqQuestions.filter(function(item) {
        return realAnswers[item.origIdx] !== undefined;
    }).length;
    var codingAnswered = codingQuestions.filter(function(item) {
        return realAnswers[item.origIdx] !== undefined;
    }).length;
    var writtenAnswered = writtenQuestions.filter(function(item) {
        return realAnswers[item.origIdx] !== undefined && String(realAnswers[item.origIdx]).trim() !== '';
    }).length;
    var mp = document.getElementById('mcqProgress');
    var cp = document.getElementById('codingProgress');
    var wp = document.getElementById('writtenProgress');
    if (mp) mp.textContent = mcqAnswered + '/' + mcqQuestions.length;
    if (cp) cp.textContent = codingAnswered + '/' + codingQuestions.length;
    if (wp) wp.textContent = writtenAnswered + '/' + writtenQuestions.length;
}

// â”€â”€ MCQ panel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function loadMCQQ(localIdx) {
    mcqIdx = localIdx;
    var item = mcqQuestions[localIdx];
    if (!item) return;
    var origIdx = item.origIdx;
    realIdx = origIdx; // keep realIdx in sync for mark/clear

    document.getElementById('realQNum').textContent = localIdx + 1;
    document.getElementById('realQText').textContent = item.q.q;

    renderOptions('realOptions', item.q.opts, realAnswers[origIdx], function(val) {
        realAnswers[origIdx] = val;
        refreshMCQPalette();
        updateSectionProgress();
    });

    document.getElementById('realPrevBtn').disabled = (localIdx === 0);
    var isLastMCQ = (localIdx === mcqQuestions.length - 1);
    var nextLabel = isLastMCQ
        ? (writtenQuestions.length > 0 ? 'Written Section â†’' : codingQuestions.length > 0 ? 'Coding Section â†’' : 'Done')
        : 'Next';
    document.getElementById('realNextBtn').textContent = nextLabel;
    refreshMCQPalette();
}

function refreshMCQPalette() {
    var el = document.getElementById('mcqPaletteInline');
    if (!el) return;
    var html = '';
    mcqQuestions.forEach(function(item, li) {
        var cls = 'p-btn';
        if (realAnswers[item.origIdx] !== undefined) cls += ' answered';
        if (realMarked.has(item.origIdx)) cls += ' marked';
        if (li === mcqIdx && activeSection === 'mcq') cls += ' current';
        var displayNum = item.origIdx + 1; // unified 1-based number
        html += '<button class="' + cls + '" onclick="switchSection(\'mcq\');loadMCQQ(' + li + ')" title="MCQ Q' + displayNum + '">' + displayNum + '</button>';
    });
    el.innerHTML = html;
}

function realNext()  {
    var nextIdx = mcqIdx + 1;
    if (nextIdx <= mcqQuestions.length - 1) {
        // Check if current question is a voice auth checkpoint
        checkVoiceAuthTrigger(mcqIdx, function() { loadMCQQ(nextIdx); });
    } else if (writtenQuestions.length > 0) {
        // Non-IT: after last MCQ, move to written section
        switchSection('written');
        loadWrittenQ(0);
    } else if (codingQuestions.length > 0) {
        // IT: after last MCQ, move to coding section
        switchSection('coding');
        loadCodingQ(0);
    }
    // else stay on last MCQ
}
function realPrev()  { if (mcqIdx > 0) loadMCQQ(mcqIdx - 1); }
function realMark()  {
    realMarked.add(mcqQuestions[mcqIdx] ? mcqQuestions[mcqIdx].origIdx : realIdx);
    refreshMCQPalette();
    if (mcqIdx < mcqQuestions.length - 1) loadMCQQ(mcqIdx + 1);
}
function realClear() {
    if (mcqQuestions[mcqIdx]) delete realAnswers[mcqQuestions[mcqIdx].origIdx];
    loadMCQQ(mcqIdx);
    updateSectionProgress();
}

// â”€â”€ Coding panel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function loadCodingQ(localIdx) {
    codingIdx = localIdx;
    var item = codingQuestions[localIdx];
    if (!item) return;
    var origIdx = item.origIdx;

    document.getElementById('realCodingQNum').textContent = localIdx + 1;
    document.getElementById('realCodingQText').textContent = item.q.q;
    renderCodingQ(origIdx, item.q, 'realCodingOptions');

    document.getElementById('codingPrevBtn').disabled = (localIdx === 0);
    document.getElementById('codingNextBtn').textContent =
        (localIdx === codingQuestions.length - 1) ? 'Done' : 'Next';
    refreshCodingPalette();
}

function refreshCodingPalette() {
    var el = document.getElementById('codingPaletteInline');
    if (!el) return;
    var html = '';
    codingQuestions.forEach(function(item, li) {
        var cls = 'p-btn';
        if (realAnswers[item.origIdx] !== undefined) cls += ' answered';
        if (li === codingIdx && activeSection === 'coding') cls += ' current';
        var displayNum = item.origIdx + 1; // unified 1-based number
        html += '<button class="' + cls + '" style="border:2px solid #7c3aed;" onclick="switchSection(\'coding\');loadCodingQ(' + li + ')" title="Coding Q' + displayNum + '">' + displayNum + '</button>';
    });
    el.innerHTML = html;
}

function codingNext() { if (codingIdx < codingQuestions.length - 1) loadCodingQ(codingIdx + 1); }
function codingPrev() { if (codingIdx > 0) loadCodingQ(codingIdx - 1); }
function codingClear() {
    if (codingQuestions[codingIdx]) delete realAnswers[codingQuestions[codingIdx].origIdx];
    loadCodingQ(codingIdx);
    updateSectionProgress();
}

// â”€â”€ Written panel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

var writtenSubtypeConfig = {
    email:    { icon: 'fa-envelope',      label: 'Email Writing',      color: '#0ea5e9', bg: '#f0f9ff', border: '#bae6fd' },
    report:   { icon: 'fa-file-alt',      label: 'Report / Action Plan', color: '#8b5cf6', bg: '#f5f3ff', border: '#ddd6fe' },
    memo:     { icon: 'fa-sticky-note',   label: 'Internal Memo',      color: '#f59e0b', bg: '#fffbeb', border: '#fde68a' },
    proposal: { icon: 'fa-lightbulb',     label: 'Business Proposal',  color: '#10b981', bg: '#f0fdf4', border: '#bbf7d0' },
    letter:   { icon: 'fa-file-signature','label': 'Formal Letter',    color: '#ef4444', bg: '#fef2f2', border: '#fecaca' }
};

function loadWrittenQ(localIdx) {
    writtenIdx = localIdx;
    var item = writtenQuestions[localIdx];
    if (!item) return;
    var origIdx = item.origIdx;
    var q = item.q;
    var cfg = writtenSubtypeConfig[q.subtype] || writtenSubtypeConfig.email;
    var saved = realAnswers[origIdx] || '';

    // Update header
    var numEl = document.getElementById('writtenQNum');
    var totEl = document.getElementById('writtenQTotal');
    var badgeEl = document.getElementById('writtenTypeBadge');
    var textEl  = document.getElementById('writtenQText');
    var hintEl  = document.getElementById('writtenHint');
    var limitEl = document.getElementById('writtenWordLimit');
    if (numEl)   numEl.textContent  = localIdx + 1;
    if (totEl)   totEl.textContent  = writtenQuestions.length;
    if (badgeEl) badgeEl.innerHTML  =
        '<i class="fas ' + cfg.icon + '" style="margin-right:5px;"></i>' + cfg.label;
    if (badgeEl) {
        badgeEl.style.background = cfg.bg;
        badgeEl.style.color      = cfg.color;
        badgeEl.style.border     = '1.5px solid ' + cfg.border;
    }
    if (textEl)  textEl.textContent = q.q;
    if (hintEl)  hintEl.textContent = q.hint || '';
    if (limitEl) limitEl.textContent = 'Word limit: ' + (q.wordLimit || 200);

    // Restore saved text
    var ta = document.getElementById('writtenTextarea');
    if (ta) {
        ta.value = saved;
        updateWrittenWordCount(origIdx);
    }

    document.getElementById('writtenPrevBtn').disabled = false; // always enabled â€” goes back to MCQ if first
    document.getElementById('writtenPrevBtn').textContent =
        (localIdx === 0) ? 'â† MCQ Section' : 'â† Prev';
    document.getElementById('writtenNextBtn').textContent =
        (localIdx === writtenQuestions.length - 1) ? 'Done' : 'Next â†’';
    refreshWrittenPalette();
}

function updateWrittenWordCount(origIdx) {
    var ta = document.getElementById('writtenTextarea');
    if (!ta) return;
    var words = ta.value.trim() === '' ? 0 : ta.value.trim().split(/\s+/).length;
    var item  = writtenQuestions[writtenIdx];
    var limit = item ? (item.q.wordLimit || 200) : 200;
    var countEl = document.getElementById('writtenWordCount');
    if (countEl) {
        countEl.textContent = words + ' / ' + limit + ' words';
        countEl.style.color = words > limit ? '#dc2626' : '#6b7280';
    }
    // Save answer
    realAnswers[origIdx !== undefined ? origIdx : (item ? item.origIdx : 0)] = ta.value;
    refreshWrittenPalette();
    updateSectionProgress();
}

function refreshWrittenPalette() {
    var el = document.getElementById('writtenPaletteInline');
    if (!el) return;
    var html = '';
    writtenQuestions.forEach(function(item, li) {
        var cls = 'p-btn';
        var answered = realAnswers[item.origIdx] !== undefined && String(realAnswers[item.origIdx]).trim() !== '';
        if (answered) cls += ' answered';
        if (li === writtenIdx && activeSection === 'written') cls += ' current';
        var displayNum = item.origIdx + 1;
        html += '<button class="' + cls + '" style="border:2px solid #0ea5e9;" ' +
            'onclick="switchSection(\'written\');loadWrittenQ(' + li + ')" ' +
            'title="Written Q' + displayNum + '">' + displayNum + '</button>';
    });
    el.innerHTML = html;
}

function writtenNext() {
    if (writtenIdx < writtenQuestions.length - 1) loadWrittenQ(writtenIdx + 1);
}
function writtenPrev() {
    if (writtenIdx > 0) loadWrittenQ(writtenIdx - 1);
}
function writtenPrevOrMCQ() {
    if (writtenIdx > 0) {
        loadWrittenQ(writtenIdx - 1);
    } else {
        // Go back to last MCQ
        switchSection('mcq');
        loadMCQQ(mcqQuestions.length - 1);
    }
}
function writtenClear() {
    if (writtenQuestions[writtenIdx]) {
        delete realAnswers[writtenQuestions[writtenIdx].origIdx];
        var ta = document.getElementById('writtenTextarea');
        if (ta) ta.value = '';
        updateWrittenWordCount(writtenQuestions[writtenIdx].origIdx);
    }
}

var langTemplates = {
    javascript: {
        label: 'JavaScript', color: '#f7df1e', bg: '#1a1a00', textColor: '#f7df1e',
        reverseString:
`// Reverse a string
// Input: str (string)  â†’  Output: reversed string
// Example: reverseString("hello") â†’ "olleh"

function reverseString(str) {
    // Write your solution here

}`,
        isPrime:
`// Check if a number is prime
// Input: n (number)  â†’  Output: true or false
// Example: isPrime(7) â†’ true,  isPrime(4) â†’ false

function isPrime(n) {
    // Write your solution here

}`,
        findMax:
`// Find the maximum element in an array
// Input: arr (array of numbers)  â†’  Output: max number
// Example: findMax([3, 1, 9, 2]) â†’ 9

function findMax(arr) {
    // Write your solution here

}`,
        charCount:
`// Count occurrences of each character in a string
// Input: str (string)  â†’  Output: object { char: count }
// Example: charCount("aab") â†’ { a: 2, b: 1 }

function charCount(str) {
    // Write your solution here

}`,
        default:
`// Write your solution below

function solution() {
    // your code here

}`
    },
    python: {
        label: 'Python', color: '#3776ab', bg: '#001a2e', textColor: '#79c0ff',
        reverseString:
`# Reverse a string
# Input: s (str)  â†’  Output: reversed string
# Example: reverse_string("hello") â†’ "olleh"

def reverse_string(s: str) -> str:
    # Write your solution here
    pass`,
        isPrime:
`# Check if a number is prime
# Input: n (int)  â†’  Output: bool
# Example: is_prime(7) â†’ True,  is_prime(4) â†’ False

def is_prime(n: int) -> bool:
    # Write your solution here
    pass`,
        findMax:
`# Find the maximum element in a list
# Input: arr (list of int)  â†’  Output: int
# Example: find_max([3, 1, 9, 2]) â†’ 9

def find_max(arr: list) -> int:
    # Write your solution here
    pass`,
        charCount:
`# Count occurrences of each character in a string
# Input: s (str)  â†’  Output: dict { char: count }
# Example: char_count("aab") â†’ {"a": 2, "b": 1}

def char_count(s: str) -> dict:
    # Write your solution here
    pass`,
        default:
`# Write your solution below

def solution():
    # your code here
    pass`
    },
    java: {
        label: 'Java', color: '#ed8b00', bg: '#1a0e00', textColor: '#ffa657',
        reverseString:
`// Reverse a string
// Input: str (String)  â†’  Output: reversed String
// Example: reverseString("hello") â†’ "olleh"

public class Solution {
    public String reverseString(String str) {
        // Write your solution here

    }
}`,
        isPrime:
`// Check if a number is prime
// Input: n (int)  â†’  Output: boolean
// Example: isPrime(7) â†’ true,  isPrime(4) â†’ false

public class Solution {
    public boolean isPrime(int n) {
        // Write your solution here

    }
}`,
        findMax:
`// Find the maximum element in an array
// Input: arr (int[])  â†’  Output: int
// Example: findMax(new int[]{3,1,9,2}) â†’ 9

public class Solution {
    public int findMax(int[] arr) {
        // Write your solution here

    }
}`,
        charCount:
`// Count occurrences of each character in a string
// Input: str (String)  â†’  Output: Map<Character, Integer>
// Example: charCount("aab") â†’ {a=2, b=1}

import java.util.*;
public class Solution {
    public Map<Character, Integer> charCount(String str) {
        // Write your solution here

    }
}`,
        default:
`// Write your solution below

public class Solution {
    public void solution() {
        // your code here

    }
}`
    },
    cpp: {
        label: 'C++', color: '#00599c', bg: '#00001a', textColor: '#79c0ff',
        reverseString:
`// Reverse a string
// Input: str (string)  â†’  Output: reversed string
// Example: reverseString("hello") â†’ "olleh"

#include <string>
using namespace std;

string reverseString(string str) {
    // Write your solution here

}`,
        isPrime:
`// Check if a number is prime
// Input: n (int)  â†’  Output: bool
// Example: isPrime(7) â†’ true,  isPrime(4) â†’ false

bool isPrime(int n) {
    // Write your solution here

}`,
        findMax:
`// Find the maximum element in a vector
// Input: arr (vector<int>)  â†’  Output: int
// Example: findMax({3,1,9,2}) â†’ 9

#include <vector>
using namespace std;

int findMax(vector<int>& arr) {
    // Write your solution here

}`,
        charCount:
`// Count occurrences of each character in a string
// Input: str (string)  â†’  Output: map<char, int>
// Example: charCount("aab") â†’ {a:2, b:1}

#include <map>
#include <string>
using namespace std;

map<char, int> charCount(string str) {
    // Write your solution here

}`,
        default:
`// Write your solution below

#include <iostream>
using namespace std;

void solution() {
    // your code here

}`
    }
};

// Map question hint keywords to template keys
function getTemplateKey(hint) {
    if (!hint) return 'default';
    var h = hint.toLowerCase();
    if (h.includes('reverse') || h.includes('olleh')) return 'reverseString';
    if (h.includes('prime'))  return 'isPrime';
    if (h.includes('max'))    return 'findMax';
    if (h.includes('count') || h.includes('occurrence')) return 'charCount';
    return 'default';
}

// â”€â”€ Coding question renderer â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

var selectedLang = {}; // { [idx]: 'javascript'|'python'|'java'|'cpp' }

function renderCodingQ(idx, q, containerId) {
    containerId = containerId || 'realOptions';
    var saved = realAnswers[idx];

    // IT coding: language selector + code editor
    var lang = selectedLang[idx] || 'javascript';
    var tplKey = getTemplateKey(q.hint);
    var tpl = langTemplates[lang][tplKey] || langTemplates[lang].default;
    var code = (saved !== undefined) ? saved : tpl;

    var langBtns = ['javascript','python','java','cpp'].map(function(l) {
        var t = langTemplates[l];
        var active = (l === lang);
        return '<button onclick="selectLang(' + idx + ',\'' + l + '\',\'' + (containerId) + '\')" ' +
            'style="padding:5px 13px;border-radius:6px;border:2px solid ' + (active ? t.color : '#374151') + ';' +
            'background:' + (active ? t.color : 'transparent') + ';' +
            'color:' + (active ? '#000' : '#9ca3af') + ';' +
            'font-size:12px;font-weight:700;cursor:pointer;transition:all 0.15s;">' +
            t.label + '</button>';
    }).join('');

    // Build test cases panel HTML
    var testCasesHtml = '';
    if (q.testCases && q.testCases.length) {
        var rows = q.testCases.map(function(tc, ti) {
            return '<tr id="tcRow_' + idx + '_' + ti + '">' +
                '<td style="padding:7px 10px;color:#9ca3af;font-size:12px;font-weight:600;">Test ' + (ti+1) + '</td>' +
                '<td style="padding:7px 10px;font-family:\'Courier New\',monospace;font-size:12px;color:#e2e8f0;">' + escHtml(tc.input) + '</td>' +
                '<td style="padding:7px 10px;font-family:\'Courier New\',monospace;font-size:12px;color:#a78bfa;">' + escHtml(tc.expected) + '</td>' +
                '<td id="tcResult_' + idx + '_' + ti + '" style="padding:7px 10px;font-size:12px;color:#6b7280;">â€”</td>' +
            '</tr>';
        }).join('');

        testCasesHtml =
            '<div style="background:#161b22;border-radius:0 0 10px 10px;border-top:1px solid #30363d;">' +
                '<div style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #30363d;">' +
                    '<span style="font-size:12px;color:#9ca3af;font-weight:700;"><i class="fas fa-vial" style="margin-right:6px;color:#a78bfa;"></i>Test Cases</span>' +
                    '<button onclick="runTestCases(' + idx + ')" ' +
                        'style="background:#16a34a;color:#fff;border:none;border-radius:6px;padding:5px 14px;font-size:12px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:6px;">' +
                        '<i class="fas fa-play"></i> Run Tests (JS)</button>' +
                '</div>' +
                '<div style="overflow-x:auto;">' +
                    '<table style="width:100%;border-collapse:collapse;">' +
                        '<thead>' +
                            '<tr style="background:#0d1117;">' +
                                '<th style="padding:7px 10px;text-align:left;font-size:11px;color:#6b7280;font-weight:600;">#</th>' +
                                '<th style="padding:7px 10px;text-align:left;font-size:11px;color:#6b7280;font-weight:600;">Input</th>' +
                                '<th style="padding:7px 10px;text-align:left;font-size:11px;color:#6b7280;font-weight:600;">Expected</th>' +
                                '<th style="padding:7px 10px;text-align:left;font-size:11px;color:#6b7280;font-weight:600;">Result</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' + rows + '</tbody>' +
                    '</table>' +
                '</div>' +
                '<div id="tcSummary_' + idx + '" style="padding:8px 14px;font-size:12px;color:#6b7280;"></div>' +
            '</div>';
    }

    document.getElementById(containerId).innerHTML =
        '<div style="background:#1e1e2e;border-radius:10px;overflow:hidden;margin-bottom:8px;">' +
            // Language selector bar
            '<div style="background:#161b22;padding:10px 14px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-bottom:1px solid #30363d;">' +
                '<span style="font-size:11px;color:#6b7280;font-weight:600;margin-right:4px;"><i class="fas fa-code" style="margin-right:4px;"></i>Language:</span>' +
                langBtns +
            '</div>' +
            // Hint bar
            '<div style="padding:10px 14px;border-bottom:1px solid #30363d;display:flex;justify-content:space-between;align-items:center;">' +
                '<span style="font-size:12px;color:#a78bfa;font-weight:700;"><i class="fas fa-lightbulb" style="margin-right:5px;"></i>Hint: ' + escHtml(q.hint) + '</span>' +
                '<span style="font-size:11px;color:#6b7280;background:#374151;padding:2px 10px;border-radius:8px;">' + langTemplates[lang].label + '</span>' +
            '</div>' +
            // Code editor
            '<div style="padding:14px;">' +
                '<textarea id="codeEditor_' + idx + '" spellcheck="false" ' +
                    'style="width:100%;min-height:220px;background:#0d1117;color:' + langTemplates[lang].textColor + ';font-family:\'Courier New\',monospace;font-size:14px;line-height:1.7;border:1.5px solid #374151;border-radius:8px;padding:14px;resize:vertical;outline:none;box-sizing:border-box;" ' +
                    'oninput="saveCodeAnswer(' + idx + ')">' + escHtml(code) + '</textarea>' +
            '</div>' +
            // Test cases panel
            testCasesHtml +
        '</div>';
}

function selectLang(idx, lang, containerId) {
    // Save current code before switching
    var el = document.getElementById('codeEditor_' + idx);
    if (el) realAnswers[idx] = el.value;

    selectedLang[idx] = lang;

    // If editor is still showing the old template (unchanged), clear so new template loads
    var item = codingQuestions.find(function(c){ return c.origIdx === idx; });
    if (!item) return;
    var tplKey = getTemplateKey(item.q.hint);
    var oldTpl = Object.keys(langTemplates).reduce(function(found, l) {
        return found || (langTemplates[l][tplKey] === realAnswers[idx] ? l : null);
    }, null);
    if (oldTpl) realAnswers[idx] = undefined; // was unmodified template, load new one

    renderCodingQ(idx, item.q, containerId);
}


function saveCodeAnswer(idx) {
    var el = document.getElementById('codeEditor_' + idx);
    if (el) {
        realAnswers[idx] = el.value;
        refreshCodingPalette();
        updateSectionProgress();
    }
}

// â”€â”€ Run test cases (JavaScript only) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function runTestCases(idx) {
    var el = document.getElementById('codeEditor_' + idx);
    if (!el) return;
    var code = el.value;

    // Find the question object
    var item = codingQuestions.find(function(c) { return c.origIdx === idx; });
    if (!item || !item.q.testCases) return;

    var lang = selectedLang[idx] || 'javascript';
    if (lang !== 'javascript') {
        var summary = document.getElementById('tcSummary_' + idx);
        if (summary) summary.innerHTML =
            '<span style="color:#f59e0b;"><i class="fas fa-info-circle" style="margin-right:5px;"></i>' +
            'Live test execution is only available for JavaScript. For other languages, verify your logic against the expected outputs above.</span>';
        return;
    }

    var tests = item.q.testCases;
    var passed = 0;

    tests.forEach(function(tc, ti) {
        var resultEl = document.getElementById('tcResult_' + idx + '_' + ti);
        var rowEl    = document.getElementById('tcRow_'    + idx + '_' + ti);
        if (!resultEl) return;

        try {
            // Execute user code in a sandboxed Function scope
            var userFn = new Function(code + '\n return ' + tc.fn + ';')();
            var result = userFn.apply(null, tc.args);

            // Normalise result for comparison
            var resultStr = normaliseResult(result);
            var expectedStr = normaliseExpected(tc.expected, result);
            var ok = (resultStr === expectedStr);

            if (ok) {
                passed++;
                resultEl.innerHTML = '<span style="color:#16a34a;font-weight:700;"><i class="fas fa-check-circle"></i> ' + escHtml(String(result)) + '</span>';
                rowEl.style.background = 'rgba(22,163,74,0.08)';
            } else {
                resultEl.innerHTML = '<span style="color:#dc2626;font-weight:700;"><i class="fas fa-times-circle"></i> ' + escHtml(String(result)) + '</span>';
                rowEl.style.background = 'rgba(220,38,38,0.08)';
            }
        } catch(e) {
            resultEl.innerHTML = '<span style="color:#f59e0b;font-weight:600;"><i class="fas fa-exclamation-triangle"></i> Error</span>';
            rowEl.style.background = 'rgba(245,158,11,0.08)';
        }
    });

    var summary = document.getElementById('tcSummary_' + idx);
    if (summary) {
        var allPass = passed === tests.length;
        summary.innerHTML =
            '<span style="color:' + (allPass ? '#16a34a' : passed > 0 ? '#f59e0b' : '#dc2626') + ';font-weight:700;">' +
            '<i class="fas fa-' + (allPass ? 'check-circle' : 'times-circle') + '" style="margin-right:5px;"></i>' +
            passed + ' / ' + tests.length + ' test cases passed' +
            (allPass ? ' â€” All tests passed!' : '') +
            '</span>';
    }
}

// Normalise a JS value to a comparable string
function normaliseResult(val) {
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    if (typeof val === 'object') return JSON.stringify(sortObjectKeys(val));
    return String(val);
}

// Normalise the expected string (written in shorthand like {a:2, b:1}) to match JSON
function normaliseExpected(expected, actualVal) {
    if (typeof actualVal === 'object' && actualVal !== null) {
        // Try to parse expected as JSON-like object
        try {
            // Convert {a:2, b:1} â†’ {"a":2,"b":1}
            var jsonLike = expected.replace(/([{,]\s*)([a-zA-Z_]\w*)\s*:/g, '$1"$2":');
            return JSON.stringify(sortObjectKeys(JSON.parse(jsonLike)));
        } catch(e) {}
    }
    // Strip surrounding quotes for string comparison
    var s = expected.trim();
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
        return s.slice(1, -1);
    }
    return s;
}

function sortObjectKeys(obj) {
    if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) return obj;
    var sorted = {};
    Object.keys(obj).sort().forEach(function(k) { sorted[k] = obj[k]; });
    return sorted;
}

// â”€â”€ loadRealQ kept for backward compat â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function loadRealQ(idx) { realIdx = idx; }

// â”€â”€ Navigation (legacy stubs â€” real nav handled by realNext/realPrev above) â”€â”€â”€

function showReview() {
    var answered    = Object.keys(realAnswers).length;
    var scoreable   = realQuestions.filter(function(q) { return q.type === 'mcq' || q.type === 'coding'; }).length;
    var notAnswered = scoreable - answered;
    document.getElementById('revAnswered').textContent    = answered;
    document.getElementById('revNotAnswered').textContent = Math.max(0, notAnswered);
    document.getElementById('revMarked').textContent      = realMarked.size;
    showPage('pageReview');
}

function backToReal() { showPage('pageReal'); }

function stopVoiceTimer() {
    if (voiceAuthInterval) { clearInterval(voiceAuthInterval); voiceAuthInterval = null; }
    if (voiceAuthRecorder && voiceAuthRecorder.state === 'recording') {
        try { voiceAuthRecorder.stop(); } catch(e) {}
    }
    var overlay = document.getElementById('voiceAuthOverlay');
    if (overlay) overlay.style.display = 'none';
}

function finalSubmit(isAutoSubmit, isTimerExpiry) {
    realAssessmentActive = false;
    clearInterval(realInterval);
    stopVoiceTimer();
    stopCamera();

    // Score only MCQ questions (scenario type is excluded from scoring)
    var mcqIdxs = [];
    realQuestions.forEach(function(q, i) { if (q.type === 'mcq') mcqIdxs.push(i); });

    var correct = 0, wrong = 0, skipped = 0;
    mcqIdxs.forEach(function(i) {
        var q = realQuestions[i];
        if (realAnswers[i] === undefined) skipped++;
        else if (realAnswers[i] === q.ans) correct++;
        else wrong++;
    });

    // IT only: coding questions answered count as correct
    var nonMcqAnswered = realQuestions.filter(function(q, i) {
        return q.type === 'coding' && realAnswers[i] !== undefined;
    }).length;
    var nonMcqTotal = realQuestions.filter(function(q) { return q.type === 'coding'; }).length;
    var nonMcqSkipped = nonMcqTotal - nonMcqAnswered;

    correct  += nonMcqAnswered;
    skipped  += nonMcqSkipped;

    // Score out of scoreable questions only (MCQ + coding; scenario excluded)
    var total = realQuestions.filter(function(q) { return q.type === 'mcq' || q.type === 'coding'; }).length;
    var pct   = Math.round((correct / total) * 100);
    var pass  = pct >= 50;

    var assessment = JSON.parse(localStorage.getItem('currentAssessment') || '{}');

    // â”€â”€ Cheating detected: redirect home (history already saved in triggerAutoSubmit) â”€â”€
    if (isAutoSubmit) {
        window.location.href = 'index.html';
        return;
    }

    // â”€â”€ Normal submit (manual or timer expiry): show result page â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    document.getElementById('resultJobLabel').textContent =
        (assessment.jobTitle || 'General') + ' at ' + (assessment.company || 'Hexinone');
    document.getElementById('resultPercent').textContent = pct + '%';
    document.getElementById('resCorrect').textContent  = correct;
    document.getElementById('resWrong').textContent    = wrong;
    document.getElementById('resSkipped').textContent  = skipped;

    var verdict = document.getElementById('resultVerdict');
    verdict.textContent = pass ? '✅ Qualified' : 'âŒ Disqualified';
    verdict.className = 'verdict ' + (pass ? 'pass' : 'fail');

    var circle = document.getElementById('resultCircle');
    circle.style.borderColor = pass ? '#16a34a' : '#dc2626';
    document.getElementById('resultPercent').style.color = pass ? '#16a34a' : '#dc2626';

    // Timer-expiry notice
    var timerNotice = document.getElementById('timerExpiryNotice');
    if (timerNotice) timerNotice.style.display = isTimerExpiry ? 'flex' : 'none';

    // Interview invite banner (qualified only)
    var inviteBanner = document.getElementById('resultInviteBanner');
    if (inviteBanner) inviteBanner.style.display = pass ? 'block' : 'none';

    var userData = JSON.parse(localStorage.getItem('user') || '{}');
    var historyKey = userData.identifier ? 'assessmentHistory_' + userData.identifier : 'assessmentHistory_guest';
    var history = JSON.parse(localStorage.getItem(historyKey) || '[]');
    history.unshift({
        pct: pct, correct: correct, wrong: wrong, skipped: skipped,
        jobTitle: assessment.jobTitle || 'General',
        company: assessment.company || 'Hexinone',
        date: new Date().toISOString()
    });
    localStorage.setItem(historyKey, JSON.stringify(history));

    // Notify backend â€” sends interview email if qualified
    if (userData.identifier) {
        fetch('/api/assessment/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email:    userData.identifier,
                fullName: userData.fullName || userData.name || 'Candidate',
                jobTitle: assessment.jobTitle || 'General',
                company:  assessment.company  || 'Hexinone',
                pct:      pct,
                pass:     pass
            })
        }).catch(function() {});
    }

    showPage('pageResult');
}
// Save assessment result to MongoDB after finalSubmit
function saveResultToDB(email, assessment, pct, correct, wrong, skipped, pass) {
    if (!email) return;
    fetch('/api/assessment/save-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: email,
            jobTitle: assessment.jobTitle || 'General',
            company:  assessment.company  || 'Hexinone',
            pct: pct, correct: correct, wrong: wrong, skipped: skipped,
            pass: pass, sector: assessment.type || 'IT'
        })
    }).catch(function() {});
}

// â”€â”€ Shared helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function escHtml(s) {
    if (!s) return '';
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function renderOptions(containerId, opts, selected, onChange) {
    var container = document.getElementById(containerId);
    var html = '';
    for (var i = 0; i < opts.length; i++) {
        html += '<label class="option-label ' + (selected === i ? 'selected' : '') + '">' +
            '<input type="radio" name="' + containerId + '" value="' + i + '" ' + (selected === i ? 'checked' : '') + '>' +
            escHtml(opts[i]) + '</label>';
    }
    container.innerHTML = html;
    container.querySelectorAll('input').forEach(function(inp) {
        inp.addEventListener('change', function() {
            var val = parseInt(inp.value);
            onChange(val);
            container.querySelectorAll('.option-label').forEach(function(l, j) {
                l.classList.toggle('selected', j === val);
            });
        });
    });
}

function buildPalette(id, total, current, answers, marked, onClick) {
    var el = document.getElementById(id);
    if (!el) return;
    var isReal = (id === 'realPalette');

    if (!isReal) {
        // Mock palette â€” simple numbered buttons (container already has .palette class)
        var html = '';
        for (var i = 0; i < total; i++) {
            var cls = 'p-btn';
            if (answers[i] !== undefined) cls += ' answered';
            if (marked.has && marked.has(i)) cls += ' marked';
            if (i === current) cls += ' current';
            html += '<button class="' + cls + '" onclick="' + onClick.name + '(' + i + ')">' + (i + 1) + '</button>';
        }
        el.innerHTML = html;
        return;
    }

    // Real palette â€” group by MCQ section and Coding section
    var mcqItems = [], codingItems = [];
    for (var i = 0; i < total; i++) {
        var q = realQuestions[i];
        if (!q || q.type === 'voice' || q.type === 'text') continue;
        if (q.type === 'mcq') mcqItems.push(i);
        else if (q.type === 'coding') codingItems.push(i);
    }

    function renderGroup(items, sectionLabel, sectionColor, sectionBg) {
        if (items.length === 0) return '';
        var out = '<div style="margin-bottom:14px;">';
        out += '<div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;">' +
            '<span style="background:' + sectionColor + ';color:#fff;border-radius:4px;padding:2px 7px;font-size:10px;font-weight:700;">' + sectionLabel + '</span>' +
            '<div style="flex:1;height:1px;background:' + sectionBg + ';"></div>' +
        '</div>';
        out += '<div style="display:flex;flex-wrap:wrap;gap:8px;">';
        items.forEach(function(i) {
            var q = realQuestions[i];
            var cls = 'p-btn';
            if (answers[i] !== undefined) cls += ' answered';
            if (marked.has && marked.has(i)) cls += ' marked';
            if (i === current) cls += ' current';
            var borderStyle = (q.type === 'coding' && answers[i] === undefined && i !== current)
                ? 'border:2px solid ' + sectionColor + ';' : '';
            out += '<button class="' + cls + '" style="' + borderStyle + '" onclick="' + onClick.name + '(' + i + ')" title="Q' + (i+1) + ' (' + q.type.toUpperCase() + ')">' + (i + 1) + '</button>';
        });
        out += '</div></div>';
        return out;
    }

    el.innerHTML =
        renderGroup(mcqItems,    'MCQ Section',    '#2563eb', '#bfdbfe') +
        renderGroup(codingItems, 'Coding Section', '#7c3aed', '#ddd6fe');
}

function updateTimerDisplay(textId, boxId, sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    document.getElementById(textId).textContent =
        (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    var box = document.getElementById(boxId);
    if (sec <= 60)       box.className = 'timer-box danger';
    else if (sec <= 300) box.className = 'timer-box warning';
    else                 box.className = 'timer-box';
}

function stopCamera() {
    if (camStream) { camStream.getTracks().forEach(function(t) { t.stop(); }); camStream = null; }
    stopFaceMatch();
}

// ── Face Match System ─────────────────────────────────────────────────────────
// Uses face-api.js (TinyFaceDetector + FaceRecognitionNet) to compare the live
// camera frame against the registered photo. Checks every 20s during real
// ══════════════════════════════════════════════════════════════════
// UNIFIED PROCTORING ENGINE
// Checks: face match, multiple faces, no face, head movement, noise
// 3 warnings → auto-close → redirect home
// ══════════════════════════════════════════════════════════════════

var PROCTOR_MAX_WARNS    = 3;
var proctorWarnCount     = 0;
var proctorCooldown      = false;
var proctorInterval      = null;
var proctorNoiseInterval = null;
var _proctorModelsLoaded = false;
var _proctorBusy         = false;
var _proctorRefDescriptor = null;  // descriptor from registered photo

var HEAD_YAW_THRESH   = 0.12;
var HEAD_PITCH_THRESH = 0.10;
var FACE_MATCH_DIST   = 0.72;     // euclidean distance threshold (raised for leniency)

function startFaceMatch() {
    proctorWarnCount      = 0;
    proctorCooldown       = false;
    _proctorBusy          = false;
    _proctorRefDescriptor = null;
    if (proctorInterval)      clearInterval(proctorInterval);
    if (proctorNoiseInterval) clearInterval(proctorNoiseInterval);

    if (typeof faceapi === 'undefined') {
        console.warn('[Proctor] faceapi not loaded');
        return;
    }

    var MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';
    Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68TinyNet.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
    ]).then(function() {
        _proctorModelsLoaded = true;
        console.log('[Proctor] Models ready');

        // Use exam live photo (captured during setup) as reference — same session, same lighting
        var userData = JSON.parse(localStorage.getItem('user') || '{}');
        var refPhoto = sessionStorage.getItem('examLivePhoto') || userData.photoData;
        if (refPhoto) {
            var img = new Image();
            img.onload = function() {
                faceapi.detectSingleFace(img,
                    new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.3 }))
                    .withFaceLandmarks(true).withFaceDescriptor()
                    .then(function(det) {
                        if (det) {
                            _proctorRefDescriptor = det.descriptor;
                            console.log('[Proctor] Reference face descriptor ready');
                        } else {
                            console.warn('[Proctor] No face found in reference photo');
                        }
                    });
            };
            img.src = refPhoto;
        }

        setTimeout(function() {
            if (!realAssessmentActive && !mockAssessmentActive) return;
            proctorInterval = setInterval(runProctorCheck, 1200);
        }, 3000);
    }).catch(function(e) {
        console.warn('[Proctor] model load failed:', e);
    });

    startNoiseMonitor();
}

function stopFaceMatch() {
    if (proctorInterval)      { clearInterval(proctorInterval);      proctorInterval      = null; }
    if (proctorNoiseInterval) { clearInterval(proctorNoiseInterval); proctorNoiseInterval = null; }
}

function runProctorCheck() {
    if ((!realAssessmentActive && !mockAssessmentActive) || proctorCooldown || _proctorBusy) return;
    if (!_proctorModelsLoaded) return;

    var videoId = realAssessmentActive ? 'monitorVideoReal' : 'monitorVideoMock';
    var video = document.getElementById(videoId);
    if (!video || !video.srcObject || video.readyState < 2) return;

    _proctorBusy = true;
    var opts = new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.4 });

    faceapi.detectAllFaces(video, opts).withFaceLandmarks(true).withFaceDescriptors()
        .then(function(detections) {
            _proctorBusy = false;
            if (!realAssessmentActive && !mockAssessmentActive || proctorCooldown) return;

            // ── No face ──
            if (!detections || detections.length === 0) {
                triggerProctorWarn('fa-eye-slash', 'Face Not Visible',
                    'You are not visible in the camera. Please sit directly in front of the camera with good lighting.');
                return;
            }

            // ── Multiple faces ──
            if (detections.length > 1) {
                triggerProctorWarn('fa-users', 'Multiple Faces Detected',
                    detections.length + ' faces detected. Only the registered candidate should be visible in the camera.');
                return;
            }

            // ── Face mismatch ──
            if (_proctorRefDescriptor && detections[0].descriptor) {
                var dist = faceapi.euclideanDistance(_proctorRefDescriptor, detections[0].descriptor);
                var pct  = Math.round(Math.max(0, 1 - dist / 1.2) * 100);
                if (dist > FACE_MATCH_DIST) {
                    triggerProctorWarn('fa-user-slash', 'Face Mismatch Detected',
                        'The person in the camera does not match the registered candidate (match: ' + pct + '%). Ensure you are the correct candidate.');
                    return;
                }
            }

            // ── Head pose from 68 landmarks ──
            var pts        = detections[0].landmarks.positions;
            var leftEye    = pts[36];
            var rightEye   = pts[45];
            var noseTip    = pts[30];
            var chin       = pts[8];
            var eyeMidX    = (leftEye.x + rightEye.x) / 2;
            var eyeMidY    = (leftEye.y + rightEye.y) / 2;
            var eyeSpan    = rightEye.x - leftEye.x;
            if (eyeSpan < 1) { updateProctorIndicator('ok', 0); return; }

            var yaw      = (noseTip.x - eyeMidX) / eyeSpan;
            var faceH    = chin.y - eyeMidY;
            var pitchDev = faceH > 1 ? ((noseTip.y - eyeMidY) / faceH) - 0.45 : 0;

            var direction = null;
            if      (yaw >  HEAD_YAW_THRESH)        direction = 'Right';
            else if (yaw < -HEAD_YAW_THRESH)        direction = 'Left';
            else if (pitchDev < -HEAD_PITCH_THRESH) direction = 'Up';
            else if (pitchDev >  HEAD_PITCH_THRESH) direction = 'Down';

            if (direction) {
                triggerProctorWarn('fa-arrows-alt', 'Head Turned ' + direction,
                    'Excessive head movement detected (' + direction + '). Please keep your head straight and face the camera directly.');
                return;
            }

            updateProctorIndicator('ok', 0);
        })
        .catch(function(e) {
            _proctorBusy = false;
            console.warn('[Proctor] detect error:', e);
        });
}

function startNoiseMonitor() {
    if (!camStream) return;
    try {
        var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        var analyser = audioCtx.createAnalyser();
        analyser.fftSize = 512;
        audioCtx.createMediaStreamSource(camStream).connect(analyser);
        var baseline = null, calibrated = false, noiseCooldown = false;
        setTimeout(function() { calibrated = true; }, 3000);
        proctorNoiseInterval = setInterval(function() {
            if (!realAssessmentActive && !mockAssessmentActive) { clearInterval(proctorNoiseInterval); return; }
            var data = new Uint8Array(analyser.frequencyBinCount);
            analyser.getByteFrequencyData(data);
            var avg = 0; for (var i = 0; i < data.length; i++) avg += data[i]; avg /= data.length;
            if (!calibrated) { baseline = baseline === null ? avg : baseline * 0.85 + avg * 0.15; return; }
            if (baseline === null) baseline = avg;
            if (avg > baseline + 25 && avg > 15 && !noiseCooldown && !proctorCooldown) {
                noiseCooldown = true;
                setTimeout(function() { noiseCooldown = false; }, 18000);
                triggerProctorWarn('fa-volume-up', 'Background Noise Detected',
                    'Unusual audio detected. Please ensure you are in a quiet environment. No other voices are allowed.');
            }
        }, 1000);
    } catch(e) {}
}

function triggerProctorWarn(icon, title, detail) {
    if (proctorCooldown || (!realAssessmentActive && !mockAssessmentActive)) return;
    proctorCooldown = true;
    proctorWarnCount++;
    updateProctorIndicator('warn', 0);
    if (proctorWarnCount >= PROCTOR_MAX_WARNS) {
        showProctorBanner(icon, title, detail, proctorWarnCount, true);
        setTimeout(function() {
            if (realAssessmentActive) {
                triggerAutoSubmit(title + ' — 3 warnings exhausted. Exam closed.');
            } else {
                mockAssessmentActive = false;
                stopFaceMatch();
                window.location.href = 'index.html';
            }
        }, 3000);
        return;
    }
    showProctorBanner(icon, title, detail, proctorWarnCount, false);
    setTimeout(function() { proctorCooldown = false; }, 5000);
}

function showProctorBanner(icon, title, detail, warnNum, isFinal) {
    var remaining = PROCTOR_MAX_WARNS - warnNum;
    var color     = (isFinal || warnNum >= 2) ? '#dc2626' : '#d97706';
    var bg        = (isFinal || warnNum >= 2) ? '#fef2f2' : '#fffbeb';
    var border    = (isFinal || warnNum >= 2) ? '#fca5a5' : '#fcd34d';

    var banner = document.getElementById('proctorTopBanner');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'proctorTopBanner';
        banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:9999;display:none;flex-direction:column;box-shadow:0 4px 20px rgba(0,0,0,0.25);';
        document.body.appendChild(banner);
    }

    banner.innerHTML =
        '<div style="background:' + color + ';padding:10px 20px;display:flex;align-items:center;gap:12px;">' +
            '<i class="fas ' + icon + '" style="font-size:18px;color:#fff;flex-shrink:0;"></i>' +
            '<span style="font-size:14px;font-weight:700;color:#fff;flex:1;">&#9888; ' + title +
                ' &mdash; Warning ' + warnNum + ' of ' + PROCTOR_MAX_WARNS + '</span>' +
            '<span style="font-size:12px;font-weight:700;background:rgba(255,255,255,0.25);color:#fff;padding:3px 10px;border-radius:20px;white-space:nowrap;">' +
                (isFinal ? 'Exam closing...' : remaining + ' left') +
            '</span>' +
        '</div>' +
        '<div style="background:' + bg + ';border-bottom:2px solid ' + border + ';padding:10px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;">' +
            '<div style="display:flex;align-items:center;gap:10px;flex:1;">' +
                '<i class="fas fa-info-circle" style="color:' + color + ';font-size:14px;flex-shrink:0;"></i>' +
                '<span style="font-size:13px;color:#1f2937;">' + detail + '</span>' +
            '</div>' +
            (isFinal ? '' :
                '<button onclick="document.getElementById(\'proctorTopBanner\').style.display=\'none\'" ' +
                'style="flex-shrink:0;padding:7px 18px;background:' + color + ';color:#fff;border:none;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;">' +
                    'Dismiss' +
                '</button>') +
        '</div>';

    banner.style.display = 'flex';

    // Auto-dismiss non-final banners after 8s
    if (!isFinal) {
        setTimeout(function() {
            if (banner) banner.style.display = 'none';
        }, 8000);
    }
}

function updateProctorIndicator(status, pct) {
    var bar = document.getElementById('faceMatchBar');
    if (!bar) {
        bar = document.createElement('span');
        bar.id = 'faceMatchBar';
        bar.style.cssText = 'font-size:11px;font-weight:700;padding:3px 10px;border-radius:10px;margin-left:8px;white-space:nowrap;';
        var mon = document.getElementById('monitorVideoReal');
        if (mon && mon.parentElement) mon.parentElement.appendChild(bar);
    }
    if (status === 'ok') {
        bar.style.background = '#dcfce7'; bar.style.color = '#166534';
        bar.innerHTML = '<i class="fas fa-check-circle" style="margin-right:3px;"></i>Face OK';
    } else if (status === 'warn') {
        bar.style.background = '#fef3c7'; bar.style.color = '#92400e';
        bar.innerHTML = '<i class="fas fa-exclamation-triangle" style="margin-right:3px;"></i>Warning ' + proctorWarnCount + '/3';
    } else {
        bar.style.background = '#fee2e2'; bar.style.color = '#991b1b';
        bar.innerHTML = '<i class="fas fa-user-slash" style="margin-right:3px;"></i>Mismatch';
    }
}

// Legacy aliases (used elsewhere in codebase)
function dismissFaceWarn() {
    var overlay = document.getElementById('faceWarnOverlay');
    if (overlay) overlay.style.display = 'none';
}
function updateFaceMatchIndicator(status, similarity) {
    updateProctorIndicator(status, Math.round((similarity || 0) * 100));
}

// ── Camera helpers ────────────────────────────────────────────────

function attachMonitor(videoId) {
    var video = document.getElementById(videoId);
    if (!video) return;
    if (camStream) { video.srcObject = camStream; return; }
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(function(stream) { camStream = stream; video.srcObject = stream; })
        .catch(function() {});
}

function stopCamera() {
    stopFaceMatch();
    if (camStream) { camStream.getTracks().forEach(function(t) { t.stop(); }); camStream = null; }
    if (liveCaptureStream) { liveCaptureStream.getTracks().forEach(function(t) { t.stop(); }); liveCaptureStream = null; }
}


// ── Feedback section ──────────────────────────────────────────────
var currentRating = 0;

function setRating(val) {
    currentRating = val;
    var stars = document.querySelectorAll('#ratingStars i');
    stars.forEach(function(star, idx) {
        if (idx < val) {
            star.className = 'fas fa-star active';
            star.style.color = '#f59e0b';
        } else {
            star.className = 'far fa-star';
            star.style.color = '#d1d5db';
        }
    });
}

// Hover effect
(function() {
    document.addEventListener('mouseover', function(e) {
        if (e.target && e.target.closest && e.target.closest('#ratingStars')) {
            var stars = document.querySelectorAll('#ratingStars i');
            var hovered = Array.prototype.indexOf.call(stars, e.target);
            if (hovered >= 0) {
                stars.forEach(function(s, i) {
                    s.style.color = i <= hovered ? '#f59e0b' : '#d1d5db';
                });
            }
        }
    });
    document.addEventListener('mouseout', function(e) {
        if (e.target && e.target.closest && e.target.closest('#ratingStars')) {
            // Restore to selected rating
            setRating(currentRating);
        }
    });
})();

function submitFeedback() {
    var text   = (document.getElementById('feedbackText') || {}).value || '';
    var rating = currentRating;

    if (rating === 0) {
        // Highlight stars to prompt selection
        var starsEl = document.getElementById('ratingStars');
        if (starsEl) {
            starsEl.style.animation = 'none';
            starsEl.style.outline = '2px solid #f59e0b';
            starsEl.style.borderRadius = '6px';
            setTimeout(function() { starsEl.style.outline = 'none'; }, 1500);
        }
        alert('Please rate your experience before submitting.');
        return;
    }

    // Save feedback locally
    var userData   = JSON.parse(localStorage.getItem('user') || '{}');
    var assessment = JSON.parse(localStorage.getItem('currentAssessment') || '{}');
    var feedbackKey = 'feedback_' + (userData.identifier || 'guest');
    var feedbacks   = JSON.parse(localStorage.getItem(feedbackKey) || '[]');
    feedbacks.unshift({
        rating:   rating,
        text:     text.trim(),
        jobTitle: assessment.jobTitle || 'General',
        company:  assessment.company  || 'Hexinone',
        date:     new Date().toISOString()
    });
    localStorage.setItem(feedbackKey, JSON.stringify(feedbacks));

    // Send to server (non-blocking)
    if (userData.identifier) {
        fetch('/api/feedback/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                identifier: userData.identifier,
                fullName:   userData.fullName || '',
                rating:     rating,
                text:       text.trim(),
                jobTitle:   assessment.jobTitle || 'General',
                company:    assessment.company  || 'Hexinone'
            })
        }).catch(function() {});
    }

    // Show thank-you then redirect
    var btn = document.querySelector('[onclick="submitFeedback()"]');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-check-circle" style="margin-right:6px;"></i>Thank you for your feedback!';
        btn.style.background = '#16a34a';
    }
    setTimeout(function() { window.location.href = 'index.html'; }, 1500);
}

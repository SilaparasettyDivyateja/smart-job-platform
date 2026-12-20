// -- State --
let currentCourse = null;
let currentTopic  = null;
let currentQuiz   = null;

function setHero(visible) {
  const hero = document.querySelector('.lh-hero');
  if (hero) hero.classList.toggle('hidden', !visible);
}

// -- Render course grid --
function showCourses() {
  currentCourse = null; currentTopic = null;
  setHero(true);
  document.getElementById('courseView').style.display = '';
  document.getElementById('topicView').style.display   = 'none';
  document.getElementById('contentView').style.display = 'none';
  const grid = document.getElementById('courseGrid');
  grid.innerHTML = courses.map(c => `
    <div class="course-card" onclick="showTopics('${c.id}')">
      <span class="ci"><i class="${c.icon}" style="color:${c.color}"></i></span>
      <div class="cn">${c.name}</div>
      <div class="cs">${c.topics.length} topics</div>
    </div>`).join('');
  document.getElementById('breadcrumb').innerHTML =
    `<span onclick="showCourses()"><i class="fas fa-home"></i> Learning Hub</span>`;
}

// -- Render topic list --
function showTopics(cid) {
  currentCourse = courses.find(c => c.id === cid);
  currentTopic  = null;
  setHero(true);
  document.getElementById('courseView').style.display  = 'none';
  document.getElementById('topicView').style.display   = '';
  document.getElementById('contentView').style.display = 'none';
  document.getElementById('topicHeader').innerHTML =
    `<span class="topic-icon"><i class="${currentCourse.icon}" style="color:${currentCourse.color}"></i></span>
     <div><div class="topic-title">${currentCourse.name}</div>
     <div class="topic-sub">${currentCourse.topics.length} topics</div></div>`;
  document.getElementById('topicList').innerHTML = currentCourse.topics.map(t => `
    <div class="topic-item">
      <span class="ti-name">${t}</span>
      <div class="ti-btns">
        <button class="btn-theory"  onclick="showConcept('${t}')">Concept</button>
        <button class="btn-example" onclick="showExample('${t}')">Example</button>
      </div>
    </div>`).join('');
  document.getElementById('breadcrumb').innerHTML =
    `<span onclick="showCourses()"><i class="fas fa-home"></i> Learning Hub</span>
     <i class="fas fa-chevron-right"></i>
     <span onclick="showTopics('${cid}')">${currentCourse.name}</span>`;
}

// -- Show theory --
function showConcept(topic) {
  currentTopic = topic;
  const cid    = currentCourse.id;
  const theory = (theoryContent[cid] && theoryContent[cid][topic])
    || `<p>Concept content for <strong>${topic}</strong> in ${currentCourse.name} is coming soon.</p>`;
  currentQuiz = (quizData[cid] && quizData[cid][topic]) || null;
  const hasQuiz = currentQuiz && currentQuiz.length > 0;

  // Build Q&A section
  const qas = (typeof topicQA !== 'undefined' && topicQA[cid] && topicQA[cid][topic]) || [];
  const qaHtml = qas.length ? `
    <div style="margin-top:28px;">
      <h4 style="font-size:15px;font-weight:800;color:#1f2937;margin:0 0 14px;display:flex;align-items:center;gap:8px;">
        <i class="fas fa-question-circle" style="color:#7c3aed;"></i> Topic Questions
      </h4>
      ${qas.map((item, i) => `
        <div style="border:1.5px solid #e5e7eb;border-radius:10px;margin-bottom:10px;overflow:hidden;">
          <button onclick="toggleAnswer(${i},'${cid}','${topic.replace(/'/g,"\\'")}',this)"
            style="width:100%;text-align:left;background:#f9fafb;border:none;padding:13px 16px;font-size:13.5px;font-weight:600;color:#1f2937;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <span>Q${i+1}. ${item.q}</span>
            <i class="fas fa-chevron-down" style="color:#7c3aed;font-size:11px;flex-shrink:0;transition:transform .2s;"></i>
          </button>
          <div id="qa-ans-${i}" style="display:none;padding:13px 16px;background:#faf5ff;border-top:1px solid #e9d5ff;font-size:13px;color:#374151;line-height:1.75;">
            ${item.a}
          </div>
        </div>`).join('')}
    </div>` : '';

  const panel = document.getElementById('contentPanel');
  panel.innerHTML =
    `<h3><i class="fas fa-file-alt" style="color:#16a34a;"></i> Concept &mdash; ${topic}</h3>
     <div class="theory-body">
       <h4 style="color:#16a34a;">${topic}</h4>
       ${theory}
     </div>
     ${qaHtml}
     <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">
       <button class="btn-theory" onclick="showTopics('${cid}')">&#8592; Back to Topics</button>
       <button class="btn-example" onclick="showExample('${topic}')"><i class="fas fa-code"></i> View Example</button>
       ${hasQuiz ? `<button class="btn-quiz" onclick="toggleQuiz()"><i class="fas fa-question-circle"></i> Take Quiz</button>` : ''}
     </div>
     <div id="quizSection" style="display:none;margin-top:24px;"></div>`;
  document.getElementById('topicView').style.display   = 'none';
  document.getElementById('contentView').style.display = '';
  setHero(false);
  document.getElementById('breadcrumb').innerHTML =
    `<span onclick="showCourses()"><i class="fas fa-home"></i> Learning Hub</span>
     <i class="fas fa-chevron-right"></i>
     <span onclick="showTopics('${cid}')">${currentCourse.name}</span>
     <i class="fas fa-chevron-right"></i>
     <span>${topic}</span>`;
}

function toggleAnswer(i, cid, topic, btn) {
  const ans = document.getElementById('qa-ans-' + i);
  const icon = btn.querySelector('i.fa-chevron-down, i.fa-chevron-up');
  if (!ans) return;
  const open = ans.style.display !== 'none';
  ans.style.display = open ? 'none' : '';
  if (icon) { icon.className = open ? 'fas fa-chevron-down' : 'fas fa-chevron-up'; icon.style.color = '#7c3aed'; }
}

function hrToggleAnswer(btn) {
  const panel = document.getElementById('hrAnswerPanel');
  if (!panel) return;
  const open = panel.style.display !== 'none';
  panel.style.display = open ? 'none' : '';
  btn.innerHTML = open
    ? '<i class="fas fa-eye" style="margin-right:4px;"></i>View Answer'
    : '<i class="fas fa-eye-slash" style="margin-right:4px;"></i>Hide Answer';
  // Populate on first open
  if (!open && panel.textContent.trim() === '') {
    const cid   = currentCourse && currentCourse.id;
    const topic = currentTopic;
    const ch    = (typeof challengeData !== 'undefined' && cid && topic)
      ? (challengeData[cid] && challengeData[cid][topic]) : null;
    if (ch && ch.solution) panel.textContent = ch.solution;
  }
}

// -- Show example --
function showExample(topic) {
  currentTopic = topic;
  const cid  = currentCourse.id;
  const content = (exampleCode[cid] && exampleCode[cid][topic]) || null;
  const panel = document.getElementById('contentPanel');
  const isHtmlCourse = ['verbal','aptitude'].includes(cid);

  if (isHtmlCourse && content) {
    panel.innerHTML =
      `<h3><i class="fas fa-lightbulb" style="color:#f59e0b;"></i> Examples &mdash; ${topic}</h3>
       <div class="theory-body">${content}</div>
       <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
         <button class="btn-theory" onclick="showTopics('${cid}')">&#8592; Back to Topics</button>
         <button class="btn-theory" onclick="showConcept('${topic}')">&#128218; View Concept</button>
       </div>`;
  } else {
    const challenge = (challengeData && challengeData[cid] && challengeData[cid][topic]) || null;
    const code = (challenge && challenge.starterCode) || content || `// Example for ${topic} in ${currentCourse.name} coming soon!\n`;
    const langLabel = currentCourse.name;

    // Build left panel: coding question + hints + test cases (no View Answer here)
    let leftHtml = '';
    if (challenge) {
      const hintsHtml = challenge.hints.map(h => `<li>${h}</li>`).join('');
      const tcHtml = challenge.testCases.map(tc =>
        `<tr><td style="padding:4px 10px;border:1px solid #e5e7eb;font-family:monospace;font-size:12px;">${tc.input}</td>
             <td style="padding:4px 10px;border:1px solid #e5e7eb;font-family:monospace;font-size:12px;">${tc.expected}</td></tr>`
      ).join('');
      leftHtml = `
        <div style="margin-bottom:14px;">
          <span style="background:#eff6ff;color:#2563eb;font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;border:1px solid #bfdbfe;">CODING CHALLENGE</span>
        </div>
        <h4 style="color:#1f2937;font-size:15px;font-weight:800;margin:0 0 8px;">${challenge.question}</h4>
        <p style="color:#374151;font-size:13px;line-height:1.7;margin:0 0 14px;">${challenge.description}</p>
        <div style="background:#fefce8;border:1px solid #fde68a;border-radius:8px;padding:12px 14px;margin-bottom:14px;">
          <p style="font-size:12px;font-weight:700;color:#92400e;margin:0 0 6px;"><i class="fas fa-lightbulb" style="margin-right:5px;"></i>Hints</p>
          <ul style="margin:0;padding-left:18px;font-size:12px;color:#78350f;line-height:1.8;">${hintsHtml}</ul>
        </div>
        <div>
          <p style="font-size:12px;font-weight:700;color:#374151;margin:0 0 6px;"><i class="fas fa-flask" style="margin-right:5px;color:#7c3aed;"></i>Test Cases</p>
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead><tr>
              <th style="padding:5px 10px;background:#f3f4f6;border:1px solid #e5e7eb;text-align:left;color:#6b7280;">Input</th>
              <th style="padding:5px 10px;background:#f3f4f6;border:1px solid #e5e7eb;text-align:left;color:#6b7280;">Expected Output</th>
            </tr></thead>
            <tbody>${tcHtml}</tbody>
          </table>
        </div>`;
    } else {
      const theorySnippet = (theoryContent[cid] && theoryContent[cid][topic])
        ? `<h4>${topic}</h4>${theoryContent[cid][topic]}`
        : `<h4>${topic}</h4><p>Study the example code on the right. Click <strong>View Concept</strong> for full notes.</p>`;
      leftHtml = `<div class="theory-body">${theorySnippet}</div>`;
    }

    // View Answer button shown on right panel only if solution exists
    const hasAnswer = challenge && challenge.solution;
    const viewAnswerBtn = hasAnswer ? `<button class="hr-theme-btn" onclick="hrToggleAnswer(this)" style="color:#86efac;border-color:#86efac;"><i class="fas fa-eye" style="margin-right:4px;"></i>View Answer</button>` : '';

    panel.innerHTML =
      `<h3><i class="fas fa-code" style="color:#2563eb;"></i> Example &mdash; ${topic}</h3>
       <div class="hr-editor-wrap">
         <div class="hr-problem-panel">${leftHtml}</div>
         <div class="hr-code-panel">
           <div class="hr-code-toolbar">
             <span style="color:#9ca3af;font-size:12px;font-weight:600;">Language</span>
             <select class="hr-lang-select" id="hrLangSelect">
               <option selected>${langLabel}</option>
             </select>
             <div class="hr-toolbar-right">
               ${viewAnswerBtn}
               <button class="hr-theme-btn" onclick="hrToggleTheme()"><i class="fas fa-adjust"></i> Theme</button>
             </div>
           </div>
           <div class="hr-code-body">
             <div class="hr-line-nums" id="hrLineNums">1</div>
             <textarea class="hr-textarea" id="codeEditor" spellcheck="false"
               oninput="hrUpdateLines()"
               onscroll="hrSyncScroll()">${code}</textarea>
           </div>
           <div class="hr-answer-panel" id="hrAnswerPanel" style="display:none;background:#111827;border-top:1.5px solid #2d2d3f;padding:14px 16px;font-family:'Courier New',monospace;font-size:12.5px;color:#86efac;white-space:pre;overflow-x:auto;line-height:1.75;max-height:200px;overflow-y:auto;"></div>
           <div class="hr-code-footer">
             <span class="hr-footer-left" id="hrCursor">Line: 1  Col: 1</span>
             <div class="hr-footer-right">
               <button class="btn-run" onclick="hrRunCode()"><i class="fas fa-play"></i> Run Code</button>
               <button class="btn-submit" onclick="hrSubmitCode()"><i class="fas fa-paper-plane"></i> Submit Code</button>
             </div>
           </div>
           <div class="hr-output" id="hrOutput" style="display:none;"></div>
         </div>
       </div>
       <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">
         <button class="btn-theory" onclick="showTopics('${cid}')">&#8592; Back to Topics</button>
         <button class="btn-theory" onclick="showConcept('${topic}')">&#128218; View Concept</button>
       </div>`;

    setTimeout(hrUpdateLines, 0);
  }

  document.getElementById('topicView').style.display   = 'none';
  document.getElementById('contentView').style.display = '';
  setHero(false);
  document.getElementById('breadcrumb').innerHTML =
    `<span onclick="showCourses()"><i class="fas fa-home"></i> Learning Hub</span>
     <i class="fas fa-chevron-right"></i>
     <span onclick="showTopics('${cid}')">${currentCourse.name}</span>
     <i class="fas fa-chevron-right"></i>
     <span>${topic}</span>`;
}

// -- HackerRank editor helpers --
let hrDarkTheme = true;

function hrUpdateLines() {
  const ta = document.getElementById('codeEditor');
  const ln = document.getElementById('hrLineNums');
  const cursor = document.getElementById('hrCursor');
  if (!ta || !ln) return;
  const lines = ta.value.split('\n').length;
  ln.innerHTML = Array.from({length: lines}, (_, i) => i + 1).join('<br>');
  // cursor position
  const text = ta.value.substring(0, ta.selectionStart);
  const row = text.split('\n').length;
  const col = text.split('\n').pop().length + 1;
  if (cursor) cursor.textContent = `Line: ${row}  Col: ${col}`;
}

function hrSyncScroll() {
  const ta = document.getElementById('codeEditor');
  const ln = document.getElementById('hrLineNums');
  if (ta && ln) ln.scrollTop = ta.scrollTop;
}

function hrToggleTheme() {
  hrDarkTheme = !hrDarkTheme;
  const panel = document.querySelector('.hr-code-panel');
  const ta    = document.getElementById('codeEditor');
  const body  = document.querySelector('.hr-code-body');
  if (!panel) return;
  if (hrDarkTheme) {
    panel.style.background = '#1e1e2e';
    if (ta) { ta.style.background='#1e1e2e'; ta.style.color='#cdd6f4'; }
  } else {
    panel.style.background = '#ffffff';
    if (ta) { ta.style.background='#f9fafb'; ta.style.color='#1f2937'; }
  }
}

// Languages that can be executed in the browser sandbox
const JS_EXECUTABLE = ['javascript'];

function normalizeCode(code) {
  return code.replace(/\/\/[^\n]*/g, '')   // strip // comments
             .replace(/\/\*[\s\S]*?\*\//g, '') // strip /* */ comments
             .replace(/\s+/g, ' ')          // collapse whitespace
             .trim()
             .toLowerCase();
}

function codeMatchesSolution(userCode, solution) {
  return normalizeCode(userCode) === normalizeCode(solution);
}

function hrRunCode() {
  const out = document.getElementById('hrOutput');
  const ta  = document.getElementById('codeEditor');
  if (!out || !ta) return;
  out.style.display = '';

  const cid       = currentCourse && currentCourse.id;
  const topic     = currentTopic;
  const challenge = (typeof challengeData !== 'undefined' && cid && topic)
    ? (challengeData[cid] && challengeData[cid][topic]) : null;

  if (!challenge) {
    out.style.color = '#86efac';
    out.textContent = '▶ Output:\n[Connect a backend to execute real code for this topic]';
    return;
  }

  const userCode = ta.value;

  // JS-only: run in sandbox
  if (JS_EXECUTABLE.includes(cid)) {
    const logs = [];
    const fakeConsole = { log: (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')) };
    try {
      // eslint-disable-next-line no-new-func
      new Function('console', userCode)(fakeConsole);
      const output   = logs.join('\n') || '(no output)';
      const expected = challenge.testCases[0] ? challenge.testCases[0].expected : '';
      const pass     = output.trim() === expected.trim();
      out.style.color   = pass ? '#86efac' : '#fca5a5';
      out.textContent   = `▶ Output:\n${output}\n\n${pass ? '✔ Matches expected output!' : '✗ Expected:\n' + expected}`;
    } catch (e) {
      out.style.color = '#fca5a5';
      out.textContent = `▶ Error:\n${e.message}`;
    }
    return;
  }

  // Compiled / server-side languages: compare against solution
  if (challenge.solution) {
    const match = codeMatchesSolution(userCode, challenge.solution);
    out.style.color = match ? '#86efac' : '#fbbf24';
    if (match) {
      out.textContent = `▶ Output:\n${challenge.testCases.map(tc => tc.expected).join('\n')}\n\n✔ Correct! Your code matches the expected solution.`;
    } else {
      out.textContent = `▶ Output:\n[${currentCourse.name} requires a server to execute]\n\nExpected output:\n${challenge.testCases.map(tc => `  ${tc.expected}`).join('\n')}\n\nHint: Check your logic against the test cases above.`;
    }
  } else {
    out.style.color = '#9ca3af';
    out.textContent = `▶ Output:\n[${currentCourse.name} code runs on a server]\n\nExpected output:\n${challenge.testCases.map(tc => `  ${tc.expected}`).join('\n')}`;
  }
}

function hrSubmitCode() {
  const out = document.getElementById('hrOutput');
  const ta  = document.getElementById('codeEditor');
  if (!out || !ta) return;
  out.style.display = '';

  const cid       = currentCourse && currentCourse.id;
  const topic     = currentTopic;
  const challenge = (typeof challengeData !== 'undefined' && cid && topic)
    ? (challengeData[cid] && challengeData[cid][topic]) : null;

  if (!challenge) {
    out.style.color = '#86efac';
    out.textContent = '✔ Code submitted successfully!';
    return;
  }

  const userCode = ta.value;

  // JS-only: run each test case in sandbox
  if (JS_EXECUTABLE.includes(cid)) {
    let allPass = true;
    const results = [];
    challenge.testCases.forEach((tc, i) => {
      const testLogs = [];
      const tc_console = { log: (...args) => testLogs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')) };
      try {
        // eslint-disable-next-line no-new-func
        new Function('console', userCode)(tc_console);
        const output = testLogs.join('\n').trim();
        const pass   = output === tc.expected.trim();
        if (!pass) allPass = false;
        results.push(`Test ${i+1}: ${pass ? '✔ Passed' : '✗ Failed'} | Expected: ${tc.expected} | Got: ${output || '(no output)'}`);
      } catch (e) {
        allPass = false;
        results.push(`Test ${i+1}: ✗ Error — ${e.message}`);
      }
    });
    out.style.color = allPass ? '#86efac' : '#fca5a5';
    out.textContent = (allPass ? '✔ All test cases passed!\n\n' : '✗ Some tests failed.\n\n') + results.join('\n');
    return;
  }

  // Compiled / server-side languages: solution similarity check
  if (challenge.solution) {
    const match = codeMatchesSolution(userCode, challenge.solution);
    const results = challenge.testCases.map((tc, i) =>
      `Test ${i+1}: ${match ? '✔ Passed' : '○ Pending'} | Input: ${tc.input} | Expected: ${tc.expected}`
    );
    out.style.color = match ? '#86efac' : '#fbbf24';
    out.textContent = match
      ? `✔ All test cases passed!\n\n${results.join('\n')}`
      : `○ Submitted — ${currentCourse.name} needs a server to verify.\n\nExpected results:\n${results.join('\n')}\n\nTip: Click "View Answer" to compare your solution.`;
  } else {
    out.style.color = '#9ca3af';
    out.textContent = `○ Submitted — connect a backend to run ${currentCourse.name} code.`;
  }
}

// -- Toggle quiz --
function toggleQuiz() {
  const section = document.getElementById('quizSection');
  if (section.style.display === 'none') {
    section.style.display = '';
    section.innerHTML = buildQuiz();
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    section.style.display = 'none';
    section.innerHTML = '';
  }
}

// -- Build quiz --
function buildQuiz() {
  const qs = currentQuiz;
  if (!qs || !qs.length) return '';
  return `<div class="quiz-wrap">
    <h3 style="margin-top:0;"><i class="fas fa-question-circle" style="color:#2563eb;"></i> Quick Quiz</h3>
    ${qs.map((q, qi) => `
      <div class="quiz-q">
        <p>${qi + 1}. ${q.q}</p>
        <div class="quiz-opt">
          ${q.opts.map((o, oi) => `
            <label>
              <input type="radio" name="q${qi}" value="${oi}"> ${o}
            </label>`).join('')}
        </div>
      </div>`).join('')}
    <button class="btn-submit-quiz" onclick="submitQuiz()">Submit Quiz</button>
    <div id="quizResult" class="quiz-result" style="display:none;"></div>
  </div>`;
}

// -- Submit quiz --
function submitQuiz() {
  const qs = currentQuiz;
  if (!qs) return;
  let correct = 0;
  qs.forEach((q, qi) => {
    const sel = document.querySelector(`input[name="q${qi}"]:checked`);
    if (sel && parseInt(sel.value) === q.ans) correct++;
  });
  const pct  = Math.round((correct / qs.length) * 100);
  const pass = pct >= 60;
  const res  = document.getElementById('quizResult');
  res.style.display = '';
  res.className = 'quiz-result ' + (pass ? 'pass' : 'fail');
  res.innerHTML = pass
    ? `&#127881; Great job! You scored ${correct}/${qs.length} (${pct}%). Keep it up!`
    : `&#128218; You scored ${correct}/${qs.length} (${pct}%). Review the theory and try again!`;
  res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// -- Init --
showCourses();
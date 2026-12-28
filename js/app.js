// ÔnTSA.vn — Bộ định tuyến SPA, động cơ phòng thi 3 phần khóa giờ, luyện tập tức thì, Google Login & tích hợp AI
import { MODULES, getModuleById } from './data/curriculum.js';
import { LESSON_CONTENT } from './data/lessons.js';
import { MOCK_EXAMS, ALL_QUESTIONS, PASSAGES, SCIENCE_CASES, getExamById } from './data/questionBank.js';
import { ESSAY_PROMPTS } from './data/essays.js';
import { AI_PROVIDERS } from './config.js';
import {
  loadState,
  loadSettings,
  saveSettings,
  getCurrentUser,
  getGoogleClientId,
  getActiveAiConfig,
  loginWithGoogleCredential,
  registerLocalAccount,
  loginLocalAccount,
  loginAsGuest,
  logoutAccount,
  toggleLessonDone,
  recordDrillResult,
  recordWrongQuestions,
  recordExamResult,
  toggleRoadmapTask,
  updateRoadmapDates,
  saveEssaySubmission,
  exportAllDataJson,
  importAllDataJson,
  clearProgressData,
} from './storage.js';
import {
  testAiConnection,
  gradeEssayWithAi,
  askAiQuestionTutor,
  askAiLessonTutor,
  askAiStudyPlan,
} from './aiClient.js';
import {
  escapeHtml,
  evaluateQuestion,
  formatAnswerSummary,
  formatDuration,
  renderRichText,
  renderAiMarkdown,
} from './mathFormat.js';
import { icon } from './icons.js';

import { renderHomeView } from './views/home.js';
import { renderModuleView } from './views/moduleView.js';
import { renderLessonView } from './views/lessonView.js';
import { renderPracticeHubView } from './views/practiceView.js';
import { renderExamCatalogView, renderContextPanel, renderQuestionWidget } from './views/examView.js';
import { renderEssayView, renderEssayGradeResult } from './views/essayView.js';
import { renderRoadmapView } from './views/roadmapView.js';
import { renderReportView } from './views/reportView.js';
import { renderSettingsView } from './views/settingsView.js';
import { renderAuthView } from './views/authView.js';
import { renderGuideView } from './views/guideView.js';

let activeTimerId = null;
let gisRetryId = null;
let homeFilter = { section: 'all', level: 'all' };
let activePhase = 'p1';
let currentDragChip = '';

function clearActiveTimers() {
  if (activeTimerId) { clearInterval(activeTimerId); activeTimerId = null; }
  if (gisRetryId) { clearTimeout(gisRetryId); gisRetryId = null; }
}

function showToast(msg) {
  const host = document.getElementById('toast-host');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => {
    el.style.transition = 'opacity .25s ease, transform .25s ease';
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

function syncChrome() {
  const user = getCurrentUser();
  const headerAuth = document.getElementById('header-auth');
  const sbAvatar = document.getElementById('sb-avatar');
  if (user) {
    const inner = user.picture
      ? `<img src="${escapeHtml(user.picture)}" alt="${escapeHtml(user.name)}">`
      : escapeHtml(user.name.charAt(0).toUpperCase());
    if (headerAuth) {
      headerAuth.innerHTML = `
        <a class="user-pill" href="#/dang-nhap" title="Tài khoản ${escapeHtml(user.name)}">
          <span class="avatar-circle av-${user.avatarColor || 0}">${inner}</span>
          <span class="uname">${escapeHtml(user.name)}</span>
        </a>`;
    }
    if (sbAvatar) {
      sbAvatar.innerHTML = inner;
      sbAvatar.title = user.email ? `${user.name} (${user.email})` : user.name;
    }
  } else {
    if (headerAuth) headerAuth.innerHTML = `<a class="btn btn-primary btn-sm" href="#/dang-nhap">Đăng nhập</a>`;
    if (sbAvatar) {
      sbAvatar.innerHTML = icon('user');
      sbAvatar.title = 'Đăng nhập Google';
    }
  }

  const ai = getActiveAiConfig();
  const ready = Boolean(ai.apiKey || ai.provider === 'kiro');
  const dot = document.getElementById('ai-status-dot');
  const txt = document.getElementById('ai-status-text');
  if (dot) dot.classList.toggle('ready', ready);
  if (txt) txt.textContent = ready ? `${ai.provider.toUpperCase()} sẵn sàng` : 'Cấu hình AI';
}

function setActiveNav(navKey) {
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === navKey));
  document.querySelectorAll('[data-sb]').forEach((a) => a.classList.toggle('active', a.dataset.sb === navKey));
}

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const segs = path.split('/').filter(Boolean);
  return { path, segs, params: new URLSearchParams(queryPart) };
}

function mountGoogleSignInButton(attempt = 0) {
  const slot = document.getElementById('google-btn-slot');
  const cid = getGoogleClientId();
  if (!slot || !cid) return;

  if (!window.google?.accounts?.id) {
    if (attempt < 10) {
      gisRetryId = setTimeout(() => mountGoogleSignInButton(attempt + 1), 350);
    } else {
      slot.innerHTML = `<div class="alert alert-warn" style="width:100%;font-size:12px;">Không tải được script Google Identity Services (kiểm tra kết nối mạng hoặc trình chặn quảng cáo).</div>`;
    }
    return;
  }
  try {
    window.google.accounts.id.initialize({
      client_id: cid,
      callback: (resp) => {
        try {
          const user = loginWithGoogleCredential(resp.credential);
          syncChrome();
          showToast(`Đăng nhập Google thành công! Chào ${user.name}.`);
          location.hash = '#/';
        } catch (err) {
          showToast(`Lỗi đăng nhập Google: ${err.message}`);
        }
      },
    });
    slot.innerHTML = '';
    window.google.accounts.id.renderButton(slot, {
      theme: 'outline',
      size: 'large',
      text: 'signin_with',
      shape: 'rectangular',
      width: 340,
      locale: 'vi',
    });
  } catch (err) {
    slot.innerHTML = `<div class="alert alert-error" style="width:100%;font-size:12px;">Lỗi khởi tạo Google Login: ${escapeHtml(err.message)}</div>`;
  }
}

// =========================================================================
// ĐỘNG CƠ CHẠY BÀI THI & LUYỆN TẬP TƯƠNG TÁC (Hỗ trợ cả 5 dạng câu hỏi TSA)
// =========================================================================
function bindQuestionInputs(container, q, getAns, setAns, rerender, locked) {
  if (locked) return;

  container.querySelectorAll('[data-ans-mcq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setAns(Number(btn.dataset.ansMcq));
      rerender();
    });
  });

  const textInput = container.querySelector('#q-text-input');
  if (textInput) {
    textInput.addEventListener('input', () => setAns(textInput.value));
    textInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const checkBtn = container.querySelector('[data-action="check-now"]');
        if (checkBtn) checkBtn.click();
      }
    });
  }

  container.querySelectorAll('[data-ans-tf]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [idxStr, valStr] = btn.dataset.ansTf.split(':');
      const idx = Number(idxStr);
      const cur = Array.isArray(getAns()) ? [...getAns()] : q.statements.map(() => null);
      cur[idx] = valStr === 'true';
      setAns(cur);
      rerender();
    });
  });

  container.querySelectorAll('[data-bank-chip]').forEach((chip) => {
    const val = chip.dataset.bankChip;
    chip.addEventListener('click', () => {
      currentDragChip = currentDragChip === val ? '' : val;
      rerender();
    });
    chip.addEventListener('dragstart', (e) => {
      e.dataTransfer?.setData('text/plain', val);
      currentDragChip = val;
    });
  });

  container.querySelectorAll('[data-blank-slot]').forEach((slot) => {
    const idx = Number(slot.dataset.blankSlot);
    slot.addEventListener('click', () => {
      if (!currentDragChip) {
        showToast('Hãy bấm chọn 1 ô đáp án ở khung ngân hàng phía trên trước.');
        return;
      }
      const cur = Array.isArray(getAns()) ? [...getAns()] : q.blanks.map(() => '');
      cur[idx] = currentDragChip;
      currentDragChip = '';
      setAns(cur);
      rerender();
    });
    slot.addEventListener('dragover', (e) => e.preventDefault());
    slot.addEventListener('drop', (e) => {
      e.preventDefault();
      const val = e.dataTransfer?.getData('text/plain') || currentDragChip;
      if (!val) return;
      const cur = Array.isArray(getAns()) ? [...getAns()] : q.blanks.map(() => '');
      cur[idx] = val;
      currentDragChip = '';
      setAns(cur);
      rerender();
    });
  });

  container.querySelectorAll('[data-blank-clear]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.blankClear);
      const cur = Array.isArray(getAns()) ? [...getAns()] : q.blanks.map(() => '');
      cur[idx] = '';
      setAns(cur);
      rerender();
    });
  });
}

function attachAiTutorButton(container, q, userAnsText) {
  const btn = container.querySelector('#btn-ask-ai-q');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const out = container.querySelector('#ai-q-output');
    btn.disabled = true;
    out.innerHTML = `<div class="explain-ai-out">Đang hỏi gia sư AI...</div>`;
    try {
      let ctx = '';
      if (q.passageId && PASSAGES[q.passageId]) {
        ctx = PASSAGES[q.passageId].paragraphs.join('\n');
      } else if (q.caseId && SCIENCE_CASES[q.caseId]) {
        ctx = `${SCIENCE_CASES[q.caseId].title}: ${SCIENCE_CASES[q.caseId].text}`;
      }
      const reply = await askAiQuestionTutor(q, userAnsText, ctx);
      out.innerHTML = `<div class="explain-ai-out"><strong>${icon('sparkle')} Gia sư AI giải thích sâu hơn:</strong><div style="margin-top:6px;">${renderAiMarkdown(reply)}</div></div>`;
    } catch (err) {
      out.innerHTML = `<div class="alert alert-error">${escapeHtml(err.message)} <a href="#/cai-dat">Cài đặt AI →</a></div>`;
    } finally {
      btn.disabled = false;
    }
  });
}

function mountPracticeSession(host, questions, meta = {}) {
  const answers = questions.map(() => null);
  const graded = questions.map(() => false);
  const results = questions.map(() => null);
  let cur = 0;
  currentDragChip = '';

  const render = () => {
    const q = questions[cur];
    const ev = results[cur];
    const ctxHtml = renderContextPanel(q);
    const doneCnt = graded.filter(Boolean).length;
    const correctCnt = results.filter((r) => r?.correct).length;

    host.innerHTML = `
      <div class="exam-topbar" style="position:static;margin-bottom:12px;">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <span class="chip chip-blue">Câu ${cur + 1}/${questions.length}</span>
          <span class="chip chip-green">Đúng: ${correctCnt}/${doneCnt}</span>
          ${meta.label ? `<span class="chip chip-gray">${escapeHtml(meta.label)}</span>` : ''}
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="prac-finish">Kết thúc &amp; lưu kết quả</button>
      </div>

      <div class="runner-layout">
        <div>
          <div class="${ctxHtml ? 'runner-split' : ''}">
            ${ctxHtml}
            <div class="q-card" id="prac-q-card">
              ${renderQuestionWidget(q, answers[cur], { locked: graded[cur], reveal: graded[cur], evalResult: ev, selectedChip: currentDragChip })}
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;">
                ${!graded[cur]
                  ? `<button type="button" class="btn btn-primary" data-action="check-now">${icon('check')} Chấm câu này</button>`
                  : ''}
                <button type="button" class="btn btn-outline" id="prac-prev" ${cur === 0 ? 'disabled' : ''}>${icon('arrowLeft')} Câu trước</button>
                <button type="button" class="btn btn-orange" id="prac-next" ${cur === questions.length - 1 ? 'disabled' : ''}>Câu tiếp ${icon('arrowRight')}</button>
              </div>
              ${graded[cur] && ev ? `
                <div class="explain-box ${ev.correct ? 'ok' : 'bad'}">
                  <h4>${ev.correct ? `${icon('checkCircle')} Chính xác!` : `${icon('xCircle')} Chưa đúng`} — Đáp án chuẩn: <span>${escapeHtml(formatAnswerSummary(q))}</span></h4>
                  <div>${renderRichText(q.explanation)}</div>
                  <div style="margin-top:10px;">
                    <button type="button" class="btn btn-outline btn-sm" id="btn-ask-ai-q">${icon('sparkle')} Hỏi AI giải thích sâu hơn</button>
                  </div>
                  <div id="ai-q-output"></div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>

        <aside class="q-nav-card">
          <strong style="font-size:13.5px;">Bảng câu hỏi</strong>
          <div class="q-palette">
            ${questions.map((_, i) => {
              const cls = ['q-num'];
              if (i === cur) cls.push('current');
              else if (graded[i]) cls.push(results[i]?.correct ? 'correct' : 'wrong');
              return `<button type="button" class="${cls.join(' ')}" data-jump="${i}">${i + 1}</button>`;
            }).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);">Xanh lá: đúng · Đỏ: sai (tự lưu vào Sổ lỗi sai).</div>
        </aside>
      </div>
    `;

    bindQuestionInputs(
      host.querySelector('#prac-q-card'),
      q,
      () => answers[cur],
      (v) => { answers[cur] = v; },
      render,
      graded[cur],
    );

    const checkBtn = host.querySelector('[data-action="check-now"]');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        const res = evaluateQuestion(q, answers[cur]);
        if (!res.answered) {
          showToast('Hãy chọn hoặc nhập câu trả lời trước khi bấm chấm!');
          return;
        }
        graded[cur] = true;
        results[cur] = res;
        if (res.correct) recordWrongQuestions([], [q.id]);
        else recordWrongQuestions([{ id: q.id, section: q.section, moduleId: q.moduleId }], []);
        render();
      });
    }

    host.querySelector('#prac-prev')?.addEventListener('click', () => { if (cur > 0) { cur -= 1; currentDragChip = ''; render(); } });
    host.querySelector('#prac-next')?.addEventListener('click', () => { if (cur < questions.length - 1) { cur += 1; currentDragChip = ''; render(); } });
    host.querySelectorAll('[data-jump]').forEach((b) => {
      b.addEventListener('click', () => { cur = Number(b.dataset.jump); currentDragChip = ''; render(); });
    });

    if (graded[cur]) {
      attachAiTutorButton(host.querySelector('#prac-q-card'), q, JSON.stringify(answers[cur]));
    }

    host.querySelector('#prac-finish')?.addEventListener('click', () => {
      const answeredCount = graded.filter(Boolean).length;
      const rightCount = results.filter((r) => r?.correct).length;
      const pct = answeredCount ? Math.round((rightCount / answeredCount) * 100) : 0;
      if (meta.moduleId && meta.moduleId !== 'all' && answeredCount > 0) {
        recordDrillResult(meta.moduleId, pct);
      }
      host.innerHTML = `
        <div class="card" style="text-align:center;padding:30px;">
          <h2 style="margin:0 0 8px;">Hoàn thành phiên luyện tập!</h2>
          <div style="font-size:34px;font-weight:800;color:var(--blue);margin:8px 0;">${rightCount}/${answeredCount} câu đúng (${pct}%)</div>
          <p style="color:var(--text-muted);margin:0 0 18px;">Các câu sai đã được tự động cập nhật vào <a href="#/luyen-tap?mode=wrong">Sổ tay câu sai</a>.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <a class="btn btn-primary" href="#/luyen-tap?mode=wrong">Ôn lại câu sai</a>
            <a class="btn btn-outline" href="#/bao-cao">Xem Báo cáo</a>
            <a class="btn btn-orange" href="#/phong-thi">Thử sức Phòng thi thật</a>
          </div>
        </div>
      `;
    });
  };

  render();
}

function mountExamRunner(main, examId, onlyPart = null) {
  const exam = getExamById(examId);
  if (!exam) {
    main.innerHTML = `<div class="card"><h2>Không tìm thấy đề thi</h2><p><a href="#/phong-thi">← Về Phòng thi</a></p></div>`;
    return;
  }

  const partsToRun = onlyPart
    ? exam.parts.filter((p) => p.id === onlyPart)
    : exam.parts;
  if (!partsToRun.length) {
    location.hash = '#/phong-thi';
    return;
  }

  const partQuestions = partsToRun.map((p) => exam.questions.filter((q) => q.section === p.section));
  const answers = partQuestions.map((arr) => arr.map(() => null));
  const flags = partQuestions.map((arr) => arr.map(() => false));
  const partDone = partsToRun.map(() => false);

  let pIdx = 0;
  let qIdx = 0;
  let remainingSec = partsToRun[0].minutes * 60;
  let totalElapsedSec = 0;
  let finished = false;
  let reviewFilter = 'all';
  currentDragChip = '';

  const finishExam = () => {
    clearActiveTimers();
    finished = true;
    partDone.fill(true);

    let rawCorrect = 0;
    let total = 0;
    const sectionStats = {};
    const wrongList = [];
    const correctIds = [];

    partsToRun.forEach((p, pi) => {
      let sc = 0;
      partQuestions[pi].forEach((q, qi) => {
        total += 1;
        const ev = evaluateQuestion(q, answers[pi][qi]);
        if (ev.correct) {
          sc += 1;
          rawCorrect += 1;
          correctIds.push(q.id);
        } else {
          wrongList.push({ id: q.id, section: q.section, moduleId: q.moduleId });
        }
      });
      sectionStats[p.id] = { label: p.label, correct: sc, total: partQuestions[pi].length };
    });

    const score100 = Math.round((rawCorrect / Math.max(1, total)) * 100);
    recordWrongQuestions(wrongList, correctIds);
    recordExamResult({
      examId: onlyPart ? `${exam.id}-${onlyPart}` : exam.id,
      title: onlyPart ? `${exam.title} (${partsToRun[0].label})` : exam.title,
      score100,
      rawCorrect,
      total,
      sections: sectionStats,
      timeSec: totalElapsedSec,
      isFull: !onlyPart,
    });
    renderReview(score100, rawCorrect, total, sectionStats);
  };

  const advancePart = (auto = false) => {
    partDone[pIdx] = true;
    if (pIdx + 1 < partsToRun.length) {
      pIdx += 1;
      qIdx = 0;
      currentDragChip = '';
      remainingSec = partsToRun[pIdx].minutes * 60;
      showToast(auto ? `Hết giờ phần trước! Tự chuyển sang: ${partsToRun[pIdx].label}.` : `Đã khóa phần trước. Chuyển sang: ${partsToRun[pIdx].label}.`);
      renderActive();
    } else {
      finishExam();
    }
  };

  const startTimer = () => {
    clearActiveTimers();
    activeTimerId = setInterval(() => {
      if (finished) return;
      totalElapsedSec += 1;
      remainingSec -= 1;
      const badge = document.getElementById('live-timer');
      if (badge) {
        badge.textContent = formatDuration(Math.max(0, remainingSec));
        badge.classList.toggle('warn', remainingSec <= 180);
      }
      if (remainingSec <= 0) {
        advancePart(true);
      }
    }, 1000);
  };

  const renderActive = () => {
    const part = partsToRun[pIdx];
    const qs = partQuestions[pIdx];
    const q = qs[qIdx];
    const ctxHtml = renderContextPanel(q);

    main.innerHTML = `
      <div class="exam-topbar">
        <div class="part-tabs">
          ${partsToRun.map((p, i) => `
            <span class="part-tab ${i === pIdx ? 'current' : partDone[i] ? 'done' : 'locked'}">
              ${partDone[i] ? icon('check') : i === pIdx ? icon('play') : icon('lock')}
              ${escapeHtml(p.label)} (${p.count})
            </span>
          `).join('')}
        </div>
        <div style="display:flex;gap:10px;align-items:center;">
          <div class="timer-badge ${remainingSec <= 180 ? 'warn' : ''}" id="live-timer">${formatDuration(remainingSec)}</div>
          <button type="button" class="btn btn-danger btn-sm" id="btn-submit-part">
            ${pIdx + 1 < partsToRun.length ? `Khóa &amp; sang phần ${pIdx + 2}` : 'Nộp bài &amp; chấm điểm'}
          </button>
        </div>
      </div>

      <div class="runner-layout">
        <div class="${ctxHtml ? 'runner-split' : ''}">
          ${ctxHtml}
          <div class="q-card" id="exam-q-card">
            ${renderQuestionWidget(q, answers[pIdx][qIdx], { selectedChip: currentDragChip })}
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-top:18px;padding-top:12px;border-top:1px solid var(--border);">
              <button type="button" class="btn btn-outline btn-sm" id="ex-flag">${icon('flag')} ${flags[pIdx][qIdx] ? 'Bỏ đánh dấu' : 'Đánh dấu xem lại'}</button>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn btn-outline btn-sm" id="ex-prev" ${qIdx === 0 ? 'disabled' : ''}>${icon('arrowLeft')} Câu trước</button>
                <button type="button" class="btn btn-primary btn-sm" id="ex-next" ${qIdx === qs.length - 1 ? 'disabled' : ''}>Câu tiếp ${icon('arrowRight')}</button>
              </div>
            </div>
          </div>
        </div>

        <aside class="q-nav-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13.5px;">${escapeHtml(part.label)}</strong>
            <span class="chip chip-blue">${qIdx + 1}/${qs.length}</span>
          </div>
          <div class="q-palette">
            ${qs.map((item, i) => {
              const cls = ['q-num'];
              const hasAns = evaluateQuestion(item, answers[pIdx][i]).answered;
              if (i === qIdx) cls.push('current');
              else if (flags[pIdx][i]) cls.push('flagged');
              else if (hasAns) cls.push('answered');
              return `<button type="button" class="${cls.join(' ')}" data-ex-jump="${i}">${i + 1}</button>`;
            }).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:8px;">
            Xanh nhạt: đã làm · Cam: đánh dấu xem lại.
          </div>
          <a class="btn btn-ghost btn-sm" style="width:100%;" href="#/phong-thi" onclick="return confirm('Thoát khỏi bài thi hiện tại? Tiến độ chưa nộp sẽ không được lưu.')">Thoát phòng thi</a>
        </aside>
      </div>
    `;

    bindQuestionInputs(
      main.querySelector('#exam-q-card'),
      q,
      () => answers[pIdx][qIdx],
      (v) => { answers[pIdx][qIdx] = v; },
      renderActive,
      false,
    );

    main.querySelector('#ex-prev')?.addEventListener('click', () => { if (qIdx > 0) { qIdx -= 1; currentDragChip = ''; renderActive(); } });
    main.querySelector('#ex-next')?.addEventListener('click', () => { if (qIdx < qs.length - 1) { qIdx += 1; currentDragChip = ''; renderActive(); } });
    main.querySelector('#ex-flag')?.addEventListener('click', () => { flags[pIdx][qIdx] = !flags[pIdx][qIdx]; renderActive(); });
    main.querySelectorAll('[data-ex-jump]').forEach((b) => {
      b.addEventListener('click', () => { qIdx = Number(b.dataset.exJump); currentDragChip = ''; renderActive(); });
    });
    main.querySelector('#btn-submit-part')?.addEventListener('click', () => {
      const msg = pIdx + 1 < partsToRun.length
        ? `Bạn chắc chắn muốn KHÓA phần "${part.label}" và chuyển sang phần tiếp theo? Sau khi khóa không thể quay lại.`
        : 'Bạn chắc chắn muốn nộp bài và xem kết quả chi tiết?';
      if (confirm(msg)) advancePart(false);
    });
  };

  const renderReview = (score100, rawCorrect, total, sectionStats) => {
    const flatItems = [];
    partsToRun.forEach((p, pi) => {
      partQuestions[pi].forEach((q, qi) => {
        flatItems.push({ partLabel: p.label, q, ans: answers[pi][qi], ev: evaluateQuestion(q, answers[pi][qi]) });
      });
    });
    const shown = reviewFilter === 'wrong' ? flatItems.filter((it) => !it.ev.correct) : flatItems;

    main.innerHTML = `
      <div class="grade-banner" style="margin-bottom:16px;">
        <div>
          <span class="chip chip-green" style="margin-bottom:6px;">Đã chấm xong &amp; lưu vào Báo cáo</span>
          <h2 style="margin:0;font-size:21px;">${escapeHtml(exam.title)}</h2>
          <div style="font-size:13px;opacity:.9;margin-top:4px;">Thời gian làm bài: <strong>${formatDuration(totalElapsedSec)}</strong> · ${rawCorrect}/${total} câu đúng</div>
        </div>
        <div style="text-align:right;">
          <div class="grade-score">${score100}<span style="font-size:18px;color:#fff;">/100</span></div>
          <div style="font-size:12px;">Điểm quy đổi</div>
        </div>
      </div>

      <div class="stats-grid" style="grid-template-columns:repeat(${Math.min(4, Object.keys(sectionStats).length + 1)},1fr);">
        ${Object.values(sectionStats).map((st) => `
          <div class="stat-card"><div><div class="stat-val">${st.correct}/${st.total}</div><div class="stat-lbl">${escapeHtml(st.label)}</div></div></div>
        `).join('')}
        <div class="stat-card"><div><div class="stat-val" style="color:var(--red);">${total - rawCorrect}</div><div class="stat-lbl">Câu sai (đã vào Sổ lỗi)</div></div></div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin:16px 0 12px;">
        <div style="display:flex;gap:8px;">
          <button type="button" class="pill-btn ${reviewFilter === 'all' ? 'active' : ''}" id="rev-all">Tất cả (${flatItems.length})</button>
          <button type="button" class="pill-btn ${reviewFilter === 'wrong' ? 'active' : ''}" id="rev-wrong">Chỉ câu sai (${total - rawCorrect})</button>
        </div>
        <div style="display:flex;gap:8px;">
          <a class="btn btn-outline btn-sm" href="#/bao-cao">Xem biểu đồ Báo cáo</a>
          <a class="btn btn-primary btn-sm" href="#/phong-thi">Quay về Phòng thi</a>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:14px;">
        ${shown.map(({ partLabel, q, ans, ev }) => `
          <div class="q-card" data-rev-card="${q.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
              <span class="chip ${ev.correct ? 'chip-green' : 'chip-red'}">${ev.correct ? '✓ Đúng' : '✗ Sai / bỏ trống'} · ${escapeHtml(partLabel)}</span>
              <span class="chip chip-gray">${q.id}</span>
            </div>
            ${renderQuestionWidget(q, ans, { locked: true, reveal: true, evalResult: ev })}
            <div class="explain-box ${ev.correct ? 'ok' : 'bad'}">
              <h4>Giải thích chi tiết — Đáp án đúng: ${escapeHtml(formatAnswerSummary(q))}</h4>
              <div>${renderRichText(q.explanation)}</div>
              <div style="margin-top:8px;">
                <button type="button" class="btn btn-outline btn-sm" id="btn-ask-ai-q">${icon('sparkle')} Hỏi AI giải thích sâu hơn</button>
              </div>
              <div id="ai-q-output"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    main.querySelector('#rev-all')?.addEventListener('click', () => { reviewFilter = 'all'; renderReview(score100, rawCorrect, total, sectionStats); });
    main.querySelector('#rev-wrong')?.addEventListener('click', () => { reviewFilter = 'wrong'; renderReview(score100, rawCorrect, total, sectionStats); });
    main.querySelectorAll('[data-rev-card]').forEach((card) => {
      const item = shown.find((x) => x.q.id === card.dataset.revCard);
      if (item) attachAiTutorButton(card, item.q, JSON.stringify(item.ans));
    });
  };

  renderActive();
  startTimer();
}

// =========================================================================
// ROUTE DISPATCHER
// =========================================================================
function renderRoute() {
  clearActiveTimers();
  syncChrome();

  const main = document.getElementById('main-content');
  if (!main) return;
  const { segs, params } = parseHash();
  const root = segs[0] || '';

  if (root === '') {
    setActiveNav('home');
    main.innerHTML = renderHomeView(homeFilter);
    bindHomeHandlers(main);
  } else if (root === 'chuyen-de' && segs[1] && !segs[2]) {
    homeFilter.section = segs[1];
    homeFilter.level = 'all';
    setActiveNav('home');
    main.innerHTML = renderHomeView(homeFilter);
    bindHomeHandlers(main);
  } else if (root === 'chuyen-de' && segs[2]) {
    setActiveNav('home');
    main.innerHTML = renderModuleView(segs[2]);
  } else if (root === 'bai-hoc' && segs[1] && segs[2]) {
    setActiveNav('home');
    main.innerHTML = renderLessonView(segs[1], segs[2]);
    bindLessonHandlers(main, segs[1], segs[2]);
  } else if (root === 'luyen-tap') {
    setActiveNav('practice');
    main.innerHTML = renderPracticeHubView(params);
    bindPracticeHandlers(main, params);
  } else if (root === 'phong-thi') {
    setActiveNav('exam');
    main.innerHTML = renderExamCatalogView();
  } else if (root === 'thi' && segs[1]) {
    setActiveNav('exam');
    mountExamRunner(main, segs[1], params.get('part'));
  } else if (root === 'tu-luan') {
    setActiveNav('essay');
    main.innerHTML = renderEssayView(segs[1] || null);
    bindEssayHandlers(main);
  } else if (root === 'lo-trinh') {
    setActiveNav('roadmap');
    main.innerHTML = renderRoadmapView(activePhase);
    bindRoadmapHandlers(main);
  } else if (root === 'bao-cao') {
    setActiveNav('report');
    main.innerHTML = renderReportView();
  } else if (root === 'cai-dat') {
    setActiveNav('settings');
    main.innerHTML = renderSettingsView();
    bindSettingsHandlers(main);
  } else if (root === 'dang-nhap' || root === 'dang-ky') {
    setActiveNav('');
    main.innerHTML = renderAuthView(root === 'dang-ky' ? 'register' : 'login');
    bindAuthHandlers(main);
  } else if (root === 'huong-dan') {
    setActiveNav('guide');
    main.innerHTML = renderGuideView();
  } else {
    setActiveNav('home');
    main.innerHTML = renderHomeView(homeFilter);
    bindHomeHandlers(main);
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

// =========================================================================
// PAGE EVENT BINDERS
// =========================================================================
function bindHomeHandlers(main) {
  main.querySelectorAll('[data-filter-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      homeFilter.section = btn.dataset.filterSection;
      main.innerHTML = renderHomeView(homeFilter);
      bindHomeHandlers(main);
    });
  });
  main.querySelectorAll('[data-filter-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      homeFilter.level = btn.dataset.filterLevel;
      main.innerHTML = renderHomeView(homeFilter);
      bindHomeHandlers(main);
    });
  });
}

function bindLessonHandlers(main, modId, lessonNum) {
  main.querySelector('[data-toggle-lesson]')?.addEventListener('click', () => {
    const isDone = toggleLessonDone(modId, Number(lessonNum));
    showToast(isDone ? 'Đã đánh dấu hoàn thành bài học!' : 'Đã bỏ đánh dấu.');
    renderRoute();
  });

  const aiBtn = main.querySelector('#btn-lesson-ai');
  if (aiBtn) {
    aiBtn.addEventListener('click', async () => {
      const inp = main.querySelector('#lesson-ai-input');
      const out = main.querySelector('#lesson-ai-reply');
      const question = inp?.value.trim();
      if (!question) { showToast('Hãy nhập câu hỏi bạn muốn nhờ AI giải thích.'); return; }
      const mod = getModuleById(modId);
      const lMeta = mod?.lessons.find((l) => l.n === Number(lessonNum));
      const lBody = LESSON_CONTENT[`${modId}/${lessonNum}`];
      const summaryText = `${lBody?.summary || ''}\n${(lBody?.formulas || []).join('\n')}\nVí dụ: ${lBody?.example?.problem || ''} -> ${lBody?.example?.steps || ''}`;

      aiBtn.disabled = true;
      out.innerHTML = `<div class="explain-ai-out">Đang hỏi gia sư AI...</div>`;
      try {
        const reply = await askAiLessonTutor(lMeta?.title || modId, summaryText, question);
        out.innerHTML = `<div class="explain-ai-out">${renderAiMarkdown(reply)}</div>`;
      } catch (err) {
        out.innerHTML = `<div class="alert alert-error" style="margin-top:8px;">${escapeHtml(err.message)} <a href="#/cai-dat">Cài đặt AI →</a></div>`;
      } finally {
        aiBtn.disabled = false;
      }
    });
  }
}

function bindPracticeHandlers(main, params) {
  const mode = params.get('mode') || 'filter';
  const s = loadState();
  const wrongIds = Object.keys(s.wrongBook);

  const syncFilterUrl = () => {
    const q = new URLSearchParams();
    const sec = main.querySelector('#pf-section')?.value || 'all';
    const mod = main.querySelector('#pf-module')?.value || 'all';
    const type = main.querySelector('#pf-type')?.value || 'all';
    const diff = main.querySelector('#pf-diff')?.value || 'all';
    if (sec !== 'all') q.set('section', sec);
    if (mod !== 'all') q.set('module', mod);
    if (type !== 'all') q.set('type', type);
    if (diff !== 'all') q.set('difficulty', diff);
    location.hash = q.toString() ? `#/luyen-tap?${q.toString()}` : '#/luyen-tap';
  };

  ['#pf-section', '#pf-module', '#pf-type', '#pf-diff'].forEach((sel) => {
    main.querySelector(sel)?.addEventListener('change', syncFilterUrl);
  });

  const getPool = () => {
    if (mode === 'wrong') return ALL_QUESTIONS.filter((q) => wrongIds.includes(q.id));
    const sec = params.get('section') || 'all';
    const mod = params.get('module') || 'all';
    const type = params.get('type') || 'all';
    const diff = params.get('difficulty') || 'all';
    return ALL_QUESTIONS.filter((q) => {
      if (sec !== 'all' && q.section !== sec) return false;
      if (mod !== 'all' && q.moduleId !== mod) return false;
      if (type !== 'all' && q.type !== type) return false;
      if (diff !== 'all' && String(q.difficulty) !== String(diff)) return false;
      return true;
    });
  };

  const host = main.querySelector('#practice-runner-host');
  const start = (limit) => {
    const pool = [...getPool()];
    if (!pool.length) return;
    // Shuffle gently in practice mode so repeated drills feel fresh
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = (i * 7 + Date.now()) % (i + 1);
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = limit ? pool.slice(0, limit) : pool;
    mountPracticeSession(host, chosen, {
      moduleId: params.get('module') || 'all',
      label: mode === 'wrong' ? 'Ôn Sổ lỗi sai' : `Luyện tập (${chosen.length} câu)`,
    });
    host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  main.querySelector('#btn-start-practice')?.addEventListener('click', () => start(15));
  main.querySelector('#btn-start-practice-all')?.addEventListener('click', () => start(0));
  main.querySelector('#btn-start-practice-wrong')?.addEventListener('click', () => start(0));
}

function bindEssayHandlers(main) {
  const ta = main.querySelector('#essay-input');
  const wc = main.querySelector('#essay-word-count');
  if (ta && wc) {
    ta.addEventListener('input', () => {
      const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      wc.textContent = `${words} từ`;
    });
  }

  main.querySelector('#btn-toggle-model-answer')?.addEventListener('click', () => {
    const box = main.querySelector('#model-answer-box');
    if (box) box.hidden = !box.hidden;
  });

  const gradeBtn = main.querySelector('#btn-grade-essay');
  if (gradeBtn) {
    gradeBtn.addEventListener('click', async () => {
      const prompt = ESSAY_PROMPTS.find((p) => p.id === gradeBtn.dataset.promptId);
      const text = ta?.value.trim() || '';
      if (text.split(/\s+/).filter(Boolean).length < 15) {
        showToast('Hãy viết ít nhất 15 từ trước khi chấm bài.');
        return;
      }
      const out = main.querySelector('#essay-result-host');
      gradeBtn.disabled = true;
      out.innerHTML = `<div class="card" style="text-align:center;padding:28px;">Đang chấm bài &amp; phân tích theo Rubric TSA...</div>`;
      try {
        const res = await gradeEssayWithAi(prompt, text);
        out.innerHTML = renderEssayGradeResult(res);
        saveEssaySubmission({
          id: `es-${Date.now()}`,
          promptId: prompt.id,
          title: prompt.title,
          text,
          provider: res.provider || 'local',
          model: res.model || '',
          result: res,
        });
        showToast(`Đã chấm xong: ${res.totalScore}/${res.maxScore} điểm!`);
        out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (err) {
        out.innerHTML = `<div class="alert alert-error">${escapeHtml(err.message)} <a href="#/cai-dat">Kiểm tra cài đặt AI →</a></div>`;
      } finally {
        gradeBtn.disabled = false;
      }
    });
  }
}

function bindRoadmapHandlers(main) {
  main.querySelectorAll('[data-phase-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePhase = btn.dataset.phaseTab;
      main.innerHTML = renderRoadmapView(activePhase);
      bindRoadmapHandlers(main);
    });
  });

  main.querySelectorAll('[data-rm-check]').forEach((cb) => {
    cb.addEventListener('change', () => {
      toggleRoadmapTask(cb.dataset.rmCheck);
      main.innerHTML = renderRoadmapView(activePhase);
      bindRoadmapHandlers(main);
    });
  });

  main.querySelector('#btn-save-rm-dates')?.addEventListener('click', () => {
    const start = main.querySelector('#rm-start-date')?.value;
    const target = main.querySelector('#rm-target-date')?.value;
    updateRoadmapDates(start, target);
    showToast('Đã cập nhật mốc thời gian ôn thi!');
    main.innerHTML = renderRoadmapView(activePhase);
    bindRoadmapHandlers(main);
  });

  const planBtn = main.querySelector('#btn-gen-ai-plan');
  if (planBtn) {
    planBtn.addEventListener('click', async () => {
      const out = main.querySelector('#ai-plan-output');
      planBtn.disabled = true;
      out.innerHTML = `<div class="explain-ai-out">Đang tạo lịch học cá nhân hóa bằng AI...</div>`;
      try {
        const reply = await askAiStudyPlan({
          currentScore: main.querySelector('#pl-cur').value,
          targetScore: main.querySelector('#pl-tar').value,
          monthsLeft: main.querySelector('#pl-mon').value,
          hoursPerDay: main.querySelector('#pl-hrs').value,
          weakArea: main.querySelector('#pl-weak').value,
        });
        out.innerHTML = `<div class="explain-ai-out">${renderAiMarkdown(reply)}</div>`;
      } catch (err) {
        out.innerHTML = `<div class="alert alert-error" style="margin-top:8px;">${escapeHtml(err.message)} <a href="#/cai-dat">Cài đặt AI →</a></div>`;
      } finally {
        planBtn.disabled = false;
      }
    });
  }
}

function bindSettingsHandlers(main) {
  const collect = () => {
    const provider = main.querySelector('input[name="ai-provider"]:checked')?.value || 'gemini';
    const providers = {};
    for (const id of Object.keys(AI_PROVIDERS)) {
      providers[id] = {
        apiKey: main.querySelector(`.prov-key[data-prov="${id}"]`)?.value.trim() || '',
        model: main.querySelector(`.prov-model[data-prov="${id}"]`)?.value.trim() || AI_PROVIDERS[id].defaultModel,
        baseUrl: main.querySelector(`.prov-url[data-prov="${id}"]`)?.value.trim() || AI_PROVIDERS[id].defaultBaseUrl,
      };
    }
    return { provider, providers };
  };

  main.querySelectorAll('input[name="ai-provider"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const val = radio.value;
      main.querySelectorAll('input[name="ai-provider"]').forEach((r) => {
        r.closest('label')?.classList.toggle('active', r.value === val);
      });
      main.querySelectorAll('.provider-pane').forEach((pane) => {
        pane.hidden = pane.dataset.pane !== val;
      });
    });
  });

  main.querySelector('#btn-save-ai')?.addEventListener('click', () => {
    saveSettings(collect());
    syncChrome();
    showToast('Đã lưu cấu hình AI vào trình duyệt!');
  });

  main.querySelector('#btn-test-ai')?.addEventListener('click', async () => {
    const data = collect();
    saveSettings(data);
    syncChrome();
    const resBox = main.querySelector('#ai-test-result');
    resBox.innerHTML = `<div class="alert alert-info">Đang gửi yêu cầu kiểm tra tới ${escapeHtml(data.provider.toUpperCase())}...</div>`;
    const activeCfg = { provider: data.provider, ...data.providers[data.provider] };
    try {
      const r = await testAiConnection(activeCfg);
      resBox.innerHTML = `<div class="alert alert-ok">✓ Kết nối thành công (${r.latencyMs} ms) · Phản hồi: "${escapeHtml(r.reply)}"</div>`;
    } catch (err) {
      resBox.innerHTML = `<div class="alert alert-error">✗ ${escapeHtml(err.message)}</div>`;
    }
  });

  main.querySelector('#btn-save-google-cid')?.addEventListener('click', () => {
    const cid = main.querySelector('#cfg-google-cid')?.value.trim() || '';
    saveSettings({ googleClientId: cid });
    showToast(cid ? 'Đã lưu Google Client ID!' : 'Đã xóa Google Client ID.');
  });

  main.querySelector('#btn-export-json')?.addEventListener('click', () => {
    const blob = new Blob([exportAllDataJson()], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `on-tsa-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
    showToast('Đã tải xuống file sao lưu tiến độ.');
  });

  main.querySelector('#input-import-json')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importAllDataJson(text);
      syncChrome();
      showToast('Đã khôi phục dữ liệu thành công!');
      renderRoute();
    } catch (err) {
      showToast(`Lỗi khôi phục: ${err.message}`);
    }
  });

  main.querySelector('#btn-clear-all')?.addEventListener('click', () => {
    if (confirm('Bạn chắc chắn muốn xóa toàn bộ tiến độ, lịch sử thi và sổ lỗi sai trên trình duyệt này?')) {
      clearProgressData();
      syncChrome();
      showToast('Đã xóa dữ liệu học tập cục bộ.');
      renderRoute();
    }
  });
}

function bindAuthHandlers(main) {
  mountGoogleSignInButton();

  main.querySelector('#btn-logout')?.addEventListener('click', () => {
    logoutAccount();
    syncChrome();
    showToast('Đã đăng xuất.');
    renderRoute();
  });

  main.querySelector('#btn-google-setup-toggle')?.addEventListener('click', () => {
    const box = main.querySelector('#google-inline-setup');
    if (box) box.hidden = !box.hidden;
  });

  main.querySelector('#btn-save-inline-cid')?.addEventListener('click', () => {
    const cid = main.querySelector('#inline-google-cid')?.value.trim() || '';
    if (!cid.includes('.apps.googleusercontent.com')) {
      showToast('Client ID thường kết thúc bằng .apps.googleusercontent.com');
      return;
    }
    saveSettings({ googleClientId: cid });
    showToast('Đã lưu Google Client ID! Đang bật nút Google...');
    renderRoute();
  });

  main.querySelector('#btn-guest-login')?.addEventListener('click', () => {
    loginAsGuest();
    syncChrome();
    showToast('Đã vào bằng tài khoản khách!');
    location.hash = '#/';
  });

  main.querySelector('#auth-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const mode = form.dataset.mode;
    const name = main.querySelector('#auth-name').value;
    const pass = main.querySelector('#auth-pass').value;
    const res = mode === 'register' ? registerLocalAccount(name, pass) : loginLocalAccount(name, pass);
    const errBox = main.querySelector('#auth-error');
    if (!res.ok) {
      errBox.hidden = false;
      errBox.textContent = res.error;
      return;
    }
    syncChrome();
    showToast(`Chào ${res.user.name}!`);
    location.hash = '#/';
  });
}

// =========================================================================
// TÌM KIẾM ID / TỪ KHÓA TOÀN CỤC (phong cách Tìm ID của Moon.vn)
// =========================================================================
function initGlobalSearch() {
  const input = document.getElementById('global-search-input');
  const box = document.getElementById('search-results');
  if (!input || !box) return;

  const search = (q) => {
    const term = q.trim().toLowerCase();
    if (!term) { box.hidden = true; return; }
    const hits = [];

    for (const m of MODULES) {
      if (m.code.toLowerCase().includes(term) || m.title.toLowerCase().includes(term) || m.desc.toLowerCase().includes(term)) {
        hits.push({ title: `${m.code} · ${m.title}`, sub: 'Chuyên đề', href: `#/chuyen-de/${m.section}/${m.id}` });
      }
      for (const l of m.lessons) {
        if (`${m.code} bài ${l.n}`.toLowerCase().includes(term) || l.title.toLowerCase().includes(term)) {
          hits.push({ title: `${m.code} · Bài ${l.n}: ${l.title}`, sub: 'Bài giảng', href: `#/bai-hoc/${m.id}/${l.n}` });
        }
      }
    }
    for (const ex of MOCK_EXAMS) {
      if (ex.code.toLowerCase().includes(term) || ex.title.toLowerCase().includes(term)) {
        hits.push({ title: ex.title, sub: 'Đề thi full 100 câu', href: `#/thi/${ex.id}` });
      }
    }
    for (const es of ESSAY_PROMPTS) {
      if (es.id.toLowerCase().includes(term) || es.title.toLowerCase().includes(term)) {
        hits.push({ title: es.title, sub: 'Tự luận AI', href: `#/tu-luan/${es.id}` });
      }
    }
    for (const qItem of ALL_QUESTIONS) {
      if (qItem.id.toLowerCase() === term || qItem.id.toLowerCase().includes(term)) {
        hits.push({ title: `${qItem.id}: ${qItem.stem.slice(0, 58)}...`, sub: 'Câu hỏi xác thực', href: `#/luyen-tap?module=${qItem.moduleId}` });
        if (hits.length >= 12) break;
      }
    }

    const top = hits.slice(0, 10);
    box.innerHTML = top.length
      ? top.map((h) => `<a class="sr-item" href="${h.href}"><span><strong>${escapeHtml(h.title)}</strong><br><small>${escapeHtml(h.sub)}</small></span><span>→</span></a>`).join('')
      : `<div class="sr-empty">Không tìm thấy mã hoặc từ khóa "${escapeHtml(q)}"</div>`;
    box.hidden = false;
  };

  input.addEventListener('input', () => search(input.value));
  input.addEventListener('focus', () => { if (input.value.trim()) search(input.value); });
  document.getElementById('global-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const first = box.querySelector('a.sr-item');
    if (first) { location.hash = first.getAttribute('href'); box.hidden = true; input.blur(); }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#global-search-form')) box.hidden = true;
  });
  box.addEventListener('click', () => { box.hidden = true; });
}

// Khởi động
const topBtn = document.getElementById('btn-top');
if (topBtn) {
  window.addEventListener('scroll', () => { topBtn.hidden = window.scrollY < 480; }, { passive: true });
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

initGlobalSearch();
window.addEventListener('hashchange', renderRoute);
window.addEventListener('DOMContentLoaded', () => {
  renderRoute();
  // Nếu KaTeX nạp defer xong sau DOMContentLoaded thì vẽ lại công thức đẹp
  window.addEventListener('load', () => {
    if (window.katex && document.querySelector('.math-fallback')) renderRoute();
  });
});

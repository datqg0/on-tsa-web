// ÔnTSA: định tuyến và gắn thao tác cho từng trang. Phần làm bài nằm trong runner.js, phần chọn bài học trong study.js
import { MODULES, getModuleById } from './data/curriculum.js';
import { LESSON_CONTENT } from './data/lessons.js';
import { LESSON_PLUS } from './data/lessonsPlus.js';
import { BOOK } from './data/book/index.js';
import { GOC, generateStep, isGoc } from './data/goc/index.js';
import { hasGenerator } from './data/generators.js';
import { ALL_QUESTIONS, MOCK_EXAMS, getQuestionById, groupKeyOf } from './data/bank.js';
import { ESSAY_PROMPTS } from './data/essays.js';
import { AI_PROVIDERS, EXAM_ROUNDS } from './config.js';
import {
  loadState, saveSettings, getCurrentUser, getSupabaseConfig, getActiveAiConfig, loginWithSupabaseUser, registerLocalAccount,
  loginLocalAccount, loginAsGuest, logoutAccount, toggleLessonDone, toggleRoadmapTask, saveEssaySubmission, exportAllDataJson,
  importAllDataJson, clearProgressData, clearDraft, getDueIds, localDay, setPref, setRound,
  setOnProgressSaved, getCurrentProgressSlice, applyMergedProgressSlice,
} from './storage.js';
import {
  isSupabaseConfigured,
  fetchSupabaseAuthSettings,
  getGoogleOAuthRedirectUrl,
  captureSupabaseRedirectSession,
  signUpWithSupabaseEmail,
  signInWithSupabaseEmail,
  syncNowWithSupabase,
  scheduleAutoSupabaseSync,
  clearSupabaseSession,
  onCloudStatusChange,
} from './supabaseSync.js';
import { testAiConnection, gradeEssayWithAi, askAiLessonTutor, askAiStudyPlan } from './aiClient.js';
import { escapeHtml, renderAiMarkdown } from './mathFormat.js';
import { icon } from './icons.js';
import { currentTarget, pickPractice } from './study.js';
import { applyFont, mountDrill, mountExam, mountMastery, mountPractice, mountWorkbook, setToast, stopRunner } from './runner.js';

import { renderHomeView } from './views/home.js';
import { renderLessonsIndex, renderModuleView } from './views/moduleView.js';
import { renderGocView } from './views/gocView.js';
import { renderLessonView } from './views/lessonView.js';
import { filterPool, renderPracticeHubView, renderWrongBookView } from './views/practiceView.js';
import { renderExamCatalogView } from './views/examView.js';
import { renderEssayView, renderEssayGradeResult } from './views/essayView.js';
import { renderRoadmapView } from './views/roadmapView.js';
import { renderReportView } from './views/reportView.js';
import { renderSettingsView } from './views/settingsView.js';
import { renderAuthView } from './views/authView.js';
import { renderGuideView } from './views/guideView.js';

let activePhase = 'p1';

function showToast(msg) {
  const host = document.getElementById('toast-host');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}
setToast(showToast);

function syncChrome() {
  const user = getCurrentUser();
  const acc = document.getElementById('header-auth');
  if (acc) {
    acc.innerHTML = user
      ? `<a class="user-pill" href="#/dang-nhap"><span class="avatar-circle av-${user.avatarColor || 0}">${user.picture ? `<img src="${escapeHtml(user.picture)}" alt="">` : escapeHtml(user.name.charAt(0).toUpperCase())}</span><span class="uname">${escapeHtml(user.name)}</span></a>`
      : '<a class="btn btn-outline btn-sm" href="#/dang-nhap">Đăng nhập</a>';
  }
  const s = loadState();
  const t = currentTarget(s);
  const cd = document.getElementById('top-countdown');
  if (cd) cd.innerHTML = `<b>${t.daysLeft}</b> ngày đến ${escapeHtml(t.label.toLowerCase())}`;
  const due = getDueIds(s).filter(getQuestionById).length;
  document.querySelectorAll('[data-due]').forEach((el) => { el.textContent = due > 99 ? '99+' : due; el.hidden = !due; });
}

function setActiveNav(key) {
  document.querySelectorAll('[data-nav]').forEach((a) => { const on = a.dataset.nav === key; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.body.classList.remove('menu-open');
}

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  return { segs: pathPart.split('/').filter(Boolean).map(decodeURIComponent), params: new URLSearchParams(queryPart) };
}

// ---------- Định tuyến ----------
function renderRoute() {
  stopRunner();
  syncChrome();
  const main = document.getElementById('main-content');
  const { segs, params } = parseHash();
  const [root = '', a, b] = segs;
  const show = (nav, html, bind) => { setActiveNav(nav); main.innerHTML = html; if (bind) bind(main); };

  if (root === 'bai-hoc' && isGoc(a) && b && getModuleById(a)) show('lessons', renderGocView(a, b), () => bindGoc(main, a, b));
  else if (root === 'bai-hoc' && a && b) show('lessons', renderLessonView(a, b), () => bindLesson(main, a, b));
  else if (root === 'bai-hoc') show('lessons', renderLessonsIndex(), bindLessonsIndex);
  else if (root === 'chuyen-de' && b) show('lessons', renderModuleView(b));
  else if (root === 'chuyen-de') show('lessons', renderLessonsIndex(['toan', 'doc-hieu', 'khoa-hoc'].includes(a) ? a : null), bindLessonsIndex);
  else if (root === 'so-loi' || (root === 'luyen-tap' && params.get('mode') === 'wrong')) show('wrong', renderWrongBookView(), () => bindWrongBook(main, params));
  else if (root === 'luyen-tap') show('practice', renderPracticeHubView(params), () => bindPractice(main, params));
  else if (root === 'phong-thi') show('exam', renderExamCatalogView());
  else if (root === 'thi' && a) { setActiveNav('exam'); mountExam(main, a, params.get('part')); }
  else if (root === 'tu-luan') show('essay', renderEssayView(a || null), bindEssayHandlers);
  else if (root === 'lo-trinh') show('roadmap', renderRoadmapView(params.get('kieu') || 'dot-thi', activePhase), bindRoadmap);
  else if (root === 'bao-cao') show('report', renderReportView());
  else if (root === 'cai-dat') show('settings', renderSettingsView(), bindSettingsHandlers);
  else if (root === 'dang-nhap' || root === 'dang-ky') show('', renderAuthView(root === 'dang-ky' ? 'register' : 'login'), bindAuthHandlers);
  else if (root === 'huong-dan') show('guide', renderGuideView());
  else show('home', renderHomeView(), bindHome);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function chooseRound(id) {
  if (id === 'custom') { setRound('custom'); location.hash = '#/lo-trinh'; } else setRound(id, EXAM_ROUNDS.find((r) => r.id === id)?.date);
  renderRoute();
}

function bindLessonsIndex(main) {
  main.querySelector('[data-skip-goc]')?.addEventListener('click', (e) => { setPref('skipGoc', e.currentTarget.dataset.skipGoc === '1'); renderRoute(); });
}

function bindHome(main) {
  main.querySelector('#round-select')?.addEventListener('change', (e) => chooseRound(e.target.value));
}

// Mục lục: bấm để cuộn tới (không dùng liên kết # vì phần # của địa chỉ là đường dẫn trang)
let tocWatch = null;
function bindToc(main) {
  const btns = [...main.querySelectorAll('[data-goto]')];
  btns.forEach((b) => b.addEventListener('click', () => {
    const el = main.querySelector(`#${b.dataset.goto}`);
    b.closest('details')?.removeAttribute('open');
    el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  }));
  const side = btns.filter((b) => b.closest('.toc'));
  const targets = side.map((b) => main.querySelector(`#${b.dataset.goto}`));
  tocWatch?.abort();
  tocWatch = new AbortController();
  let waiting = false;
  const mark = () => {
    waiting = false;
    let cur = 0;
    targets.forEach((el, i) => { if (el && el.getBoundingClientRect().top < 180) cur = i; });
    side.forEach((b, i) => { b.classList.toggle('active', i === cur); if (i === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  };
  window.addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(mark); } }, { signal: tocWatch.signal, passive: true });
  mark();
}

// Hé lời giải từng bước, dùng chung cho mọi ví dụ
function bindSteps(main) {
  main.querySelectorAll('[data-steps]').forEach((box) => {
    const btn = box.querySelector('[data-next-step]');
    const steps = [...box.querySelectorAll('[data-step]')];
    let shown = 0;
    btn.addEventListener('click', () => {
      steps[shown].hidden = false;
      shown += 1;
      box.querySelector('[data-try]')?.remove();
      if (shown < steps.length) { btn.textContent = `Mở bước tiếp theo (${shown}/${steps.length})`; return; }
      btn.remove();
      const after = box.querySelector('[data-after]');
      if (after) after.hidden = false;
    });
  });
}

function markLessonDone(main, modId, num, message) {
  toggleLessonDone(modId, Number(num), true);
  const t = main.querySelector('[data-toggle-lesson]');
  t.classList.add('is-done');
  t.querySelector('span').textContent = 'Đã học xong';
  showToast(message);
}

// Nút đánh dấu đã học và khung hỏi AI ở cuối mọi bài
function bindLessonFoot(main, modId, num, contextOf) {
  const mod = getModuleById(modId);
  main.querySelector('[data-toggle-lesson]')?.addEventListener('click', (e) => {
    const on = toggleLessonDone(modId, Number(num));
    e.currentTarget.classList.toggle('is-done', on);
    e.currentTarget.querySelector('span').textContent = on ? 'Đã học xong' : 'Đánh dấu đã học';
    syncChrome();
  });
  const aiBtn = main.querySelector('#btn-lesson-ai');
  aiBtn?.addEventListener('click', async () => {
    const question = main.querySelector('#lesson-ai-input').value.trim();
    const out = main.querySelector('#lesson-ai-reply');
    if (!question) { showToast('Em nhập câu hỏi trước đã.'); return; }
    aiBtn.disabled = true;
    out.innerHTML = '<div class="ai-out">Đang hỏi AI…</div>';
    try {
      const reply = await askAiLessonTutor(mod.lessons.find((l) => l.n === Number(num)).title, contextOf(), question);
      out.innerHTML = `<div class="ai-out">${renderAiMarkdown(reply)}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="alert alert-warn">${escapeHtml(err.message)} <a href="#/cai-dat">Mở cài đặt AI</a></div>`;
    } finally { aiBtn.disabled = false; }
  });
}

function bindLesson(main, modId, num) {
  const key = `${modId}/${num}`;
  const mod = getModuleById(modId);
  bindSteps(main);
  const book = BOOK[key];
  const wb = main.querySelector('#workbook-host');
  if (book && wb) {
    let celebrated = null; // lần gọi đầu là lúc mở trang, không chúc mừng lại việc cũ
    mountWorkbook(wb, book.ex, {
      how: LESSON_PLUS[key].how,
      onProgress: (p) => {
        main.querySelectorAll('[data-book-count]').forEach((el) => { el.textContent = `${p.done}/${p.total}`; });
        const enough = p.right >= Math.ceil(p.total * 0.75);
        if (celebrated === null) celebrated = enough || !!loadState().readLessons[key];
        else if (!celebrated && enough) {
          celebrated = true;
          markLessonDone(main, modId, num, `Đúng ${p.right} trên ${p.total} bài. Đã đánh dấu học xong bài này.`);
        }
        syncChrome();
      },
    });
  }
  bindToc(main);
  const host = main.querySelector('#mastery-host');
  if (host && mod && hasGenerator(key)) mountMastery(host, key, mod.section);
  const L = LESSON_CONTENT[key];
  if (L) bindLessonFoot(main, modId, num, () => `${L.summary}\n${BOOK[key].theory.map(([h, text]) => `${h}: ${text}`).join('\n')}\n${L.formulas.join('\n')}\nVí dụ: ${L.example.problem} -> ${L.example.steps}`);
}

// ---------- Bài lấy gốc ----------
function bindGoc(main, modId, num) {
  const key = `${modId}/${num}`;
  const L = GOC[key];
  if (!L) return;
  const last = L.steps.length;
  const sets = [...L.steps.map((s) => s.qs), L.review];
  const isDone = (i) => sets[i].every((q) => loadState().book[q.id] === 1);
  const allDone = () => sets.every((_, i) => isDone(i));
  const el = (i) => main.querySelector(`[data-goc-step="${i}"]`);
  const goTo = (i) => el(i).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  const ticks = () => sets.forEach((set, i) => {
    const right = set.filter((q) => loadState().book[q.id] === 1).length;
    main.querySelectorAll(`[data-tick="buoc-${i}"]`).forEach((t) => { t.textContent = right ? (right === set.length ? 'xong' : `${right}/${set.length}`) : ''; });
  });
  const open = (i) => {
    const box = el(i);
    const body = box.querySelector('[data-body]');
    if (!body.hidden) return;
    box.querySelector('[data-lock]').remove();
    body.hidden = false;
    mountDrill(box.querySelector('[data-drill]'), sets[i], {
      extra: () => generateStep(key, i < last ? i : Math.floor(Math.random() * last)),
      nextLabel: i < last - 1 ? `Sang bước ${i + 2}` : 'Sang phần ôn lại',
      onNext: i < last ? () => { open(i + 1); goTo(i + 1); } : null,
      doneNote: i === 1 ? 'Được nửa bài rồi. Mệt thì nghỉ, mai học tiếp từ bước 3.' : '',
      onDone: ({ right, tried }) => {
        if (i < last) open(i + 1);
        ticks();
        const known = i === last && tried === L.review.length && right >= tried - 1;
        if (!loadState().readLessons[key] && (allDone() || known)) markLessonDone(main, modId, num, 'Xong bài này rồi. Đã đánh dấu vào lịch học.');
        syncChrome();
      },
    });
  };
  bindSteps(main);
  sets.forEach((_, i) => {
    el(i).querySelector('[data-unlock]')?.addEventListener('click', () => open(i));
    if (i === 0 || isDone(i - 1) || sets[i].some((q) => q.id in loadState().book)) open(i);
  });
  main.querySelector('[data-fast]').addEventListener('click', () => { open(last); goTo(last); });
  ticks();
  bindToc(main);
  bindLessonFoot(main, modId, num, () => [L.summary, ...L.steps.map((s) => `${s.title}: ${s.text}\nVí dụ: ${s.problem} -> ${s.solution.join(' ')}`)].join('\n'));
}

// ---------- Luyện tập và sổ lỗi ----------
function launch(main, questions, opts) {
  main.querySelector('#practice-setup').hidden = true;
  mountPractice(main.querySelector('#practice-host'), questions, { ...opts, onDone: syncChrome });
  window.scrollTo({ top: 0 });
}

function bindPractice(main, params) {
  const sync = () => {
    const q = new URLSearchParams();
    ['section', 'module', 'type', 'difficulty'].forEach((k) => { const v = main.querySelector(`#pf-${k}`).value; if (v !== 'all') q.set(k, v); });
    const mod = q.get('module') && getModuleById(q.get('module'));
    if (mod && q.get('section') && mod.section !== q.get('section')) q.delete('module');
    location.hash = `#/luyen-tap${q.toString() ? `?${q}` : ''}`;
  };
  main.querySelectorAll('.filters select').forEach((el) => el.addEventListener('change', sync));
  const start = (n) => {
    let pool = filterPool(params);
    const mod = getModuleById(params.get('module'));
    if (!pool.length) return;
    if (params.get('group')) { // một văn bản trọn vẹn; ưu tiên văn bản chưa làm
      const keys = [...new Set(pool.map(groupKeyOf).filter(Boolean))].sort((x, y) => Number(/^T[45]/.test(y)) - Number(/^T[45]/.test(x)) || Math.random() - 0.5);
      const k = keys[Math.floor(Math.random() * Math.min(4, keys.length))];
      pool = ALL_QUESTIONS.filter((q) => groupKeyOf(q) === k);
      launch(main, pool, { label: 'Luyện với một văn bản', moduleId: mod?.id || '' });
      return;
    }
    launch(main, pickPractice(pool, n), { label: mod ? `${mod.code}. ${mod.title}` : 'Luyện tập', moduleId: mod?.id || '' });
  };
  main.querySelectorAll('[data-start-n]').forEach((b) => b.addEventListener('click', () => start(Number(b.dataset.startN))));
  if (params.get('start')) start(Number(params.get('n') || 10));
}

function bindWrongBook(main, params) {
  const go = (which) => {
    const s = loadState();
    const ids = which === 'due' ? getDueIds(s) : Object.keys(s.wrongBook);
    const qs = ids.map(getQuestionById).filter(Boolean).slice(0, which === 'due' ? 15 : 10);
    if (qs.length) launch(main, pickPractice(qs, 0), { label: 'Ôn sổ lỗi', reviewing: true });
  };
  const btn = main.querySelector('[data-review]');
  btn?.addEventListener('click', () => go(btn.dataset.review));
  if (params.get('start') && btn?.dataset.review === 'due') go('due');
}

function bindRoadmap(main) {
  main.querySelectorAll('[data-pace]').forEach((b) => b.addEventListener('click', () => { setPref('pace', b.dataset.pace); renderRoute(); }));
  main.querySelectorAll('[data-round]').forEach((b) => b.addEventListener('click', () => chooseRound(b.dataset.round)));
  main.querySelector('#rm-target-date')?.addEventListener('change', (e) => { if (e.target.value) { setRound('custom', e.target.value); renderRoute(); } });
  main.querySelectorAll('[data-phase-tab]').forEach((b) => b.addEventListener('click', () => { activePhase = b.dataset.phaseTab; renderRoute(); }));
  main.querySelectorAll('[data-rm-check]').forEach((cb) => cb.addEventListener('change', () => { toggleRoadmapTask(cb.dataset.rmCheck); cb.closest('li').classList.toggle('done', cb.checked); }));
  const planBtn = main.querySelector('#btn-gen-ai-plan');
  if (planBtn) {
    planBtn.addEventListener('click', async () => {
      const out = main.querySelector('#ai-plan-output');
      planBtn.disabled = true;
      out.innerHTML = `<div class="ai-out">Đang tạo lịch học cá nhân hóa bằng AI...</div>`;
      try {
        const reply = await askAiStudyPlan({
          currentScore: main.querySelector('#pl-cur').value,
          targetScore: main.querySelector('#pl-tar').value,
          monthsLeft: main.querySelector('#pl-mon').value,
          hoursPerDay: main.querySelector('#pl-hrs').value,
          weakArea: main.querySelector('#pl-weak').value,
        });
        out.innerHTML = `<div class="ai-out">${renderAiMarkdown(reply)}</div>`;
      } catch (err) {
        out.innerHTML = `<div class="alert alert-error" style="margin-top:8px;">${escapeHtml(err.message)} <a href="#/cai-dat">Mở cài đặt AI</a></div>`;
      } finally {
        planBtn.disabled = false;
      }
    });
  }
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
        out.innerHTML = `<div class="alert alert-error">${escapeHtml(err.message)} <a href="#/cai-dat">Mở cài đặt AI</a></div>`;
      } finally {
        gradeBtn.disabled = false;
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
    const proxyUrl = main.querySelector('#cfg-proxy-url')?.value.trim() || '';
    saveSettings({ ...data, proxyUrl });
    syncChrome();
    const resBox = main.querySelector('#ai-test-result');
    resBox.innerHTML = `<div class="alert alert-info">Đang gửi yêu cầu kiểm tra tới ${escapeHtml(data.providers[data.provider].apiKey ? data.provider.toUpperCase() : 'AI PROXY')}...</div>`;
    const activeCfg = { provider: data.provider, ...data.providers[data.provider], proxyUrl };
    try {
      const r = await testAiConnection(activeCfg);
      resBox.innerHTML = `<div class="alert alert-ok">✓ Kết nối thành công (${r.latencyMs} ms) · Phản hồi: "${escapeHtml(r.reply)}"</div>`;
    } catch (err) {
      resBox.innerHTML = `<div class="alert alert-error">✗ ${escapeHtml(err.message)}</div>`;
    }
  });

  main.querySelector('#btn-save-supabase')?.addEventListener('click', () => {
    const supabaseUrl = main.querySelector('#cfg-sb-url')?.value.trim() || '';
    const supabaseKey = main.querySelector('#cfg-sb-key')?.value.trim() || '';
    saveSettings({ supabaseUrl, supabaseKey });
    syncChrome();
    showToast(supabaseUrl && supabaseKey ? 'Đã lưu cấu hình Supabase!' : 'Đã xóa cấu hình Supabase.');
  });

  main.querySelector('#btn-save-proxy')?.addEventListener('click', () => {
    const proxyUrl = main.querySelector('#cfg-proxy-url')?.value.trim() || '';
    saveSettings({ proxyUrl });
    syncChrome();
    showToast(proxyUrl ? 'Đã lưu Cloudflare AI Proxy URL!' : 'Đã xóa Proxy URL.');
  });

  main.querySelector('#btn-export-json')?.addEventListener('click', () => {
    const blob = new Blob([exportAllDataJson()], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `on-tsa-backup-${localDay()}.json`;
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
      clearDraft();
      syncChrome();
      showToast('Đã xóa dữ liệu học tập cục bộ.');
      renderRoute();
    }
  });
}

function bindAuthHandlers(main) {
  main.querySelector('#btn-supabase-google')?.addEventListener('click', async () => {
    const hint = main.querySelector('#sb-google-hint');
    try {
      const settings = await fetchSupabaseAuthSettings();
      if (settings?.external?.google === true) {
        location.href = getGoogleOAuthRedirectUrl();
        return;
      }
      if (hint) {
        hint.hidden = false;
        hint.innerHTML = 'Admin chưa bật nhà cung cấp <strong>Google</strong> trên Supabase Dashboard. Vào <a href="https://supabase.com/dashboard/project/pftyxqfwknyqaraxrcol/auth/providers" target="_blank" rel="noreferrer">Authentication → Providers → Google</a> để bật (hoặc đăng nhập ngay bằng <strong>Email &amp; mật khẩu Supabase</strong> ở dưới).';
      }
    } catch (err) {
      showToast(`Lỗi kiểm tra Google Auth: ${err.message}`);
    }
  });

  main.querySelector('#btn-cloud-sync-now')?.addEventListener('click', async () => {
    try {
      await syncNowWithSupabase({
        getLocalProgress: getCurrentProgressSlice,
        applyMergedProgress: applyMergedProgressSlice,
        userMeta: getCurrentUser(),
      });
      showToast('Đã đồng bộ tiến độ lên Supabase!');
      renderRoute();
    } catch (err) {
      showToast(`Lỗi đồng bộ Supabase: ${err.message}`);
    }
  });

  main.querySelectorAll('#btn-logout').forEach((btn) => {
    btn.addEventListener('click', () => {
      clearSupabaseSession();
      logoutAccount();
      syncChrome();
      showToast('Đã đăng xuất.');
      renderRoute();
    });
  });

  main.querySelector('#btn-guest-login')?.addEventListener('click', () => {
    loginAsGuest();
    syncChrome();
    showToast('Đã vào bằng tài khoản khách!');
    location.hash = '#/';
  });

  main.querySelector('#auth-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const mode = form.dataset.mode;
    const email = main.querySelector('#auth-email').value.trim();
    const pass = main.querySelector('#auth-pass').value;
    const displayName = main.querySelector('#auth-display-name')?.value.trim() || '';
    const errBox = main.querySelector('#auth-error');
    const okBox = main.querySelector('#auth-ok');
    const submitBtn = main.querySelector('#btn-auth-submit');
    errBox.hidden = true;
    okBox.hidden = true;

    if (!isSupabaseConfigured()) {
      const res = mode === 'register' ? registerLocalAccount(email, pass) : loginLocalAccount(email, pass);
      if (!res.ok) { errBox.hidden = false; errBox.textContent = res.error; return; }
      syncChrome();
      showToast(`Chào ${res.user.name}!`);
      location.hash = '#/';
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    try {
      if (mode === 'register') {
        const res = await signUpWithSupabaseEmail(email, pass, displayName);
        if (res.needsEmailConfirm) {
          okBox.hidden = false;
          okBox.textContent = 'Đã gửi email xác nhận từ Supabase! Hãy mở hộp thư bấm link xác nhận rồi quay lại đăng nhập.';
          return;
        }
        const user = loginWithSupabaseUser(res.user);
        syncChrome();
        await syncNowWithSupabase({
          getLocalProgress: getCurrentProgressSlice,
          applyMergedProgress: applyMergedProgressSlice,
          userMeta: user,
        }).catch(() => {});
        showToast(`Đăng ký Supabase thành công! Chào ${user.name}.`);
        location.hash = '#/';
      } else {
        const profile = await signInWithSupabaseEmail(email, pass);
        const user = loginWithSupabaseUser(profile);
        syncChrome();
        await syncNowWithSupabase({
          getLocalProgress: getCurrentProgressSlice,
          applyMergedProgress: applyMergedProgressSlice,
          userMeta: user,
        }).catch(() => {});
        showToast(`Đã đăng nhập & đồng bộ Supabase cho ${user.name}!`);
        location.hash = '#/';
      }
    } catch (err) {
      errBox.hidden = false;
      errBox.textContent = err.message;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

// ---------- Tìm kiếm ----------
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
        hits.push({ title: ex.title, sub: 'Đề thi 100 câu', href: `#/thi/${ex.id}` });
      }
    }
    for (const es of ESSAY_PROMPTS) {
      if (es.id.toLowerCase().includes(term) || es.title.toLowerCase().includes(term)) {
        hits.push({ title: es.title, sub: 'Luyện viết', href: `#/tu-luan/${es.id}` });
      }
    }
    for (const qItem of ALL_QUESTIONS) {
      if (qItem.id.toLowerCase() === term || qItem.id.toLowerCase().includes(term)) {
        hits.push({ title: `${qItem.id}: ${qItem.stem.slice(0, 58)}...`, sub: 'Câu hỏi', href: `#/luyen-tap?module=${qItem.moduleId}` });
        if (hits.length >= 12) break;
      }
    }

    const top = hits.slice(0, 10);
    box.innerHTML = top.length
      ? top.map((h) => `<a class="sr-item" href="${h.href}"><span><strong>${escapeHtml(h.title)}</strong><br><small>${escapeHtml(h.sub)}</small></span></a>`).join('')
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

// ---------- Khởi động ----------
setOnProgressSaved(() => {
  scheduleAutoSupabaseSync({
    getLocalProgress: getCurrentProgressSlice,
    applyMergedProgress: applyMergedProgressSlice,
    userMeta: getCurrentUser(),
  });
});
onCloudStatusChange((st) => {
  const lbl = document.getElementById('cloud-status-label');
  if (lbl) lbl.textContent = st.message;
});
document.getElementById('btn-menu')?.addEventListener('click', () => document.body.classList.toggle('menu-open'));
document.getElementById('scrim')?.addEventListener('click', () => document.body.classList.remove('menu-open'));
applyFont();
initGlobalSearch();
window.addEventListener('hashchange', renderRoute);
window.addEventListener('beforeunload', () => stopRunner());
window.addEventListener('DOMContentLoaded', async () => {
  // Bắt token redirect nếu vừa đăng nhập Google qua Supabase OAuth
  try {
    const redirected = await captureSupabaseRedirectSession();
    if (redirected) {
      const user = loginWithSupabaseUser(redirected);
      await syncNowWithSupabase({
        getLocalProgress: getCurrentProgressSlice,
        applyMergedProgress: applyMergedProgressSlice,
        userMeta: user,
      }).catch(() => {});
      showToast(`Đã đăng nhập Google & đồng bộ Supabase cho ${user.name}!`);
    }
  } catch (err) {
    showToast(`Lỗi đăng nhập Google: ${err.message}`);
    setTimeout(() => {
      const box = document.getElementById('auth-error');
      if (box) { box.hidden = false; box.textContent = `Đăng nhập Google thất bại: ${err.message}`; }
    }, 80);
  }
  renderRoute();
  // KaTeX tải chậm hơn trang thì vẽ lại một lần, trừ khi học sinh đang làm bài
  window.addEventListener('load', () => { if (window.katex && document.querySelector('.math-fallback') && !document.body.classList.contains('exam-mode')) renderRoute(); });
});

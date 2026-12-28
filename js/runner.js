// Động cơ làm bài: luyện tập (chấm ngay), luyện theo bài học (đúng 3 câu liên tiếp) và phòng thi khóa giờ.
import { getModuleById } from './data/curriculum.js';
import { generateFor } from './data/generators.js';
import { lessonKeyOf } from './data/lessonMap.js';
import { askAiQuestionTutor } from './aiClient.js';
import { icon } from './icons.js';
import { escapeHtml, evaluateQuestion, formatDuration, renderAiMarkdown, renderRichText } from './mathFormat.js';
import { bookProgress, clearDraft, isDue, loadDraft, loadState, recordAnswers, recordBook, recordDrillResult, recordExamResult, recordMastery, saveDraft, setWrongReason } from './storage.js';
import { contextTextOf, resolveExam } from './study.js';
import { getQuestionById } from './data/bank.js';
import { renderContextPanel, renderExplain, renderQuestionWidget } from './views/questionView.js';
import { renderExamIntro, renderExamResult } from './views/examView.js';

let toast = () => {};
export const setToast = (fn) => { toast = fn; };

let timerId = null;
let onLeave = null;
export function stopRunner() {
  if (timerId) { clearInterval(timerId); timerId = null; }
  if (onLeave) { onLeave(); onLeave = null; }
  document.removeEventListener('keydown', keyHandler);
  keyFn = null;
  document.body.classList.remove('exam-mode');
}
let keyFn = null;
function keyHandler(e) { if (keyFn && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) keyFn(e); }

// Gắn thao tác trả lời cho cả 6 dạng câu. set(v) lưu, redraw() vẽ lại khung câu hỏi.
function bindAnswer(box, q, get, set, redraw, chip) {
  box.querySelectorAll('[data-ans-mcq]').forEach((b) => b.addEventListener('click', () => { set(Number(b.dataset.ansMcq)); redraw(`[data-ans-mcq="${b.dataset.ansMcq}"]`); }));
  box.querySelectorAll('[data-ans-multi]').forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.ansMulti);
    const cur = Array.isArray(get()) ? get() : [];
    set(cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i].sort());
    redraw(`[data-ans-multi="${i}"]`);
  }));
  const inp = box.querySelector('#q-text-input');
  if (inp) {
    inp.addEventListener('input', () => set(inp.value));
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') box.querySelector('[data-check]')?.click(); });
  }
  box.querySelectorAll('[data-ans-tf]').forEach((b) => b.addEventListener('click', () => {
    const [i, v] = b.dataset.ansTf.split(':');
    const cur = Array.isArray(get()) ? [...get()] : q.statements.map(() => null);
    cur[Number(i)] = v === 'true';
    set(cur);
    redraw(`[data-ans-tf="${b.dataset.ansTf}"]`);
  }));
  const place = (i, val) => {
    const cur = Array.isArray(get()) ? [...get()] : q.blanks.map(() => '');
    cur[i] = val;
    chip.v = '';
    set(cur);
    redraw(`[data-blank-slot="${i}"]`);
  };
  box.querySelectorAll('[data-bank-chip]').forEach((c) => {
    c.addEventListener('click', () => { chip.v = chip.v === c.dataset.bankChip ? '' : c.dataset.bankChip; redraw('.bank-chip.selected'); });
    c.addEventListener('dragstart', (e) => { chip.v = c.dataset.bankChip; e.dataTransfer?.setData('text/plain', chip.v); });
  });
  box.querySelectorAll('[data-blank-slot]').forEach((s) => {
    const i = Number(s.dataset.blankSlot);
    s.addEventListener('click', () => (chip.v ? place(i, chip.v) : toast('Bấm chọn một mảnh ghép trước, rồi bấm vào ô.')));
    s.addEventListener('dragover', (e) => { e.preventDefault(); s.classList.add('over'); });
    s.addEventListener('dragleave', () => s.classList.remove('over'));
    s.addEventListener('drop', (e) => { e.preventDefault(); const v = e.dataTransfer?.getData('text/plain') || chip.v; if (v) place(i, v); });
  });
  box.querySelectorAll('[data-blank-clear]').forEach((b) => b.addEventListener('click', () => place(Number(b.dataset.blankClear), '')));
}

// Nút trong phần chữa bài: lí do sai, câu tương tự, hỏi AI
export function bindExplain(root, q, userAns) {
  root.querySelectorAll('[data-reason]').forEach((b) => b.addEventListener('click', () => {
    setWrongReason(q.id, b.dataset.reason);
    root.querySelectorAll('[data-reason]').forEach((x) => { const on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', on); });
  }));
  const sim = root.querySelector('[data-similar]');
  sim?.addEventListener('click', () => {
    const host = root.querySelector('.similar-host');
    const nq = generateFor(lessonKeyOf(q), q.section);
    if (nq) mountSingle(host, nq, () => sim.click());
  });
  const ai = root.querySelector('[data-ask-ai]');
  ai?.addEventListener('click', async () => {
    const out = root.querySelector('.ai-host');
    ai.disabled = true;
    out.innerHTML = '<div class="ai-out">Đang hỏi AI…</div>';
    try {
      const reply = await askAiQuestionTutor(q, JSON.stringify(userAns ?? ''), contextTextOf(q));
      out.innerHTML = `<div class="ai-out">${renderAiMarkdown(reply)}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="alert alert-warn">${escapeHtml(err.message)} <a href="#/cai-dat">Mở cài đặt AI</a></div>`;
    } finally { ai.disabled = false; }
  });
}

const refocus = (box, sel) => { if (sel) box.querySelector(sel)?.focus({ preventScroll: true }); };

// Một câu đơn chấm ngay (dùng cho "câu tương tự")
function mountSingle(host, q, again) {
  let ans = null;
  let ev = null;
  const chip = { v: '' };
  const draw = (sel) => {
    host.innerHTML = `<div class="similar">${renderQuestionWidget(q, ans, { locked: !!ev, reveal: !!ev, evalResult: ev, selectedChip: chip.v })}
      ${ev ? `<div class="mini-explain ${ev.correct ? 'ok' : 'bad'}"><b>${ev.correct ? 'Đúng.' : `Chưa đúng, đáp án ${escapeHtml(q.displayAnswer)}.`}</b> ${renderRichText(q.explanation)}</div><button type="button" class="btn btn-outline btn-sm" data-again>Thêm một câu nữa</button>`
        : '<button type="button" class="btn btn-primary btn-sm" data-check>Chấm</button>'}</div>`;
    if (!ev) bindAnswer(host, q, () => ans, (v) => { ans = v; }, draw, chip);
    host.querySelector('[data-check]')?.addEventListener('click', () => {
      const r = evaluateQuestion(q, ans);
      if (!r.answered) { toast('Em nhập câu trả lời trước đã.'); return; }
      ev = r;
      recordAnswers([{ q, correct: r.correct }]);
      draw();
    });
    host.querySelector('[data-again]')?.addEventListener('click', again);
    refocus(host, sel || (ev ? '[data-again]' : '#q-text-input'));
  };
  draw();
}

// ---------- Luyện tập: chấm từng câu, có gợi ý ----------
export function mountPractice(host, questions, { label = '', moduleId = '', reviewing = false, onDone = null } = {}) {
  const st = questions.map(() => ({ ans: null, ev: null, hint: false }));
  let cur = 0;
  const chip = { v: '' };
  let ctxKey = null;

  const drawCard = (sel) => {
    const q = questions[cur];
    const s = st[cur];
    const box = host.querySelector('.q-card');
    box.innerHTML = `
      ${renderQuestionWidget(q, s.ans, { locked: !!s.ev, reveal: !!s.ev, evalResult: s.ev, selectedChip: chip.v, number: cur + 1 })}
      ${s.hint && !s.ev ? `<p class="goi-y">${icon('bulb')}<span>${renderRichText(q.hint)}</span></p>` : ''}
      <div class="q-actions">
        ${s.ev ? '' : `<button type="button" class="btn btn-primary" data-check>Chấm câu này</button>${q.hint && !s.hint ? `<button type="button" class="btn btn-outline" data-hint>${icon('bulb')} Gợi ý</button>` : ''}`}
        <span class="spacer"></span>
        ${cur ? '<button type="button" class="btn btn-ghost" data-prev>Câu trước</button>' : ''}
        ${cur < questions.length - 1 ? `<button type="button" class="btn ${s.ev ? 'btn-primary' : 'btn-outline'}" data-next>Câu tiếp</button>` : '<button type="button" class="btn btn-primary" data-finish>Xem kết quả</button>'}
      </div>
      ${s.ev ? renderExplain(q, s.ev, { reason: loadState().wrongBook[q.id]?.reason }) : ''}`;
    if (!s.ev) bindAnswer(box, q, () => s.ans, (v) => { s.ans = v; }, drawCard, chip);
    else bindExplain(box, q, s.ans);
    box.querySelector('[data-hint]')?.addEventListener('click', () => { s.hint = true; drawCard('[data-check]'); });
    box.querySelector('[data-check]')?.addEventListener('click', () => {
      const r = evaluateQuestion(q, s.ans);
      if (!r.answered) { toast('Em chọn hoặc nhập câu trả lời trước đã.'); return; }
      s.ev = r;
      recordAnswers([{ q, correct: r.correct }], { reviewing });
      drawBar();
      drawCard('[data-next],[data-finish]');
    });
    box.querySelector('[data-prev]')?.addEventListener('click', () => go(cur - 1));
    box.querySelector('[data-next]')?.addEventListener('click', () => go(cur + 1));
    box.querySelector('[data-finish]')?.addEventListener('click', finish);
    refocus(box, sel);
  };
  const drawBar = () => {
    const done = st.filter((s) => s.ev);
    host.querySelector('.run-bar').innerHTML = `<div class="run-title"><b>${escapeHtml(label)}</b><span>${done.filter((s) => s.ev.correct).length} đúng trên ${done.length} câu đã chấm</span></div>
      <div class="dots">${st.map((s, i) => `<button type="button" class="dot ${i === cur ? 'current' : ''} ${s.ev ? (s.ev.correct ? 'ok' : 'bad') : ''}" data-go="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>`).join('')}</div>
      <button type="button" class="btn btn-ghost btn-sm" data-end>Dừng ở đây</button>`;
    host.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go))));
    host.querySelector('[data-end]').addEventListener('click', finish);
  };
  const go = (i) => { cur = i; chip.v = ''; draw(); host.scrollIntoView({ block: 'start' }); };
  const draw = () => {
    const q = questions[cur];
    const key = q.passageId || q.caseId || '';
    if (key !== ctxKey || !host.querySelector('.q-card')) {
      ctxKey = key;
      const ctx = renderContextPanel(q);
      host.innerHTML = `<div class="run-bar"></div><div class="run-body ${ctx ? 'has-context' : ''}">${ctx}<div class="q-card"></div></div>`;
    }
    drawBar();
    drawCard();
  };
  const finish = () => {
    const done = st.filter((s) => s.ev);
    const ok = done.filter((s) => s.ev.correct).length;
    const pct = done.length ? Math.round((ok / done.length) * 100) : 0;
    if (moduleId && done.length) recordDrillResult(moduleId, pct);
    if (onDone) onDone();
    const mod = getModuleById(moduleId);
    const wrong = done.length - ok;
    host.innerHTML = `<div class="done-panel"><h2>${done.length ? `Em đúng ${ok} trên ${done.length} câu` : 'Em chưa chấm câu nào'}</h2>
      <p>${!done.length ? 'Khi sẵn sàng, chọn lại bộ câu và làm từng câu một.' : wrong ? `${wrong} câu sai đã vào sổ lỗi. Ngày mai web sẽ nhắc em làm lại, vì nhớ lại sau một đêm giúp em nhớ lâu hơn làm lại ngay.` : 'Không sai câu nào. Thử tăng mức độ hoặc làm một bài tính giờ.'}</p>
      <div class="btn-row">${mod ? `<a class="btn btn-primary" href="#/chuyen-de/${mod.section}/${mod.id}">Về chuyên đề ${mod.code}</a>` : '<a class="btn btn-primary" href="#/">Về trang hôm nay</a>'}<a class="btn btn-outline" href="#/luyen-tap">Chọn bộ câu khác</a></div></div>`;
  };
  draw();
}

// ---------- Luyện theo bài học: đúng 3 câu liên tiếp ----------
// ---------- Lấy gốc: mỗi lần một câu, câu sai được hỏi lại ở cuối cho đến khi đúng ----------
export function mountDrill(host, questions, { extra, nextLabel = '', onNext = null, onDone = null, doneNote = '' }) {
  const first = {}; // kết quả lần làm đầu trong lượt này
  let queue = questions.filter((q) => loadState().book[q.id] !== 1);
  let finishedNow = false;
  const dots = (cur) => `<div class="dots-row" aria-label="Tiến độ ${questions.filter((q) => loadState().book[q.id] === 1).length} trên ${questions.length} câu">${questions.map((q) => { const v = loadState().book[q.id]; return `<i class="${v === 1 ? 'ok' : v === 0 ? 'bad' : ''} ${q === cur ? 'cur' : ''}"></i>`; }).join('')}</div>`;

  const finish = () => {
    const tried = Object.keys(first).length;
    const right = Object.values(first).filter(Boolean).length;
    const shaky = tried >= 4 && right / tried < 0.7;
    host.innerHTML = `${dots(null)}<div class="drill-done"><p><b>${icon('check')} Xong ${questions.length} câu.</b> ${finishedNow && tried ? `Đúng ngay lần đầu ${right} trên ${tried}. ${shaky ? 'Còn hơi lung lay, em làm thêm vài câu cùng dạng rồi hãy đi tiếp.' : 'Đi tiếp được rồi.'}` : ''}</p>
      ${doneNote ? `<p class="but-do">${doneNote}</p>` : ''}
      <div class="q-actions">${onNext ? `<button type="button" class="btn ${shaky ? 'btn-outline' : 'btn-primary'} btn-sm" data-go>${escapeHtml(nextLabel)}</button>` : ''}<button type="button" class="btn ${shaky ? 'btn-primary' : 'btn-outline'} btn-sm" data-more>Làm thêm câu cùng dạng</button><button type="button" class="btn btn-ghost btn-sm" data-again-all>Làm lại từ đầu</button></div>
      <div class="more-host"></div></div>`;
    host.querySelector('[data-go]')?.addEventListener('click', onNext);
    const more = host.querySelector('.more-host');
    const add = () => mountSingle(more, extra(), add);
    host.querySelector('[data-more]').addEventListener('click', add);
    host.querySelector('[data-again-all]').addEventListener('click', () => { queue = [...questions]; Object.keys(first).forEach((k) => delete first[k]); ask(true); });
  };

  const ask = (focus) => {
    if (!queue.length) { finish(); return; }
    const q = queue[0];
    let ans = null; let ev = null; let hint = false;
    const chip = { v: '' };
    const draw = (sel) => {
      host.innerHTML = `${dots(q)}${renderQuestionWidget(q, ans, { locked: !!ev, reveal: !!ev, evalResult: ev, selectedChip: chip.v, bare: true })}
        ${hint && !ev ? `<div class="goi-y">${icon('bulb')}<div>${renderRichText(q.hint)}</div></div>` : ''}
        ${ev ? `<div class="mini-explain ${ev.correct ? 'ok' : 'bad'}"><b>${ev.correct ? 'Đúng.' : 'Chưa đúng.'}</b>${!ev.correct && q.type === 'number' ? ` Đáp án là ${escapeHtml(q.displayAnswer)}.` : ''} ${renderRichText(q.explanation)}${!ev.correct && q.trap ? `<br><b>Dễ sai:</b> ${renderRichText(q.trap)}` : ''}${ev.correct ? '' : '<br><span class="muted">Câu này sẽ được hỏi lại ở cuối.</span>'}</div>` : ''}
        <div class="q-actions">${ev ? `<button type="button" class="btn btn-primary btn-sm" data-next>${queue.length ? 'Câu tiếp' : 'Xong'}</button>` : `<button type="button" class="btn btn-primary btn-sm" data-check>Chấm</button>${q.hint && !hint ? '<button type="button" class="btn btn-ghost btn-sm" data-hint>Gợi ý</button>' : ''}`}</div>`;
      if (!ev) bindAnswer(host, q, () => ans, (v) => { ans = v; }, draw, chip);
      host.querySelector('[data-hint]')?.addEventListener('click', () => { hint = true; draw('.input-answer, .opt-btn'); });
      host.querySelector('[data-check]')?.addEventListener('click', () => {
        const res = evaluateQuestion(q, ans);
        if (!res.answered) { toast('Em trả lời trước đã, rồi bấm Chấm.'); return; }
        ev = res;
        queue.shift();
        if (!res.correct) queue.push(q);
        if (!(q.id in first)) { first[q.id] = res.correct; recordAnswers([{ q, correct: res.correct }]); }
        recordBook(q.id, res.correct);
        draw('[data-next]');
        if (!queue.length) { finishedNow = true; onDone?.({ right: Object.values(first).filter(Boolean).length, tried: Object.keys(first).length }); }
      });
      host.querySelector('[data-next]')?.addEventListener('click', () => ask(true));
      refocus(host, sel);
    };
    draw(focus ? '.input-answer, .opt-btn' : null);
  };
  ask(false);
}

// ---------- Vở bài tập trong bài học: mọi câu nằm trên một trang, chấm riêng từng câu ----------
const LEVEL_HEAD = { 1: ['Khởi động', 'Áp dụng thẳng lý thuyết. Sai ở đây thì đọc lại mục tương ứng.'], 2: ['Vận dụng', 'Cần ghép hai ý hoặc đọc kĩ đề.'], 3: ['Thử thách', 'Bằng câu khó trong đề thi. Nghĩ ít nhất 5 phút rồi mới xem gợi ý.'] };

export function mountWorkbook(host, questions, { how = [], onProgress = null } = {}) {
  const ids = questions.map((q) => q.id);
  const passage = questions[0].passageId ? renderContextPanel(questions[0]) : '';
  const groups = [1, 2, 3].map((d) => [d, questions.filter((q) => q.difficulty === d)]).filter(([, qs]) => qs.length);
  host.innerHTML = `<div class="wb-bar" aria-live="polite"><div class="meter"><i></i></div><span data-wb-status></span></div>${passage}
    ${groups.map(([d, qs]) => `<div class="wb-group"><h3>${LEVEL_HEAD[d][0]}</h3><p class="muted">${LEVEL_HEAD[d][1]}</p>${qs.map((q) => `<article class="q-card wb-item" data-wb="${q.id}"></article>`).join('')}</div>`).join('')}`;

  const progress = () => {
    const p = bookProgress(loadState(), ids);
    host.querySelector('.meter i').style.width = `${(p.done / p.total) * 100}%`;
    host.querySelector('[data-wb-status]').textContent = p.done ? `Đã làm ${p.done} trên ${p.total} bài, đúng ${p.right}` : `${p.total} bài, chưa làm bài nào`;
    onProgress?.(p);
  };

  questions.forEach((q, i) => {
    const box = host.querySelector(`[data-wb="${q.id}"]`);
    const past = loadState().book[q.id];
    let ans = null;
    let ev = null;
    let hint = false;
    let folded = past === 1;
    let retry = false; // làm lại ngay sau khi xem lời giải thì không tính vào bản đồ năng lực
    const chip = { v: '' };
    const draw = (sel) => {
      if (folded) {
        box.classList.add('is-folded');
        box.innerHTML = `<div class="wb-done"><span class="q-no">Bài ${i + 1}</span><span class="wb-ok">${icon('check')} Đã làm đúng</span><button type="button" class="btn btn-ghost btn-sm" data-redo>Làm lại</button></div><div class="q-stem">${renderRichText(q.stem)}</div>`;
        box.querySelector('[data-redo]').addEventListener('click', () => { folded = false; draw('.input-answer, .opt-btn, .tf-btn, .bank-chip'); });
        return;
      }
      box.classList.remove('is-folded');
      const tips = q.hint ? `<p>${renderRichText(q.hint)}</p>` : `<ol class="how">${how.map((h) => `<li>${renderRichText(h)}</li>`).join('')}</ol>`;
      box.innerHTML = `<div class="q-head"><span class="q-no">Bài ${i + 1}</span>${past === 0 && !ev ? '<span class="wb-again">lần trước sai</span>' : ''}</div>
        ${renderQuestionWidget(q, ans, { locked: !!ev, reveal: !!ev, evalResult: ev, selectedChip: chip.v, bare: true })}
        ${hint && !ev ? `<div class="goi-y">${icon('bulb')}<div>${tips}</div></div>` : ''}
        ${ev ? renderExplain(q, ev, { backLink: false }) : `<div class="q-actions"><button type="button" class="btn btn-primary btn-sm" data-check>Chấm</button>${hint ? '' : '<button type="button" class="btn btn-ghost btn-sm" data-hint>Gợi ý</button>'}</div>`}
        ${ev && !ev.correct ? '<button type="button" class="btn btn-outline btn-sm wb-retry" data-redo>Tự làm lại bài này</button>' : ''}`;
      if (ev) bindExplain(box, q, ans); else bindAnswer(box, q, () => ans, (v) => { ans = v; }, draw, chip);
      box.querySelector('[data-hint]')?.addEventListener('click', () => { hint = true; draw(); });
      box.querySelector('[data-redo]')?.addEventListener('click', () => { ans = null; ev = null; hint = false; retry = true; draw('.input-answer, .opt-btn, .tf-btn, .bank-chip'); });
      box.querySelector('[data-check]')?.addEventListener('click', () => {
        const r = evaluateQuestion(q, ans);
        if (!r.answered) { toast('Em trả lời trước đã, rồi bấm Chấm.'); return; }
        if (r.subCorrect && r.subCorrect.some((v) => v === null)) { toast('Còn ý chưa trả lời.'); return; }
        ev = r;
        if (!retry) recordAnswers([{ q, correct: r.correct }]);
        recordBook(q.id, r.correct);
        draw('[data-similar], [data-ask-ai]');
        progress();
      });
      refocus(box, sel);
    };
    draw();
  });
  progress();
}

export function mountMastery(host, lessonKey, section) {
  let streak = 0;
  let total = 0;
  let celebrated = (loadState().mastery[lessonKey] || 0) >= 3;
  const next = () => {
    const q = generateFor(lessonKey, section);
    let ans = null;
    let ev = null;
    const chip = { v: '' };
    const draw = (sel) => {
      host.innerHTML = `<div class="streak" aria-live="polite"><span>${celebrated && streak < 3 ? 'Em đã thành thạo bài này. Luyện thêm cho chắc:' : streak >= 3 ? 'Ba câu liên tiếp. Em nắm được bài này rồi.' : 'Đúng liên tiếp'}</span>${[0, 1, 2].map((i) => `<i class="${i < streak ? 'on' : ''}">${i < streak ? icon('check') : ''}</i>`).join('')}</div>
        ${renderQuestionWidget(q, ans, { locked: !!ev, reveal: !!ev, evalResult: ev })}
        <div class="q-actions">${ev ? '<button type="button" class="btn btn-primary" data-more>Câu tiếp</button>' : '<button type="button" class="btn btn-primary" data-check>Chấm</button>'}<span class="spacer"></span><span class="muted">${total} câu đã làm</span></div>
        ${ev ? `<div class="mini-explain ${ev.correct ? 'ok' : 'bad'}"><b>${ev.correct ? 'Đúng.' : `Chưa đúng, đáp án ${escapeHtml(q.displayAnswer)}.`}</b> ${renderRichText(q.explanation)}</div>` : ''}`;
      if (!ev) bindAnswer(host, q, () => ans, (v) => { ans = v; }, draw, chip);
      host.querySelector('[data-check]')?.addEventListener('click', () => {
        const r = evaluateQuestion(q, ans);
        if (!r.answered) { toast('Em nhập câu trả lời trước đã.'); return; }
        ev = r;
        total += 1;
        streak = r.correct ? streak + 1 : 0;
        recordAnswers([{ q, correct: r.correct }]);
        recordMastery(lessonKey, streak);
        if (streak === 3 && !celebrated) { celebrated = true; toast('Đã đánh dấu hoàn thành bài học.'); document.querySelector('[data-toggle-lesson]')?.classList.add('is-done'); }
        draw('[data-more]');
      });
      host.querySelector('[data-more]')?.addEventListener('click', () => { next(); host.querySelector('#q-text-input')?.focus({ preventScroll: true }); });
      refocus(host, sel);
    };
    draw();
  };
  next();
}

// ---------- Phòng thi ----------
export function mountExam(main, examId, onlyPart = null) {
  const draft = loadDraft();
  const usable = draft && draft.examId === examId && (draft.onlyPart || null) === (onlyPart || null) ? draft : null;
  const exam = resolveExam(examId, onlyPart, usable?.qids);
  if (!exam) { main.innerHTML = '<div class="done-panel"><h2>Không có đề này</h2><p><a href="#/phong-thi">Về phòng thi</a></p></div>'; return; }
  main.innerHTML = renderExamIntro(exam, usable, draft && !usable ? draft : null);
  main.querySelector('[data-start]')?.addEventListener('click', () => runExam(main, resolveExam(examId, onlyPart), onlyPart, null));
  main.querySelector('[data-resume]')?.addEventListener('click', () => runExam(main, exam, onlyPart, usable));
}

function runExam(main, exam, onlyPart, draft) {
  const { parts } = exam;
  const mk = (fn) => parts.map((p) => p.questions.map(fn));
  const ans = draft?.ans || mk(() => null);
  const flags = draft?.flags || mk(() => false);
  const times = draft?.times || mk(() => 0);
  let pi = draft?.pi || 0;
  let qi = draft?.qi || 0;
  let remain = draft?.remain ?? parts[0].minutes * 60;
  let ctxKey = null;
  const chip = { v: '' };
  const save = () => saveDraft({ examId: exam.id, onlyPart, title: exam.title, qids: parts.map((p) => p.questions.map((q) => q.id)), ans, flags, times, pi, qi, remain });
  const answered = (p, i) => evaluateQuestion(parts[p].questions[i], ans[p][i]).answered;

  document.body.classList.add('exam-mode');
  onLeave = save;
  document.addEventListener('keydown', keyHandler);
  keyFn = (e) => {
    const q = parts[pi].questions[qi];
    const k = e.key.toLowerCase();
    const idx = 'abcd'.indexOf(k) >= 0 ? 'abcd'.indexOf(k) : '1234'.indexOf(k);
    if (e.key === 'ArrowRight') go(qi + 1);
    else if (e.key === 'ArrowLeft') go(qi - 1);
    else if (k === 'f') toggleFlag();
    else if (idx >= 0 && k.length === 1 && (q.type === 'mcq' || q.type === 'multi')) main.querySelector(`[data-ans-${q.type === 'mcq' ? 'mcq' : 'multi'}="${idx}"]`)?.click();
  };

  const toggleFlag = () => { flags[pi][qi] = !flags[pi][qi]; drawCard(); drawPalette(); };
  const go = (i) => { if (i < 0 || i >= parts[pi].questions.length) return; qi = i; chip.v = ''; draw(); save(); window.scrollTo({ top: 0 }); };

  const drawPalette = () => {
    const box = main.querySelector('.palette');
    const n = parts[pi].questions.length;
    const done = parts[pi].questions.filter((_, i) => answered(pi, i)).length;
    box.innerHTML = `<div class="palette-info">Đã làm ${done} trên ${n}${flags[pi].filter(Boolean).length ? `, đánh dấu ${flags[pi].filter(Boolean).length}` : ''}</div>
      <div class="palette-grid">${parts[pi].questions.map((_, i) => `<button type="button" class="p-num ${i === qi ? 'current' : ''} ${answered(pi, i) ? 'answered' : ''} ${flags[pi][i] ? 'flagged' : ''}" data-jump="${i}" aria-label="Câu ${i + 1}${answered(pi, i) ? ', đã làm' : ''}${flags[pi][i] ? ', đã đánh dấu' : ''}">${i + 1}</button>`).join('')}</div>`;
    box.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.jump))));
  };
  const drawCard = (sel) => {
    const q = parts[pi].questions[qi];
    const box = main.querySelector('.q-card');
    box.innerHTML = `${renderQuestionWidget(q, ans[pi][qi], { selectedChip: chip.v, number: qi + 1 })}
      <div class="q-actions">
        <button type="button" class="btn btn-ghost ${flags[pi][qi] ? 'is-flagged' : ''}" data-flag aria-pressed="${flags[pi][qi]}">${icon('flag')} ${flags[pi][qi] ? 'Bỏ đánh dấu' : 'Đánh dấu xem lại'}</button>
        <span class="spacer"></span>
        <button type="button" class="btn btn-outline" data-prev ${qi === 0 ? 'disabled' : ''}>Câu trước</button>
        <button type="button" class="btn btn-primary" data-next ${qi === parts[pi].questions.length - 1 ? 'disabled' : ''}>Câu tiếp</button>
      </div>`;
    bindAnswer(box, q, () => ans[pi][qi], (v) => { ans[pi][qi] = v; drawPalette(); }, drawCard, chip);
    box.querySelector('[data-flag]').addEventListener('click', toggleFlag);
    box.querySelector('[data-prev]').addEventListener('click', () => go(qi - 1));
    box.querySelector('[data-next]').addEventListener('click', () => go(qi + 1));
    refocus(box, sel);
  };
  const draw = (fresh = false) => {
    const part = parts[pi];
    const q = part.questions[qi];
    const key = `${pi}:${q.passageId || q.caseId || ''}`;
    if (fresh || key !== ctxKey) {
      ctxKey = key;
      const ctx = renderContextPanel(q);
      const lastPart = pi === parts.length - 1;
      main.innerHTML = `
        <div class="exam-bar">
          <div class="exam-name"><b>${escapeHtml(part.label)}</b><span>${escapeHtml(exam.title)}${parts.length > 1 ? `, phần ${pi + 1} trên ${parts.length}` : ''}</span></div>
          <div class="exam-tools">
            <div class="font-tools" role="group" aria-label="Cỡ chữ"><button type="button" data-font="-1" aria-label="Chữ nhỏ hơn">A−</button><button type="button" data-font="1" aria-label="Chữ lớn hơn">A+</button></div>
            <div class="timer ${remain <= 300 ? 'warn' : ''}" id="live-timer" role="timer">${formatDuration(remain)}</div>
            <button type="button" class="btn btn-primary" data-submit>${lastPart ? 'Nộp bài' : 'Nộp phần này'}</button>
            <button type="button" class="btn btn-ghost" data-exit>Tạm dừng</button>
          </div>
        </div>
        <div class="exam-body ${ctx ? 'has-context' : ''}">${ctx}<div class="q-card"></div></div>
        <nav class="palette" aria-label="Danh sách câu hỏi"></nav>`;
      main.querySelector('[data-submit]').addEventListener('click', submit);
      main.querySelector('[data-exit]').addEventListener('click', () => { save(); location.hash = '#/phong-thi'; toast('Đã lưu bài và dừng đồng hồ. Em có thể làm tiếp bất cứ lúc nào.'); });
      main.querySelectorAll('[data-font]').forEach((b) => b.addEventListener('click', () => setFont(Number(b.dataset.font))));
    }
    drawCard();
    drawPalette();
  };
  const submit = () => {
    const left = parts[pi].questions.length - parts[pi].questions.filter((_, i) => answered(pi, i)).length;
    const last = pi === parts.length - 1;
    const msg = `${left ? `Còn ${left} câu chưa trả lời. ` : ''}${last ? 'Nộp bài và xem kết quả?' : 'Nộp phần này? Em sẽ không quay lại được, giống phòng thi thật.'}`;
    if (confirm(msg)) advance();
  };
  const advance = (auto = false) => {
    if (pi + 1 < parts.length) {
      pi += 1; qi = 0; chip.v = '';
      remain = parts[pi].minutes * 60;
      toast(auto ? `Hết giờ. Chuyển sang ${parts[pi].label}.` : `Bắt đầu ${parts[pi].label}, ${parts[pi].minutes} phút.`);
      draw(true); save(); window.scrollTo({ top: 0 });
    } else finish();
  };
  const finish = () => {
    onLeave = null;
    stopRunner();
    clearDraft();
    const items = parts.flatMap((p, a) => p.questions.map((q, b) => ({ part: p, q, ans: ans[a][b], time: Math.round(times[a][b]), ev: evaluateQuestion(q, ans[a][b]) })));
    const raw = items.filter((x) => x.ev.correct).length;
    const sections = Object.fromEntries(parts.map((p) => { const own = items.filter((x) => x.part === p); return [p.id, { label: p.label, correct: own.filter((x) => x.ev.correct).length, total: own.length }]; }));
    recordAnswers(items.map(({ q, ev }) => ({ q, correct: ev.correct })));
    const timeSec = items.reduce((t, x) => t + x.time, 0);
    recordExamResult({ examId: onlyPart ? `${exam.id}-${onlyPart}` : exam.id, title: onlyPart ? `${exam.title}, ${parts[0].label}` : exam.title, score100: Math.round((raw / Math.max(1, items.length)) * 100), rawCorrect: raw, total: items.length, sections, timeSec, isFull: exam.isFull });
    showResult(main, exam, items, sections, timeSec);
  };

  timerId = setInterval(() => {
    remain -= 1;
    times[pi][qi] += 1;
    const el = main.querySelector('#live-timer');
    if (el) { el.textContent = formatDuration(remain); el.classList.toggle('warn', remain <= 300); }
    if (remain === 300) toast('Còn 5 phút. Rà lại các câu chưa trả lời.');
    if (remain % 5 === 0) save();
    if (remain <= 0) advance(true);
  }, 1000);
  applyFont();
  draw(true);
  save();
  window.scrollTo({ top: 0 });
}

function setFont(step) {
  let f = Number(localStorage.getItem('on_tsa_font') || 0) + step;
  f = Math.max(-1, Math.min(3, f));
  try { localStorage.setItem('on_tsa_font', f); } catch { /* bỏ qua */ }
  applyFont();
}
export function applyFont() { let f = 0; try { f = Number(localStorage.getItem('on_tsa_font') || 0); } catch { /* bỏ qua */ } document.documentElement.style.setProperty('--read-size', `${16.5 + f * 1.5}px`); }

function showResult(main, exam, items, sections, timeSec) {
  let filter = items.some((x) => !x.ev.correct && x.q.difficulty === 1) ? 'sai-1' : 'sai';
  const draw = (keep) => {
    const y = window.scrollY;
    main.innerHTML = renderExamResult(exam, items, sections, timeSec, filter, loadState().wrongBook);
    main.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.filter; draw(true); if (b.dataset.scroll) main.querySelector('.review-list')?.scrollIntoView({ block: 'start' }); }));
    main.querySelectorAll('[data-rev]').forEach((c) => { const it = items.find((x) => x.q.id === c.dataset.rev); bindExplain(c, it.q, it.ans); });
    window.scrollTo({ top: keep ? y : 0 });
  };
  draw();
}

export { isDue, getQuestionById };

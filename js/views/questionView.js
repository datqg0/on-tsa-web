// Hiển thị câu hỏi đủ 6 dạng, ngữ liệu kèm hình / bảng, và phần chữa bài trên "trang vở"
import { PASSAGES, SCIENCE_CASES } from '../data/bank.js';
import { getModuleById } from '../data/curriculum.js';
import { hasGenerator } from '../data/generators.js';
import { lessonKeyOf } from '../data/lessonMap.js';
import { renderFigure } from '../figures.js';
import { icon } from '../icons.js';
import { escapeHtml, formatAnswerSummary, renderRichText } from '../mathFormat.js';

export const TYPE_LABEL = {
  mcq: 'Chọn một đáp án',
  multi: 'Chọn tất cả đáp án đúng',
  number: 'Điền số',
  tf: 'Đúng hay sai từng ý',
  drag: 'Kéo thả vào ô trống',
  text: 'Điền từ trong bài',
};
const LEVEL_LABEL = { 1: 'Mức 1, nhận biết', 2: 'Mức 2, suy luận', 3: 'Mức 3, vận dụng cao' };
export const WRONG_REASONS = [['kien-thuc', 'Chưa biết cách làm'], ['doc-de', 'Đọc sót đề'], ['tinh-toan', 'Tính nhầm'], ['bay', 'Mắc bẫy'], ['het-gio', 'Hết giờ, đoán']];

export function renderDataTable(table) {
  if (!table?.headers) return '';
  return `<div class="data-table-wrap">${table.title ? `<div class="table-title">${renderRichText(table.title)}</div>` : ''}
    <table class="tsa-table"><thead><tr>${table.headers.map((h) => `<th>${renderRichText(h)}</th>`).join('')}</tr></thead>
    <tbody>${table.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${renderRichText(c)}</th>` : `<td>${renderRichText(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export function renderContextPanel(q) {
  const p = q.passageId && PASSAGES[q.passageId];
  if (p) {
    return `<aside class="context context-read" tabindex="0" aria-label="Văn bản đọc hiểu">
      <h3>${escapeHtml(p.title)}</h3>
      ${p.paragraphs.map((t) => { const m = t.match(/^\[(\d+)\]\s*([\s\S]*)$/); return `<p>${m ? `<span class="para-no">[${m[1]}]</span>` : ''}${renderRichText(m ? m[2] : t)}</p>`; }).join('')}
    </aside>`;
  }
  const c = q.caseId && SCIENCE_CASES[q.caseId];
  if (c) {
    return `<aside class="context context-sci" tabindex="0" aria-label="Ngữ liệu khoa học">
      <h3>${escapeHtml(c.title)}</h3>
      <div class="case-text">${renderRichText(c.text)}</div>
      ${renderFigure(c.figure)}
      ${[c.table, ...(c.tables || [])].map(renderDataTable).join('')}
    </aside>`;
  }
  return '';
}

export function renderQuestionWidget(q, ans, { locked = false, reveal = false, evalResult = null, selectedChip = '', number = null, bare = false } = {}) {
  const dis = locked ? 'disabled' : '';
  let body = '';

  if (q.type === 'mcq' || q.type === 'multi') {
    const multi = q.type === 'multi';
    const isKey = (i) => (multi ? q.answer.includes(i) : i === q.answer);
    const isSel = (i) => (multi ? Array.isArray(ans) && ans.includes(i) : ans !== null && ans !== undefined && Number(ans) === i);
    body = `<div class="opt-list" role="${multi ? 'group' : 'radiogroup'}">${q.options.map((opt, i) => {
      const cls = ['opt-btn', multi ? 'is-multi' : ''];
      if (reveal) { if (isKey(i)) cls.push('correct'); else if (isSel(i)) cls.push('wrong'); if (isSel(i)) cls.push('picked'); } else if (isSel(i)) cls.push('selected');
      return `<button type="button" class="${cls.join(' ')}" role="${multi ? 'checkbox' : 'radio'}" aria-checked="${isSel(i)}" data-ans-${multi ? 'multi' : 'mcq'}="${i}" ${dis}>
        <span class="opt-letter">${String.fromCharCode(65 + i)}</span><span class="opt-text">${renderRichText(opt)}</span>
        ${reveal && isSel(i) ? '<span class="opt-tag">em chọn</span>' : ''}</button>`;
    }).join('')}</div>`;
  } else if (q.type === 'number' || q.type === 'text') {
    const numeric = q.type === 'number';
    body = `<label class="answer-line"><span>Trả lời</span>
        <input type="text" class="input-answer" id="q-text-input" value="${escapeHtml(ans ?? '')}" ${numeric ? 'inputmode="text"' : ''} ${dis} autocomplete="off" autocapitalize="off" spellcheck="false">
      </label>
      <p class="hint-line">${numeric ? 'Nhập số nguyên, số thập phân (12,5) hoặc phân số (25/2).' : /số đoạn/i.test(q.stem) ? 'Chỉ ghi số của đoạn, ví dụ 2.' : 'Chép đúng chữ trong bài, không cần viết hoa.'}</p>`;
  } else if (q.type === 'tf') {
    const arr = Array.isArray(ans) ? ans : [];
    body = `<div class="tf-list">${q.statements.map((st, i) => {
      const v = arr[i];
      const state = reveal ? (v === st.answer ? 'correct' : 'wrong') : '';
      return `<div class="tf-row ${state}">
        <div class="tf-text"><b>${String.fromCharCode(97 + i)})</b> ${renderRichText(st.text)}</div>
        <div class="tf-toggle">${[true, false].map((b) => `<button type="button" class="tf-btn ${v === b ? 'active' : ''} ${reveal && st.answer === b ? 'key' : ''}" aria-pressed="${v === b}" data-ans-tf="${i}:${b}" ${dis}>${b ? 'Đúng' : 'Sai'}</button>`).join('')}</div>
      </div>`;
    }).join('')}</div>`;
  } else if (q.type === 'drag') {
    const arr = Array.isArray(ans) ? ans : [];
    body = `<div class="drag-bank" aria-label="Các mảnh ghép">${q.bank.map((it) => `<button type="button" class="bank-chip ${selectedChip === it ? 'selected' : ''} ${arr.includes(it) ? 'used' : ''}" draggable="${!locked}" data-bank-chip="${escapeHtml(it)}" ${dis}>${renderRichText(it)}</button>`).join('')}</div>
      <div class="blank-list">${q.blanks.map((bl, i) => {
        const placed = arr[i] || '';
        const ok = reveal && evalResult?.subCorrect ? evalResult.subCorrect[i] : null;
        return `<div class="blank-row ${reveal ? (ok ? 'correct' : 'wrong') : ''}">
          <span class="blank-label">${renderRichText(bl.label)}</span>
          <button type="button" class="blank-slot ${placed ? 'filled' : ''}" data-blank-slot="${i}" ${dis}>${placed ? renderRichText(placed) : 'thả vào đây'}</button>
          ${placed && !locked ? `<button type="button" class="link-btn" data-blank-clear="${i}">Bỏ ra</button>` : ''}
          ${reveal && !ok ? `<span class="blank-key">Đáp án: ${renderRichText(bl.answer)}</span>` : ''}
        </div>`;
      }).join('')}</div>
      ${locked ? '' : '<p class="hint-line">Kéo mảnh vào ô, hoặc bấm mảnh rồi bấm ô.</p>'}`;
  }

  return `
    ${bare ? '' : `<div class="q-head">
      ${number ? `<span class="q-no">Câu ${number}</span>` : ''}
      <span class="q-type">${TYPE_LABEL[q.type] || ''}</span>
      ${reveal || !number ? `<span class="q-level lv-${q.difficulty || 1}">${LEVEL_LABEL[q.difficulty || 1]}</span>` : ''}
    </div>`}
    <div class="q-stem">${renderRichText(q.stem)}</div>
    ${renderFigure(q.figure)}
    ${q.table ? renderDataTable(q.table) : ''}
    ${body}`;
}

// Phần chữa bài: lời giải mực xanh trên giấy ô li, lời dặn của thầy bằng bút đỏ bên dưới
export function renderExplain(q, ev, { reason = '', similar = true, timeSec = null, backLink = true } = {}) {
  const mod = getModuleById(q.moduleId);
  const key = lessonKeyOf(q);
  const status = ev.correct ? 'Đúng' : ev.answered ? 'Chưa đúng' : 'Bỏ trống';
  const showKey = !ev.correct && ['mcq', 'multi', 'number', 'text'].includes(q.type);
  return `
    <section class="vo ${ev.correct ? 'is-ok' : 'is-bad'}">
      <header class="vo-head">
        <span class="mark">${ev.correct ? icon('check') : icon('x')}${status}</span>
        ${showKey ? `<span>Đáp án: <b>${renderRichText(formatAnswerSummary(q))}</b></span>` : ''}
        ${timeSec ? `<span class="vo-time">Em làm trong ${timeSec < 60 ? `${timeSec} giây` : `${Math.floor(timeSec / 60)} phút ${timeSec % 60} giây`}</span>` : ''}
      </header>
      <div class="vo-body">${renderRichText(q.explanation)}</div>
      ${q.trap ? `<p class="but-do"><b>Dễ sai:</b> ${renderRichText(q.trap)}</p>` : ''}
      ${!ev.correct && !q.generated ? `<div class="reason" role="group" aria-label="Vì sao em sai"><span>Vì sao em sai câu này?</span>${WRONG_REASONS.map(([id, t]) => `<button type="button" class="reason-btn ${reason === id ? 'active' : ''}" data-reason="${id}" aria-pressed="${reason === id}">${t}</button>`).join('')}</div>` : ''}
      <div class="vo-actions">
        ${similar && key && hasGenerator(key) ? `<button type="button" class="btn btn-outline btn-sm" data-similar>${icon('refresh')} Luyện thêm câu cùng bài học</button>` : ''}
        ${mod && backLink ? `<a class="btn btn-ghost btn-sm" href="${key ? `#/bai-hoc/${key}` : `#/chuyen-de/${mod.section}/${mod.id}`}">Xem lại ${mod.code}${key ? ` bài ${key.split('/')[1]}` : ''}</a>` : ''}
        <button type="button" class="btn btn-ghost btn-sm" data-ask-ai>${icon('sparkle')} Hỏi AI thêm</button>
      </div>
      <div class="similar-host"></div>
      <div class="ai-host"></div>
    </section>`;
}

// Phòng thi thật TSA: danh sách đề + render câu hỏi tương tác đủ 5 dạng + bảng dữ liệu khoa học
import { MOCK_EXAMS, PASSAGES, SCIENCE_CASES } from '../data/questionBank.js';
import { loadState } from '../storage.js';
import { icon } from '../icons.js';
import { escapeHtml, formatDuration, renderRichText } from '../mathFormat.js';

export function renderExamCatalogView() {
  const s = loadState();
  return `
    <div class="crumb"><a href="#/">Trang chủ</a> › <span>Phòng thi thật TSA</span></div>

    <div class="hero-banner" style="padding:22px 26px;grid-template-columns:1.5fr 1fr;margin-bottom:18px;">
      <div>
        <div class="hero-eyebrow">${icon('lock')} Mô phỏng quy chế phòng thi ĐHBK Hà Nội</div>
        <h1 class="hero-title" style="font-size:24px;">3 đề thi thật chuẩn 100 câu · Khóa giờ 3 phần</h1>
        <p class="hero-desc" style="margin-bottom:0;">
          Mỗi phần có đồng hồ riêng biệt: <strong>Toán 60 phút → Đọc hiểu 30 phút → Khoa học 60 phút</strong>.
          Hết giờ hoặc bấm nộp phần nào sẽ khóa và chuyển phần kế tiếp (không quay lại làm bù). Bạn cũng có thể luyện riêng từng phần!
        </p>
      </div>
      <div class="hero-panel">
        <div class="hero-panel-title">Quy tắc chấm chuẩn TSA</div>
        <div style="font-size:12.5px;line-height:1.6;">
          • Trắc nghiệm chọn 1: +1 điểm.<br>
          • Đúng/Sai &amp; Kéo–thả: <strong>đúng hết mọi ý</strong> mới được tính điểm câu.<br>
          • Điền số: chấp nhận phân số tối giản (vd <code>96/11</code>) hoặc thập phân (vd <code>12,875</code>).<br>
          • Nộp xong xem ngay 100% lời giải + nút <strong>Hỏi AI giải thích sâu</strong>.
        </div>
      </div>
    </div>

    <div class="exam-grid">
      ${MOCK_EXAMS.map((ex) => {
        const res = s.examResults[ex.id];
        return `
          <div class="exam-card full">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="chip chip-red">${ex.code} · FULL 100 CÂU</span>
              <span class="chip chip-green">${icon('check')} Đã kiểm chứng</span>
            </div>
            <h3>${escapeHtml(ex.title)}</h3>
            <p style="margin:0;font-size:12.5px;color:var(--text-muted);">${escapeHtml(ex.desc)}</p>
            <div style="font-size:12px;color:var(--text-2);background:var(--surface-alt);padding:8px 10px;border-radius:8px;">
              <strong>Ngữ liệu:</strong> ${escapeHtml(ex.subtitle)}
            </div>
            ${res ? `
              <div class="alert alert-ok" style="margin:0;padding:8px 10px;font-size:12px;">
                Cao nhất: <strong>${res.bestScore}/100</strong> (${formatDuration(res.bestTimeSec)}) · ${res.attempts} lần thi
              </div>
            ` : `<div style="font-size:12px;color:var(--text-muted);">Chưa làm đề này — hãy thử sức ngay!</div>`}
            <a class="btn btn-danger" href="#/thi/${ex.id}">${icon('play')} Thi Full 100 câu (150 phút)</a>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
              <a class="btn btn-outline btn-sm" href="#/thi/${ex.id}?part=math">Toán 60'</a>
              <a class="btn btn-outline btn-sm" href="#/thi/${ex.id}?part=reading">Đọc 30'</a>
              <a class="btn btn-outline btn-sm" href="#/thi/${ex.id}?part=science">KH 60'</a>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

export function renderDataTable(table) {
  if (!table || !table.headers) return '';
  return `
    <div class="data-table-wrap">
      <table class="tsa-table">
        <thead><tr>${table.headers.map((h) => `<th>${renderRichText(h)}</th>`).join('')}</tr></thead>
        <tbody>${table.rows.map((r) => `<tr>${r.map((c) => `<td>${renderRichText(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
  `;
}

export function renderContextPanel(q) {
  if (q.passageId && PASSAGES[q.passageId]) {
    const p = PASSAGES[q.passageId];
    return `
      <aside class="passage-panel">
        <span class="chip chip-green" style="margin-bottom:6px;">Văn bản đọc hiểu</span>
        <h4>${escapeHtml(p.title)}</h4>
        ${p.paragraphs.map((para) => `<p>${renderRichText(para)}</p>`).join('')}
      </aside>
    `;
  }
  if (q.caseId && SCIENCE_CASES[q.caseId]) {
    const c = SCIENCE_CASES[q.caseId];
    return `
      <aside class="passage-panel" style="border-color:#fed7aa;background:#fffbf5;">
        <span class="chip chip-orange-soft" style="margin-bottom:6px;">Hồ sơ thí nghiệm</span>
        <h4>${escapeHtml(c.title)}</h4>
        <p>${renderRichText(c.text)}</p>
        ${renderDataTable(c.table)}
      </aside>
    `;
  }
  return '';
}

export function renderQuestionWidget(q, userAnswer, { locked = false, reveal = false, evalResult = null, selectedChip = '' } = {}) {
  const typeLabel = {
    mcq: 'Chọn 1 đáp án',
    number: 'Điền số / phân số',
    tf: 'Đúng / Sai (đúng cả 2 ý)',
    drag: 'Kéo – thả / ghép ô',
    text: 'Điền cụm từ / số đoạn',
  }[q.type] || q.type;

  let bodyHtml = '';

  if (q.type === 'mcq') {
    bodyHtml = `<div class="opt-list">
      ${q.options.map((opt, idx) => {
        const cls = ['opt-btn'];
        const isSel = userAnswer !== null && userAnswer !== undefined && Number(userAnswer) === idx;
        if (reveal) {
          if (idx === q.answer) cls.push('correct');
          else if (isSel && idx !== q.answer) cls.push('wrong');
        } else if (isSel) {
          cls.push('selected');
        }
        return `
          <button type="button" class="${cls.join(' ')}" data-ans-mcq="${idx}" ${locked ? 'disabled' : ''}>
            <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
            <span>${renderRichText(opt)}</span>
          </button>
        `;
      }).join('')}
    </div>`;
  } else if (q.type === 'number' || q.type === 'text') {
    const ph = q.type === 'number' ? 'Nhập số hoặc phân số (VD: 96/11 hoặc 12,875)' : 'Nhập đúng cụm từ trong bài hoặc số đoạn (1–4)';
    bodyHtml = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <input type="text" class="input-answer" id="q-text-input" value="${escapeHtml(userAnswer ?? '')}" placeholder="${ph}" ${locked ? 'disabled' : ''} autocomplete="off">
      </div>
      ${q.type === 'number' ? '<div style="font-size:12px;color:var(--text-muted);margin-top:6px;">Chấp nhận phân số tối giản (vd <code>8/13</code>) hoặc số thập phân (dấu phẩy hay chấm đều được).</div>' : ''}
    `;
  } else if (q.type === 'tf') {
    const arr = Array.isArray(userAnswer) ? userAnswer : q.statements.map(() => null);
    bodyHtml = `<div class="tf-list">
      ${q.statements.map((st, idx) => {
        const val = arr[idx];
        const rowCls = ['tf-row'];
        if (reveal) {
          rowCls.push(val === st.answer ? 'correct' : 'wrong');
        }
        return `
          <div class="${rowCls.join(' ')}">
            <div class="tf-text"><strong>${String.fromCharCode(97 + idx)})</strong> ${renderRichText(st.text)}
              ${reveal ? `<span class="chip ${st.answer ? 'chip-green' : 'chip-red'}" style="margin-left:6px;">Đáp án: ${st.answer ? 'Đúng' : 'Sai'}</span>` : ''}
            </div>
            <div class="tf-toggle">
              <button type="button" class="tf-btn ${val === true ? 'active' : ''}" data-ans-tf="${idx}:true" ${locked ? 'disabled' : ''}>Đúng</button>
              <button type="button" class="tf-btn ${val === false ? 'active' : ''}" data-ans-tf="${idx}:false" ${locked ? 'disabled' : ''}>Sai</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>`;
  } else if (q.type === 'drag') {
    const arr = Array.isArray(userAnswer) ? userAnswer : q.blanks.map(() => '');
    bodyHtml = `
      <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:6px;">
        Cách làm: <strong>bấm chọn 1 ô ở ngân hàng</strong> (hoặc kéo trực tiếp) rồi <strong>bấm vào vị trí muốn điền</strong>.
      </div>
      <div class="drag-bank">
        ${q.bank.map((item) => `
          <button type="button" class="bank-chip ${selectedChip === item ? 'selected' : ''}" draggable="${!locked}" data-bank-chip="${escapeHtml(item)}" ${locked ? 'disabled' : ''}>
            ${renderRichText(item)}
          </button>
        `).join('')}
      </div>
      <div class="blank-list">
        ${q.blanks.map((bl, idx) => {
          const placed = arr[idx] || '';
          const okSlot = reveal && evalResult?.subCorrect ? evalResult.subCorrect[idx] : null;
          return `
            <div class="blank-row" style="${reveal ? (okSlot ? 'border-color:var(--green);background:var(--green-soft);' : 'border-color:var(--red);background:var(--red-soft);') : ''}">
              <strong>${renderRichText(bl.label)}</strong>
              <button type="button" class="blank-slot" data-blank-slot="${idx}" ${locked ? 'disabled' : ''}>
                ${placed ? renderRichText(placed) : '<em>Bấm để điền...</em>'}
              </button>
              ${placed && !locked ? `<button type="button" class="btn btn-ghost btn-sm" data-blank-clear="${idx}">Xóa</button>` : ''}
              ${reveal ? `<span class="chip chip-green">Đáp án: ${escapeHtml(bl.answer)}</span>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  return `
    <div class="q-head">
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span class="chip chip-navy">${q.id}</span>
        <span class="chip chip-blue">${typeLabel}</span>
        <span class="chip chip-gray">Mức ${q.difficulty || 1}</span>
      </div>
    </div>
    ${q.table ? renderDataTable(q.table) : ''}
    <div class="q-stem">${renderRichText(q.stem)}</div>
    ${bodyHtml}
  `;
}

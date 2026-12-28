// Xử lý escape HTML, render công thức KaTeX an toàn, Markdown AI và chấm đáp án số / phân số / văn bản

export function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderLatex(tex, displayMode = false) {
  if (typeof window !== 'undefined' && window.katex && typeof window.katex.renderToString === 'function') {
    try {
      return window.katex.renderToString(tex, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: false,
      });
    } catch {
      return `<code>${escapeHtml(tex)}</code>`;
    }
  }
  return displayMode ? `<div class="math-fallback">${escapeHtml(tex)}</div>` : `<code class="math-fallback">${escapeHtml(tex)}</code>`;
}

// Render văn bản có chứa $$...$$ (display) và $...$ (inline), **đậm**, xuống dòng; vẫn chống XSS.
// Công thức được cất riêng trước khi xử lí chữ, để <br> và <strong> không chen vào nét vẽ SVG của KaTeX (dấu căn, vectơ).
export function renderRichText(input = '') {
  // Dấu câu đứng sát sau công thức được đưa vào công thức, nếu không trình duyệt có thể đẩy riêng dấu chấm xuống dòng
  const pattern = /(\$\$[\s\S]+?\$\$|\$(?!\s)(?:\\.|[^$\n])+?(?<!\s)\$)([.,;:?!)]*)/g;
  const maths = [];
  const text = String(input).replace(/\u0001/g, '').replace(pattern, (_, token, tail) => {
    const block = token.startsWith('$$');
    maths.push(block ? renderLatex(token.slice(2, -2).trim(), true) : renderLatex(token.slice(1, -1).trim() + (tail && `\\text{${tail}}`), false));
    return `\u0001${maths.length - 1}\u0001${block ? tail : ''}`;
  });
  return escapeHtml(text)
    .replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>')
    .replaceAll('\n', '<br>')
    .replace(/\u0001(\d+)\u0001/g, (_, i) => maths[Number(i)]);
}

// Render Markdown nhẹ cho phản hồi của AI (escape HTML trước -> chỉ xuất thẻ an toàn)
export function renderAiMarkdown(md = '') {
  const lines = String(md).replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };

  const inlineFormat = (raw) => {
    // Tách inline code `...` và math $...$ để không format nhầm bên trong
    const parts = [];
    const re = /(`[^`\n]+`|\$\$[\s\S]+?\$\$|\$(?!\s)(?:\\.|[^$\n])+?(?<!\s)\$)/g;
    let last = 0;
    let m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) {
        let seg = escapeHtml(raw.slice(last, m.index));
        seg = seg.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        seg = seg.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
        parts.push(seg);
      }
      const tok = m[0];
      if (tok.startsWith('`')) {
        parts.push(`<code>${escapeHtml(tok.slice(1, -1))}</code>`);
      } else if (tok.startsWith('$$')) {
        parts.push(renderLatex(tok.slice(2, -2).trim(), true));
      } else {
        parts.push(renderLatex(tok.slice(1, -1).trim(), false));
      }
      last = m.index + tok.length;
    }
    if (last < raw.length) {
      let seg = escapeHtml(raw.slice(last));
      seg = seg.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      seg = seg.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
      parts.push(seg);
    }
    return parts.join('');
  };

  for (const line of lines) {
    const t = line.trim();
    if (!t) {
      closeList();
      continue;
    }
    if (t.startsWith('### ')) {
      closeList();
      html.push(`<h4>${inlineFormat(t.slice(4))}</h4>`);
    } else if (t.startsWith('## ')) {
      closeList();
      html.push(`<h3>${inlineFormat(t.slice(3))}</h3>`);
    } else if (t.startsWith('# ')) {
      closeList();
      html.push(`<h3>${inlineFormat(t.slice(2))}</h3>`);
    } else if (/^[-*•]\s+/.test(t) || /^\d+\.\s+/.test(t)) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      const body = t.replace(/^([-*•]|\d+\.)\s+/, '');
      html.push(`<li>${inlineFormat(body)}</li>`);
    } else {
      closeList();
      html.push(`<p>${inlineFormat(t)}</p>`);
    }
  }
  closeList();
  return html.join('');
}

// Chuyển chuỗi số / phân số / số thập phân tiếng Việt (dấu phẩy) -> number
export function parseNumericValue(raw) {
  if (raw === null || raw === undefined) return NaN;
  const s = String(raw)
    .trim()
    .replace(/\s+/g, '')
    .replace(/−/g, '-')
    .replace(/,/g, '.')
    .replace(/%$/, '');
  if (!s) return NaN;
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) {
    const [num, den] = s.split('/').map(Number);
    if (!den) return NaN;
    return num / den;
  }
  if (/^-?\d+(\.\d+)?$/.test(s)) {
    return Number(s);
  }
  return NaN;
}

export function isNumericCorrect(userRaw, targetAnswer, tol = 1e-4) {
  const userVal = parseNumericValue(userRaw);
  const targetVal = typeof targetAnswer === 'number' ? targetAnswer : parseNumericValue(targetAnswer);
  if (!Number.isFinite(userVal) || !Number.isFinite(targetVal)) return false;
  return Math.abs(userVal - targetVal) <= Math.max(tol, 1e-6);
}

// Chuẩn hóa văn bản tiếng Việt cho câu điền cụm từ ngắn (Đọc hiểu)
export function normalizeTextAnswer(raw = '') {
  return String(raw)
    .trim()
    .toLowerCase()
    .normalize('NFC')
    .replace(/[“”"'.,!?;:()[\]]/g, '')
    .replace(/\s+/g, ' ');
}

export function isTextAnswerCorrect(userRaw, accepted) {
  const u = normalizeTextAnswer(userRaw);
  if (!u) return false;
  const list = Array.isArray(accepted) ? accepted : [accepted];
  return list.some((a) => normalizeTextAnswer(a) === u);
}

// Kiểm tra 1 câu hỏi bất kỳ theo đúng quy chế TSA (câu phức hợp phải đúng hết mọi ý)
export function evaluateQuestion(q, userAnswer) {
  if (userAnswer === null || userAnswer === undefined || userAnswer === '') {
    return { answered: false, correct: false, subCorrect: null };
  }
  if (q.type === 'mcq') {
    return { answered: true, correct: Number(userAnswer) === Number(q.answer), subCorrect: null };
  }
  if (q.type === 'multi') {
    const arr = Array.isArray(userAnswer) ? userAnswer : [];
    const correct = arr.length === q.answer.length && q.answer.every((i) => arr.includes(i));
    return { answered: arr.length > 0, correct, subCorrect: null };
  }
  if (q.type === 'number') {
    return { answered: true, correct: isNumericCorrect(userAnswer, q.answer, q.tol ?? 1e-3), subCorrect: null };
  }
  if (q.type === 'text') {
    return { answered: true, correct: isTextAnswerCorrect(userAnswer, q.answer), subCorrect: null };
  }
  if (q.type === 'tf') {
    const arr = Array.isArray(userAnswer) ? userAnswer : [];
    const subCorrect = q.statements.map((st, idx) => (arr[idx] === true || arr[idx] === false) ? arr[idx] === st.answer : null);
    const answered = subCorrect.some((v) => v !== null);
    const allAnswered = subCorrect.every((v) => v !== null);
    const correct = allAnswered && subCorrect.every((v) => v === true);
    return { answered, correct, subCorrect };
  }
  if (q.type === 'drag') {
    const arr = Array.isArray(userAnswer) ? userAnswer : [];
    const subCorrect = q.blanks.map((b, idx) => {
      const val = arr[idx];
      if (!val) return null;
      return normalizeTextAnswer(val) === normalizeTextAnswer(b.answer);
    });
    const answered = subCorrect.some((v) => v !== null);
    const allAnswered = subCorrect.every((v) => v !== null);
    const correct = allAnswered && subCorrect.every((v) => v === true);
    return { answered, correct, subCorrect };
  }
  return { answered: false, correct: false, subCorrect: null };
}

export function formatAnswerSummary(q) {
  if (q.type === 'mcq') {
    const letter = String.fromCharCode(65 + Number(q.answer));
    return letter;
  }
  if (q.type === 'multi') {
    return q.answer.map((i) => String.fromCharCode(65 + i)).join(', ');
  }
  if (q.type === 'number') {
    return q.displayAnswer !== undefined ? String(q.displayAnswer) : String(q.answer);
  }
  if (q.type === 'text') {
    return Array.isArray(q.answer) ? q.answer[0] : String(q.answer);
  }
  if (q.type === 'tf') {
    return q.statements.map((s, i) => `${String.fromCharCode(97 + i)}) ${s.answer ? 'Đúng' : 'Sai'}`).join(' · ');
  }
  if (q.type === 'drag') {
    return q.blanks.map((b, i) => `(${i + 1}) ${b.answer}`).join(' · ');
  }
  return '';
}

export function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

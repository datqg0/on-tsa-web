// Trang bài học: hiểu ý, cách nghĩ, công thức, ví dụ hé từng bước, chỗ dễ sai, tự giải thích, luyện thành thạo
import { getModuleById, getSectionInfo } from '../data/curriculum.js';
import { LESSON_CONTENT } from '../data/lessons.js';
import { LESSON_PLUS } from '../data/lessonsPlus.js';
import { BOOK } from '../data/book/index.js';
import { hasGenerator } from '../data/generators.js';
import { renderFigure } from '../figures.js';
import { icon } from '../icons.js';
import { escapeHtml, renderRichText } from '../mathFormat.js';
import { loadState } from '../storage.js';

// Tách lời giải thành từng bước ở cuối câu, không cắt trong công thức
export function splitSteps(text) {
  const out = [];
  let buf = '';
  let math = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    buf += c;
    if (c === '$') math = !math;
    if (!math && (c === '.' || c === ';') && /\s/.test(text[i + 1] || '') && !/\d$/.test(buf.slice(0, -1).slice(-1) + 'x')) { if (buf.trim().length > 18) { out.push(buf.trim()); buf = ''; } }
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}

// Văn xuôi trong giáo trình: dòng "- " thành danh sách, công thức $$ đứng riêng, còn lại là đoạn văn
export function renderProse(text) {
  const out = [];
  let list = [];
  const flush = () => { if (list.length) { out.push(`<ul>${list.map((t) => `<li>${renderRichText(t)}</li>`).join('')}</ul>`); list = []; } };
  const parts = text.split(/(\$\$[\s\S]+?\$\$)/);
  for (const part of parts) {
    if (part.startsWith('$$')) { flush(); out.push(`<div class="formula-line">${renderRichText(part)}</div>`); continue; }
    for (const line of part.split('\n').map((l) => l.trim()).filter(Boolean)) {
      if (line.startsWith('- ')) list.push(line.slice(2)); else { flush(); out.push(`<p>${renderRichText(line)}</p>`); }
    }
  }
  flush();
  return out.join('');
}

export const stepList = (steps, first) => `<ol class="steps">${steps.map((t, i) => `<li hidden data-step="${i}">${renderRichText(t)}</li>`).join('')}</ol>
      <button type="button" class="btn btn-outline btn-sm" data-next-step>${steps.length > 1 ? first : 'Mở lời giải'}</button>`;

export function renderLessonView(modId, num) {
  const mod = getModuleById(modId);
  const n = Number(num);
  const meta = mod?.lessons.find((l) => l.n === n);
  const key = `${modId}/${n}`;
  const body = LESSON_CONTENT[key];
  if (!mod || !meta || !body) return '<div class="done-panel"><h2>Không có bài học này</h2><p><a href="#/bai-hoc">Về danh sách bài học</a></p></div>';
  const plus = LESSON_PLUS[key];
  const book = BOOK[key];
  const sec = getSectionInfo(mod.section);
  const s = loadState();
  const done = !!s.readLessons[key];
  const next = mod.lessons.find((l) => l.n === n + 1);
  const gen = hasGenerator(key);
  const reading = mod.section === 'doc-hieu';
  const toc = [
    ['hieu-y', 'Hiểu ý trước'],
    ['ly-thuyet', 'Lý thuyết', book.theory.map(([h], i) => [`lt-${i}`, h])],
    ['cong-thuc', reading ? 'Quy tắc cần nhớ' : 'Công thức cần nhớ'],
    ['vi-du', 'Ví dụ mở đầu'],
    ['dang-bai', 'Các dạng bài', book.types.map(([h], i) => [`db-${i}`, h])],
    ['noi-lai', 'Nói thành lời'],
    ['vo-bai-tap', 'Vở bài tập'],
    ['luyen-nhanh', gen ? 'Luyện nhanh' : 'Luyện với văn bản dài'],
  ];
  const tocHtml = `<ol>${toc.map(([id, label, kids]) => `<li><button type="button" data-goto="${id}">${escapeHtml(label)}${id === 'vo-bai-tap' ? ` <span data-book-count></span>` : ''}</button>${kids ? `<ol>${kids.map(([kid, t]) => `<li><button type="button" data-goto="${kid}">${escapeHtml(t)}</button></li>`).join('')}</ol>` : ''}</li>`).join('')}</ol>`;
  return `<div class="lesson-page sec-${sec.id}"><div class="lesson">
    <nav class="crumb"><a href="#/bai-hoc">Bài học</a><a href="#/chuyen-de/${sec.id}/${mod.id}">${mod.code}. ${escapeHtml(mod.title)}</a></nav>
    <header class="page-head"><h1>${escapeHtml(meta.title)}</h1><p>${renderRichText(body.summary)}</p>
      <p class="muted small">${book.theory.length} mục lý thuyết, ${book.types.length} dạng bài có lời giải mẫu, ${book.ex.length} bài tập. Nên chia hai buổi: buổi đầu học đến hết các dạng bài, hôm sau làm vở bài tập.</p></header>
    <details class="toc-fold"><summary>Mục lục bài học</summary>${tocHtml}</details>

    <section id="hieu-y"><h2>Hiểu ý trước</h2><p class="why">${renderRichText(plus.why)}</p></section>

    <section id="ly-thuyet" class="theory"><h2>Lý thuyết</h2>
      ${book.theory.map(([h, text, fig], i) => `<article id="lt-${i}"><h3>${escapeHtml(h)}</h3><div class="prose">${renderProse(text)}</div>${renderFigure(fig)}</article>`).join('')}</section>

    <section id="cong-thuc"><h2>${reading ? 'Quy tắc cần nhớ' : 'Công thức cần nhớ'}</h2><ul class="formulas">${body.formulas.map((f) => `<li>${renderRichText(f)}</li>`).join('')}</ul>
      <h3 class="how-head">Thứ tự nghĩ khi làm bài</h3><ol class="how">${plus.how.map((h) => `<li>${renderRichText(h)}</li>`).join('')}</ol></section>

    <section id="vi-du" class="vo vo-example" data-steps><h2>Ví dụ mở đầu</h2>
      <p class="problem">${renderRichText(body.example.problem)}</p>
      <p class="muted" data-try>Lấy giấy nháp, thử trong 2 phút rồi mới mở lời giải.</p>
      ${stepList(splitSteps(body.example.steps), 'Mở bước đầu tiên')}
      <p class="but-do" data-after hidden><b>Dễ sai:</b> ${renderRichText(body.trap)}</p>
    </section>

    <section id="dang-bai" class="types"><h2>Các dạng bài</h2>
      ${book.types.map(([h, how, problem, steps], i) => `<article id="db-${i}"><h3>Dạng ${i + 1}. ${escapeHtml(h)}</h3><p class="type-how"><b>Cách làm:</b> ${renderRichText(how)}</p>
        <div class="vo vo-example" data-steps><p class="problem">${renderRichText(problem)}</p>${stepList(steps, 'Mở bước đầu tiên')}</div></article>`).join('')}</section>

    <section id="noi-lai" class="ask"><h2>Nói thành lời</h2><p>${renderRichText(plus.ask)}</p>
      <details><summary>Em trả lời xong rồi, xem đáp án</summary><p>${renderRichText(plus.ans)}</p></details></section>

    <section id="vo-bai-tap"><h2>Vở bài tập</h2><p class="muted">Bài làm được lưu lại, em có thể nghỉ giữa chừng. Câu sai tự vào sổ lỗi để ôn vào hôm sau.</p><div id="workbook-host"></div></section>

    <section id="luyen-nhanh" class="mastery"><h2>${gen ? 'Luyện nhanh đến khi đúng 3 câu liên tiếp' : 'Luyện với văn bản dài'}</h2>
      ${gen ? '<div id="mastery-host" class="q-card"></div>' : `<p>Đề thật dùng văn bản dài hơn, khoảng 10 câu mỗi bài. Chọn một văn bản và trả lời hết các câu của nó.</p><a class="btn btn-primary" href="#/luyen-tap?module=${mod.id}&group=1&start=1">Mở một văn bản</a>`}
    </section>

    <details class="ai-ask"><summary>Chưa hiểu chỗ nào? Hỏi AI</summary>
      <div class="ai-row"><input type="text" id="lesson-ai-input" class="input-answer" placeholder="Ví dụ: vì sao phải nhân hai trường hợp?"><button type="button" class="btn btn-outline" id="btn-lesson-ai">Hỏi</button></div>
      <div id="lesson-ai-reply"></div></details>

    <footer class="lesson-foot">
      <button type="button" class="btn btn-outline ${done ? 'is-done' : ''}" data-toggle-lesson>${icon('check')} <span>${done ? 'Đã học xong' : 'Đánh dấu đã học'}</span></button>
      <span class="spacer"></span>
      ${next ? `<a class="btn btn-primary" href="#/bai-hoc/${mod.id}/${next.n}">Bài ${next.n}: ${escapeHtml(next.title)}</a>` : `<a class="btn btn-primary" href="#/luyen-tap?module=${mod.id}&n=10&start=1">Luyện tổng hợp ${mod.code}</a>`}
    </footer></div>
    <aside class="toc" aria-label="Mục lục bài học"><p class="toc-title">Trong bài này</p>${tocHtml}</aside></div>`;
}

// Trang bài lấy gốc: bốn bước nhỏ, mỗi bước mở khi làm xong bước trước, cuối bài có phần ôn lại
import { getModuleById } from '../data/curriculum.js';
import { GOC } from '../data/goc/index.js';
import { renderFigure } from '../figures.js';
import { icon } from '../icons.js';
import { escapeHtml, renderRichText } from '../mathFormat.js';
import { loadState } from '../storage.js';
import { renderProse, stepList } from './lessonView.js';

export function renderGocView(modId, num) {
  const mod = getModuleById(modId);
  const n = Number(num);
  const meta = mod.lessons.find((l) => l.n === n);
  const key = `${modId}/${n}`;
  const L = GOC[key];
  if (!L) return '<div class="done-panel"><h2>Không có bài học này</h2><p><a href="#/bai-hoc">Về danh sách bài học</a></p></div>';
  const done = !!loadState().readLessons[key];
  const next = mod.lessons.find((l) => l.n === n + 1);
  const nextMod = { g01: 'g02/1', g02: 'g03/1', g03: 't01/1' }[modId];
  const toc = [...L.steps.map((s, i) => [`buoc-${i}`, `Bước ${i + 1}. ${s.title}`]), ['ghi-nho', 'Ghi nhớ'], [`buoc-${L.steps.length}`, 'Ôn lại cả bài']];
  const tocHtml = `<ol>${toc.map(([id, t]) => `<li><button type="button" data-goto="${id}">${escapeHtml(t)} <span data-tick="${id}"></span></button></li>`).join('')}</ol>`;
  const locked = '<div class="step-lock" data-lock><p class="muted">Bước này mở khi em làm xong bước trước.</p><button type="button" class="link-btn" data-unlock>Em biết phần trước rồi, mở luôn</button></div>';
  return `<div class="lesson-page sec-toan"><div class="lesson goc">
    <nav class="crumb"><a href="#/bai-hoc">Bài học</a><a href="#/chuyen-de/toan/${mod.id}">${mod.code}. ${escapeHtml(mod.title)}</a></nav>
    <header class="page-head"><h1>${escapeHtml(meta.title)}</h1><p>${renderRichText(L.summary)}</p>
      <p class="muted small">${L.steps.length} bước, ${L.all.length} câu. Không cần học hết trong một lần, web nhớ em đang ở đâu.</p>
      <p class="small">Đã biết rồi? <button type="button" class="link-btn" data-fast>Làm thẳng ${L.review.length} câu ôn lại</button>, đúng ngay từ ${L.review.length - 1} câu thì bỏ qua được bài này.</p></header>
    <details class="toc-fold"><summary>Các bước của bài</summary>${tocHtml}</details>
    ${L.steps.map((s, i) => `<section id="buoc-${i}" class="goc-step" data-goc-step="${i}"><h2><span class="step-no">Bước ${i + 1}</span> ${escapeHtml(s.title)}</h2>${locked}
      <div data-body hidden><div class="prose">${renderProse(s.text)}</div>${renderFigure(s.figure)}
        <div class="vo vo-example" data-steps><h3>Ví dụ</h3><p class="problem">${renderRichText(s.problem)}</p>${stepList(s.solution, 'Mở bước đầu tiên')}</div>
        <h3 class="turn">Đến lượt em</h3><div class="q-card" data-drill></div></div></section>`).join('')}
    <section id="ghi-nho" class="remember"><h2>Ghi nhớ</h2><ul class="formulas">${L.remember.map((t) => `<li>${renderRichText(t)}</li>`).join('')}</ul></section>
    <section id="buoc-${L.steps.length}" class="goc-step" data-goc-step="${L.steps.length}"><h2>Ôn lại cả bài</h2>${locked}
      <div data-body hidden><p class="muted">Các câu trộn cả bốn bước. Tốt nhất là làm vào hôm sau, để xem em còn nhớ không.</p><div class="q-card" data-drill></div></div></section>
    <details class="ai-ask"><summary>Chưa hiểu chỗ nào? Hỏi AI</summary>
      <div class="ai-row"><input type="text" id="lesson-ai-input" class="input-answer" placeholder="Ví dụ: vì sao trừ số âm lại thành cộng?"><button type="button" class="btn btn-outline" id="btn-lesson-ai">Hỏi</button></div>
      <div id="lesson-ai-reply"></div></details>
    <footer class="lesson-foot">
      <button type="button" class="btn btn-outline ${done ? 'is-done' : ''}" data-toggle-lesson>${icon('check')} <span>${done ? 'Đã học xong' : 'Đánh dấu đã học'}</span></button><span class="spacer"></span>
      <a class="btn btn-primary" href="#/bai-hoc/${next ? `${mod.id}/${next.n}` : nextMod}">${next ? `Bài ${next.n}: ${escapeHtml(next.title)}` : `Sang ${nextMod.split('/')[0].toUpperCase()}`}</a>
    </footer></div>
    <aside class="toc" aria-label="Các bước của bài"><p class="toc-title">Trong bài này</p>${tocHtml}</aside></div>`;
}

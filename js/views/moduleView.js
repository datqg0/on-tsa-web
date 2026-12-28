// Danh mục bài học và trang từng chuyên đề
import { MODULES, SECTIONS, getModuleById, getSectionInfo, getTotalLessonsCount } from '../data/curriculum.js';
import { ALL_QUESTIONS } from '../data/bank.js';
import { GOC, isGoc } from '../data/goc/index.js';
import { BOOK } from '../data/book/index.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../mathFormat.js';
import { bookProgress, loadState, skillOf } from '../storage.js';

const exercisesOf = (key) => BOOK[key]?.ex || GOC[key].all;

const NOTE = {
  toan: '40 câu, 60 phút. Phần chiếm nhiều điểm nhất cùng với Khoa học.',
  'doc-hieu': '20 câu, 30 phút. Hai văn bản dài, mỗi văn bản khoảng 10 câu.',
  'khoa-hoc': '40 câu, 60 phút. Không cần nhớ nhiều công thức, cần đọc đúng số liệu.',
};

const rows = (s, mods) => mods.map((m) => {
  const done = m.lessons.filter((l) => s.readLessons[`${m.id}/${l.n}`]).length;
  const k = skillOf(s, m.id);
  return `<a class="mod-row" href="#/chuyen-de/${m.section}/${m.id}"><span class="mod-code">${m.code}</span>
    <span class="mod-main"><b>${escapeHtml(m.title)}</b><span>${escapeHtml(m.desc)}</span></span>
    <span class="mod-side"><span class="pips" aria-label="Đã học ${done} trên ${m.lessons.length} bài">${m.lessons.map((l) => `<i class="${s.readLessons[`${m.id}/${l.n}`] ? 'on' : ''}"></i>`).join('')}</span><span class="skill-tag t-${k.tone}">${k.pct === null ? `${done}/${m.lessons.length} bài` : `${k.pct}% đúng`}</span></span></a>`;
}).join('');

export function renderLessonsIndex(only = null) {
  const s = loadState();
  const secs = SECTIONS.filter((x) => !only || x.id === only);
  return `<header class="page-head"><h1>${only ? escapeHtml(secs[0].label) : 'Bài học'}</h1><p>${getTotalLessonsCount()} bài trong ${MODULES.length} chuyên đề. Phần Lấy gốc đi từng bước nhỏ; các bài sau có lý thuyết, dạng bài mẫu và vở bài tập ba mức.</p>
      <nav class="filter-row" aria-label="Lọc theo phần thi"><a class="filter-btn ${only ? '' : 'active'}" href="#/bai-hoc">Cả ba phần</a>${SECTIONS.map((x) => `<a class="filter-btn ${only === x.id ? 'active' : ''}" href="#/chuyen-de/${x.id}">${escapeHtml(x.short)}</a>`).join('')}</nav></header>
    ${!only || only === 'toan' ? `<section class="block sec-toan goc-block"><h2>Lấy gốc</h2><p class="lead">Học phần này trước, thật chậm. Mỗi bước dạy một ý, xem một ví dụ rồi làm năm câu. Câu sai được hỏi lại cho đến khi đúng.</p>
      <div class="mod-list">${rows(s, MODULES.filter((m) => isGoc(m.id)))}</div>
      <p class="goc-skip">${s.skipGoc ? 'Phần này đang được bỏ khỏi lịch học.' : 'Đã vững gốc rồi?'} <button type="button" class="link-btn" data-skip-goc="${s.skipGoc ? '' : '1'}">${s.skipGoc ? 'Đưa lại vào lịch' : 'Bỏ phần này khỏi lịch học'}</button></p></section>` : ''}
    ${secs.map((sec) => `<section class="block sec-${sec.id}"><h2>${escapeHtml(sec.label)}</h2><p class="lead">${NOTE[sec.id]}</p>
      <div class="mod-list">${rows(s, MODULES.filter((m) => m.section === sec.id && !isGoc(m.id)))}</div></section>`).join('')}`;
}

export function renderModuleView(modId) {
  const mod = getModuleById(modId);
  if (!mod) return '<div class="done-panel"><h2>Không có chuyên đề này</h2><p><a href="#/bai-hoc">Về danh sách bài học</a></p></div>';
  const sec = getSectionInfo(mod.section);
  const s = loadState();
  const qs = ALL_QUESTIONS.filter((q) => q.moduleId === mod.id);
  const k = skillOf(s, mod.id);
  const nextL = mod.lessons.find((l) => !s.readLessons[`${mod.id}/${l.n}`]) || mod.lessons[0];
  return `<div class="sec-${sec.id}">
    <nav class="crumb"><a href="#/bai-hoc">Bài học</a><a href="#/chuyen-de/${sec.id}">${escapeHtml(sec.label)}</a></nav>
    <header class="page-head"><h1>${mod.code}. ${escapeHtml(mod.title)}</h1><p>${escapeHtml(mod.desc)}</p>
      <div class="btn-row"><a class="btn btn-primary" href="#/bai-hoc/${mod.id}/${nextL.n}">Học bài ${nextL.n}</a><a class="btn btn-outline" href="#/luyen-tap?module=${mod.id}&n=10&start=1">Luyện 10 câu</a></div></header>
    <div class="mod-page">
      <ol class="lesson-list">${mod.lessons.map((l) => {
        const key = `${mod.id}/${l.n}`;
        const st = (s.mastery[key] || 0) >= 3 ? 'Thành thạo' : s.readLessons[key] ? 'Đã học' : '';
        const p = bookProgress(s, exercisesOf(key).map((q) => q.id));
        return `<li><a class="lesson-row ${s.readLessons[key] ? 'done' : ''}" href="#/bai-hoc/${key}"><span class="tick">${s.readLessons[key] ? icon('check') : l.n}</span><b>${escapeHtml(l.title)}</b><span class="muted">${[st, p.done ? `${p.done}/${p.total} bài tập` : `${p.total} bài tập`].filter(Boolean).join(', ')}</span></a></li>`;
      }).join('')}</ol>
      <aside class="panel"><h2>Kho luyện tập</h2>
        ${[1, 2, 3].map((d) => { const n = qs.filter((q) => q.difficulty === d).length; return `<a class="level-link ${n ? '' : 'off'}" href="${n ? `#/luyen-tap?module=${mod.id}&difficulty=${d}&n=10&start=1` : '#/luyen-tap'}"><span>Mức ${d}</span><b>${n} câu</b></a>`; }).join('')}
        <p class="muted small">${k.pct === null ? 'Làm vài câu để web đo được mức của em.' : `Gần đây em đúng ${k.pct}% trong ${k.n} câu.`}</p>
        <p class="small"><b>Mục tiêu:</b> ${escapeHtml(mod.target)}</p></aside>
    </div></div>`;
}

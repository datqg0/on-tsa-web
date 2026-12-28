// Phòng thi: danh sách đề, trang dặn dò trước giờ làm bài, và trang chữa bài sau khi nộp
import { MOCK_EXAMS } from '../data/bank.js';
import { getModuleById } from '../data/curriculum.js';
import { icon } from '../icons.js';
import { escapeHtml, formatDuration } from '../mathFormat.js';
import { loadDraft, loadState } from '../storage.js';
import { renderContextPanel, renderExplain, renderQuestionWidget } from './questionView.js';

const best = (s, id) => (s.examResults[id] ? `<span class="best">Cao nhất ${s.examResults[id].rawCorrect}/${s.examResults[id].total} câu</span>` : '<span class="muted">Chưa làm</span>');

function examRow(ex, s) {
  return `<article class="exam-row">
    <div class="exam-info"><h3>${escapeHtml(ex.title)}</h3><p>${escapeHtml(ex.desc)}</p>
      <p class="muted">Văn bản đọc: ${escapeHtml(ex.subtitle)}</p></div>
    <div class="exam-go">${best(s, ex.id)}
      <a class="btn btn-primary" href="#/thi/${ex.id}">Thi cả đề, 150 phút</a>
      <div class="part-links">Chỉ một phần: <a href="#/thi/${ex.id}?part=math">Toán</a><a href="#/thi/${ex.id}?part=reading">Đọc hiểu</a><a href="#/thi/${ex.id}?part=science">Khoa học</a></div>
    </div></article>`;
}

export function renderExamCatalogView() {
  const s = loadState();
  const draft = loadDraft();
  const [near, base] = [MOCK_EXAMS.filter((e) => e.tier === 'sat-thi'), MOCK_EXAMS.filter((e) => e.tier !== 'sat-thi')];
  return `
    <header class="page-head"><h1>Phòng thi</h1>
      <p>Mỗi phần có đồng hồ riêng, hết giờ là khoá, đúng như thi thật. Câu nhiều ý phải đúng hết mới được tính.</p></header>
    ${draft ? `<div class="notice"><div><b>Em đang làm dở: ${escapeHtml(draft.title)}</b><span>Phần ${draft.pi + 1}, còn ${formatDuration(draft.remain)}.</span></div><a class="btn btn-primary" href="#/thi/${draft.examId}${draft.onlyPart ? `?part=${draft.onlyPart}` : ''}">Làm tiếp</a></div>` : ''}

    <section class="block"><h2>Đề sát thi</h2><p class="lead">Văn bản dài 700 đến 800 từ, đồ thị thí nghiệm, đủ sáu dạng câu. Để dành cho lúc em có trọn 150 phút.</p>
      ${near.map((e) => examRow(e, s)).join('')}
      <article class="exam-row is-mix"><div class="exam-info"><h3>Đề trộn</h3><p>Web chọn 100 câu từ toàn bộ kho theo ma trận chuyên đề và mức độ. Mỗi lần mở là một đề khác.</p></div>
        <div class="exam-go">${best(s, 'tron')}<a class="btn btn-primary" href="#/thi/tron">Tạo đề và thi</a></div></article>
    </section>

    <section class="block"><h2>Kiểm tra nhanh</h2><p class="lead">Khi chỉ có 15 đến 35 phút. Nhịp độ giống phòng thi.</p>
      <div class="quick-list">
        ${[['nhanh-toan', 'Toán', '15 câu, 22 phút', 'toan'], ['nhanh-doc-hieu', 'Đọc hiểu', '1 văn bản, 15 phút', 'doc-hieu'], ['nhanh-khoa-hoc', 'Khoa học', '15 câu, 22 phút', 'khoa-hoc'], ['dau-vao', 'Bài đo đầu vào', '24 câu, 35 phút', '']].map(([id, t, d, sec]) => `<a class="quick sec-${sec}" href="#/thi/${id}"><b>${t}</b><span>${d}</span></a>`).join('')}
      </div></section>

    <section class="block"><h2>Đề nền tảng</h2><p class="lead">Ngữ liệu ngắn hơn đề thật. Ba đề cùng khuôn, khác số liệu, nên hợp để kiểm tra em đã sửa được lỗi cũ chưa.</p>
      ${base.map((e) => examRow(e, s)).join('')}</section>`;
}

export function renderExamIntro(exam, draft, otherDraft) {
  const total = exam.parts.reduce((a, p) => a + p.questions.length, 0);
  const mins = exam.parts.reduce((a, p) => a + p.minutes, 0);
  return `<div class="intro">
    <h1>${escapeHtml(exam.title)}</h1>
    <p class="lead">${total} câu trong ${mins} phút.</p>
    <table class="clean-table"><thead><tr><th>Phần</th><th>Số câu</th><th>Thời gian</th><th>Nhịp nên giữ</th></tr></thead>
      <tbody>${exam.parts.map((p) => `<tr><td>${escapeHtml(p.label)}</td><td>${p.questions.length}</td><td>${p.minutes} phút</td><td>${Math.round((p.minutes * 60) / Math.max(1, p.questions.length))} giây mỗi câu</td></tr>`).join('')}</tbody></table>
    <ul class="rules">
      <li>Nộp phần nào là khoá phần đó.</li>
      <li>Câu đúng sai, chọn nhiều, kéo thả phải đúng tất cả các ý.</li>
      <li>Quá 2 phút chưa ra hướng thì đánh dấu và đi tiếp. Bấm phím F để đánh dấu, phím mũi tên để chuyển câu.</li>
      <li>Chuẩn bị giấy nháp. Bài được lưu tự động, lỡ tắt trang vẫn làm tiếp được.</li>
    </ul>
    ${otherDraft ? `<p class="alert alert-warn">Em còn bài dở "${escapeHtml(otherDraft.title)}". Bắt đầu đề này sẽ xoá bài dở đó.</p>` : ''}
    <div class="btn-row">
      ${draft ? `<button type="button" class="btn btn-primary btn-lg" data-resume>Làm tiếp, còn ${formatDuration(draft.remain)}</button><button type="button" class="btn btn-outline btn-lg" data-start>Làm lại từ đầu</button>` : '<button type="button" class="btn btn-primary btn-lg" data-start>Bắt đầu tính giờ</button>'}
      <a class="btn btn-ghost btn-lg" href="#/phong-thi">Để sau</a>
    </div></div>`;
}

const FILTERS = {
  'sai-1': ['Sai câu mức 1', (x) => !x.ev.correct && x.q.difficulty === 1],
  'sai-2': ['Sai câu mức 2', (x) => !x.ev.correct && x.q.difficulty === 2],
  'sai-3': ['Sai câu mức 3', (x) => !x.ev.correct && x.q.difficulty === 3],
  sai: ['Tất cả câu sai', (x) => !x.ev.correct],
  lau: ['Quá 3 phút', (x) => x.time > 180],
  het: ['Cả đề', () => true],
};

function advice(items) {
  const wrong = (d) => items.filter(FILTERS[`sai-${d}`][1]).length;
  const blank = items.filter((x) => !x.ev.answered).length;
  const slowWrong = items.filter((x) => x.time > 180 && !x.ev.correct);
  const out = [];
  if (wrong(1)) out.push(`Sửa ${wrong(1)} câu mức 1 trước. Đây là điểm em có thể lấy lại nhanh nhất.`);
  if (slowWrong.length) out.push(`${slowWrong.length} câu em làm quá 3 phút mà vẫn sai, tốn ${Math.round(slowWrong.reduce((a, x) => a + x.time, 0) / 60)} phút. Lần sau đánh dấu và bỏ qua sớm hơn.`);
  if (blank >= 3) out.push(`${blank} câu bỏ trống. Dành 3 phút cuối mỗi phần để điền nốt, đừng để trống.`);
  if (wrong(2)) out.push(`Tiếp theo là ${wrong(2)} câu mức 2. Tự làm lại trước khi đọc lời giải.`);
  if (wrong(3) && !wrong(1)) out.push(`Em đã chắc phần cơ bản. Giờ chọn vài câu mức 3 cùng một chuyên đề để đào sâu.`);
  return out.slice(0, 3);
}

export function renderExamResult(exam, items, sections, timeSec, filter, wrongBook) {
  const ok = items.filter((x) => x.ev.correct).length;
  const mods = new Map();
  items.forEach((x) => { const m = mods.get(x.q.moduleId) || { ok: 0, n: 0 }; m.n += 1; if (x.ev.correct) m.ok += 1; mods.set(x.q.moduleId, m); });
  const lv = [1, 2, 3].map((d) => { const own = items.filter((x) => (x.q.difficulty || 1) === d); return { d, n: own.length, ok: own.filter((x) => x.ev.correct).length }; }).filter((x) => x.n);
  const shown = items.filter(FILTERS[filter][1]);
  let ctx = null;
  const tips = advice(items);
  return `
    <header class="result-head">
      <div><h1>Đúng ${ok} trên ${items.length} câu</h1>
        <p>${escapeHtml(exam.title)}, làm trong ${timeSec < 60 ? 'chưa đến 1 phút' : `${Math.round(timeSec / 60)} phút`}.</p></div>
      <div class="result-parts">${Object.values(sections).map((p) => `<div><b>${p.correct}/${p.total}</b><span>${escapeHtml(p.label)}</span></div>`).join('')}</div>
    </header>
    ${exam.isFull ? '<p class="irt-note">Đây là số câu đúng, chưa phải điểm TSA. Điểm thật được tính theo độ khó của từng câu (mô hình IRT). Để hình dung: năm 2026 điểm trung bình khoảng 55, chỉ 175 em trên 80 trong gần 60.000 lượt thi.</p>' : ''}

    <div class="result-grid">
      <section class="vo tips"><h2>Thầy dặn</h2>${tips.length ? `<ol>${tips.map((t) => `<li class="but-do">${t}</li>`).join('')}</ol>` : '<p class="but-do">Không sai câu nào. Chuyển sang đề khó hơn nhé.</p>'}</section>
      <section class="panel"><h2>Theo mức độ</h2>${lv.map((x) => `<div class="meter-row"><span>Mức ${x.d}</span><div class="meter"><i style="width:${(x.ok / x.n) * 100}%"></i></div><b>${x.ok}/${x.n}</b></div>`).join('')}
        <h2 class="mt">Theo chuyên đề</h2>${[...mods.entries()].sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([id, x]) => { const m = getModuleById(id); return `<a class="meter-row" href="#/chuyen-de/${m.section}/${id}"><span title="${escapeHtml(m.title)}">${m.code}</span><div class="meter sec-${m.section}"><i style="width:${(x.ok / x.n) * 100}%"></i></div><b>${x.ok}/${x.n}</b></a>`; }).join('')}</section>
    </div>

    <section class="block"><h2>Chữa bài</h2>
      <div class="filter-row">${Object.entries(FILTERS).map(([id, [t, fn]]) => { const n = items.filter(fn).length; return `<button type="button" class="filter-btn ${id === filter ? 'active' : ''}" data-filter="${id}" ${n ? '' : 'disabled'} aria-pressed="${id === filter}">${t} (${n})</button>`; }).join('')}</div>
      <div class="review-list">${shown.length ? shown.map((x) => {
        const key = x.q.passageId || x.q.caseId || null;
        const show = key && key !== ctx;
        ctx = key;
        return `${show ? `<details class="ctx-fold"><summary>Mở ${x.q.passageId ? 'văn bản' : 'ngữ liệu'} của các câu dưới đây</summary>${renderContextPanel(x.q)}</details>` : ''}
        <article class="q-card" data-rev="${x.q.id}">${renderQuestionWidget(x.q, x.ans, { locked: true, reveal: true, evalResult: x.ev, number: x.part.questions.indexOf(x.q) + 1 })}${renderExplain(x.q, x.ev, { reason: wrongBook[x.q.id]?.reason, timeSec: x.time })}</article>`;
      }).join('') : '<p class="muted">Không có câu nào trong nhóm này.</p>'}</div>
      <div class="btn-row"><a class="btn btn-primary" href="#/">Về trang hôm nay</a><a class="btn btn-outline" href="#/phong-thi">Chọn đề khác</a></div>
    </section>`;
}

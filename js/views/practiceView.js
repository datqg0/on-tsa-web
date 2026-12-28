// Trang luyện tập tự chọn và sổ lỗi ôn cách quãng
import { MODULES, SECTIONS, getModuleById } from '../data/curriculum.js';
import { ALL_QUESTIONS, getQuestionById } from '../data/bank.js';
import { escapeHtml, renderRichText } from '../mathFormat.js';
import { getDueIds, loadState } from '../storage.js';
import { TYPE_LABEL, WRONG_REASONS } from './questionView.js';

export function filterPool(params) {
  const f = (k) => params.get(k) || 'all';
  // Câu lấy gốc chỉ hiện khi chọn đúng chuyên đề gốc, để không làm loãng phần luyện chung
  return ALL_QUESTIONS.filter((q) => (f('module') !== 'all' || !q.id.startsWith('G-')) && (f('section') === 'all' || q.section === f('section')) && (f('module') === 'all' || q.moduleId === f('module')) && (f('type') === 'all' || q.type === f('type')) && (f('difficulty') === 'all' || String(q.difficulty) === f('difficulty')));
}

export function renderPracticeHubView(params) {
  const v = (k) => params.get(k) || 'all';
  const pool = filterPool(params);
  const opt = (val, cur, text) => `<option value="${val}" ${String(val) === cur ? 'selected' : ''}>${escapeHtml(text)}</option>`;
  const mods = MODULES.filter((m) => v('section') === 'all' || m.section === v('section'));
  return `<div id="practice-setup">
    <header class="page-head"><h1>Luyện tập</h1><p>Chấm ngay từng câu, có gợi ý trước và lời giải sau. Không tính giờ.</p></header>
    <form class="filters" id="practice-form">
      <label>Phần thi<select id="pf-section">${opt('all', v('section'), 'Cả ba phần')}${SECTIONS.map((s) => opt(s.id, v('section'), s.label)).join('')}</select></label>
      <label>Chuyên đề<select id="pf-module">${opt('all', v('module'), 'Tất cả')}${mods.map((m) => opt(m.id, v('module'), `${m.code}. ${m.title}`)).join('')}</select></label>
      <label>Mức độ<select id="pf-difficulty">${opt('all', v('difficulty'), 'Mọi mức')}${opt(1, v('difficulty'), 'Mức 1, nhận biết')}${opt(2, v('difficulty'), 'Mức 2, suy luận')}${opt(3, v('difficulty'), 'Mức 3, vận dụng cao')}</select></label>
      <label>Dạng câu<select id="pf-type">${opt('all', v('type'), 'Mọi dạng')}${Object.entries(TYPE_LABEL).map(([k, t]) => opt(k, v('type'), t)).join('')}</select></label>
    </form>
    <div class="btn-row"><span class="found">${pool.length} câu phù hợp</span>
      ${[10, 20].map((n, i) => `<button type="button" class="btn ${i ? 'btn-outline' : 'btn-primary'}" data-start-n="${n}" ${pool.length ? '' : 'disabled'}>Luyện ${Math.min(n, pool.length) || n} câu</button>`).join('')}
      ${pool.length > 20 ? '<button type="button" class="btn btn-ghost" data-start-n="0">Làm hết</button>' : ''}</div>
    ${pool.length ? '' : '<p class="alert alert-warn">Không có câu nào khớp cả bốn điều kiện. Bỏ bớt một điều kiện, ví dụ để "Mọi dạng".</p>'}
    <p class="muted">Câu Đọc hiểu và Khoa học đi theo chùm cùng ngữ liệu, giống đề thi.</p>
  </div><div id="practice-host"></div>`;
}

export function renderWrongBookView() {
  const s = loadState();
  const all = Object.values(s.wrongBook).filter((w) => getQuestionById(w.id));
  const due = getDueIds(s).filter(getQuestionById);
  const byReason = WRONG_REASONS.map(([id, t]) => [t, all.filter((w) => w.reason === id).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
  const tipFor = { 'Chưa biết cách làm': 'Quay lại bài học của chuyên đề đó trước khi làm thêm đề.', 'Đọc sót đề': 'Tập gạch chân điều đề hỏi trước khi tính. Kiểm tra lại câu cuối của đề.', 'Tính nhầm': 'Viết nháp thẳng hàng và thử lại bằng cách thay số.', 'Mắc bẫy': 'Đọc kĩ dòng bút đỏ. Tự viết lại cái bẫy đó bằng lời của em.', 'Hết giờ, đoán': 'Tập bỏ qua sớm. Quá 2 phút chưa ra hướng thì đánh dấu và đi tiếp.' };
  const fmt = (t) => { const d = Math.round((t - new Date().setHours(0, 0, 0, 0)) / 86400000); return d <= 0 ? 'hôm nay' : d === 1 ? 'ngày mai' : `sau ${d} ngày`; };
  return `<div id="practice-setup">
    <header class="page-head"><h1>Sổ lỗi</h1><p>Câu làm sai sẽ quay lại sau 1, 3, 7 rồi 16 ngày. Đúng cả bốn lần thì câu đó rời sổ.</p></header>
    ${!all.length ? '<div class="done-panel"><h2>Sổ đang trống</h2><p>Câu em làm sai khi luyện tập hoặc thi thử sẽ tự vào đây.</p><div class="btn-row"><a class="btn btn-primary" href="#/thi/dau-vao">Làm bài đo đầu vào</a></div></div>' : `
    <div class="notice ${due.length ? '' : 'calm'}"><div><b>${due.length ? `${due.length} câu cần ôn hôm nay` : 'Hôm nay không có câu nào đến hạn'}</b><span>${due.length ? 'Tự làm lại từ đầu, đừng mở lời giải trước.' : 'Nghỉ một ngày rồi nhớ lại sẽ chắc hơn. Em vẫn có thể ôn sớm.'}</span></div>
      <button type="button" class="btn ${due.length ? 'btn-primary' : 'btn-outline'}" data-review="${due.length ? 'due' : 'all'}">${due.length ? `Ôn ${Math.min(15, due.length)} câu` : 'Ôn sớm 10 câu'}</button></div>
    ${byReason.length ? `<section class="block"><h2>Em hay sai vì đâu?</h2><div class="reasons">${byReason.map(([t, n]) => `<div class="meter-row"><span>${t}</span><div class="meter"><i style="width:${(n / byReason[0][1]) * 100}%"></i></div><b>${n}</b></div>`).join('')}</div><p class="but-do">${tipFor[byReason[0][0]]}</p></section>` : ''}
    <section class="block"><h2>${all.length} câu trong sổ</h2><ul class="wrong-list">${all.sort((a, b) => (a.due || 0) - (b.due || 0)).slice(0, 60).map((w) => { const q = getQuestionById(w.id); const m = getModuleById(w.moduleId); return `<li><span class="mod-code sec-${q.section}">${m?.code || ''}</span><span class="wl-stem">${renderRichText(q.stem.split('\n')[0])}</span><span class="wl-meta">sai ${w.count} lần, ôn ${fmt(w.due || 0)}</span></li>`; }).join('')}</ul>${all.length > 60 ? `<p class="muted">Và ${all.length - 60} câu nữa.</p>` : ''}</section>`}
  </div><div id="practice-host"></div>`;
}

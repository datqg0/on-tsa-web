// Trang hôm nay: một trang vở ghi ngày tháng và việc cần làm, cạnh đó là đợt thi đang nhắm tới
import { EXAM_ROUNDS } from '../config.js';
import { MODULES, SECTIONS } from '../data/curriculum.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../mathFormat.js';
import { loadDraft, loadState, localDay, skillOf } from '../storage.js';
import { currentTarget, daysUntil, registrationNote, todayTasks } from '../study.js';

function vnDate(d = new Date()) {
  const wd = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][d.getDay()];
  return `${wd}, ngày ${d.getDate()} tháng ${d.getMonth() + 1} năm ${d.getFullYear()}`;
}

export function renderSkillMap(s) {
  return `<div class="skill-map">${SECTIONS.map((sec) => `<section class="sec-${sec.id}"><h3>${escapeHtml(sec.label)}</h3>
    ${MODULES.filter((m) => m.section === sec.id).map((m) => { const k = skillOf(s, m.id); return `<a class="skill" href="#/chuyen-de/${m.section}/${m.id}">
      <span class="skill-name"><b>${m.code}</b> ${escapeHtml(m.title)}</span>
      <span class="meter"><i style="width:${k.pct ?? 0}%"></i></span>
      <span class="skill-tag t-${k.tone}">${k.pct === null ? k.label : `${k.pct}% ${k.label.toLowerCase()}`}</span></a>`; }).join('')}</section>`).join('')}</div>`;
}

export function renderHomeView() {
  const s = loadState();
  const t = currentTarget(s);
  const tasks = todayTasks(s);
  const draft = loadDraft();
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const log = s.dayLog[localDay(d)]; return { d, q: log?.q || 0 }; });
  const doneAll = tasks.length && tasks.every((x) => x.done);
  return `
    ${draft ? `<div class="notice"><div><b>Em đang làm dở: ${escapeHtml(draft.title)}</b><span>Đồng hồ đã dừng, bài vẫn được giữ.</span></div><a class="btn btn-primary" href="#/thi/${draft.examId}${draft.onlyPart ? `?part=${draft.onlyPart}` : ''}">Làm tiếp</a></div>` : ''}
    <div class="today">
      <section class="vo vo-today" aria-label="Việc hôm nay">
        <p class="vo-date">${vnDate()}</p>
        <h1>${doneAll ? 'Xong việc hôm nay' : 'Việc hôm nay'}</h1>
        <ol class="todo">${tasks.map((x) => `<li class="${x.done ? 'done' : ''}"><span class="tick" aria-hidden="true">${x.done ? icon('check') : ''}</span>
          <div><b>${escapeHtml(x.title)}</b><span>${escapeHtml(x.why)}</span></div>
          ${x.done ? '<span class="sr-only">Đã xong</span>' : `<a class="btn btn-sm ${tasks.find((y) => !y.done) === x ? 'btn-primary' : 'btn-outline'}" href="${x.href}">${x.cta}</a>`}</li>`).join('')}</ol>
        ${doneAll ? '<p class="but-do">Nghỉ được rồi. Mai làm tiếp sẽ nhớ lâu hơn cố thêm tối nay.</p>' : ''}
      </section>
      <aside class="countdown">
        <p class="cd-label">${escapeHtml(t.label)}, thi ${escapeHtml(t.days)}</p>
        <p class="cd-num"><b>${t.daysLeft}</b> ngày nữa</p>
        <p class="cd-reg">${escapeHtml(registrationNote(t))}</p>
        <label for="round-select">Đợt thi em nhắm tới</label>
        <select id="round-select">${EXAM_ROUNDS.filter((r) => daysUntil(r.date) >= 0).map((r) => `<option value="${r.id}" ${r.id === t.id ? 'selected' : ''}>${r.label}, ${r.days}</option>`).join('')}<option value="custom" ${t.id === 'custom' ? 'selected' : ''}>Ngày khác</option></select>
        <a href="#/lo-trinh">Xem lịch học đến ngày thi</a>
        ${week.some((x) => x.q) ? `<div class="week-strip" aria-label="Số câu đã làm trong 7 ngày qua">${week.map(({ d, q }) => `<div title="${q} câu"><i style="height:${Math.min(100, (q / 40) * 100)}%"></i><span>${['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()]}</span></div>`).join('')}</div>
        <p class="muted small">Số câu mỗi ngày trong tuần qua</p>` : ''}
      </aside>
    </div>
    <section class="block"><h2>Em đang vững chỗ nào?</h2><p class="lead">Tính từ 30 câu gần nhất của mỗi chuyên đề. Bấm vào chuyên đề để học hoặc luyện.</p>${renderSkillMap(s)}</section>`;
}

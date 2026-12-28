// Lộ trình: lịch tuần tự co theo đợt thi, và lộ trình dài 52 tuần cho em lớp 10, 11
import { EXAM_ROUNDS } from '../config.js';
import { ROADMAP_PHASES, getAllRoadmapWeeks } from '../data/roadmap.js';
import { icon } from '../icons.js';
import { escapeHtml, renderRichText } from '../mathFormat.js';
import { loadState } from '../storage.js';
import { buildPlan, daysUntil, registrationNote } from '../study.js';

const dm = (d) => `${d.getDate()}/${d.getMonth() + 1}`;

export function renderRoadmapView(mode = 'dot-thi', phaseId = 'p1') {
  const s = loadState();
  const tabs = `<nav class="filter-row"><a class="filter-btn ${mode !== 'dai' ? 'active' : ''}" href="#/lo-trinh">Theo đợt thi</a><a class="filter-btn ${mode === 'dai' ? 'active' : ''}" href="#/lo-trinh?kieu=dai">52 tuần (thi năm sau)</a></nav>`;
  if (mode === 'dai') return renderLong(s, tabs, phaseId);
  const plan = buildPlan(s);
  const { target: t } = plan;
  return `<header class="page-head"><h1>Lộ trình đến ${escapeHtml(t.label.toLowerCase())}</h1>
      <p>Còn ${t.daysLeft} ngày, thi ${escapeHtml(t.days)}. ${escapeHtml(registrationNote(t))}</p>${tabs}</header>
    <div class="round-row">${EXAM_ROUNDS.map((r) => { const past = daysUntil(r.date) < 0; return `<button type="button" class="round ${r.id === t.id ? 'active' : ''}" data-round="${r.id}" ${past ? 'disabled' : ''} aria-pressed="${r.id === t.id}"><b>${r.label}</b><span>${r.days}</span><span class="muted">${past ? 'Đã thi' : daysUntil(r.regTo) < 0 ? 'Hết hạn đăng ký' : `Đăng ký ${r.reg}`}</span></button>`; }).join('')}
      <label class="round ${t.id === 'custom' ? 'active' : ''}"><b>Ngày khác</b><input type="date" id="rm-target-date" value="${escapeHtml(s.targetExamDate)}"></label></div>
    <p class="plan-sum">${plan.remaining ? `Em còn ${plan.remaining} bài học. ` : 'Em đã học hết các bài. '}${plan.learnWeeks ? `${plan.learnWeeks} tuần đầu học bài${plan.perWeek ? `, mỗi tuần khoảng ${plan.perWeek} bài` : ''}; ${plan.examWeeks} tuần cuối luyện đề và sửa lỗi.` : 'Thời gian ngắn nên tập trung vào luyện đề và sửa lỗi.'} Lịch tự tính lại khi em học xong bài.</p>
    <div class="filter-row pace" role="group" aria-label="Nhịp học"><span>Nhịp học</span>${[['cham', 'Chậm, tối đa 4 bài một tuần'], ['vua', 'Vừa, tối đa 7 bài một tuần']].map(([id, t2]) => `<button type="button" class="filter-btn ${(s.pace === 'vua' ? 'vua' : 'cham') === id ? 'active' : ''}" data-pace="${id}" aria-pressed="${(s.pace === 'vua' ? 'vua' : 'cham') === id}">${t2}</button>`).join('')}</div>
    ${plan.dropped ? `<p class="alert alert-warn">Với nhịp này, ${plan.dropped} trong ${plan.remaining} bài sẽ không kịp trước ngày thi. Em có thể nhắm đợt sau, tăng nhịp học, hoặc bỏ phần Lấy gốc nếu đã vững.</p>` : ''}
    <ol class="weeks">${plan.weeks.map((w) => `<li class="week ${w.kind} ${w.index === 1 ? 'now' : ''}">
      <div class="week-date"><b>Tuần ${w.index}</b><span>${dm(w.from)} đến ${dm(w.to)}</span>${w.index === 1 ? '<em>tuần này</em>' : ''}</div>
      <ul>${w.lessons.map((l) => `<li class="sec-${l.section}"><a href="#/bai-hoc/${l.key}"><span class="mod-code">${l.code}.${l.n}</span>${escapeHtml(l.title)}</a></li>`).join('')}${w.tasks.map((x) => `<li class="wk-task"><a href="${x.href}">${icon('clock')}${escapeHtml(x.text)}</a></li>`).join('')}</ul></li>`).join('')}</ol>
    ${renderAiPlan(t)}`;
}

function renderAiPlan(t) {
  return `<details class="ai-ask"><summary>Nhờ AI chia lịch theo từng ngày trong tuần</summary>
    <form id="ai-plan-form" class="filters">
      <label>Điểm hiện tại<input type="number" id="pl-cur" value="45" min="0" max="100"></label>
      <label>Mục tiêu<input type="number" id="pl-tar" value="70" min="40" max="100"></label>
      <label>Giờ học mỗi ngày<input type="number" id="pl-hrs" value="2" min="0.5" max="10" step="0.5"></label>
      <label>Phần yếu nhất<select id="pl-weak"><option>Tư duy Toán học</option><option>Tư duy Đọc hiểu</option><option>Tư duy Khoa học</option><option>Cả ba phần</option></select></label>
      <input type="hidden" id="pl-mon" value="${Math.max(0.5, Math.round(t.daysLeft / 15) / 2)}">
    </form><button type="button" class="btn btn-outline" id="btn-gen-ai-plan">${icon('sparkle')} Lập lịch</button><div id="ai-plan-output"></div></details>`;
}

function renderLong(s, tabs, phaseId) {
  const all = getAllRoadmapWeeks();
  const done = all.filter((w) => s.roadmapDone[w.id]).length;
  const phase = ROADMAP_PHASES.find((p) => p.id === phaseId) || ROADMAP_PHASES[0];
  return `<header class="page-head"><h1>Lộ trình 52 tuần</h1><p>Dành cho em bắt đầu sớm và nhắm đợt thi năm sau. Đã xong ${done} trên ${all.length} tuần.</p>${tabs}</header>
    <div class="round-row">${ROADMAP_PHASES.map((p) => `<button type="button" class="round ${p.id === phase.id ? 'active' : ''}" data-phase-tab="${p.id}" aria-pressed="${p.id === phase.id}"><b>${escapeHtml(p.title)}</b><span>${escapeHtml(p.target)}</span></button>`).join('')}</div>
    ${phase.months.map((m) => `<section class="block"><h2>${escapeHtml(m.title)}</h2><p class="lead">${escapeHtml(m.goal)}</p>
      <ul class="long-weeks">${m.weeks.map((w) => `<li class="${s.roadmapDone[w.id] ? 'done' : ''}"><label><input type="checkbox" data-rm-check="${w.id}" ${s.roadmapDone[w.id] ? 'checked' : ''}><span><b>Tuần ${w.week}. ${escapeHtml(w.title)}</b><span>${renderRichText(w.tasks)}</span></span></label>
        <div class="week-links">${w.links.map((l) => `<a href="${l.href}">${escapeHtml(l.label)}</a>`).join('')}</div></li>`).join('')}</ul></section>`).join('')}`;
}

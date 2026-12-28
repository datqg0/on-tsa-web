// Lộ trình học, thực hành & thi thật chi tiết trong 1 năm (12 tháng · 52 tuần)
import { ROADMAP_PHASES, getAllRoadmapWeeks } from '../data/roadmap.js';
import { loadState } from '../storage.js';
import { icon } from '../icons.js';
import { escapeHtml, renderRichText } from '../mathFormat.js';

export function renderRoadmapView(activePhaseId = 'p1') {
  const s = loadState();
  const allWeeks = getAllRoadmapWeeks();
  const doneWeeks = allWeeks.filter((w) => s.roadmapDone[w.id]).length;
  const pct = Math.round((doneWeeks / allWeeks.length) * 100);

  const now = new Date();
  const start = new Date(s.startDate || now.toISOString().slice(0, 10));
  const target = new Date(s.targetExamDate || '2027-06-20');
  const daysLeft = Math.max(0, Math.ceil((target - now) / 86400000));
  const curWeek = Math.max(1, Math.min(52, Math.floor((now - start) / (7 * 86400000)) + 1));

  const phase = ROADMAP_PHASES.find((p) => p.id === activePhaseId) || ROADMAP_PHASES[0];

  return `
    <div class="crumb"><a href="#/">Trang chủ</a> › <span>Lộ trình 1 năm (52 tuần)</span></div>

    <div class="hero-banner" style="padding:22px 26px;grid-template-columns:1.4fr 1fr;">
      <div>
        <div class="hero-eyebrow">${icon('award')} Kế hoạch chi tiết 12 tháng · 52 tuần</div>
        <h1 class="hero-title" style="font-size:24px;">Lộ trình ôn TSA từ gốc đến 90+ điểm</h1>
        <p class="hero-desc" style="margin-bottom:10px;">
          Đánh dấu hoàn thành từng tuần học, kết hợp bài giảng lý thuyết, luyện đề tăng cường, 3 full đề thi thật khóa giờ và tự luận AI.
        </p>
        <div style="max-width:440px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
            <span>Tổng tiến độ lộ trình</span><strong>${doneWeeks}/${allWeeks.length} tuần (${pct}%)</strong>
          </div>
          <div class="progress-track" style="background:rgba(255,255,255,.28);">
            <div class="progress-fill" style="width:${pct}%;background:#fde047;"></div>
          </div>
        </div>
      </div>

      <div class="hero-panel">
        <div class="hero-panel-title">Mốc thời gian cá nhân</div>
        <div style="display:flex;justify-content:space-between;margin-bottom:10px;font-size:13px;">
          <span>Tuần hiện tại: <strong>Tuần ${curWeek}/52</strong></span>
          <span>Còn <strong>${daysLeft} ngày</strong></span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div>
            <label style="font-size:11px;opacity:.85;">Ngày bắt đầu</label>
            <input type="date" id="rm-start-date" value="${escapeHtml(s.startDate)}" style="width:100%;padding:5px;border-radius:6px;border:none;font-size:12px;">
          </div>
          <div>
            <label style="font-size:11px;opacity:.85;">Ngày thi dự kiến</label>
            <input type="date" id="rm-target-date" value="${escapeHtml(s.targetExamDate)}" style="width:100%;padding:5px;border-radius:6px;border:none;font-size:12px;">
          </div>
        </div>
        <button type="button" class="btn btn-orange btn-sm" id="btn-save-rm-dates" style="width:100%;margin-top:8px;">Cập nhật mốc thời gian</button>
      </div>
    </div>

    <div class="phase-tabs">
      ${ROADMAP_PHASES.map((p) => {
        const pWeeks = p.months.flatMap((m) => m.weeks);
        const pDone = pWeeks.filter((w) => s.roadmapDone[w.id]).length;
        return `
          <button type="button" class="phase-tab ${p.id === phase.id ? 'active' : ''}" data-phase-tab="${p.id}">
            <span class="pt-tag">${escapeHtml(p.tag)}</span>
            <strong>${escapeHtml(p.title)}</strong>
            <small>${escapeHtml(p.target)} · ${pDone}/${pWeeks.length} tuần</small>
          </button>
        `;
      }).join('')}
    </div>

    ${phase.months.map((m) => {
      const mDone = m.weeks.filter((w) => s.roadmapDone[w.id]).length;
      return `
        <section class="month-card">
          <div class="month-head">
            <div>
              <h3 style="margin:0 0 4px;font-size:17.5px;">${escapeHtml(m.title)}</h3>
              <p style="margin:0;color:var(--text-muted);font-size:13px;">${escapeHtml(m.goal)}</p>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="chip chip-orange-soft">Mục tiêu: ${escapeHtml(m.targetScore)}</span>
              <span class="chip ${mDone === m.weeks.length ? 'chip-green' : 'chip-blue'}">${mDone}/${m.weeks.length} tuần</span>
            </div>
          </div>

          <div class="week-grid">
            ${m.weeks.map((w) => {
              const checked = !!s.roadmapDone[w.id];
              return `
                <div class="week-card ${checked ? 'done' : ''}">
                  <label class="week-check">
                    <input type="checkbox" data-rm-check="${w.id}" ${checked ? 'checked' : ''}>
                    <div>
                      <span class="chip chip-navy" style="font-size:10px;margin-bottom:3px;">Tuần ${w.week}</span>
                      <strong style="display:block;font-size:13.5px;margin-bottom:2px;">${escapeHtml(w.title)}</strong>
                      <div style="font-size:12.5px;color:var(--text-2);">${renderRichText(w.tasks)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">${icon('clock')} ${escapeHtml(w.daily)}</div>
                    </div>
                  </label>
                  <div class="week-links">
                    ${w.links.map((lk) => `<a class="btn btn-outline btn-sm" style="padding:3px 9px;font-size:11.5px;" href="${lk.href}">${escapeHtml(lk.label)} →</a>`).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('')}

    <!-- Trợ lý AI lập lịch cá nhân hóa -->
    <div class="card">
      <h3 style="margin:0 0 6px;font-size:17px;">${icon('sparkle')} Nhờ AI cá nhân hóa thời khóa biểu tuần cho bạn</h3>
      <p style="margin:0 0 12px;font-size:13px;color:var(--text-muted);">Nhập điểm hiện tại, mục tiêu và số giờ học/ngày — AI (Gemini/Groq/Kiro) sẽ sinh lịch học chi tiết từng ngày Thứ 2–Chủ nhật.</p>
      <form id="ai-plan-form" style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;align-items:end;">
        <div class="form-field" style="margin:0;"><label>Điểm hiện tại</label><input type="number" id="pl-cur" value="45" min="0" max="100"></div>
        <div class="form-field" style="margin:0;"><label>Mục tiêu</label><input type="number" id="pl-tar" value="85" min="40" max="100"></div>
        <div class="form-field" style="margin:0;"><label>Tháng còn lại</label><input type="number" id="pl-mon" value="12" min="1" max="24"></div>
        <div class="form-field" style="margin:0;"><label>Giờ học/ngày</label><input type="number" id="pl-hrs" value="2" min="0.5" max="10" step="0.5"></div>
        <div class="form-field" style="margin:0;"><label>Phần yếu nhất</label>
          <select id="pl-weak">
            <option>Tư duy Toán học</option>
            <option>Tư duy Đọc hiểu</option>
            <option>Tư duy Khoa học / GQVĐ</option>
            <option>Mất gốc cả 3 phần</option>
          </select>
        </div>
      </form>
      <button type="button" class="btn btn-primary" id="btn-gen-ai-plan" style="margin-top:12px;">${icon('sparkle')} Sinh lịch học bằng AI</button>
      <div id="ai-plan-output"></div>
    </div>
  `;
}

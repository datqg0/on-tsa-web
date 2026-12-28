// Trang Báo cáo tiến độ, phân tích điểm yếu, lịch sử thi & bảng xếp hạng
import { MODULES, getTotalLessonsCount } from '../data/curriculum.js';
import { getAllRoadmapWeeks } from '../data/roadmap.js';
import { loadState, getLeaderboardRows } from '../storage.js';
import { icon } from '../icons.js';
import { escapeHtml, formatDuration } from '../mathFormat.js';

function renderScoreTrendSvg(history) {
  const fulls = history.filter((h) => h.isFull).slice(0, 8).reverse();
  if (!fulls.length) {
    return `<div style="padding:28px;text-align:center;color:var(--text-muted);font-size:13px;">Chưa có dữ liệu bài thi Full 100 câu. Hãy thử <a href="#/thi/tsa-01">Đề TSA-01</a> để bắt đầu vẽ biểu đồ tiến bộ!</div>`;
  }
  const W = 560;
  const H = 190;
  const padL = 38;
  const padB = 28;
  const padT = 18;
  const padR = 18;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const pts = fulls.map((h, i) => {
    const px = fulls.length === 1 ? padL + innerW / 2 : padL + (i / (fulls.length - 1)) * innerW;
    const py = padT + innerH - (h.score / 100) * innerH;
    return { x: px, y: py, score: h.score, label: h.examId.toUpperCase() };
  });
  const polyline = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  return `
    <svg class="svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ điểm Full TSA">
      ${[0, 25, 50, 75, 100].map((v) => {
        const y = padT + innerH - (v / 100) * innerH;
        return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e5e7eb" stroke-dasharray="3 3"/><text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b7280">${v}</text>`;
      }).join('')}
      ${pts.length > 1 ? `<polyline points="${polyline}" fill="none" stroke="#1565e8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
      ${pts.map((p) => `
        <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="#f97316" stroke="#fff" stroke-width="2"/>
        <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f2c59">${p.score}</text>
        <text x="${p.x}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="#6b7280">${escapeHtml(p.label)}</text>
      `).join('')}
    </svg>
  `;
}

export function renderReportView() {
  const s = loadState();
  const doneLessons = Object.keys(s.readLessons).length;
  const totalLessons = getTotalLessonsCount();
  const doneWeeks = Object.keys(s.roadmapDone).length;
  const totalWeeks = getAllRoadmapWeeks().length;
  const wrongByMod = {};
  Object.values(s.wrongBook).forEach((w) => {
    wrongByMod[w.moduleId] = (wrongByMod[w.moduleId] || 0) + 1;
  });
  const leaderboard = getLeaderboardRows();

  return `
    <div class="crumb"><a href="#/">Trang chủ</a> › <span>Báo cáo &amp; Xếp hạng</span></div>

    <div class="section-head" style="margin-top:4px;">
      <div>
        <h2>Báo cáo năng lực TSA &amp; Bảng xếp hạng</h2>
        <p>Theo dõi xu hướng điểm số, phát hiện chuyên đề yếu nhất và so sánh cùng mục tiêu 85–95+.</p>
      </div>
      <a class="btn btn-outline btn-sm" href="#/cai-dat">${icon('download')} Sao lưu JSON</a>
    </div>

    <div class="stats-grid">
      <div class="stat-card"><div class="stat-icon" style="background:#e8f1ff;color:#1565e8;">${icon('book')}</div><div><div class="stat-val">${doneLessons}/${totalLessons}</div><div class="stat-lbl">Bài giảng đã học</div></div></div>
      <div class="stat-card"><div class="stat-icon" style="background:#e6f7ee;color:#16a34a;">${icon('award')}</div><div><div class="stat-val">${doneWeeks}/${totalWeeks}</div><div class="stat-lbl">Tuần lộ trình xong</div></div></div>
      <div class="stat-card"><div class="stat-icon" style="background:#fff7ed;color:#f97316;">${icon('pen')}</div><div><div class="stat-val">${s.essayHistory.length}</div><div class="stat-lbl">Bài tự luận AI đã chấm</div></div></div>
      <div class="stat-card"><div class="stat-icon" style="background:#fee2e2;color:#dc2626;">${icon('alert')}</div><div><div class="stat-val">${Object.keys(s.wrongBook).length}</div><div class="stat-lbl"><a href="#/luyen-tap?mode=wrong">Câu sai cần ôn</a></div></div></div>
    </div>

    <div class="runner-split" style="margin-bottom:16px;">
      <div class="card">
        <h3 style="margin:0 0 8px;font-size:16px;">Biểu đồ điểm thi Full TSA (thang 100)</h3>
        ${renderScoreTrendSvg(s.examHistory)}
      </div>

      <div class="card">
        <h3 style="margin:0 0 10px;font-size:16px;">Cảnh báo chuyên đề cần ưu tiên</h3>
        ${Object.keys(wrongByMod).length ? `
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${Object.entries(wrongByMod).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([mid, cnt]) => {
              const mod = MODULES.find((m) => m.id === mid);
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:8px;background:var(--surface-alt);border:1px solid var(--border);">
                  <span><strong>${mod?.code || mid.toUpperCase()}</strong> · ${escapeHtml(mod?.title || '')}</span>
                  <div style="display:flex;gap:8px;align-items:center;">
                    <span class="chip chip-red">${cnt} câu sai</span>
                    <a class="btn btn-outline btn-sm" style="padding:3px 8px;font-size:11.5px;" href="#/luyen-tap?module=${mid}">Luyện lại</a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `<div class="alert alert-ok" style="margin:0;">Hiện chưa ghi nhận câu sai nào! Bạn có thể làm đề thi thử để hệ thống tự động phát hiện điểm yếu.</div>`}
      </div>
    </div>

    <div class="card" style="margin-bottom:16px;">
      <h3 style="margin:0 0 10px;font-size:16px;">Lịch sử làm bài thi gần đây</h3>
      ${s.examHistory.length ? `
        <div style="overflow-x:auto;">
          <table class="clean-table">
            <thead><tr><th>Đề thi</th><th>Điểm</th><th>Toán / Đọc / KH</th><th>Thời gian</th><th>Ngày</th></tr></thead>
            <tbody>
              ${s.examHistory.map((h) => `
                <tr>
                  <td><strong>${escapeHtml(h.title)}</strong></td>
                  <td><span class="chip ${h.score >= 80 ? 'chip-green' : h.score >= 60 ? 'chip-blue' : 'chip-orange-soft'}">${h.score}/100 (${h.rawCorrect}/${h.total})</span></td>
                  <td>${h.sections?.math ? `${h.sections.math.correct}/${h.sections.math.total}` : '—'} · ${h.sections?.reading ? `${h.sections.reading.correct}/${h.sections.reading.total}` : '—'} · ${h.sections?.science ? `${h.sections.science.correct}/${h.sections.science.total}` : '—'}</td>
                  <td>${formatDuration(h.timeSec)}</td>
                  <td>${new Date(h.date).toLocaleDateString('vi-VN')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `<p style="margin:0;color:var(--text-muted);font-size:13px;">Chưa có lịch sử thi. <a href="#/phong-thi">Bắt đầu ngay →</a></p>`}
    </div>

    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
        <h3 style="margin:0;font-size:16px;">${icon('trophy')} Bảng xếp hạng mẫu (cục bộ)</h3>
        <span style="font-size:12px;color:var(--text-muted);">Số liệu bạn bè mang tính tham khảo để đặt mục tiêu điểm</span>
      </div>
      <div style="overflow-x:auto;">
        <table class="clean-table">
          <thead><tr><th>Hạng</th><th>Thí sinh</th><th>Full TSA</th><th>Toán / Đọc / KH</th><th>Bài đã học</th></tr></thead>
          <tbody>
            ${leaderboard.map((r, i) => `
              <tr class="${r.isMe ? 'me' : ''}">
                <td><strong>#${i + 1}</strong></td>
                <td>${escapeHtml(r.name)} ${r.isMe ? '<span class="chip chip-blue">Bạn</span>' : ''}</td>
                <td><strong>${r.bestFull}/100</strong></td>
                <td>${r.math}/40 · ${r.reading}/20 · ${r.science}/40</td>
                <td>${r.lessons} bài</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

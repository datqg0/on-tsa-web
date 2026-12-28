// Trang chi tiết chuyên đề (phong cách Moon.vn: 2 cột + hộp HỌC PHÍ sticky bên phải)
import { getModuleById, getSectionInfo } from '../data/curriculum.js';
import { ALL_QUESTIONS } from '../data/questionBank.js';
import { loadState } from '../storage.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../mathFormat.js';

export function renderModuleView(modId) {
  const mod = getModuleById(modId);
  if (!mod) {
    return `<div class="card"><h2>Không tìm thấy chuyên đề</h2><p><a href="#/">← Quay về trang chủ</a></p></div>`;
  }
  const sec = getSectionInfo(mod.section);
  const s = loadState();
  const doneCount = mod.lessons.filter((l) => s.readLessons[`${mod.id}/${l.n}`]).length;
  const pct = Math.round((doneCount / mod.lessons.length) * 100);
  const relatedQs = ALL_QUESTIONS.filter((q) => q.moduleId === mod.id);
  const drillStats = s.moduleDrills[mod.id];

  return `
    <div class="crumb">
      <a href="#/">Trang chủ</a> › <a href="#/chuyen-de/${sec.id}">${escapeHtml(sec.label)}</a> › <span>${mod.code}</span>
    </div>

    <div class="course-poster ${mod.poster}" style="height:auto;padding:24px 28px;border-radius:16px;margin-bottom:18px;">
      <div class="poster-top">
        <span class="poster-code">${mod.code} · ${escapeHtml(sec.label)}</span>
        <span class="poster-ribbon">${escapeHtml(mod.levelLabel)}</span>
      </div>
      <h1 style="margin:12px 0 6px;font-size:26px;font-weight:800;position:relative;z-index:2;">${escapeHtml(mod.title)}</h1>
      <p style="margin:0;max-width:740px;opacity:.95;position:relative;z-index:2;">${escapeHtml(mod.desc)}</p>
    </div>

    <div class="detail-grid">
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <h2 style="margin:0 0 8px;font-size:18px;">Mục tiêu chuyên đề</h2>
          <p style="margin:0 0 12px;color:var(--text-2);">${escapeHtml(mod.target)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <span class="chip chip-orange">${icon('play')} ${mod.lessons.length} bài giảng</span>
            <span class="chip chip-green">${icon('check')} ${relatedQs.length} câu bài tập đã xác thực</span>
            <span class="chip chip-blue">${icon('clock')} Thời lượng gợi ý: ${escapeHtml(mod.hours)}</span>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
            <h2 style="margin:0;font-size:18px;">Danh sách bài giảng</h2>
            <span class="chip ${pct === 100 ? 'chip-green' : 'chip-blue'}">Đã học ${doneCount}/${mod.lessons.length} (${pct}%)</span>
          </div>
          <div class="lesson-list">
            ${mod.lessons.map((l) => {
              const done = !!s.readLessons[`${mod.id}/${l.n}`];
              return `
                <a class="lesson-row ${done ? 'done' : ''}" href="#/bai-hoc/${mod.id}/${l.n}">
                  <span class="lesson-num">${done ? icon('check') : l.n}</span>
                  <div class="lesson-meta">
                    <strong>Bài ${l.n}: ${escapeHtml(l.title)}</strong>
                    <small>${escapeHtml(l.time)} · Lý thuyết + Công thức + Ví dụ mẫu + Bẫy TSA</small>
                  </div>
                  <span class="btn btn-sm ${done ? 'btn-outline' : 'btn-primary'}">${done ? 'Xem lại' : 'Học ngay'}</span>
                </a>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <aside class="tuition-box">
        <span class="chip chip-navy">TỔNG QUAN CHUYÊN ĐỀ</span>
        <div class="tuition-price" style="color:var(--green-dark);">MIỄN PHÍ</div>
        <p style="margin:0 0 12px;font-size:12.5px;color:var(--text-2);">Bao gồm lý thuyết từ gốc, giải thích chi tiết từng câu &amp; gia sư AI.</p>
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
            <span>Tiến độ đọc bài</span><strong>${pct}%</strong>
          </div>
          <div class="progress-track"><div class="progress-fill ${pct === 100 ? 'green' : ''}" style="width:${pct}%"></div></div>
        </div>
        ${drillStats ? `<div class="alert alert-ok" style="margin:8px 0 12px;font-size:12px;">Kỷ lục luyện tập: <strong>${drillStats.bestPct}%</strong> (${drillStats.attempts} lượt)</div>` : ''}
        <div style="display:flex;flex-direction:column;gap:8px;">
          <a class="btn btn-primary" href="#/bai-hoc/${mod.id}/1">${icon('play')} Bắt đầu học từ Bài 1</a>
          <a class="btn btn-orange" href="#/luyen-tap?module=${mod.id}">${icon('target')} Luyện ${relatedQs.length} câu ${mod.code}</a>
          <a class="btn btn-outline" href="#/tu-luan">${icon('pen')} Tự luận AI liên quan</a>
        </div>
      </aside>
    </div>
  `;
}

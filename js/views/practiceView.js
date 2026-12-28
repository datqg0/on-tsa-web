// Trang Luyện tập tăng cường (lọc theo phần, chuyên đề, dạng câu hỏi, độ khó & Sổ tay câu sai)
import { MODULES, SECTIONS } from '../data/curriculum.js';
import { ALL_QUESTIONS } from '../data/questionBank.js';
import { loadState } from '../storage.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../mathFormat.js';

export function renderPracticeHubView(params = new URLSearchParams()) {
  const s = loadState();
  const mode = params.get('mode') || 'filter';
  const section = params.get('section') || 'all';
  const moduleId = params.get('module') || 'all';
  const type = params.get('type') || 'all';
  const difficulty = params.get('difficulty') || 'all';
  const wrongIds = Object.keys(s.wrongBook);

  const pool = mode === 'wrong'
    ? ALL_QUESTIONS.filter((q) => wrongIds.includes(q.id))
    : ALL_QUESTIONS.filter((q) => {
        if (section !== 'all' && q.section !== section) return false;
        if (moduleId !== 'all' && q.moduleId !== moduleId) return false;
        if (type !== 'all' && q.type !== type) return false;
        if (difficulty !== 'all' && String(q.difficulty) !== String(difficulty)) return false;
        return true;
      });

  return `
    <div class="crumb"><a href="#/">Trang chủ</a> › <span>Luyện tập tăng cường</span></div>

    <div class="section-head" style="margin-top:4px;">
      <div>
        <h2>${mode === 'wrong' ? 'Sổ tay câu sai (Ôn lại để dứt điểm lỗ hổng)' : 'Luyện tập tăng cường & Giải thích chi tiết'}</h2>
        <p>${mode === 'wrong' ? `Bạn đang có ${wrongIds.length} câu làm sai cần ôn lại. Trả lời đúng sẽ tự động gỡ khỏi sổ lỗi!` : `Chọn phạm vi trong kho ${ALL_QUESTIONS.length} câu đã xác thực bằng Python & SymPy. Chấm ngay từng câu kèm giải thích.`}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="btn btn-sm ${mode !== 'wrong' ? 'btn-primary' : 'btn-outline'}" href="#/luyen-tap">Lọc kho câu hỏi</a>
        <a class="btn btn-sm ${mode === 'wrong' ? 'btn-danger' : 'btn-outline'}" href="#/luyen-tap?mode=wrong">${icon('alert')} Sổ lỗi sai (${wrongIds.length})</a>
      </div>
    </div>

    ${mode !== 'wrong' ? `
      <div class="card" style="margin-bottom:16px;">
        <form id="practice-filter-form" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;align-items:end;">
          <div class="form-field" style="margin:0;">
            <label for="pf-section">Phần thi</label>
            <select id="pf-section">
              <option value="all" ${section === 'all' ? 'selected' : ''}>Tất cả 3 phần</option>
              ${SECTIONS.map((sec) => `<option value="${sec.id}" ${section === sec.id ? 'selected' : ''}>${escapeHtml(sec.label)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field" style="margin:0;">
            <label for="pf-module">Chuyên đề</label>
            <select id="pf-module">
              <option value="all" ${moduleId === 'all' ? 'selected' : ''}>Tất cả 12 chuyên đề</option>
              ${MODULES.map((m) => `<option value="${m.id}" ${moduleId === m.id ? 'selected' : ''}>${m.code} · ${escapeHtml(m.title)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field" style="margin:0;">
            <label for="pf-type">Dạng câu hỏi TSA</label>
            <select id="pf-type">
              <option value="all" ${type === 'all' ? 'selected' : ''}>Mọi dạng câu</option>
              <option value="mcq" ${type === 'mcq' ? 'selected' : ''}>Chọn 1 đáp án (A/B/C/D)</option>
              <option value="number" ${type === 'number' ? 'selected' : ''}>Điền số / phân số</option>
              <option value="tf" ${type === 'tf' ? 'selected' : ''}>Đúng / Sai phức hợp</option>
              <option value="drag" ${type === 'drag' ? 'selected' : ''}>Kéo – thả / ghép ô</option>
              <option value="text" ${type === 'text' ? 'selected' : ''}>Trích dẫn / số đoạn</option>
            </select>
          </div>
          <div class="form-field" style="margin:0;">
            <label for="pf-diff">Mức độ</label>
            <select id="pf-diff">
              <option value="all" ${difficulty === 'all' ? 'selected' : ''}>Từ gốc → Nâng cao</option>
              <option value="1" ${difficulty === '1' ? 'selected' : ''}>Mức 1 · Cơ bản / Từ gốc</option>
              <option value="2" ${difficulty === '2' ? 'selected' : ''}>Mức 2 · Thông hiểu / Khá</option>
              <option value="3" ${difficulty === '3' ? 'selected' : ''}>Mức 3 · Phân hóa 90+</option>
            </select>
          </div>
        </form>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;flex-wrap:wrap;gap:10px;">
          <span class="chip chip-blue">Tìm thấy ${pool.length} câu phù hợp</span>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-primary" id="btn-start-practice" ${pool.length ? '' : 'disabled'} data-count="15">${icon('play')} Bắt đầu luyện 15 câu</button>
            <button type="button" class="btn btn-outline" id="btn-start-practice-all" ${pool.length ? '' : 'disabled'} data-count="${pool.length}">Luyện toàn bộ (${pool.length})</button>
          </div>
        </div>
      </div>
    ` : `
      <div class="card" style="margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <strong>${pool.length ? `Còn ${pool.length} câu cần làm lại` : 'Tuyệt vời! Sổ lỗi sai đang trống.'}</strong>
          <div style="font-size:12.5px;color:var(--text-muted);">Mỗi câu làm sai trong phòng thi hoặc khi luyện tập đều tự động được lưu ở đây.</div>
        </div>
        ${pool.length ? `<button type="button" class="btn btn-danger" id="btn-start-practice-wrong">${icon('refresh')} Ôn lại tất cả (${pool.length} câu)</button>` : '<a class="btn btn-primary" href="#/phong-thi">Làm 1 đề thi thử ngay</a>'}
      </div>
    `}

    <div id="practice-runner-host"></div>
  `;
}

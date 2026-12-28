// Phòng Tự luận & Phản biện AI (Gemini / Groq / Kiro chấm chi tiết theo Rubric 10 điểm)
import { ESSAY_PROMPTS } from '../data/essays.js';
import { getActiveAiConfig, loadState } from '../storage.js';
import { icon } from '../icons.js';
import { escapeHtml, renderRichText } from '../mathFormat.js';

export function renderEssayView(selectedId = null) {
  const active = ESSAY_PROMPTS.find((p) => p.id === selectedId) || ESSAY_PROMPTS[0];
  const s = loadState();
  const ai = getActiveAiConfig();
  const aiReady = Boolean(ai.apiKey || ai.proxyUrl || ai.provider === 'kiro');
  const myHistory = s.essayHistory.slice(0, 6);

  return `
    <div class="section-head">
      <div>
        <h1>Luyện viết lập luận</h1>
        <p>TSA không có tự luận. Phần này là bài tập thêm, giúp em nghĩ chặt hơn cho Đọc hiểu và Khoa học.</p>
      </div>
      <a class="btn btn-sm ${aiReady ? 'btn-green' : 'btn-orange'}" href="#/cai-dat">
        ${icon('key')} ${aiReady ? ((!ai.apiKey && ai.proxyUrl) ? 'AI sẵn sàng · Cloudflare Workers AI' : `Đang dùng: ${ai.provider.toUpperCase()} · ${escapeHtml(ai.model)}`) : 'Chưa nhập API Key (đang chấm cục bộ)'}
      </a>
    </div>

    <div class="essay-layout">
      <!-- Danh sách đề tự luận -->
      <aside class="card" style="padding:14px;">
        <h3 style="margin:0 0 10px;font-size:15px;">Chọn đề tự luận (${ESSAY_PROMPTS.length})</h3>
        <div style="max-height:70vh;overflow-y:auto;padding-right:2px;">
          ${ESSAY_PROMPTS.map((p) => `
            <a class="prompt-item ${p.id === active.id ? 'active' : ''}" href="#/tu-luan/${p.id}" style="display:block;text-decoration:none;">
              <div style="display:flex;justify-content:space-between;gap:4px;align-items:center;">
                <span class="chip ${p.category === 'toan' ? 'chip-blue' : p.category === 'doc-hieu' ? 'chip-green' : 'chip-orange-soft'}" style="font-size:14px;">${escapeHtml(p.categoryLabel)}</span>
                <small style="color:var(--text-muted);font-size:14px;">${escapeHtml(p.level)}</small>
              </div>
              <strong>${escapeHtml(p.title)}</strong>
              <small style="color:var(--text-muted);">Gợi ý ${p.suggestedMin} phút · ≥ ${p.minWords} từ</small>
            </a>
          `).join('')}
        </div>
      </aside>

      <!-- Khu vực làm bài & Kết quả AI chấm -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <span class="chip chip-navy">${active.id.toUpperCase()} · ${escapeHtml(active.categoryLabel)}</span>
            <span class="chip chip-gray">Tối thiểu ${active.minWords} từ · ${active.suggestedMin} phút</span>
          </div>
          <h2 style="margin:0 0 8px;font-size:20px;">${escapeHtml(active.title)}</h2>
          <p style="margin:0 0 12px;color:var(--text-2);line-height:1.65;">${renderRichText(active.prompt)}</p>

          <details style="margin-bottom:14px;background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;padding:10px 12px;">
            <summary style="cursor:pointer;font-weight:700;font-size:14px;color:var(--navy);">Xem tiêu chí chấm Rubric (10 điểm) &amp; gợi ý từ khóa</summary>
            <ul style="margin:8px 0 6px;padding-left:18px;font-size:14px;color:var(--text-2);">
              ${active.rubric.map((r) => `<li><strong>${escapeHtml(r.name)} (${r.max}đ):</strong> ${escapeHtml(r.desc)}</li>`).join('')}
            </ul>
            <div style="font-size:14px;color:var(--text-muted);">Từ khóa gợi ý: ${active.keywords.map((k) => `<span class="chip chip-gray" style="margin-right:4px;">${escapeHtml(k)}</span>`).join('')}</div>
          </details>

          <label for="essay-input" style="display:flex;justify-content:space-between;font-weight:700;font-size:14px;margin-bottom:6px;">
            <span>Bài làm của bạn</span>
            <span id="essay-word-count" style="color:var(--blue);">0 từ</span>
          </label>
          <textarea id="essay-input" class="essay-textarea" placeholder="Viết bài lập luận của bạn theo 3 phần: (1) Nêu quan điểm/kết luận rõ ràng → (2) Phân tích & dẫn chứng số liệu → (3) Phản biện/điều kiện kiểm chứng..."></textarea>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;align-items:center;">
            <button type="button" class="btn btn-primary" id="btn-grade-essay" data-prompt-id="${active.id}">
              ${icon('sparkle')} ${aiReady ? ((!ai.apiKey && ai.proxyUrl) ? 'Chấm bài bằng AI (Cloudflare)' : `Chấm bài bằng ${ai.provider.toUpperCase()}`) : 'Chấm thử sơ bộ (cục bộ)'}
            </button>
            <button type="button" class="btn btn-outline" id="btn-toggle-model-answer">Xem bài mẫu tham khảo</button>
            ${!aiReady ? `<a href="#/cai-dat" style="font-size:14px;">Nhập Gemini Key miễn phí để AI chấm sâu</a>` : ''}
          </div>

          <div id="model-answer-box" class="example-box" style="margin-top:14px;" hidden>
            <strong>Bài mẫu tham khảo:</strong>
            <p style="margin:6px 0 0;">${renderRichText(active.modelAnswer)}</p>
          </div>
        </div>

        <div id="essay-result-host"></div>

        ${myHistory.length ? `
          <div class="card">
            <h3 style="margin:0 0 10px;font-size:16px;">Lịch sử bài đã chấm gần đây</h3>
            <div style="overflow-x:auto;">
              <table class="clean-table">
                <thead><tr><th>Đề bài</th><th>Điểm</th><th>Nguồn chấm</th><th>Ngày</th></tr></thead>
                <tbody>
                  ${myHistory.map((h) => `
                    <tr>
                      <td>${escapeHtml(h.title)}</td>
                      <td><strong>${h.result?.totalScore ?? 0}/10</strong></td>
                      <td><span class="chip ${h.result?.isLocalFallback ? 'chip-gray' : 'chip-blue'}">${h.result?.isLocalFallback ? 'Cục bộ' : escapeHtml(String(h.provider || '').toUpperCase())}</span></td>
                      <td>${new Date(h.date).toLocaleDateString('vi-VN')}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

export function renderEssayGradeResult(res) {
  return `
    <div class="card" style="padding:18px;">
      <div class="grade-banner">
        <div>
          <span class="chip ${res.isLocalFallback ? 'chip-amber' : 'chip-green'}" style="margin-bottom:6px;">
            ${res.isLocalFallback ? 'Chấm sơ bộ ngoại tuyến (chưa có API Key)' : `AI chấm: ${escapeHtml(String(res.provider || '').toUpperCase())} · ${escapeHtml(res.model || '')}`}
          </span>
          <div style="font-size:18px;font-weight:800;">${escapeHtml(res.level)}</div>
          <div style="font-size:14px;opacity:.92;margin-top:4px;max-width:560px;">${escapeHtml(res.summary)}</div>
        </div>
        <div style="text-align:right;">
          <div class="grade-score">${res.totalScore}<span style="font-size:18px;color:#fff;">/${res.maxScore}</span></div>
          <div style="font-size:14px;opacity:.85;">Điểm theo tiêu chí</div>
        </div>
      </div>

      <h3 style="margin:16px 0 8px;font-size:15.5px;">Chi tiết theo tiêu chí</h3>
      ${res.criteria.map((c) => {
        const pct = Math.min(100, Math.round(((c.score || 0) / Math.max(0.1, c.max || 1)) * 100));
        return `
          <div class="rubric-bar">
            <div class="rubric-bar-head"><span>${escapeHtml(c.name)}</span><span>${c.score}/${c.max} đ</span></div>
            <div class="progress-track"><div class="progress-fill ${pct >= 80 ? 'green' : pct >= 55 ? '' : 'orange'}" style="width:${pct}%"></div></div>
            <div style="font-size:14px;color:var(--text-muted);margin-top:3px;">${renderRichText(c.comment || '')}</div>
          </div>
        `;
      }).join('')}

      <div class="runner-split" style="margin-top:14px;">
        <div class="example-box" style="margin:0;">
          <strong>Điểm mạnh</strong>
          <ul style="margin:6px 0 0;padding-left:18px;font-size:14px;">
            ${(res.strengths || []).map((s) => `<li>${renderRichText(s)}</li>`).join('')}
          </ul>
        </div>
        <div class="trap-box" style="margin:0;">
          <strong>Cần cải thiện</strong>
          <ul style="margin:6px 0 0;padding-left:18px;font-size:14px;">
            ${(res.improvements || []).map((s) => `<li>${renderRichText(s)}</li>`).join('')}
          </ul>
        </div>
      </div>

      ${res.revisedSample ? `
        <div class="formula-box" style="margin-top:14px;">
          <strong>Đoạn viết lại nâng cấp chuẩn 9+:</strong>
          <div style="margin-top:6px;">${renderRichText(res.revisedSample)}</div>
        </div>
      ` : ''}
    </div>
  `;
}

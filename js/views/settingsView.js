// Trang Cài đặt AI (Gemini / Groq / Kiro API) + Google OAuth Client ID + Sao lưu dữ liệu
import { AI_PROVIDERS } from '../config.js';
import { loadSettings } from '../storage.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../mathFormat.js';

export function renderSettingsView() {
  const s = loadSettings();
  const active = s.provider || 'gemini';

  return `
    

    <div class="section-head" style="margin-top:4px;">
      <div>
        <h1>Cài đặt</h1>
        <p>API Key AI cá nhân chỉ lưu cục bộ trong <code>localStorage</code> trình duyệt của bạn — tiến độ học được đồng bộ lên Supabase Postgres (bảo vệ RLS).</p>
      </div>
    </div>

    <div class="detail-grid" style="grid-template-columns:1.2fr .8fr;">
      <!-- Cột trái: Cấu hình AI Providers -->
      <div class="card">
        <h3 style="margin:0 0 12px;font-size:17px;">${icon('key')} Nhà cung cấp AI chấm tự luận &amp; gia sư</h3>
        <div class="alert alert-info" style="font-size:14px;margin-bottom:14px;">
          Chọn 1 trong 3 nhà cung cấp dưới đây. Nếu chưa nhập API Key, phòng Tự luận vẫn chạy chế độ <strong>chấm sơ bộ cục bộ</strong> để bạn thử ngay.
        </div>

        <div class="form-field">
          <label>Nhà cung cấp đang kích hoạt</label>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
            ${Object.values(AI_PROVIDERS).map((p) => `
              <label class="pill-btn ${active === p.id ? 'active' : ''}" style="text-align:center;display:flex;flex-direction:column;gap:2px;padding:10px 8px;">
                <input type="radio" name="ai-provider" value="${p.id}" ${active === p.id ? 'checked' : ''} style="display:none;">
                <span style="font-size:14px;font-weight:700;">${escapeHtml(p.id.toUpperCase())}</span>
                <small style="font-size:14px;opacity:.85;">${escapeHtml(p.badge)}</small>
              </label>
            `).join('')}
          </div>
        </div>

        ${Object.values(AI_PROVIDERS).map((p) => {
          const cfg = s.providers[p.id] || {};
          const hidden = active !== p.id ? 'hidden' : '';
          return `
            <div class="provider-pane" data-pane="${p.id}" ${hidden} style="border:1px solid var(--border);border-radius:10px;padding:14px;background:var(--surface-alt);margin-bottom:12px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                <strong>${escapeHtml(p.label)}</strong>
                <a href="${p.docsUrl}" target="_blank" rel="noreferrer" style="font-size:14px;">Lấy API key / tài liệu</a>
              </div>
              <p style="margin:0 0 10px;font-size:14px;color:var(--text-muted);">${escapeHtml(p.note)}</p>

              <div class="form-field">
                <label>API Key / Token</label>
                <input type="password" class="prov-key" data-prov="${p.id}" value="${escapeHtml(cfg.apiKey || '')}" placeholder="${escapeHtml(p.keyPlaceholder)}" autocomplete="off">
              </div>

              <div class="form-field">
                <label>Model (chọn nhanh hoặc gõ tên model tùy ý)</label>
                <input list="models-${p.id}" class="prov-model" data-prov="${p.id}" value="${escapeHtml(cfg.model || p.defaultModel)}">
                <datalist id="models-${p.id}">
                  ${p.models.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.label)}</option>`).join('')}
                </datalist>
              </div>

              <div class="form-field">
                <label>Base URL Endpoint</label>
                <input type="url" class="prov-url" data-prov="${p.id}" value="${escapeHtml(cfg.baseUrl || p.defaultBaseUrl)}">
              </div>
            </div>
          `;
        }).join('')}

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <button type="button" class="btn btn-primary" id="btn-save-ai">${icon('check')} Lưu cấu hình AI</button>
          <button type="button" class="btn btn-outline" id="btn-test-ai">${icon('sparkle')} Test kết nối AI</button>
        </div>
        <div id="ai-test-result" style="margin-bottom:14px;"></div>

        <div style="border-top:1px solid var(--border);padding-top:14px;">
          <h4 style="margin:0 0 6px;font-size:14.5px;">Tùy chọn dùng AI không lộ key trên GitHub Pages (Cloudflare Worker Proxy)</h4>
          <p style="margin:0 0 8px;font-size:12px;color:var(--text-muted);">
            GitHub Pages chỉ phục vụ file công khai nên <strong>không được nhúng API key vào repo</strong>. Để cả lớp dùng chung AI miễn phí mà key vẫn bí mật 100%, deploy sẵn file <code>worker/ai-proxy.js</code> lên Cloudflare Workers (0đ, 100k req/ngày) rồi dán URL vào đây:
          </p>
          <div class="form-field" style="margin-bottom:8px;">
            <label for="cfg-proxy-url">Cloudflare Worker AI Proxy URL (tùy chọn)</label>
            <input type="url" id="cfg-proxy-url" value="${escapeHtml(s.proxyUrl || '')}" placeholder="https://on-tsa-ai-proxy.your-name.workers.dev">
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-save-proxy">Lưu Proxy URL</button>
        </div>
      </div>

      <!-- Cột phải: Google OAuth + Backup -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <h3 style="margin:0 0 8px;font-size:16px;">${icon('layers')} Kết nối Supabase (Lưu tiến độ)</h3>
          <p style="margin:0 0 10px;font-size:13px;color:var(--text-muted);">
            Toàn bộ tiến độ học, kết quả thi, sổ lỗi sai và bài tự luận được lưu vào bảng Postgres <code>public.user_progress</code> (bảo vệ bằng RLS riêng từng user). Publishable key là khóa công khai an toàn cho frontend.
          </p>
          <div class="form-field">
            <label for="cfg-sb-url">Supabase Project URL</label>
            <input type="url" id="cfg-sb-url" value="${escapeHtml(s.supabaseUrl || '')}" placeholder="https://xxxx.supabase.co">
          </div>
          <div class="form-field">
            <label for="cfg-sb-key">Supabase Publishable Key</label>
            <input type="text" id="cfg-sb-key" value="${escapeHtml(s.supabaseKey || '')}" placeholder="sb_publishable_...">
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-save-supabase">Lưu cấu hình Supabase</button>
        </div>

        <div class="card">
          <h3 style="margin:0 0 8px;font-size:16px;">${icon('download')} Sao lưu &amp; Khôi phục tiến độ</h3>
          <p style="margin:0 0 12px;font-size:14px;color:var(--text-muted);">Xuất toàn bộ lịch sử thi, lộ trình, sổ lỗi sai và bài tự luận thành file JSON để chuyển sang máy khác.</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" class="btn btn-outline btn-sm" id="btn-export-json">${icon('download')} Tải xuống bản sao lưu (.json)</button>
            <label class="btn btn-outline btn-sm" style="cursor:pointer;">
              ${icon('upload')} Khôi phục từ file (.json)
              <input type="file" id="input-import-json" accept="application/json" style="display:none;">
            </label>
            <button type="button" class="btn btn-danger btn-sm" id="btn-clear-all">${icon('trash')} Xóa toàn bộ dữ liệu trên máy</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

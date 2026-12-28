// Trang Hướng dẫn cấu trúc TSA, cài API AI, bật Google Login & Deploy GitHub Pages / Vercel / Netlify
import { icon } from '../icons.js';

export function renderGuideView() {
  return `
    <div class="crumb"><a href="#/">Trang chủ</a> › <span>Hỗ trợ &amp; Hướng dẫn</span></div>

    <div class="section-head" style="margin-top:4px;">
      <div>
        <h2>Cẩm nang TSA, API AI, Google Login &amp; Deploy</h2>
        <p>Tất cả hướng dẫn thiết lập chỉ mất 2–5 phút để web hoạt động đầy đủ online.</p>
      </div>
    </div>

    <div class="card" style="margin-bottom:16px;">
      <h3 style="margin:0 0 8px;">1. Cấu trúc đề thi Đánh giá tư duy (TSA) ĐHBK Hà Nội</h3>
      <ul style="margin:0;padding-left:18px;color:var(--text-2);line-height:1.7;">
        <li><strong>Tổng thời gian:</strong> 150 phút · <strong>Tổng câu:</strong> 100 câu · <strong>Thang điểm:</strong> 100 điểm.</li>
        <li><strong>Phần 1 — Tư duy Toán học (60 phút · 40 điểm):</strong> Đại số, số học, hàm số, tích phân, hình học/Oxyz, mũ–logarit, tổ hợp–xác suất–thống kê.</li>
        <li><strong>Phần 2 — Tư duy Đọc hiểu (30 phút · 20 điểm):</strong> 2 văn bản khoa học/xã hội dài, kiểm tra hiểu sâu, vai trò đoạn, trích dẫn, suy luận &amp; Đúng/Sai.</li>
        <li><strong>Phần 3 — Tư duy Khoa học / Giải quyết vấn đề (60 phút · 40 điểm):</strong> Đọc bảng số liệu, đồ thị tuyến tính, thí nghiệm 2×2, tối ưu Pareto, bảo toàn vật chất, ma trận nhầm lẫn &amp; lấy mẫu phân tầng.</li>
        <li><strong>Quy chế khóa giờ độc lập:</strong> Hết thời gian mỗi phần máy tự động chuyển sang phần kế tiếp, không được quay lại.</li>
      </ul>
    </div>

    <div class="card" style="margin-bottom:16px;">
      <h3 style="margin:0 0 8px;">2. Lấy API Key miễn phí để AI chấm tự luận</h3>
      <ul style="margin:0;padding-left:18px;color:var(--text-2);line-height:1.7;">
        <li><strong>Google Gemini API (khuyên dùng):</strong> Mở <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer">aistudio.google.com/app/apikey</a> → bấm <em>Create API key</em> → dán vào <a href="#/cai-dat">Cài đặt AI</a> (model gợi ý: <code>gemini-3.5-flash-lite</code> hoặc <code>gemini-3.8-flash</code>).</li>
        <li><strong>Groq API (cực nhanh):</strong> Mở <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer">console.groq.com/keys</a> → tạo key bắt đầu bằng <code>gsk_...</code> → chọn <code>llama-3.3-70b-versatile</code> hoặc <code>qwen/qwen3-32b</code>.</li>
        <li><strong>Kiro API (OpenAI-compatible):</strong> Chạy Kiro Crew local gateway (<code>http://localhost:5476/v1</code>), lấy token bằng <code>kirocrew token --bearer</code> và nhớ bật CORS nếu web chạy trên domain HTTPS khác.</li>
      </ul>
      <div class="alert alert-warn" style="margin-top:10px;margin-bottom:0;">
        ${icon('alert')} <strong>Bảo mật:</strong> Không bao giờ dán API key thật vào code rồi push lên GitHub public. Web này chỉ lưu API key trong <code>localStorage</code> riêng trên máy bạn.
      </div>
    </div>

    <div class="card" style="margin-bottom:16px;">
      <h3 style="margin:0 0 8px;">3. Kích hoạt Đăng nhập Google thật (Google OAuth 2.0)</h3>
      <ol style="margin:0;padding-left:20px;color:var(--text-2);line-height:1.75;">
        <li>Truy cập <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noreferrer">Google Cloud Console → APIs &amp; Services → Credentials</a>.</li>
        <li>Tạo Project mới (nếu chưa có) → cấu hình <strong>OAuth consent screen</strong> (chọn External, điền tên app ÔnTSA.vn, thêm email bạn làm Test user).</li>
        <li>Bấm <strong>Create Credentials → OAuth client ID</strong> → chọn <strong>Web application</strong>.</li>
        <li>Tại <strong>Authorized JavaScript origins</strong>, thêm đủ các URL sau:
          <pre class="code-block">http://127.0.0.1:4173
http://localhost:4173
https://&lt;ten-github-cua-ban&gt;.github.io
https://&lt;ten-project&gt;.vercel.app</pre>
        </li>
        <li>Copy <strong>Client ID</strong> (dạng <code>123456-xxx.apps.googleusercontent.com</code>), dán vào mục <a href="#/cai-dat">Cài đặt → Google Login</a> hoặc điền vào <code>defaultGoogleClientId</code> trong <code>js/config.js</code> rồi push lại lên GitHub!</li>
      </ol>
    </div>

    <div class="card">
      <h3 style="margin:0 0 8px;">4. Cách Deploy lên mạng miễn phí (GitHub Pages / Vercel / Netlify)</h3>
      <p style="margin:0 0 8px;color:var(--text-2);">Vì ÔnTSA.vn là web tĩnh thuần HTML/CSS/ES Modules (có sẵn file <code>.nojekyll</code>, không cần build), bạn có thể deploy trong chưa đầy 1 phút:</p>
      <ul style="margin:0;padding-left:18px;color:var(--text-2);line-height:1.75;">
        <li><strong>GitHub Pages (dễ nhất, giống it-cam-gpu):</strong> Vào repo GitHub → <strong>Settings</strong> → <strong>Pages</strong> → mục <em>Build and deployment</em> chọn <strong>Deploy from a branch</strong> → Branch <code>main</code> / folder <code>/ (root)</code> → <strong>Save</strong>. Sau ~1 phút mở link <code>https://&lt;username&gt;.github.io/&lt;repo&gt;/</code>.</li>
        <li><strong>Vercel:</strong> Vào <a href="https://vercel.com/new" target="_blank" rel="noreferrer">vercel.com/new</a> → Import repo → Framework Preset chọn <strong>Other</strong> → để trống Build Command &amp; Output Directory → bấm <strong>Deploy</strong>.</li>
        <li><strong>Netlify:</strong> Vào <a href="https://app.netlify.com/start" target="_blank" rel="noreferrer">app.netlify.com</a> → Import from Git → để trống Build Command, Publish directory điền <code>.</code> → <strong>Deploy</strong>.</li>
      </ul>
    </div>
  `;
}

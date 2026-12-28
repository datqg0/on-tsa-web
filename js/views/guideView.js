// Cẩm nang thi TSA cho học sinh, và phần cài đặt kĩ thuật cho người quản trị web
import { EXAM_ROUNDS } from '../config.js';
import { icon } from '../icons.js';

export function renderGuideView() {
  return `<div class="prose">
    <header class="page-head"><h1>Cẩm nang thi TSA</h1><p>Kỳ thi Đánh giá tư duy do Đại học Bách khoa Hà Nội tổ chức trên máy tính. Thông tin cập nhật tháng 12/2026; luôn đối chiếu với <a href="https://tsa.hust.edu.vn" target="_blank" rel="noreferrer">tsa.hust.edu.vn</a> trước khi đăng ký.</p></header>

    <h2>Lịch năm 2027</h2>
    <div class="table-scroll"><table class="clean-table"><thead><tr><th>Đợt</th><th>Đăng ký</th><th>Ngày thi</th></tr></thead><tbody>${EXAM_ROUNDS.map((r) => `<tr><td>${r.label}</td><td>${r.reg}</td><td><b>${r.days}</b></td></tr>`).join('')}</tbody></table></div>
    <p>Thi tại 11 tỉnh, thành phố. Kết quả dùng được trong 2 năm.</p>

    <h2>Bài thi gồm gì</h2>
    <div class="table-scroll"><table class="clean-table"><thead><tr><th>Phần</th><th>Câu</th><th>Phút</th><th>Điểm tối đa</th><th>Trung bình mỗi câu</th></tr></thead><tbody>
      <tr><td>Tư duy Toán học</td><td>40</td><td>60</td><td>40</td><td>90 giây</td></tr><tr><td>Tư duy Đọc hiểu</td><td>20</td><td>30</td><td>20</td><td>90 giây, gồm cả đọc bài</td></tr><tr><td>Tư duy Khoa học / Giải quyết vấn đề</td><td>40</td><td>60</td><td>40</td><td>90 giây, gồm cả đọc số liệu</td></tr></tbody></table></div>
    <p>Độ khó mỗi phần chia theo tỉ lệ khoảng 4 : 3 : 3 giữa tái hiện, suy luận và tư duy bậc cao. TSA không có phần tự luận.</p>

    <h2>Các dạng câu</h2>
    <p>Chọn một đáp án, chọn nhiều đáp án, đúng sai từng ý, điền câu trả lời ngắn, kéo thả. Câu nhiều ý chỉ được tính khi đúng <b>tất cả</b> các ý, nên một ý làm vội có thể mất cả câu.</p>

    <h2>Điểm tính thế nào</h2>
    <p>Điểm không bằng số câu đúng. Trường dùng mô hình IRT: câu khó và câu dễ có trọng số khác nhau, và làm sai nhiều câu dễ sẽ kéo điểm xuống. Vì vậy chiến thuật tốt là chắc câu dễ trước, câu khó sau.</p>

    <h2>Cách làm từng phần</h2>
    <h3>Toán</h3><ul><li>Lượt một, khoảng 35 phút: làm mọi câu ra hướng ngay. Câu nào nghĩ quá 1 phút chưa ra thì đánh dấu.</li><li>Lượt hai, khoảng 20 phút: quay lại câu đã đánh dấu, từ dễ đến khó.</li><li>5 phút cuối: kiểm tra câu điền số (dấu, đơn vị) và không bỏ trống câu nào.</li></ul>
    <h3>Đọc hiểu</h3><ul><li>Mỗi văn bản 15 phút: đọc hết bài 3 đến 4 phút, còn lại trả lời.</li><li>Làm câu ghi rõ số đoạn trước, câu ý chính sau cùng.</li><li>Phương án nói chắc hơn bài viết (luôn, mọi, chắc chắn) thường sai.</li></ul>
    <h3>Khoa học</h3><ul><li>Đọc tên trục, tên cột và đơn vị trước khi đọc câu hỏi.</li><li>Với mỗi thí nghiệm, tự hỏi: cái gì thay đổi, cái gì được đo, cái gì giữ nguyên?</li><li>Dạng quan điểm đối lập: tóm mỗi quan điểm trong một câu, rồi xem bằng chứng chỉ hợp với quan điểm nào.</li></ul>

    <h2>Tuần cuối và ngày thi</h2><ul><li>Thi thử lần cuối trước ngày thi ít nhất 3 ngày. Sau đó chỉ xem sổ lỗi.</li><li>Đi ngủ đúng giờ ba đêm liền trước ngày thi.</li><li>Xem lại giấy báo dự thi về giấy tờ và vật dụng được mang vào phòng.</li></ul>

    <h2>Dành cho người quản trị web</h2>
    <details><summary>Lấy API key &amp; Cloudflare Worker Proxy (an toàn trên GitHub Pages)</summary><ul>
        <li><strong>Google Gemini API (khuyên dùng):</strong> Mở <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer">aistudio.google.com/app/apikey</a> → bấm <em>Create API key</em> → dán vào <a href="#/cai-dat">Cài đặt AI</a> (model gợi ý: <code>gemini-3.5-flash-lite</code> hoặc <code>gemini-3.8-flash</code>).</li>
        <li><strong>Groq API (cực nhanh):</strong> Mở <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer">console.groq.com/keys</a> → tạo key bắt đầu bằng <code>gsk_...</code> → chọn <code>llama-3.3-70b-versatile</code> hoặc <code>qwen/qwen3-32b</code>.</li>
        <li><strong>Kiro API (OpenAI-compatible):</strong> Chạy Kiro Crew local gateway (<code>http://localhost:5476/v1</code>), lấy token bằng <code>kirocrew token --bearer</code> và nhớ bật CORS nếu web chạy trên domain HTTPS khác.</li>
      </ul>
      <p><strong>Muốn cả lớp chấm AI trên GitHub Pages mà không lộ key?</strong> Dùng sẵn file <code>worker/ai-proxy.js</code> (Cloudflare Workers miễn phí 100.000 request/ngày):</p>
      <pre class="code-block">cd worker
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put GROQ_API_KEY   # tùy chọn
npx wrangler deploy</pre>
      <p>Sau đó dán URL worker vào <code>defaultProxyUrl</code> trong <code>js/config.js</code> hoặc mục Cài đặt trên web.</p>
      <div class="alert alert-warn">
        ${icon('alert')} <strong>Bảo mật:</strong> Tuyệt đối KHÔNG dán API key thật vào code hoặc GitHub Actions build của GitHub Pages public — mọi key nằm trong JS tĩnh đều bị người khác xem trộm và bị Google/Groq thu hồi ngay.
      </div></details>
    <details><summary>Quản lý dữ liệu Supabase &amp; bật Google Login</summary><ol>
        <li>Dữ liệu tiến độ của mọi học viên được lưu trong bảng <code>public.user_progress</code> trên dự án Supabase <code>on-tsa-web</code> (region Singapore, RLS khóa chặt theo <code>auth.uid() = user_id</code>).</li>
        <li>Đăng nhập bằng <strong>Email &amp; mật khẩu</strong> hoạt động ngay lập tức.</li>
        <li>Để bật thêm nút <strong>Đăng nhập Google qua Supabase</strong>:
          <ul>
            <li>Mở <a href="https://supabase.com/dashboard/project/pftyxqfwknyqaraxrcol/auth/providers" target="_blank" rel="noreferrer">Supabase → Authentication → Providers → Google</a> và bật <strong>Enabled</strong>.</li>
            <li>Dán Google OAuth Client ID (<code>637857727906-5g6c53q3h0fbcs1u38hqp92c2tb5rm2l.apps.googleusercontent.com</code>) và Client Secret lấy từ Google Cloud Console.</li>
            <li>Trong Google Cloud Console → <em>Authorized redirect URIs</em>, thêm: <code>https://pftyxqfwknyqaraxrcol.supabase.co/auth/v1/callback</code>.</li>
            <li>Trong Supabase → <em>URL Configuration</em>, đặt Site URL: <code>https://datqg0.github.io/on-tsa-web/</code> và thêm vào Redirect URLs.</li>
          </ul>
        </li>
      </ol></details>
    <details><summary>Đưa web lên mạng miễn phí</summary><p>Vì ÔnTSA.vn là web tĩnh thuần HTML/CSS/ES Modules (có sẵn file <code>.nojekyll</code>, không cần build), bạn có thể deploy trong chưa đầy 1 phút:</p>
      <ul>
        <li><strong>GitHub Pages (dễ nhất, giống it-cam-gpu):</strong> Vào repo GitHub → <strong>Settings</strong> → <strong>Pages</strong> → mục <em>Build and deployment</em> chọn <strong>Deploy from a branch</strong> → Branch <code>main</code> / folder <code>/ (root)</code> → <strong>Save</strong>. Sau ~1 phút mở link <code>https://&lt;username&gt;.github.io/&lt;repo&gt;/</code>.</li>
        <li><strong>Vercel:</strong> Vào <a href="https://vercel.com/new" target="_blank" rel="noreferrer">vercel.com/new</a> → Import repo → Framework Preset chọn <strong>Other</strong> → để trống Build Command &amp; Output Directory → bấm <strong>Deploy</strong>.</li>
        <li><strong>Netlify:</strong> Vào <a href="https://app.netlify.com/start" target="_blank" rel="noreferrer">app.netlify.com</a> → Import from Git → để trống Build Command, Publish directory điền <code>.</code> → <strong>Deploy</strong>.</li>
      </ul></details>
  </div>`;
}

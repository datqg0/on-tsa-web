# ÔnTSA.vn — Nền tảng ôn thi Đánh giá tư duy (TSA) từ gốc đến 90+

Ứng dụng web tĩnh **không cần bundler / `node_modules`** (HTML + CSS + ES Modules), thiết kế theo phong cách trực quan của Moon.vn, tích hợp:

- **12 chuyên đề · 39 bài giảng từ gốc đến nâng cao** bao phủ đủ 3 phần thi TSA của Đại học Bách Khoa Hà Nội:
  - **Tư duy Toán học** (40 câu · 60 phút · 40 điểm): `T01`–`T06`
  - **Tư duy Đọc hiểu** (20 câu · 30 phút · 20 điểm): `ĐH01`–`ĐH02`
  - **Tư duy Khoa học / Giải quyết vấn đề** (40 câu · 60 phút · 40 điểm): `KH01`–`KH04`
- **336 câu hỏi được sinh & kiểm chứng tự động bằng Python + SymPy** (`scripts/generate_and_validate_tsa.py`):
  - **3 đề thi thật Full 100 câu** (`TSA-01`, `TSA-02`, `TSA-03`) khóa giờ độc lập 3 phần (60' / 30' / 60')
  - **36 câu luyện nền tảng & chuyên sâu** (phối trộn năng lượng, so sánh mô hình L vs Q, cảm biến ghép cặp, đồng dư, Oxyz, xác suất...)
  - Đủ **5 dạng câu hỏi chuẩn TSA**: Chọn 1 đáp án (`mcq`), Điền số / phân số tối giản (`number`), Đúng / Sai phức hợp (`tf`), Kéo–thả / ghép ô (`drag`), Trích dẫn / số đoạn (`text`)
  - 100% câu hỏi có **giải thích chi tiết từng bước** + nút **Hỏi AI giải thích sâu hơn**
- **Phòng Tự luận AI (12 đề)** chấm theo Rubric 10 điểm bằng:
  - **Google Gemini API** (khuyên dùng, có Free Tier)
  - **Groq API** (tốc độ LPU cực nhanh, OpenAI-compatible)
  - **Kiro API** (OpenAI-compatible local gateway / proxy tùy chỉnh)
  - Kèm chế độ **chấm sơ bộ cục bộ** khi chưa nhập API Key
- **Lộ trình 1 năm (12 tháng · 52 tuần)** có ngày thi mục tiêu, đếm ngược, checkbox tiến độ & AI cá nhân hóa thời khóa biểu tuần
- **Đăng nhập Google thật (Google Identity Services)** + tài khoản nội bộ + chế độ khách + sao lưu/khôi phục JSON
- **Sổ tay câu sai**, biểu đồ xu hướng điểm Full TSA, cảnh báo chuyên đề yếu & bảng xếp hạng cục bộ

---

## Chạy cục bộ & Kiểm chứng đáp án

```powershell
npm start
# Mở http://127.0.0.1:4173/
```

Tái sinh và kiểm chứng toán học toàn bộ ngân hàng câu hỏi (yêu cầu Python + SymPy):

```powershell
npm run generate   # Sinh lại js/data/questionBank.js và kiểm tra bằng Python + SymPy
npm run validate   # Kiểm tra cả Python lẫn Node (self-check đúng/sai đủ 336 câu)
```

---

## Bật Đăng nhập Google (OAuth 2.0 Web Client ID)

1. Mở [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials).
2. Tạo Project mới → cấu hình **OAuth consent screen** (External).
3. Bấm **Create Credentials → OAuth client ID → Web application**.
4. Thêm vào **Authorized JavaScript origins**:
   - `http://127.0.0.1:4173`
   - `http://localhost:4173`
   - `https://<ten-github>.github.io` (hoặc domain Vercel/Netlify của bạn)
5. Dán Client ID vào trang **Cài đặt (`#/cai-dat`)** hoặc gán vào `defaultGoogleClientId` trong [`js/config.js`](./js/config.js) rồi push lên GitHub.

---

## Hướng dẫn Deploy miễn phí

### Cách 1: GitHub Pages (Nhanh nhất, 1 phút)
1. Vào repo trên GitHub → **Settings** → **Pages**.
2. Ở mục **Build and deployment**, chọn Source: **Deploy from a branch**.
3. Branch: `main`, Folder: `/ (root)` → bấm **Save**.
4. Đợi ~1 phút rồi truy cập `https://<username>.github.io/<repo-name>/`.

### Cách 2: Vercel
1. Vào [vercel.com/new](https://vercel.com/new) → chọn repo này → bấm **Import**.
2. **Framework Preset:** `Other` · **Build Command:** *(để trống)* · **Output Directory:** *(để trống)*.
3. Bấm **Deploy**.

### Cách 3: Netlify
1. Vào [app.netlify.com/start](https://app.netlify.com/start) → kết nối repo từ GitHub.
2. **Build command:** *(để trống)* · **Publish directory:** `.`.
3. Bấm **Deploy site**.

---

## Lưu ý bảo mật
- Không bao giờ dán API key thật (Gemini / Groq / Kiro) vào mã nguồn rồi push lên GitHub public.
- Tất cả API key người dùng nhập trên web chỉ được lưu riêng trong `localStorage` của trình duyệt người đó.
- Các file PDF tài liệu cục bộ đã được đưa vào `.gitignore` để tránh push nhầm lên repository.

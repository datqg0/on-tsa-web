# ÔnTSA: học và luyện thi Đánh giá tư duy (TSA)

Web tĩnh (HTML, CSS, ES Modules), không cần build. Dữ liệu học của từng người nằm trong trình duyệt của họ.

## Có gì trong web

- **Hôm nay**: danh sách việc nên làm trong ngày, tính từ câu đến hạn ôn, bài học kế tiếp và chuyên đề yếu nhất.
- **Lấy gốc (G01 đến G03)**: 12 bài học trước mọi bài khác. Mỗi bài 4 bước nhỏ, mỗi bước 5 câu, câu sai được hỏi lại đến khi đúng; cuối bài có 6 câu ôn lại. Mỗi bước có câu tự sinh để làm thêm không giới hạn. Em đã vững có thể bỏ phần này khỏi lịch.
- **39 bài học chính**: mỗi bài có 4 đến 6 mục lý thuyết, 3 dạng bài kèm lời giải mở từng bước, và vở bài tập ba mức (8 bài với Toán và Khoa học, một văn bản kèm 6 câu với Đọc hiểu). Tiến độ vở bài tập được lưu. 32 bài có thêm câu luyện tự sinh.
- **Phòng thi**: 2 đề sát thi (04, 05), 3 đề nền tảng, đề trộn theo ma trận, 3 bài kiểm tra nhanh, 1 bài đo đầu vào. Tự lưu bài đang làm.
- **Sổ lỗi**: câu sai quay lại sau 1, 3, 7, 16 ngày.
- **Lộ trình**: tự chia tuần theo đợt thi đã chọn, có nhịp chậm (tối đa 4 bài một tuần, mặc định) và nhịp vừa (7 bài).

## Sửa nội dung ở đâu

| Muốn sửa | Tệp |
|---|---|
| Lịch thi các đợt | `js/config.js`, danh sách `EXAM_ROUNDS` |
| Đề sát thi | `js/data/exams/tsa04.js`, `tsa05.js` (cú pháp trong `dsl.js`) |
| Đề nền tảng 01 đến 03 | `scripts/generate_and_validate_tsa.py`, rồi chạy `npm run generate` |
| Phần Lấy gốc | `js/data/goc/`, câu tự sinh trong `gen.js` |
| Giáo trình: lý thuyết, dạng bài, bài tập | `js/data/book/`, mỗi chuyên đề một tệp |
| Tóm tắt, công thức, ví dụ mở đầu | `js/data/lessons.js`, `js/data/lessonsPlus.js` |
| Câu luyện tự sinh | `js/data/generators.js` |

Thêm đề mới: chép `tsa05.js` thành `tsa06.js`, đổi mã `T5` thành `T6`, rồi thêm vào mảng `NEW` trong `js/data/bank.js` và một dòng trong `js/data/lessonMap.js`.

## Chạy và kiểm tra

```powershell
npm start          # mở http://127.0.0.1:4173/
npm run validate   # cần Python với sympy, numpy, scipy: tính lại đáp án, rồi kiểm tra cách chấm
```

---

## Lưu dữ liệu trên Supabase Postgres (đã bỏ Google Drive)

Toàn bộ tiến độ học, kết quả thi, sổ lỗi sai, lộ trình và lịch sử tự luận được lưu tại bảng `public.user_progress` trên dự án Supabase **`on-tsa-web`** (`ap-southeast-1`, bảo vệ bằng Row Level Security theo `auth.uid() = user_id`; vai trò `anon` bị khóa hoàn toàn). Schema SQL nằm tại [`supabase/migrations/20261228_create_user_progress_table.sql`](./supabase/migrations/20261228_create_user_progress_table.sql).

- **Email & mật khẩu:** hoạt động ngay trên `#/dang-nhap` và `#/dang-ky`.
- **Google Login qua Supabase (tùy chọn):** mở Supabase Dashboard → *Authentication → Providers → Google* → bật *Enabled*, dán Google Client ID & Client Secret, thêm `https://pftyxqfwknyqaraxrcol.supabase.co/auth/v1/callback` vào *Authorized redirect URIs* bên Google Cloud Console, và đặt *Site URL* trên Supabase thành `https://datqg0.github.io/on-tsa-web/`.
- **AI chấm bài miễn phí:** chạy qua Cloudflare Worker `https://on-tsa-ai-proxy.datqg0.workers.dev` (Workers AI `@cf/meta/llama-3.3-70b-instruct-fp8-fast`, không lộ API key). Có thể thêm secret `GEMINI_API_KEY` / `GROQ_API_KEY` / `KIRO_API_KEY` trên Cloudflare Dashboard để nâng cấp model bất cứ lúc nào.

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

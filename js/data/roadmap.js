// Lộ trình học, thực hành & thi thật TSA chi tiết trong 1 NĂM (12 tháng · 52 tuần)
// Từ mất gốc (0đ) -> Chinh phục 85–95+/100 điểm Đánh giá tư duy ĐHBK Hà Nội

export const ROADMAP_PHASES = [
  {
    id: 'p1',
    tag: 'Giai đoạn 1 · Tháng 1–3',
    title: 'Xây gốc vững & Vá lỗ hổng',
    target: 'Mục tiêu: 50 → 62 điểm',
    hours: '1.5 – 2 giờ / ngày',
    months: [
      {
        id: 'm1',
        num: 1,
        title: 'Tháng 1: Khởi động, Kiểm tra đầu vào & Gốc Đại số',
        goal: 'Hiểu rõ luật thi 3 phần khóa giờ, làm 1 bài test chẩn đoán lấy điểm nền và hoàn thành sạch T01 + đọc hiểu cốt lõi.',
        targetScore: '40–48 điểm (chẩn đoán)',
        weeks: [
          {
            id: 'm1-w1', week: 1, title: 'Khám phá cấu trúc TSA & Thi chẩn đoán',
            tasks: 'Đọc hướng dẫn cấu trúc 40/20/40. Làm thử phần Toán Đề TSA-01 để biết lỗ hổng. Lập sổ tay lỗi sai.',
            daily: '1.5h/ngày · T2–T6 học gốc, T7 làm mini-test, CN nghỉ/soát lỗi',
            links: [{ label: 'Hướng dẫn TSA', href: '#/huong-dan' }, { label: 'Thi thử Toán 60p', href: '#/thi/tsa-01?part=math' }],
          },
          {
            id: 'm1-w2', week: 2, title: 'T01 (Bài 1–2): Tỉ lệ, tốc độ & bất PT nguyên',
            tasks: 'Học T01 Bài 1–2. Luyện 20 câu T01 từ dễ đến trung bình, giải thích lại mỗi câu sai bằng lời.',
            daily: '1.5h/ngày · 45p lý thuyết + 45p bài tập',
            links: [{ label: 'T01 · Bài 1', href: '#/bai-hoc/t01/1' }, { label: 'Luyện T01', href: '#/luyen-tap?module=t01' }],
          },
          {
            id: 'm1-w3', week: 3, title: 'T01 (Bài 3–4): Đồng dư, ước chính phương & nền ĐH01',
            tasks: 'Hoàn thành T01 Bài 3–4 và ĐH01 Bài 1. Làm quen dạng Đúng/Sai phức hợp.',
            daily: '2h/ngày · Toán 70p + Đọc hiểu 50p',
            links: [{ label: 'T01 · Bài 3', href: '#/bai-hoc/t01/3' }, { label: 'ĐH01 · Bài 1', href: '#/bai-hoc/dh01/1' }],
          },
          {
            id: 'm1-w4', week: 4, title: 'Củng cố Tháng 1 & Chấm tự luận AI đầu tiên',
            tasks: 'Ôn lại toàn bộ câu sai tháng 1 trong Sổ lỗi sai. Viết 1 bài tự luận Toán giải trình để AI góp ý lập luận.',
            daily: '1.5h/ngày · Mini-test Đọc hiểu 30p',
            links: [{ label: 'Sổ lỗi sai', href: '#/luyen-tap?mode=wrong' }, { label: 'Tự luận AI', href: '#/tu-luan' }],
          },
        ],
      },
      {
        id: 'm2',
        num: 2,
        title: 'Tháng 2: Đọc đồ thị Khoa học & Nền tảng Hàm số',
        goal: 'Ăn chắc câu đồ thị tuyến tính y=mx+n, nội suy/ngoại suy (KH01) và làm chủ tập xác định, đơn điệu, cực trị (T02).',
        targetScore: '48–55 điểm',
        weeks: [
          {
            id: 'm2-w1', week: 5, title: 'KH01 (Bài 1–2): Đồ thị y=mx+n & tốc độ TB',
            tasks: 'Học KH01 Bài 1–2. Thực hành tính hệ số góc $m$, tung độ gốc $n$ không sai dấu.',
            daily: '2h/ngày',
            links: [{ label: 'KH01 · Bài 1', href: '#/bai-hoc/kh01/1' }, { label: 'Luyện KH01', href: '#/luyen-tap?module=kh01' }],
          },
          {
            id: 'm2-w2', week: 6, title: 'KH01 (Bài 3) & ĐH01 (Bài 2–3)',
            tasks: 'Phân biệt nội suy/ngoại suy, luyện điền cụm từ nguyên văn & phân biệt giả thuyết vs khẳng định.',
            daily: '2h/ngày',
            links: [{ label: 'KH01 · Bài 3', href: '#/bai-hoc/kh01/3' }, { label: 'ĐH01 · Bài 2', href: '#/bai-hoc/dh01/2' }],
          },
          {
            id: 'm2-w3', week: 7, title: 'T02 (Bài 1–2): TXĐ, cực trị & điểm uốn',
            tasks: 'Làm chủ quy tắc đạo hàm, tính điểm uốn $x_I=-b/(3a)$ và độ giảm giữa 2 cực trị.',
            daily: '2h/ngày',
            links: [{ label: 'T02 · Bài 1', href: '#/bai-hoc/t02/1' }, { label: 'T02 · Bài 2', href: '#/bai-hoc/t02/2' }],
          },
          {
            id: 'm2-w4', week: 8, title: 'Kiểm tra cuối Tháng 2: Mini-test Đọc hiểu + Khoa học',
            tasks: 'Làm phần Đọc hiểu (30p) Đề TSA-01 và rà soát toàn bộ câu KH01 trong ngân hàng.',
            daily: '1.5h/ngày',
            links: [{ label: 'Thi Đọc hiểu 30p', href: '#/thi/tsa-01?part=reading' }, { label: 'Báo cáo tiến độ', href: '#/bao-cao' }],
          },
        ],
      },
      {
        id: 'm3',
        num: 3,
        title: 'Tháng 3: Hoàn tất Hàm số, Nguyên hàm & Hình học phẳng',
        goal: 'Chốt gọn T02, T03 và nền tảng hình học phẳng T04. Thi thử tổng kết Giai đoạn 1.',
        targetScore: '55–62 điểm',
        weeks: [
          {
            id: 'm3-w1', week: 9, title: 'T02 (Bài 3–4): Tiệm cận, tiếp tuyến & tương giao',
            tasks: 'Luyện kỹ câu tiếp tuyến & đọc bảng biến thiên hàm hợp.',
            daily: '2h/ngày',
            links: [{ label: 'T02 · Bài 3', href: '#/bai-hoc/t02/3' }, { label: 'Luyện T02', href: '#/luyen-tap?module=t02' }],
          },
          {
            id: 'm3-w2', week: 10, title: 'T03 (Bài 1–3): Nguyên hàm, diện tích & quãng đường',
            tasks: 'Hoàn thành trọn bộ T03, đặc biệt nắm chắc bẫy độ dời vs quãng đường có dấu.',
            daily: '2h/ngày',
            links: [{ label: 'Chuyên đề T03', href: '#/chuyen-de/toan/t03' }, { label: 'Luyện T03', href: '#/luyen-tap?module=t03' }],
          },
          {
            id: 'm3-w3', week: 11, title: 'T04 (Bài 1–2): Phân giác, hình thang & chóp cụt',
            tasks: 'Nắm công thức tỉ số thể tích đồng dạng $k^3$ và đường song song đáy hình thang.',
            daily: '2h/ngày',
            links: [{ label: 'T04 · Bài 1', href: '#/bai-hoc/t04/1' }, { label: 'T04 · Bài 2', href: '#/bai-hoc/t04/2' }],
          },
          {
            id: 'm3-w4', week: 12, title: 'Mốc Giai đoạn 1: Full Đề TSA-01 (150 phút)',
            tasks: 'Chạy full 100 câu TSA-01 khóa giờ 3 phần lần đầu. Viết 1 bài tự luận phân tích lỗi sai & nhờ AI lập kế hoạch tháng 4–6.',
            daily: '2.5h cuối tuần · Soát đủ 100 lời giải',
            links: [{ label: 'Thi Full TSA-01', href: '#/thi/tsa-01' }, { label: 'Tự luận AI', href: '#/tu-luan' }],
          },
        ],
      },
    ],
  },
  {
    id: 'p2',
    tag: 'Giai đoạn 2 · Tháng 4–6',
    title: 'Nền tảng vững & Tư duy TSA',
    target: 'Mục tiêu: 62 → 75 điểm',
    hours: '2 – 2.5 giờ / ngày',
    months: [
      {
        id: 'm4',
        num: 4,
        title: 'Tháng 4: Không gian, Oxyz & Bảo toàn Khoa học',
        goal: 'Tối ưu tốc độ hình không gian Oxyz (T04) và thành thạo kế toán vật chất, phối trộn năng lượng (KH02).',
        targetScore: '62–66 điểm',
        weeks: [
          {
            id: 'm4-w1', week: 13, title: 'T04 (Bài 3): Trụ, nón, cầu, góc & khoảng cách',
            tasks: 'Luyện biến thiên $S_{\\text{tp}}$ hình trụ/cầu và dựng góc giữa cạnh bên/mặt phẳng.',
            daily: '2h/ngày',
            links: [{ label: 'T04 · Bài 3', href: '#/bai-hoc/t04/3' }, { label: 'Luyện T04', href: '#/luyen-tap?module=t04' }],
          },
          {
            id: 'm4-w2', week: 14, title: 'T04 (Bài 4): Mặt phẳng, đường thẳng, mặt cầu Oxyz',
            tasks: 'Tính thuần thục tích có hướng, khoảng cách điểm-mặt và nhận diện vectơ chỉ phương.',
            daily: '2h/ngày',
            links: [{ label: 'T04 · Bài 4', href: '#/bai-hoc/t04/4' }],
          },
          {
            id: 'm4-w3', week: 15, title: 'KH02 (Bài 1–2): Kế toán vật chất & phối trộn',
            tasks: 'Thành thạo công thức cân bằng vật chất và đường chéo phối trộn theo lượng nền.',
            daily: '2h/ngày',
            links: [{ label: 'KH02 · Bài 1', href: '#/bai-hoc/kh02/1' }, { label: 'KH02 · Bài 2', href: '#/bai-hoc/kh02/2' }],
          },
          {
            id: 'm4-w4', week: 16, title: 'KH02 (Bài 3) + Chữa sâu câu Oxyz & Tự luận Khoa học',
            tasks: 'Làm bài tập ghép cặp thiết bị đo $d = B - A$ và nộp 1 bài phản biện thí nghiệm cho AI chấm.',
            daily: '2h/ngày',
            links: [{ label: 'KH02 · Bài 3', href: '#/bai-hoc/kh02/3' }, { label: 'Tự luận AI', href: '#/tu-luan' }],
          },
        ],
      },
      {
        id: 'm5',
        num: 5,
        title: 'Tháng 5: Mũ, Lôgarit, Dãy số & Lượng giác',
        goal: 'Chinh phục trọn vẹn T05 và bắt đầu nâng cấp kỹ năng đọc hiểu lập luận sâu (ĐH02).',
        targetScore: '66–70 điểm',
        weeks: [
          {
            id: 'm5-w1', week: 17, title: 'T05 (Bài 1): Lũy thừa, lôgarit & tăng trưởng mũ',
            tasks: 'Luyện biến đổi nhanh loga & đổi đơn vị mô hình tăng trưởng vi khuẩn.',
            daily: '2h/ngày',
            links: [{ label: 'T05 · Bài 1', href: '#/bai-hoc/t05/1' }, { label: 'Luyện T05', href: '#/luyen-tap?module=t05' }],
          },
          {
            id: 'm5-w2', week: 18, title: 'T05 (Bài 2): CSC, CSN & dãy truy hồi',
            tasks: 'Luyện cả dãy truy hồi bậc nhất lẫn dãy tuần hoàn chu kỳ 6.',
            daily: '2h/ngày',
            links: [{ label: 'T05 · Bài 2', href: '#/bai-hoc/t05/2' }],
          },
          {
            id: 'm5-w3', week: 19, title: 'T05 (Bài 3): Lượng giác & mô hình thủy triều',
            tasks: 'Làm quen câu thực tế lượng giác và kiểm tra nghiệm trong đoạn giới hạn.',
            daily: '2h/ngày',
            links: [{ label: 'T05 · Bài 3', href: '#/bai-hoc/t05/3' }],
          },
          {
            id: 'm5-w4', week: 20, title: 'ĐH02 (Bài 1): Giới hạn mô hình tinh giản & Mini-test',
            tasks: 'Hoàn thành ĐH02 Bài 1 và làm phần Đọc hiểu Đề TSA-02 bấm đúng 30 phút.',
            daily: '2h/ngày',
            links: [{ label: 'ĐH02 · Bài 1', href: '#/bai-hoc/dh02/1' }, { label: 'Thi Đọc hiểu TSA-02', href: '#/thi/tsa-02?part=reading' }],
          },
        ],
      },
      {
        id: 'm6',
        num: 6,
        title: 'Tháng 6: Thiết kế thí nghiệm 2×2 & Đánh giá giữa năm',
        goal: 'Làm chủ KH03 (bảng 2×2, tối ưu lợi ích-chi phí, biến nhiễu) và thi thử tổng kết giữa lộ trình.',
        targetScore: '70–75 điểm',
        weeks: [
          {
            id: 'm6-w1', week: 21, title: 'KH03 (Bài 1): Thí nghiệm 2×2 & hiệu ứng tương tác',
            tasks: 'Tính nhanh hiệu ứng riêng, dự báo cộng gộp và phần vượt tương tác.',
            daily: '2.5h/ngày',
            links: [{ label: 'KH03 · Bài 1', href: '#/bai-hoc/kh03/1' }, { label: 'Luyện KH03', href: '#/luyen-tap?module=kh03' }],
          },
          {
            id: 'm6-w2', week: 22, title: 'KH03 (Bài 2–3): Pareto, chi phí biên & biến nhiễu',
            tasks: 'Phân biệt phương án bị trội, đối chứng & cách khử sai số hệ thống.',
            daily: '2.5h/ngày',
            links: [{ label: 'KH03 · Bài 2', href: '#/bai-hoc/kh03/2' }, { label: 'KH03 · Bài 3', href: '#/bai-hoc/kh03/3' }],
          },
          {
            id: 'm6-w3', week: 23, title: 'Ôn tập chéo Toàn bộ Toán + KH + Tự luận',
            tasks: 'Dọn sạch Sổ lỗi sai về dưới 10 câu. Nộp 2 bài tự luận (1 Nghị luận ĐH + 1 Khoa học).',
            daily: '2.5h/ngày',
            links: [{ label: 'Sổ lỗi sai', href: '#/luyen-tap?mode=wrong' }, { label: 'Tự luận AI', href: '#/tu-luan' }],
          },
          {
            id: 'm6-w4', week: 24, title: 'Mốc Giữa Năm: Full Đề TSA-02 (150 phút)',
            tasks: 'Thi thật đủ 100 câu TSA-02. So sánh điểm từng phần với tháng 3 trên trang Báo cáo.',
            daily: '3h cuối tuần',
            links: [{ label: 'Thi Full TSA-02', href: '#/thi/tsa-02' }, { label: 'Xem biểu đồ', href: '#/bao-cao' }],
          },
        ],
      },
    ],
  },
  {
    id: 'p3',
    tag: 'Giai đoạn 3 · Tháng 7–9',
    title: 'Tăng tốc chuyên sâu & Vận dụng cao',
    target: 'Mục tiêu: 75 → 85 điểm',
    hours: '2.5 – 3 giờ / ngày',
    months: [
      {
        id: 'm7',
        num: 7,
        title: 'Tháng 7: Tổ hợp, Xác suất Bayes & Thống kê nâng cao',
        goal: 'Làm chủ chuyên đề phân hóa mạnh nhất phần Toán (T06) để vượt ngưỡng 32+/40 điểm Toán.',
        targetScore: '74–78 điểm',
        weeks: [
          {
            id: 'm7-w1', week: 25, title: 'T06 (Bài 1): Chuỗi ràng buộc & đường đi trên lưới',
            tasks: 'Thành thạo tổ hợp cơ bản, đường đi qua/tránh điểm cố định trên lưới tọa độ.',
            daily: '2.5h/ngày',
            links: [{ label: 'T06 · Bài 1', href: '#/bai-hoc/t06/1' }, { label: 'Luyện T06', href: '#/luyen-tap?module=t06' }],
          },
          {
            id: 'm7-w2', week: 26, title: 'T06 (Bài 2): Xác suất có điều kiện & Bayes',
            tasks: 'Phân biệt chính xác $P(A\\mid B)$ với $P(A\\cap B)$, giải gọn bài toán chọn giỏ/kiểm định.',
            daily: '2.5h/ngày',
            links: [{ label: 'T06 · Bài 2', href: '#/bai-hoc/t06/2' }],
          },
          {
            id: 'm7-w3', week: 27, title: 'T06 (Bài 3): Thống kê ghép nhóm, tứ phân vị & phương sai',
            tasks: 'Ghi nhớ thuộc lòng bẫy mốt & phép biến đổi $y=ax+b$ đối với phương sai.',
            daily: '2.5h/ngày',
            links: [{ label: 'T06 · Bài 3', href: '#/bai-hoc/t06/3' }],
          },
          {
            id: 'm7-w4', week: 28, title: 'Thi chuyên sâu phần Toán 60 phút',
            tasks: 'Chạy riêng phần Toán TSA-02 và TSA-03 dưới áp lực 90 giây/câu, đặt mục tiêu ≥ 30/40 câu.',
            daily: '2.5h/ngày',
            links: [{ label: 'Toán TSA-03 (60p)', href: '#/thi/tsa-03?part=math' }],
          },
        ],
      },
      {
        id: 'm8',
        num: 8,
        title: 'Tháng 8: Ma trận nhầm lẫn, Phân tầng & So sánh mô hình',
        goal: 'Chốt gọn toàn bộ chuyên đề Khoa học KH04 — vùng điểm phân hóa cao 32–38/40.',
        targetScore: '78–82 điểm',
        weeks: [
          {
            id: 'm8-w1', week: 29, title: 'KH04 (Bài 1): Ma trận nhầm lẫn & đánh đổi ngưỡng',
            tasks: 'Luyện tính nhanh TP/FN/FP/TN, độ nhạy và độ chính xác dương không nhầm mẫu số.',
            daily: '2.5h/ngày',
            links: [{ label: 'KH04 · Bài 1', href: '#/bai-hoc/kh04/1' }, { label: 'Luyện KH04', href: '#/luyen-tap?module=kh04' }],
          },
          {
            id: 'm8-w2', week: 30, title: 'KH04 (Bài 2): Lấy mẫu phân tầng có trọng số',
            tasks: 'Tính ước lượng từng tầng, tổng toàn bộ và độ nhạy khi phát hiện thêm 1 mẫu dương.',
            daily: '2.5h/ngày',
            links: [{ label: 'KH04 · Bài 2', href: '#/bai-hoc/kh04/2' }],
          },
          {
            id: 'm8-w3', week: 31, title: 'KH04 (Bài 3): So sánh mô hình L vs Q & thiết kế mốc đo',
            tasks: 'Xác định sai lệch tuyệt đối MAE và chọn mốc thử phân tách hai mô hình tối đa.',
            daily: '2.5h/ngày',
            links: [{ label: 'KH04 · Bài 3', href: '#/bai-hoc/kh04/3' }],
          },
          {
            id: 'm8-w4', week: 32, title: 'Thi riêng Khoa học 60 phút & Tự luận phản biện',
            tasks: 'Thi Khoa học Đề TSA-03 (60p) mục tiêu ≥ 32/40 câu + nộp 2 bài tự luận phân tích dữ liệu.',
            daily: '2.5h/ngày',
            links: [{ label: 'Khoa học TSA-03 (60p)', href: '#/thi/tsa-03?part=science' }, { label: 'Tự luận AI', href: '#/tu-luan' }],
          },
        ],
      },
      {
        id: 'm9',
        num: 9,
        title: 'Tháng 9: Đọc hiểu nâng cao 18+/20 & Tối ưu tốc độ',
        goal: 'Hoàn tất 100% 39 bài học (12/12 chuyên đề) và nâng tốc độ xử lý câu khó lên chuẩn phòng thi.',
        targetScore: '80–85 điểm',
        weeks: [
          {
            id: 'm9-w1', week: 33, title: 'ĐH02 (Bài 2–3): Bằng chứng đối chứng & đọc nhanh',
            tasks: 'Luyện bấm giờ 12 phút/văn bản để chừa 6 phút rà lại toàn bộ câu Đúng/Sai & ghép ô.',
            daily: '2.5h/ngày',
            links: [{ label: 'ĐH02 · Bài 2', href: '#/bai-hoc/dh02/2' }, { label: 'ĐH02 · Bài 3', href: '#/bai-hoc/dh02/3' }],
          },
          {
            id: 'm9-w2', week: 34, title: 'Chiến thuật kéo–thả & bẫy câu phức hợp',
            tasks: 'Ôn lại toàn bộ câu loại Đúng/Sai (tf) và Kéo–thả (drag) trong phần Luyện tập tăng cường.',
            daily: '2.5h/ngày',
            links: [{ label: 'Luyện câu Đúng/Sai', href: '#/luyen-tap?type=tf' }, { label: 'Luyện Kéo thả', href: '#/luyen-tap?type=drag' }],
          },
          {
            id: 'm9-w3', week: 35, title: 'Làm sạch toàn bộ Sổ lỗi sai & luyện VDC Toán',
            tasks: 'Dùng nút "Hỏi AI giải thích sâu" cho 5 câu khó nhất từng làm sai để nắm thêm cách giải nhanh.',
            daily: '3h/ngày',
            links: [{ label: 'Sổ lỗi sai', href: '#/luyen-tap?mode=wrong' }],
          },
          {
            id: 'm9-w4', week: 36, title: 'Mốc Giai đoạn 3: Full Đề TSA-03 (150 phút)',
            tasks: 'Thi full 100 câu TSA-03 nghiêm túc như phòng thi thật. Đánh giá tỉ lệ hoàn thành 3 phần đúng giờ.',
            daily: '3h cuối tuần',
            links: [{ label: 'Thi Full TSA-03', href: '#/thi/tsa-03' }],
          },
        ],
      },
    ],
  },
  {
    id: 'p4',
    tag: 'Giai đoạn 4 · Tháng 10–12',
    title: 'Thực chiến đề chuẩn & Về đích 90+',
    target: 'Mục tiêu: 85 → 95+ điểm',
    hours: '2.5 – 3.5 giờ / ngày',
    months: [
      {
        id: 'm10',
        num: 10,
        title: 'Tháng 10: Luyện đề cường độ cao & Tối ưu phân bổ giờ',
        goal: 'Rèn phản xạ "bỏ qua câu 3 phút, quay lại sau", không để kẹt giờ ở câu khó phần Toán & Khoa học.',
        targetScore: '83–88 điểm',
        weeks: [
          {
            id: 'm10-w1', week: 37, title: 'Chiến thuật 2 vòng làm bài phần Toán',
            tasks: 'Vòng 1 (35p): ăn trọn 28–30 câu dễ/TB. Vòng 2 (25p): xử lý 10 câu phân hóa.',
            daily: '3h/ngày',
            links: [{ label: 'Toán 60p TSA-01', href: '#/thi/tsa-01?part=math' }],
          },
          {
            id: 'm10-w2', week: 38, title: 'Tăng tốc Khoa học 5 hồ sơ / 60 phút (11p/hồ sơ)',
            tasks: 'Đọc bảng số liệu trước khi đọc hết lời dẫn, tô nhanh 8 câu trong 11 phút.',
            daily: '3h/ngày',
            links: [{ label: 'Khoa học 60p TSA-02', href: '#/thi/tsa-02?part=science' }],
          },
          {
            id: 'm10-w3', week: 39, title: 'Đọc hiểu hoàn hảo + 2 bài Tự luận nâng cao',
            tasks: 'Thi lại phần Đọc hiểu nâng ngưỡng 19–20/20. Nộp 2 đề tự luận nâng cao cho AI chấm 9+.',
            daily: '2.5h/ngày',
            links: [{ label: 'Đọc hiểu 30p', href: '#/thi/tsa-03?part=reading' }, { label: 'Tự luận AI', href: '#/tu-luan' }],
          },
          {
            id: 'm10-w4', week: 40, title: 'Luyện từ PDF bổ sung trong máy + Chấm đối chiếu',
            tasks: 'Bấm giờ làm thêm đề trong bộ tài liệu PDF bạn có, tự ghi lại lỗi tính toán và phản biện cùng AI.',
            daily: '3h/ngày',
            links: [{ label: 'Luyện tổng hợp', href: '#/luyen-tap' }],
          },
        ],
      },
      {
        id: 'm11',
        num: 11,
        title: 'Tháng 11: Vá triệt để điểm yếu & Chạy đề song song',
        goal: 'Dựa trên biểu đồ Báo cáo, dồn 70% thời lượng vào 2 chuyên đề có tỉ lệ đúng thấp nhất.',
        targetScore: '86–91 điểm',
        weeks: [
          {
            id: 'm11-w1', week: 41, title: 'Phẫu thuật chuyên đề yếu #1',
            tasks: 'Xem Báo cáo → chọn chuyên đề đỏ nhất → học lại lý thuyết gốc + làm sạch câu sai.',
            daily: '2.5h/ngày',
            links: [{ label: 'Xem điểm yếu', href: '#/bao-cao' }],
          },
          {
            id: 'm11-w2', week: 42, title: 'Phẫu thuật chuyên đề yếu #2',
            tasks: 'Luyện lại chuyên đề yếu thứ hai, đảm bảo tỉ lệ đúng vượt mốc 85%.',
            daily: '2.5h/ngày',
            links: [{ label: 'Luyện tập', href: '#/luyen-tap' }],
          },
          {
            id: 'm11-w3', week: 43, title: 'Thi thử áp lực liên hoàn (Full 150p không nghỉ)',
            tasks: 'Chọn đúng khung giờ thi thật sáng (7h45–10h15) để cơ thể quen nhịp tập trung sâu.',
            daily: '3h/ngày',
            links: [{ label: 'Thi lại TSA-02', href: '#/thi/tsa-02' }],
          },
          {
            id: 'm11-w4', week: 44, title: 'Tổng duyệt công thức & bẫy đề TSA',
            tasks: 'Viết lại 1 trang A4 "Cheat sheet cá nhân": công thức hay quên + lỗi ngu đã từng dính.',
            daily: '2h/ngày',
            links: [{ label: 'Tất cả chuyên đề', href: '#/' }],
          },
        ],
      },
      {
        id: 'm12',
        num: 12,
        title: 'Tháng 12: Mô phỏng phòng thi thật & Giữ phong độ đỉnh',
        goal: 'Ổn định tâm lý, ngủ đủ giấc, giữ tốc độ phản xạ chuẩn xác để bước vào kỳ thi TSA tự tin nhất.',
        targetScore: '88–95+ điểm',
        weeks: [
          {
            id: 'm12-w1', week: 45, title: 'Mock Exam #1: Đúng giờ sáng như thi thật',
            tasks: 'Không dùng nháp điện tử, ngồi bàn yên tĩnh, chỉ dùng máy tính bỏ túi theo quy chế.',
            daily: '2.5h/ngày',
            links: [{ label: 'Full TSA-01', href: '#/thi/tsa-01' }],
          },
          {
            id: 'm12-w2', week: 46, title: 'Mock Exam #2 & Soát 100 câu không sót',
            tasks: 'Tập trung rà lỗi bất cẩn: dấu trừ, đơn vị, đọc sót "không", đảo cận tích phân.',
            daily: '2.5h/ngày',
            links: [{ label: 'Full TSA-02', href: '#/thi/tsa-02' }],
          },
          {
            id: 'm12-w3', week: 47, title: 'Mock Exam #3 & Chốt toàn bộ Sổ lỗi sai',
            tasks: 'Hoàn tất Mock cuối cùng. Xuất file sao lưu dữ liệu học tập làm kỷ niệm hành trình 1 năm.',
            daily: '2h/ngày',
            links: [{ label: 'Full TSA-03', href: '#/thi/tsa-03' }, { label: 'Xuất tiến độ', href: '#/cai-dat' }],
          },
          {
            id: 'm12-w4', week: 48, title: 'Tuần nhẹ nhàng trước giờ G: Ôn công thức & tâm lý',
            tasks: 'Giảm cường độ còn 1h/ngày, đọc nhẹ tóm tắt 12 chuyên đề. Kiểm tra giấy tờ, ngủ sớm trước ngày thi.',
            daily: '1h/ngày nhẹ nhàng',
            links: [{ label: 'Báo cáo tổng kết', href: '#/bao-cao' }],
          },
          {
            id: 'm12-w5', week: 49, title: 'Ghi chú ôn đợt bổ sung 1 (Tuần 49)',
            tasks: 'Nếu đăng ký thi nhiều đợt TSA, dành tuần này chữa lại đề đợt 1 và giữ nhịp 30 câu/ngày.',
            daily: '1.5h/ngày',
            links: [{ label: 'Luyện tập nhanh', href: '#/luyen-tap' }],
          },
          {
            id: 'm12-w6', week: 50, title: 'Ghi chú ôn đợt bổ sung 2 (Tuần 50)',
            tasks: 'Nâng điểm phần yếu nhất từ đợt thi trước (thường là tốc độ Toán hoặc đọc kỹ câu Đ/S).',
            daily: '1.5h/ngày',
            links: [{ label: 'Sổ lỗi sai', href: '#/luyen-tap?mode=wrong' }],
          },
          {
            id: 'm12-w7', week: 51, title: 'Ghi chú ôn đợt bổ sung 3 (Tuần 51)',
            tasks: 'Thi 1 full đề duy nhất mô phỏng áp lực phòng thi, tuyệt đối không thức khuya.',
            daily: '2h/ngày',
            links: [{ label: 'Phòng thi thật', href: '#/phong-thi' }],
          },
          {
            id: 'm12-w8', week: 52, title: 'Về đích (Tuần 52) — Sẵn sàng chinh phục ĐHBKHN!',
            tasks: 'Xem lại tờ ghi chú A4 cuối cùng, ăn uống nghỉ ngơi tốt và giữ sự tỉnh táo cao nhất!',
            daily: 'Nghỉ ngơi chủ động',
            links: [{ label: 'Xem bảng thành tích', href: '#/bao-cao' }],
          },
        ],
      },
    ],
  },
];

export function getAllRoadmapWeeks() {
  return ROADMAP_PHASES.flatMap((p) => p.months.flatMap((m) => m.weeks));
}

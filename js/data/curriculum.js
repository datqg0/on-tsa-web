// Cấu trúc chương trình Ôn TSA từ gốc đến 90+
// Bám sát 3 phần thi chính thức của ĐHBK Hà Nội:
//   1. Tư duy Toán học: 40 câu · 60 phút · 40 điểm
//   2. Tư duy Đọc hiểu: 20 câu · 30 phút · 20 điểm
//   3. Tư duy Khoa học / GQVĐ: 40 câu · 60 phút · 40 điểm

export const SECTIONS = [
  { id: 'toan', label: 'Tư duy Toán học', short: 'Toán học', points: 40, minutes: 60, questions: 40, color: 'blue' },
  { id: 'doc-hieu', label: 'Tư duy Đọc hiểu', short: 'Đọc hiểu', points: 20, minutes: 30, questions: 20, color: 'green' },
  { id: 'khoa-hoc', label: 'Tư duy Khoa học', short: 'Khoa học', points: 40, minutes: 60, questions: 40, color: 'orange' },
];

export const LEVELS = [
  { id: 'all', label: 'Mọi cấp độ' },
  { id: 'goc', label: 'Từ gốc (0–55đ)' },
  { id: 'coban', label: 'Nền tảng (55–75đ)' },
  { id: 'nangcao', label: 'Tăng tốc (75–85đ)' },
  { id: 'vip', label: 'Chinh phục 90+' },
];

export const MODULES = [
  // ===== LẤY GỐC (học chậm, từng bước nhỏ) =====
  {
    id: 'g01', code: 'G01', section: 'toan', level: 'goc', levelLabel: 'LẤY GỐC', icon: 'math',
    title: 'Số và phép tính',
    desc: 'Số âm, phân số, phần trăm, đổi đơn vị, luỹ thừa và căn. Tính chắc tay trước khi học tiếp.',
    hours: '6 giờ', target: 'Không còn mất điểm vì sai dấu, sai phân số, sai đơn vị',
    lessons: [
      { n: 1, title: 'Số âm và thứ tự phép tính', time: '60 phút' },
      { n: 2, title: 'Phân số', time: '70 phút' },
      { n: 3, title: 'Tỉ số, phần trăm và đổi đơn vị', time: '70 phút' },
      { n: 4, title: 'Luỹ thừa và căn bậc hai', time: '60 phút' },
    ],
  },
  {
    id: 'g02', code: 'G02', section: 'toan', level: 'goc', levelLabel: 'LẤY GỐC', icon: 'math',
    title: 'Chữ và phương trình',
    desc: 'Thu gọn biểu thức, giải phương trình bậc nhất, bậc hai, bất phương trình, và dịch đề bằng lời thành phương trình.',
    hours: '8 giờ', target: 'Tự lập và giải được phương trình của một bài toán đố',
    lessons: [
      { n: 1, title: 'Biểu thức có chữ', time: '60 phút' },
      { n: 2, title: 'Phương trình bậc nhất và hệ phương trình', time: '70 phút' },
      { n: 3, title: 'Đọc đề bằng lời, lập phương trình', time: '90 phút' },
      { n: 4, title: 'Hằng đẳng thức và phương trình bậc hai', time: '90 phút' },
      { n: 5, title: 'Bất phương trình và trục số', time: '70 phút' },
    ],
  },
  {
    id: 'g03', code: 'G03', section: 'toan', level: 'goc', levelLabel: 'LẤY GỐC', icon: 'math',
    title: 'Đồ thị, hình và số liệu',
    desc: 'Toạ độ, đường thẳng, parabol, hình học căn bản, đọc bảng và biểu đồ. Bài cuối là gốc của phần Khoa học.',
    hours: '5 giờ', target: 'Đọc được mọi đồ thị và bảng số liệu trong đề',
    lessons: [
      { n: 1, title: 'Toạ độ, hàm số và đồ thị', time: '80 phút' },
      { n: 2, title: 'Hình học căn bản', time: '80 phút' },
      { n: 3, title: 'Đọc bảng, biểu đồ và thí nghiệm', time: '70 phút' },
    ],
  },
  // ===== TƯ DUY TOÁN HỌC (6 chuyên đề) =====
  {
    id: 't01',
    code: 'T01',
    section: 'toan',
    level: 'goc',
    levelLabel: 'TỪ GỐC',
    poster: 'poster-math',
    icon: 'math',
    title: 'Đại số & Số học',
    desc: 'Xây lại toàn bộ gốc rễ: phân số, tỉ lệ bản đồ, tốc độ trung bình, phương trình/bất PT bậc 1–2, lũy thừa, chia hết, số dư đồng dư và quy luật dãy số.',
    hours: '14 giờ',
    target: 'Giành trọn 10–12 câu dễ & trung bình đầu phần Toán',
    lessons: [
      { n: 1, title: 'Tỉ số, tỉ lệ bản đồ & tốc độ trung bình', time: '45 phút' },
      { n: 2, title: 'Phương trình, bất phương trình & đếm nghiệm nguyên', time: '50 phút' },
      { n: 3, title: 'Chia hết, số dư đồng dư & chữ số tận cùng', time: '60 phút' },
      { n: 4, title: 'Ước dương, số chính phương & bài toán mô hình hóa', time: '50 phút' },
    ],
  },
  {
    id: 't02',
    code: 'T02',
    section: 'toan',
    level: 'coban',
    levelLabel: 'CƠ BẢN → KHÁ',
    poster: 'poster-math',
    icon: 'function',
    title: 'Hàm số, Đạo hàm & Tối ưu',
    desc: 'Đọc bảng biến thiên, đơn điệu, cực trị, điểm uốn bậc 3, tâm đối xứng phân thức, tiếp tuyến, liên tục tại điểm và tối ưu thực tế.',
    hours: '16 giờ',
    target: 'Không sai câu đồ thị & làm nhanh câu tham số m',
    lessons: [
      { n: 1, title: 'Tập xác định, tính chẵn lẻ & giới hạn liên tục', time: '50 phút' },
      { n: 2, title: 'Đơn điệu, cực trị, điểm uốn & độ giảm giữa cực trị', time: '60 phút' },
      { n: 3, title: 'Tiệm cận, tâm đối xứng & tiếp tuyến đồ thị', time: '55 phút' },
      { n: 4, title: 'Tương giao, bảng biến thiên & cực trị hàm hợp', time: '65 phút' },
    ],
  },
  {
    id: 't03',
    code: 'T03',
    section: 'toan',
    level: 'coban',
    levelLabel: 'CƠ BẢN → KHÁ',
    poster: 'poster-math',
    icon: 'integral',
    title: 'Nguyên hàm, Tích phân & Chuyển động',
    desc: 'Họ nguyên hàm cơ bản, tính chất tuyến tính, tích phân hàm rẽ nhánh, diện tích miền kín, giá trị trung bình hàm số và quãng đường từ vận tốc có dấu.',
    hours: '12 giờ',
    target: 'Xử lý chuẩn 100% bẫy dấu âm khi tính quãng đường & diện tích',
    lessons: [
      { n: 1, title: 'Nguyên hàm cơ bản & tính chất tích phân', time: '45 phút' },
      { n: 2, title: 'Diện tích miền kín & giá trị trung bình của hàm số', time: '55 phút' },
      { n: 3, title: 'Bài toán chuyển động: Độ dời vs Quãng đường đi được', time: '50 phút' },
    ],
  },
  {
    id: 't04',
    code: 'T04',
    section: 'toan',
    level: 'nangcao',
    levelLabel: 'NỀN TẢNG → NÂNG CAO',
    poster: 'poster-adv',
    icon: 'geometry',
    title: 'Hình học phẳng, Không gian & Oxyz',
    desc: 'Phân giác, định lý cosin, hình thang cắt ngang, hình quạt; lăng trụ, hình chóp cắt tỉ lệ thể tích, hình trụ/cầu; vectơ, mặt phẳng, đường thẳng & mặt cầu Oxyz.',
    hours: '18 giờ',
    target: 'Thành thạo công thức tỉ số thể tích & tọa độ hóa nhanh',
    lessons: [
      { n: 1, title: 'Hình học phẳng TSA: Phân giác, hình thang, hình quạt & đường tròn', time: '55 phút' },
      { n: 2, title: 'Khối đa diện, hình chóp cụt & tỉ lệ thể tích đồng dạng', time: '60 phút' },
      { n: 3, title: 'Góc, khoảng cách & khối tròn xoay (trụ, nón, cầu)', time: '60 phút' },
      { n: 4, title: 'Tọa độ Oxyz: Vectơ, mặt phẳng, đường thẳng & mặt cầu', time: '65 phút' },
    ],
  },
  {
    id: 't05',
    code: 'T05',
    section: 'toan',
    level: 'nangcao',
    levelLabel: 'NỀN TẢNG → NÂNG CAO',
    poster: 'poster-math',
    icon: 'exp',
    title: 'Mũ, Lôgarit, Dãy số & Lượng giác',
    desc: 'Biến đổi lũy thừa/lôgarit, mô hình tăng trưởng vi khuẩn, cấp số cộng/nhân, dãy truy hồi tuyến tính/tuần hoàn, phương trình và bài toán thủy triều lượng giác.',
    hours: '15 giờ',
    target: 'Giải nhanh các bài toán thực tế tăng trưởng & chu kỳ',
    lessons: [
      { n: 1, title: 'Lũy thừa, lôgarit & mô hình tăng trưởng mũ', time: '55 phút' },
      { n: 2, title: 'Cấp số cộng, cấp số nhân & dãy truy hồi', time: '55 phút' },
      { n: 3, title: 'Lượng giác, công thức cộng & mô hình dao động chu kỳ', time: '55 phút' },
    ],
  },
  {
    id: 't06',
    code: 'T06',
    section: 'toan',
    level: 'vip',
    levelLabel: 'CHINH PHỤC 90+',
    poster: 'poster-adv',
    icon: 'dice',
    title: 'Tổ hợp, Xác suất & Thống kê',
    desc: 'Quy tắc đếm, chuỗi có điều kiện, đường đi trên lưới qua điểm bắt buộc, xác suất có điều kiện/Bayes, bảng tần số, ghép nhóm, tứ phân vị, phương sai biến đổi tuyến tính.',
    hours: '16 giờ',
    target: 'Phân hóa nhóm 85–95+ điểm trong phần Toán TSA',
    lessons: [
      { n: 1, title: 'Quy tắc đếm, chuỗi ràng buộc & đường đi trên lưới', time: '60 phút' },
      { n: 2, title: 'Xác suất cổ điển, biến cố đối, có điều kiện & Bayes', time: '65 phút' },
      { n: 3, title: 'Thống kê: Trung bình, mốt, trung vị, tứ phân vị & phương sai', time: '55 phút' },
    ],
  },

  // ===== TƯ DUY ĐỌC HIỂU (2 chuyên đề) =====
  {
    id: 'dh01',
    code: 'ĐH01',
    section: 'doc-hieu',
    level: 'goc',
    levelLabel: 'TỪ GỐC → CƠ BẢN',
    poster: 'poster-reading',
    icon: 'book',
    title: 'Kỹ năng đọc hiểu cốt lõi',
    desc: 'Phương pháp đọc quét định vị 30 phút/20 câu, gắn nhãn vai trò từng đoạn [1]–[4], điền cụm từ chính xác từ văn bản và xử lý câu Đúng/Sai không suy diễn.',
    hours: '10 giờ',
    target: 'Đọc nhanh, không mất điểm ngớ ngẩn câu trích xuất thông tin',
    lessons: [
      { n: 1, title: 'Chiến thuật 30 phút & kỹ thuật gắn nhãn vai trò đoạn văn', time: '40 phút' },
      { n: 2, title: 'Điền cụm từ ngữ cảnh & bẫy câu đối chiếu Đúng/Sai', time: '45 phút' },
      { n: 3, title: 'Phân biệt dữ kiện trực tiếp, giả thuyết & điều kiện xác nhận', time: '45 phút' },
    ],
  },
  {
    id: 'dh02',
    code: 'ĐH02',
    section: 'doc-hieu',
    level: 'vip',
    levelLabel: 'CHINH PHỤC 90+',
    poster: 'poster-reading',
    icon: 'searchText',
    title: 'Phân tích lập luận & Văn bản khoa học',
    desc: 'Tách lớp mô hình tinh giản vs thực tế, nhận diện giới hạn phương pháp đo/ảnh/bản đồ, chọn bằng chứng kiểm chứng trực tiếp và phản biện suy luận sai.',
    hours: '12 giờ',
    target: 'Chạm mốc 17–20/20 điểm phần Tư duy Đọc hiểu',
    lessons: [
      { n: 1, title: 'Tách lớp thông tin & đánh giá giới hạn của mô hình tinh giản', time: '50 phút' },
      { n: 2, title: 'Tìm dữ liệu kiểm chứng trực tiếp & bác bỏ kết luận vội vàng', time: '50 phút' },
      { n: 3, title: 'Luyện đọc nhanh văn bản khoa học – lịch sử – công nghệ', time: '55 phút' },
    ],
  },

  // ===== TƯ DUY KHOA HỌC / GQVĐ (4 chuyên đề) =====
  {
    id: 'kh01',
    code: 'KH01',
    section: 'khoa-hoc',
    level: 'goc',
    levelLabel: 'TỪ GỐC → CƠ BẢN',
    poster: 'poster-science',
    icon: 'chart',
    title: 'Đồ thị, Nội suy & Ngoại suy thực nghiệm',
    desc: 'Làm chủ quan hệ tuyến tính y = mx + n từ bảng số liệu, tốc độ trung bình trên từng khoảng, quy đổi sai số đo và ranh giới nội suy – ngoại suy.',
    hours: '12 giờ',
    target: 'Ăn chắc 100% câu hỏi đọc bảng/đồ thị khoa học',
    lessons: [
      { n: 1, title: 'Mô hình tuyến tính y = mx + n, độ dốc & sai lệch quy đổi', time: '50 phút' },
      { n: 2, title: 'Tốc độ trung bình từng khoảng & dự báo tuyến tính', time: '45 phút' },
      { n: 3, title: 'Nội suy vs ngoại suy & nhận diện sai số hệ thống/độ trễ', time: '50 phút' },
    ],
  },
  {
    id: 'kh02',
    code: 'KH02',
    section: 'khoa-hoc',
    level: 'coban',
    levelLabel: 'NỀN TẢNG → NÂNG CAO',
    poster: 'poster-science',
    icon: 'flask',
    title: 'Bảo toàn, Phối trộn & Kế toán vật chất',
    desc: 'Cân bằng vật chất (Cuối = Đầu + Vào - Ra - Thất thoát), bài toán trộn năng lượng riêng/nồng độ có trọng số, ghép cặp so sánh thiết bị đo (độ lệch d = B - A).',
    hours: '14 giờ',
    target: 'Giải nhanh hồ sơ Lý – Hóa – Kỹ thuật dù không nhớ lý thuyết tủ',
    lessons: [
      { n: 1, title: 'Kế toán vật chất & truy tìm phần chưa giải trình', time: '50 phút' },
      { n: 2, title: 'Phối trộn bảo toàn theo lượng nền & bẫy trung bình cộng', time: '55 phút' },
      { n: 3, title: 'So sánh hai thiết bị đo ghép cặp: độ lệch có dấu & tuyệt đối', time: '50 phút' },
    ],
  },
  {
    id: 'kh03',
    code: 'KH03',
    section: 'khoa-hoc',
    level: 'nangcao',
    levelLabel: 'NÂNG CAO',
    poster: 'poster-science',
    icon: 'layers',
    title: 'Thiết kế thí nghiệm & Nhân tố tương tác',
    desc: 'Đọc bảng thí nghiệm 2×2 (A/B bật–tắt), tách hiệu ứng riêng vs phần vượt cộng gộp (tương tác), tối ưu lợi ích–chi phí dưới ngân sách trần & phát hiện biến nhiễu.',
    hours: '14 giờ',
    target: 'Tư duy như nhà khoa học, tránh mọi bẫy quy nhân quả sai',
    lessons: [
      { n: 1, title: 'Thí nghiệm 2×2: hiệu ứng riêng, cộng gộp & tương tác', time: '55 phút' },
      { n: 2, title: 'Tối ưu lợi ích – chi phí & khái niệm phương án bị trội', time: '50 phút' },
      { n: 3, title: 'Đối chứng, biến nhiễu & cách cải thiện thiết kế đo lường', time: '50 phút' },
    ],
  },
  {
    id: 'kh04',
    code: 'KH04',
    section: 'khoa-hoc',
    level: 'vip',
    levelLabel: 'CHINH PHỤC 90+',
    poster: 'poster-adv',
    icon: 'target',
    title: 'Phân loại, Xác suất chẩn đoán & Mô hình',
    desc: 'Ma trận nhầm lẫn (bỏ sót, báo động giả, độ nhạy, độ chính xác dương), lấy mẫu phân tầng có trọng số quy mô, so sánh mô hình L vs Q theo sai lệch tuyệt đối.',
    hours: '14 giờ',
    target: 'Xử lý xuất sắc các hồ sơ phân hóa mạnh nhất phần Khoa học',
    lessons: [
      { n: 1, title: 'Ma trận nhầm lẫn: độ nhạy, báo động giả & đổi ngưỡng', time: '55 phút' },
      { n: 2, title: 'Lấy mẫu phân tầng & suy rộng tỉ lệ có trọng số tổng thể', time: '55 phút' },
      { n: 3, title: 'So sánh mô hình tuyến tính (L) vs phi tuyến (Q) & điểm phân biệt', time: '50 phút' },
    ],
  },
];

export function getModuleById(id) {
  return MODULES.find((m) => m.id === id) || null;
}

export function getSectionInfo(id) {
  return SECTIONS.find((s) => s.id === id) || SECTIONS[0];
}

export function getTotalLessonsCount() {
  return MODULES.reduce((sum, m) => sum + m.lessons.length, 0);
}

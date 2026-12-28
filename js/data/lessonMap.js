// Mỗi câu trong đề thuộc bài học số mấy của chuyên đề, để "luyện thêm" và "xem lại" trỏ đúng chỗ.
const row = (s) => s.split(' ').map(Number);
const BASE = row('2 2 2 4 2 2 4 2 1 3 1 1 2 1 3 3 1 1 1 1 2 3 1 4 2 2 2 1 1 2 4 3 3 2 1 4 1 3 2 1');
const MATH = {
  T1: BASE, T2: BASE, T3: BASE, // ba đề nền tảng cùng khuôn
  T4: row('1 1 4 3 3 3 1 3 2 1 4 1 3 1 1 3 2 3 3 3 1 2 2 2 3 2 3 3 2 4 4 4 2 1 2 3 1 2 2 2'),
  T5: row('1 3 1 4 1 4 1 1 2 2 3 1 2 1 2 1 3 3 3 3 2 1 3 4 2 3 3 3 2 2 4 4 2 1 2 2 1 3 4 3'),
};

export function lessonNoOf(q) {
  if (q.lessonKey) return Number(q.lessonKey.split('/')[1]);
  const m = q.id.match(/^(T\d)-M(\d+)$/);
  if (m) return MATH[m[1]]?.[Number(m[2]) - 1] || null;
  const t = q.stem.toLowerCase();
  const fresh = /^T[45]-/.test(q.id);
  switch (q.moduleId) {
    case 'kh01': return /nội suy|ngoại suy|dự đoán|dự báo|tiếp diễn/.test(t) ? 3 : /tốc độ trung bình|khoảng thời gian|quãng đường/.test(t) ? 2 : 1;
    case 'kh02': return /độ lệch|a\b.*\bb\b/.test(t) && !fresh ? 3 : /trộn|hỗn hợp|nguồn/.test(t) ? 2 : 1;
    case 'kh03': return fresh ? 3 : /chi phí|cấu hình|lợi ích/.test(t) ? 2 : /tắt|bật|tương tác|cộng/.test(t) ? 1 : 3;
    case 'kh04': return /mô hình/.test(t) ? 3 : /tầng|ước lượng|vườn|quy mô|mẫu/.test(t) ? 2 : 1;
    default: return null; // Đọc hiểu: ôn theo chuyên đề
  }
}
export const lessonKeyOf = (q) => { const n = lessonNoOf(q); return n ? `${q.moduleId}/${n}` : null; };

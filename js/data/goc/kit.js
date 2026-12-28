// Cú pháp gọn cho phần Lấy gốc.
//   t(biểu thức, đáp số, giải thích)   "Tính <biểu thức>."
//   q(đề, đáp số, giải thích, thêm)    câu điền số. Đáp số viết số hoặc chuỗi: 5, '3/4', '0,25'
//   c(đề, [4 phương án], vị trí đúng, giải thích)
const value = (a) => {
  if (typeof a === 'number') return a;
  const [n, d] = a.replaceAll(',', '.').split('/').map(Number);
  return d === undefined ? n : n / d;
};
export const q = (stem, a, explanation, x = {}) => ({ type: 'number', stem, answer: value(a), displayAnswer: String(a).replace('.', ','), tol: 0.001, explanation, ...x });
export const t = (expr, a, explanation, x) => q(`Tính $${expr}$.`, a, explanation, x);
export const c = (stem, options, answer, explanation, x = {}) => ({ type: 'mcq', stem, options, answer, explanation, ...x });

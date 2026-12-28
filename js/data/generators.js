// Bộ sinh câu luyện theo từng bài học: mỗi lần gọi cho một câu cùng dạng, khác số.
// Mọi câu đều là dạng điền số để học sinh phải tự làm ra kết quả, không đoán từ phương án.

import { GOC_GEN } from './goc/gen.js';

const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const lcm = (a, b) => (a * b) / gcd(a, b);
const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i += 1) r = (r * (n - k + i)) / i; return Math.round(r); };
const vn = (v) => String(+(+v).toFixed(6)).replace('.', '{,}');
const plain = (v) => String(+(+v).toFixed(6)).replace('.', ',');
const sg = (v) => (v < 0 ? `- ${vn(-v)}` : `+ ${vn(v)}`);
const par = (v) => (v < 0 ? `(${vn(v)})` : vn(v));
const cf = (c, s, first = false) => { // hệ số kèm biến, bỏ số 1, bỏ hạng tử 0
  if (c === 0) return '';
  const a = Math.abs(c) === 1 && s ? '' : vn(Math.abs(c));
  if (first) return `${c < 0 ? '-' : ''}${a}${s}`;
  return ` ${c < 0 ? '-' : '+'} ${a}${s}`;
};
const Q = (stem, value, explanation, extra = {}) => ({ type: 'number', stem, answer: value, displayAnswer: plain(value), tol: 0.001, explanation, generated: true, ...extra });
const QF = (stem, n, d, explanation, extra = {}) => { // đáp số phân số
  const g = gcd(n, d) || 1;
  const [a, b] = [n / g, d / g];
  return { type: 'number', stem, answer: a / b, displayAnswer: b === 1 ? String(a) : `${a}/${b}`, tol: 0.001, explanation: explanation(b === 1 ? `${a}` : `\\dfrac{${a}}{${b}}`), generated: true, ...extra };
};

export const GENERATORS = {
  ...GOC_GEN,
  't01/1': [
    () => { const [a, b] = pick([[30, 60], [40, 60], [20, 30], [60, 90], [12, 24], [10, 15], [40, 120], [36, 45], [15, 60]]); const v = (2 * a * b) / (a + b); return Q(`Một người đi từ A đến B với tốc độ $${a}\\text{ km/h}$ rồi quay về theo đường cũ với tốc độ $${b}\\text{ km/h}$. Tốc độ trung bình cả đi lẫn về là bao nhiêu $\\text{km/h}$?`, v, `Hai chặng dài bằng nhau nên $v = \\dfrac{2 \\cdot ${a} \\cdot ${b}}{${a} + ${b}} = ${vn(v)}$. Trung bình cộng $${vn((a + b) / 2)}$ là sai vì thời gian hai chặng khác nhau.`); },
    () => { const k = pick([500, 1000, 2000, 5000]); const a = ri(2, 9); const b = ri(2, 9); const s = ((a * k) / 100) * ((b * k) / 100); return Q(`Bản đồ tỉ lệ $1 : ${k}$ vẽ một khu đất hình chữ nhật $${a}\\text{ cm} \\times ${b}\\text{ cm}$. Diện tích thật là bao nhiêu $\\text{m}^2$?`, s, `Cạnh thật: $${a} \\cdot ${k}\\text{ cm} = ${vn((a * k) / 100)}\\text{ m}$ và $${vn((b * k) / 100)}\\text{ m}$. Diện tích $${vn(s)}\\text{ m}^2$. Đổi độ dài trước rồi mới nhân.`); },
  ],
  't01/2': [
    () => { const a = ri(-6, 4); const b = a + ri(3, 9); return Q(`Bất phương trình $x^2 ${cf(-(a + b), 'x') || ''} ${sg(a * b)} \\le 0$ có bao nhiêu nghiệm nguyên?`.replace('+ 0 ', ''), b - a + 1, `Phân tích: $(x ${sg(-a)})(x ${sg(-b)}) \\le 0$, tập nghiệm $[${a}; ${b}]$. Số nghiệm nguyên: $${b} - ${par(a)} + 1 = ${b - a + 1}$. Nhớ cộng $1$ vì tính cả hai đầu.`); },
    () => { const n0 = ri(80, 200); const out = ri(9, 18); const inn = ri(2, 7); const lim = n0 - ri(20, 60); const d = Math.floor((n0 - lim) / (out - inn)) + 1; return Q(`Kho có $${n0}$ kiện hàng. Mỗi ngày nhập $${inn}$ kiện và xuất $${out}$ kiện. Sau ít nhất bao nhiêu ngày trọn vẹn thì kho còn **dưới** $${lim}$ kiện?`, d, `Mỗi ngày giảm $${out - inn}$ kiện. Cần $${n0} - ${out - inn}d < ${lim} \\Leftrightarrow d > ${vn(+((n0 - lim) / (out - inn)).toFixed(2))}$, vậy $d = ${d}$.`); },
  ],
  't01/3': [
    () => { const m = pick([7, 11, 13]); const a = ri(2, 6); const k = ri(50, 2030); let r = 1; const cyc = []; let c = 1; do { c = (c * a) % m; cyc.push(c); } while (c !== 1); r = cyc[(k - 1) % cyc.length]; return Q(`Tìm số dư khi chia $${a}^{${k}}$ cho $${m}$.`, r, `Số dư của $${a}^1, ${a}^2, \\dots$ khi chia $${m}$: $${cyc.join(', ')}$, lặp lại sau $${cyc.length}$ bước. $${k}$ chia $${cyc.length}$ dư $${k % cyc.length}$, nên số dư là $${r}$.`); },
  ],
  't01/4': [
    () => { const p = pick([2, 3, 5]); const q = pick([7, 11, 13]); const a = ri(3, 9); const b = ri(2, 6); const n = (Math.floor(a / 2) + 1) * (Math.floor(b / 2) + 1); return Q(`Số $${p}^{${a}} \\cdot ${q}^{${b}}$ có bao nhiêu ước dương là số chính phương?`, n, `Số mũ phải chẵn. Số mũ của $${p}$ có $${Math.floor(a / 2) + 1}$ lựa chọn, của $${q}$ có $${Math.floor(b / 2) + 1}$ lựa chọn. Tích bằng $${n}$, đã tính cả ước $1$.`); },
    () => { const n = ri(60, 620); let s = 0; const parts = []; for (let p = 5; p <= n; p *= 5) { s += Math.floor(n / p); parts.push(Math.floor(n / p)); } return Q(`Số $${n}!$ tận cùng bằng bao nhiêu chữ số $0$?`, s, `Đếm thừa số $5$: lần lượt chia cho $5, 25, 125, \\dots$ lấy phần nguyên: $${parts.join(' + ')} = ${s}$.`); },
  ],
  't02/1': [
    () => { const a = ri(-4, 3); const b = a + ri(3, 9); return Q(`Tập xác định của hàm số $y = \\sqrt{x ${sg(-a)}} + \\ln(${b} - x)$ chứa bao nhiêu số nguyên?`, b - a, `Cần $x \\ge ${a}$ và $x < ${b}$. Các số nguyên từ $${a}$ đến $${b - 1}$: có $${b - a}$ số. Đầu $${b}$ không được lấy vì logarit cần số dương.`); },
    () => { const p = ri(1, 7); const q = ri(-6, 6) || 2; return Q(`Tìm $m$ để hàm số $f(x) = \\dfrac{(x - ${p})(x ${sg(-q)})}{x - ${p}}$ khi $x \\ne ${p}$ và $f(${p}) = m$ liên tục tại $x = ${p}$.`, p - q, `Rút gọn: $\\lim_{x \\to ${p}} f(x) = ${p} ${sg(-q)} = ${p - q}$. Hàm liên tục khi $m$ bằng giới hạn đó.`); },
  ],
  't02/2': [
    () => { const x1 = ri(-4, 3); const d = pick([2, 3, 4, 6]); const x2 = x1 + d; return Q(`Cho $f'(x) = 6(x ${sg(-x1)})(x ${sg(-x2)})$. Tính $f(${x1}) - f(${x2})$.`.replaceAll('(x + 0)', 'x'), d ** 3, `Trên $(${x1}; ${x2})$ hàm giảm. $f(${x1}) - f(${x2}) = \\dfrac{6 \\cdot (${x2} - ${par(x1)})^3}{6} = ${d ** 3}$.`); },
    () => { const k = ri(-4, 4); const n = ri(3, 10); const c = 3 * k; const cnt = n - (Math.floor((c * c) / 3)) + 1; if (c * c / 3 > n) return GENERATORS['t02/2'][0](); return Q(`Có bao nhiêu số nguyên $m \\le ${n}$ và $m \\ge ${-n}$ để hàm số $y = x^3 ${cf(c, 'x^2')} + mx + 2$ đồng biến trên $\\mathbb{R}$?`, cnt, `$y' = 3x^2 ${cf(2 * c, 'x')} + m \\ge 0$ với mọi $x$ khi $\\Delta' = ${c * c} - 3m \\le 0 \\Leftrightarrow m \\ge ${(c * c) / 3}$. Từ $${(c * c) / 3}$ đến $${n}$ có $${cnt}$ số.`); },
  ],
  't02/3': [
    () => { const x0 = pick([-2, -1, 1, 2, 3]); const a = ri(1, 5); const b = ri(-6, 6); const y0 = x0 ** 3 - a * x0 + b; const k = 3 * x0 * x0 - a; return Q(`Tiếp tuyến của đồ thị $y = x^3 ${cf(-a, 'x')}${b ? ` ${sg(b)}` : ''}$ tại điểm có hoành độ $${x0}$ cắt trục tung tại tung độ bao nhiêu?`, y0 - k * x0, `$y'(${x0}) = 3 \\cdot ${x0 ** 2} - ${a} = ${k}$, $y(${x0}) = ${y0}$. Tiếp tuyến $y = ${k}(x ${sg(-x0)}) ${sg(y0)}$, cho $x = 0$ được $${y0 - k * x0}$.`); },
    () => { const a = ri(-6, 6) || 3; const c = ri(-6, 6) || 2; const b = ri(1, 9); if (b === a * c) return GENERATORS['t02/3'][0](); return Q(`Đồ thị $y = \\dfrac{${cf(a, 'x', true)} + ${b}}{x ${sg(c)}}$ có tâm đối xứng $I$. Tính tổng hai tọa độ của $I$.`, a - c, `Tiệm cận đứng $x = ${-c}$, tiệm cận ngang $y = ${a}$. $I(${-c}; ${a})$, tổng bằng $${a - c}$.`); },
  ],
  't02/4': [
    () => { const x1 = ri(-5, 4); const x2 = x1 + ri(2, 9); const m = ri(1, 6); const c = ri(-5, 5); const p = -(x1 + x2) + m; const q = x1 * x2 + c; return Q(`Đường thẳng $y = ${cf(m, 'x', true)}${c ? ` ${sg(c)}` : ''}$ cắt parabol $y = x^2${cf(p, 'x')}${q ? ` ${sg(q)}` : ''}$ tại hai điểm. Hiệu hai hoành độ giao điểm (lớn trừ nhỏ) bằng bao nhiêu?`, x2 - x1, `Phương trình hoành độ: $x^2${cf(-(x1 + x2), 'x')}${x1 * x2 ? ` ${sg(x1 * x2)}` : ''} = 0$, nghiệm $${x1}$ và $${x2}$. Hiệu bằng $${x2 - x1}$.`); },
    () => { const k = ri(1, 4); const c = ri(-3, 5); const lo = c - 2 * k ** 3; const hi = c + 2 * k ** 3; return Q(`Có bao nhiêu số nguyên $m$ để phương trình $x^3 - ${3 * k * k}x${c ? ` ${sg(c)}` : ''} = m$ có ba nghiệm phân biệt?`, hi - lo - 1, `$y' = 3x^2 - ${3 * k * k} = 0$ tại $x = \\pm ${k}$. Cực đại $${hi}$, cực tiểu $${lo}$. Cần $${lo} < m < ${hi}$, có $${hi - lo - 1}$ số nguyên. Hai đầu không lấy vì khi đó chỉ còn hai nghiệm.`); },
  ],
  't03/1': [
    () => { const f = ri(-6, 12); const g = ri(-6, 9); const a = ri(2, 5); const b = ri(2, 5); return Q(`Biết $\\int_1^4 f(x)\\,dx = ${f}$ và $\\int_4^1 g(x)\\,dx = ${g}$. Tính $\\int_1^4 [${a}f(x) + ${b}g(x)]\\,dx$.`, a * f - b * g, `Chú ý cận của $g$ bị đảo: $\\int_1^4 g(x)\\,dx = ${-g}$. Kết quả $${a} \\cdot ${par(f)} + ${b} \\cdot ${par(-g)} = ${a * f - b * g}$.`); },
    () => { const a = ri(1, 4); const b = ri(-5, 5); const c = ri(-6, 6); const n = ri(2, 4); const F1 = ri(-3, 6); const v = F1 + a * (n ** 3 - 1) + b * (n ** 2 - 1) + c * (n - 1); return Q(`Cho $F(x)$ là nguyên hàm của $f(x) = ${3 * a}x^2${cf(2 * b, 'x')}${c ? ` ${sg(c)}` : ''}$ và $F(1) = ${F1}$. Tính $F(${n})$.`, v, `$F(${n}) = F(1) + \\int_1^{${n}} f(x)\\,dx = ${F1} ${sg(v - F1)} = ${v}$. Cách này không cần tìm hằng số $C$.`); },
  ],
  't03/2': [
    () => { const x1 = ri(-4, 2); const d = pick([3, 6]); const x2 = x1 + d; const a = pick([1, 2]); return Q(`Tính diện tích hình phẳng giới hạn bởi parabol $y = ${cf(a, 'x^2', true)}${cf(-a * (x1 + x2), 'x')}${x1 * x2 ? ` ${sg(a * x1 * x2)}` : ''}$ và trục hoành.`, (a * d ** 3) / 6, `Parabol cắt trục hoành tại $${x1}$ và $${x2}$. $S = \\dfrac{|a|(x_2 - x_1)^3}{6} = \\dfrac{${a} \\cdot ${d}^3}{6} = ${vn((a * d ** 3) / 6)}$.`); },
    () => { const b = ri(2, 6); const p = ri(1, 5); const q = ri(1, 5); const r = ri(1, 9); const v = p * b * b + q * b + r; return Q(`Giá trị trung bình của hàm số $f(x) = ${3 * p}x^2 + ${2 * q}x + ${r}$ trên đoạn $[0; ${b}]$ bằng bao nhiêu?`, v, `$\\dfrac{1}{${b}}\\int_0^{${b}} f(x)\\,dx = \\dfrac{1}{${b}}\\left(${p} \\cdot ${b ** 3} + ${q} \\cdot ${b ** 2} + ${r} \\cdot ${b}\\right) = ${v}$.`); },
  ],
  't03/3': [
    () => { const k = pick([2, 4, 6]); const t0 = ri(2, 6); const T = t0 + ri(2, 6); const s = (k * (t0 ** 2 + (T - t0) ** 2)) / 2; return Q(`Một vật chuyển động thẳng với vận tốc $v(t) = ${k}t - ${k * t0}$ (m/s). Quãng đường vật đi được từ $t = 0$ đến $t = ${T}$ giây là bao nhiêu mét?`, s, `$v$ đổi dấu tại $t = ${t0}$. Tính riêng hai đoạn: $${(k * t0 ** 2) / 2} + ${(k * (T - t0) ** 2) / 2} = ${s}\\text{ m}$. Nếu lấy thẳng tích phân sẽ ra độ dời $${(k * ((T - t0) ** 2 - t0 ** 2)) / 2}\\text{ m}$.`); },
  ],
  't04/1': [
    () => { const a = ri(3, 9); const b = ri(3, 9); const k = ri(1, 3); const c = a + b === 0 ? 1 : (a + b) / gcd(a, b); const bc = c * k; if (bc >= a + b || bc <= Math.abs(a - b)) return GENERATORS['t04/1'][1](); return Q(`Tam giác $ABC$ có $AB = ${a}$, $AC = ${b}$, $BC = ${bc}$. Phân giác trong góc $A$ cắt $BC$ tại $D$. Tính $BD$.`, (bc * a) / (a + b), `$\\dfrac{BD}{DC} = \\dfrac{AB}{AC} = \\dfrac{${a}}{${b}}$ nên $BD = ${bc} \\cdot \\dfrac{${a}}{${a + b}} = ${vn((bc * a) / (a + b))}$.`); },
    () => { const a = ri(3, 10); const n = pick([2, 4, 5, 10]); const m = ri(1, n - 1); const b = a + n * ri(1, 3); const v = a + ((b - a) * m) / n; return Q(`Hình thang có hai đáy $${a}$ và $${b}$. Đường thẳng song song với hai đáy, cách **đáy nhỏ** một khoảng bằng $\\dfrac{${m}}{${n}}$ chiều cao, cắt hai cạnh bên. Đoạn nằm trong hình thang dài bao nhiêu?`, v, `Độ dài tăng đều từ $${a}$ đến $${b}$: $${a} + \\dfrac{${m}}{${n}} \\cdot ${b - a} = ${vn(v)}$.`); },
  ],
  't04/2': [
    () => { const [n, m] = pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [5, 3]]); const u = ri(1, 6); const V = u * n ** 3; return Q(`Khối chóp có thể tích $${V}$. Mặt phẳng song song với đáy, cách đỉnh $\\dfrac{${m}}{${n}}$ chiều cao, chia khối chóp thành hai phần. Tính thể tích phần chứa **đáy**.`, u * (n ** 3 - m ** 3), `Phần chứa đỉnh đồng dạng tỉ số $\\dfrac{${m}}{${n}}$, thể tích $${V} \\cdot \\dfrac{${m ** 3}}{${n ** 3}} = ${u * m ** 3}$. Phần chứa đáy: $${V} - ${u * m ** 3} = ${u * (n ** 3 - m ** 3)}$.`); },
  ],
  't04/3': [
    () => { const [r, h, l] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15]]); return Q(`Hình nón có bán kính đáy $${r}$ và đường sinh $${l}$. Thể tích khối nón bằng bao nhiêu lần $\\pi$?`, (r * r * h) / 3, `Đường cao $h = \\sqrt{${l}^2 - ${r}^2} = ${h}$. $V = \\frac{1}{3}\\pi \\cdot ${r * r} \\cdot ${h} = ${vn((r * r * h) / 3)}\\pi$. Đường sinh không phải đường cao.`); },
    () => { const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]); return Q(`Hình chóp $S.ABCD$ có đáy là hình chữ nhật $AB = ${a}$, $AD = ${b}$, $SA$ vuông góc với đáy, góc giữa $SC$ và đáy bằng $45^\\circ$. Tính thể tích khối chóp.`, (a * b * c) / 3, `$AC = ${c}$ là hình chiếu của $SC$ nên $SA = AC = ${c}$. $V = \\frac{1}{3} \\cdot ${a * b} \\cdot ${c} = ${vn((a * b * c) / 3)}$.`); },
  ],
  't04/4': [
    () => { const n = pick([[1, 2, 2], [2, -1, 2], [2, 2, -1], [2, 3, 6], [6, -2, 3], [-2, 1, 2]]); const len = Math.hypot(...n); const M = [ri(-4, 5), ri(-4, 5), ri(-4, 5)]; const k = ri(1, 5); const dot = n[0] * M[0] + n[1] * M[1] + n[2] * M[2]; const d = pick([1, -1]) * k * len - dot; return Q(`Trong $Oxyz$, tính khoảng cách từ $M(${M.join('; ')})$ đến mặt phẳng $${cf(n[0], 'x', true)}${cf(n[1], 'y')}${cf(n[2], 'z')}${d ? ` ${sg(d)}` : ''} = 0$.`, k, `Thay tọa độ $M$: $${dot} ${sg(d)} = ${dot + d}$. Độ dài vectơ pháp tuyến: $${len}$. $d = \\dfrac{|${dot + d}|}{${len}} = ${k}$.`); },
    () => { const I = [ri(-4, 4), ri(-4, 4), ri(-4, 4)]; const R = ri(2, 7); const d = I[0] ** 2 + I[1] ** 2 + I[2] ** 2 - R * R; return Q(`Mặt cầu $x^2 + y^2 + z^2${cf(-2 * I[0], 'x')}${cf(-2 * I[1], 'y')}${cf(-2 * I[2], 'z')}${d ? ` ${sg(d)}` : ''} = 0$ có **đường kính** bằng bao nhiêu?`, 2 * R, `Tâm $(${I.join('; ')})$, $R^2 = ${I[0] ** 2 + I[1] ** 2 + I[2] ** 2} ${sg(-d)} = ${R * R}$, $R = ${R}$. Đường kính $${2 * R}$.`); },
  ],
  't05/1': [
    () => { const T = pick([3, 5, 8, 12]); const k = ri(3, 6); const c = ri(2, 9); return Q(`Một chất phóng xạ có chu kì bán rã $${T}$ ngày. Sau $${T * k}$ ngày còn lại $${c}\\text{ g}$. Khối lượng ban đầu là bao nhiêu gam?`, c * 2 ** k, `$${T * k} : ${T} = ${k}$ chu kì. Đi ngược lại, nhân đôi $${k}$ lần: $${c} \\cdot 2^{${k}} = ${c * 2 ** k}$.`); },
    () => { const b = pick([2, 3, 4]); const k = ri(2, 4); const a = ri(-3, 5); return Q(`Bất phương trình $\\log_{\\frac{1}{${b}}}(x ${sg(-a)}) > -${k}$ có bao nhiêu nghiệm nguyên?`.replace('x + 0', 'x'), b ** k - 1, `Điều kiện $x > ${a}$. Cơ số nhỏ hơn $1$ nên đổi chiều: $x ${sg(-a)} < ${b}^{${k}} = ${b ** k}$. Vậy $${a} < x < ${a + b ** k}$, có $${b ** k - 1}$ số nguyên.`); },
  ],
  't05/2': [
    () => { const d = ri(-5, 6) || 2; const u1 = ri(-6, 9); const p = ri(2, 5); const q = p + ri(3, 6); const n = pick([10, 12, 20]); return Q(`Cấp số cộng có $u_{${p}} = ${u1 + (p - 1) * d}$ và $u_{${q}} = ${u1 + (q - 1) * d}$. Tính tổng $${n}$ số hạng đầu.`, (n * (2 * u1 + (n - 1) * d)) / 2, `Từ $u_{${p}}$ đến $u_{${q}}$ có $${q - p}$ bước: $d = \\dfrac{${(q - p) * d}}{${q - p}} = ${d}$; $u_1 = ${u1}$. $S_{${n}} = \\dfrac{${n}(2 \\cdot ${par(u1)} + ${n - 1} \\cdot ${par(d)})}{2} = ${(n * (2 * u1 + (n - 1) * d)) / 2}$.`); },
    () => { const a = pick([2, 3]); const u = ri(1, 5); const b = ri(1, 7); const n = ri(4, 6); const seq = [u]; for (let i = 1; i < n; i += 1) seq.push(a * seq[i - 1] + b); return Q(`Cho $u_1 = ${u}$, $u_{n+1} = ${a}u_n + ${b}$. Tính $u_{${n}}$.`, seq[n - 1], `Tính lần lượt: $${seq.join(';\\ ')}$.`); },
  ],
  't05/3': [
    () => { const [n, d] = pick([[1, 2], [1, 3], [1, 5], [2, 3], [1, 4], [3, 5], [7, 5], [6, 5]]); return QF(`Biết $\\sin x + \\cos x = \\dfrac{${n}}{${d}}$. Tính $\\sin 2x$ (nhập phân số).`, n * n - d * d, d * d, (v) => `Bình phương hai vế: $1 + \\sin 2x = \\dfrac{${n * n}}{${d * d}}$, suy ra $\\sin 2x = ${v}$.`); },
    () => { const T = pick([6, 12, 24]); const A = ri(2, 6); const B = A + ri(3, 9); const s = ri(1, T / 2 - 1); return Q(`Mực nước tại cảng lúc $t$ giờ là $h(t) = ${B} + ${A}\\cos\\left(\\dfrac{\\pi (t - ${s})}{${T / 2}}\\right)$ mét. Lần đầu tiên kể từ $t = 0$ mực nước **thấp nhất** là lúc mấy giờ?`, s + T / 2, `Thấp nhất khi $\\cos = -1$: $\\dfrac{\\pi(t - ${s})}{${T / 2}} = \\pi + k2\\pi \\Rightarrow t = ${s + T / 2} + ${T}k$. Giá trị không âm nhỏ nhất: $${s + T / 2}$.`); },
  ],
  't06/1': [
    () => { const m = ri(3, 5); const n = ri(3, 5); const a = ri(1, m - 1); const b = ri(1, n - 1); const v = comb(a + b, a) * comb(m - a + n - b, m - a); return Q(`Trên lưới ô vuông, mỗi bước chỉ sang phải hoặc lên trên một đơn vị. Có bao nhiêu đường đi từ $(0; 0)$ đến $(${m}; ${n})$ **qua** điểm $(${a}; ${b})$?`, v, `Chặng một: $C_{${a + b}}^{${a}} = ${comb(a + b, a)}$. Chặng hai: $C_{${m + n - a - b}}^{${m - a}} = ${comb(m - a + n - b, m - a)}$. Hai chặng nối tiếp nên nhân: $${v}$.`); },
    () => { const g = ri(4, 7); const h = ri(3, 6); return Q(`Từ $${g}$ nam và $${h}$ nữ, chọn $3$ người sao cho có đúng $2$ nam. Có bao nhiêu cách?`, comb(g, 2) * h, `$C_{${g}}^2 \\cdot ${h} = ${comb(g, 2)} \\cdot ${h} = ${comb(g, 2) * h}$. Chọn nam **và** chọn nữ nên nhân.`); },
    () => { const v = ri(6, 12); return Q(`Chia $${v}$ chiếc kẹo giống nhau cho $3$ bạn, bạn nào cũng có ít nhất một chiếc. Có bao nhiêu cách?`, comb(v - 1, 2), `Xếp $${v}$ chiếc thành hàng, đặt $2$ vách vào $${v - 1}$ khe: $C_{${v - 1}}^2 = ${comb(v - 1, 2)}$.`); },
  ],
  't06/2': [
    () => { const n = ri(5, 9); const r = ri(2, 4); const tot = n + r; return QF(`Hộp có $${n}$ bi xanh và $${r}$ bi đỏ. Lấy ngẫu nhiên $2$ bi. Xác suất có **ít nhất một** bi đỏ bằng bao nhiêu? (Nhập phân số.)`, comb(tot, 2) - comb(n, 2), comb(tot, 2), (v) => `Biến cố đối: cả hai bi xanh, $\\dfrac{C_{${n}}^2}{C_{${tot}}^2} = \\dfrac{${comb(n, 2)}}{${comb(tot, 2)}}$. Kết quả $1 - \\dfrac{${comb(n, 2)}}{${comb(tot, 2)}} = ${v}$.`); },
    () => { const p = pick([30, 40, 60, 70]); const a = ri(1, 5); const b = ri(1, 5); const na = p * a; const nb = (100 - p) * b; return QF(`Máy I làm $${p}\\%$ sản phẩm, tỉ lệ lỗi $${a}\\%$. Máy II làm $${100 - p}\\%$, tỉ lệ lỗi $${b}\\%$. Chọn ngẫu nhiên một sản phẩm thì thấy nó bị lỗi. Xác suất nó do máy I làm bằng bao nhiêu? (Nhập phân số.)`, na, na + nb, (v) => `Tưởng tượng $10\\,000$ sản phẩm: máy I có $${na}$ cái lỗi, máy II có $${nb}$ cái lỗi. Trong $${na + nb}$ cái lỗi, phần của máy I là $${v}$.`); },
  ],
  't06/3': [
    () => { const v = ri(2, 9); const a = ri(2, 6) * pick([1, -1]); const b = ri(-9, 9) || 4; return Q(`Mẫu số liệu có phương sai $${v}$. Đổi mỗi giá trị $x$ thành $${cf(a, 'x', true)} ${sg(b)}$. Phương sai của mẫu mới bằng bao nhiêu?`, a * a * v, `Cộng hằng số không đổi độ phân tán; nhân với $${a}$ thì phương sai nhân $${par(a)}^2 = ${a * a}$. Kết quả $${a * a * v}$.`); },
    () => { const n = ri(6, 12); const m = ri(5, 9); const nw = m + (n + 1) * ri(1, 3); return Q(`Trung bình cộng của $${n}$ số là $${m}$. Thêm số $${nw}$ vào dãy. Trung bình cộng mới bằng bao nhiêu?`, (n * m + nw) / (n + 1), `Tổng mới $${n} \\cdot ${m} + ${nw} = ${n * m + nw}$, chia cho $${n + 1}$ số được $${(n * m + nw) / (n + 1)}$.`); },
  ],
  'kh01/1': [
    () => { const m = pick([0.5, 1.5, 2, 2.5, 4]); const n = ri(1, 12); const xs = [0, 10, 20, 30]; const xq = pick([4, 6, 14, 16, 24, 26]); return Q(`Dựa vào bảng hiệu chuẩn, giá trị $y$ tại $x = ${xq}$ bằng bao nhiêu?`, m * xq + n, `Mỗi khi $x$ tăng $10$, $y$ tăng $${vn(10 * m)}$, nên độ dốc $${vn(m)}$. $y = ${vn(m)} \\cdot ${xq} + ${n} = ${vn(m * xq + n)}$.`, { table: { headers: ['x', ...xs.map(String)], rows: [['y', ...xs.map((v) => plain(m * v + n))]] } }); },
    () => { const m = pick([2, 4, 5]); const n = ri(1, 9); const xq = ri(3, 28); const xs = [0, 10, 20, 30]; return Q(`Một mẫu cho số đọc $y = ${m * xq + n}$. Dùng bảng hiệu chuẩn, ước lượng $x$ của mẫu.`, xq, `$y = ${m}x + ${n}$. Trừ phần nền trước rồi mới chia: $x = \\dfrac{${m * xq + n} - ${n}}{${m}} = ${xq}$.`, { table: { headers: ['x', ...xs.map(String)], rows: [['y', ...xs.map((v) => String(m * v + n))]] } }); },
  ],
  'kh01/2': [
    () => { const st = pick([2, 4, 5]); const ds = [ri(4, 30), ri(4, 30), ri(4, 30), ri(4, 30)]; const s = [0]; ds.forEach((d) => s.push(s[s.length - 1] + d)); const i = ri(1, 3); return Q(`Tính tốc độ trung bình (cm/phút) trong khoảng từ phút $${st * i}$ đến phút $${st * (i + 1)}$.`, ds[i] / st, `$\\dfrac{${s[i + 1]} - ${s[i]}}{${st}} = ${vn(ds[i] / st)}$. Lấy hiệu hai số đọc, không lấy số đọc chia cho thời điểm.`, { table: { headers: ['t (phút)', ...s.map((_, k) => String(k * st))], rows: [['s (cm)', ...s.map(String)]] } }); },
  ],
  'kh01/3': [
    () => { const a = ri(5, 30); const b = a + pick([10, 20, 30]); const step = 10; const k = pick([2, 3, 5, 7, 8]); const v = a + ((b - a) * k) / step; return Q(`Số đo là $${a}$ tại $x = 20$ và $${b}$ tại $x = 30$. Coi đoạn giữa là đường thẳng, nội suy giá trị tại $x = ${20 + k}$.`, v, `Đi được $\\dfrac{${k}}{10}$ quãng từ $20$ đến $30$: $${a} + \\dfrac{${k}}{10} \\cdot ${b - a} = ${vn(v)}$.`); },
  ],
  'kh02/1': [
    () => { const d = ri(40, 90); const v = ri(20, 60); const r = ri(15, 50); const u = ri(2, 9); return Q(`Kho có $${d}\\text{ kg}$ đầu ngày, nhập thêm $${v}\\text{ kg}$, sổ ghi xuất $${r}\\text{ kg}$, cuối ngày cân còn $${d + v - r - u}\\text{ kg}$. Bao nhiêu kilôgam chưa được giải trình?`, u, `Có tất cả $${d + v}\\text{ kg}$. Đã giải trình $${r} + ${d + v - r - u} = ${d + v - u}\\text{ kg}$. Còn thiếu $${u}\\text{ kg}$.`); },
  ],
  'kh02/2': [
    () => { const m1 = ri(2, 8); const m2 = pick([m1, 2 * m1, 3 * m1]); const a = ri(2, 12) * 2; const b = a + ri(2, 8) * 12; const v = (m1 * a + m2 * b) / (m1 + m2); return Q(`Trộn $${m1}\\text{ kg}$ nguyên liệu có năng lượng $${a}\\text{ kJ/kg}$ với $${m2}\\text{ kg}$ loại $${b}\\text{ kJ/kg}$. Hỗn hợp có bao nhiêu $\\text{kJ/kg}$?`, v, `Tổng năng lượng $${m1 * a} + ${m2 * b} = ${m1 * a + m2 * b}\\text{ kJ}$, tổng khối lượng $${m1 + m2}\\text{ kg}$. Chia ra $${vn(v)}\\text{ kJ/kg}$.`); },
    () => { const a = pick([5, 10, 20]); const b = pick([40, 50, 60]); const k = ri(1, 4); const c = a + ((b - a) * k) / 5; return Q(`Pha dung dịch $${a}\\%$ với dung dịch $${b}\\%$ để được dung dịch $${vn(c)}\\%$. Dung dịch $${b}\\%$ chiếm bao nhiêu phần trăm khối lượng?`, k * 20, `$\\dfrac{${vn(c)} - ${a}}{${b} - ${a}} = \\dfrac{${k}}{5} = ${k * 20}\\%$. Nồng độ đích càng gần $${b}\\%$ thì loại đó càng nhiều.`); },
  ],
  'kh02/3': [
    () => { const A = [ri(30, 45), ri(30, 45), ri(30, 45), ri(30, 45)]; const d = [ri(-4, 5), ri(-4, 5), ri(-4, 5)]; const s = d[0] + d[1] + d[2]; const last = (((-s) % 4) + 4) % 4; d.push(last); const mean = (s + last) / 4; return Q(`Tính độ lệch trung bình có dấu $\\bar{d}$ với $d = B - A$.`, mean, `Các độ lệch: $${d.join(';\\ ')}$. Tổng $${s + last}$, chia $4$ được $${vn(mean)}$. Giữ nguyên dấu trừ khi cộng.`, { table: { headers: ['Cặp', '1', '2', '3', '4'], rows: [['Máy A', ...A.map(String)], ['Máy B', ...A.map((v, i) => String(v + d[i]))]] } }); },
  ],
  'kh03/1': [
    () => { const y00 = ri(5, 20); const da = ri(2, 9); const db = ri(2, 9); const I = ri(-3, 9) || 4; return Q(`Theo bảng, phần vượt (tương tác) so với dự báo cộng đơn thuần khi bật cả A và B là bao nhiêu? (Có thể âm.)`, I, `Riêng A thêm $${da}$, riêng B thêm $${db}$. Dự báo cộng: $${y00} + ${da} + ${db} = ${y00 + da + db}$. Thực đo $${y00 + da + db + I}$, chênh $${I}$.`, { table: { headers: ['', 'B tắt', 'B bật'], rows: [['A tắt', String(y00), String(y00 + db)], ['A bật', String(y00 + da), String(y00 + da + db + I)]] } }); },
  ],
  'kh03/2': [
    () => { const c1 = ri(3, 8); const b1 = ri(10, 25); const dB = pick([4, 5, 10]); const dC = ri(1, 9); return Q(`Cấu hình 1 có lợi ích $${b1}$ với chi phí $${c1}$. Cấu hình 2 có lợi ích $${b1 + dB}$ với chi phí $${c1 + dC}$. Chi phí tăng thêm cho **mỗi đơn vị** lợi ích tăng thêm là bao nhiêu?`, dC / dB, `$\\dfrac{${c1 + dC} - ${c1}}{${b1 + dB} - ${b1}} = \\dfrac{${dC}}{${dB}} = ${vn(dC / dB)}$. Dùng phần chênh, không dùng $\\dfrac{${c1 + dC}}{${b1 + dB}}$.`); },
  ],
  'kh04/1': [
    () => { const tp = ri(12, 45); const fn = ri(2, 12); const fp = ri(3, 20); const tn = ri(30, 90); return pick([
      () => QF(`Tính **độ nhạy** của phép thử: trong số người thật sự có bệnh, bao nhiêu phần được báo dương tính? (Nhập phân số.)`, tp, tp + fn, (v) => `Mẫu số là hàng "có bệnh": $${tp} + ${fn} = ${tp + fn}$. Độ nhạy $= ${v}$.`, { table: { headers: ['', 'Báo dương', 'Báo âm'], rows: [['Có bệnh', String(tp), String(fn)], ['Không bệnh', String(fp), String(tn)]] } }),
      () => QF(`Trong số người được **báo dương tính**, bao nhiêu phần thật sự có bệnh? (Nhập phân số.)`, tp, tp + fp, (v) => `Mẫu số là cột "báo dương": $${tp} + ${fp} = ${tp + fp}$. Kết quả $${v}$. Đây là độ chính xác dương, khác với độ nhạy.`, { table: { headers: ['', 'Báo dương', 'Báo âm'], rows: [['Có bệnh', String(tp), String(fn)], ['Không bệnh', String(fp), String(tn)]] } }),
    ])(); },
  ],
  'kh04/2': [
    () => { const n = pick([10, 15, 20]); const a = ri(4, 9); const b = ri(4, 9); const k1 = ri(1, n - 1); const k2 = ri(1, n - 1); return Q(`Vườn I có $${n * a}$ cây, kiểm tra $${n}$ cây thấy $${k1}$ cây bệnh. Vườn II có $${n * b}$ cây, kiểm tra $${n}$ cây thấy $${k2}$ cây bệnh. Ước lượng tổng số cây bệnh của cả hai vườn.`, a * k1 + b * k2, `Mỗi cây kiểm tra ở vườn I đại diện cho $${a}$ cây, ở vườn II cho $${b}$ cây. Tổng $${a} \\cdot ${k1} + ${b} \\cdot ${k2} = ${a * k1 + b * k2}$.`); },
  ],
  'kh04/3': [
    () => { const c = ri(1, 9); const a = ri(2, 5); const x0 = ri(3, 5); const L = c + a * x0; const y = L + pick([-2, -1, 1, 2, 3]); const K = c + a * x0 * x0; return Q(`Mô hình đường thẳng: $y = ${c} + ${a}x$. Mô hình parabol: $y = ${c} + ${a}x^2$. Tại $x = ${x0}$ đo được $y = ${y}$. Sai lệch tuyệt đối của mô hình **khớp hơn** là bao nhiêu?`, Math.min(Math.abs(y - L), Math.abs(y - K)), `Đường thẳng dự báo $${L}$, lệch $${Math.abs(y - L)}$. Parabol dự báo $${K}$, lệch $${Math.abs(y - K)}$. Mô hình đường thẳng khớp hơn.`); },
  ],
};

// Dọn các dạng viết thừa khi tham số bằng 0 hoặc 1: x + 0, 1(x − 2), (x)(x − 5)
const tidy = (text) => text
  .replace(/ \+ 0(?=[)$, ]|\})/g, '')
  .replace(/\(x\)(?=\()/g, 'x')
  .replace(/(\(x [+-] \d+\))\(x\)/g, '$1x')
  .replace(/(?<![\d}])1(?=\(x)/g, '')
  .replace(/ {2,}/g, ' ');

let serial = 0;
export { tidy };
export const hasGenerator = (key) => Boolean(GENERATORS[key]);

export function generateFor(key, section) {
  const list = GENERATORS[key];
  if (!list) return null;
  const q = pick(list)();
  q.stem = tidy(q.stem);
  q.explanation = tidy(q.explanation);
  serial += 1;
  return { ...q, id: `LT-${key.replace('/', '.')}-${serial}`, moduleId: key.split('/')[0], section, lessonKey: key, difficulty: 1 };
}

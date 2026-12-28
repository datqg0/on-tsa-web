// Câu tự sinh cho phần Lấy gốc: mỗi bài bốn khuôn, khuôn thứ i luyện đúng ý của bước i.
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const nz = (a, b) => { let v = 0; while (!v) v = ri(a, b); return v; };
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const vn = (v) => String(+(+v).toFixed(6)).replace('.', '{,}');
const p = (v) => (v < 0 ? `(${v})` : `${v}`);
const sg = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const cx = (a, s = 'x') => (a === 1 ? s : a === -1 ? `-${s}` : `${a}${s}`);
const scx = (a, s = 'x') => (a < 0 ? `- ${cx(-a, s)}` : `+ ${cx(a, s)}`);
const Q = (stem, v, ex) => ({ type: 'number', stem, answer: v, displayAnswer: String(+(+v).toFixed(6)).replace('.', ','), tol: 0.001, explanation: ex, generated: true });
const fr = (n, d) => { const g = gcd(n, d) || 1; const s = d < 0 ? -1 : 1; return [(s * n) / g, (s * d) / g]; };
const tex = (n, d) => { const [a, b] = fr(n, d); return b === 1 ? `${a}` : `${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${b}}`; };
const QF = (stem, n, d, ex) => { const [a, b] = fr(n, d); return { type: 'number', stem, answer: a / b, displayAnswer: b === 1 ? `${a}` : `${a}/${b}`, tol: 0.001, explanation: ex, generated: true }; };
const f = (a, b) => `\\dfrac{${a}}{${b}}`;

export const GOC_GEN = {
  'g01/1': [
    () => { const a = nz(-15, 15); const b = nz(-15, 15); return Q(`Tính $${a} + ${p(b)}$.`, a + b, `Từ $${a}$ bước sang ${b > 0 ? 'phải' : 'trái'} $${Math.abs(b)}$ bước, tới $${a + b}$.`); },
    () => { const a = ri(-12, 12); const b = nz(-12, 12); return Q(`Tính $${a} - ${p(b)}$.`, a - b, `Đổi thành cộng số đối: $${a} + ${p(-b)} = ${a - b}$.`); },
    () => { const a = nz(-9, 9); const b = nz(-9, 9); return Q(`Tính $${p(a)} \\cdot ${p(b)}$.`, a * b, `$${Math.abs(a)} \\cdot ${Math.abs(b)} = ${Math.abs(a * b)}$, hai số ${a * b > 0 ? 'cùng dấu nên dương' : 'khác dấu nên âm'}.`); },
    () => { const a = ri(-9, 15); const b = ri(2, 6); const u = ri(-6, 6); const w = nz(-6, 6); return Q(`Tính $${a} - ${b} \\cdot (${u} ${sg(w)})$.`, a - b * (u + w), `Trong ngoặc: $${u + w}$. Nhân: $${b} \\cdot ${p(u + w)} = ${b * (u + w)}$. Cuối cùng $${a} - ${p(b * (u + w))} = ${a - b * (u + w)}$.`); },
  ],
  'g01/2': [
    () => { const [a, b] = pick([[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [4, 7], [5, 8], [2, 9]]); const k = ri(2, 9); return QF(`Rút gọn $${f(a * k, b * k)}$.`, a, b, `Chia cả tử và mẫu cho $${k}$: $${f(a, b)}$.`); },
    () => { const b = ri(2, 8); let d = ri(2, 8); if (d === b) d += 1; const a = ri(1, b - 1); const c = ri(1, d - 1); const s = pick([1, -1]); const m = (b * d) / gcd(b, d); return QF(`Tính $${f(a, b)} ${s > 0 ? '+' : '-'} ${f(c, d)}$.`, (a * m) / b + (s * c * m) / d, m, `Mẫu chung $${m}$: $${f((a * m) / b, m)} ${s > 0 ? '+' : '-'} ${f((c * m) / d, m)} = ${tex((a * m) / b + (s * c * m) / d, m)}$.`); },
    () => { const b = ri(2, 9); const a = pick([1, 2, 3, 4, 5, 7, 8].filter((v) => v !== b)); const d = ri(2, 9); const c = pick([1, 2, 3, 4, 5, 7, 8].filter((v) => v !== d)); return QF(`Tính $${f(a, b)} \\cdot ${f(c, d)}$.`, a * c, b * d, `$${f(`${a} \\cdot ${c}`, `${b} \\cdot ${d}`)} = ${tex(a * c, b * d)}$.`); },
    () => { const b = ri(2, 9); const a = pick([1, 2, 3, 4, 5, 7, 8].filter((v) => v !== b)); const d = ri(2, 9); const c = pick([1, 2, 3, 4, 5, 7, 8].filter((v) => v !== d)); return QF(`Tính $${f(a, b)} : ${f(c, d)}$.`, a * d, b * c, `Lật phân số sau: $${f(a, b)} \\cdot ${f(d, c)} = ${tex(a * d, b * c)}$.`); },
  ],
  'g01/3': [
    () => { const n = ri(3, 9); const g = ri(4, 25); const m = ri(2, 15); return Q(`$${n}$ hộp giá $${n * g}$ nghìn đồng. $${m}$ hộp giá bao nhiêu nghìn đồng?`, m * g, `Một hộp $${n * g} : ${n} = ${g}$ nghìn. $${m}$ hộp là $${m * g}$ nghìn.`); },
    () => { const pc = pick([5, 10, 15, 20, 25, 30, 40, 60, 75]); const A = ri(2, 30) * 20; return Q(`$${pc}\\%$ của $${A}$ bằng bao nhiêu?`, (pc * A) / 100, `$\\dfrac{${pc}}{100} \\cdot ${A} = ${vn((pc * A) / 100)}$.`); },
    () => { const pc = pick([5, 10, 15, 20, 25, 30, 40]); const A = ri(2, 30) * 20; const s = pick([1, -1]); const v = A * (1 + (s * pc) / 100); return Q(`$${A}$ ${s > 0 ? 'tăng' : 'giảm'} $${pc}\\%$ thì ${s > 0 ? 'thành' : 'còn'} bao nhiêu?`, v, `Nhân với $${vn(1 + (s * pc) / 100)}$: $${vn(v)}$.`); },
    () => { const v = ri(2, 30); const k = pick([0, 1, 2]); if (k === 0) return Q(`$${v}\\text{ m/s}$ bằng bao nhiêu km/h?`, v * 3.6, `$${v} \\cdot 3{,}6 = ${vn(v * 3.6)}$.`); if (k === 1) return Q(`$${vn(v / 10)}$ giờ bằng bao nhiêu phút?`, v * 6, `$${vn(v / 10)} \\cdot 60 = ${v * 6}$.`); return Q(`$${vn(v / 10)}\\text{ m}^2$ bằng bao nhiêu $\\text{cm}^2$?`, v * 1000, `$1\\text{ m}^2 = 10\\,000\\text{ cm}^2$ nên được $${v * 1000}$.`); },
  ],
  'g01/4': [
    () => { const a = pick([2, 3, 5, 7, 10]); const m = ri(4, 9); const n = ri(2, 9); const s = pick([0, 1]); const k = s ? m + n : m + 4; return s ? Q(`Tìm $k$ biết $${a}^{${m}} \\cdot ${a}^{${n}} = ${a}^k$.`, k, `Nhân thì cộng mũ: $${m} + ${n} = ${k}$.`) : Q(`Tìm $k$ biết $${a}^{${m + 4 + n}} : ${a}^{${n}} = ${a}^k$.`, k, `Chia thì trừ mũ: $${m + 4 + n} - ${n} = ${k}$.`); },
    () => { const a = ri(2, 9); const n = ri(0, 2); return QF(`Tính $${a}^{${n ? -n : 0}}$.`, 1, a ** n, n ? `$\\dfrac{1}{${a}^{${n}}} = \\dfrac{1}{${a ** n}}$.` : 'Số khác $0$ mũ $0$ bằng $1$.'); },
    () => { const a = ri(1, 4); const b = ri(1, 2); const m = ri(-6, 8); const n = ri(-6, 8); return Q(`$(${a} \\cdot 10^{${m}}) \\cdot (${b} \\cdot 10^{${n}}) = ${a * b} \\cdot 10^k$. Tìm $k$.`, m + n, `Cộng mũ: $${m} + ${p(n)} = ${m + n}$.`); },
    () => { const a = ri(2, 9); const b = pick([2, 3, 5, 6, 7]); return Q(`$\\sqrt{${a * a * b}} = a\\sqrt{${b}}$. Tìm $a$.`, a, `$${a * a * b} = ${a * a} \\cdot ${b}$ nên đưa $${a}$ ra ngoài.`); },
  ],
  'g02/1': [
    () => { const a = nz(-6, 6); const b = nz(-9, 9); const x = nz(-6, 6); return Q(`Tính $${cx(a)} ${sg(b)}$ khi $x = ${x}$.`, a * x + b, `$${a} \\cdot ${p(x)} ${sg(b)} = ${a * x + b}$.`); },
    () => { const a = nz(-9, 9); const b = nz(-9, 9); return Q(`$${cx(a)} ${scx(b)} = kx$. Tìm $k$.`, a + b, `$${a} ${sg(b)} = ${a + b}$.`); },
    () => { const a = nz(-6, 6); const b = nz(-8, 8); return Q(`$${a}(x ${sg(b)}) = ${cx(a)} + k$. Tìm $k$.`, a * b, `$${a} \\cdot ${p(b)} = ${a * b}$.`); },
    () => { const a = nz(-8, 8); const b = nz(-8, 8); return Q(`$(x ${sg(a)})(x ${sg(b)}) = x^2 + mx + n$. Tính $m + n$.`, a + b + a * b, `$m = ${a} ${sg(b)} = ${a + b}$, $n = ${a} \\cdot ${p(b)} = ${a * b}$. Tổng $${a + b + a * b}$.`); },
  ],
  'g02/2': [
    () => { const x = nz(-12, 12); const a = nz(-9, 9); return Math.random() < 0.5 ? Q(`Giải $x ${sg(a)} = ${x + a}$.`, x, `$x = ${x + a} ${sg(-a)} = ${x}$.`) : Q(`Giải $${cx(a)} = ${a * x}$.`, x, `Chia hai vế cho $${a}$: $x = ${x}$.`); },
    () => { const x = nz(-9, 9); const a = ri(4, 9); const c = ri(1, 3); const b = nz(-12, 12); const d = (a - c) * x + b; return Q(`Giải $${a}x ${sg(b)} = ${cx(c)}${d ? ` ${sg(d)}` : ''}$.`, x, `$${cx(a - c)} = ${d - b}$, $x = ${x}$.`); },
    () => { const x = nz(-9, 9); const a = ri(2, 6); const b = nz(-6, 6); return Q(`Giải $${a}(x ${sg(b)}) = ${a * (x + b)}$.`, x, `Chia $${a}$: $x ${sg(b)} = ${x + b}$, $x = ${x}$.`); },
    () => { const x = nz(-7, 9); const y = nz(-7, 9); return Q(`Cho $x + y = ${x + y}$ và $x - y = ${x - y}$. Tìm $x$.`, x, `Cộng hai phương trình: $2x = ${2 * x}$, $x = ${x}$.`); },
  ],
  'g02/3': [
    () => { const x = ri(3, 20); const a = ri(2, 7); const b = ri(2, 20); return Q(`Gấp $${a}$ lần một số rồi cộng $${b}$ được $${a * x + b}$. Tìm số đó.`, x, `$${a}x + ${b} = ${a * x + b}$, $x = ${x}$.`); },
    () => { const x = ri(8, 40); const d = ri(3, 15); return Q(`Hai số hơn kém nhau $${d}$, tổng bằng $${2 * x + d}$. Tìm số nhỏ.`, x, `$x + x + ${d} = ${2 * x + d}$, $x = ${x}$.`); },
    () => { const n = ri(15, 40); const x = ri(4, n - 4); return Q(`Có $${n}$ xe gồm xe máy ($2$ bánh) và ô tô ($4$ bánh), tổng $${4 * x + 2 * (n - x)}$ bánh. Có bao nhiêu ô tô?`, x, `$4x + 2(${n} - x) = ${4 * x + 2 * (n - x)}$, $2x = ${2 * x}$, $x = ${x}$.`); },
    () => { const a = ri(3, 6) * 10; const b = ri(3, 6) * 10; const h = ri(2, 5); return Q(`Hai xe cách nhau $${(a + b) * h}\\text{ km}$ đi ngược chiều, tốc độ $${a}$ và $${b}\\text{ km/h}$. Sau bao nhiêu giờ thì gặp nhau?`, h, `Mỗi giờ gần thêm $${a + b}\\text{ km}$: $${(a + b) * h} : ${a + b} = ${h}$.`); },
  ],
  'g02/4': [
    () => { const a = nz(-12, 12); return Q(`$(x ${sg(a)})^2 = x^2 + mx + n$. Tính $m + n$.`, 2 * a + a * a, `$m = 2 \\cdot ${p(a)} = ${2 * a}$, $n = ${a * a}$.`); },
    () => { const a = nz(-8, 8); let b = nz(-8, 8); if (a + b === 0) b += b > 0 ? 1 : -1; return Q(`$x^2 ${scx(a + b)} ${sg(a * b)} = (x ${sg(a)})(x + k)$. Tìm $k$.`, b, `Cần $${a} \\cdot k = ${a * b}$ và $${a} + k = ${a + b}$, nên $k = ${b}$.`); },
    () => { const a = nz(-8, 5); const b = a + ri(1, 8); if (!b || a + b === 0) return GOC_GEN['g02/4'][2](); return Q(`Tìm nghiệm **lớn hơn** của $x^2 ${scx(-(a + b))} ${sg(a * b)} = 0$.`, b, `$(x ${sg(-a)})(x ${sg(-b)}) = 0$, nghiệm $${a}$ và $${b}$.`); },
    () => { const a = ri(1, 4); const b = nz(-8, 8); const c = nz(-6, 6); return Q(`Tính $\\Delta$ của $${cx(a, 'x^2')} ${scx(b)} ${sg(c)} = 0$.`, b * b - 4 * a * c, `$${p(b)}^2 - 4 \\cdot ${a} \\cdot ${p(c)} = ${b * b - 4 * a * c}$.`); },
  ],
  'g02/5': [
    () => { const a = ri(-8, 3); const b = a + ri(3, 10); const l = ri(0, 1); const h = ri(0, 1); return Q(`Có bao nhiêu số nguyên thuộc $${l ? '[' : '('}${a}; ${b}${h ? ']' : ')'}$?`, b - a - 1 + l + h, `Từ $${l ? a : a + 1}$ đến $${h ? b : b - 1}$ có $${b - a - 1 + l + h}$ số.`); },
    () => { const a = ri(2, 6); const k = ri(-8, 8); const b = ri(-9, 9) || 4; const rem = ri(1, a - 1); return Q(`Tìm số nguyên **lớn nhất** thoả $${a}x ${sg(b)} \\le ${a * k + b + rem}$.`, k, `$${a}x \\le ${a * k + rem}$, $x \\le ${vn(+(k + rem / a).toFixed(2))}$, số nguyên lớn nhất là $${k}$.`); },
    () => { const a = ri(-6, 2); const b = a + ri(2, 8); return Q(`Có bao nhiêu số nguyên thoả $${2 * a + 1} \\le 2x + 1 \\le ${2 * b + 1}$?`, b - a + 1, `Trừ $1$, chia $2$: $${a} \\le x \\le ${b}$, có $${b - a + 1}$ số.`); },
    () => { const a = nz(-7, 2); const b = a + ri(2, 8); if (!b) return GOC_GEN['g02/5'][3](); return Q(`Có bao nhiêu số nguyên thoả $(x ${sg(-a)})(x ${sg(-b)}) \\le 0$?`, b - a + 1, `Ở giữa hai nghiệm: $${a} \\le x \\le ${b}$, có $${b - a + 1}$ số.`); },
  ],
  'g03/1': [
    () => { const a = ri(-8, 8); const b = a + 2 * nz(-6, 6); return Q(`Trung điểm của $A(${a}; 1)$ và $B(${b}; 5)$ có hoành độ bằng bao nhiêu?`, (a + b) / 2, `$\\dfrac{${a} ${sg(b)}}{2} = ${(a + b) / 2}$.`); },
    () => { const b = nz(-6, 6); const c = nz(-9, 9); const x = nz(-4, 4); return Q(`$f(x) = x^2 ${scx(b)} ${sg(c)}$. Tính $f(${x})$.`, x * x + b * x + c, `$${x * x} ${sg(b * x)} ${sg(c)} = ${x * x + b * x + c}$.`); },
    () => { const a = nz(-5, 5); const x1 = ri(-4, 3); const d = ri(1, 4); const y1 = ri(-6, 8); return Q(`Tính độ dốc của đường thẳng qua $(${x1}; ${y1})$ và $(${x1 + d}; ${y1 + a * d})$.`, a, `$\\dfrac{${y1 + a * d} - ${p(y1)}}{${x1 + d} - ${p(x1)}} = \\dfrac{${a * d}}{${d}} = ${a}$.`); },
    () => { const h = nz(-5, 5); const k = ri(-6, 9); const c = h * h + k; return Q(`Giá trị nhỏ nhất của $y = x^2 ${scx(-2 * h)}${c ? ` ${sg(c)}` : ''}$ bằng bao nhiêu?`, k, `Đỉnh tại $x = ${h}$: $y = ${h * h} - ${2 * h * h}${c ? ` ${sg(c)}` : ''} = ${k}$.`); },
  ],
  'g03/2': [
    () => { const a = ri(20, 80); const b = ri(20, 80); return Q(`Tam giác có hai góc $${a}^\\circ$ và $${b}^\\circ$. Góc còn lại bao nhiêu độ?`, 180 - a - b, `$180 - ${a} - ${b} = ${180 - a - b}$.`); },
    () => { const a = ri(3, 12); const b = ri(3, 12); const h = 2 * ri(1, 6); return Q(`Hình thang có hai đáy $${a}$ và $${b}$, chiều cao $${h}$. Diện tích bằng bao nhiêu?`, ((a + b) * h) / 2, `$\\dfrac{(${a} + ${b}) \\cdot ${h}}{2} = ${((a + b) * h) / 2}$.`); },
    () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]); const k = ri(1, 4); return Math.random() < 0.5 ? Q(`Hai cạnh góc vuông $${a * k}$ và $${b * k}$. Cạnh huyền bằng bao nhiêu?`, c * k, `$\\sqrt{${(a * k) ** 2} + ${(b * k) ** 2}} = ${c * k}$.`) : Q(`Cạnh huyền $${c * k}$, một cạnh góc vuông $${a * k}$. Cạnh kia bằng bao nhiêu?`, b * k, `$\\sqrt{${(c * k) ** 2} - ${(a * k) ** 2}} = ${b * k}$.`); },
    () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]); const w = pick(['sin', 'cos', 'tan']); const [n, d] = { sin: [a, c], cos: [b, c], tan: [a, b] }[w]; return QF(`Tam giác vuông có cạnh đối góc $\\alpha$ là $${a}$, cạnh kề là $${b}$. Tính $\\${w}\\alpha$.`, n, d, `Cạnh huyền $${c}$. $\\${w}\\alpha = \\dfrac{${n}}{${d}}$.`); },
  ],
  'g03/3': [
    () => { const a = ri(2, 10) * 10; const pc = pick([10, 20, 30, 50, 80]); return Q(`Tháng trước bán $${a}$ cái, tháng này bán $${a + (a * pc) / 100}$ cái. Tăng bao nhiêu phần trăm?`, pc, `Tăng $${(a * pc) / 100}$, chia cho số cũ $${a}$: $${pc}\\%$.`); },
    () => { const v = ri(2, 9); const t = pick([5, 10, 20]); const a = ri(10, 40); return Q(`Nhiệt độ từ $${a}$ độ lên $${a + v * t}$ độ trong $${t}$ phút. Trung bình mỗi phút tăng bao nhiêu độ?`, v, `$${v * t} : ${t} = ${v}$.`); },
    () => { const n = ri(3, 6); const m = ri(5, 9); const z = m + (n + 1) * pick([-1, 1, 2]); return Q(`$${n}$ số có trung bình $${m}$. Thêm số $${z}$ thì trung bình mới là bao nhiêu?`, (n * m + z) / (n + 1), `Tổng mới $${n * m} ${sg(z)} = ${n * m + z}$, chia $${n + 1}$ được $${(n * m + z) / (n + 1)}$.`); },
    () => { const d = pick([0.8, 0.9, 1.2, 2.7, 7.8]); const v = ri(1, 9) * 50; return Q(`Một chất có khối lượng riêng $${vn(d)}\\text{ g/cm}^3$. $${v}\\text{ cm}^3$ chất đó nặng bao nhiêu gam?`, d * v, `$${vn(d)} \\cdot ${v} = ${vn(d * v)}$.`); },
  ],
};

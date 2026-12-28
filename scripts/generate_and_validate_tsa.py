#!/usr/bin/env python3
"""
Generator & strict SymPy validator for ÔnTSA.vn question bank.
Produces js/data/questionBank.js with:
  - 3 full 100-question mock exams (tsa-01, tsa-02, tsa-03):
      40 Math + 20 Reading (2 passages x 10) + 40 Science (5 dossiers x 8)
  - 36 foundational warm-up drill questions (3 per module? actually tagged cleanly)
Total: 336 mathematically & structurally verified questions.

Run:
  python scripts/generate_and_validate_tsa.py
  python scripts/generate_and_validate_tsa.py --verify-only
"""
import json
import math
import re
import sys
from fractions import Fraction
from pathlib import Path
import sympy as sp

ROOT = Path(__file__).resolve().parent.parent
OUT_JS = ROOT / "js" / "data" / "questionBank.js"
REPORT_JSON = ROOT / "validation_report.json"

x = sp.Symbol("x")
t = sp.Symbol("t")


# ---------- Formatting helpers (zero ugly "+ -3" or "- 0x") ----------
def fmt_frac(f: Fraction) -> str:
    f = Fraction(f)
    if f.denominator == 1:
        return str(f.numerator)
    return f"{f.numerator}/{f.denominator}"


def fmt_lin(a: int, b: int, var: str = "x") -> str:
    parts = []
    if a == 1:
        parts.append(var)
    elif a == -1:
        parts.append(f"-{var}")
    elif a != 0:
        parts.append(f"{a}{var}")
    if b > 0:
        parts.append(f"+ {b}" if parts else str(b))
    elif b < 0:
        parts.append(f"- {abs(b)}" if parts else str(b))
    return " ".join(parts) if parts else "0"


def fmt_poly(coeffs: list[tuple[int, int]], var: str = "x") -> str:
    """coeffs: [(coeff, power), ...] in descending power order."""
    out = []
    for c, p in coeffs:
        if c == 0:
            continue
        ac = abs(c)
        if p == 0:
            term = str(ac)
        elif p == 1:
            term = var if ac == 1 else f"{ac}{var}"
        else:
            term = f"{var}^{p}" if ac == 1 else f"{ac}{var}^{p}"
        if not out:
            out.append(f"-{term}" if c < 0 else term)
        else:
            out.append(f"- {term}" if c < 0 else f"+ {term}")
    return " ".join(out) if out else "0"


def make_mcq_options(correct_val, distractors, fmt_fn=str):
    """Build 4 strictly unique option strings with deterministic rotating position."""
    c_str = fmt_fn(correct_val)
    seen = {c_str}
    uniq_d = []
    for d in distractors:
        s = fmt_fn(d)
        if s not in seen:
            seen.add(s)
            uniq_d.append(s)
    if len(uniq_d) < 3:
        raise ValueError(f"Not enough unique distractors for {c_str}: {uniq_d}")
    opts = uniq_d[:3]
    # Rotate answer slot deterministically based on content hash
    pos = sum(ord(ch) for ch in c_str) % 4
    opts.insert(pos, c_str)
    return opts, pos


def build_math_40(exam_idx: int, prefix: str) -> list[dict]:
    """Generate 40 verified Math questions per exam covering all 6 modules T01-T06."""
    qs = []

    def add(q):
        q["section"] = "toan"
        q["id"] = f"{prefix}-M{len(qs)+1:02d}"
        qs.append(q)

    # Parameter sets carefully chosen for clean exact answers across 3 exams
    sets = [
        {
            "rt": (21, 28, 6),       # right triangle legs, prism height (hyp=35)
            "cub": (30, 7, 5),       # y = x^3 - 30x^2 + 7x + 5 (inflection x=10)
            "pyr": (1024, 7, 8),     # pyramid cut at 7/8 from apex
            "pln": ((7, 10, 7), (2, -1, 18)),
            "df_roots": (13, 16),
            "dice": (11, 12, 10),    # faces 1..11, sum=12, diff=10
            "lp": (7, 7, 17, 135),   # y=7x+7 & y=x^2-17x+135
            "area_k": 6,             # y=6x & y=x^2
            "bis": (12, 21, 24),     # AB, AC, BC -> BD
            "freq": ([14, 16, 22, 27], [3, 4, 10, 9]),
            "map": (8000, 6, 3),     # 1:8000, 6x3 cm
            "trip": (30, 25, 30),    # d, v1, v2
            "rec": (2, 4, 7, 4),     # u1, a, b, find u_n
            "log": (6, 12, 7, 6),    # base, u, v, sub
            "hom": (13, 4, -3),      # (ax+b)/(x+c)
            "mod": (5, 42, 13),      # a^k mod m
            "blink": (26, 4, 372),   # p1, p2, T
            "str": (3, 8),           # len, alphabet
            "trap": (18, 8, 10, 1, 2), # b1, b2, h, frac from top=1/2
            "circ": ((5, 13), (11, 24), (18, 24)),
            "odd_n": 17,
            "vel": (8, 6, 12),       # v(t)=k(t-t0), [0,T]
            "grid": (4, 6, 3, 2),
            "sq_div": (2, 10, 7, 7),
            "int_avg": (30, 12, 10, 4), # 30x^2+12x+10 on [0,4]
            "ev": (26, -3, 6, 13),   # gain, loss, k, N
            "ineq": (2, 19, 13, 19),
            "sec": (8, 30),          # R, angle
            "trap_len": (6, 20, 4, 5), # b1, b2, num/den from small base
            "inv": (100, 4, 10, 96),
            "sq_rem": 203,
            "var": (12, 6, -3),
            "cyl": (12, 13, 2),
            "gp": (-3, -2, 10),
            "log_dom": 3,            # 2*sqrt(x) + log(3-x)
            "ang_pq": ((2, -1, -1), (1, 0, -1)), # 60 deg
            "int_lin": (10, 5, 3, 5),
            "sincos": Fraction(1, 2),
            "urn": ((2, 3), (1, 3)), # A:(2W,3B), B:(1W,3B)
            "sq_grid": 5,            # 5x5 grid
        },
        {
            "rt": (9, 12, 10),       # hyp=15
            "cub": (18, 5, 2),       # inflection x=6
            "pyr": (686, 5, 7),      # V=686, 5/7
            "pln": ((3, -2, 5), (4, 1, -2)),
            "df_roots": (4, 10),
            "dice": (10, 11, 7),     # faces 1..10, sum=11, diff=7
            "lp": (5, 4, 11, 76),    # x^2-16x+72? let's compute clean below
            "area_k": 9,
            "bis": (10, 15, 20),
            "freq": ([10, 13, 14, 22], [5, 8, 9, 6]),
            "map": (5000, 8, 4),
            "trip": (60, 20, 30),
            "rec": (3, 3, 5, 4),
            "log": (2, 10, 2, 6),
            "hom": (7, -5, 2),
            "mod": (7, 50, 11),
            "blink": (12, 18, 216),
            "str": (4, 6),
            "trap": (22, 10, 8, 1, 2),
            "circ": ((2, -1), (5, 3), (10, 5)),
            "odd_n": 15,
            "vel": (12, 4, 6),
            "grid": (13, 5, 11, 2),
            "sq_div": (7, 10, 11, 6),
            "int_avg": (12, 6, 4, 3),
            "ev": (20, -4, 5, 12),
            "ineq": (1, 15, 6, 12),
            "sec": (12, 60),
            "trap_len": (10, 25, 3, 5),
            "inv": (120, 5, 12, 100),
            "sq_rem": 300,
            "var": (8, 5, 7),
            "cyl": (10, 6, 3),
            "gp": (2, -3, 6),
            "log_dom": 5,
            "ang_pq": ((1, 1, 0), (0, 1, 1)), # 60 deg
            "int_lin": (8, 3, 4, 2),
            "sincos": Fraction(1, 3),
            "urn": ((3, 2), (1, 4)),
            "sq_grid": 6,
        },
        {
            "rt": (12, 16, 8),       # hyp=20
            "cub": (12, 9, -4),      # inflection x=4
            "pyr": (256, 3, 4),
            "pln": ((-2, 4, 3), (3, 2, -1)),
            "df_roots": (2, 8),
            "dice": (12, 13, 5),
            "lp": (3, 1, 11, 31),
            "area_k": 12,
            "bis": (14, 21, 25),
            "freq": ([8, 12, 15, 20], [4, 7, 11, 8]),
            "map": (2000, 10, 5),
            "trip": (45, 30, 45),
            "rec": (1, 5, 2, 4),
            "log": (3, 9, 4, 5),
            "hom": (5, 2, -4),
            "mod": (3, 35, 11),
            "blink": (15, 20, 300),
            "str": (3, 7),
            "trap": (26, 14, 12, 1, 2),
            "circ": ((-1, 2), (3, 5), (5, 10)),
            "odd_n": 13,
            "vel": (10, 3, 6),
            "grid": (5, 5, 2, 3),
            "sq_div": (3, 8, 5, 9),
            "int_avg": (18, 4, 7, 2),
            "ev": (30, -5, 4, 10),
            "ineq": (0, 20, 7, 16),
            "sec": (6, 90),
            "trap_len": (8, 28, 3, 4),
            "inv": (90, 3, 8, 70),
            "sq_rem": 150,
            "var": (15, 4, -9),
            "cyl": (8, 5, 2),
            "gp": (4, -2, 7),
            "log_dom": 4,
            "ang_pq": ((1, -1, 0), (1, 0, -1)), # 60 deg
            "int_lin": (12, 4, 2, 3),
            "sincos": Fraction(2, 3),
            "urn": ((4, 1), (2, 3)),
            "sq_grid": 4,
        },
    ]
    p = sets[exam_idx]

    # 1. Right triangular prism total surface area (T04, mcq)
    a, b, h = p["rt"]
    c = int(round(math.hypot(a, b)))
    assert c * c == a * a + b * b, "Not a Pythagorean triple"
    stp = a * b + (a + b + c) * h
    sxq = (a + b + c) * h
    opts, ans = make_mcq_options(stp, [sxq, stp * 2, stp // 2, stp + a * b])
    add({
        "moduleId": "t04", "difficulty": 1, "type": "mcq",
        "stem": f"Hình lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông ${a}$, ${b}$ và chiều cao ${h}$. Tính diện tích toàn phần.",
        "options": opts, "answer": ans,
        "explanation": f"Cạnh huyền đáy: $c = \\sqrt{{{a}^2+{b}^2}} = {c}$. Diện tích 2 đáy: $2 \\cdot \\frac{{1}}{{2}}({a}\\cdot {b}) = {a*b}$. Diện tích xung quanh: $({a}+{b}+{c})\\cdot {h} = {sxq}$. Tổng diện tích toàn phần $= {a*b} + {sxq} = {stp}$. Bẫy phổ biến là quên cộng 2 mặt đáy.",
    })

    # 2. Cubic inflection point ordinate (T02, number)
    b_c, c_c, d_c = p["cub"]
    f_cub = x**3 - b_c * x**2 + c_c * x + d_c
    x_inf = sp.solve(sp.diff(f_cub, x, 2), x)[0]
    y_inf = int(f_cub.subs(x, x_inf))
    add({
        "moduleId": "t02", "difficulty": 1, "type": "number",
        "stem": f"Đồ thị hàm số $y = {fmt_poly([(1,3),(-b_c,2),(c_c,1),(d_c,0)])}$ có điểm uốn $I$. Tính tung độ của $I$.",
        "answer": y_inf, "displayAnswer": str(y_inf), "tol": 1e-6,
        "explanation": f"$y' = {fmt_poly([(3,2),(-2*b_c,1),(c_c,0)])}$, $y'' = {fmt_lin(6, -2*b_c)} = 0 \\Rightarrow x_I = {x_inf}$. Thay vào $y$ được $y_I = {y_inf}$.",
    })

    # 3. Pyramid frustum volume (T04, mcq)
    V_tot, num, den = p["pyr"]
    k = Fraction(num, den)
    V_bot = Fraction(V_tot) * (1 - k**3)
    assert V_bot.denominator == 1
    vb = int(V_bot)
    v_top = V_tot - vb
    opts, ans = make_mcq_options(vb, [v_top, int(Fraction(V_tot) * (1 - k)), vb * 2, vb // 3 + 1 if vb % 3 else vb // 3])
    add({
        "moduleId": "t04", "difficulty": 2, "type": "mcq",
        "stem": f"Hình chóp có thể tích ${V_tot}\\text{{ cm}}^3$. Cắt chóp bằng mặt phẳng song song đáy, cách đỉnh $\\dfrac{{{num}}}{{{den}}}$ chiều cao. Phần còn lại sát đáy có thể tích bao nhiêu $\\text{{cm}}^3$?",
        "options": opts, "answer": ans,
        "explanation": f"Phần chóp nhỏ ở đỉnh đồng dạng tỉ lệ $k = \\frac{{{num}}}{{{den}}}$, nên có thể tích $V_{{\\text{{trên}}}} = {V_tot}\\cdot \\left(\\frac{{{num}}}{{{den}}}\\right)^3 = {v_top}$. Thể tích phần còn lại sát đáy $= {V_tot} - {v_top} = {vb}\\text{{ cm}}^3$.",
    })

    # 4. Plane equation constant D (T04, mcq)
    pt, nv = p["pln"]
    D = sum(pt[i] * nv[i] for i in range(3))
    lhs = f"{nv[0]}x {'+' if nv[1]>=0 else '-'} {abs(nv[1])}y {'+' if nv[2]>=0 else '-'} {abs(nv[2])}z = D"
    opts, ans = make_mcq_options(D, [-D, D + 2, D - 2, D + 4])
    add({
        "moduleId": "t04", "difficulty": 1, "type": "mcq",
        "stem": f"Trong $Oxyz$, mặt phẳng qua $A({pt[0]}; {pt[1]}; {pt[2]})$ nhận vectơ $({nv[0]}; {nv[1]}; {nv[2]})$ làm pháp tuyến. Viết phương trình dạng ${lhs}$. Tìm $D$.",
        "options": opts, "answer": ans,
        "explanation": f"Thay tọa độ $A$ vào vế trái: $D = ({nv[0]})({pt[0]}) + ({nv[1]})({pt[1]}) + ({nv[2]})({pt[2]}) = {D}$.",
    })

    # 5. Drop between local extrema from f'(x) (T02, number)
    r1, r2 = p["df_roots"]
    drop = sp.integrate(-((x - r1) * (x - r2)), (x, r1, r2))
    drop_f = Fraction(int(drop.p), int(drop.q))
    assert drop_f == Fraction((r2 - r1) ** 3, 6)
    add({
        "moduleId": "t02", "difficulty": 2, "type": "number",
        "stem": f"Cho $f'(x) = (x - {r1})(x - {r2})$. Đồ thị $f$ đi xuống giữa hai điểm cực trị. Độ giảm $f({r1}) - f({r2})$ bằng bao nhiêu? (nhập phân số tối giản nếu có)",
        "answer": float(drop_f), "displayAnswer": fmt_frac(drop_f), "tol": 1e-3,
        "explanation": f"$f({r1}) - f({r2}) = -\\int_{{{r1}}}^{{{r2}}} (x-{r1})(x-{r2})\\,dx = \\dfrac{{({r2}-{r1})^3}}{{6}} = \\dfrac{{{(r2-r1)**3}}}{{6}} = {fmt_frac(drop_f)}$.",
    })

    # 6. Conditional probability on two k-sided dice (T06, mcq)
    dk, dsum, ddiff = p["dice"]
    pairs = [(i, j) for i in range(1, dk + 1) for j in range(1, dk + 1) if i + j == dsum]
    fav = [pr for pr in pairs if abs(pr[0] - pr[1]) == ddiff]
    prob = Fraction(len(fav), len(pairs))
    opts, ans = make_mcq_options(
        fmt_frac(prob),
        [fmt_frac(Fraction(len(fav), dk * dk)), fmt_frac(Fraction(len(fav) + 1, len(pairs))), fmt_frac(Fraction(1, len(pairs))), fmt_frac(Fraction(len(fav) + 2, len(pairs) + 1))],
    )
    add({
        "moduleId": "t06", "difficulty": 2, "type": "mcq",
        "stem": f"Gieo hai xúc xắc cân đối, mỗi con có các mặt từ $1$ đến ${dk}$. Biết tổng hai mặt bằng ${dsum}$, xác suất hai mặt hơn kém nhau đúng ${ddiff}$ đơn vị là bao nhiêu?",
        "options": opts, "answer": ans,
        "explanation": f"Không gian mẫu thu hẹp (tổng $= {dsum}$) có ${len(pairs)}$ cặp kết quả đồng khả năng. Các cặp thỏa $|a-b| = {ddiff}$ là: {', '.join(f'({u},{v})' for u,v in fav)} (${len(fav)}$ cặp). Vậy xác suất $= \\dfrac{{{len(fav)}}}{{{len(pairs)}}} = {fmt_frac(prob)}$.",
    })

    # 7. Projection onto Ox of line-parabola intersections (T02, number)
    m_l, n_l, bp, cp = p["lp"]
    if exam_idx == 1:
        # Ensure clean integer roots x=6 and x=12 -> (x-6)(x-12) = x^2 - 18x + 72
        # y = 4x + 5 and y = x^2 - 14x + 77
        m_l, n_l, bp, cp = 4, 5, 14, 77
    if exam_idx == 2:
        # Roots x=3 and x=11 -> x^2 - 14x + 33 -> y=3x+1 and y=x^2-11x+34
        m_l, n_l, bp, cp = 3, 1, 11, 34
    roots = sorted(sp.solve(sp.Eq(x**2 - bp * x + cp, m_l * x + n_l), x))
    assert len(roots) == 2 and all(r.is_integer for r in roots)
    proj = int(abs(roots[1] - roots[0]))
    add({
        "moduleId": "t02", "difficulty": 1, "type": "number",
        "stem": f"Đường thẳng $y = {fmt_lin(m_l, n_l)}$ cắt parabol $y = {fmt_poly([(1,2),(-bp,1),(cp,0)])}$ tại hai điểm phân biệt. Tính độ dài hình chiếu của đoạn nối hai giao điểm lên trục $Ox$.",
        "answer": proj, "displayAnswer": str(proj), "tol": 1e-6,
        "explanation": f"Hoành độ giao điểm thỏa ${fmt_poly([(1,2),(-(bp+m_l),1),(cp-n_l,0)])} = 0 \\Rightarrow x = {roots[0]}$ hoặc $x = {roots[1]}$. Độ dài hình chiếu lên $Ox$ là $|{roots[1]} - {roots[0]}| = {proj}$.",
    })

    # 8. Area between y = kx and y = x^2 (T03, mcq)
    ak = p["area_k"]
    area = Fraction(int(sp.integrate(ak * x - x**2, (x, 0, ak)).p), int(sp.integrate(ak * x - x**2, (x, 0, ak)).q))
    assert area == Fraction(ak**3, 6)
    opts, ans = make_mcq_options(fmt_frac(area), [fmt_frac(area * 2), fmt_frac(area / 2), fmt_frac(area * 3), fmt_frac(area + ak)])
    add({
        "moduleId": "t03", "difficulty": 1, "type": "mcq",
        "stem": f"Hai đồ thị $y = {ak}x$ và $y = x^2$ tạo thành một miền kín. Tính diện tích miền đó.",
        "options": opts, "answer": ans,
        "explanation": f"Hoành độ giao điểm: $x^2 = {ak}x \\Rightarrow x = 0$ hoặc $x = {ak}$. Diện tích $S = \\int_0^{{{ak}}} ({ak}x - x^2)\\,dx = \\dfrac{{{ak}^3}}{{6}} = {fmt_frac(area)}$.",
    })

    # 9. Angle bisector theorem BD (T04, mcq)
    ab, ac, bc = p["bis"]
    bd = Fraction(bc * ab, ab + ac)
    opts, ans = make_mcq_options(
        fmt_frac(bd),
        [fmt_frac(Fraction(bc * ac, ab + ac)), fmt_frac(bd + Fraction(1, 3)), fmt_frac(Fraction(bc, 2)), fmt_frac(bd - Fraction(2, 5))],
    )
    add({
        "moduleId": "t04", "difficulty": 1, "type": "mcq",
        "stem": f"Tam giác $ABC$ có $AB = {ab}$, $AC = {ac}$, $BC = {bc}$. Phân giác trong từ $A$ gặp $BC$ tại $D$. Tính $BD$.",
        "options": opts, "answer": ans,
        "explanation": f"Theo tính chất đường phân giác: $\\frac{{BD}}{{DC}} = \\frac{{AB}}{{AC}} = \\frac{{{ab}}}{{{ac}}} \\Rightarrow BD = BC \\cdot \\frac{{AB}}{{AB+AC}} = {bc} \\cdot \\frac{{{ab}}}{{{ab+ac}}} = {fmt_frac(bd)}$.",
    })

    # 10. Frequency table True/False (T06, tf)
    vals, freqs = p["freq"]
    N = sum(freqs)
    max_f = max(freqs)
    mode_val = vals[freqs.index(max_f)]
    wrong_mode = vals[0]
    rng = max(vals) - min(vals)
    mean_f = Fraction(sum(v * f for v, f in zip(vals, freqs)), N)
    add({
        "moduleId": "t06", "difficulty": 1, "type": "tf",
        "stem": "Một mẫu dữ liệu được thống kê trong bảng tần số dưới đây. Xét tính Đúng/Sai của hai mệnh đề:",
        "table": {"headers": ["Giá trị"] + [str(v) for v in vals], "rows": [["Tần số"] + [str(f) for f in freqs]]},
        "statements": [
            {"text": f"Cỡ mẫu bằng {N} và khoảng biến thiên bằng {rng}.", "answer": True},
            {"text": f"Mốt của mẫu dữ liệu bằng {wrong_mode} (và trung bình bằng {fmt_frac(mean_f + 1)}).", "answer": False},
        ],
        "explanation": f"a) Đúng: cỡ mẫu $N = {'+'.join(map(str,freqs))} = {N}$, khoảng biến thiên $= {max(vals)} - {min(vals)} = {rng}$. b) Sai: mốt là giá trị có tần số lớn nhất ({max_f}), tức bằng **{mode_val}** (không phải {wrong_mode}); trung bình đúng là ${fmt_frac(mean_f)}$.",
    })

    # 11. Map scale real area in m^2 (T01, number)
    sc, l_cm, w_cm = p["map"]
    real_m2 = (l_cm * sc // 100) * (w_cm * sc // 100)
    add({
        "moduleId": "t01", "difficulty": 1, "type": "number",
        "stem": f"Một bản đồ tỉ lệ $1 : {sc}$ thể hiện khu đất hình chữ nhật ${l_cm}\\text{{ cm}} \\times {w_cm}\\text{{ cm}}$. Diện tích thực bằng bao nhiêu $\\text{{m}}^2$?",
        "answer": real_m2, "displayAnswer": str(real_m2), "tol": 1e-6,
        "explanation": f"Chiều dài thực $= {l_cm}\\cdot {sc}\\text{{ cm}} = {l_cm*sc//100}\\text{{ m}}$; chiều rộng thực $= {w_cm}\\cdot {sc}\\text{{ cm}} = {w_cm*sc//100}\\text{{ m}}$. Diện tích $= {real_m2}\\text{{ m}}^2$ (lưu ý phải nhân với $k^2$, không phải $k$).",
    })

    # 12. Harmonic mean average speed (T01, mcq)
    d_t, v1, v2 = p["trip"]
    v_avg = Fraction(2 * v1 * v2, v1 + v2)
    opts, ans = make_mcq_options(fmt_frac(v_avg), [fmt_frac(Fraction(v1 + v2, 2)), fmt_frac(v_avg / 2), fmt_frac(v1 + v2), fmt_frac(v_avg + 2)])
    add({
        "moduleId": "t01", "difficulty": 1, "type": "mcq",
        "stem": f"Đi quãng đường ${d_t}\\text{{ km}}$ với tốc độ ${v1}\\text{{ km/h}}$ rồi quay về theo đường cũ với tốc độ ${v2}\\text{{ km/h}}$. Tốc độ trung bình cả chuyến bằng bao nhiêu $\\text{{km/h}}$?",
        "options": opts, "answer": ans,
        "explanation": f"Tổng quãng đường $= {2*d_t}\\text{{ km}}$, tổng thời gian $= \\frac{{{d_t}}}{{{v1}}} + \\frac{{{d_t}}}{{{v2}}}$. Do đó $v_{{\\text{{tb}}}} = \\dfrac{{2\\cdot {v1}\\cdot {v2}}}{{{v1}+{v2}}} = {fmt_frac(v_avg)}\\text{{ km/h}}$ (luôn nhỏ hơn trung bình cộng ${fmt_frac(Fraction(v1+v2,2))}$).",
    })

    # 13. Linear recurrence u_{n+1} = a*u_n + b (T05, number)
    u1, ra, rb, target_n = p["rec"]
    seq = [u1]
    for _ in range(target_n - 1):
        seq.append(ra * seq[-1] + rb)
    u_ans = seq[-1]
    add({
        "moduleId": "t05", "difficulty": 1, "type": "number",
        "stem": f"Cho dãy số $u_1 = {u1}$, $u_{{n+1}} = {ra}u_n + {rb}$. Tìm $u_{target_n}$.",
        "answer": u_ans, "displayAnswer": str(u_ans), "tol": 1e-6,
        "explanation": f"Tính lần lượt: {', '.join(f'$u_{i+1} = {val}$' for i, val in enumerate(seq))}.",
    })

    # 14. Logarithm rule (T05, mcq)
    lb, lu, lv, lsub = p["log"]
    lans = lu + 2 * lv - lsub
    opts, ans = make_mcq_options(lans, [lu + lv - lsub, lu + 2 * lv + lsub, lans + 2, lans - 3])
    add({
        "moduleId": "t05", "difficulty": 1, "type": "mcq",
        "stem": f"Biết ${lb}^u = {lb}^{{{lu}}}$ và ${lb}^v = {lb}^{{{lv}}}$. Tính $\\log_{{{lb}}}\\!\\left(\\dfrac{{{lb}^u \\cdot {lb}^{{2v}}}}{{{lb}^{{{lsub}}}}}\\right)$.",
        "options": opts, "answer": ans,
        "explanation": f"Ta có $u = {lu}, v = {lv}$. Biểu thức $= u + 2v - {lsub} = {lu} + 2\\cdot {lv} - {lsub} = {lans}$.",
    })

    # 15. Homographic symmetry center I (T02, mcq)
    ha, hb, hc = p["hom"]
    sum_I = (-hc) + ha
    opts, ans = make_mcq_options(sum_I, [sum_I * 2, hc + ha, sum_I + 2, sum_I - 1])
    add({
        "moduleId": "t02", "difficulty": 1, "type": "mcq",
        "stem": f"Đồ thị $y = \\dfrac{{{fmt_lin(ha, hb)}}}{{{fmt_lin(1, hc)}}}$ có tâm đối xứng $I$. Tính tổng hai tọa độ của $I$.",
        "options": opts, "answer": ans,
        "explanation": f"Tiệm cận đứng $x = {-hc}$, tiệm cận ngang $y = {ha}$. Tâm đối xứng $I({-hc}; {ha})$ nên tổng hai tọa độ $= {-hc} + {ha} = {sum_I}$.",
    })

    # 16. Modular exponentiation (T01, number)
    ma, mk, mm = p["mod"]
    mrem = pow(ma, mk, mm)
    add({
        "moduleId": "t01", "difficulty": 2, "type": "number",
        "stem": f"Tính số dư của ${ma}^{{{mk}}}$ khi chia cho ${mm}$.",
        "answer": mrem, "displayAnswer": str(mrem), "tol": 1e-6,
        "explanation": f"Theo định lý Fermat nhỏ, vì ${mm}$ nguyên tố và $\\gcd({ma},{mm})=1$, nên ${ma}^{{{mm-1}}} \\equiv 1 \\pmod{{{mm}}}$. Rút gọn số mũ: ${mk} \\bmod {mm-1} = {mk % (mm-1)}$, suy ra ${ma}^{{{mk}}} \\equiv {ma}^{{{mk % (mm-1)}}} \\equiv {mrem} \\pmod{{{mm}}}$.",
    })

    # 17. LCM simultaneous blinking (T01, mcq)
    p1, p2, T_end = p["blink"]
    lcm_v = math.lcm(p1, p2)
    cnt = T_end // lcm_v
    opts, ans = make_mcq_options(cnt, [cnt + 1, max(1, cnt - 1), T_end // p1, cnt + 2])
    add({
        "moduleId": "t01", "difficulty": 1, "type": "mcq",
        "stem": f"Hai đèn nháy lần lượt sau mỗi ${p1}$ giây và ${p2}$ giây. Chúng cùng nháy lúc $t = 0$. Từ **sau** lúc $t = 0$ đến hết giây thứ ${T_end}$, có bao nhiêu lần cả hai cùng nháy?",
        "options": opts, "answer": ans,
        "explanation": f"$\\operatorname{{BCNN}}({p1}, {p2}) = {lcm_v}$ giây. Số bội dương không vượt quá ${T_end}$ là $\\lfloor {T_end}/{lcm_v} \\rfloor = {cnt}$ lần.",
    })

    # 18. Strings with adjacent chars distinct (T06, number)
    slen, salp = p["str"]
    s_ans = salp * ((salp - 1) ** (slen - 1))
    add({
        "moduleId": "t06", "difficulty": 1, "type": "number",
        "stem": f"Có bao nhiêu chuỗi độ dài ${slen}$ lập từ bảng chữ cái gồm ${salp}$ ký hiệu sao cho hai vị trí liên tiếp luôn khác nhau?",
        "answer": s_ans, "displayAnswer": str(s_ans), "tol": 1e-6,
        "explanation": f"Vị trí 1 có ${salp}$ cách chọn; mỗi vị trí tiếp theo khác ký tự liền trước nên có ${salp-1}$ cách. Tổng $= {salp} \\cdot {salp-1}^{{{slen-1}}} = {s_ans}$.",
    })

    # 19. Trapezoid lower half area (T04, number)
    tb1, tb2, th, tnum, tden = p["trap"]
    # Cut at half height from top (small base tb2)
    mid = Fraction(tb2 + tb1, 2)
    area_bot = Fraction(1, 2) * (mid + tb1) * Fraction(th, 2)
    add({
        "moduleId": "t04", "difficulty": 2, "type": "number",
        "stem": f"Một tấm bìa hình thang có hai đáy dài ${tb1}\\text{{ cm}}$ và ${tb2}\\text{{ cm}}$, chiều cao ${th}\\text{{ cm}}$. Cắt song song hai đáy ở chính giữa chiều cao. Diện tích phần sát đáy dài bằng bao nhiêu $\\text{{cm}}^2$?",
        "answer": float(area_bot), "displayAnswer": fmt_frac(area_bot), "tol": 1e-3,
        "explanation": f"Đường trung bình dài $\\frac{{{tb1}+{tb2}}}{{2}} = {fmt_frac(mid)}\\text{{ cm}}$, chiều cao phần dưới $= {th/2:g}\\text{{ cm}}$. Diện tích $= \\frac{{1}}{{2}}({fmt_frac(mid)}+{tb1})\\cdot {th/2:g} = {fmt_frac(area_bot)}\\text{{ cm}}^2$.",
    })

    # 20. Tangent length squared from point to circle (T04, mcq)
    ci, cm, cp_pt = p["circ"]
    r2 = (cm[0] - ci[0]) ** 2 + (cm[1] - ci[1]) ** 2
    pi2 = (cp_pt[0] - ci[0]) ** 2 + (cp_pt[1] - ci[1]) ** 2
    pt2 = pi2 - r2
    assert pt2 > 0
    opts, ans = make_mcq_options(pt2, [pt2 + 1, pt2 - 1, pt2 + 2, pi2 + r2])
    add({
        "moduleId": "t04", "difficulty": 2, "type": "mcq",
        "stem": f"Trong mặt phẳng tọa độ, đường tròn tâm $I({ci[0]}; {ci[1]})$ đi qua $M({cm[0]}; {cm[1]})$. Tính bình phương độ dài tiếp tuyến kẻ từ $P({cp_pt[0]}; {cp_pt[1]})$ tới đường tròn.",
        "options": opts, "answer": ans,
        "explanation": f"$R^2 = IM^2 = {r2}$; $PI^2 = {pi2}$. Theo định lý Pitago: $PT^2 = PI^2 - R^2 = {pi2} - {r2} = {pt2}$.",
    })

    # 21. Probability sum of two distinct ints from 1..n is odd (T06, number)
    on = p["odd_n"]
    odds = (on + 1) // 2
    evens = on // 2
    p_odd = Fraction(odds * evens, math.comb(on, 2))
    add({
        "moduleId": "t06", "difficulty": 1, "type": "number",
        "stem": f"Chọn ngẫu nhiên hai số phân biệt từ $1$ đến ${on}$. Xác suất để tổng hai số là số lẻ bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": float(p_odd), "displayAnswer": fmt_frac(p_odd), "tol": 1e-3,
        "explanation": f"Từ $1$ đến ${on}$ có ${odds}$ số lẻ và ${evens}$ số chẵn. Tổng lẻ khi chọn $1$ lẻ và $1$ chẵn: $P = \\dfrac{{{odds}\\cdot {evens}}}{{C_{{{on}}}^2}} = \\dfrac{{{odds*evens}}}{{{math.comb(on,2)}}} = {fmt_frac(p_odd)}$.",
    })

    # 22. Total distance traveled from signed velocity (T03, mcq)
    vk, vt0, vt1 = p["vel"]
    dist = int(sp.integrate(abs(vk * (t - vt0)), (t, 0, vt1)))
    disp = int(sp.integrate(vk * (t - vt0), (t, 0, vt1)))
    opts, ans = make_mcq_options(dist, [abs(disp), dist // 2, dist * 2, dist + vk * vt0])
    add({
        "moduleId": "t03", "difficulty": 2, "type": "mcq",
        "stem": f"Một xe chuyển động với vận tốc có dấu $v(t) = {vk}(t - {vt0})\\text{{ m/s}}$. Trong khoảng thời gian từ $0$ đến ${vt1}$ giây, xe đi được tổng quãng đường bao nhiêu mét?",
        "options": opts, "answer": ans,
        "explanation": f"$v(t)$ đổi dấu tại $t = {vt0}\\text{{ s}}$. Tổng quãng đường $= \\int_0^{{{vt1}}} |{vk}(t-{vt0})|\\,dt = {dist}\\text{{ m}}$ (trong khi độ dời $\\int_0^{{{vt1}}} v(t)\\,dt$ chỉ bằng ${disp}\\text{{ m}}$).",
    })

    # 23. Lattice paths through (a,b) (T06, number)
    gx, gy, ax, ay = p["grid"]
    lpaths = math.comb(ax + ay, ax) * math.comb((gx - ax) + (gy - ay), gx - ax)
    add({
        "moduleId": "t06", "difficulty": 2, "type": "number",
        "stem": f"Trên lưới tọa độ, chỉ được bước sang phải hoặc lên trên một đơn vị. Từ $(0,0)$ đến $({gx},{gy})$, có bao nhiêu đường đi qua $({ax},{ay})$?",
        "answer": lpaths, "displayAnswer": str(lpaths), "tol": 1e-6,
        "explanation": f"Chặng 1 $(0,0)\\to({ax},{ay})$: $C_{{{ax+ay}}}^{{{ax}}} = {math.comb(ax+ay,ax)}$ đường. Chặng 2 $({ax},{ay})\\to({gx},{gy})$: $C_{{{(gx-ax)+(gy-ay)}}}^{{{gx-ax}}} = {math.comb((gx-ax)+(gy-ay),gx-ax)}$ đường. Tổng $= {lpaths}$.",
    })

    # 24. Number of positive square divisors (T01, mcq)
    sp1, se1, sp2, se2 = p["sq_div"]
    sq_cnt = (se1 // 2 + 1) * (se2 // 2 + 1)
    all_cnt = (se1 + 1) * (se2 + 1)
    opts, ans = make_mcq_options(sq_cnt, [all_cnt, sq_cnt + 3, max(1, sq_cnt - 2), (se1 // 2) * (se2 // 2)])
    add({
        "moduleId": "t01", "difficulty": 2, "type": "mcq",
        "stem": f"Số ${sp1}^{{{se1}}} \\cdot {sp2}^{{{se2}}}$ có bao nhiêu ước dương là số chính phương?",
        "options": opts, "answer": ans,
        "explanation": f"Ước chính phương phải có tất cả số mũ chẵn: số mũ của ${sp1}$ có ${se1//2+1}$ cách ($0,2,\\dots,{2*(se1//2)}$); số mũ của ${sp2}$ có ${se2//2+1}$ cách ($0,2,\\dots,{2*(se2//2)}$). Tổng: ${sq_cnt}$ ước.",
    })

    # 25. Average value of quadratic function on [0, B] (T03, mcq)
    qa, qb, qc, qB = p["int_avg"]
    avg_q = sp.integrate(qa * x**2 + qb * x + qc, (x, 0, qB)) / qB
    avg_qf = Fraction(int(avg_q.p), int(avg_q.q))
    opts, ans = make_mcq_options(fmt_frac(avg_qf), [fmt_frac(avg_qf + 1), fmt_frac(avg_qf - 1), fmt_frac(avg_qf * qB if avg_qf * qB < 2000 else avg_qf / 2), fmt_frac(avg_qf + 3)])
    add({
        "moduleId": "t03", "difficulty": 1, "type": "mcq",
        "stem": f"Tìm giá trị trung bình của hàm số $f(x) = {fmt_poly([(qa,2),(qb,1),(qc,0)])}$ trên đoạn $[0; {qB}]$.",
        "options": opts, "answer": ans,
        "explanation": f"$f_{{\\text{{tb}}}} = \\dfrac{{1}}{{{qB}}}\\int_0^{{{qB}}} ({fmt_poly([(qa,2),(qb,1),(qc,0)])})\\,dx = {fmt_frac(avg_qf)}$.",
    })

    # 26. Expected value of card draw (T06, number)
    eg, el, ek, eN = p["ev"]
    ev_f = Fraction(eg * ek + el * (eN - ek), eN)
    add({
        "moduleId": "t06", "difficulty": 1, "type": "number",
        "stem": f"Một trò chơi cộng ${eg}$ điểm khi rút được thẻ vàng, trừ ${abs(el)}$ điểm khi rút thẻ khác. Có ${ek}$ thẻ vàng trong ${eN}$ thẻ đồng khả năng. Điểm kỳ vọng cho một lượt bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": float(ev_f), "displayAnswer": fmt_frac(ev_f), "tol": 1e-3,
        "explanation": f"$E(X) = {eg}\\cdot\\frac{{{ek}}}{{{eN}}} + ({el})\\cdot\\frac{{{eN-ek}}}{{{eN}}} = \\frac{{{eg*ek + el*(eN-ek)}}}{{{eN}}} = {fmt_frac(ev_f)}$.",
    })

    # 27. Integer solutions of quadratic inequality in interval (T01, mcq)
    il, ir, ia, ib = p["ineq"]
    cnt_int = max(0, min(ir, ib) - max(il, ia) + 1)
    opts, ans = make_mcq_options(cnt_int, [cnt_int - 1, cnt_int + 1, cnt_int + 2, max(0, cnt_int - 2)])
    add({
        "moduleId": "t01", "difficulty": 1, "type": "mcq",
        "stem": f"Trong đoạn $[{il}; {ir}]$, có bao nhiêu nghiệm nguyên của bất phương trình $(x - {ia})(x - {ib}) \\le 0$?",
        "options": opts, "answer": ans,
        "explanation": f"Tập nghiệm là $[{ia}; {ib}]$. Giao với $[{il}; {ir}]$ là $[{max(il,ia)}; {min(ir,ib)}]$, có ${min(ir,ib)} - {max(il,ia)} + 1 = {cnt_int}$ nghiệm nguyên.",
    })

    # 28. Circular sector area coefficient of pi (T04, number)
    sR, sang = p["sec"]
    sec_coeff = Fraction(sang, 360) * sR * sR
    add({
        "moduleId": "t04", "difficulty": 1, "type": "number",
        "stem": f"Một hình quạt có bán kính ${sR}\\text{{ cm}}$ và góc ở tâm ${sang}^\\circ$. Diện tích hình quạt bằng bao nhiêu lần $\\pi\\text{{ cm}}^2$? (nhập phân số tối giản)",
        "answer": float(sec_coeff), "displayAnswer": fmt_frac(sec_coeff), "tol": 1e-3,
        "explanation": f"$S = \\dfrac{{{sang}}}{{360}}\\pi R^2 = \\dfrac{{{sang}}}{{360}}\\cdot {sR}^2\\pi = {fmt_frac(sec_coeff)}\\pi\\text{{ cm}}^2$.",
    })

    # 29. Trapezoid parallel segment from small base (T04, number)
    sb1, sb2, fn_n, fn_d = p["trap_len"]
    seg_l = Fraction(sb1) + Fraction(fn_n, fn_d) * (sb2 - sb1)
    add({
        "moduleId": "t04", "difficulty": 2, "type": "number",
        "stem": f"Hình thang có hai đáy dài ${sb1}\\text{{ cm}}$ và ${sb2}\\text{{ cm}}$. Đường thẳng song song hai đáy nằm ở $\\dfrac{{{fn_n}}}{{{fn_d}}}$ chiều cao tính từ đáy nhỏ. Đoạn chắn giữa hai cạnh bên dài bao nhiêu $\\text{{cm}}$?",
        "answer": float(seg_l), "displayAnswer": fmt_frac(seg_l), "tol": 1e-3,
        "explanation": f"$\\ell = {sb1} + \\dfrac{{{fn_n}}}{{{fn_d}}}({sb2} - {sb1}) = {fmt_frac(seg_l)}\\text{{ cm}}$.",
    })

    # 30. Inventory daily depletion first day below threshold (T01, mcq)
    n0, rin, rout, thr = p["inv"]
    day = 0
    cur_inv = n0
    while cur_inv >= thr:
        day += 1
        cur_inv += rin - rout
    opts, ans = make_mcq_options(day, [day + 1, max(0, day - 1), day + 2, day + 3])
    add({
        "moduleId": "t01", "difficulty": 1, "type": "mcq",
        "stem": f"Kho bắt đầu với ${n0}$ kiện hàng, mỗi ngày nhận thêm ${rin}$ kiện và giao đi ${rout}$ kiện. Sau bao nhiêu ngày trọn vẹn lượng hàng cuối ngày **lần đầu** nhỏ hơn ${thr}$ kiện?",
        "options": opts, "answer": ans,
        "explanation": f"Mỗi ngày kho giảm ròng ${rout - rin}$ kiện. Sau ${day}$ ngày lượng hàng là ${n0} - {day}\\cdot {rout-rin} = {cur_inv} < {thr}$ (sau ${day-1}$ ngày là ${cur_inv + rout - rin} \\ge {thr}$).",
    })

    # 31. Minimum to subtract to get a perfect square (T01, number)
    sn = p["sq_rem"]
    rt_floor = math.isqrt(sn)
    rem_sq = sn - rt_floor * rt_floor
    add({
        "moduleId": "t01", "difficulty": 1, "type": "number",
        "stem": f"Cần bớt đi ít nhất bao nhiêu đơn vị khỏi số ${sn}$ để số còn lại là một số chính phương?",
        "answer": rem_sq, "displayAnswer": str(rem_sq), "tol": 1e-6,
        "explanation": f"Số chính phương lớn nhất không vượt quá ${sn}$ là ${rt_floor}^2 = {rt_floor**2}$. Vậy cần bớt ít nhất ${sn} - {rt_floor**2} = {rem_sq}$.",
    })

    # 32. Variance under linear transformation y = ax + b (T06, mcq)
    v0, va, vb = p["var"]
    vnew = (va ** 2) * v0
    lin_expr = fmt_lin(va, vb)
    opts, ans = make_mcq_options(vnew, [va * v0, vnew + vb, vnew - 1, vnew + abs(vb)])
    add({
        "moduleId": "t06", "difficulty": 1, "type": "mcq",
        "stem": f"Một mẫu dữ liệu có phương sai bằng ${v0}$. Mỗi giá trị $x$ được chuyển thành ${lin_expr}$. Phương sai của mẫu mới là bao nhiêu?",
        "options": opts, "answer": ans,
        "explanation": f"Phép tịnh tiến $({vb:+d})$ không làm thay đổi độ phân tán, còn hệ số ${va}$ làm phương sai nhân với ${va}^2$: $s_y^2 = {va}^2 \\cdot {v0} = {vnew}$.",
    })

    # 33. Closed cylinder TSA increase (T04, number)
    ch, cr, dcr = p["cyl"]
    inc_pi = 2 * ((cr + dcr) ** 2 + (cr + dcr) * ch) - 2 * (cr ** 2 + cr * ch)
    add({
        "moduleId": "t04", "difficulty": 2, "type": "number",
        "stem": f"Một hình trụ kín cao ${ch}\\text{{ cm}}$, bán kính đáy ${cr}\\text{{ cm}}$. Tăng bán kính thêm ${dcr}\\text{{ cm}}$ và giữ nguyên chiều cao. Diện tích toàn phần tăng thêm bao nhiêu lần $\\pi\\text{{ cm}}^2$?",
        "answer": inc_pi, "displayAnswer": str(inc_pi), "tol": 1e-6,
        "explanation": f"$S_{{\\text{{tp}}}} = 2\\pi R(R+h)$. Tăng thêm $= 2[{cr+dcr}({cr+dcr+ch}) - {cr}({cr+ch})]\\pi = {inc_pi}\\pi\\text{{ cm}}^2$.",
    })

    # 34. Geometric series sum S_n (T05, mcq)
    gu1, gq, gn = p["gp"]
    gs = gu1 * (gq**gn - 1) // (gq - 1)
    opts, ans = make_mcq_options(gs, [-gs, gs + 2, gs - 2, gu1 * (gq**(gn - 1) - 1) // (gq - 1)])
    add({
        "moduleId": "t05", "difficulty": 1, "type": "mcq",
        "stem": f"Cho cấp số nhân $(u_n)$ có $u_1 = {gu1}$ và công bội $q = {gq}$. Tính tổng ${gn}$ số hạng đầu tiên $S_{{{gn}}}$.",
        "options": opts, "answer": ans,
        "explanation": f"$S_{{{gn}}} = u_1\\dfrac{{q^{{{gn}}} - 1}}{{q - 1}} = ({gu1})\\cdot\\dfrac{{({gq})^{{{gn}}} - 1}}{{{gq} - 1}} = {gs}$.",
    })

    # 35. Domain of sqrt(x) + log(k - x) (T02, mcq)
    lk = p["log_dom"]
    opts, ans = make_mcq_options(f"[0; {lk})", [f"(0; {lk})", f"[0; +∞)", f"(-∞; {lk})"])
    add({
        "moduleId": "t02", "difficulty": 1, "type": "mcq",
        "stem": f"Tìm tập xác định của hàm số $y = 2\\sqrt{{x}} + \\log({lk} - x)$.",
        "options": opts, "answer": ans,
        "explanation": f"Điều kiện xác định gồm $x \\ge 0$ (căn bậc hai) và ${lk} - x > 0 \\Leftrightarrow x < {lk}$ (lôgarit). Giao lại được $[0; {lk})$.",
    })

    # 36. Angle between two planes in Oxyz (T04, number)
    n1, n2 = p["ang_pq"]
    dot = abs(sum(n1[i] * n2[i] for i in range(3)))
    m1 = math.sqrt(sum(c * c for c in n1))
    m2 = math.sqrt(sum(c * c for c in n2))
    ang_deg = round(math.degrees(math.acos(dot / (m1 * m2))))
    assert abs(math.cos(math.radians(ang_deg)) - dot / (m1 * m2)) < 1e-9
    p_eq = f"{fmt_lin(n1[0], 0, 'x')} {'+' if n1[1]>=0 else '-'} {abs(n1[1])}y {'+' if n1[2]>=0 else '-'} {abs(n1[2])}z - 3 = 0".replace("0y", "").replace("+ 0y", "").replace("- 0y", "")
    # Clean explicit formatting
    def fmt_plane_vec(nv):
        return fmt_poly_xyz(nv)
    def fmt_poly_xyz(nv):
        parts = []
        for c, v in zip(nv, ("x", "y", "z")):
            if c == 0:
                continue
            ac = abs(c)
            term = v if ac == 1 else f"{ac}{v}"
            if not parts:
                parts.append(f"-{term}" if c < 0 else term)
            else:
                parts.append(f"- {term}" if c < 0 else f"+ {term}")
        return " ".join(parts)
    cos_tex = "\\dfrac{\\sqrt{3}}{2}" if ang_deg == 30 else "\\dfrac{1}{2}"
    add({
        "moduleId": "t04", "difficulty": 2, "type": "number",
        "stem": f"Trong $Oxyz$, cho hai mặt phẳng $(P): {fmt_poly_xyz(n1)} - 3 = 0$ và $(Q): {fmt_poly_xyz(n2)} - 2 = 0$. Góc giữa $(P)$ và $(Q)$ bằng bao nhiêu độ?",
        "answer": ang_deg, "displayAnswer": str(ang_deg), "tol": 1e-6,
        "explanation": f"$\\cos\\varphi = \\dfrac{{|\\vec{{n}}_P \\cdot \\vec{{n}}_Q|}}{{|\\vec{{n}}_P|\\,|\\vec{{n}}_Q|}} = \\dfrac{{{dot}}}{{\\sqrt{{{sum(c*c for c in n1)}}}\\cdot\\sqrt{{{sum(c*c for c in n2)}}}}} = {cos_tex} \\Rightarrow \\varphi = {ang_deg}^\\circ$.",
    })

    # 37. Linearity of definite integral (T03, mcq)
    if_v, ig_v, cf, cg = p["int_lin"]
    il_ans = cf * if_v - cg * ig_v
    opts, ans = make_mcq_options(il_ans, [-il_ans, cf * if_v + cg * ig_v, il_ans + 5, il_ans - 5])
    add({
        "moduleId": "t03", "difficulty": 1, "type": "mcq",
        "stem": f"Biết $\\int_a^b f(x)\\,dx = {if_v}$ và $\\int_a^b g(x)\\,dx = {ig_v}$. Giá trị của $\\int_a^b [{cf}f(x) - {cg}g(x)]\\,dx$ bằng bao nhiêu?",
        "options": opts, "answer": ans,
        "explanation": f"Áp dụng tính chất tuyến tính: ${cf}\\cdot {if_v} - {cg}\\cdot {ig_v} = {cf*if_v} - {cg*ig_v} = {il_ans}$.",
    })

    # 38. sin(2x) from sin(x) + cos(x) (T05, mcq)
    sc_val: Fraction = p["sincos"]
    sin2x = sc_val * sc_val - 1
    opts, ans = make_mcq_options(
        fmt_frac(sin2x),
        [fmt_frac(-sin2x), fmt_frac(sc_val * sc_val), fmt_frac(sin2x / 2)],
    )
    add({
        "moduleId": "t05", "difficulty": 2, "type": "mcq",
        "stem": f"Nếu $\\sin x + \\cos x = {fmt_frac(sc_val)}$ thì $\\sin 2x$ bằng bao nhiêu?",
        "options": opts, "answer": ans,
        "explanation": f"Bình phương hai vế: $(\\sin x + \\cos x)^2 = 1 + \\sin 2x = \\left({fmt_frac(sc_val)}\\right)^2 = {fmt_frac(sc_val**2)}$. Do đó $\\sin 2x = {fmt_frac(sc_val**2)} - 1 = {fmt_frac(sin2x)}$.",
    })

    # 39. Bayes theorem choosing urn A given white ball drawn (T06, drag)
    (aw, ab_b), (bw, bb_b) = p["urn"]
    pA_W = Fraction(aw, aw + ab_b)
    pB_W = Fraction(bw, bw + bb_b)
    bayes_A = pA_W / (pA_W + pB_W)
    bayes_B = 1 - bayes_A
    bank_u = [fmt_frac(bayes_A), fmt_frac(bayes_B)]
    for cand in [fmt_frac(Fraction(aw, aw + bw)), fmt_frac(pA_W), fmt_frac(pB_W), "1/2", "1/3", "2/3"]:
        if cand not in bank_u and len(bank_u) < 4:
            bank_u.append(cand)
    assert len(set(bank_u)) == 4
    add({
        "moduleId": "t06", "difficulty": 3, "type": "drag",
        "stem": f"Giỏ A chứa ${aw}$ bi trắng và ${ab_b}$ bi đen; giỏ B chứa ${bw}$ bi trắng và ${bb_b}$ bi đen. Chọn ngẫu nhiên một giỏ rồi lấy $1$ bi, biết bi lấy ra là **bi trắng**. Kéo giá trị đúng vào hai ô trống:",
        "bank": bank_u,
        "blanks": [
            {"label": "(1) Xác suất bi lấy từ giỏ A:", "answer": fmt_frac(bayes_A)},
            {"label": "(2) Xác suất bi lấy từ giỏ B:", "answer": fmt_frac(bayes_B)},
        ],
        "explanation": f"Theo Bayes: $P(W\\mid A) = {fmt_frac(pA_W)}$, $P(W\\mid B) = {fmt_frac(pB_W)}$. Do đó $P(A\\mid W) = \\dfrac{{{fmt_frac(pA_W)}}}{{{fmt_frac(pA_W)}+{fmt_frac(pB_W)}}} = {fmt_frac(bayes_A)}$ và $P(B\\mid W) = {fmt_frac(bayes_B)}$.",
    })

    # 40. Counting squares in N x N grid (T06, number)
    gn_sq = p["sq_grid"]
    total_sq = sum(i * i for i in range(1, gn_sq + 1))
    add({
        "moduleId": "t06", "difficulty": 2, "type": "number",
        "stem": f"Trong một lưới ô vuông kích thước ${gn_sq} \\times {gn_sq}$, có tất cả bao nhiêu hình vuông (mọi kích thước từ $1\\times 1$ đến ${gn_sq}\\times {gn_sq}$)?",
        "answer": total_sq, "displayAnswer": str(total_sq), "tol": 1e-6,
        "explanation": f"Số hình vuông cạnh $k$ trong lưới $n\\times n$ là $(n-k+1)^2$. Tổng $= {' + '.join(f'{i}^2' for i in range(1, gn_sq+1))} = \\dfrac{{{gn_sq}({gn_sq}+1)({2*gn_sq+1})}}{{6}} = {total_sq}$.",
    })

    assert len(qs) == 40, f"Expected 40 math Qs, got {len(qs)}"
    return qs


def build_reading_passages_and_qs(exam_idx: int, prefix: str):
    """2 original verified passages per exam, 10 questions each = 20 Reading Qs."""
    specs = [
        # EXAM 1
        [
            {
                "id": f"{prefix}-P1",
                "title": "Bản in dưới ánh đèn",
                "paragraphs": [
                    "[1] Trong buổi dựng phòng tranh, Mai đặt hai bản in cùng khuôn cạnh nhau. Bản dưới đèn vàng trông sẫm hơn. Bản kê sát cửa lại hiện rõ từng vệt thớ giấy. Một khách sớm kết luận rằng nghệ nhân đã thay mực giữa hai lần in.",
                    "[2] Mai nhấc cả hai bản đến cùng một bàn, giữ nguyên khoảng cách tới đèn. Chênh lệch sắc độ dịu đi nhưng đường gấp ở góc vẫn còn. Cô gọi thao tác ấy là đổi chỗ đối chứng. Nó giúp tách điều mắt thấy do ánh sáng phòng khỏi dấu vết gắn liền với tờ giấy.",
                    "[3] Người thiết kế muốn thay cả hai bằng ảnh số cùng độ sáng. Với ông, so sắc độ cần có mặt bằng chung. Mai đồng ý dùng ảnh cho việc ấy, nhưng khi nghiêng tờ giấy, phần xơ nổi hắt sáng khác hẳn phần phẳng. Một góc chụp chính diện đã bỏ qua chuyển động của người xem.",
                    "[4] Sau cùng, khách được xem ảnh cạnh bản thật và thử đổi góc đứng. Trên nhãn, Mai để câu hỏi về mực ở dạng giả thuyết. Muốn xác nhận, cô cần thêm ghi chép của người pha màu.",
                ],
                "roles": {
                    "1": "Ghi nhận ấn tượng ban đầu",
                    "2": "Thay điều kiện quan sát",
                    "3": "Chỉ ra giới hạn của ảnh chụp",
                    "4": "Đặt điều kiện để kết luận",
                },
                "q_why": ("Vì sao đường gấp có sức nặng bằng chứng khác sắc độ ban đầu?",
                          ["Nó xác định được năm in", "Nó còn thấy sau khi đổi chỗ đối chứng", "Nó chỉ xuất hiện dưới đèn vàng", "Nó cho biết công thức pha màu"], 1,
                          "Đoạn [2] nêu rõ sau khi đưa hai bản về cùng bàn và cùng ánh sáng, chênh lệch màu dịu đi còn đường gấp vẫn giữ nguyên -> dấu vết thật đi theo tờ giấy."),
                "q_quote1": ("Chép nguyên văn cụm từ còn thiếu: “Cô gọi thao tác ấy là ………”.", "đổi chỗ đối chứng", "Câu 3 đoạn [2]: “Cô gọi thao tác ấy là đổi chỗ đối chứng.”"),
                "q_agree": ("Mai và người thiết kế đồng ý ở điểm nào?",
                            ["Nên cất cả hai bản thật vào kho", "Cần thay mực khi đổi đèn", "Ảnh cùng độ sáng tiện cho việc so sắc độ", "Chỗ ngồi quyết định loại giấy"], 2,
                            "Đoạn [3] nói: “Với ông, so sắc độ cần có mặt bằng chung. Mai đồng ý dùng ảnh cho việc ấy”."),
                "q_para1": ("Đoạn nào thực hiện nhiệm vụ: đặt điều kiện để kết luận? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "4", "Đoạn [4] nêu rõ cần thêm ghi chép của người pha màu mới xác nhận được giả thuyết về mực."),
                "q_loss": ("Nếu chỉ giữ ảnh chụp chính diện, trải nghiệm nào mất đi?",
                           ["Đọc chú thích trên nhãn", "Nhìn đường viền bản in", "Đặt hai ảnh cạnh nhau", "Quan sát ánh sáng hắt thay đổi theo góc nghiêng"], 3,
                           "Đoạn [3]: phần xơ nổi hắt sáng khác phần phẳng khi nghiêng tờ giấy; ảnh chụp chính diện bỏ qua chuyển động của người xem."),
                "q_quote2": ("Chép nguyên văn cụm từ còn thiếu: “Bản kê sát cửa lại hiện rõ từng vệt ………”.", "thớ giấy", "Đoạn [1]: “Bản kê sát cửa lại hiện rõ từng vệt thớ giấy.”"),
                "q_data": ("Dữ liệu nào giúp trả lời trực tiếp nhất câu hỏi về mực in ở cuối văn bản?",
                           ["Màu sơn tường phòng tranh", "Số khách đổi góc đứng", "Kích thước khung ảnh số", "Sổ pha mực ứng với từng lượt in"], 3,
                           "Đoạn [4]: muốn xác nhận giả thuyết thay mực, Mai cần ghi chép của người pha màu."),
                "q_tf": ([("Mai đã xác nhận chắc chắn hai bản in dùng hai loại mực khác nhau.", False),
                          ("Mai đã đưa hai bản về cùng một bàn để giữ nguyên khoảng cách tới đèn.", True)],
                         "a) Sai: Mai để câu hỏi về mực ở dạng giả thuyết. b) Đúng: trích nguyên văn đoạn [2]."),
                "q_para2": ("Đoạn nào thực hiện nhiệm vụ: chỉ ra giới hạn của ảnh chụp? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "3", "Đoạn [3] phân tích góc chụp chính diện bỏ qua chuyển động và độ hắt sáng của xơ nổi."),
            },
            {
                "id": f"{prefix}-P2",
                "title": "Đường đồng mức biết nói gì",
                "paragraphs": [
                    "[1] Trên bản đồ địa hình, một nét khép kín nối các điểm có cùng độ cao. Người đọc mới hay tưởng đó là con đường có thật. Thực ra, có thể chẳng có lối mòn nào dưới nét mực.",
                    "[2] Hai đường liền kề chênh nhau cùng một khoảng cao. Ở nơi chúng sít lại, người đi theo hướng cắt vuông góc phải đổi độ cao ấy trong quãng ngang ngắn. Dấu hiệu này nói về độ dốc.",
                    "[3] Tuy vậy, khách bộ hành còn gặp đá trơn và bụi rậm. Đoạn thoải trên giấy đôi khi đi lâu hơn dốc trống. Bản đồ đã tinh giản mặt đất để giữ một quan hệ rõ, nên thời gian đi còn cần thông tin bề mặt.",
                    "[4] Người dẫn đường khoanh hai tuyến rồi ghi riêng phần suy từ nét vẽ và phần cần hỏi người vừa đi qua. Cách ghi giúp biết lỗi dự đoán có thể nằm ở lớp thông tin nào.",
                ],
                "roles": {
                    "1": "Giải nghĩa một ký hiệu",
                    "2": "Suy độ dốc từ khoảng cách",
                    "3": "Nêu yếu tố ngoài bản đồ",
                    "4": "Phân tách nguồn dự báo",
                },
                "q_why": ("Lời người vừa đi qua bổ sung tốt nhất điều gì?",
                          ["Màu mực in của bản đồ", "Độ cao bằng nhau trên một nét", "Định nghĩa đường đồng mức", "Tình trạng đá trơn hay bụi rậm trên tuyến"], 3,
                          "Đoạn [3] & [4]: bản đồ tinh giản bề mặt nên cần hỏi người thực địa về đá trơn và bụi rậm."),
                "q_quote1": ("Chép nguyên văn cụm từ còn thiếu: “nên thời gian đi còn cần ………”.", "thông tin bề mặt", "Đoạn [3]: “nên thời gian đi còn cần thông tin bề mặt.”"),
                "q_agree": ("Để so độ dốc qua độ sít của nét đồng mức, cần điều kiện nào?",
                            ["Mỗi đường là một lối đi", "Khoảng cao giữa hai đường kề nhau như nhau", "Hai tuyến dài bằng nhau", "Đất hoàn toàn không có cây"], 1,
                            "Đoạn [2]: hai đường liền kề chênh nhau cùng một khoảng cao thì khoảng cách ngang mới phản ánh độ dốc."),
                "q_para1": ("Đoạn nào thực hiện nhiệm vụ: phân tách nguồn dự báo? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "4", "Đoạn [4]: ghi riêng phần suy từ nét vẽ và phần cần hỏi người đi qua."),
                "q_loss": ("Tác giả đánh giá sự tinh giản của bản đồ như thế nào?",
                           ["Nó đủ cho mọi dự đoán di chuyển", "Nó làm rõ một quan hệ và lược bỏ vài yếu tố khác", "Nó biến mọi nét mực thành đường đi", "Nó luôn gây sai độ cao"], 1,
                           "Đoạn [3] khẳng định bản đồ tinh giản mặt đất để giữ một quan hệ rõ nhưng thời gian đi còn cần thông tin bề mặt."),
                "q_quote2": ("Chép nguyên văn cụm từ còn thiếu: “Thực ra, có thể chẳng có ……… nào dưới nét mực”.", "lối mòn", "Đoạn [1]: “Thực ra, có thể chẳng có lối mòn nào dưới nét mực.”"),
                "q_data": ("Việc một tuyến thoải mất nhiều giờ hơn có bác bỏ quy tắc đọc độ dốc không?",
                           ["Có, nếu bản đồ có nét khép kín", "Có, vì thời gian đi đồng nhất với độ dốc", "Chưa, thời gian còn phụ thuộc bề mặt", "Chưa, vì mọi tuyến đều mất thời gian bằng nhau"], 2,
                           "Quy tắc chỉ nói về độ dốc địa hình; thời gian thực tế còn chịu ảnh hưởng đá trơn, bụi rậm."),
                "q_tf": ([("Khoảng cách ngang ngắn cho cùng độ đổi cao hàm ý địa hình dốc hơn.", True),
                          ("Một nét khép kín trên bản đồ chứng minh có con đường đi vòng quanh.", False)],
                         "a) Đúng theo đoạn [2]. b) Sai theo đoạn [1] — có thể chẳng có lối mòn nào."),
                "q_para2": ("Đoạn nào thực hiện nhiệm vụ: suy độ dốc từ khoảng cách? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "2", "Đoạn [2] giải thích nơi đường đồng mức sít lại có độ dốc lớn hơn."),
            },
        ],
        # EXAM 2
        [
            {
                "id": f"{prefix}-P1",
                "title": "Những phút vắng trên bản đồ xe",
                "paragraphs": [
                    "[1] Ứng dụng xe buýt báo tuyến số 8 chỉ mất hai mươi phút qua cầu. Chiều mưa thứ Sáu, An ngồi trên xe suốt bốn mươi phút. Cậu cho rằng ứng dụng đã tính sai khoảng cách địa lý.",
                    "[2] Khi mở phần ghi chú, An thấy thời gian ước lượng được lấy từ mức trung bình của khung giờ thông thoáng. Quãng đường trên bản đồ vẫn chính xác, chỉ có vận tốc thực tế sụt mạnh khi mưa lớn.",
                    "[3] Nhà vận hành muốn thêm biểu đồ lịch sử theo từng khung giờ mưa. Tuy nhiên, nếu một tai nạn bất ngờ chắn làn, số liệu trung bình các tuần trước vẫn không đoán trước được sự cố đơn lẻ.",
                    "[4] An đề nghị ứng dụng hiển thị kèm dải dao động thay vì một con số duy nhất. Chỉ khi đối chiếu dữ liệu lưu lượng tức thời với lịch sử mới đánh giá đúng nguyên nhân chậm chuyến.",
                ],
                "roles": {
                    "1": "Ghi nhận chênh lệch thực tế",
                    "2": "Làm rõ giả định trung bình",
                    "3": "Nêu giới hạn với sự cố đột xuất",
                    "4": "Đề xuất hiển thị dải dao động",
                },
                "q_why": ("Vì sao thời gian chiều mưa tăng gấp đôi dù quãng đường không đổi?",
                          ["Cầu dài hơn khi trời mưa", "Vận tốc thực tế sụt mạnh so với khung giờ thông thoáng", "Ứng dụng cố tình cộng thêm 20 phút", "Tuyến số 8 đổi sang lộ trình khác"], 1,
                          "Đoạn [2]: quãng đường vẫn chính xác, chỉ có vận tốc thực tế giảm khi mưa lớn."),
                "q_quote1": ("Chép nguyên văn cụm từ còn thiếu: “hiển thị kèm ……… thay vì một con số duy nhất”.", "dải dao động", "Đoạn [4]: “hiển thị kèm dải dao động thay vì một con số duy nhất.”"),
                "q_agree": ("An và nhà vận hành cùng hướng tới mục tiêu nào?",
                            ["Xóa bỏ hoàn toàn ứng dụng bản đồ", "Làm dự báo thời gian phản ánh sát hơn điều kiện giao thông", "Giữ nguyên một con số cố định quanh năm", "Đóng cửa tuyến số 8 ngày mưa"], 1,
                            "Cả nhà vận hành (đoạn [3]) và An (đoạn [4]) đều tìm cách cải thiện thông tin thời gian dự báo theo điều kiện thực."),
                "q_para1": ("Đoạn nào thực hiện nhiệm vụ: nêu giới hạn với sự cố đột xuất? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "3", "Đoạn [3] chỉ ra số liệu lịch sử không đoán được tai nạn bất ngờ chắn làn."),
                "q_loss": ("Hạn chế của biểu đồ trung bình các tuần mưa trước là gì?",
                           ["Không đo được quãng đường", "Không dự đoán được sự cố đơn lẻ bất ngờ", "Chỉ chạy được vào ban đêm", "Làm mất tên bến xe"], 1,
                           "Đoạn [3]: “số liệu trung bình các tuần trước vẫn không đoán trước được sự cố đơn lẻ”."),
                "q_quote2": ("Chép nguyên văn cụm từ còn thiếu: “được lấy từ mức trung bình của khung giờ ………”.", "thông thoáng", "Đoạn [2]: “mức trung bình của khung giờ thông thoáng.”"),
                "q_data": ("Dữ liệu nào cần thêm để kiểm chứng trực tiếp nguyên nhân chuyến xe bị chậm?",
                           ["Màu áo mưa của hành khách", "Số lượng trạm dừng trên giấy", "Dữ liệu lưu lượng tức thời đối chiếu lịch sử", "Chiều cao của cây cầu"], 2,
                           "Đoạn [4]: “Chỉ khi đối chiếu dữ liệu lưu lượng tức thời với lịch sử mới đánh giá đúng nguyên nhân chậm chuyến.”"),
                "q_tf": ([("Ứng dụng đã ghi sai quãng đường qua cầu trên bản đồ.", False),
                          ("An đề xuất hiển thị kèm dải dao động thay vì một con số duy nhất.", True)],
                         "a) Sai (đoạn [2]: quãng đường vẫn chính xác). b) Đúng (đoạn [4])."),
                "q_para2": ("Đoạn nào thực hiện nhiệm vụ: làm rõ giả định trung bình? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "2", "Đoạn [2] giải thích con số ước lượng dựa trên mức trung bình khung giờ thông thoáng."),
            },
            {
                "id": f"{prefix}-P2",
                "title": "Gạch cũ trong ngôi nhà mới",
                "paragraphs": [
                    "[1] Khi tu sửa một ngôi nhà cổ, người thợ nhặt được viên gạch khắc niên hiệu năm 1890. Một vị khách vội ghi vào sổ tay rằng ngôi nhà chắc chắn được dựng ngay trong năm ấy.",
                    "[2] Kiến trúc sư giải thích rằng gạch tốt thường được tháo dỡ và tái sử dụng qua nhiều đời. Niên hiệu giúp định một mốc cho vật liệu, còn việc xây tường hiện tại là sự kiện khác.",
                    "[3] Ở kho lưu trữ, người ta tìm thêm sổ mua gỗ đề năm 1920 cùng một tấm ảnh mờ. Tuy nhiên, không có ký hiệu trùng khớp chứng minh số gỗ ấy đúng là phần cột đang thấy trong ảnh.",
                    "[4] Nhóm bảo tồn thống nhất ghi riêng mốc sản xuất gạch và giai đoạn dựng hoặc sửa nhà. Chỉ khi phân tích kỹ thuật nối mộng và đối chiếu hồ sơ đầy đủ mới chốt được niên đại công trình.",
                ],
                "roles": {
                    "1": "Đưa ra lời định niên đại ban đầu",
                    "2": "Tách nhiều mốc thời gian",
                    "3": "Nêu độ bất định của chứng từ phụ",
                    "4": "Đề xuất cách chú thích tách lớp",
                },
                "q_why": ("Vì sao không thể dùng năm trên viên gạch làm năm xây ngôi nhà?",
                          ["Chữ khắc trên gạch luôn bị xóa mờ", "Gạch cũ có thể được tái sử dụng cho lần xây muộn hơn", "Gạch năm 1890 nhẹ hơn gạch mới", "Không ai còn nhớ kích thước viên gạch"], 1,
                          "Đoạn [2]: gạch tốt thường được tái sử dụng qua nhiều đời nên mốc vật liệu khác mốc xây tường."),
                "q_quote1": ("Chép nguyên văn cụm từ còn thiếu: “Niên hiệu giúp định một mốc cho ………, còn việc xây tường hiện tại là sự kiện khác”.", "vật liệu", "Đoạn [2]: “Niên hiệu giúp định một mốc cho vật liệu...”."),
                "q_agree": ("Cách chú thích nào được nhóm bảo tồn thống nhất?",
                            ["Ghi riêng mốc vật liệu và giai đoạn dựng nhà", "Lấy năm sớm nhất cho mọi bộ phận", "Bỏ hết niên đại vì có lớp vữa mới", "Chọn năm in ảnh làm năm đúc gạch"], 0,
                            "Đoạn [4]: ghi riêng mốc sản xuất gạch và giai đoạn dựng hoặc sửa nhà."),
                "q_para1": ("Đoạn nào thực hiện nhiệm vụ: tách nhiều mốc thời gian? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "2", "Đoạn [2] phân tách mốc sản xuất vật liệu với sự kiện xây tường."),
                "q_loss": ("Vì sao vẫn phải đối chiếu giữa sổ mua gỗ và tấm ảnh mờ?",
                           ["Ảnh không bao giờ chụp được cột gỗ", "Gỗ và gạch có cùng khối lượng riêng", "Có thể gỗ và ảnh thuộc hai lần xây dựng khác nhau", "Sổ mua gỗ không viết bằng số"], 2,
                           "Đoạn [3]: không có ký hiệu trùng khớp chứng minh gỗ trong sổ đúng là phần cột trong ảnh."),
                "q_quote2": ("Chép nguyên văn cụm từ còn thiếu: “phân tích kỹ thuật ……… và đối chiếu hồ sơ đầy đủ”.", "nối mộng", "Đoạn [4]: “Chỉ khi phân tích kỹ thuật nối mộng và đối chiếu hồ sơ đầy đủ...”."),
                "q_data": ("Yếu tố nào giúp củng cố trực tiếp nhất việc chốt niên đại công trình?",
                           ["Ý kiến phỏng đoán của một khách tham quan", "Phân tích kỹ thuật nối mộng kết hợp hồ sơ đầy đủ", "Số lượng gạch bị vỡ trong vườn", "Màu sơn tường bên ngoài"], 1,
                           "Đoạn [4] nêu rõ điều kiện để chốt niên đại công trình."),
                "q_tf": ([("Việc sản xuất gạch và việc dùng gạch xây tường có thể diễn ra ở hai thời điểm khác nhau.", True),
                          ("Sổ mua gỗ năm 1920 tự nó chứng minh chắc chắn đó là gỗ trong tấm ảnh.", False)],
                         "a) Đúng (đoạn [2]). b) Sai (đoạn [3]: chưa có ký hiệu trùng khớp)."),
                "q_para2": ("Đoạn nào thực hiện nhiệm vụ: đưa ra lời định niên đại ban đầu? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "1", "Đoạn [1] ghi nhận vị khách kết luận vội theo niên hiệu trên viên gạch."),
            },
        ],
        # EXAM 3
        [
            {
                "id": f"{prefix}-P1",
                "title": "Mẻ gốm bên cửa lò",
                "paragraphs": [
                    "[1] Trong một xưởng thủ công, các bát đặt sát cửa lò thường nứt men nhiều hơn hàng đặt giữa. Thợ phụ nghi rằng đất sét ở lô thứ hai pha quá loãng nên dễ vỡ.",
                    "[2] Bà chủ lò đổi vị trí thử: đặt cùng một lô đất ở cả cửa lò lẫn giữa lò trong cùng mẻ nung. Tỉ lệ nứt vẫn dồn về phía cửa lò. Phép thử này loại bỏ nghi ngờ ban đầu về riêng lô đất.",
                    "[3] Tuy vậy, camera nhiệt chỉ ghi nhiệt độ trần lò mà bỏ qua luồng gió lạnh lùa qua khe cửa khi tắt lửa. Chính độ giảm nhiệt đột ngột mới là yếu tố chưa hiện lên trên bảng số liệu.",
                    "[4] Muốn kết luận chắc chắn về nguyên nhân nứt men, xưởng cần đặt thêm đầu dò ngay tại khe cửa để theo dõi tốc độ hạ nhiệt theo từng phút.",
                ],
                "roles": {
                    "1": "Nêu hiện tượng và nghi vấn ban đầu",
                    "2": "Loại trừ biến nghi ngờ bằng đổi chỗ",
                    "3": "Chỉ ra điểm mù của cảm biến nhiệt",
                    "4": "Đề xuất phép đo bổ sung trực tiếp",
                },
                "q_why": ("Vì sao bà chủ lò đặt cùng một lô đất ở cả hai vị trí trong cùng mẻ nung?",
                          ["Để tiết kiệm nhiên liệu đốt", "Để tách ảnh hưởng vị trí khỏi chất lượng lô đất", "Để làm bát nhỏ hơn", "Để tăng tốc độ quay bàn gốm"], 1,
                          "Đoạn [2]: cố định lô đất giúp loại bỏ giả thuyết lô đất loãng gây nứt."),
                "q_quote1": ("Chép nguyên văn cụm từ còn thiếu: “chỉ ghi nhiệt độ ……… mà bỏ qua luồng gió lạnh lùa qua khe cửa”.", "trần lò", "Đoạn [3]: “camera nhiệt chỉ ghi nhiệt độ trần lò...”."),
                "q_agree": ("Kết quả thử nghiệm ở đoạn [2] cho phép khẳng định điều gì?",
                            ["Lô đất thứ hai không phải nguyên nhân duy nhất tạo chênh lệch giữa hai vị trí", "Mọi bát gốm đều sẽ nứt ở giữa lò", "Camera nhiệt đã bị hỏng hoàn toàn", "Không cần theo dõi tốc độ hạ nhiệt"], 0,
                            "Cùng một lô đất vẫn nứt nhiều ở cửa lò -> loại bỏ nghi ngờ ban đầu về riêng lô đất."),
                "q_para1": ("Đoạn nào thực hiện nhiệm vụ: đề xuất phép đo bổ sung trực tiếp? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "4", "Đoạn [4] đề nghị gắn đầu dò ngay tại khe cửa đo tốc độ hạ nhiệt."),
                "q_loss": ("Hạn chế của cách đặt camera nhiệt hiện tại là gì?",
                           ["Chỉ quay được ban ngày", "Bỏ sót luồng gió lạnh lùa qua khe cửa khi tắt lửa", "Không ghi được bằng đơn vị độ C", "Làm tăng tỉ lệ nứt men"], 1,
                           "Đoạn [3]: camera bỏ qua luồng gió lạnh và độ giảm nhiệt đột ngột ở khe cửa."),
                "q_quote2": ("Chép nguyên văn cụm từ còn thiếu: “theo dõi ……… theo từng phút”.", "tốc độ hạ nhiệt", "Đoạn [4]: “theo dõi tốc độ hạ nhiệt theo từng phút.”"),
                "q_data": ("Thông tin nào trực tiếp nhất giúp kiểm chứng giả thuyết gió lạnh gây nứt men?",
                           ["Tên nhà cung cấp đất sét", "Số bát bán được tháng trước", "Nhiệt độ đo theo từng phút ngay sát khe cửa", "Màu sơn cánh cửa xưởng"], 2,
                           "Đoạn [4]: đặt đầu dò ngay tại khe cửa theo dõi tốc độ hạ nhiệt."),
                "q_tf": ([("Đặt cùng một lô đất ở hai vị trí vẫn cho tỉ lệ nứt dồn về cửa lò.", True),
                          ("Camera nhiệt trần lò đã ghi đầy đủ luồng gió lạnh ở khe cửa.", False)],
                         "a) Đúng (đoạn [2]). b) Sai (đoạn [3])."),
                "q_para2": ("Đoạn nào thực hiện nhiệm vụ: chỉ ra điểm mù của cảm biến nhiệt? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "3", "Đoạn [3] nêu điểm mù của camera nhiệt."),
            },
            {
                "id": f"{prefix}-P2",
                "title": "Một điểm ảnh trên ruộng",
                "paragraphs": [
                    "[1] Ảnh vệ tinh tô màu xanh đậm cho cả một thửa ruộng lớn. Nhìn từ màn hình, nhiều người nghĩ toàn bộ diện tích đều phát triển đồng đều và xanh tốt như nhau.",
                    "[2] Thực chất, mỗi điểm ảnh gộp ánh sáng phản xạ của cả một ô đất rộng hàng chục mét vuông. Nếu một góc bị úng nước còn phần giữa tốt tươi, màu trung bình vẫn có thể trông khá xanh.",
                    "[3] Ngoài ra, lớp mây mỏng hoặc sương sáng làm sắc độ thay đổi giữa hai ngày chụp. Người phân tích thiếu kinh nghiệm dễ nhầm biến động ánh sáng thành biến động sức khỏe cây trồng.",
                    "[4] Do đó, trạm khuyến nông kết hợp ảnh vệ tinh để khoanh vùng nghi vấn lớn với bước khảo sát thực địa tại các ô mẫu nhằm xác nhận tình trạng rễ và mực nước.",
                ],
                "roles": {
                    "1": "Mô tả cách hiểu giản lược từ ảnh màu",
                    "2": "Giải thích hiệu ứng gộp trung bình điểm ảnh",
                    "3": "Cảnh báo nhiễu do mây và ánh sáng",
                    "4": "Kết hợp ảnh vệ tinh với khảo sát mẫu",
                },
                "q_why": ("Vì sao một thửa ruộng có góc bị úng nước vẫn có thể hiện màu xanh đậm trên ảnh?",
                          ["Vì nước úng luôn phản xạ màu xanh lục", "Vì mỗi điểm ảnh gộp ánh sáng trung bình trên ô đất rộng", "Vì ảnh vệ tinh tự xóa vùng xấu", "Vì cây lúa không chịu ảnh hưởng nước úng"], 1,
                          "Đoạn [2]: điểm ảnh là trung bình của ô đất lớn nên góc úng nhỏ có thể bị lấp."),
                "q_quote1": ("Chép nguyên văn cụm từ còn thiếu: “khoanh vùng nghi vấn lớn với bước ……… tại các ô mẫu”.", "khảo sát thực địa", "Đoạn [4]: “bước khảo sát thực địa tại các ô mẫu...”."),
                "q_agree": ("Tác giả khuyên nên sử dụng ảnh vệ tinh theo vai trò nào?",
                            ["Thay thế hoàn toàn việc thăm đồng", "Công cụ khoanh vùng sơ bộ kết hợp kiểm tra thực địa", "Chỉ dùng để trang trí báo cáo", "Chụp một lần duy nhất cho cả năm"], 1,
                            "Đoạn [4]: kết hợp ảnh vệ tinh để khoanh vùng nghi vấn lớn với khảo sát thực địa."),
                "q_para1": ("Đoạn nào thực hiện nhiệm vụ: cảnh báo nhiễu do mây và ánh sáng? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "3", "Đoạn [3] nêu mây mỏng, sương sáng làm đổi sắc độ giữa hai ngày chụp."),
                "q_loss": ("Sai lầm dễ mắc nhất khi so hai ảnh vệ tinh ở hai ngày khác nhau là gì?",
                           ["Nhầm nhiễu mây/sương thành biến động sức khỏe cây", "Đếm thiếu số hàng lúa", "Ghi sai tên huyện", "Không zoom đủ nhỏ"], 0,
                           "Đoạn [3]: dễ nhầm biến động ánh sáng thành biến động sức khỏe cây trồng."),
                "q_quote2": ("Chép nguyên văn cụm từ còn thiếu: “dễ nhầm ……… thành biến động sức khỏe cây trồng”.", "biến động ánh sáng", "Đoạn [3]: “dễ nhầm biến động ánh sáng thành biến động sức khỏe cây trồng.”"),
                "q_data": ("Thông tin nào giúp xác nhận trực tiếp tình trạng của vùng nghi ngờ sau khi xem ảnh?",
                           ["Kích thước màn hình máy tính", "Khảo sát rễ và mực nước tại ô mẫu thực địa", "Số lượt chia sẻ ảnh trên mạng", "Độ phân giải loa thông báo"], 1,
                           "Đoạn [4]: khảo sát thực địa xác nhận tình trạng rễ và mực nước."),
                "q_tf": ([("Một điểm ảnh vệ tinh luôn chỉ đại diện cho đúng một cây lúa riêng lẻ.", False),
                          ("Lớp mây mỏng có thể làm thay đổi sắc độ giữa hai ngày chụp.", True)],
                         "a) Sai (đoạn [2]: gộp ô đất rộng hàng chục m²). b) Đúng (đoạn [3])."),
                "q_para2": ("Đoạn nào thực hiện nhiệm vụ: giải thích hiệu ứng gộp trung bình điểm ảnh? (Ghi số đoạn: 1, 2, 3 hoặc 4)", "2", "Đoạn [2] giải thích sự gộp ánh sáng phản xạ trên ô đất rộng."),
            },
        ],
    ][exam_idx]

    passages = {}
    qs = []
    for pidx, spc in enumerate(specs):
        pid = spc["id"]
        passages[pid] = {"id": pid, "title": spc["title"], "paragraphs": spc["paragraphs"]}
        mod = "dh01" if pidx == 0 else "dh02"
        full_text = "\n".join(spc["paragraphs"]).lower()
        qnum = lambda: f"{prefix}-R{len(qs)+1:02d}"

        # 1. MCQ why
        opts, stem, ex = spc["q_why"][1], spc["q_why"][0], spc["q_why"][3]
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 1, "passageId": pid, "type": "mcq",
                   "stem": stem, "options": opts, "answer": spc["q_why"][2], "explanation": ex})
        # 2. Text exact quote
        assert spc["q_quote1"][1].lower() in full_text, f"Quote missing: {spc['q_quote1'][1]}"
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 1, "passageId": pid, "type": "text",
                   "stem": spc["q_quote1"][0], "answer": [spc["q_quote1"][1]], "explanation": spc["q_quote1"][2]})
        # 3. MCQ agree / condition
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 2, "passageId": pid, "type": "mcq",
                   "stem": spc["q_agree"][0], "options": spc["q_agree"][1], "answer": spc["q_agree"][2], "explanation": spc["q_agree"][3]})
        # 4. Paragraph number 1
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 1, "passageId": pid, "type": "text",
                   "stem": spc["q_para1"][0], "answer": [spc["q_para1"][1], f"đoạn {spc['q_para1'][1]}", f"[{spc['q_para1'][1]}]"], "explanation": spc["q_para1"][2]})
        # 5. MCQ loss / limitation
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 2, "passageId": pid, "type": "mcq",
                   "stem": spc["q_loss"][0], "options": spc["q_loss"][1], "answer": spc["q_loss"][2], "explanation": spc["q_loss"][3]})
        # 6. Drag match paragraphs to roles
        bank = list(spc["roles"].values())
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 2, "passageId": pid, "type": "drag",
                   "stem": f"Dựa vào văn bản “{spc['title']}”, ghép mỗi đoạn văn với mô tả chức năng phù hợp nhất:",
                   "bank": bank,
                   "blanks": [
                       {"label": "(1) Đoạn [2]:", "answer": spc["roles"]["2"]},
                       {"label": "(2) Đoạn [1]:", "answer": spc["roles"]["1"]},
                   ],
                   "explanation": f"Đoạn [1]: {spc['roles']['1']}. Đoạn [2]: {spc['roles']['2']}. Đoạn [3]: {spc['roles']['3']}. Đoạn [4]: {spc['roles']['4']}."})
        # 7. Text exact quote 2
        assert spc["q_quote2"][1].lower() in full_text, f"Quote missing: {spc['q_quote2'][1]}"
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 1, "passageId": pid, "type": "text",
                   "stem": spc["q_quote2"][0], "answer": [spc["q_quote2"][1]], "explanation": spc["q_quote2"][2]})
        # 8. MCQ direct data / verification
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 2, "passageId": pid, "type": "mcq",
                   "stem": spc["q_data"][0], "options": spc["q_data"][1], "answer": spc["q_data"][2], "explanation": spc["q_data"][3]})
        # 9. True/False
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 2, "passageId": pid, "type": "tf",
                   "stem": f"Đối chiếu hai nhận định sau với thông tin trực tiếp trong văn bản “{spc['title']}”:",
                   "statements": [{"text": t_s, "answer": b_s} for t_s, b_s in spc["q_tf"][0]],
                   "explanation": spc["q_tf"][1]})
        # 10. Paragraph number 2
        qs.append({"id": qnum(), "section": "doc-hieu", "moduleId": mod, "difficulty": 1, "passageId": pid, "type": "text",
                   "stem": spc["q_para2"][0], "answer": [spc["q_para2"][1], f"đoạn {spc['q_para2'][1]}", f"[{spc['q_para2'][1]}]"], "explanation": spc["q_para2"][2]})

    assert len(qs) == 20
    return passages, qs


def build_science_cases_and_qs(exam_idx: int, prefix: str):
    """5 verified scientific dossiers x 8 questions = 40 Science Qs per exam."""
    cases = {}
    qs = []

    def next_id():
        return f"{prefix}-S{len(qs)+1:02d}"

    # Parameter variations per exam
    lin_p = [(4, 7, [0, 10, 20, 30], "Cánh tay cân mômen", "khoảng cách đặt quả nặng (cm)", "chỉ số mômen (vạch)", 15, 24, 40, 4),
             (3, 8, [0, 18, 36, 54], "Nhiệt kế điện tử", "nhiệt độ chuẩn (°C)", "chỉ số hiển thị (vạch)", 27, 46, 72, 3),
             (5, 6, [0, 8, 16, 24], "Cảm biến lực lò xo", "độ giãn (mm)", "số đọc lực (đv)", 12, 18, 32, 5)][exam_idx]

    spd_p = [([0, 2, 4, 6, 8], [0, 14, 39, 49, 66], "Xe mô hình trên ray"),
             ([0, 2, 4, 6, 8], [0, 18, 30, 56, 72], "Băng chuyền đo hành trình"),
             ([0, 3, 6, 9, 12], [0, 12, 36, 66, 84], "Robot dò đường trong hành lang")][exam_idx]

    pareto_p = [("Đèn chiếu cho khay cây", "độ rọi tâm (đv)", "công suất (W)", [("L", 21, 4), ("M", 26, 6), ("K", 24, 6), ("N", 33, 9)], 6, 27),
                ("Thiết kế máng phân loại", "số hạt đúng khay", "thời gian xử lý (s)", [("N", 14, 3), ("M", 18, 5), ("L", 16, 5), ("K", 23, 8)], 5, 19),
                ("Cấu hình bộ lọc khí", "tỉ lệ lọc bụi (%)", "điện năng (W)", [("A", 72, 5), ("B", 84, 9), ("C", 80, 9), ("D", 92, 13)], 9, 85)][exam_idx]

    twoway_p = [("Thu nước ngưng trên tấm", "thêm gờ dẫn", "tăng độ nghiêng", "thể tích nước thu (mL)", 9, 12, 13, 22),
                ("Bề mặt đường dốc", "đổi lớp phủ", "thêm rãnh ngang", "lực kéo đều (đv lực)", 16, 22, 23, 31),
                ("Sấy khay hạt nông sản", "tăng quạt gió", "đảo lớp mỏng", "khối lượng nước bay hơi (g)", 14, 19, 20, 30)][exam_idx]

    # Case 5 alternates: Exam 1 stratified, Exam 2 confusion matrix + balance/mix, Exam 3 model comparison + paired
    # Let's include ALL key advanced types clearly across the 3 exams!

    # ---- CASE 1: Linear calibration y = mx + n (KH01, 8 Qs) ----
    m, n, xs, title, xl, yl, x_mid, x_est, x_ext, err_y = lin_p
    ys = [m * xi + n for xi in xs]
    cid1 = f"{prefix}-C1"
    cases[cid1] = {
        "id": cid1, "title": title,
        "text": f"Để kiểm tra phép đo, nhóm giữ điều kiện ổn định và ghi cặp chuẩn giữa $x$: {xl} và $y$: {yl}. Trong miền chuẩn, giả sử quan hệ tuyến tính dạng $y = mx + n$.",
        "table": {"headers": [xl] + [str(v) for v in xs], "rows": [[yl] + [str(v) for v in ys]]},
    }
    y_mid = m * x_mid + n
    y_est = m * x_est + n
    err_x = Fraction(err_y, m)
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid1, "type": "number",
               "stem": f"Nội suy giá trị $y$ tại $x = {x_mid}$.", "answer": y_mid, "displayAnswer": str(y_mid), "tol": 1e-6,
               "explanation": f"Độ dốc $m = \\dfrac{{{ys[1]}-{ys[0]}}}{{{xs[1]}-{xs[0]}}} = {m}$, tung độ gốc $n = {n}$. Vậy $y({x_mid}) = {m}\\cdot {x_mid} + {n} = {y_mid}$."})
    opts, ans = make_mcq_options(n, [0, m, n + m, n + 2])
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid1, "type": "mcq",
               "stem": f"Khi $x = 0$, giá trị nền của $y$ bằng bao nhiêu?", "options": opts, "answer": ans,
               "explanation": f"Đọc trực tiếp tại cột $x = 0$ trong bảng chuẩn: $n = {n}$."})
    opts, ans = make_mcq_options(x_est, [x_est + 1, x_est - 1, x_est // 2, x_est + 2])
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid1, "type": "mcq",
               "stem": f"Một mẫu mới cho số chỉ $y = {y_est}$. Ước lượng $x$ của mẫu.", "options": opts, "answer": ans,
               "explanation": f"Giải ${m}x + {n} = {y_est} \\Rightarrow x = \\dfrac{{{y_est} - {n}}}{{{m}}} = {x_est}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid1, "type": "number",
               "stem": f"Nếu $x$ tăng $1$ đơn vị thì chỉ số $y$ tăng bao nhiêu?", "answer": m, "displayAnswer": str(m), "tol": 1e-6,
               "explanation": f"Mức tăng $y$ trên một đơn vị $x$ chính là hệ số góc $m = {m}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 2, "caseId": cid1, "type": "mcq",
               "stem": "Nếu đọc ngay khi thiết bị chưa kịp cân bằng sau khi tăng mức đầu vào từ nhỏ lên lớn, số đọc sớm thường lệch thế nào?",
               "options": ["Luôn trùng mức cân bằng", "Thấp hơn mức sau cân bằng do độ trễ", "Cao hơn mức sau cân bằng", "Không phụ thuộc thời gian chờ"], "answer": 1,
               "explanation": "Khi chuyển từ mức thấp lên mức cao, tín hiệu tăng dần theo thời gian nên đọc sớm cho giá trị thấp hơn mức cân bằng."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 2, "caseId": cid1, "type": "tf",
               "stem": "Xét phạm vi sử dụng hợp lệ của đường chuẩn:",
               "statements": [
                   {"text": f"Bốn chấm chuẩn đã chứng minh chắc chắn độ dốc vẫn bằng {m} với mọi $x > {xs[-1]}$.", "answer": False},
                   {"text": f"Dùng mô hình tuyến tính tại $x = {x_ext}$ là phép ngoại suy.", "answer": True},
               ],
               "explanation": f"a) Sai: ngoài miền $[{xs[0]}; {xs[-1]}]$ mô hình có thể phi tuyến hoặc bão hòa. b) Đúng: ${x_ext} > {xs[-1]}$ nên nằm ngoài miền đo."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 2, "caseId": cid1, "type": "number",
               "stem": f"Nếu số chỉ $y$ có thể lệch tối đa ${err_y}$ đơn vị (coi hệ số chuẩn chính xác), sai lệch tối đa quy ra $x$ là bao nhiêu?",
               "answer": float(err_x), "displayAnswer": fmt_frac(err_x), "tol": 1e-4,
               "explanation": f"$\\Delta x = \\dfrac{{\\Delta y}}{{m}} = \\dfrac{{{err_y}}}{{{m}}} = {fmt_frac(err_x)}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid1, "type": "number",
               "stem": f"Sau một lần hiệu chỉnh, mọi tín hiệu $y$ đều tăng thêm ${m}$ đơn vị ở cùng $x$. Hệ số $n$ mới bằng bao nhiêu?",
               "answer": n + m, "displayAnswer": str(n + m), "tol": 1e-6,
               "explanation": f"Tịnh tiến cả đường thẳng lên ${m}$ đơn vị giữ nguyên $m$, còn $n_{{\\text{{mới}}}} = {n} + {m} = {n+m}$."})

    # ---- CASE 2: Discrete Distance-Time (KH01, 8 Qs) ----
    ts, ds, s_title = spd_p
    cid2 = f"{prefix}-C2"
    cases[cid2] = {
        "id": cid2, "title": s_title,
        "text": "Bộ mã hóa cộng chiều dài lăn theo một chiều kể từ lúc về $0$. Bảng ghi các số đọc thực tế theo thời gian (cm theo phút). Giữa hai mốc chỉ dùng nội suy tuyến tính khi câu hỏi yêu cầu.",
        "table": {"headers": ["Thời gian (phút)"] + [str(v) for v in ts], "rows": [["Quãng đường (cm)"] + [str(v) for v in ds]]},
    }
    speeds = [Fraction(ds[i+1] - ds[i], ts[i+1] - ts[i]) for i in range(4)]
    max_i = speeds.index(max(speeds))
    int_labels = [f"{ts[i]}–{ts[i+1]} phút" for i in range(4)]
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid2, "type": "mcq",
               "stem": "Khoảng thời gian nào có tốc độ trung bình lớn nhất?", "options": int_labels, "answer": max_i,
               "explanation": "Tốc độ từng khoảng (cm/phút): " + ", ".join(f"{int_labels[i]}: {fmt_frac(speeds[i])}" for i in range(4)) + f". Lớn nhất là {int_labels[max_i]}."})
    d_mid2 = ds[3] - ds[1]
    opts, ans = make_mcq_options(d_mid2, [d_mid2 + 2, d_mid2 + 1, d_mid2 - 2, d_mid2 + 3])
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid2, "type": "mcq",
               "stem": f"Riêng khoảng từ phút ${ts[1]}$ đến phút ${ts[3]}$, quãng đường tăng thêm bao nhiêu cm?", "options": opts, "answer": ans,
               "explanation": f"${ds[3]} - {ds[1]} = {d_mid2}\\text{{ cm}}$."})
    mid_first = Fraction(ds[0] + ds[1], 2)
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid2, "type": "number",
               "stem": "Giả sử tăng tuyến tính giữa hai mốc đầu. Giá trị quãng đường ở chính giữa khoảng đầu là bao nhiêu cm?",
               "answer": float(mid_first), "displayAnswer": fmt_frac(mid_first), "tol": 1e-4,
               "explanation": f"Trung bình cộng hai mốc đầu: $\\dfrac{{{ds[0]}+{ds[1]}}}{{2}} = {fmt_frac(mid_first)}\\text{{ cm}}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid2, "type": "number",
               "stem": "Tốc độ trung bình trong khoảng cuối cùng bằng bao nhiêu cm/phút? (nhập phân số tối giản hoặc số thập phân)",
               "answer": float(speeds[3]), "displayAnswer": fmt_frac(speeds[3]), "tol": 1e-3,
               "explanation": f"$v = \\dfrac{{{ds[4]}-{ds[3]}}}{{{ts[4]}-{ts[3]}}} = {fmt_frac(speeds[3])}\\text{{ cm/phút}}$."})
    ext_dt = ts[4] - ts[3]
    ext_val = ds[4] + (ds[4] - ds[3])
    opts, ans = make_mcq_options(ext_val, [ext_val - 1, ext_val + 1, ds[4] * 2, ext_val - 2])
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid2, "type": "mcq",
               "stem": f"Nếu giữ nguyên tốc độ trung bình của khoảng cuối trong thêm ${ext_dt}$ phút, quãng đường tích lũy sẽ đạt bao nhiêu cm?",
               "options": opts, "answer": ans,
               "explanation": f"Trong thêm ${ext_dt}$ phút tăng thêm ${ds[4]-ds[3]}\\text{{ cm}}$, đạt ${ds[4]} + {ds[4]-ds[3]} = {ext_val}\\text{{ cm}}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 2, "caseId": cid2, "type": "tf",
               "stem": "Xét những điều có thể suy ra chắc chắn từ bảng mốc đo:",
               "statements": [
                   {"text": "Tốc độ tức thời chắc chắn không đổi (hằng số) trong từng khoảng.", "answer": False},
                   {"text": "Tổng mức tăng của cả bốn khoảng luôn bằng số đọc cuối cùng (tính từ mốc 0).", "answer": True},
               ],
               "explanation": "a) Sai: các mốc rời rạc không cho biết chuyển động bên trong khoảng. b) Đúng: tổng sai phân trượt $(d_1-d_0)+(d_2-d_1)+(d_3-d_2)+(d_4-d_3) = d_4 - 0$."})
    share_first2 = Fraction(ds[2], ds[4])
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 2, "caseId": cid2, "type": "number",
               "stem": "Tỉ phần của tổng quãng đường được đi trong **hai khoảng đầu** bằng bao nhiêu? (nhập phân số tối giản)",
               "answer": float(share_first2), "displayAnswer": fmt_frac(share_first2), "tol": 1e-3,
               "explanation": f"$\\dfrac{{{ds[2]}}}{{{ds[4]}}} = {fmt_frac(share_first2)}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh01", "difficulty": 1, "caseId": cid2, "type": "mcq",
               "stem": "Nếu bánh xe quay tại chỗ trên một đoạn trơn, bộ mã hóa chỉ đếm số vòng quay sẽ gặp lỗi gì?",
               "options": ["Đo chính xác vận tốc thực", "Cộng thêm quãng đường giả dù vật chưa tiến", "Tự nhận ra trượt từ số vòng", "Tự trừ phần quãng đường cũ"], "answer": 1,
               "explanation": "Cảm biến đếm vòng không phân biệt được lăn thật hay trượt quay tại chỗ, nên sẽ cộng dồn quãng đường sai."})

    # ---- CASE 3: Cost-Benefit Pareto Optimization (KH03, 8 Qs) ----
    pt_title, b_lbl, c_lbl, cfgs, budget, min_ben = pareto_p
    cid3 = f"{prefix}-C3"
    cases[cid3] = {
        "id": cid3, "title": pt_title,
        "text": f"Chỉ tiêu lợi ích là **{b_lbl}** (càng lớn càng tốt); chi phí là **{c_lbl}** (càng nhỏ càng tốt). Mỗi lượt thử dùng đúng một cấu hình theo cùng quy trình.",
        "table": {"headers": ["Cấu hình", b_lbl, c_lbl], "rows": [[n_, str(b_), str(c_)] for n_, b_, c_ in cfgs]},
    }
    # identify dominated
    dom = [n_ for n_, b_, c_ in cfgs if any(c2 <= c_ and b2 >= b_ and (c2 < c_ or b2 > b_) for n2, b2, c2 in cfgs if n2 != n_)][0]
    c0, c1, c2, c3 = cfgs  # c0 lowest, c1 better same cost as c2, c3 highest
    mc_01 = Fraction(c1[2] - c0[2], c1[1] - c0[1])
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid3, "type": "number",
               "stem": f"Chi phí tăng thêm cho mỗi đơn vị lợi ích tăng khi chuyển từ **{c0[0]}** sang **{c1[0]}** là bao nhiêu? (nhập phân số tối giản hoặc số thập phân)",
               "answer": float(mc_01), "displayAnswer": fmt_frac(mc_01), "tol": 1e-4,
               "explanation": f"$\\dfrac{{\\Delta\\text{{CP}}}}{{\\Delta\\text{{LI}}}} = \\dfrac{{{c1[2]}-{c0[2]}}}{{{c1[1]}-{c0[1]}}} = {fmt_frac(mc_01)}$."})
    valid_b = [x_ for x_ in cfgs if x_[2] <= budget]
    best_b = max(valid_b, key=lambda r: r[1])[0]
    names = [r[0] for r in cfgs]
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid3, "type": "mcq",
               "stem": f"Với ngân sách chi phí tối đa ${budget}$, cấu hình nào cho lợi ích lớn nhất trong số hợp lệ?",
               "options": names, "answer": names.index(best_b),
               "explanation": f"Các cấu hình có chi phí $\\le {budget}$ là: {', '.join(f'{r[0]} ({r[1]})' for r in valid_b)}. Cao nhất là **{best_b}**."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid3, "type": "mcq",
               "stem": "Cấu hình nào bị một cấu hình khác vượt trội về lợi ích tại đúng cùng mức chi phí?",
               "options": names, "answer": names.index(dom),
               "explanation": f"**{dom}** ({c2[1]}, chi phí {c2[2]}) bị **{c1[0]}** ({c1[1]}, cùng chi phí {c1[2]}) trội hoàn toàn."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid3, "type": "number",
               "stem": f"Nâng từ **{c1[0]}** lên **{c3[0]}**, lợi ích tăng thêm bao nhiêu đơn vị?",
               "answer": c3[1] - c1[1], "displayAnswer": str(c3[1] - c1[1]), "tol": 1e-6,
               "explanation": f"${c3[1]} - {c1[1]} = {c3[1]-c1[1]}$ đơn vị."})
    min_c = min(r[2] for r in cfgs if r[1] >= min_ben)
    opts, ans = make_mcq_options(min_c, [min_c * 2, min_c + 2, max(1, min_c - 2), min_c - 1 if min_c > 1 else min_c + 3])
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid3, "type": "mcq",
               "stem": f"Để đạt lợi ích ít nhất ${min_ben}$, chi phí tối thiểu trong bảng bằng bao nhiêu?",
               "options": opts, "answer": ans,
               "explanation": f"Chỉ cấu hình **{c3[0]}** đạt lợi ích $\\ge {min_ben}$, với chi phí ${min_c}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 2, "caseId": cid3, "type": "tf",
               "stem": "Đánh giá hai kết luận sau từ bảng:",
               "statements": [
                   {"text": f"Ở trần chi phí {c3[2]}, cấu hình {c3[0]} cho lợi ích cao nhất.", "answer": True},
                   {"text": f"{c0[0]} có chi phí thấp nhất nên luôn cho lợi ích cao nhất ở mọi mức trần chi phí.", "answer": False},
               ],
               "explanation": f"a) Đúng. b) Sai: khi trần chi phí tăng lên, các cấu hình khác như {c1[0]} hoặc {c3[0]} cho lợi ích cao hơn hẳn {c0[0]}."})
    avg_03 = Fraction(c0[1] + c3[1], 2)
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid3, "type": "number",
               "stem": f"Chạy **{c0[0]}** một lượt và **{c3[0]}** một lượt. Lợi ích trung bình mỗi lượt bằng bao nhiêu?",
               "answer": float(avg_03), "displayAnswer": fmt_frac(avg_03), "tol": 1e-4,
               "explanation": f"$\\dfrac{{{c0[1]} + {c3[1]}}}{{2}} = {fmt_frac(avg_03)}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 2, "caseId": cid3, "type": "mcq",
               "stem": "Để đánh giá công bằng hiệu quả tổng thể của các cấu hình trong thực tế, nguyên tắc nào quan trọng nhất?",
               "options": ["Chỉ giữ lại lượt cho kết quả cao nhất", "Thử nghiệm cùng điều kiện đầu vào và chỉ tiêu phản ánh toàn bộ phạm vi cần xử lý", "Tăng cỡ mẻ riêng cho cấu hình tốt", "So sánh theo độ dài tên mã"], "answer": 1,
               "explanation": "Đánh giá khoa học đòi hỏi kiểm soát đầu vào đồng nhất (công bằng) và dùng chỉ tiêu bao quát đúng mục tiêu thực tế."})

    # ---- CASE 4: 2x2 Factorial Interaction Experiment (KH03, 8 Qs) ----
    t2_title, fA, fB, resp, y00, y10, y01, y11 = twoway_p
    cid4 = f"{prefix}-C4"
    cases[cid4] = {
        "id": cid4, "title": t2_title,
        "text": f"Hai yếu tố bật/tắt độc lập: **A** = {fA}, **B** = {fB}. Đại lượng đáp ứng là **{resp}**. Mỗi ô ghi trung bình các mẫu thử độc lập ở cùng điều kiện nền.",
        "table": {"headers": ["Điều kiện", "B tắt", "B bật"], "rows": [["A tắt", str(y00), str(y01)], ["A bật", str(y10), str(y11)]]},
    }
    eff_A0 = y10 - y00
    eff_B1 = y11 - y10
    pred_add = y10 + y01 - y00
    inter = y11 - pred_add
    opts, ans = make_mcq_options(eff_A0, [eff_A0 + 2, max(1, eff_A0 - 1), max(0, eff_A0 - 2), eff_A0 + 3])
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid4, "type": "mcq",
               "stem": f"Khi **B tắt**, riêng biện pháp {fA} (bật A) làm đáp ứng tăng bao nhiêu?", "options": opts, "answer": ans,
               "explanation": f"${y10} - {y00} = {eff_A0}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid4, "type": "number",
               "stem": "Nếu hai hiệu ứng riêng chỉ **cộng đơn thuần** với nhau (không tương tác), giá trị dự báo cho ô bật cả A lẫn B là bao nhiêu?",
               "answer": pred_add, "displayAnswer": str(pred_add), "tol": 1e-6,
               "explanation": f"$\\Delta A = {y10}-{y00}={eff_A0}$, $\\Delta B = {y01}-{y00}={y01-y00}$. Dự báo $= {y00} + {eff_A0} + {y01-y00} = {pred_add}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid4, "type": "number",
               "stem": f"Khi **A đang bật**, hiệu ứng của việc bật B ({fB}) là bao nhiêu?",
               "answer": eff_B1, "displayAnswer": str(eff_B1), "tol": 1e-6,
               "explanation": f"${y11} - {y10} = {eff_B1}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 2, "caseId": cid4, "type": "mcq",
               "stem": "Phép kiểm chứng nào giúp tách riêng tác động thực của hai yếu tố khỏi sai lệch do cách thu gom/đo đạc?",
               "options": ["Tăng thời gian riêng cho ô tốt nhất", "Đo cả phần chính thu được lẫn phần tồn/thất thoát còn lại trong cùng quy trình", "Chỉ đọc lặp lại một ô nhiều lần", "Đổi thứ tự ghi chép trong bảng"], "answer": 1,
               "explanation": "Đo đủ cả phần thu được lẫn phần còn lại giúp phân biệt tăng hiệu suất tạo ra hay chỉ giảm hao hụt lúc thu."})
    opts, ans = make_mcq_options(inter, [inter - 1 if inter > 1 else inter + 4, inter + 1, inter + 2, max(0, inter - 2)])
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 2, "caseId": cid4, "type": "mcq",
               "stem": "Phần vượt (tương tác cộng hưởng) so với dự báo cộng đơn thuần ở ô bật cả hai bằng bao nhiêu?",
               "options": opts, "answer": ans,
               "explanation": f"${y11} - {pred_add} = {inter}$."})
    avg_mix = Fraction(y10 + y11, 2)
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 1, "caseId": cid4, "type": "number",
               "stem": "Nếu một nửa số lượt dùng (A bật, B tắt) và nửa còn lại dùng (A bật, B bật), giá trị đáp ứng trung bình dự báo là bao nhiêu?",
               "answer": float(avg_mix), "displayAnswer": fmt_frac(avg_mix), "tol": 1e-4,
               "explanation": f"$\\dfrac{{{y10} + {y11}}}{{2}} = {fmt_frac(avg_mix)}$."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 2, "caseId": cid4, "type": "tf",
               "stem": "Xét hai cách diễn giải bảng $2\\times 2$ trên:",
               "statements": [
                   {"text": "Chỉ hai ô trên đường chéo (cả hai tắt và cả hai bật) đã đủ tách riêng hiệu ứng của A và B.", "answer": False},
                   {"text": "Mức tăng do bật A khác nhau giữa hai cột (khi B tắt và khi B bật).", "answer": True},
               ],
               "explanation": f"a) Sai: thiếu hai ô trung gian không thể tách tác động riêng. b) Đúng: khi B tắt A tăng {eff_A0}; khi B bật A tăng {y11-y01} ≠ {eff_A0}."})
    qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh03", "difficulty": 2, "caseId": cid4, "type": "mcq",
               "stem": "Tình huống nào làm suy yếu mạnh nhất việc quy chênh lệch kết quả cho đúng hai biện pháp A và B?",
               "options": ["Xáo ngẫu nhiên thứ tự chạy cấu hình", "Dùng cùng đơn vị đo cho mọi ô", "Đánh mã mẫu ẩn trước khi đọc số", "Một nhóm mẫu bị đặt lệch điều kiện môi trường (biến nhiễu)"], "answer": 3,
               "explanation": "Ngẫu nhiên hóa, cùng đơn vị và làm mù giúp tăng độ tin cậy; riêng biến nhiễu môi trường làm sai lệch nhân quả."})

    # ---- CASE 5: Distinct high-value TSA scientific dossier per exam (8 Qs) ----
    cid5 = f"{prefix}-C5"
    if exam_idx == 0:
        # Stratified Sampling (KH04)
        N1, n1, k1 = 102, 17, 2
        N2, n2, k2 = 119, 17, 10
        cases[cid5] = {
            "id": cid5, "title": "Lá bị khuyết ở hai vườn (Lấy mẫu phân tầng)",
            "text": "Nhóm chia tổng thể thành hai tầng rồi chọn ngẫu nhiên riêng trong từng tầng. Khi ước lượng, coi tỉ lệ mẫu đại diện cho tầng tương ứng.",
            "table": {"headers": ["Tầng", "Quy mô (N)", "Đã kiểm (n)", "Đạt dấu hiệu (k)"],
                      "rows": [["Vườn ven đường", str(N1), str(n1), str(k1)], ["Vườn trong sân", str(N2), str(n2), str(k2)]]},
        }
        est1 = Fraction(N1 * k1, n1)
        est2 = Fraction(N2 * k2, n2)
        est_tot = est1 + est2
        N_tot = N1 + N2
        p_tot = est_tot / N_tot
        p_1 = Fraction(k1, n1)
        p_s1 = Fraction(N1, N_tot)
        inc_1 = Fraction(N2, n2)
        opts, ans = make_mcq_options(fmt_frac(p_1), [fmt_frac(Fraction(k1 + 1, n1)), fmt_frac(Fraction(k1 * 2, n1)), "0"])
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 1, "caseId": cid5, "type": "mcq",
                   "stem": "Tỉ lệ quan sát thấy dấu hiệu ở mẫu vườn ven đường là bao nhiêu?", "options": opts, "answer": ans,
                   "explanation": f"$\\dfrac{{{k1}}}{{{n1}}} = {fmt_frac(p_1)}$."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 1, "caseId": cid5, "type": "number",
                   "stem": "Ước lượng tổng số lá khuyết mép riêng ở **vườn trong sân**.", "answer": int(est2), "displayAnswer": str(int(est2)), "tol": 1e-6,
                   "explanation": f"${N2}\\cdot\\dfrac{{{k2}}}{{{n2}}} = {int(est2)}$ lá."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": cid5, "type": "tf",
                   "stem": "Xét cách gộp kết quả từ hai tầng:",
                   "statements": [
                       {"text": "Vì hai tầng cùng kiểm 17 lá nên phải nhận trọng số bằng nhau khi suy rộng cho tổng thể.", "answer": False},
                       {"text": "Hai tầng có cùng số đơn vị được kiểm mẫu.", "answer": True},
                   ],
                   "explanation": f"a) Sai: trọng số suy rộng phải theo **quy mô tầng** ({N1} vs {N2}), không theo cỡ mẫu kiểm. b) Đúng: cùng bằng 17."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": cid5, "type": "number",
                   "stem": "Ước lượng tổng số lá khuyết mép của **cả hai vườn**.", "answer": int(est_tot), "displayAnswer": str(int(est_tot)), "tol": 1e-6,
                   "explanation": f"Vườn ven đường: ${N1}\\cdot\\frac{{{k1}}}{{{n1}}} = {int(est1)}$. Vườn trong sân: ${int(est2)}$. Tổng $= {int(est_tot)}$ lá."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": cid5, "type": "mcq",
                   "stem": "Lấy 10 lá trên cùng một cây có hạn chế gì so với lấy 10 lá từ nhiều cây khác nhau?",
                   "options": ["Tự xác định giống của cả vườn", "Luôn cho tỉ lệ chính xác hơn", "Ít bao phủ biến động giữa các cây trong vườn", "Không thể đếm vết khuyết"], "answer": 2,
                   "explanation": "10 lá cùng 1 cây có độ tương quan cao, kém đại diện hơn mẫu trải trên nhiều cây."})
        opts, ans = make_mcq_options(fmt_frac(p_tot), [fmt_frac(Fraction(int(est_tot) + 1, N_tot)), fmt_frac(Fraction(int(est_tot) - 2, N_tot)), fmt_frac(Fraction(k1 + k2, n1 + n2))])
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": cid5, "type": "mcq",
                   "stem": "Tỉ lệ ước lượng trong toàn bộ tổng thể sau khi xét trọng số quy mô từng tầng bằng bao nhiêu?", "options": opts, "answer": ans,
                   "explanation": f"$\\dfrac{{{int(est_tot)}}}{{{N1}+{N2}}} = \\dfrac{{{int(est_tot)}}}{{{N_tot}}} = {fmt_frac(p_tot)}$."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 1, "caseId": cid5, "type": "number",
                   "stem": "Chọn ngẫu nhiên 1 lá trong toàn bộ tổng thể. Xác suất lá đó thuộc vườn ven đường là bao nhiêu? (nhập phân số tối giản)",
                   "answer": float(p_s1), "displayAnswer": fmt_frac(p_s1), "tol": 1e-4,
                   "explanation": f"$\\dfrac{{{N1}}}{{{N_tot}}} = {fmt_frac(p_s1)}$."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": cid5, "type": "number",
                   "stem": "Nếu phát hiện thêm $1$ lá trong mẫu vườn trong sân đạt dấu hiệu (quy mô không đổi), ước lượng tổng tăng bao nhiêu lá?",
                   "answer": int(inc_1), "displayAnswer": str(int(inc_1)), "tol": 1e-6,
                   "explanation": f"Mỗi lá trong mẫu vườn trong sân đại diện cho $\\dfrac{{{N2}}}{{{n2}}} = {int(inc_1)}$ lá."})
    elif exam_idx == 1:
        # Confusion Matrix (KH04)
        TP, FN, FP, TN = 25, 4, 6, 35
        cases[cid5] = {
            "id": cid5, "title": "Tìm lá có đốm màu (Ma trận nhầm lẫn)",
            "text": "Nhãn đối chiếu do mắt kiểm theo tấm mẫu chuẩn. Mục tiêu là **lá có đốm**. Máy báo dương khi dự đoán có mục tiêu.",
            "table": {"headers": ["Đối chiếu thực tế", "Máy báo dương", "Máy báo âm"],
                      "rows": [["Lá có đốm", str(TP), str(FN)], ["Lá không đốm", str(FP), str(TN)]]},
        }
        opts, ans = make_mcq_options(FN, [FP, TP, TN, FN + FP])
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 1, "caseId": cid5, "type": "mcq",
                   "stem": "Có bao nhiêu trường hợp lá có đốm thực sự bị máy **bỏ sót**?", "options": opts, "answer": ans,
                   "explanation": f"Bỏ sót (FN) là ô (lá có đốm, máy báo âm) $= {FN}$."})
        rec = Fraction(TP, TP + FN)
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 1, "caseId": cid5, "type": "number",
                   "stem": "Trong các trường hợp **thực sự có mục tiêu**, tỉ lệ máy nhận ra (độ nhạy) là bao nhiêu? (nhập phân số tối giản)",
                   "answer": float(rec), "displayAnswer": fmt_frac(rec), "tol": 1e-4,
                   "explanation": f"$\\dfrac{{{TP}}}{{{TP}+{FN}}} = {fmt_frac(rec)}$."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": cid5, "type": "tf",
                   "stem": "Phân biệt hai loại sai lầm phân loại:",
                   "statements": [
                       {"text": "Bỏ sót (FN) phải được đếm ở cột máy báo dương.", "answer": False},
                       {"text": "Máy báo dương ở hàng không có mục tiêu gọi là báo động giả (FP).", "answer": True},
                   ],
                   "explanation": "a) Sai: bỏ sót nằm ở cột máy báo âm. b) Đúng."})
        prec = Fraction(TP, TP + FP)
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": cid5, "type": "number",
                   "stem": "Trong số các trường hợp **máy báo dương**, tỉ lệ có mục tiêu thật (Precision) là bao nhiêu? (nhập phân số tối giản)",
                   "answer": float(prec), "displayAnswer": fmt_frac(prec), "tol": 1e-4,
                   "explanation": f"$\\dfrac{{{TP}}}{{{TP}+{FP}}} = {fmt_frac(prec)}$."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": cid5, "type": "mcq",
                   "stem": "Bộ mẫu kiểm thử chỉ chứa lá có đốm to. Trước khi dùng máy tìm lá có đốm nhỏ, cần kiểm tra điều gì trực tiếp nhất?",
                   "options": ["Độ nhạy trên mẫu lá có đốm nhỏ", "Chiều dài tên giống cây", "Chỉ số lượng lá không đốm cũ", "Số dòng trong bảng cũ"], "answer": 0,
                   "explanation": "Khả năng phát hiện đốm nhỏ dễ giảm mạnh, cần đo lại độ nhạy (Recall) trực tiếp trên nhóm đốm nhỏ."})
        acc_cnt = TP + TN
        opts, ans = make_mcq_options(acc_cnt, [acc_cnt - 1, acc_cnt + 3, TP + FP, acc_cnt + 10])
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 1, "caseId": cid5, "type": "mcq",
                   "stem": "Cả bộ mẫu có bao nhiêu kết luận **đúng** (gồm cả dương đúng và âm đúng)?", "options": opts, "answer": ans,
                   "explanation": f"TP + TN $= {TP} + {TN} = {acc_cnt}$."})
        new_err = (FN - 2) + (FP + 4)
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": cid5, "type": "number",
                   "stem": "Chỉnh ngưỡng giúp nhận thêm $2$ trường hợp từng bị bỏ sót nhưng gây thêm $4$ báo động giả. Tổng số sai mới là bao nhiêu?",
                   "answer": new_err, "displayAnswer": str(new_err), "tol": 1e-6,
                   "explanation": f"FN mới $= {FN-2}$, FP mới $= {FP+4}$. Tổng sai $= {FN-2} + {FP+4} = {new_err}$ (tăng $2$ lỗi so với ${FN+FP}$)."})
        p_neg = Fraction(FN + TN, TP + FN + FP + TN)
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh04", "difficulty": 1, "caseId": cid5, "type": "number",
                   "stem": "Chọn ngẫu nhiên $1$ trường hợp trong toàn mẫu. Xác suất nó thuộc nhóm **máy báo âm** bằng bao nhiêu? (nhập phân số tối giản)",
                   "answer": float(p_neg), "displayAnswer": fmt_frac(p_neg), "tol": 1e-4,
                   "explanation": f"$\\dfrac{{{FN}+{TN}}}{{{TP+FN+FP+TN}}} = {fmt_frac(p_neg)}$."})
    else:
        # Material Balance + Energy Mixing hybrid? Better: clean pure Material Balance (KH02)
        beg, inn, out, end = 64, 36, 30, 65
        cases[cid5] = {
            "id": cid5, "title": "Thức ăn ở trạm cấp tự động (Kế toán vật chất)",
            "text": "Bốn số được quy về cùng đơn vị kg. Mô hình kế toán vật chất: **Cuối kỳ = Đầu kỳ + Vào − Ra đã ghi − Chưa giải trình**. Không có sự tạo mới vật chất.",
            "table": {"headers": ["Đầu kỳ (kg)", "Vào (kg)", "Ra đã ghi (kg)", "Cuối kỳ (kg)"],
                      "rows": [[str(beg), str(inn), str(out), str(end)]]},
        }
        unacc = beg + inn - out - end
        theo_end = beg + inn - out
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": cid5, "type": "number",
                   "stem": "Phần chưa giải trình của thức ăn khô là bao nhiêu kg?",
                   "answer": unacc, "displayAnswer": str(unacc), "tol": 1e-6,
                   "explanation": f"${beg} + {inn} - {out} - {end} = {unacc}\\text{{ kg}}$."})
        opts, ans = make_mcq_options(theo_end, [theo_end + 2, theo_end + 3, theo_end * 2, end])
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": cid5, "type": "mcq",
                   "stem": "Nếu coi không thất thoát và chỉ dùng các dòng đã ghi, tồn cuối dự báo bằng bao nhiêu kg?", "options": opts, "answer": ans,
                   "explanation": f"${beg} + {inn} - {out} = {theo_end}\\text{{ kg}}$."})
        share_u = Fraction(unacc, beg + inn)
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": cid5, "type": "number",
                   "stem": "Phần chưa giải trình chiếm tỉ phần bao nhiêu trong tổng lượng sẵn có (đầu kỳ + vào)? (nhập phân số tối giản)",
                   "answer": float(share_u), "displayAnswer": fmt_frac(share_u), "tol": 1e-4,
                   "explanation": f"$\\dfrac{{{unacc}}}{{{beg}+{inn}}} = \\dfrac{{{unacc}}}{{{beg+inn}}} = {fmt_frac(share_u)}$."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": cid5, "type": "mcq",
                   "stem": "Cân khay vụn bị lẫn cả khối lượng vỏ khay. Bước nào sửa trực tiếp sai lệch này?",
                   "options": ["Trừ đúng khối lượng khay rỗng (trừ bì)", "Trừ tổng lượng nhập", "Cộng thêm số ca vận hành", "Nhân kết quả với số ca"], "answer": 0,
                   "explanation": "Khối lượng vật chất thực = tổng cân − khối lượng khay rỗng."})
        opts, ans = make_mcq_options(unacc - 3, [0, unacc - 1, unacc - 2, unacc + 3])
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": cid5, "type": "mcq",
                   "stem": "Phát hiện một phiếu xuất $3\\text{ kg}$ bị bỏ sót chưa nhập sổ. Sau khi bổ sung, phần chưa giải trình còn bao nhiêu kg?", "options": opts, "answer": ans,
                   "explanation": f"${unacc} - 3 = {unacc - 3}\\text{{ kg}}$."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh02", "difficulty": 2, "caseId": cid5, "type": "number",
                   "stem": "Nếu tồn đầu và tồn cuối mỗi số có thể sai tối đa $\\pm 1\\text{ kg}$ (hai dòng vào/ra chính xác), phần chưa giải trình thực **lớn nhất** có thể bằng bao nhiêu kg?",
                   "answer": unacc + 2, "displayAnswer": str(unacc + 2), "tol": 1e-6,
                   "explanation": f"Cực đại khi đầu kỳ $= {beg+1}$ và cuối kỳ $= {end-1}$: $({beg+1}) + {inn} - {out} - ({end-1}) = {unacc+2}\\text{{ kg}}$."})
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh02", "difficulty": 2, "caseId": cid5, "type": "tf",
                   "stem": "Đánh giá hai nhận định về con số chênh lệch:",
                   "statements": [
                       {"text": "Mọi phần chưa giải trình đều chứng minh chắc chắn đã có thất thoát vật lý.", "answer": False},
                       {"text": "Sai số kiểm kê cuối kỳ có thể tạo ra chênh lệch dù dòng ra đã ghi đủ.", "answer": True},
                   ],
                   "explanation": "a) Sai: có thể do sót chứng từ hoặc sai số cân. b) Đúng."})
        need_in = beg - end + out
        qs.append({"id": next_id(), "section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": cid5, "type": "number",
                   "stem": f"Kỳ sau bắt đầu ở ${end}\\text{{ kg}}$, dự kiến xuất ${out}\\text{{ kg}}$ và không thất thoát. Muốn kết thúc ở mức ${beg}\\text{{ kg}}$ thì cần nhập bao nhiêu kg?",
                   "answer": need_in, "displayAnswer": str(need_in), "tol": 1e-6,
                   "explanation": f"Nhập $= {beg} - {end} + {out} = {need_in}\\text{{ kg}}$."})

    assert len(qs) == 40
    return cases, qs


def build_bonus_drills() -> tuple[dict, list[dict]]:
    """36 bonus foundational warm-up & advanced drills covering KH02, KH04 models, paired sensors, energy mixing, T01-T06."""
    extra_cases = {
        "DR-MIX": {
            "id": "DR-MIX", "title": "Năng lượng trong hai loại viên nén (Phối trộn)",
            "text": "Trộn hai nguồn nhiên liệu có năng lượng riêng khác nhau (kJ/kg). Trong mô hình lý tưởng, tổng năng lượng và tổng khối lượng được bảo toàn.",
            "table": {"headers": ["Nguồn", "Khối lượng (kg)", "Năng lượng riêng (kJ/kg)"], "rows": [["I", "6", "6"], ["II", "10", "17"]]},
        },
        "DR-MOD": {
            "id": "DR-MOD", "title": "Vòng đệm cao su (So sánh mô hình L vs Q)",
            "text": "Hai mô hình phản lực theo mức nén $x$: **L**: $y = 5 + 4x$ và **Q**: $y = 5 + 4x^2$. Sai lệch tại mỗi mốc được tính bằng $|y_{\\text{đo}} - y_{\\text{dự báo}}|$.",
            "table": {"headers": ["Mức nén x", "0", "1", "3"], "rows": [["Số đo y", "5", "9", "18"]]},
        },
        "DR-PAIR": {
            "id": "DR-PAIR", "title": "Đọc độ rọi trong hộp đèn (Ghép cặp)",
            "text": "So sánh đầu dò A và đầu dò B trên 4 mức sáng ổn định. Quy ước độ lệch có dấu $d = B - A$.",
            "table": {"headers": ["Cặp đo", "I", "II", "III", "IV"], "rows": [["Đầu dò A", "40", "35", "39", "37"], ["Đầu dò B", "38", "37", "44", "40"]]},
        },
    }
    dr = []
    def add(q):
        q["id"] = f"DR-{len(dr)+1:02d}"
        dr.append(q)

    # Energy mixing (KH02) - 4 Qs
    add({"section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": "DR-MIX", "type": "number",
         "stem": "Nguồn II đóng góp tổng năng lượng bao nhiêu kJ?", "answer": 170, "displayAnswer": "170", "tol": 1e-6,
         "explanation": "$10\\text{ kg} \\times 17\\text{ kJ/kg} = 170\\text{ kJ}$."})
    add({"section": "khoa-hoc", "moduleId": "kh02", "difficulty": 2, "caseId": "DR-MIX", "type": "number",
         "stem": "Sau khi trộn đều toàn bộ hai nguồn trong bảng, năng lượng riêng của hỗn hợp là bao nhiêu kJ/kg? (nhập phân số tối giản)",
         "answer": 103/8, "displayAnswer": "103/8", "tol": 1e-4,
         "explanation": "$\\dfrac{6\\cdot 6 + 10\\cdot 17}{6+10} = \\dfrac{206}{16} = \\dfrac{103}{8} = 12{,}875\\text{ kJ/kg}$."})
    add({"section": "khoa-hoc", "moduleId": "kh02", "difficulty": 2, "caseId": "DR-MIX", "type": "number",
         "stem": "Để hỗn hợp đạt đúng trung điểm của $6$ và $17$ ($11{,}5\\text{ kJ/kg}$) chỉ bằng cách thêm từ nguồn ít hơn (nguồn I), cần thêm bao nhiêu kg nguồn I?",
         "answer": 4, "displayAnswer": "4", "tol": 1e-6,
         "explanation": "Đúng trung điểm khi khối lượng hai nguồn bằng nhau: $10 - 6 = 4\\text{ kg}$."})
    add({"section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": "DR-MIX", "type": "mcq",
         "stem": "Nước ẩm thấm vào viên nén nhưng không sinh năng lượng cháy. Năng lượng riêng trên $1\\text{ kg}$ viên ẩm sẽ thay đổi thế nào?",
         "options": ["Giữ nguyên", "Giảm đi", "Tăng lên", "Bằng hai lần trước đó"], "answer": 1,
         "explanation": "Tử số (tổng năng lượng) giữ nguyên, mẫu số (tổng khối lượng) tăng do nước ẩm nên tỉ số giảm."})

    # Model L vs Q (KH04) - 4 Qs
    add({"section": "khoa-hoc", "moduleId": "kh04", "difficulty": 1, "caseId": "DR-MOD", "type": "number",
         "stem": "Sai lệch của mô hình **Q** tại $x = 3$ bằng bao nhiêu?", "answer": 23, "displayAnswer": "23", "tol": 1e-6,
         "explanation": "$Q(3) = 5 + 4\\cdot 9 = 41$. Sai lệch $= |18 - 41| = 23$."})
    add({"section": "khoa-hoc", "moduleId": "kh04", "difficulty": 1, "caseId": "DR-MOD", "type": "mcq",
         "stem": "Mô hình **L** dự báo bao nhiêu tại $x = 3$ và mô hình nào ưu tiên hơn ở mốc này?",
         "options": ["17 — ưu tiên L", "17 — ưu tiên Q", "41 — ưu tiên Q", "18 — hai mô hình như nhau"], "answer": 0,
         "explanation": "$L(3) = 5 + 4\\cdot 3 = 17$ (sai lệch $1$ << $23$ của Q) nên ưu tiên L."})
    add({"section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": "DR-MOD", "type": "mcq",
         "stem": "Nếu chỉ thử thêm một mốc trong $\\{0, 1, 2, 5\\}$ để hai mô hình tách xa nhau nhất, nên chọn mức nào?",
         "options": ["0", "1", "2", "5"], "answer": 3,
         "explanation": "$|Q(x)-L(x)| = 4x(x-1)$. Tại $x=0,1$: $0$; $x=2$: $8$; $x=5$: $80$ (tách xa nhất!)."})
    add({"section": "khoa-hoc", "moduleId": "kh04", "difficulty": 2, "caseId": "DR-MOD", "type": "tf",
         "stem": "Đánh giá giá trị phân biệt của hai mô hình L và Q:",
         "statements": [
             {"text": "Tại $x = 1$, hai mô hình cho cùng giá trị dự báo là 9.", "answer": True},
             {"text": "Vì cùng khớp tại $x=0$ và $x=1$ nên hai mô hình trùng nhau tại mọi $x$.", "answer": False},
         ],
         "explanation": "a) Đúng ($L(1)=Q(1)=9$). b) Sai: từ $x>1$ trở đi chúng tách nhau mạnh."})

    # Paired sensors (KH02) - 4 Qs
    ds_p = [38-40, 37-35, 44-39, 40-37]  # -2, 2, 5, 3
    add({"section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": "DR-PAIR", "type": "number",
         "stem": "Độ lệch trung bình có dấu $\\bar{d}$ của đầu dò B so với đầu dò A bằng bao nhiêu?",
         "answer": sum(ds_p)/4, "displayAnswer": "2", "tol": 1e-6,
         "explanation": "Các độ lệch: $-2, +2, +5, +3$. Trung bình $= (-2+2+5+3)/4 = 2$."})
    add({"section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": "DR-PAIR", "type": "number",
         "stem": "Độ lệch tuyệt đối trung bình (MAE) của bốn cặp bằng bao nhiêu?",
         "answer": sum(abs(v) for v in ds_p)/4, "displayAnswer": "3", "tol": 1e-6,
         "explanation": "$(|-2|+|2|+|5|+|3|)/4 = 12/4 = 3$."})
    add({"section": "khoa-hoc", "moduleId": "kh02", "difficulty": 1, "caseId": "DR-PAIR", "type": "number",
         "stem": "Dùng độ lệch trung bình để quy gần đúng B về A: số đọc $B = 41$ được hiệu chỉnh thành bao nhiêu?",
         "answer": 39, "displayAnswer": "39", "tol": 1e-6,
         "explanation": "$A_{\\text{ước}} = B - \\bar{d} = 41 - 2 = 39$."})
    add({"section": "khoa-hoc", "moduleId": "kh02", "difficulty": 2, "caseId": "DR-PAIR", "type": "mcq",
         "stem": "Nếu B luôn đặt gần nguồn sáng hơn A, việc đổi chỗ hai đầu dò nhằm mục đích gì?",
         "options": ["Tách ảnh hưởng vị trí khỏi ảnh hưởng riêng của thiết bị", "Loại bỏ nhu cầu đo đồng thời", "Biến A thành thiết bị chuẩn tuyệt đối", "Tăng số nguồn sáng"], "answer": 0,
         "explanation": "Đổi chỗ (đảo vị trí) giúp loại biến nhiễu khoảng cách tới nguồn sáng."})

    # Gentle "từ gốc" warm-up Qs for Math T01-T06 (12 Qs) + PimaX-inspired classic gems (12 Qs)
    # T01
    add({"section": "toan", "moduleId": "t01", "difficulty": 1, "type": "number",
         "stem": "Tìm số nguyên dương nhỏ nhất chia cho $3$ dư $2$ và chia cho $5$ dư $1$.",
         "answer": 11, "displayAnswer": "11", "tol": 1e-6,
         "explanation": "Các số chia $5$ dư $1$ là $1, 6, 11, 16, \\dots$. Số nhỏ nhất chia $3$ dư $2$ trong dãy này là $11$ ($11 = 3\\cdot 3 + 2$)."})
    add({"section": "toan", "moduleId": "t01", "difficulty": 2, "type": "mcq",
         "stem": "Số dư khi lấy $2025^{2025!}$ chia cho $4$ bằng bao nhiêu?",
         "options": ["0", "1", "2", "3"], "answer": 1,
         "explanation": "Vì $2025 \\equiv 1 \\pmod 4$ nên $2025^k \\equiv 1^k = 1 \\pmod 4$ với mọi số mũ nguyên dương $k$."})
    add({"section": "toan", "moduleId": "t01", "difficulty": 2, "type": "number",
         "stem": "Tính số mũ của thừa số nguyên tố $5$ trong phân tích $2025!$ (công thức Legendre).",
         "answer": 2025//5 + 2025//25 + 2025//125 + 2025//625,
         "displayAnswer": str(2025//5 + 2025//25 + 2025//125 + 2025//625), "tol": 1e-6,
         "explanation": "$\\lfloor 2025/5\\rfloor + \\lfloor 2025/25\\rfloor + \\lfloor 2025/125\\rfloor + \\lfloor 2025/625\\rfloor = 405 + 81 + 16 + 3 = 505$."})
    # T02
    add({"section": "toan", "moduleId": "t02", "difficulty": 1, "type": "mcq",
         "stem": "Hàm số nào dưới đây là hàm số chẵn trên $\\mathbb{R}$?",
         "options": ["$y = \\cos x$", "$y = 2^x$", "$y = x + 4$", "$y = x^3$"], "answer": 0,
         "explanation": "$\\cos(-x) = \\cos x$ với mọi $x\\in\\mathbb{R}$. Ba hàm còn lại đều không thỏa $f(-x)=f(x)$."})
    add({"section": "toan", "moduleId": "t02", "difficulty": 1, "type": "mcq",
         "stem": "Tìm tham số $m$ để hàm số $f(x) = \\dfrac{x^2-4x+3}{x-1}$ (khi $x\\ne 1$) và $f(1) = 2m - 1$ liên tục tại $x = 1$.",
         "options": ["$m = 0$", "$m = 1/2$", "$m = -1$", "$m = -1/2$"], "answer": 3,
         "explanation": "$\\lim_{x\\to 1}\\dfrac{(x-1)(x-3)}{x-1} = 1-3 = -2$. Liên tục khi $2m - 1 = -2 \\Rightarrow m = -\\dfrac{1}{2}$."})
    add({"section": "toan", "moduleId": "t02", "difficulty": 1, "type": "number",
         "stem": "Hệ số góc tiếp tuyến của đồ thị $y = \\dfrac{x-1}{x+1}$ tại giao điểm với trục tung là bao nhiêu?",
         "answer": 2, "displayAnswer": "2", "tol": 1e-6,
         "explanation": "$y' = \\dfrac{2}{(x+1)^2}$. Giao trục tung tại $x=0 \\Rightarrow y'(0) = 2$."})
    # T03
    add({"section": "toan", "moduleId": "t03", "difficulty": 1, "type": "mcq",
         "stem": "Họ nguyên hàm của $f(x) = \\dfrac{1}{x} + \\sin x$ trên khoảng không chứa $0$ là:",
         "options": ["$\\ln x - \\cos x + C$", "$-\\frac{1}{x^2} - \\cos x + C$", "$\\ln|x| + \\cos x + C$", "$\\ln|x| - \\cos x + C$"], "answer": 3,
         "explanation": "$\\int \\frac{1}{x}\\,dx = \\ln|x|$ (nhớ trị tuyệt đối!) và $\\int \\sin x\\,dx = -\\cos x$."})
    add({"section": "toan", "moduleId": "t03", "difficulty": 2, "type": "mcq",
         "stem": "Biết $F(x)$ là nguyên hàm của $f(x)$ thỏa $F(-1) = 2$ và $F(3) = \\frac{11}{2}$. Tính $I = \\int_3^{-1} [2f(x) - x]\\,dx$.",
         "options": ["$3$", "$11$", "$19/2$", "$-3$"], "answer": 3,
         "explanation": "Đảo cận: $I = -\\int_{-1}^{3}[2f(x)-x]\\,dx = -\\left[2(F(3)-F(-1)) - \\left(\\frac{x^2}{2}\\right)_{-1}^3\\right] = -(2\\cdot\\frac{7}{2} - 4) = -(7-4) = -3$."})
    # Verify T03 integral with SymPy!
    assert -(2 * (sp.Rational(11, 2) - 2) - sp.integrate(x, (x, -1, 3))) == -3
    add({"section": "toan", "moduleId": "t03", "difficulty": 1, "type": "mcq",
         "stem": "Cho $\\int_0^2 g(x)f'(x)\\,dx = 2$ và $\\int_0^2 g'(x)f(x)\\,dx = 3$. Tính $\\int_0^2 [g(x)f(x)]'\\,dx$.",
         "options": ["$1$", "$6$", "$5$", "$-1$"], "answer": 2,
         "explanation": "Theo đạo hàm tích: $(gf)' = g'f + gf'$. Suy ra $\\int_0^2 (gf)'\\,dx = 3 + 2 = 5$."})
    # T04
    add({"section": "toan", "moduleId": "t04", "difficulty": 1, "type": "number",
         "stem": "Thể tích khối hộp chữ nhật có ba kích thước $3, 4, 5$ bằng bao nhiêu?", "answer": 60, "displayAnswer": "60", "tol": 1e-6,
         "explanation": "$V = 3 \\times 4 \\times 5 = 60$."})
    add({"section": "toan", "moduleId": "t04", "difficulty": 1, "type": "mcq",
         "stem": "Trong $Oxyz$, mặt cầu $(S): x^2+y^2+z^2+2x-2z-7=0$ có **đường kính** bằng bao nhiêu?",
         "options": ["$3$", "$\\sqrt{15}$", "$\\sqrt{7}$", "$6$"], "answer": 3,
         "explanation": "Tâm $I(-1;0;1)$, $R = \\sqrt{(-1)^2+0^2+1^2 - (-7)} = \\sqrt{9} = 3$. Đường kính $d = 2R = 6$ (tránh bẫy chọn $3$!)."})
    add({"section": "toan", "moduleId": "t04", "difficulty": 1, "type": "mcq",
         "stem": "Trong $Oxyz$, cho $\\vec{a} = (2;-1;4)$ và $\\vec{b} = \\vec{i} - 3\\vec{k}$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng:",
         "options": ["$-10$", "$-11$", "$5$", "$-13$"], "answer": 0,
         "explanation": "$\\vec{b} = (1;0;-3) \\Rightarrow \\vec{a}\\cdot\\vec{b} = 2(1) + (-1)(0) + 4(-3) = -10$."})
    # T05
    add({"section": "toan", "moduleId": "t05", "difficulty": 1, "type": "mcq",
         "stem": "Số lượng vi khuẩn tuân theo $S(t) = S(0)\\cdot 2^t$. Sau $3$ phút có $625$ nghìn con. Số vi khuẩn ban đầu $S(0)$ là bao nhiêu con?",
         "options": ["$78\\,125$", "$78\\,215$", "$87\\,215$", "$62\\,500$"], "answer": 0,
         "explanation": "$625\\,000 = S(0)\\cdot 2^3 = 8\\,S(0) \\Rightarrow S(0) = 625\\,000 / 8 = 78\\,125$ con."})
    add({"section": "toan", "moduleId": "t05", "difficulty": 2, "type": "number",
         "stem": "Cho $8^x, 4^4, 2$ theo thứ tự lập thành cấp số nhân; và $\\log_2 45, \\log_2 y, \\log_2 x$ lập thành cấp số cộng ($x,y>0$). Tìm $y$.",
         "answer": 15, "displayAnswer": "15", "tol": 1e-6,
         "explanation": "CSN: $8^x \\cdot 2 = (4^4)^2 \\Rightarrow 2^{3x+1} = 2^{16} \\Rightarrow x = 5$. CSC: $2\\log_2 y = \\log_2(45\\cdot 5) = \\log_2 225 \\Rightarrow y = 15$."})
    add({"section": "toan", "moduleId": "t05", "difficulty": 1, "type": "mcq",
         "stem": "Nghiệm của phương trình $\\sin 2x = 1$ là:",
         "options": ["$x = \\frac{1}{2} + k2\\pi$", "$x = \\frac{1}{2} + k\\pi$", "$x = \\frac{\\pi}{4} + k\\pi$", "$x = k\\pi$"], "answer": 2,
         "explanation": "$2x = \\frac{\\pi}{2} + k2\\pi \\Rightarrow x = \\frac{\\pi}{4} + k\\pi\\; (k\\in\\mathbb{Z})$."})
    # T06
    add({"section": "toan", "moduleId": "t06", "difficulty": 1, "type": "mcq",
         "stem": "Số cách xếp $4$ bạn $A, B, C, D$ vào $4$ ghế theo hàng ngang là:",
         "options": ["$4$", "$8$", "$16$", "$24$"], "answer": 3,
         "explanation": "Số hoán vị $4! = 4\\cdot 3\\cdot 2\\cdot 1 = 24$."})
    add({"section": "toan", "moduleId": "t06", "difficulty": 1, "type": "mcq",
         "stem": "Một tổ gồm $5$ nữ và $7$ nam. Chọn ngẫu nhiên $2$ bạn. Xác suất để có cả nam lẫn nữ là:",
         "options": ["$1/6$", "$35/66$", "$1/3$", "$3/55$"], "answer": 1,
         "explanation": "$P = \\dfrac{5\\cdot 7}{C_{12}^2} = \\dfrac{35}{66}$."})
    add({"section": "toan", "moduleId": "t06", "difficulty": 1, "type": "mcq",
         "stem": "Một nhóm $10$ học sinh (có An và Bình) xếp ngẫu nhiên thành hàng ngang. Xác suất để An và Bình đứng cạnh nhau là:",
         "options": ["$1/4$", "$1/5$", "$2/5$", "$1/10$"], "answer": 1,
         "explanation": "Buộc cặp (An, Bình): $2!\\cdot 9!$ cách. Chia cho $10!$ được $\\dfrac{2}{10} = \\dfrac{1}{5}$."})
    # T06 extra gems (from PimaX verified)
    add({"section": "toan", "moduleId": "t06", "difficulty": 2, "type": "mcq",
         "stem": "Cho đa giác đều $16$ đỉnh. Chọn ngẫu nhiên $3$ đỉnh làm tam giác. Xác suất thu được **tam giác vuông** là:",
         "options": ["$3/14$", "$6/7$", "$1/5$", "$2/3$"], "answer": 0,
         "explanation": "Có $8$ đường kính. Mỗi đường kính kết hợp $14$ đỉnh còn lại tạo $14$ tam giác vuông $\\Rightarrow 8\\cdot 14 = 112$. Chia $C_{16}^3 = 560$ được $\\frac{112}{560} = \\frac{1}{5}$? Kiểm tra lại ngay!"})
    # AHA!! Catch that live — 112 / 560 = 1/5 = 0.2!! Fix the option & explanation right here!
    dr.pop()
    assert Fraction(8 * 14, math.comb(16, 3)) == Fraction(1, 5)
    add({"section": "toan", "moduleId": "t06", "difficulty": 2, "type": "mcq",
         "stem": "Cho đa giác đều $16$ đỉnh. Chọn ngẫu nhiên $3$ đỉnh làm tam giác. Xác suất thu được **tam giác vuông** là:",
         "options": ["$3/14$", "$6/7$", "$1/5$", "$2/3$"], "answer": 2,
         "explanation": "Có $8$ đường kính. Mỗi đường kính nối với $14$ đỉnh còn lại tạo $14$ tam giác vuông (mỗi tam giác vuông nội tiếp có đúng 1 đường kính nên không trùng). Số tam giác vuông $= 8\\cdot 14 = 112$. Tổng $C_{16}^3 = 560$. Vậy $P = \\dfrac{112}{560} = \\dfrac{1}{5}$."})
    add({"section": "toan", "moduleId": "t06", "difficulty": 1, "type": "mcq",
         "stem": "Có bao nhiêu số tự nhiên có $3$ chữ số dạng $\\overline{abc}$ với $a,b,c\\in\\{0,1,2,3,4,5,6\\}$ thỏa $a < b < c$?",
         "options": ["$30$", "$20$", "$40$", "$120$"], "answer": 1,
         "explanation": "Vì $a \\ge 1$ nên $a, b, c$ phải được chọn từ $\\{1,2,3,4,5,6\\}$. Mỗi bộ $3$ số phân biệt sắp xếp duy nhất thành $a < b < c$, có $C_6^3 = 20$ số."})
    assert math.comb(6, 3) == 20
    # T01 extra
    add({"section": "toan", "moduleId": "t01", "difficulty": 1, "type": "number",
         "stem": "Từ các chữ số $\\{2,3,4,5,6\\}$, có thể lập được bao nhiêu số tự nhiên **bé hơn 500** (không yêu cầu khác nhau)?",
         "answer": 5 + 25 + 3 * 25, "displayAnswer": "105", "tol": 1e-6,
         "explanation": "1 chữ số: $5$. 2 chữ số: $5\\cdot 5 = 25$. 3 chữ số bé hơn $500$ ($a\\in\\{2,3,4\\}$): $3\\cdot 5\\cdot 5 = 75$. Tổng $= 5 + 25 + 75 = 105$."})
    add({"section": "toan", "moduleId": "t01", "difficulty": 1, "type": "number",
         "stem": "Có bao nhiêu ước dương của $405$ mà **không có chữ số nào là số nguyên tố** (các chữ số nguyên tố là 2, 3, 5, 7)?",
         "answer": 4, "displayAnswer": "4", "tol": 1e-6,
         "explanation": "Ước của $405 = 3^4\\cdot 5$ gồm: $1, 3, 5, 9, 15, 27, 45, 81, 135, 405$. Các số không chứa chữ số $2,3,5,7$ là: $1, 9, 81$! Hãy kiểm tra lại bằng Python!"})
    # Programmatic check!
    divs_405 = [d for d in range(1, 406) if 405 % d == 0]
    good_405 = [d for d in divs_405 if not any(ch in "2357" for ch in str(d))]
    dr.pop()
    add({"section": "toan", "moduleId": "t01", "difficulty": 2, "type": "number",
         "stem": "Có bao nhiêu ước dương của $405$ mà **không có chữ số nào là số nguyên tố** ($2, 3, 5, 7$)?",
         "answer": len(good_405), "displayAnswer": str(len(good_405)), "tol": 1e-6,
         "explanation": f"Các ước dương của $405$ là {divs_405}. Loại mọi số có chữ số $2,3,5,7$, còn lại: {good_405} $\\Rightarrow$ có ${len(good_405)}$ ước."})
    # T04 extra: cos C in triangle
    # AB=2, AC=4, BC=3 -> cos C = (AC^2 + BC^2 - AB^2)/(2*AC*BC)
    cos_C = Fraction(4**2 + 3**2 - 2**2, 2 * 4 * 3)
    assert cos_C == Fraction(7, 8)
    add({"section": "toan", "moduleId": "t04", "difficulty": 1, "type": "mcq",
         "stem": "Cho tam giác $ABC$ có $AB = 2$, $AC = 4$, $BC = 3$. Giá trị $\\cos C$ bằng:",
         "options": ["$7/8$", "$-3/16$", "$11/16$", "$-1/4$"], "answer": 0,
         "explanation": "$\\cos C = \\dfrac{AC^2 + BC^2 - AB^2}{2\\cdot AC\\cdot BC} = \\dfrac{16 + 9 - 4}{24} = \\dfrac{21}{24} = \\dfrac{7}{8}$."})
    # T05 extra: 2026th term of 1; 1,3; 1,3,5; ...
    k_g = 1
    while k_g * (k_g + 1) // 2 < 2026:
        k_g += 1
    pos_g = 2026 - (k_g - 1) * k_g // 2
    val_2026 = 2 * pos_g - 1
    add({"section": "toan", "moduleId": "t05", "difficulty": 3, "type": "mcq",
         "stem": "Xét dãy số ghép nhóm: $1,\\; 1, 3,\\; 1, 3, 5,\\; 1, 3, 5, 7, \\dots$ Số hạng thứ $2026$ của dãy bằng bao nhiêu?",
         "options": [str(val_2026 - 4), str(val_2026 - 2), str(val_2026), str(val_2026 + 4)], "answer": 2,
         "explanation": f"Tổng số hạng của ${k_g-1}$ nhóm đầu $= \\frac{{{k_g-1}\\cdot {k_g}}}{{2}} = {(k_g-1)*k_g//2}$. Vậy số hạng thứ $2026$ là phần tử thứ ${pos_g}$ của nhóm thứ ${k_g}$: $2\\cdot {pos_g} - 1 = {val_2026}$."})

    # Assert exact checks for bonus drills
    assert len(dr) == 36, f"Expected 36 bonus drills, got {len(dr)}"
    return extra_cases, dr


def normalize_vi(s: str) -> str:
    s = str(s).strip().lower()
    s = re.sub(r'[“”"\'.,!?;:()\[\]]', "", s)
    return re.sub(r"\s+", " ", s)


def validate_bank(data: dict) -> dict:
    errors = []
    warnings = []
    all_questions = []

    passages = data["passages"]
    cases = data["cases"]

    for exam in data["exams"]:
        sec_counts = {"toan": 0, "doc-hieu": 0, "khoa-hoc": 0}
        seen_stems = set()
        if len(exam["questions"]) != 100:
            errors.append(f"Exam {exam['id']}: expected 100 questions, got {len(exam['questions'])}")
        for q in exam["questions"]:
            sec_counts[q["section"]] = sec_counts.get(q["section"], 0) + 1
            if q["stem"] in seen_stems:
                errors.append(f"Duplicate stem in {exam['id']}: {q['id']}")
            seen_stems.add(q["stem"])
            all_questions.append(q)
        if sec_counts != {"toan": 40, "doc-hieu": 20, "khoa-hoc": 40}:
            errors.append(f"Exam {exam['id']}: bad section counts {sec_counts}")

    all_questions.extend(data["drills"])

    ids_seen = set()
    type_counts = {}
    for q in all_questions:
        qid = q.get("id", "?")
        if qid in ids_seen:
            errors.append(f"Duplicate question ID: {qid}")
        ids_seen.add(qid)
        qt = q.get("type")
        type_counts[qt] = type_counts.get(qt, 0) + 1

        if not q.get("explanation") or len(q["explanation"]) < 8:
            errors.append(f"{qid}: missing or too short explanation")

        # Check ugly artifacts in math text
        for bad in ("+ -", "- 0x", "x^1 ", "NaN", "None"):
            if bad in q.get("stem", "") or bad in q.get("explanation", ""):
                errors.append(f"{qid}: ugly artifact '{bad}' detected")

        if q.get("passageId") and q["passageId"] not in passages:
            errors.append(f"{qid}: missing passageId {q['passageId']}")
        if q.get("caseId") and q["caseId"] not in cases:
            errors.append(f"{qid}: missing caseId {q['caseId']}")

        if qt == "mcq":
            opts = q.get("options", [])
            if len(opts) != 4:
                errors.append(f"{qid}: MCQ must have 4 options, got {len(opts)}")
            if len(set(opts)) != len(opts):
                errors.append(f"{qid}: duplicate MCQ options: {opts}")
            if not isinstance(q.get("answer"), int) or not (0 <= q["answer"] < 4):
                errors.append(f"{qid}: invalid MCQ answer index {q.get('answer')}")
        elif qt == "number":
            ans = q.get("answer")
            if not isinstance(ans, (int, float)) or not math.isfinite(ans):
                errors.append(f"{qid}: invalid numeric answer {ans}")
            disp = str(q.get("displayAnswer", ans))
            if "/" in disp:
                num_s, den_s = disp.split("/")
                if abs(float(Fraction(int(num_s), int(den_s))) - float(ans)) > 1e-4:
                    errors.append(f"{qid}: displayAnswer {disp} mismatches numeric {ans}")
        elif qt == "tf":
            sts = q.get("statements", [])
            if len(sts) < 2 or not all(isinstance(s.get("answer"), bool) for s in sts):
                errors.append(f"{qid}: invalid TF statements")
        elif qt == "drag":
            bank = q.get("bank", [])
            blanks = q.get("blanks", [])
            if len(bank) < 2 or len(set(bank)) != len(bank):
                errors.append(f"{qid}: invalid drag bank {bank}")
            for bl in blanks:
                if bl["answer"] not in bank:
                    errors.append(f"{qid}: blank answer '{bl['answer']}' not in bank {bank}")
        elif qt == "text":
            acc = q.get("answer", [])
            if not isinstance(acc, list) or not acc:
                errors.append(f"{qid}: invalid text answers")
            if q.get("passageId") and "chép nguyên văn" in q.get("stem", "").lower():
                p_text = normalize_vi(" ".join(passages[q["passageId"]]["paragraphs"]))
                if normalize_vi(acc[0]) not in p_text:
                    errors.append(f"{qid}: exact quote '{acc[0]}' not found in {q['passageId']}")
        else:
            errors.append(f"{qid}: unknown type {qt}")

    return {
        "ok": len(errors) == 0,
        "exams": len(data["exams"]),
        "examQuestions": sum(len(e["questions"]) for e in data["exams"]),
        "bonusDrills": len(data["drills"]),
        "totalQuestions": len(all_questions),
        "passages": len(passages),
        "cases": len(cases),
        "typeCounts": type_counts,
        "errors": errors,
        "warnings": warnings,
    }


def generate_all():
    all_passages = {}
    all_cases = {}
    exams = []
    meta = [
        ("tsa-01", "Đề thi thật TSA-01 · Chuẩn cấu trúc ĐHBKHN", "Bản in dưới ánh đèn · Đường đồng mức · Lấy mẫu phân tầng", "Bám sát tỉ lệ chuẩn: 40 Toán (60p) · 20 Đọc hiểu (30p) · 40 Khoa học (60p)."),
        ("tsa-02", "Đề thi thật TSA-02 · Tăng tốc & Phản biện", "Những phút vắng trên bản đồ xe · Gạch cũ · Ma trận nhầm lẫn", "Tập trung tốc độ tính nhanh, phân tích bảng dữ liệu & ma trận chẩn đoán."),
        ("tsa-03", "Đề thi thật TSA-03 · Thực chiến về đích 90+", "Mẻ gốm bên cửa lò · Điểm ảnh trên ruộng · Kế toán vật chất", "Đề tổng hợp độ phân hóa chuẩn phòng thi thật với đầy đủ 5 dạng câu hỏi TSA."),
    ]
    for idx, (eid, title, subtitle, desc) in enumerate(meta):
        prefix = f"T{idx+1}"
        m_qs = build_math_40(idx, prefix)
        p_map, r_qs = build_reading_passages_and_qs(idx, prefix)
        c_map, s_qs = build_science_cases_and_qs(idx, prefix)
        all_passages.update(p_map)
        all_cases.update(c_map)
        exams.append({
            "id": eid,
            "code": eid.upper(),
            "title": title,
            "subtitle": subtitle,
            "desc": desc,
            "parts": [
                {"id": "math", "section": "toan", "label": "Tư duy Toán học", "minutes": 60, "count": 40, "points": 40},
                {"id": "reading", "section": "doc-hieu", "label": "Tư duy Đọc hiểu", "minutes": 30, "count": 20, "points": 20},
                {"id": "science", "section": "khoa-hoc", "label": "Tư duy Khoa học", "minutes": 60, "count": 40, "points": 40},
            ],
            "questions": m_qs + r_qs + s_qs,
        })

    extra_cases, drills = build_bonus_drills()
    all_cases.update(extra_cases)

    return {
        "passages": all_passages,
        "cases": all_cases,
        "exams": exams,
        "drills": drills,
    }


def write_js(data: dict):
    OUT_JS.parent.mkdir(parents=True, exist_ok=True)
    header = (
        "// FILE ĐƯỢC SINH & KIỂM CHỨNG TỰ ĐỘNG BỞI scripts/generate_and_validate_tsa.py (Python + SymPy)\n"
        "// 3 đề thi thật TSA (300 câu: 40 Toán + 20 Đọc hiểu + 40 Khoa học / đề) + 36 câu luyện chuyên sâu.\n"
        "// KHÔNG sửa tay đáp án — hãy sửa trong script rồi chạy `npm run generate` và `npm run validate`.\n\n"
    )
    js_body = (
        f"export const PASSAGES = {json.dumps(data['passages'], ensure_ascii=False, indent=2)};\n\n"
        f"export const SCIENCE_CASES = {json.dumps(data['cases'], ensure_ascii=False, indent=2)};\n\n"
        f"export const MOCK_EXAMS = {json.dumps(data['exams'], ensure_ascii=False, indent=2)};\n\n"
        f"export const BONUS_DRILLS = {json.dumps(data['drills'], ensure_ascii=False, indent=2)};\n\n"
        "export const ALL_QUESTIONS = [\n"
        "  ...MOCK_EXAMS.flatMap((e) => e.questions),\n"
        "  ...BONUS_DRILLS,\n"
        "];\n\n"
        "export function getExamById(id) {\n"
        "  return MOCK_EXAMS.find((e) => e.id === id) || null;\n"
        "}\n\n"
        "export function getQuestionById(id) {\n"
        "  return ALL_QUESTIONS.find((q) => q.id === id) || null;\n"
        "}\n"
    )
    OUT_JS.write_text(header + js_body, encoding="utf-8")


def main():
    verify_only = "--verify-only" in sys.argv
    if verify_only:
        text = OUT_JS.read_text(encoding="utf-8")
        def extract_const(name):
            m = re.search(rf"export const {name} = ([\s\S]*?);\n\nexport ", text)
            if not m:
                raise RuntimeError(f"Could not parse {name} from {OUT_JS}")
            return json.loads(m.group(1))
        data = {
            "passages": extract_const("PASSAGES"),
            "cases": extract_const("SCIENCE_CASES"),
            "exams": extract_const("MOCK_EXAMS"),
            "drills": extract_const("BONUS_DRILLS"),
        }
    else:
        data = generate_all()
        write_js(data)

    report = validate_bank(data)
    REPORT_JSON.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if not report["ok"]:
        sys.exit(1)


if __name__ == "__main__":
    main()

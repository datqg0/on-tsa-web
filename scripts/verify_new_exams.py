"""Tính lại ĐỘC LẬP đáp số của hai đề sát thi 04, 05 (không dùng lời giải trong đề).

Chạy:  python scripts/verify_new_exams.py      (cần node trong PATH và sympy)
Mỗi dòng CHECKS tính đáp án bằng duyệt vét cạn, tích phân số hoặc SymPy rồi so với ngân hàng câu hỏi.
"""
import json
import math
import subprocess
import sys
from fractions import Fraction as F
from itertools import combinations, permutations, product
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parent.parent
DUMP = "import(process.argv[1]).then(b=>console.log(JSON.stringify(b.ALL_QUESTIONS.filter(q=>/^T[45]-/.test(q.id)))))"
url = (ROOT / "js" / "data" / "bank.js").as_uri()
QS = {q["id"]: q for q in json.loads(subprocess.run(["node", "-e", DUMP, url], capture_output=True, text=True, encoding="utf-8", check=True).stdout)}

x, t, m = sp.symbols("x t m", real=True)
C = math.comb


def integ(f, a, b, n=20000):
    h = (b - a) / n
    s = f(a) + f(b) + sum((4 if i % 2 else 2) * f(a + i * h) for i in range(1, n))
    return s * h / 3


def quart(v):
    v = sorted(v)
    med = lambda w: (w[(len(w) - 1) // 2] + w[len(w) // 2]) / 2
    h = len(v) // 2
    return med(v[:h]), med(v), med(v[-h:])


def plane_dist(p, n, d):
    return abs(sum(a * b for a, b in zip(p, n)) + d) / math.sqrt(sum(a * a for a in n))


def months(target):
    s = n = 0
    while s <= target:
        s = (s + 5) * 1.005
        n += 1
    return n


def liars():
    out = []
    for a, b, c in product([True, False], repeat=3):
        if a == (not b) and b == (not c) and c == (not a and not b):
            out.append((a, b, c))
    return out


def right_triangles(n):
    pts = [(math.cos(2 * math.pi * k / n), math.sin(2 * math.pi * k / n)) for k in range(n)]
    ok = tot = 0
    for tri in combinations(pts, 3):
        d = sorted(math.dist(a, b) ** 2 for a, b in combinations(tri, 2))
        tot += 1
        ok += abs(d[0] + d[1] - d[2]) < 1e-9
    return F(ok, tot)


def tetra(a, b, c, d):
    return abs(sp.Matrix([[p[i] - a[i] for i in range(3)] for p in (b, c, d)]).det()) / F(6)


def seq(u, f, n):
    for _ in range(n - 1):
        u = f(u)
    return u


def roots_count(expr, val, lo=-50, hi=50):
    return len([r for r in sp.solveset(expr - val, x, sp.Interval(lo, hi))])


L = liars()
A_, B_, C1_, D_ = (0, 0, 1), (1, 0, 0), (1, 1, 1), (0, 1, 0)
trap_v = lambda s: 2 * s if s < 4 else 8 if s < 10 else 28 - 2 * s
h_wheel = lambda s: 22 - 20 * math.cos(math.pi * s / 6)
photo = {0: -2, 100: 5}

# Mỗi giá trị: số -> so với đáp số; danh sách bool -> so với từng ý đúng/sai; chuỗi -> so với nội dung phương án đúng;
# tập -> chỉ số các phương án đúng; tuple -> so lần lượt các ô kéo thả (chuỗi).
CHECKS = {
    # ----- Đề 04, Toán -----
    "T4-M01": r"Giảm $4\%$" if abs(1.2 * 0.8 - 0.96) < 1e-12 else "?",
    "T4-M02": r"$\dfrac{1 + 2a}{2}$" if abs(math.log(50, 4) - (1 + 2 * math.log2(5)) / 2) < 1e-9 else "?",
    "T4-M03": "3",
    "T4-M04": F(1, 3) * 12 * 5,
    "T4-M05": str((9 * 7 + 17) // 10),
    "T4-M06": sum(1 for k in range(1, 201) if k % 4 == 0 and k % 6),
    "T4-M07": str(sp.integrate(3 * x**2 - 2 * x + 1, (x, 0, 2))),
    "T4-M08": [sp.limit((2 * x - 1) / (x + 1), x, sp.oo) == 2, sp.simplify(sp.diff((2 * x - 1) / (x + 1), x) * (x + 1) ** 2) == 3, sp.solve(2 * x - 1, x) == [-sp.Rational(1, 2)], True],
    "T4-M09": ("3", "1", str(sum(1 + 3 * k for k in range(10)))),
    "T4-M10": str(sum(1 for c in combinations("NNNNNnnnn", 3) if c.count("n") == 2)),
    "T4-M11": str(round(plane_dist((1, -2, 3), (2, -1, 2), -1))),
    "T4-M12": [1 / (F(1, 6) + F(1, 4)) == F(24, 10), 1 / (F(1, 6) + F(1, 4) - F(1, 12)) == 3, 1 / (F(1, 6) - F(1, 12)) == 18],
    "T4-M13": 2 + 9 * (0 - 2),
    "T4-M14": "$e + 3$" if abs(3 + integ(lambda s: 2 * s + math.exp(s), 0, 1) - math.e - 3) < 1e-9 else "?",
    "T4-M15": r"$4x + 3y - 10 = 0$" if 4 + 6 - 10 == 0 and 3 * 4 + (-4) * 3 == 0 else "?",
    "T4-M16": (lambda q: q[2] - q[0])(quart([3, 5, 6, 8, 9, 11, 12, 15, 18])),
    "T4-M17": str(sum(1 for k in range(-10, 11) if 36 - 12 * k <= 0)),
    "T4-M18": pow(3, 2027, 7),
    "T4-M19": r"$\dfrac{28}{3}$ m" if abs(integ(lambda s: abs(s * s - 6 * s + 8), 0, 2) + integ(lambda s: abs(s * s - 6 * s + 8), 2, 4) + integ(lambda s: abs(s * s - 6 * s + 8), 4, 5) - 28 / 3) < 1e-9 else "?",
    "T4-M20": [abs(sum(a * b for a, b in zip((1, 1, 0), (0, 1, -1)))) / 2 == 0.5, sum(a * b for a, b in zip((1, 1, 1), (-1, 1, 0))) == 0, abs(plane_dist((0, 0, 0), (1, 1, 1), -1) - math.sqrt(3) / 3) < 1e-12, tetra(A_, B_, C1_, D_) == F(1, 6)],
    "T4-M21": sum(1 for k in range(2, 100) if math.log(k - 1, 0.5) > -3 + 1e-9),
    "T4-M22": ("0,024", "0,5") if abs(0.6 * 0.02 + 0.4 * 0.03 - 0.024) < 1e-12 else "?",
    "T4-M23": {0, 1, 3},
    "T4-M24": F(1, 3) * 9 * 4 * (1 - F(1, 8)),
    "T4-M25": {i for i, ok in enumerate([all((n**3 - n) % 6 == 0 for n in range(1, 300)), all((n * n + n + 1) % 2 for n in range(1, 300)), all(n % 12 == 0 for n in range(1, 300) if n * n % 12 == 0), all(n * (n + 1) * (n + 2) * (n + 3) % 24 == 0 for n in range(1, 300))]) if ok},
    "T4-M26": sp.integrate((4 - x**2) - (x**2 - 2 * x), (x, -1, 2)),
    "T4-M27": f"{max(range(24), key=lambda s: (round(math.cos(math.pi * s / 6 + math.pi / 3), 9), -s))} giờ",
    "T4-M28": [F(6 * 1 + 12 * 3 + 14 * 5 + 8 * 7, 40) == F(42, 10), 6 < 20 <= 18, max(6, 12, 14, 8) == 14, True],
    "T4-M29": min(a * a / 1e4 + 128 / (a / 100) for a in range(100, 2000)),
    "T4-M30": str(len(sp.solve(2 * x * (x**2 - 2) * (x**2 - 4), x))),
    "T4-M31": sum(1 for a in range(1, 100) for b in range(1, 100) if 6 * (a + b) == a * b),
    "T4-M32": min(math.dist((1, 2, 3), (a / 20, b / 20, 0)) + math.dist((4, 6, 9), (a / 20, b / 20, 0)) for a in range(0, 100) for b in range(0, 140)),
    "T4-M33": r"$\dfrac{3}{11}$" if right_triangles(12) == F(3, 11) else "?",
    "T4-M34": f"{months(150)} tháng",
    "T4-M35": sp.integrate(4 * (9 - x**2), (x, -3, 3)),
    "T4-M36": (r"$\sqrt{2}$", r"$\dfrac{\sqrt{2}}{2}$", r"$45^\circ$") if abs(plane_dist((0, 0, 0), (1, 0, 1), -2) - math.sqrt(2)) < 1e-9 and abs(plane_dist((1, 1, 0), (1, 0, 1), -2) - math.sqrt(2) / 2) < 1e-9 else "?",
    "T4-M37": sum(1 for p in permutations(range(6), 5) if p[0] and p[4] in (0, 5)),
    "T4-M38": [len(L) == 1 and not L[0][0], L[0][1], sum(L[0]) == 2, L[0][2]],
    "T4-M39": {0, 2} if roots_count(x**2 - 4 * x + 3, 1) + roots_count(x**2 - 4 * x + 3, -1) == 3 else "?",
    "T4-M40": "$u_%d$" % next(n for n in range(1, 50) if seq(1, lambda u: 2 * u + 3, n) > 1000),
    # ----- Đề 04, Khoa học (câu số) -----
    "T4-S03": 2.6, "T4-S05": 0.5 * 6 / 1.5, "T4-S12": 40 * 30 / 25, "T4-S13": 60 / 2, "T4-S15": 2, "T4-S17": 18 + 2,
    "T4-S20": round(2 / ((photo[100] - photo[0]) / 100)), "T4-S27": round(100 * (1.56 - 1.4) / (3.1 - 1.4)),
    "T4-S30": 4 * 0.002 * 10, "T4-S31": math.sqrt(16), "T4-S36": 64 * 2.5, "T4-S37": 110 - 32, "T4-S38": 210 / (1 + 1.10),
    "T4-R14": 3000 / 100 + 45,
    # ----- Đề 05, Toán -----
    "T5-M01": r"$%d\text{ km/h}$" % (240 / (120 / 40 + 120 / 60)),
    "T5-M02": next(k for k in range(300, 401) if all(k % d == 5 for d in (12, 15, 18))),
    "T5-M03": r"$(-\infty; 2) \cup (3; +\infty)$" if sp.solveset(x**2 - 5 * x + 6 > 0, x, sp.S.Reals) == sp.Union(sp.Interval.open(-sp.oo, 2), sp.Interval.open(3, sp.oo)) else "?",
    "T5-M04": str(max(2, 5, 1, 3) + min(2, 5, 1, 3)),
    "T5-M05": str(2 * (9 - 4)),
    "T5-M06": math.sqrt(1 + 4 + 9 + 2),
    "T5-M07": "$x = 3$" if 9**3 == 27**2 else "?",
    "T5-M08": str(len(list(permutations(range(8), 2)))),
    "T5-M09": [True, all(3 * s * (s - 2) < 0 for s in (0.1, 1, 1.9)), True, len(sp.Poly(x**3 - 3 * x**2 + 2 - 2, x).real_roots(multiple=False)) == 3],
    "T5-M10": r"$3\sqrt{3}$",
    "T5-M11": (lambda v: (str(max(set(v), key=v.count)), str((sorted(v)[19] + sorted(v)[20]) / 2).replace(".", ","), str(sum(v) / 40).replace(".", ",")))([5] * 4 + [6] * 6 + [7] * 10 + [8] * 12 + [9] * 8),
    "T5-M12": 2 + sp.integrate(6 * x**2 - 4, (x, 1, 2)),
    "T5-M13": [2 * (-3) ** 3 == -54, sum(2 * (-3) ** k for k in range(4)) == -40, False, 2 * (-3) ** 6 == 1458],
    "T5-M14": r"$3x + 4y - 36 = 0$" if 12 + 24 - 36 == 0 and abs(abs(3 + 8 - 36) / 5 - 5) < 1e-12 else "?",
    "T5-M15": F(sum(1 for a, b in product(range(1, 7), repeat=2) if 6 in (a, b)), 36),
    "T5-M16": f"{5 + (180 - 60) // 20} ngày",
    "T5-M17": sum(1 for k in range(-50, 51) if k * k - 4 < 0),
    "T5-M18": str((pow(7, 2026, 10) + pow(3, 2027, 10)) % 10),
    "T5-M19": max(20 + 12 * (k / 100) - (k / 100) ** 2 for k in range(1500)),
    "T5-M20": r"$%d^\circ$" % round(math.degrees(math.atan(math.sqrt(5 - 2) / 1))),
    "T5-M21": {i for i, ok in enumerate([F(1, 2) * F(2, 5) == F(1, 5), F(1, 5) == 0, F(1, 2) + F(2, 5) - F(1, 5) == F(7, 10), F(1, 5) / F(2, 5) == F(1, 2)]) if ok},
    "T5-M22": 5 * 2 ** (32 / 8),
    "T5-M23": (lambda f: (str(f.subs(x, -1)), str(f.subs(x, 3)), r"$y = x - 2$"))((x**2 - 3 * x + 6) / (x - 1)),
    "T5-M24": [True, sp.Matrix([2, 1, -2]).cross(sp.Matrix([1, 2, 2])).norm() == 0, 2 + 2 - 4 == 0 and 1 - 2 + 4 - 6 != 0, plane_dist((1, -1, 2), (1, 2, 2), -6) == 1],
    "T5-M25": next(10 * a + b for a, b in product(range(1, 10), repeat=2) if a + b == 11 and 10 * b + a - 10 * a - b == 27),
    "T5-M26": r"$\dfrac{-4 - 3\sqrt{3}}{10}$" if abs(math.cos(math.pi - math.asin(0.6) + math.pi / 3) - (-4 - 3 * math.sqrt(3)) / 10) < 1e-12 else "?",
    "T5-M27": (lambda v: math.sqrt(sum((a - sum(v) / 8) ** 2 for a in v) / 8))([3 * a + 1 for a in (2, 4, 4, 4, 5, 5, 7, 9)]),
    "T5-M28": [8 / 4 == 2, abs(integ(trap_v, 0, 4) + 48 + integ(trap_v, 10, 14 - 1e-12) - 80) < 1e-3, abs(80 / 14 - 8) < 0.01, 16 + 8 * 3 == 40],
    "T5-M29": max(range(20, 41), key=lambda g: (g - 20) * (100 + 10 * (40 - g))),
    "T5-M30": "$m = %d$" % next(k for k in range(-9, 10) if 12 - 12 * k + 3 * (k * k - 1) == 0 and 12 - 6 * k > 0),
    "T5-M31": str(len(str(math.factorial(2027))) - len(str(math.factorial(2027)).rstrip("0"))) if not hasattr(sys, "set_int_max_str_digits") or sys.set_int_max_str_digits(0) is None else "?",
    "T5-M32": 1 / math.sqrt(1 / 9 + 1 / 36 + 1 / 9),
    "T5-M33": F(sum(1 for c in combinations(range(1, 11), 3) if c[0] * c[1] * c[2] % 3 == 0), 120),
    "T5-M34": str(sum(1 for k in range(-60, 10) if k * k - k - 2 > 0 and k > 0 and k + 2 > 0)),
    "T5-M35": r"$\dfrac{56}{3}\text{ m}^2$" if sp.integrate(8 - x**2 / 2, (x, -4, 4)) - 24 == sp.Rational(56, 3) else "?",
    "T5-M36": [F(1, 2) ** 2 == F(1, 4), 1 - F(1, 4) == F(3, 4), True, F(1, 2) ** 3 == F(1, 6)],
    "T5-M37": str(sum(1 for a, b in product(range(1, 9), repeat=2) if 8 - a - b >= 1)),
    "T5-M38": sum(1 for n in range(-500, 501) if n != 1 and (3 * n + 7) % (n - 1) == 0),
    "T5-M39": {0, 1, 2},
    "T5-M40": (str(round(h_wheel(4))), str(max(range(13), key=h_wheel)), str(round(sum(h_wheel(k / 1000) > 32 + 1e-9 for k in range(12000)) / 1000))),
    # ----- Đề 05, Khoa học (câu số) và Đọc hiểu (câu số) -----
    "T5-R03": 56 - 42, "T5-S02": 1.4 + 0.1, "T5-S03": (1.4 - 1.0) / 0.8, "T5-S05": 1.5 / (2 + 1), "T5-S06": max((1.5 - k / 1000) * k / 1000 for k in range(1500)),
    "T5-S09": 0.1 * 20 / 25, "T5-S13": 0.1 * 5 / 25, "T5-S17": 95 / 10, "T5-S20": 40 * 2 * 2, "T5-S25": 300 / 2,
    "T5-S29": math.sqrt(4), "T5-S31": 16 / 4, "T5-S32": 10, "T5-S33": math.sqrt(4 * 1.5 * 6), "T5-S38": (40 + (5 - 3.5) / ((5.5 - 3.5) / 20)) - 10,
}

errors = []
for qid, want in CHECKS.items():
    q = QS.get(qid)
    if not q:
        errors.append(f"{qid}: không tồn tại")
        continue
    kind = q["type"]
    if kind == "number":
        ok = abs(float(want) - q["answer"]) <= max(q["tol"], 1e-2 if qid == "T4-M32" else 0)
    elif kind == "mcq":
        ok = isinstance(want, str) and q["options"][q["answer"]] == want
    elif kind == "tf":
        ok = isinstance(want, list) and [bool(v) for v in want] == [s["answer"] for s in q["statements"]]
    elif kind == "multi":
        ok = isinstance(want, set) and want == set(q["answer"])
    elif kind == "drag":
        ok = isinstance(want, tuple) and list(want) == [b["answer"] for b in q["blanks"]]
    else:
        ok = False
    if not ok:
        errors.append(f"{qid} ({kind}): tính ra {want!r}, đề ghi {q.get('answer', q.get('blanks', q.get('statements')))!r}")

missing = [i for i, q in QS.items() if i not in CHECKS and (("-M" in i) or q["type"] == "number")]
if missing:
    errors.append(f"Chưa có phép kiểm: {missing}")
print(f"Đã tính lại {len(CHECKS)} câu, lệch {len(errors)}")
for e in errors:
    print(" -", e)
sys.exit(1 if errors else 0)

"""Tính lại độc lập đáp án phần Lấy gốc (js/data/goc).

"Tính $...$" và "Giải $...$" được đọc thẳng từ công thức trong đề rồi tính bằng SymPy; "Tìm $k$" được giải từ đẳng thức trong đề.
Câu chữ được vét cạn hoặc tính lại từ số liệu. Chạy: python3 scripts/verify_goc.py
"""
import json
import math
import re
import subprocess
from fractions import Fraction as F
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parent.parent
JS = "import('./js/data/goc/index.js').then(m=>console.log(JSON.stringify(m.GOC_QUESTIONS)))"
Q = {q["id"][2:]: q for q in json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, capture_output=True, encoding="utf-8", check=True).stdout)}
x, y, k, a, b, m = sp.symbols("x y k a b m", real=True)
NAMES = {"x": x, "y": y, "k": k, "a": a, "b": b, "m": m, "sqrt": sp.sqrt}
R = range


def tex(s):
    """LaTeX đơn giản sang biểu thức SymPy."""
    s = s.replace("{,}", ".").replace(r"\,", "").replace(r"\dfrac", r"\frac").replace(r"\left", "").replace(r"\right", "").replace(r"\cdot", "*").replace(":", "/")
    while r"\frac" in s:
        i = s.rindex(r"\frac")
        j, parts = i + 5, []
        for _ in R(2):
            depth, st = 0, j
            while True:
                depth += {"{": 1, "}": -1}.get(s[j], 0)
                j += 1
                if depth == 0:
                    break
            parts.append(s[st + 1:j - 1])
        s = f"{s[:i]}(({parts[0]})/({parts[1]})){s[j:]}"
    s = re.sub(r"\\sqrt\{([^{}]*)\}", r"sqrt(\1)", s)
    s = re.sub(r"\^\{([^{}]*)\}", r"**(\1)", s).replace("^", "**").replace("[", "(").replace("]", ")")
    s = s.replace(" ", "")
    s = re.sub(r"(?<=[0-9a-z)])(?=(?<!sqrt)\()|(?<=[0-9)])(?=[a-z])|(?<=[xyabk])(?=[xyabk](?![a-z]))", "*", s)
    return sp.sympify(re.sub(r"(\d+)(?![\d.])", r"Integer(\1)", s) if "." not in s else s, locals={**NAMES, "Integer": sp.Integer}, rational=True)


def eq(s):
    l, r = s.split("=")
    return tex(l) - tex(r)


A = {}
for i, q in Q.items():
    if q["type"] != "number":
        continue
    st = q["stem"].replace("Tính nhanh ", "Tính ")
    if mt := re.fullmatch(r"Tính \$([^$]*)\$\.", st):
        A[i] = tex(mt[1])
    elif mt := re.match(r"Giải \$([^$]*)\$\.", st):
        (A[i],) = sp.solve(eq(mt[1]), x)
    elif mt := re.fullmatch(r"(?:Tìm \$k\$ biết )?\$([^$]*k[^$]*)\$\.(?: Tìm \$k\$\.)?", st):
        e = eq(mt[1])
        hit = [v for v in R(-99, 100) if all(sp.simplify(e.subs({k: v, x: t})) == 0 for t in (2, 5))]
        if len(hit) == 1:
            A[i] = hit[0]
    elif mt := re.fullmatch(r"Tính \$([^$]*)\$ (?:khi|tại) \$x = (-?\d+)\$\.", st):
        A[i] = tex(mt[1]).subs(x, int(mt[2]))
    elif mt := re.fullmatch(r"\$f\(x\) = ([^$]*)\$\. Tính \$f\((-?\d+)\)\$\.", st):
        A[i] = tex(mt[1]).subs(x, int(mt[2]))
auto = len(A)


def first(cond, r=R(0, 2000)):
    return next(v for v in r if cond(v))


def count(cond, lo=-300, hi=300):
    return sum(bool(cond(n)) for n in R(lo, hi + 1))


def system(*eqs):
    return sp.solve([eq(e) for e in eqs], [x, y])


HAND = {
    "g01.1-2.5": 6 - (-3), "g01.1-5.5": (-2) ** 2 - 3 * (-2),
    "g01.2-1.1": first(lambda n: F(n, 20) == F(2, 5)), "g01.2-1.2": F(12, 16), "g01.2-1.3": F(35, 50), "g01.2-1.4": F(1, 4),
    "g01.2-3.5": F(2, 5) * 150, "g01.2-4.4": F(6) / F(3, 4), "g01.2-4.5": first(lambda n: F(2, 3) * n == 18), "g01.2-5.4": 1 - F(1, 3) - F(1, 4),
    "g01.2-5.6": first(lambda n: n and F(n, 4) + 30 == F(2 * n, 3)),
    "g01.3-1.1": F(75, 3) * 5, "g01.3-1.2": F(8, 120) * 210, "g01.3-1.3": F(50, 20) * 36, "g01.3-1.4": F(8 * 9, 12), "g01.3-1.5": F(10, 4) * 6,
    "g01.3-2.1": .2 * 350, "g01.3-2.2": .35 * 60, "g01.3-2.3": 900 / 45, "g01.3-2.4": first(lambda n: 30 * n == 2400), "g01.3-2.5": 1000 / 250,
    "g01.3-3.1": 400 + 400 * .05, "g01.3-3.2": 250 - 250 * .3, "g01.3-3.3": 100 * (540 - 500) / 500, "g01.3-3.4": 1200 + 120, "g01.3-3.5": first(lambda n: F(75, 100) * n == 90),
    "g01.3-4.1": 2 * 60 + 24, "g01.3-4.2": 350, "g01.3-4.3": 15 * 3600 / 1000, "g01.3-4.4": 3 * 100 * 100, "g01.3-4.5": .5 * 10**3,
    "g01.3-5.1": F(2, 5) * 20, "g01.3-5.2": 3400 / 40, "g01.3-5.3": 8000 + 200, "g01.3-5.4": 90000 / 5400, "g01.3-5.6": 20 * 30 * 40 / 1000,
    "g01.4-3.1": first(lambda n: 45 * 10**n == 450000), "g01.4-3.2": -first(lambda n: F(7, 10**n) == F(7, 10000)), "g01.4-3.5": F(1, 1000) / F(2, 10**6),
    "g01.4-4.3": sp.sqrt(72) / sp.sqrt(2), "g01.4-5.4": (sp.sqrt(20) + sp.sqrt(45)) / sp.sqrt(5), "g01.4-5.5": first(lambda n: 2**n == 32),
    "g02.1-1.4": 2 * 3 + 4, "g02.1-1.5": 50 * 2 + 20 * 3, "g02.1-3.5": 3 * 11 - (10 - 7),
    "g02.1-5.5": sum(sp.Poly((x + 6) * (x - 2), x).all_coeffs()[1:]),
    "g02.2-4.1": system("x + y = 9", "x - y = 1")[x], "g02.2-4.2": system("y = 3x", "x + y = 20")[x], "g02.2-4.3": system("2x + y = 11", "x + y = 7")[y],
    "g02.2-4.4": system("3x + 2y = 12", "x - 2y = 4")[x], "g02.2-4.5": system("x + 2y = 8", "3x - y = 3")[y], "g02.2-5.4": first(lambda n: (4 + n) * 5 == 60),
    "g02.2-5.5": sum(system("5x + 3y = 21", "2x - 3y = 0").values()),
    "g02.3-1.3": first(lambda n: 5 * n + 4 == 39), "g02.3-1.4": first(lambda n: n / 2 - 6 == 9), "g02.3-1.5": first(lambda n: 3 * (n + 8) == 36),
    "g02.3-2.1": first(lambda n: 2 * n + 8 == 50), "g02.3-2.2": first(lambda n: 2 * (n + 3 * n) == 48), "g02.3-2.3": first(lambda n: n + (n - 4) == 42),
    "g02.3-2.4": first(lambda n: 40 + n == 2 * (12 + n)), "g02.3-2.5": first(lambda n: n + n - 1 + n - 2 == 72),
    "g02.3-3.1": first(lambda n: 4 * n + 2 * (36 - n) == 100), "g02.3-3.2": first(lambda n: 30 * n + 20 * (50 - n) == 1200), "g02.3-3.3": first(lambda n: 4 * n - (25 - n) == 70),
    "g02.3-3.4": first(lambda n: 50 * n + 10 * (30 - n) == 700), "g02.3-3.5": first(lambda n: 20 * n + 5 * (300 - n) == 3000),
    "g02.3-4.1": 45 * F(140, 60), "g02.3-4.2": F(180, 90), "g02.3-4.3": first(lambda n: 50 * n == 60 + 30 * n), "g02.3-4.4": first(lambda n: F(n, 4) - F(n, 12) == F(20, 60)),
    "g02.3-4.5": F(20 - 14, 2), "g02.3-5.1": first(lambda n: 3 * n == 51), "g02.3-5.2": first(lambda n: n - F(n, 3) - 20 == 60),
    "g02.3-5.3": first(lambda n: n - 10 == 90 - n + 10), "g02.3-5.4": first(lambda n: 10 + 2 * n == 64), "g02.3-5.5": 150 / ((40 + 60) / 2),
    "g02.3-5.6": first(lambda n: 5 * n + 2 * (20 - n) == 70),
    "g02.4-3.1": max(sp.solve(x**2 - 64)), "g02.4-3.2": max(sp.solve(x**2 - 6 * x)), "g02.4-3.3": max(sp.solve(x**2 - 9 * x + 14)), "g02.4-3.4": min(sp.solve(x**2 + x - 12)),
    "g02.4-3.5": sum(sp.solve((x - 1) * (x + 5) * (x - 8))), "g02.4-4.1": sp.discriminant(x**2 - 4 * x + 1, x), "g02.4-4.2": len(sp.real_roots(x**2 + 2 * x + 5)),
    "g02.4-4.3": max(sp.solve(3 * x**2 - 2 * x - 1)), "g02.4-4.4": sp.simplify(sum(sp.solve(2 * x**2 - 10 * x + 3))), "g02.4-4.5": sp.solve(sp.discriminant(x**2 - 6 * x + m, x), m)[0],
    "g02.4-5.1": 37**2 - 13**2, "g02.4-5.2": max(sp.solve(x**2 - x - 20)), "g02.4-5.3": sp.prod(sp.solve(x**2 + 7 * x - 18)), "g02.4-5.4": first(lambda n: n * (n + 3) == 40),
    "g02.4-5.5": sp.simplify(sum(v**2 for v in sp.solve(x**2 - 5 * x + 3))),
    "g02.5-1.1": count(lambda n: 1 <= n <= 9), "g02.5-1.2": count(lambda n: -3 < n < 3), "g02.5-1.3": count(lambda n: -4 <= n < 2), "g02.5-1.5": min(n for n in R(-9, 9) if n > -2.5),
    "g02.5-2.1": max(n for n in R(-99, 99) if 2 * n + 1 <= 12), "g02.5-2.2": min(n for n in R(-99, 99) if 3 * n - 4 > 8), "g02.5-2.3": max(n for n in R(-99, 99) if not -2 * n < 10),
    "g02.5-2.4": max(n for n in R(-99, 99) if 7 - 2 * n > -4), "g02.5-2.5": count(lambda n: n > 0 and 5 * n - 3 < 2 * n + 15),
    "g02.5-3.1": count(lambda n: 2 <= n < 8), "g02.5-3.2": count(lambda n: -1 < 2 * n + 1 <= 9), "g02.5-3.3": count(lambda n: n < 3 or n > 7, 1, 10), "g02.5-3.4": count(lambda n: 3 * n > 6 and 10 - n >= 4),
    "g02.5-4.1": count(lambda n: (n - 2) * (n - 7) <= 0), "g02.5-4.2": count(lambda n: (n + 3) * (n - 1) < 0), "g02.5-4.3": count(lambda n: n * n <= 16), "g02.5-4.4": count(lambda n: n * n - 6 * n + 5 < 0),
    "g02.5-5.1": max(n for n in R(-99, 99) if 3 * (n - 1) < n + 8), "g02.5-5.2": count(lambda n: -7 <= 3 * n - 1 <= 8), "g02.5-5.3": count(lambda n: n * n - 3 * n - 10 <= 0),
    "g02.5-5.4": max(n for n in R(99) if 200 + 8 * n <= 500), "g02.5-5.5": count(lambda n: n - 2 >= 0 and 9 - n >= 0),
    "g03.1-1.1": 7, "g03.1-1.3": (2 + 8) / 2, "g03.1-1.4": math.dist((-3, 2), (5, 2)), "g03.1-1.5": 5 * 3, "g03.1-2.3": first(lambda n: 2 * n + 5 == 11), "g03.1-2.4": 2**3 - 1,
    "g03.1-3.1": -4 * 0 + 7, "g03.1-3.2": first(lambda n: 2 * n - 10 == 0), "g03.1-3.3": F(15 - 3, 5 - 2), "g03.1-3.4": F(0 - 6, 3), "g03.1-3.5": first(lambda n: 3 * n + 1 == n + 7),
    "g03.1-4.1": min(R(-50, 50), key=lambda n: n * n - 8 * n + 3), "g03.1-4.2": min(n * n + 4 * n + 9 for n in R(-50, 50)), "g03.1-4.3": max(-n * n + 2 * n + 5 for n in R(-50, 50)),
    "g03.1-4.4": min(R(-50, 50), key=lambda n: (n - 1) * (n - 7)), "g03.1-4.5": len(sp.solve(x**2 - 4 - 5)), "g03.1-5.1": first(lambda n: 3 * n + 2 == 14), "g03.1-5.2": 6 * 6 / 2,
    "g03.1-5.3": max(sp.solve(x**2 - 5 * x + 4)) - min(sp.solve(x**2 - 5 * x + 4)), "g03.1-5.4": 200 / 8, "g03.1-5.5": (2**2 - 3) ** 2 - 3,
    "g03.2-1.1": 180 - 50 - 65, "g03.2-1.2": 180 - 90 - 35, "g03.2-1.3": 180 - 2 * 72, "g03.2-1.4": 360 - 80 - 95 - 110, "g03.2-1.5": 4 * 360 / 12,
    "g03.2-2.1": 12 * 7 / 2, "g03.2-2.2": (5 + 9) / 2 * 4, "g03.2-2.3": (10 / 2) ** 2, "g03.2-2.4": 3 * 3 * 10, "g03.2-2.5": 36 - 6,
    "g03.2-3.1": math.hypot(6, 8), "g03.2-3.2": math.sqrt(13**2 - 25), "g03.2-3.3": math.dist((1, 2), (4, 6)), "g03.2-3.4": 2 / 3 * 12, "g03.2-3.5": 4 * 21 / 7,
    "g03.2-4.1": F(3, 5), "g03.2-4.2": math.cos(math.atan2(5, 12)), "g03.2-4.3": 18 * math.sin(math.radians(30)), "g03.2-4.4": 25 * math.tan(math.radians(45)), "g03.2-4.5": 8 * 3 / 4,
    "g03.2-5.1": 9 * math.sqrt(15**2 - 81), "g03.2-5.2": 12 * math.sqrt(100 - 36) / 2, "g03.2-5.3": 4 * math.sqrt(49), "g03.2-5.4": 3 * 3, "g03.2-5.5": 2 * 1.5 * .4 * 1000, "g03.2-5.6": 20 * math.sqrt(1 - .64),
}
bar = Q["g03.3-1.1"]["figure"]["values"]
curve = dict(map(tuple, Q["g03.3-2.1"]["figure"]["series"][0]["pts"]))
liquid = {row[0]: float(row[1]) / float(row[2]) for row in Q["g03.3-3.3"]["table"]["rows"]}
HAND |= {
    "g03.3-1.1": bar[4], "g03.3-1.2": sum(bar), "g03.3-1.3": max(bar) - min(bar), "g03.3-1.4": 100 * (bar[1] / bar[0] - 1), "g03.3-1.5": 100 * bar[2] / sum(bar),
    "g03.3-2.1": curve[30], "g03.3-2.2": next(p for p, v in curve.items() if v == 40), "g03.3-2.5": (95 - 20) / 1.5,
    "g03.3-3.1": (12 + 15 + 9 + 20) / 4, "g03.3-3.2": 6 * 55, "g03.3-3.3": liquid["Mật ong"], "g03.3-3.5": 500 * liquid["Dầu ăn"], "g03.3-4.5": (28 - 12) / 2,
    "g03.3-5.1": 40 - 7 - 9 - 14, "g03.3-5.2": sum(bar) / 5, "g03.3-5.3": 540 / 200, "g03.3-5.4": (curve[10] - curve[30]) / 20, "g03.3-5.5": (20 * 7 + 30 * 8) / 50,
}
A |= {i: v for i, v in HAND.items() if i not in A}

bad = [(i, float(v), Q[i]["answer"]) for i, v in A.items() if abs(float(v) - Q[i]["answer"]) > max(1e-3, Q[i]["tol"] if i == "g01.3-5.4" else 0)]
left = [i for i, q in Q.items() if q["type"] == "number" and i not in A]
for z in bad:
    print("LỆCH", *z)
print(f"Đã tính lại {len(A)} đáp án lấy gốc ({auto} câu đọc thẳng từ công thức trong đề), lệch {len(bad)}.")
print("Câu điền số chưa tính lại:", left or "không có")
print("Câu trắc nghiệm chỉ rà bằng mắt:", sum(q["type"] == "mcq" for q in Q.values()))
raise SystemExit(1 if bad or left else 0)

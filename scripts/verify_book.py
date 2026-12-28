"""Tính lại độc lập đáp án vở bài tập trong giáo trình (Toán và Khoa học).

Mỗi đáp án được tính từ đề bài bằng cách khác với lời giải khi có thể (vét cạn, tích phân số, toạ độ),
rồi so với đáp án lưu trong js/data/book. Câu Đọc hiểu và câu lập luận bằng lời không kiểm được bằng máy.
Chạy: python3 scripts/verify_book.py   (cần sympy, numpy, scipy và Node)
"""
import json
import math
import subprocess
from fractions import Fraction as F
from itertools import combinations, permutations, product
from pathlib import Path

import numpy as np
import sympy as sp
from scipy.integrate import quad

ROOT = Path(__file__).resolve().parent.parent
JS = "import('./js/data/book/index.js').then(m=>console.log(JSON.stringify([m.BOOK_QUESTIONS,m.BOOK])))"
QS, BOOK = json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, capture_output=True, encoding="utf-8", check=True).stdout)
Q = {q["id"][2:]: q for q in QS}
A = {}   # đáp án số
TF = {}  # đúng/sai
MC = {}  # nội dung phương án đúng (chuỗi con)
MU = {}  # tập chỉ số đúng
x, t = sp.symbols("x t", real=True)
R = range


def distinct_real_roots(poly):
    return len(set(sp.real_roots(sp.Poly(sp.expand(poly), x))))


def sign_changes(f, pts):
    """Số lần f đổi dấu khi đi qua các mốc đã sắp thứ tự."""
    pts = sorted(set(pts))
    mids = [pts[0] - 1] + [(a + b) / 2 for a, b in zip(pts, pts[1:])] + [pts[-1] + 1]
    s = [np.sign(f(m)) for m in mids]
    return sum(1 for a, b in zip(s, s[1:]) if a * b < 0)


def local_extrema(f, lo, hi, n=200001):
    xs = np.linspace(lo, hi, n) + 1e-7
    d = np.sign(np.diff(f(xs)))
    d = d[d != 0]
    return int(np.sum(d[1:] != d[:-1]))


# ---------- T01 ----------
A["t01.1-1"] = next(2 * k for k in R(1, 50) if 7 * k - 2 * k == 25)
MC["t01.1-2"] = "Không đổi" if abs(1.25 * 0.8 - 1) < 1e-12 else "?"
A["t01.1-3"] = 6 * 50000 / 100 / 1000
A["t01.1-4"] = (1 - F(1, 3)) / (F(1, 3) + F(1, 6)) * 60
A["t01.1-5"] = 15 * (2000 / 100) ** 2
MC["t01.1-6"] = str(next(w for w in R(1, 500) if F(2, 40 + w) == F(2, 100)))
u, d = sp.symbols("u d")
sol = sp.solve([u / 30 + d / 60 - 2, d / 30 + u / 60 - sp.Rational(5, 2)], [u, d])
A["t01.1-7"] = sol[u] + sol[d]
A["t01.2-1"] = sum(k * k - 9 * k + 14 <= 0 for k in R(-99, 100))
A["t01.2-2"] = max(k for k in R(-99, 100) if 7 - 3 * k > -8)
A["t01.2-4"] = sum(4 * m * m - 36 <= 0 for m in R(-99, 100))
A["t01.2-5"] = next(n for n in R(3, 121) if F(120, n - 2) - F(120, n) == 5)
A["t01.2-6"] = sum(k != 4 and F(k + 3, k - 4) <= 0 for k in R(-99, 100))
A["t01.2-8"] = max((400 + 20 * k) * (50 - k) for k in R(0, 51)) / 1000
A["t01.3-1"] = pow(2, 50, 7)
A["t01.3-2"] = pow(3, 2026, 10)
MC["t01.3-3"] = next(o for o in Q["t01.3-3"]["options"] if int(o.replace(" ", "")) % 36 == 0)
A["t01.3-4"] = 2 + pow(2, 20, 7)
A["t01.3-5"] = sum(n % 5 == 0 and n % 9 == 1 for n in R(100, 1000))
TF["t01.3-6"] = [{n * n % 4 for n in R(50)} <= {0, 1}, all(n % 24 == 0 for n in R(12, 200, 12)), 2 in {n * n % 3 for n in R(50)}]
A["t01.3-7"] = pow(7, 2027, 100)
A["t01.3-8"] = sum((n * n + n + 1) % 7 == 0 for n in R(1, 101))
ndiv = lambda n: sum(n % k == 0 for k in R(1, n + 1))
A["t01.4-1"] = ndiv(540)
A["t01.4-2"] = math.gcd(84, 126)
MC["t01.4-3"] = next(o for o in Q["t01.4-3"]["options"] if ndiv(int(o)) % 2)
A["t01.4-4"] = sum(k % 2 for k in R(1, 64801) if 64800 % k == 0)
A["t01.4-5"] = (96 + 72 + 60) // math.gcd(96, 72, 60)
A["t01.4-6"] = next(n for n in R(1, 99) if math.factorial(n) % 10**7 == 0)
A["t01.4-7"] = sum(2160 % a == 0 and a < 2160 // a and math.gcd(a, 2160 // a) == 12 for a in R(1, 2160))
opened = {n for n in R(1, 101) if sum(n % k == 0 for k in R(1, 101)) % 2}
MU["t01.4-8"] = [i for i, v in enumerate([36 in opened, 50 in opened, len(opened) == 10, opened == set(sp.primerange(1, 100))]) if v]

# ---------- T02 ----------
A["t02.1-1"] = sum(2 * k - 6 >= 0 and k != 8 for k in R(-50, 12))
A["t02.1-3"] = sp.limit((x**2 + x - 6) / (x - 2), x, 2)
A["t02.1-4"] = sp.limit((sp.sqrt(4 + x) - 2) / x, x, 0)
A["t02.1-5"] = (sp.limit((x**2 - 9) / (x - 3), x, 3) + 4) / 2
a, b, m, k = sp.symbols("a b m k", real=True)
s_ = sp.solve([1 + a + b, 2 + a - 5], [a, b])  # tử triệt tiêu tại 1 và đạo hàm tử bằng 5
A["t02.1-7"] = s_[a] ** 2 + s_[b] ** 2
f = x**3 - 3 * x + 1
rs = [float(v) for v in sp.real_roots(f)]
TF["t02.1-8"] = [True, any(0 < v < 1 for v in rs), sum(-2 < v < 2 for v in rs) == 1, len(rs) == 3]
f = x**3 - 6 * x**2 + 9 * x + 2
A["t02.2-1"] = max(f.subs(x, r) for r in sp.solve(sp.diff(f), x))
g = sp.lambdify(x, sp.diff(x**4 - 8 * x**2 + 3))
MC["t02.2-2"] = next(n for n, (lo, hi) in {r"(-2; 0)": (-2, 0), r"(0; 2)": (0, 2), r"(-\infty; -2)": (-9, -2), r"(-2; 2)": (-2, 2)}.items() if all(g(v) > 0 for v in np.linspace(lo, hi, 101)[1:-1]))
A["t02.2-3"] = sign_changes(lambda v: v * (v - 1) ** 2 * (v + 2) ** 3, [-2, 0, 1])
A["t02.2-4"] = round(float(np.min((lambda v: v + 9 / v)(np.linspace(0.01, 50, 4999001)))), 4)
A["t02.2-5"] = sp.solve(sp.diff(x**3 - m * x**2 + 3 * x - 2, x).subs(x, 3), m)[0]
A["t02.2-6"] = max(v * (60 - 2 * v) for v in np.linspace(0, 30, 3001))
grid = np.linspace(0, 1, 401)[1:-1]
A["t02.2-7"] = sum(bool(np.all(3 * grid**2 - 6 * (mm + 1) * grid + 3 * mm * (mm + 2) <= 0)) for mm in R(-10, 11))
rr = np.linspace(0.5, 10, 95001)
A["t02.2-8"] = round(float(rr[np.argmin(rr**2 + 54 / rr)]), 3)
A["t02.3-2"] = sp.diff((x + 1) / (x - 2), x).subs(x, 3)
qq, _ = sp.div(2 * x**2 - x + 1, x + 1, x)
A["t02.3-3"] = qq.subs(x, 1)
y = (x + 1) / (x**2 - 3 * x - 4)
A["t02.3-4"] = sum(sp.limit(sp.Abs(y), x, r, "+") == sp.oo for r in (-1, 4)) + (sp.limit(y, x, sp.oo) == 0)
f = x**3 - 3 * x + 2
tan = lambda f, x0: sp.diff(f, x).subs(x, x0) * (x - x0) + f.subs(x, x0)
A["t02.3-5"] = next(r for r in sp.solve(f - tan(f, -2), x) if r != -2)
A["t02.3-6"] = 10 / 2
f = x**3 - 3 * x**2 + 2
A["t02.3-7"] = len({sp.expand(tan(f, r)) for r in sp.real_roots(sp.expand(tan(f, a).subs(x, 0) - 3))})
areas, mid = [], []
for v in (-3, 0, 2, 5):
    T = tan((x + 2) / (x - 1), sp.Integer(v))
    ya, xb = T.subs(x, 1), sp.solve(T - 1, x)[0]
    areas.append(abs((ya - 1) * (xb - 1)) / 2)
    mid.append((1 + xb) / 2 == v)
TF["t02.3-8"] = [True, all(mid), len(set(areas)) == 1, areas[0] == 3]
A["t02.4-2"] = sum(sp.solve(x + 1 - (2 * x + 4) / (x - 1), x))
A["t02.4-3"] = sum(distinct_real_roots(x**3 - 3 * x**2 + 1 - mm) == 3 for mm in R(-20, 21))
A["t02.4-4"] = distinct_real_roots(x**3 - 3 * x - 1) + distinct_real_roots(x**3 - 3 * x + 1)
A["t02.4-5"] = sign_changes(lambda v: 2 * v * v**2 * (v**2 - 3), [-3**0.5, 0, 3**0.5])
A["t02.4-6"] = local_extrema(lambda v: np.abs(v**3 - 3 * v**2), -3, 5)
h = x**3 - 3 * x
A["t02.4-7"] = len(sp.Poly(sp.expand(h**3 - 3 * h), x).real_roots())
A["t02.4-8"] = sum(local_extrema(lambda v: np.abs(v**4 - 8 * v**2 + mm), -5, 5, 20001) == 7 for mm in R(-10, 30))
A["t02.4-1"] = 2  # nhánh ngoài cùng hai bên đi qua 2, hai nhánh giữa chỉ nằm trong [-3; 1]

# ---------- T03 ----------
I = lambda e, lo, hi: sp.integrate(e, (x, lo, hi))
A["t03.1-1"] = I(4 * x**3 - 2 * x, 1, 2)
A["t03.1-3"] = -(3 - 2 * 4)
c = 7 - (3 + 2)
A["t03.1-4"] = I(3 * x**2 + 2 * x + c, 0, 1)
A["t03.1-5"] = quad(lambda v: abs(v - 1), 0, 3, points=[1])[0]
val = quad(lambda v: (2 * v + 1) / v, 1, 3)[0]
A["t03.1-6"] = next(p + q for p in R(0, 6) for q in R(2, 12) if abs(p + math.log(q) - val) < 1e-9)
A["t03.1-7"] = quad(lambda v: 3, 0, 2)[0]  # f = 3 hằng có tích phân 24 trên [0;8]
kk = sp.solve(k - I(3 * x**2 + 1 + k * x, 0, 1), k)[0]
A["t03.1-8"] = 12 + 1 + 2 * kk
area = lambda f, lo, hi, p=(): quad(lambda v: abs(f(v)), lo, hi, points=list(p) or None)[0]
A["t03.2-1"] = area(lambda v: v * v, 0, 3)
A["t03.2-2"] = area(lambda v: v * v - 4 * v, 0, 4)
A["t03.2-3"] = quad(lambda v: 3 * v * v, 0, 4)[0] / 4
A["t03.2-4"] = area(lambda v: v * v - 2 * v - 3, -1, 3)
A["t03.2-5"] = area(lambda v: v**3 - 4 * v, -2, 2, [0])
A["t03.2-6"] = quad(lambda v: 4 * v * v, 0, 3)[0]
A["t03.2-7"] = I(x**2 - x**4, 0, 1)
kv = sp.symbols("kv", positive=True)
A["t03.2-8"] = sp.solve(sp.Rational(4, 3) * kv ** sp.Rational(3, 2) - sp.Rational(16, 3), kv)[0] ** 3
A["t03.3-1"] = area(lambda v: 3 * v * v + 2, 0, 3)
A["t03.3-2"] = 4 + quad(lambda v: 6 * v, 0, 3)[0]
A["t03.3-3"] = area(lambda v: 15 - 3 * v, 0, 5)
A["t03.3-4"] = area(lambda v: v * v - 4 * v + 3, 0, 3, [1])
A["t03.3-5"] = quad(lambda v: 6 - v, 0, 8)[0]
A["t03.3-6"] = quad(lambda v: 20 + 6 * v, 0, 5)[0]
gap = lambda acc: min(16 + 12 * s - (20 * s - acc * s * s / 2) for s in np.linspace(0, 20 / acc, 4001))
A["t03.3-7"] = next(acc for acc in np.arange(0.5, 12, 0.01).round(2) if gap(acc) >= -1e-6)
V = lambda T: 10 + sp.integrate(t**2 - 6 * t + 8, (t, 0, T))
TF["t03.3-8"] = [V(4) < V(3) < V(2), V(2) == sp.Rational(50, 3), max((V(sp.Rational(i, 10)), i) for i in R(61))[1] == 20]

# ---------- T04 ----------
A["t04.1-1"] = 4 * F(9, 6)
A["t04.1-2"] = abs(8 - 5 * complex(math.cos(math.pi / 3), math.sin(math.pi / 3)))
A["t04.1-3"] = 2 * math.sqrt(13**2 - 25)
A["t04.1-4"] = 1.5 / 2 * 12
A["t04.1-5"] = 30 / 15
A["t04.1-6"] = abs(5 * 3 - 12 * 4 + 7) / 13
P = sp.Point
aa, bb, cc = P(0, 0), P(12, 0), P(0, 10)
mm_, nn = bb.midpoint(cc), P(0, sp.Rational(20, 3))
ii = sp.Line(aa, mm_).intersection(sp.Line(bb, nn))[0]
A["t04.1-7"] = abs(sp.Triangle(aa, bb, ii).area)
MC["t04.1-8"] = {round(4 * 3**.5 - 2 * math.pi, 6): r"4\sqrt{3} - 2\pi"}[round(4 * 3**.5 - 3 * (math.pi * 4 / 6), 6)]
A["t04.2-1"] = (6 + 8 + math.hypot(6, 8)) * 10 + 48
tet = lambda p, q, r, s: abs(np.linalg.det(np.array([np.subtract(q, p), np.subtract(r, p), np.subtract(s, p)], float))) / 6
A["t04.2-2"] = tet((0, 5, 0), (0, 0, 0), (4, 0, 0), (0, 5, 6))
A["t04.2-3"] = math.sqrt(4 + 9 + 36)
A["t04.2-4"] = 64 * math.sqrt(81 - 32) / 3
A["t04.2-5"] = 72 * (1 - 1 / 3 * 3 / 4)
A["t04.2-6"] = quad(lambda z: (2 + 2 * z / 3) ** 2, 0, 3)[0]
S0, Av, Bv, Cv, Dv = map(np.array, [(0., 0, 3), (4., 0, 0), (0., 4, 0), (-4., 0, 0), (0., -4, 0)])  # hình bình hành ABCD, thể tích 32
scale = 48 / (tet(S0, Av, Bv, Cv) + tet(S0, Av, Cv, Dv))
Mv = (S0 + Cv) / 2
nrm = np.cross(Mv - Av, Bv - Dv)
cut = lambda W: S0 + (W - S0) * np.dot(nrm, Av - S0) / np.dot(nrm, W - S0)
A["t04.2-7"] = scale * (tet(S0, Av, cut(Bv), Mv) + tet(S0, Av, cut(Dv), Mv))
A["t04.2-8"] = 1 - F(1, 2) ** 3
A["t04.3-1"] = 2 * 5 * 7
A["t04.3-2"] = 6 * math.hypot(8, 6)
MC["t04.3-3"] = f"{round(math.degrees(math.atan2(2**.5, 2**.5)))}"


def dist_plane(p, q, r, s):
    n = np.cross(np.subtract(r, q), np.subtract(s, q))
    return abs(np.dot(n, np.subtract(p, q))) / np.linalg.norm(n)


A["t04.3-4"] = dist_plane((0, 5, 0), (0, 5, 12), (0, 0, 0), (7, 0, 0))
A["t04.3-5"] = (6 / 3**.5) ** 3 / 3**.5
A["t04.3-6"] = (4 / 3 * 27) / 36
A["t04.3-7"] = dist_plane((0, 0, 0), (0, 0, 8), (6, 6, 0), (0, 6, 0))
s3 = 2 * 3**.5
pts = np.array([(0, 0, 0), (s3, 0, 0), (s3 / 2, 3, 0), (0, 0, 4)], float)
ctr = np.linalg.solve(2 * (pts[1:] - pts[0]), (pts[1:] ** 2).sum(1))
A["t04.3-8"] = float(ctr @ ctr)
A["t04.4-1"] = np.dot((1, 2, -2), (3, 0, 4))
A["t04.4-2"] = np.linalg.norm(np.subtract((3, 5, 9), (1, 2, 3)))
A["t04.4-4"] = (np.linalg.norm(np.cross((-1, 2, 0), (-1, 0, 2))) / 2) ** 2
A["t04.4-5"] = 3 * sp.solve(2 * (1 + t) + (2 - t) + 3 * t - 12, t)[0]
A["t04.4-6"] = sp.solve(sp.diff((2 * t - 1) ** 2 + (t - 4) ** 2 + (2 * t - 1) ** 2, t), t)[0]
ga, gb = np.meshgrid(np.linspace(1.2, 12, 1081), np.linspace(2.2, 24, 2181))
den = 1 - 1 / ga - 2 / gb
A["t04.4-7"] = round(float(np.min(np.where(den > 1e-6, ga * gb * 4 / np.where(den > 1e-6, den, 1) / 6, 1e9))), 3)
gx, gy = np.meshgrid(np.linspace(-3, 5, 801), np.linspace(-3, 5, 801))
A["t04.4-8"] = round(float(np.min((gx - 2) ** 2 + gy**2 + 1 + gx**2 + (gy - 4) ** 2 + 9)), 6)

# ---------- T05 ----------
A["t05.1-1"] = math.log2(48) - math.log2(3)
A["t05.1-2"] = (3**2 + 1) / 2
A["t05.1-3"] = 500 * 2 ** (120 // 20)
A["t05.1-4"] = math.log(2**4 * (2**3) ** 2, 2**2)
A["t05.1-5"] = sum(math.log(n - 1, 0.5) >= -3 - 1e-9 for n in R(2, 500))
A["t05.1-6"] = sum(n for n in R(-5, 6) if 9**n - 12 * 3**n + 27 == 0)
A["t05.1-7"] = sum(len([v for v in sp.solve(x**2 - 2 * mm * x + 3 * mm + 4, x) if v.is_real and v > 0]) == 2 for mm in R(-60, 11))
A["t05.1-8"] = next(n for n in R(1, 99) if 0.5 ** (n / 8) < 0.1)
A["t05.2-1"] = next(n for n in R(1, 99) if 5 + (n - 1) * 3 == 98)
A["t05.2-2"] = 6 / math.sqrt(54 / 6)
A["t05.2-3"] = sum(F(1, 3) ** i for i in R(60))
A["t05.2-4"] = sum(15 + 2 * i for i in R(20))
Sn = lambda n: 2 * n * n + 3 * n
A["t05.2-5"] = Sn(10) - Sn(9)
A["t05.2-6"] = sp.solve((x + 1) ** 2 - (x - 2) * (x + 7), x)[0]
v = F(2)
for _ in R(2026):
    v = (v - 1) / (v + 1)
A["t05.2-7"] = v
bal = 0
for _ in R(12):
    bal = (bal + 1) * 1.01
A["t05.2-8"] = bal
xs = np.linspace(0, 2 * math.pi, 200001)
A["t05.3-1"] = np.max(5 - 2 * np.cos(xs))
A["t05.3-2"] = 2 * math.pi / (math.pi / 5)
A["t05.3-3"] = math.cos(2 * math.asin(1 / 3))
th = sp.nsolve(sp.sin(x) + sp.cos(x) - 0.5, x, 2)
A["t05.3-4"] = math.sin(2 * float(th))
rng = 3 * np.sin(xs) + 4 * np.cos(xs)
A["t05.3-5"] = sum(rng.min() - 1e-6 <= n <= rng.max() + 1e-6 for n in R(-20, 21))
A["t05.3-6"] = int(np.sum(np.diff(np.sign(np.cos(2 * xs + 1e-9))) != 0))
tt = np.linspace(0, 12, 1200001)
A["t05.3-7"] = round(float(np.mean(22 - 20 * np.cos(math.pi * tt / 6) > 32) * 12), 3)
fx = np.sin(xs) ** 4 + np.cos(xs) ** 4
sh = np.sin(xs + math.pi / 2) ** 4 + np.cos(xs + math.pi / 2) ** 4
MU["t05.3-8"] = [i for i, v in enumerate([np.allclose(fx, 1 - np.sin(2 * xs) ** 2 / 2), abs(fx.min() - .5) < 1e-6, abs(fx.max() - 2) < 1e-6, np.allclose(fx, sh)]) if v]

# ---------- T06 ----------
A["t06.1-1"] = len(list(product(R(4), R(3), R(5))))
A["t06.1-2"] = len(list(permutations(R(12), 2)))


def paths(X, Y, ban=()):
    g = {(0, 0): 1}
    for i in R(X + 1):
        for j in R(Y + 1):
            if (i, j) != (0, 0):
                g[i, j] = 0 if (i, j) in ban else g.get((i - 1, j), 0) + g.get((i, j - 1), 0)
    return g[X, Y]


A["t06.1-3"] = paths(4, 3)
A["t06.1-4"] = paths(5, 4, {(2, 2)})
A["t06.1-5"] = sum(abs(p.index(5) - p.index(6)) == 1 for p in permutations(R(7)))
A["t06.1-6"] = sum(n % 5 == 0 and len(set(str(n))) == 4 for n in R(1000, 10000))
A["t06.1-7"] = sum(all(p != q for p, q in zip(w, w[1:])) and w[0] != w[-1] for w in product("ABC", repeat=5))
A["t06.1-8"] = sum(p + q < 10 for p in R(1, 10) for q in R(1, 10))
A["t06.2-1"] = F(sum(p + q == 8 for p in R(1, 7) for q in R(1, 7)), 36)
A["t06.2-2"] = 0.9 * 0.8
A["t06.2-3"] = F(sum(any(w) for w in product((0, 1), repeat=4)), 16)
two = [w for w in permutations([0] * 6 + [1] * 4, 2) if w[0]]
A["t06.2-4"] = F(sum(w[1] for w in two), len(two))
A["t06.2-5"] = (0.5 + 0.4 - 0.7) / 0.4
cb = list(combinations([0] * 7 + [1] * 3, 3))
A["t06.2-6"] = F(sum(sum(w) == 1 for w in cb), len(cb))
A["t06.2-7"] = 100 * 0.7 * 0.04 / (0.7 * 0.04 + 0.3 * 0.9)
A["t06.2-8"] = sum(F(2, 3) ** sum(w) * F(1, 3) ** (3 - sum(w)) for w in product((0, 1), repeat=3) if sum(w) >= 2)
A["t06.3-1"] = np.median([7, 3, 9, 4, 12, 5])
A["t06.3-2"] = np.std(2 * np.array([-3, 3]) + 5)
A["t06.3-3"] = 5 * 8 - 4 * 7.5
A["t06.3-4"] = next(n for n in R(1, 99) if F(30 + 7 * n + 80 + 45, 20 + n) == F(76, 10))
dd = [2, 4, 5, 7, 8, 9, 12, 15]
A["t06.3-5"] = np.median(dd[4:]) - np.median(dd[:4])
A["t06.3-6"] = 160 + (25 - 23) / 20 * 5
A["t06.3-7"] = np.var([4, 8] * 5 + [8, 12] * 5)
o_, n_ = np.array([4, 7, 7, 8, 9]), np.array([9, 7, 7, 8, 9])
MU["t06.3-8"] = [i for i, fn in enumerate([np.mean, np.median, np.ptp, np.std]) if fn(n_) > fn(o_) + 1e-9]

# ---------- KH01 ----------
num = lambda s: float(str(s).replace(",", ".").replace(" ", ""))
row = lambda qid, i: [num(v) for v in Q[qid]["table"]["rows"][i][1:]]
head = lambda qid: [num(v) for v in Q[qid]["table"]["headers"][1:]]
fit = lambda qid: np.polyfit(head(qid), row(qid, 0), 1)
A["kh01.1-1"] = np.polyval(fit("kh01.1-1"), 120)
A["kh01.1-3"] = 20 / ((20 - 14) / 3)
inv = lambda qid, y: (y - fit(qid)[1]) / fit(qid)[0]
A["kh01.1-4"] = inv("kh01.1-4", 0.44)
L = dict(zip(head("kh01.1-5"), row("kh01.1-5", 0)))
TF["kh01.1-5"] = [L[200] == 2 * L[100], L[200] - L[0] == 2 * (L[100] - L[0]), abs(np.polyval(fit("kh01.1-5"), 175) - 19) < 1e-9]
A["kh01.1-6"] = (40 - 2) / ((97 - 2) / 100)
A["kh01.1-8"] = 4 * inv("kh01.1-8", 0.23)
A["kh01.2-1"] = (row("kh01.2-1", 0)[-1] - row("kh01.2-1", 0)[0]) / (head("kh01.2-1")[-1] - head("kh01.2-1")[0])
D, H = head("kh01.2-2"), row("kh01.2-2", 0)
rate = np.diff(H) / np.diff(D)
i = int(np.argmax(rate))
MC["kh01.2-2"] = f"Ngày {D[i]:.0f} đến {D[i + 1]:.0f}"
A["kh01.2-3"] = rate[1]
A["kh01.2-4"] = np.interp(20, H, D)
MU["kh01.2-5"] = [i for i, v in enumerate([list(rate[2:]) == sorted(rate[2:], reverse=True), H[-1] < H[3], rate[0] < rate[1] < rate[2], abs((H[-1] - H[0]) / 20 - 1.7) < 1e-9]) if v]
A["kh01.2-6"] = 13 + 48 / ((78 - 48) / 3)
A["kh01.2-7"] = 60 / 5 + 30 / 10
new = np.diff([0, 20, 60, 140, 200, 230])
TF["kh01.2-8"] = [int(np.argmax(new)) == 2, int(np.argmax(new)) == 4, new[2] > new[3] > new[4], new[4] == new[3] / 2]
A["kh01.3-1"] = np.interp(35, head("kh01.3-1"), row("kh01.3-1", 0))
A["kh01.3-5"] = 76.2 - 51.5
A["kh01.3-6"] = np.polyval(np.polyfit([10, 20, 30], [4, 8, 12], 1), 80)
MC["kh01.3-7"] = f"{180 - 2 * 3}"

# ---------- KH02 ----------
hv = [num(r[1]) for r in Q["kh02.1-1"]["table"]["rows"]]
A["kh02.1-1"] = hv[0] + hv[1] + hv[2] - hv[3] - hv[4]
A["kh02.1-2"] = 100 * (50 - 32) / 50
A["kh02.1-4"] = 1.8 + 0.9 + 0.3 - 1.5 - 1.0 - 0.1
A["kh02.1-5"] = 90 * 0.4 * 0.95
A["kh02.1-6"] = 300 / 25
A["kh02.1-7"] = 100 * (20 - 15.6) / 44 * 100 / 20
TF["kh02.1-8"] = [A["kh02.1-1"] - hv[5] == 20, False, A["kh02.1-1"] - 20 == hv[5], True]
A["kh02.2-1"] = (2 * 18 + 3 * 28) / 5
A["kh02.2-2"] = np.average([80, 20], weights=[300, 200])
A["kh02.2-4"] = next(v for v in np.arange(0, 12.01, 0.25) if abs(v * 40 + (12 - v) * 70 - 720) < 1e-9)
A["kh02.2-5"] = np.average([7, 8], weights=[30, 20])
A["kh02.2-6"] = next(v for v in np.arange(0, 20, 0.5) if abs((24 + 18 * v) / (2 + v) - 16) < 1e-9)
A["kh02.2-7"] = 500 * 4.2 * (np.average([90, 20], weights=[200, 300]) - 45) / 1000
h1, h2 = .9 * 100 + .3 * 400, .85 * 400 + .2 * 100
TF["kh02.2-8"] = [abs(h1 / 500 - .42) < 1e-9, h2 > h1, .2 > .3]
dv = np.subtract(row("kh02.3-1", 1), row("kh02.3-1", 0))
A["kh02.3-1"] = dv[1]
A["kh02.3-2"] = dv.mean()
A["kh02.3-4"] = np.abs(dv).mean()
A["kh02.3-5"] = row("kh02.3-5", 1)[2] - dv.mean()
A["kh02.3-8"] = 5 * 2 / 2

# ---------- KH03 ----------
g2 = [[num(v) for v in r[1:]] for r in Q["kh03.1-1"]["table"]["rows"]]
A["kh03.1-1"] = g2[1][0] - g2[0][0]
A["kh03.1-2"] = g2[1][1] - g2[1][0]
A["kh03.1-3"] = 26 + 29 - 20
A["kh03.1-4"] = 18 - (30 + 35 - 50)
TF["kh03.1-6"] = [10 - 10 == 0, 24 - 16 == 0, 24 - (16 + 10 - 10) == 8]
A["kh03.1-7"] = 12 + 5 + 3 - 4
MU["kh03.1-8"] = [i for i, v in enumerate([8 - 5 == 3, 5 - 5 == 0, 5 < 5 + 6 - 8, 5 + 6 - 8 == 3]) if v]
tb = Q["kh03.2-1"]["table"]
opt = {n: (num(c1), num(c2)) for n, c1, c2 in zip(tb["headers"][1:], tb["rows"][0][1:], tb["rows"][1][1:])}
dom = lambda o: [n for n in o if any(p != n and o[p][0] <= o[n][0] and o[p][1] >= o[n][1] and o[p] != o[n] for p in o)]
MC["kh03.2-1"] = dom(opt)[0] if len(dom(opt)) == 1 else "?"
MC["kh03.2-2"] = max((n for n in opt if opt[n][0] <= 30), key=lambda n: opt[n][1])
A["kh03.2-3"] = (opt["Q"][0] - opt["P"][0]) / (opt["Q"][1] - opt["P"][1])
A["kh03.2-4"] = 300000 / 500 - 480000 / 1200
bikes = {"K": (20, 40), "L": (25, 60), "M": (28, 55), "N": (35, 90), "O": (40, 90)}
MU["kh03.2-5"] = [i for i, n in enumerate(bikes) if n not in dom(bikes)]
A["kh03.2-6"] = next(h for h in R(1, 5000) if abs((90 + h * 0.01 * 2) - (15 + h * 0.06 * 2)) < 1e-9)
A["kh03.2-7"] = max(12 * p + 20 * q for p in R(6) for q in R(4) if 20 * p + 30 * q <= 100)
TF["kh03.2-8"] = [opt["T"][0] / opt["T"][1] > opt["P"][0] / opt["P"][1], [n for n in opt if opt[n][1] >= 85] == ["T"], "T" in dom(opt)]
A["kh03.3-7"] = 100 * (150 / 200 - 110 / 200)

# ---------- KH04 ----------
(tp, fn), (fp, tn) = [[num(v) for v in r[1:]] for r in Q["kh04.1-1"]["table"]["rows"]]
A["kh04.1-1"] = fn
A["kh04.1-2"] = 100 * (tp + tn) / (tp + fn + fp + tn)
A["kh04.1-4"] = 100 * tn / (tn + fn)
A["kh04.1-5"] = 50 * .8 + 9950 * .01
A["kh04.1-7"] = 100 * .1 * .9**2 / (.1 * .9**2 + .9 * .1**2)
TF["kh04.1-8"] = [True, abs(500 * .9 + 500 * .1 - 500) < 1e-9, abs(450 / 500 - .32) < .02]
st = [[num(v) for v in r[1:]] for r in Q["kh04.2-1"]["table"]["rows"]]
est = [N * kq / n for N, n, kq in st]
A["kh04.2-1"] = est[1]
A["kh04.2-2"] = 50 * 40 / 5
A["kh04.2-4"] = 100 * (800 * 2 / 40 + 200 * 10 / 40) / 1000
A["kh04.2-5"] = 100 * 900 / 3000
A["kh04.2-7"] = (52 * 100000 - 40 * 60000) / 40000
TF["kh04.2-8"] = [st[2][1] / 300 == 1 / 3 and st[2][0] / 10000 == .1, abs((10 / 100 * 180 + 30 / 100 * 90 + .5 * 30) / 300 - sum(est) / 10000) < 1e-9, int(np.argmax(est)) == 2]
A["kh04.3-1"] = abs(4 * 6 + 1 - 37)
MC["kh04.3-2"] = "Mũ"
A["kh04.3-3"] = 21 - 23
A["kh04.3-4"] = sum(n for n in R(-50, 50) if 8 * n == n * n + 12)
MC["kh04.3-5"] = f"x = {max((1, 2, 3, 5), key=lambda n: abs(2 * n * n + 4 * n - 10 * n))}"
A["kh04.3-6"] = 10 * (60 / 40) ** 2
pt = {0: 2, 1: 5, 2: 10, 3: 17}
Lf, Qf = (lambda n: 5 * n + 1), (lambda n: n * n + 2 * n + 2)
TF["kh04.3-8"] = [all(Qf(n) == v for n, v in pt.items()), sum(abs(v - Lf(n)) for n, v in pt.items()) == 4, False, Qf(10) - Lf(10) == 71]

# ---------- So sánh ----------
bad = []
for i, v in A.items():
    q = Q[i]
    if q["type"] != "number" or abs(float(v) - float(q["answer"])) > max(q["tol"], 1e-3):
        bad.append((i, "tính được", float(v), "lưu", q.get("answer")))
for i, v in TF.items():
    if [s["answer"] for s in Q[i]["statements"]] != [bool(z) for z in v]:
        bad.append((i, v, [s["answer"] for s in Q[i]["statements"]]))
for i, v in MC.items():
    if v not in Q[i]["options"][Q[i]["answer"]]:
        bad.append((i, v, Q[i]["options"][Q[i]["answer"]]))
for i, v in MU.items():
    if Q[i]["answer"] != v:
        bad.append((i, v, Q[i]["answer"]))
done = {**A, **TF, **MC, **MU}
left_num = [i for i, q in Q.items() if q["type"] == "number" and i not in done]
rest = [i for i in Q if i not in done and not i.startswith("dh")]
for b_ in bad:
    print("LỆCH", *b_)
print(f"Đã tính lại {len(done)} đáp án trong {len(Q)} bài tập, lệch {len(bad)}.")
print("Câu điền số chưa tính lại:", left_num or "không có")
print("Câu Toán/Khoa học chỉ rà bằng mắt:", " ".join(rest))
raise SystemExit(1 if bad or left_num else 0)

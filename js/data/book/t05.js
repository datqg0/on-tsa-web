// Giáo trình T05: Mũ, Lôgarit, Dãy số & Lượng giác
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf, dr } = forModule('t05');

export default {
  1: {
    theory: [
      ['Lôgarit là câu hỏi về số mũ', r`$\log_a b$ trả lời câu hỏi: "$a$ mũ mấy thì được $b$?". $\log_2 8 = 3$ vì $2^3 = 8$. Do đó $a^{\log_a b} = b$ và $\log_a a^x = x$.
Điều kiện: $a > 0$, $a \ne 1$, $b > 0$. Không có luỹ thừa nào của số dương lại ra số âm hoặc $0$, nên $b$ phải dương.`],
      ['Các quy tắc đến từ quy tắc số mũ', r`Nhân hai luỹ thừa cùng cơ số thì cộng số mũ: $a^m \cdot a^n = a^{m+n}$. Đọc ngược lại bằng lôgarit: $\log_a(MN) = \log_a M + \log_a N$.
Tương tự $\log_a \dfrac{M}{N} = \log_a M - \log_a N$ và $\log_a M^k = k\log_a M$.
Không có công thức nào cho $\log_a(M + N)$.`],
      ['Đổi cơ số', r`$\log_a b = \dfrac{\log_c b}{\log_c a}$. Hai hệ quả hay dùng: $\log_a b = \dfrac{1}{\log_b a}$ và $\log_{a^k} b = \dfrac{1}{k}\log_a b$.
Khi bài có nhiều cơ số, đổi hết về một cơ số rồi mới tính.`],
      ['Giải phương trình, bất phương trình', r`Đưa về cùng cơ số, hoặc đặt ẩn phụ $t = a^x$ (nhớ $t > 0$), hoặc lấy lôgarit hai vế.
Với bất phương trình: cơ số **lớn hơn** $1$ thì giữ chiều, cơ số **giữa** $0$ **và** $1$ thì đảo chiều. Luôn viết điều kiện của lôgarit trước.`],
      ['Tăng trưởng theo phần trăm', r`Mỗi kì tăng $r$ thì nhân với $1 + r$, sau $n$ kì được $A(1 + r)^n$. Giảm một nửa sau mỗi $T$: còn $A \cdot \left(\dfrac{1}{2}\right)^{t/T}$.
Muốn tìm thời gian, lấy lôgarit: $(1 + r)^n = k \Rightarrow n = \log_{1+r} k$. Nếu hỏi "sau ít nhất bao nhiêu năm" thì làm tròn **lên**.`],
    ],
    types: [
      ['Biểu diễn lôgarit theo lôgarit khác', 'Phân tích các số ra thừa số nguyên tố, đổi về một cơ số chung.', r`Cho $\log_2 3 = a$. Tính $\log_{12} 18$ theo $a$.`, [r`Đổi về cơ số $2$: $\log_{12} 18 = \dfrac{\log_2 18}{\log_2 12}$.`, r`$18 = 2 \cdot 3^2$ nên $\log_2 18 = 1 + 2a$. $12 = 2^2 \cdot 3$ nên $\log_2 12 = 2 + a$.`, r`Kết quả $\dfrac{1 + 2a}{2 + a}$.`]],
      ['Phương trình mũ đặt ẩn phụ', 'Nhận ra a^{2x} = (a^x)², đặt t = a^x dương.', r`Giải $4^x - 6 \cdot 2^x + 8 = 0$.`, [r`Đặt $t = 2^x > 0$: $t^2 - 6t + 8 = 0$.`, r`$t = 2$ hoặc $t = 4$, cả hai đều dương.`, r`$x = 1$ hoặc $x = 2$.`]],
      ['Bài toán lãi kép, phân rã', 'Viết lượng sau n kì, lập phương trình, lấy lôgarit, làm tròn đúng chiều.', r`Gửi $100$ triệu, lãi $6\%$ một năm, lãi nhập gốc. Sau ít nhất bao nhiêu năm (tròn năm) thì có hơn $150$ triệu?`, [r`$100 \cdot 1{,}06^n > 150 \Leftrightarrow 1{,}06^n > 1{,}5$.`, r`$n > \dfrac{\ln 1{,}5}{\ln 1{,}06} \approx 6{,}96$.`, r`Ít nhất $7$ năm.`]],
    ],
    ex: [
      nu(1, r`Tính $\log_2 48 - \log_2 3$.`, 4, '4', r`$\log_2 \dfrac{48}{3} = \log_2 16 = 4$.`),
      nu(1, r`Giải phương trình $\log_3(2x - 1) = 2$.`, 5, '5', r`$2x - 1 = 3^2 = 9 \Rightarrow x = 5$. Thoả điều kiện $2x - 1 > 0$.`),
      nu(1, r`Một đàn vi khuẩn cứ $20$ phút tăng gấp đôi. Ban đầu có $500$ con. Sau $2$ giờ có bao nhiêu con?`, 32000, '32000', r`$2$ giờ có $6$ lần gấp đôi: $500 \cdot 2^6 = 32\,000$.`, { trap: r`Nhân $500 \cdot 2 \cdot 6$ là tăng đều, không phải tăng gấp đôi liên tiếp.` }),
      nu(2, r`Cho $\log_a b = 3$ với $a, b > 0$, $a \ne 1$. Tính $\log_{a^2}(a^4 b^2)$.`, 5, '5', r`$\log_{a^2}(a^4b^2) = \dfrac{1}{2}(4 + 2 \cdot 3) = 5$.`),
      nu(2, r`Bất phương trình $\log_{0{,}5}(x - 1) \ge -3$ có bao nhiêu nghiệm nguyên?`, 8, '8', r`Điều kiện $x > 1$. Cơ số $0{,}5 < 1$ nên đảo chiều: $x - 1 \le 0{,}5^{-3} = 8 \Rightarrow x \le 9$.
Nghiệm $1 < x \le 9$: các số nguyên từ $2$ đến $9$, có $8$ số.`, { trap: r`Quên đảo chiều sẽ được $x \ge 9$, vô số nghiệm.` }),
      nu(2, r`Tổng các nghiệm của phương trình $9^x - 12 \cdot 3^x + 27 = 0$ bằng bao nhiêu?`, 3, '3', r`$t = 3^x$: $t^2 - 12t + 27 = 0 \Rightarrow t = 3$ hoặc $t = 9$. $x = 1$ hoặc $x = 2$, tổng bằng $3$.
Cách nhanh: $3^{x_1 + x_2} = t_1t_2 = 27$.`),
      nu(3, r`Có bao nhiêu số nguyên $m$ để phương trình $4^x - m \cdot 2^{x+1} + 3m + 4 = 0$ có hai nghiệm phân biệt và $m \le 10$?`, 6, '6', r`$t = 2^x > 0$: $t^2 - 2mt + 3m + 4 = 0$ cần hai nghiệm dương phân biệt.
$\Delta' = m^2 - 3m - 4 > 0 \Leftrightarrow m < -1$ hoặc $m > 4$. Tổng $2m > 0$. Tích $3m + 4 > 0$.
Kết hợp: $m > 4$. Với $m \le 10$: $5, 6, \dots, 10$, có $6$ số.`, { hint: r`Mỗi $t > 0$ cho đúng một $x$. Vậy cần mấy nghiệm $t$, dấu ra sao?` }),
      nu(3, r`Một chất phóng xạ có chu kì bán rã $8$ ngày. Sau ít nhất bao nhiêu ngày (số nguyên) thì lượng chất còn dưới $10\%$? Cho $\log_2 10 \approx 3{,}3219$.`, 27, '27', r`$\left(\dfrac{1}{2}\right)^{t/8} < \dfrac{1}{10} \Leftrightarrow \dfrac{t}{8} > \log_2 10 \approx 3{,}3219 \Leftrightarrow t > 26{,}58$. Ít nhất $27$ ngày.`),
    ],
  },
  2: {
    theory: [
      ['Cấp số cộng: mỗi bước cộng cùng một số', r`Đi từ $u_1$ đến $u_n$ phải bước $n - 1$ bước, mỗi bước cộng $d$: $u_n = u_1 + (n - 1)d$. Tổng quát hơn: $u_m = u_k + (m - k)d$.
Tổng: ghép số đầu với số cuối, số thứ hai với số áp cuối, mỗi cặp đều bằng $u_1 + u_n$. Có $\dfrac{n}{2}$ cặp nên $S_n = \dfrac{n(u_1 + u_n)}{2}$.
Dấu hiệu: số ở giữa bằng trung bình cộng của hai số bên cạnh.`],
      ['Cấp số nhân: mỗi bước nhân cùng một số', r`$u_n = u_1q^{n-1}$. Với tổng, viết $S = u_1 + u_1q + \dots + u_1q^{n-1}$ và $qS = u_1q + \dots + u_1q^n$. Trừ hai dòng, hầu hết triệt tiêu:
$$S_n = u_1\frac{q^n - 1}{q - 1} \quad (q \ne 1).$$
Khi $|q| < 1$ và cộng mãi: $S = \dfrac{u_1}{1 - q}$.`],
      ['Lấy hiệu hai tổng', r`Nếu đề cho $S_n$ thì $u_n = S_n - S_{n-1}$ với $n \ge 2$, còn $u_1 = S_1$. Tổng từ số hạng thứ $m$ đến $n$ là $S_n - S_{m-1}$, không phải $S_n - S_m$.`],
      ['Dãy truy hồi', r`Với $u_{n+1} = au_n + b$, $a \ne 1$: tìm số $c$ thoả $c = ac + b$ (điểm đứng yên). Khi đó $v_n = u_n - c$ là cấp số nhân công bội $a$.
Ví dụ $u_{n+1} = 2u_n + 3$: $c = 2c + 3 \Rightarrow c = -3$, vậy $u_n + 3$ là cấp số nhân công bội $2$.
Với dãy lạ, tính vài số hạng đầu. Nhiều dãy trong đề **lặp lại theo chu kì**.`],
      ['Nhận ra trong bài thực tế', r`Tăng đều một lượng (mỗi tháng thêm $50$ nghìn, mỗi hàng thêm $2$ ghế) là cấp số cộng. Tăng theo phần trăm, gấp đôi, giảm còn một nửa là cấp số nhân. Vừa tăng phần trăm vừa thêm hay bớt một lượng cố định (gửi góp, trả góp) là truy hồi $au_n + b$.`],
    ],
    types: [
      ['Tìm cấp số cộng từ hai điều kiện', 'Viết hết theo u₁ và d, giải hệ hai ẩn.', r`Cấp số cộng có $u_3 = 11$, $u_8 = 31$. Tính $S_{20}$.`, [r`$u_8 - u_3 = 5d = 20 \Rightarrow d = 4$. $u_1 = 11 - 8 = 3$.`, r`$u_{20} = 3 + 19 \cdot 4 = 79$.`, r`$S_{20} = \dfrac{20(3 + 79)}{2} = 820$.`]],
      ['Tổng cấp số nhân lùi vô hạn', 'Đổi hình ảnh lặp lại thành số hạng đầu và công bội.', r`Quả bóng rơi từ độ cao $10\text{ m}$, mỗi lần nảy lên bằng $\dfrac{3}{5}$ độ cao trước. Tổng quãng đường bóng đi đến khi dừng là bao nhiêu?`, [r`Rơi lần đầu $10\text{ m}$. Sau đó mỗi độ cao nảy được đi **hai lần** (lên và xuống).`, r`Tổng độ cao nảy: $6 + 3{,}6 + \dots = \dfrac{6}{1 - 0{,}6} = 15$.`, r`Quãng đường $10 + 2 \cdot 15 = 40\text{ m}$.`]],
      ['Dãy truy hồi bậc nhất', 'Tìm điểm đứng yên c rồi xét u_n − c.', r`$u_1 = 1$, $u_{n+1} = 3u_n + 4$. Tính $u_5$.`, [r`$c = 3c + 4 \Rightarrow c = -2$.`, r`$v_n = u_n + 2$, $v_1 = 3$, công bội $3$: $v_5 = 3 \cdot 3^4 = 243$.`, r`$u_5 = 241$. Thử trực tiếp: $1, 7, 25, 79, 241$.`]],
    ],
    ex: [
      nu(1, r`Cấp số cộng có $u_1 = 5$, $d = 3$. Số $98$ là số hạng thứ mấy?`, 32, '32', r`$5 + (n - 1) \cdot 3 = 98 \Rightarrow n - 1 = 31 \Rightarrow n = 32$.`),
      nu(1, r`Cấp số nhân dương có $u_2 = 6$, $u_4 = 54$. Tính $u_1$.`, 2, '2', r`$q^2 = 54 : 6 = 9 \Rightarrow q = 3$. $u_1 = 6 : 3 = 2$.`),
      nu(1, r`Tính tổng $1 + \dfrac{1}{3} + \dfrac{1}{9} + \dots$ (cộng vô hạn). Nhập số thập phân hoặc phân số.`, 1.5, '3/2', r`$S = \dfrac{1}{1 - \frac{1}{3}} = \dfrac{3}{2}$.`),
      nu(2, r`Một khán phòng có $20$ hàng, hàng đầu $15$ ghế, mỗi hàng sau hơn hàng trước $2$ ghế. Có bao nhiêu ghế?`, 680, '680', r`$u_{20} = 15 + 38 = 53$. $S = \dfrac{20(15 + 53)}{2} = 680$.`),
      nu(2, r`Dãy số có $S_n = 2n^2 + 3n$. Tính $u_{10}$.`, 41, '41', r`$u_{10} = S_{10} - S_9 = 230 - 189 = 41$.`),
      nu(2, r`Ba số $x - 2,\ x + 1,\ x + 7$ theo thứ tự lập thành cấp số nhân. Tìm $x$.`, 5, '5', r`$(x + 1)^2 = (x - 2)(x + 7) \Leftrightarrow x^2 + 2x + 1 = x^2 + 5x - 14 \Leftrightarrow x = 5$. Ba số: $3, 6, 12$.`),
      nu(3, r`Cho $u_1 = 2$, $u_{n+1} = \dfrac{u_n - 1}{u_n + 1}$. Tính $u_{2027}$.`, -0.5, '-1/2', r`Tính vài số hạng: $u_1 = 2$, $u_2 = \frac{1}{3}$, $u_3 = -\frac{1}{2}$, $u_4 = -3$, $u_5 = 2$. Dãy lặp chu kì $4$.
$2027 = 4 \cdot 506 + 3$ nên $u_{2027} = u_3 = -\dfrac{1}{2}$.`, { hint: r`Tính đến khi gặp lại số $2$.` }),
      nu(3, r`Đầu mỗi tháng An gửi vào ngân hàng $1$ triệu đồng, lãi $1\%$ mỗi tháng, lãi nhập gốc. Cuối tháng thứ $12$ An có bao nhiêu triệu đồng? Cho $1{,}01^{12} \approx 1{,}1268$. Làm tròn đến một chữ số thập phân.`, 12.8, '12,8', r`Khoản gửi đầu tháng $1$ sinh lãi $12$ tháng, đầu tháng $12$ sinh lãi $1$ tháng.
Tổng $1{,}01 + 1{,}01^2 + \dots + 1{,}01^{12} = 1{,}01 \cdot \dfrac{1{,}01^{12} - 1}{0{,}01} \approx 1{,}01 \cdot 12{,}68 \approx 12{,}8$.`, { tol: 0.05, hint: r`Theo dõi riêng từng triệu xem nó sinh lãi mấy tháng.` }),
    ],
  },
  3: {
    theory: [
      ['Đường tròn lượng giác', r`Góc $x$ ứng với điểm $(\cos x; \sin x)$ trên đường tròn bán kính $1$. Vì vậy $-1 \le \sin x, \cos x \le 1$ và $\sin^2 x + \cos^2 x = 1$. Quay thêm một vòng $2\pi$ thì về chỗ cũ, nên hàm $\sin$ và $\cos$ có chu kì $2\pi$.
Dấu theo góc phần tư: I cả hai dương, II chỉ $\sin$ dương, III chỉ $\tan$ dương, IV chỉ $\cos$ dương.`],
      ['Công thức cộng và nhân đôi', r`$\sin(a \pm b) = \sin a\cos b \pm \cos a\sin b$; $\cos(a \pm b) = \cos a\cos b \mp \sin a\sin b$. Cho $b = a$:
$\sin 2a = 2\sin a\cos a$; $\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$.
Bình phương tổng: $(\sin a + \cos a)^2 = 1 + \sin 2a$. Đề rất hay dùng công thức này.`],
      ['Giá trị lớn nhất của a sin x + b cos x', r`Đưa về một hàm: $a\sin x + b\cos x = \sqrt{a^2 + b^2}\sin(x + \varphi)$. Do đó giá trị nằm trong $[-\sqrt{a^2 + b^2};\ \sqrt{a^2 + b^2}]$.
Phương trình $a\sin x + b\cos x = c$ có nghiệm khi $a^2 + b^2 \ge c^2$.`],
      ['Phương trình cơ bản', r`$\sin x = \sin\alpha \Leftrightarrow x = \alpha + k2\pi$ hoặc $x = \pi - \alpha + k2\pi$. $\cos x = \cos\alpha \Leftrightarrow x = \pm\alpha + k2\pi$. $\tan x = \tan\alpha \Leftrightarrow x = \alpha + k\pi$.
Đếm nghiệm trong một khoảng: giải bất phương trình theo $k$ nguyên cho từng họ nghiệm, rồi cộng.`],
      ['Mô hình dao động', r`$y = A\cos(\omega t + \varphi) + B$ (với $A > 0$): dao động quanh mức $B$, cao nhất $B + A$, thấp nhất $B - A$, chu kì $T = \dfrac{2\pi}{\omega}$.
Đọc từ thực tế: $B = \dfrac{\text{max} + \text{min}}{2}$, $A = \dfrac{\text{max} - \text{min}}{2}$.`],
    ],
    types: [
      ['Tính giá trị lượng giác từ một giá trị', 'Dùng sin² + cos² = 1, chọn dấu theo góc phần tư.', r`Cho $\cos x = -\dfrac{3}{5}$ và $\pi < x < \dfrac{3\pi}{2}$. Tính $\sin 2x$.`, [r`$\sin^2 x = 1 - \dfrac{9}{25} = \dfrac{16}{25}$. Góc phần tư III nên $\sin x = -\dfrac{4}{5}$.`, r`$\sin 2x = 2 \cdot \left(-\dfrac{4}{5}\right)\left(-\dfrac{3}{5}\right) = \dfrac{24}{25}$.`]],
      ['Đếm nghiệm trên một đoạn', 'Viết họ nghiệm, chặn k.', r`Phương trình $2\sin x = 1$ có bao nhiêu nghiệm trên $[0; 4\pi]$?`, [r`$\sin x = \dfrac{1}{2}$: $x = \dfrac{\pi}{6} + k2\pi$ hoặc $x = \dfrac{5\pi}{6} + k2\pi$.`, r`Đoạn dài hai chu kì, mỗi họ có $2$ giá trị ($k = 0, 1$).`, r`Có $4$ nghiệm.`]],
      ['Mô hình thuỷ triều, đu quay', 'Tìm A, B, ω từ mô tả; tìm thời điểm bằng phương trình cos.', r`Mực nước $h(t) = 3\cos\dfrac{\pi t}{6} + 5$ (m, $t$ giờ). Trong ngày ($0 \le t < 24$) nước cao nhất vào những lúc nào?`, [r`Cao nhất khi $\cos\dfrac{\pi t}{6} = 1 \Leftrightarrow \dfrac{\pi t}{6} = k2\pi \Leftrightarrow t = 12k$.`, r`Trong $[0; 24)$: $t = 0$ và $t = 12$, nước cao $8\text{ m}$.`]],
    ],
    ex: [
      nu(1, r`Giá trị lớn nhất của $y = 5 - 2\cos x$ bằng bao nhiêu?`, 7, '7', r`Lớn nhất khi $\cos x = -1$: $5 + 2 = 7$.`),
      nu(1, r`Hàm số $y = \sin\dfrac{\pi t}{5}$ có chu kì bằng bao nhiêu?`, 10, '10', r`$T = 2\pi : \dfrac{\pi}{5} = 10$.`),
      nu(1, r`Cho $\sin x = \dfrac{1}{3}$. Tính $\cos 2x$. (Nhập phân số.)`, 7 / 9, '7/9', r`$\cos 2x = 1 - 2 \cdot \dfrac{1}{9} = \dfrac{7}{9}$. Dùng công thức này thì không cần biết dấu của $\cos x$.`),
      nu(2, r`Cho $\sin x + \cos x = \dfrac{1}{2}$. Tính $\sin 2x$. (Nhập phân số.)`, -0.75, '-3/4', r`Bình phương: $1 + \sin 2x = \dfrac{1}{4} \Rightarrow \sin 2x = -\dfrac{3}{4}$.`),
      nu(2, r`Có bao nhiêu số nguyên $m$ để phương trình $3\sin x + 4\cos x = m$ có nghiệm?`, 11, '11', r`$|m| \le \sqrt{9 + 16} = 5$: từ $-5$ đến $5$ có $11$ số.`),
      nu(2, r`Phương trình $\cos 2x = 0$ có bao nhiêu nghiệm trên đoạn $[0; 2\pi]$?`, 4, '4', r`$2x = \dfrac{\pi}{2} + k\pi \Leftrightarrow x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$. $k = 0, 1, 2, 3$ cho $4$ nghiệm.`),
      nu(3, r`Một đu quay có điểm thấp nhất cách đất $2\text{ m}$, cao nhất $42\text{ m}$, quay một vòng hết $12$ phút. Người ngồi bắt đầu từ điểm thấp nhất. Trong một vòng, người đó ở độ cao trên $32\text{ m}$ bao nhiêu phút?`, 4, '4', r`$B = 22$, $A = 20$: $h = 22 - 20\cos\dfrac{\pi t}{6}$.
$h > 32 \Leftrightarrow \cos\dfrac{\pi t}{6} < -\dfrac{1}{2} \Leftrightarrow \dfrac{2\pi}{3} < \dfrac{\pi t}{6} < \dfrac{4\pi}{3} \Leftrightarrow 4 < t < 8$. Có $4$ phút.`, { hint: r`Bắt đầu ở điểm thấp nhất thì dùng $-\cos$.` }),
      mu(3, r`Cho $f(x) = \sin^4 x + \cos^4 x$. Chọn các khẳng định đúng.`, [r`$f(x) = 1 - \dfrac{1}{2}\sin^2 2x$`, r`Giá trị nhỏ nhất của $f$ là $\dfrac{1}{2}$`, r`Giá trị lớn nhất của $f$ là $2$`, r`$f$ có chu kì $\dfrac{\pi}{2}$`], [0, 1, 3], r`$(\sin^2 x + \cos^2 x)^2 = f + 2\sin^2 x\cos^2 x$ nên $f = 1 - \dfrac{1}{2}\sin^2 2x$.
$\sin^2 2x \in [0; 1]$ nên $f \in \left[\dfrac{1}{2}; 1\right]$. Lại có $\sin^2 2x = \dfrac{1 - \cos 4x}{2}$ nên chu kì $\dfrac{2\pi}{4} = \dfrac{\pi}{2}$.`, { hint: r`Bình phương đẳng thức $\sin^2 x + \cos^2 x = 1$.` }),
    ],
  },
};

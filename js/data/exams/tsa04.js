// ĐỀ SÁT THI 04 — biên soạn mới. Đáp số Toán và Khoa học được tính lại độc lập trong scripts/verify_new_exams.py
import { buildExam, mc, mu, nu, tf, dr, tx } from './dsl.js';

const r = String.raw;

// ───────────── TƯ DUY TOÁN HỌC (40 câu: 16 mức 1, 12 mức 2, 12 mức 3) ─────────────
const math = [
  mc('t01', 1, r`Một chiếc máy tính được giảm giá $20\%$, tuần sau cửa hàng lại tăng $20\%$ so với giá đang bán. So với giá ban đầu, giá cuối cùng thay đổi thế nào?`,
    ['Không đổi', r`Giảm $4\%$`, r`Tăng $4\%$`, r`Giảm $2\%$`], 1,
    r`Gọi giá ban đầu là $100$. Sau khi giảm còn $80$. Tăng $20\%$ của $80$ là $16$, thành $96$. Vậy giá giảm $4\%$ so với ban đầu.
Viết gọn: $1{,}2 \cdot 0{,}8 = 0{,}96$.`,
    { hint: r`Hai lần $20\%$ được tính trên hai số khác nhau. Thử với giá $100$.`, trap: r`Chọn "Không đổi" vì cộng trừ thẳng $-20\% + 20\%$. Phần trăm chỉ cộng được khi có cùng gốc.` }),
  mc('t05', 1, r`Đặt $a = \log_2 5$. Khi đó $\log_4 50$ bằng`,
    [r`$1 + 2a$`, r`$\dfrac{2 + a}{2}$`, r`$\dfrac{1 + 2a}{2}$`, r`$\dfrac{1 + a}{2}$`], 2,
    r`Đổi về cơ số $2$: $\log_4 50 = \dfrac{\log_2 50}{\log_2 4} = \dfrac{\log_2 (2 \cdot 5^2)}{2} = \dfrac{1 + 2a}{2}$.`,
    { hint: r`Phân tích $50 = 2 \cdot 5^2$ rồi đổi cơ số $4$ về cơ số $2$.`, trap: r`Quên chia cho $\log_2 4 = 2$ sẽ ra $1 + 2a$.` }),
  mc('t02', 1, r`Cho hàm số $y = f(x)$ có bảng biến thiên như hình. Phương trình $2f(x) - 5 = 0$ có bao nhiêu nghiệm thực?`,
    ['0', '1', '2', '3'], 3,
    r`$2f(x) - 5 = 0 \Leftrightarrow f(x) = 2{,}5$. Kẻ đường ngang $y = 2{,}5$: vì $-1 < 2{,}5 < 3$ nên đường này cắt cả ba nhánh của đồ thị. Phương trình có $3$ nghiệm.`,
    { figure: { kind: 'bbt', xs: ['−∞', '-2', '1', '+∞'], ds: ['+', '-', '+'], ys: ['−∞', '3', '-1', '+∞'] }, hint: r`Đưa về dạng $f(x) = m$ rồi so $m$ với giá trị cực đại, cực tiểu.`, trap: r`So sánh $5$ (thay vì $2{,}5$) với cực đại $3$ sẽ ra $1$ nghiệm.` }),
  nu('t04', 1, r`Hình chóp $S.ABCD$ có đáy là hình chữ nhật, $AB = 3$, $AD = 4$, $SA$ vuông góc với đáy. Góc giữa $SC$ và mặt đáy bằng $45^\circ$. Tính thể tích khối chóp.`, 20, '20',
    r`Hình chiếu của $SC$ lên đáy là $AC$ nên $\widehat{SCA} = 45^\circ$.
$AC = \sqrt{3^2 + 4^2} = 5$, suy ra $SA = AC \cdot \tan 45^\circ = 5$.
$V = \dfrac{1}{3} \cdot 12 \cdot 5 = 20$.`,
    { hint: r`Tìm hình chiếu của $SC$ lên đáy trước, rồi mới gọi tên góc.`, trap: r`Lấy nhầm góc $\widehat{SBA}$ sẽ ra $SA = 3$. Góc với đáy của cạnh nào thì dùng hình chiếu của chính cạnh đó.` }),
  mc('t06', 1, r`Trung bình cộng của $9$ số là $7$. Thêm vào dãy số $17$ thì trung bình cộng mới bằng`,
    ['12', '8', '7,5', '8,5'], 1,
    r`Tổng cũ là $9 \cdot 7 = 63$. Tổng mới là $63 + 17 = 80$, gồm $10$ số, nên trung bình là $8$.`,
    { hint: r`Trung bình không cộng trực tiếp được, nhưng tổng thì cộng được.`, trap: r`$\dfrac{7 + 17}{2} = 12$ coi $9$ số cũ chỉ nặng bằng một số.` }),
  nu('t01', 1, r`Từ $1$ đến $200$ có bao nhiêu số chia hết cho $4$ nhưng không chia hết cho $6$?`, 34, '34',
    r`Số chia hết cho $4$: $200 : 4 = 50$ số.
Số chia hết cho cả $4$ và $6$ là số chia hết cho $\operatorname{BCNN}(4, 6) = 12$: có $\lfloor 200/12 \rfloor = 16$ số.
Còn lại $50 - 16 = 34$ số.`,
    { hint: r`Lấy số lượng chia hết cho $4$ trừ đi phần chia hết cho cả hai.`, trap: r`Dùng $4 \cdot 6 = 24$ thay cho bội chung nhỏ nhất $12$.` }),
  mc('t03', 1, r`Tích phân $\displaystyle\int_0^2 (3x^2 - 2x + 1)\,dx$ bằng`,
    ['6', '9', '10', '5'], 0,
    r`Nguyên hàm là $x^3 - x^2 + x$. Thay cận: $(8 - 4 + 2) - 0 = 6$.`,
    { hint: r`Tính nguyên hàm từng số hạng rồi thay cận.` }),
  tf('t02', 1, r`Cho hàm số $y = \dfrac{2x - 1}{x + 1}$. Xét tính đúng, sai của các mệnh đề sau.`,
    [[r`Đồ thị có tiệm cận ngang $y = 2$.`, true], [r`Hàm số đồng biến trên mỗi khoảng xác định.`, true], [r`Đồ thị cắt trục hoành tại điểm có hoành độ $x = -\dfrac{1}{2}$.`, false], [r`Tâm đối xứng của đồ thị là $I(-1; 2)$.`, true]],
    r`a) Đúng: $\lim_{x \to \pm\infty} y = 2$.
b) Đúng: $y' = \dfrac{2 \cdot 1 - (-1) \cdot 1}{(x+1)^2} = \dfrac{3}{(x+1)^2} > 0$.
c) Sai: $y = 0 \Leftrightarrow 2x - 1 = 0 \Leftrightarrow x = \dfrac{1}{2}$.
d) Đúng: tâm đối xứng là giao của $x = -1$ và $y = 2$.`,
    { hint: r`Làm bốn việc rời nhau: tiệm cận, dấu đạo hàm, giải $y = 0$, giao hai tiệm cận.` }),
  dr('t05', 1, r`Cấp số cộng $(u_n)$ có $u_3 = 7$ và $u_7 = 19$. Kéo giá trị đúng vào từng ô.`,
    ['3', '4', '1', '-2', '145', '150'],
    [[r`Công sai $d$`, '3'], [r`Số hạng đầu $u_1$`, '1'], [r`Tổng $10$ số hạng đầu $S_{10}$`, '145']],
    r`Từ $u_3$ đến $u_7$ có $4$ bước: $4d = 19 - 7 = 12 \Rightarrow d = 3$.
$u_1 = u_3 - 2d = 7 - 6 = 1$.
$u_{10} = 1 + 9 \cdot 3 = 28$, nên $S_{10} = \dfrac{10(1 + 28)}{2} = 145$.`,
    { hint: r`Từ $u_3$ đến $u_7$ là bao nhiêu bước nhảy?`, trap: r`Chia $12$ cho $3$ vì đếm số hạng nằm giữa thay vì đếm bước nhảy, ra $d = 4$.` }),
  mc('t06', 1, r`Từ nhóm $5$ nam và $4$ nữ, chọn $3$ người sao cho có đúng $2$ nữ. Số cách chọn là`,
    ['11', '30', '60', '84'], 1,
    r`Chọn $2$ nữ trong $4$: $C_4^2 = 6$. Chọn $1$ nam trong $5$: $5$. Hai việc làm liên tiếp nên nhân: $6 \cdot 5 = 30$.`,
    { hint: r`Đúng $2$ nữ nghĩa là người còn lại phải là nam.`, trap: r`Cộng $6 + 5 = 11$. Chọn nữ và chọn nam đều phải làm nên phải nhân.` }),
  mc('t04', 1, r`Trong không gian $Oxyz$, khoảng cách từ $M(1; -2; 3)$ đến mặt phẳng $(P): 2x - y + 2z - 1 = 0$ bằng`,
    ['9', '3', '1', r`$\dfrac{5}{3}$`], 1,
    r`$d = \dfrac{|2 \cdot 1 - (-2) + 2 \cdot 3 - 1|}{\sqrt{4 + 1 + 4}} = \dfrac{9}{3} = 3$.`,
    { hint: r`Cẩn thận dấu của $-y$ khi thay $y = -2$.`, trap: r`Thay $-y = -2$ (đáng ra là $+2$) cho tử số $5$ và ra $\dfrac{5}{3}$.` }),
  tf('t01', 1, r`Vòi A chảy một mình đầy bể trong $6$ giờ, vòi B trong $4$ giờ. Vòi xả C tháo cạn bể đầy trong $12$ giờ. Bể đang cạn. Xét các mệnh đề sau.`,
    [[r`Mở A và B, bể đầy sau $2$ giờ $24$ phút.`, true], [r`Mở cả ba vòi, bể đầy sau $3$ giờ.`, true], [r`Mở A và C, bể đầy sau $18$ giờ.`, false]],
    r`Mỗi giờ A thêm $\frac{1}{6}$ bể, B thêm $\frac{1}{4}$ bể, C bớt $\frac{1}{12}$ bể.
a) $\frac{1}{6} + \frac{1}{4} = \frac{5}{12}$ bể mỗi giờ, cần $\frac{12}{5} = 2{,}4$ giờ, tức $2$ giờ $24$ phút. Đúng.
b) $\frac{5}{12} - \frac{1}{12} = \frac{1}{3}$, cần $3$ giờ. Đúng.
c) $\frac{1}{6} - \frac{1}{12} = \frac{1}{12}$, cần $12$ giờ. Sai.`,
    { hint: r`Đổi hết sang "mỗi giờ được mấy phần bể".`, trap: r`$2{,}4$ giờ không phải $2$ giờ $40$ phút. Phần lẻ $0{,}4 \cdot 60 = 24$ phút.` }),
  nu('t02', 1, r`Tiếp tuyến của đồ thị $y = x^3 - 3x$ tại điểm có hoành độ $x = 2$ cắt trục tung tại điểm có tung độ bằng bao nhiêu?`, -16, '-16',
    r`$y' = 3x^2 - 3 \Rightarrow y'(2) = 9$; $y(2) = 8 - 6 = 2$.
Tiếp tuyến: $y = 9(x - 2) + 2 = 9x - 16$. Cho $x = 0$ được $y = -16$.`,
    { hint: r`Viết phương trình tiếp tuyến rồi cho $x = 0$.` }),
  mc('t03', 1, r`Cho $F(x)$ là một nguyên hàm của $f(x) = 2x + e^x$ và $F(0) = 3$. Giá trị $F(1)$ bằng`,
    [r`$e + 4$`, r`$e + 1$`, r`$e + 3$`, r`$e + 2$`], 2,
    r`$F(x) = x^2 + e^x + C$. Từ $F(0) = 1 + C = 3$ suy ra $C = 2$. Vậy $F(1) = 1 + e + 2 = e + 3$.`,
    { hint: r`Dùng $F(0) = 3$ để tìm $C$, nhớ $e^0 = 1$.`, trap: r`Lấy $C = 3$ vì coi $e^0 = 0$, ra $e + 4$.` }),
  mc('t04', 1, r`Trong mặt phẳng $Oxy$, đường thẳng đi qua $A(1; 2)$ và vuông góc với $\Delta: 3x - 4y + 1 = 0$ có phương trình`,
    [r`$3x - 4y + 5 = 0$`, r`$4x + 3y - 10 = 0$`, r`$4x - 3y + 2 = 0$`, r`$3x + 4y - 11 = 0$`], 1,
    r`$\Delta$ có vectơ pháp tuyến $(3; -4)$. Đường vuông góc với $\Delta$ có vectơ pháp tuyến $(4; 3)$.
Phương trình: $4(x - 1) + 3(y - 2) = 0 \Leftrightarrow 4x + 3y - 10 = 0$.`,
    { hint: r`Đảo hai thành phần của vectơ pháp tuyến và đổi dấu một thành phần.`, trap: r`Đảo mà quên đổi dấu sẽ ra $4x - 3y + 2 = 0$. Cả bốn đường trong đáp án đều đi qua $A$ nên thử điểm không giúp loại được.` }),
  nu('t06', 1, r`Khoảng tứ phân vị của mẫu số liệu $3;\ 5;\ 6;\ 8;\ 9;\ 11;\ 12;\ 15;\ 18$ bằng bao nhiêu?`, 8, '8',
    r`Mẫu có $9$ giá trị, trung vị là giá trị thứ năm: $9$.
Nửa dưới $3; 5; 6; 8$ có $Q_1 = \frac{5 + 6}{2} = 5{,}5$.
Nửa trên $11; 12; 15; 18$ có $Q_3 = \frac{12 + 15}{2} = 13{,}5$.
$\Delta_Q = 13{,}5 - 5{,}5 = 8$.`,
    { hint: r`Bỏ trung vị ra trước khi chia hai nửa, vì cỡ mẫu lẻ.` }),

  // Mức 2
  mc('t02', 2, r`Có bao nhiêu giá trị nguyên của $m$ thuộc $[-10; 10]$ để hàm số $y = x^3 - 3x^2 + mx + 1$ đồng biến trên $\mathbb{R}$?`,
    ['7', '8', '13', '14'], 1,
    r`$y' = 3x^2 - 6x + m \ge 0$ với mọi $x$. Hệ số $3 > 0$ nên cần $\Delta' = 9 - 3m \le 0 \Leftrightarrow m \ge 3$.
Các giá trị nguyên: $3, 4, \dots, 10$, có $8$ số.`,
    { hint: r`Đồng biến trên $\mathbb{R}$ cho phép $y' = 0$ tại một điểm.`, trap: r`Đòi $\Delta' < 0$ làm mất $m = 3$ và ra $7$. Khi $m = 3$ thì $y' = 3(x-1)^2$, hàm vẫn đồng biến.` }),
  nu('t01', 2, r`Số dư khi chia $3^{2027}$ cho $7$ bằng bao nhiêu?`, 5, '5',
    r`Các lũy thừa của $3$ chia $7$ lần lượt dư: $3, 2, 6, 4, 5, 1$, rồi lặp lại sau $6$ bước.
$2027 = 6 \cdot 337 + 5$, nên $3^{2027}$ có cùng số dư với $3^5$, tức là $5$.`,
    { hint: r`Viết số dư của $3^1, 3^2, 3^3, \dots$ đến khi gặp $1$.` }),
  mc('t03', 2, r`Một chất điểm chuyển động thẳng với vận tốc $v(t) = t^2 - 6t + 8$ (m/s). Quãng đường chất điểm đi được trong $5$ giây đầu là`,
    [r`$\dfrac{20}{3}$ m`, r`$\dfrac{28}{3}$ m`, r`$8$ m`, r`$\dfrac{25}{3}$ m`], 1,
    r`$v(t) = (t - 2)(t - 4)$, âm trên $(2; 4)$ nên chất điểm có lúc đi lùi.
$\int_0^2 v\,dt = \frac{20}{3}$; $\int_2^4 v\,dt = -\frac{4}{3}$; $\int_4^5 v\,dt = \frac{4}{3}$.
Quãng đường $= \frac{20}{3} + \frac{4}{3} + \frac{4}{3} = \frac{28}{3}$ m.`,
    { hint: r`Tìm lúc $v(t) = 0$ trước khi lấy tích phân.`, trap: r`$\int_0^5 v\,dt = \frac{20}{3}$ là độ dời, không phải quãng đường.` }),
  tf('t04', 2, r`Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $1$. Xét các mệnh đề sau.`,
    [[r`Góc giữa hai đường thẳng $AC$ và $A'D$ bằng $60^\circ$.`, true], [r`$AC' \perp BD$.`, true], [r`Khoảng cách từ $A$ đến mặt phẳng $(A'BD)$ bằng $\dfrac{\sqrt{3}}{3}$.`, true], [r`Thể tích khối tứ diện $A'BC'D$ bằng $\dfrac{1}{6}$.`, false]],
    r`a) Đúng: $AC \parallel A'C'$, tam giác $A'C'D$ có ba cạnh đều là đường chéo mặt nên đều.
b) Đúng: $BD \perp AC$ và $BD \perp CC'$ nên $BD \perp (ACC'A')$, mặt phẳng này chứa $AC'$.
c) Đúng: $AB, AD, AA'$ đôi một vuông góc nên $\frac{1}{d^2} = 1 + 1 + 1 = 3$, $d = \frac{\sqrt{3}}{3}$.
d) Sai: tứ diện này là phần còn lại sau khi cắt bốn góc, mỗi góc $\frac{1}{6}$: $V = 1 - 4 \cdot \frac{1}{6} = \frac{1}{3}$.`,
    { hint: r`Nếu bí, đặt $A$ làm gốc tọa độ và tính bằng tọa độ.` }),
  nu('t05', 2, r`Bất phương trình $\log_{\frac{1}{2}}(x - 1) > -3$ có bao nhiêu nghiệm nguyên?`, 7, '7',
    r`Điều kiện $x > 1$. Cơ số $\frac{1}{2} < 1$ nên khi bỏ logarit phải đổi chiều: $x - 1 < \left(\frac{1}{2}\right)^{-3} = 8 \Leftrightarrow x < 9$.
Vậy $1 < x < 9$, các nghiệm nguyên $2, 3, \dots, 8$: có $7$ số.`,
    { hint: r`Cơ số nhỏ hơn $1$: chiều bất phương trình thay đổi ra sao?`, trap: r`Quên điều kiện $x > 1$ thì có vô số nghiệm nguyên; quên đổi chiều thì ra $x > 9$.` }),
  dr('t06', 2, r`Nhà máy có hai máy. Máy I làm $60\%$ số sản phẩm với tỉ lệ lỗi $2\%$; máy II làm $40\%$ với tỉ lệ lỗi $3\%$. Lấy ngẫu nhiên một sản phẩm. Kéo giá trị đúng vào từng ô.`,
    ['0,024', '0,025', '0,05', '0,5', '0,6'],
    [[r`Xác suất sản phẩm bị lỗi`, '0,024'], [r`Biết sản phẩm bị lỗi, xác suất nó do máy I làm`, '0,5']],
    r`$P(\text{lỗi}) = 0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}03 = 0{,}012 + 0{,}012 = 0{,}024$.
$P(\text{I} \mid \text{lỗi}) = \dfrac{0{,}012}{0{,}024} = 0{,}5$.
Máy I lỗi ít hơn nhưng làm nhiều hơn, nên hai máy góp số lỗi bằng nhau.`,
    { hint: r`Tưởng tượng $1000$ sản phẩm: mỗi máy có bao nhiêu cái lỗi?`, trap: r`$\frac{2\% + 3\%}{2} = 0{,}025$ bỏ qua việc hai máy làm số lượng khác nhau.` }),
  mu('t02', 2, r`Hình vẽ là đồ thị của **đạo hàm** $y = f'(x)$. Chọn **tất cả** khẳng định đúng về hàm số $f(x)$.`,
    [r`$f$ nghịch biến trên $(-\infty; -1)$.`, r`$f$ đạt cực tiểu tại $x = -1$.`, r`$f$ đạt cực trị tại $x = 2$.`, r`$f$ có đúng một điểm cực trị.`], [0, 1, 3],
    r`Trên hình, $f'(x) < 0$ khi $x < -1$ và $f'(x) \ge 0$ khi $x > -1$.
Tại $x = -1$, $f'$ đổi dấu từ âm sang dương nên $f$ đạt cực tiểu.
Tại $x = 2$, đồ thị $f'$ chỉ chạm trục hoành rồi đi lên lại, $f'$ không đổi dấu nên không có cực trị.
Vậy A, B, D đúng.`,
    { figure: { kind: 'curve', x: [-2.2, 3.4], y: [-4, 6], poly: [1, -3, 0, 4], points: [{ x: -1, y: 0 }, { x: 2, y: 0 }], label: 'Đồ thị đạo hàm f′(x)' }, hint: r`Đây là đồ thị $f'$: nhìn phần nằm trên hay dưới trục hoành, đừng nhìn chỗ lên xuống.`, trap: r`$f'(2) = 0$ chưa đủ để có cực trị. Phải kiểm tra $f'$ có đổi dấu không.` }),
  nu('t04', 2, r`Hình nón có bán kính đáy $3$ và đường sinh $5$. Cắt hình nón bởi mặt phẳng đi qua trung điểm đường cao và song song với đáy. Thể tích phần khối nằm giữa mặt cắt và đáy bằng bao nhiêu lần $\pi$?`, 10.5, '21/2',
    r`Đường cao $h = \sqrt{5^2 - 3^2} = 4$, thể tích cả khối: $\frac{1}{3}\pi \cdot 9 \cdot 4 = 12\pi$.
Khối nón nhỏ phía trên đồng dạng tỉ số $\frac{1}{2}$ nên thể tích bằng $\frac{1}{8} \cdot 12\pi = 1{,}5\pi$.
Phần còn lại: $12\pi - 1{,}5\pi = 10{,}5\pi$.`,
    { hint: r`Tỉ số độ dài $\frac{1}{2}$ thì tỉ số thể tích là bao nhiêu?`, trap: r`Trừ $\frac{1}{2}$ hoặc $\frac{1}{4}$ thể tích. Thể tích tỉ lệ với lập phương của độ dài.` }),
  mu('t01', 2, r`Với $n$ là số nguyên dương, chọn **tất cả** khẳng định đúng.`,
    [r`$n^3 - n$ luôn chia hết cho $6$.`, r`$n^2 + n + 1$ luôn là số lẻ.`, r`Nếu $n^2$ chia hết cho $12$ thì $n$ chia hết cho $12$.`, r`Tích của bốn số nguyên dương liên tiếp luôn chia hết cho $24$.`], [0, 1, 3],
    r`A đúng: $n^3 - n = (n-1)n(n+1)$, ba số liên tiếp luôn có một số chẵn và một số chia hết cho $3$.
B đúng: $n(n+1)$ chẵn nên cộng $1$ thành lẻ.
C sai: $n = 6$ có $n^2 = 36$ chia hết cho $12$ nhưng $6$ thì không.
D đúng: trong bốn số liên tiếp có một số chia hết cho $4$, một số chẵn khác và một số chia hết cho $3$.`,
    { hint: r`Mệnh đề "luôn đúng" chỉ cần một phản ví dụ để bác bỏ. Thử $n = 6$.` }),
  nu('t03', 2, r`Diện tích hình phẳng giới hạn bởi hai đồ thị $y = x^2 - 2x$ và $y = 4 - x^2$ bằng bao nhiêu?`, 9, '9',
    r`Giao điểm: $x^2 - 2x = 4 - x^2 \Leftrightarrow 2x^2 - 2x - 4 = 0 \Leftrightarrow x = -1$ hoặc $x = 2$.
Trên $[-1; 2]$: $S = \int_{-1}^{2} (4 + 2x - 2x^2)\,dx = \left[4x + x^2 - \frac{2x^3}{3}\right]_{-1}^{2} = \frac{20}{3} - \left(-\frac{7}{3}\right) = 9$.
Kiểm tra nhanh: $\frac{|a|(x_2 - x_1)^3}{6} = \frac{2 \cdot 27}{6} = 9$.`,
    { hint: r`Tìm hai hoành độ giao điểm, rồi lấy hàm trên trừ hàm dưới.` }),
  mc('t05', 2, r`Độ sâu mực nước tại một bến cảng lúc $t$ giờ $(0 \le t < 24)$ là $h(t) = 12 + 3\cos\left(\dfrac{\pi t}{6} + \dfrac{\pi}{3}\right)$ mét. Lần đầu tiên trong ngày mực nước đạt cao nhất vào lúc`,
    ['4 giờ', '8 giờ', '10 giờ', '12 giờ'], 2,
    r`Mực nước cao nhất khi $\cos = 1$: $\frac{\pi t}{6} + \frac{\pi}{3} = k2\pi \Leftrightarrow t = 12k - 2$.
Với $0 \le t < 24$, giá trị nhỏ nhất ứng với $k = 1$: $t = 10$ giờ.`,
    { hint: r`Cho góc bằng $k2\pi$ rồi chọn $k$ để $t$ nằm trong ngày.`, trap: r`$t = 4$ cho $\cos \pi = -1$: đó là lúc nước **thấp** nhất.` }),
  tf('t06', 2, r`Thời gian tự học mỗi ngày của $40$ học sinh được ghi trong bảng. Xét các mệnh đề sau.`,
    [[r`Số trung bình của mẫu ghép nhóm là $4{,}2$ giờ.`, true], [r`Nhóm chứa trung vị là $[2; 4)$.`, false], [r`Nhóm chứa mốt là $[4; 6)$.`, true], [r`Khoảng biến thiên của mẫu ghép nhóm bằng $8$ giờ.`, true]],
    r`a) Đúng: $\bar{x} = \frac{6 \cdot 1 + 12 \cdot 3 + 14 \cdot 5 + 8 \cdot 7}{40} = \frac{168}{40} = 4{,}2$.
b) Sai: $6 + 12 = 18 < 20$ nên trung vị rơi vào nhóm $[4; 6)$.
c) Đúng: nhóm này có tần số lớn nhất, $14$.
d) Đúng: $8 - 0 = 8$.`,
    { table: { headers: ['Thời gian (giờ)', '[0; 2)', '[2; 4)', '[4; 6)', '[6; 8)'], rows: [['Số học sinh', '6', '12', '14', '8']] }, hint: r`Với trung vị: cộng dồn tần số đến khi vượt $\frac{n}{2} = 20$.` }),

  // Mức 3
  nu('t02', 3, r`Người ta làm một chiếc thùng không nắp, đáy hình vuông, thể tích $32\text{ dm}^3$. Diện tích vật liệu ít nhất cần dùng (bỏ qua mối ghép) là bao nhiêu $\text{dm}^2$?`, 48, '48',
    r`Gọi cạnh đáy là $x$, chiều cao $h = \frac{32}{x^2}$. Diện tích vật liệu: $S = x^2 + 4xh = x^2 + \frac{128}{x}$.
$S' = 2x - \frac{128}{x^2} = 0 \Leftrightarrow x^3 = 64 \Leftrightarrow x = 4$.
$S(4) = 16 + 32 = 48$. Vì $S' < 0$ khi $x < 4$ và $S' > 0$ khi $x > 4$, đây là giá trị nhỏ nhất.`,
    { hint: r`Dùng thể tích để khử chiều cao, còn lại hàm một biến theo cạnh đáy.`, trap: r`Tính cả nắp ($2x^2$) sẽ ra kết quả khác. Đề nói thùng **không nắp**.` }),
  mc('t02', 3, r`Cho hàm số $f(x)$ có đạo hàm $f'(x) = (x - 1)(x - 3)$ với mọi $x \in \mathbb{R}$. Hàm số $g(x) = f(x^2 - 1)$ có bao nhiêu điểm cực trị?`,
    ['3', '4', '5', '6'], 2,
    r`$g'(x) = 2x \cdot f'(x^2 - 1) = 2x(x^2 - 2)(x^2 - 4)$.
Nghiệm: $x = 0$, $x = \pm\sqrt{2}$, $x = \pm 2$. Cả năm nghiệm đều đơn nên $g'$ đổi dấu qua mỗi nghiệm. Có $5$ điểm cực trị.`,
    { hint: r`Đạo hàm hàm hợp: $g'(x) = (x^2 - 1)' \cdot f'(x^2 - 1)$.`, trap: r`Quên thừa số $2x$ nên bỏ sót $x = 0$ và chọn $4$.` }),
  nu('t01', 3, r`Có bao nhiêu cặp số nguyên dương $(x; y)$ thỏa mãn $\dfrac{1}{x} + \dfrac{1}{y} = \dfrac{1}{6}$?`, 9, '9',
    r`Quy đồng: $6x + 6y = xy \Leftrightarrow (x - 6)(y - 6) = 36$.
Vì $\frac{1}{x} < \frac{1}{6}$ nên $x > 6$, tương tự $y > 6$, do đó $x - 6$ là một ước dương của $36$.
$36 = 2^2 \cdot 3^2$ có $3 \cdot 3 = 9$ ước dương, mỗi ước cho đúng một cặp.`,
    { hint: r`Biến đổi về dạng tích: cộng $36$ vào hai vế của $xy - 6x - 6y = 0$.`, trap: r`Chỉ đếm $5$ cặp vì coi $(x; y)$ và $(y; x)$ là một. Đề hỏi cặp có thứ tự.` }),
  nu('t04', 3, r`Trong không gian $Oxyz$, cho $A(1; 2; 3)$, $B(4; 6; 9)$ và điểm $M$ thay đổi trên mặt phẳng $(Oxy)$. Giá trị nhỏ nhất của $MA + MB$ bằng bao nhiêu?`, 13, '13',
    r`$A$ và $B$ có cao độ cùng dương nên nằm cùng phía với $(Oxy)$. Lấy $A'(1; 2; -3)$ đối xứng với $A$ qua $(Oxy)$, khi đó $MA = MA'$.
$MA + MB = MA' + MB \ge A'B = \sqrt{3^2 + 4^2 + 12^2} = 13$.
Dấu bằng khi $M$ là giao điểm của $A'B$ với $(Oxy)$.`,
    { hint: r`Hai điểm cùng phía thì đường thẳng $AB$ không giúp được. Hãy "gấp" một điểm sang phía kia.`, trap: r`Lấy $AB = \sqrt{61}$. Độ dài này không đạt được vì đoạn $AB$ không cắt $(Oxy)$.` }),
  mc('t06', 3, r`Chọn ngẫu nhiên ba đỉnh của một đa giác đều $12$ cạnh. Xác suất để ba đỉnh đó tạo thành tam giác vuông là`,
    [r`$\dfrac{3}{11}$`, r`$\dfrac{1}{11}$`, r`$\dfrac{6}{11}$`, r`$\dfrac{3}{22}$`], 0,
    r`Tam giác nội tiếp đường tròn là tam giác vuông khi có một cạnh là đường kính.
Đa giác có $6$ đường kính, mỗi đường kính ghép với một trong $10$ đỉnh còn lại: $60$ tam giác vuông.
$P = \frac{60}{C_{12}^3} = \frac{60}{220} = \frac{3}{11}$.`,
    { hint: r`Các đỉnh cùng nằm trên một đường tròn. Khi nào góc nội tiếp bằng $90^\circ$?`, trap: r`Đếm $12$ đường kính (mỗi đường hai lần) sẽ ra $\frac{6}{11}$.` }),
  mc('t05', 3, r`Đầu mỗi tháng, một người gửi vào ngân hàng $5$ triệu đồng với lãi suất $0{,}5\%$ mỗi tháng, lãi nhập gốc hằng tháng. Hỏi sau ít nhất bao nhiêu tháng, tính đến cuối tháng đó, tổng số tiền vượt $150$ triệu đồng?`,
    ['27 tháng', '28 tháng', '29 tháng', '30 tháng'], 1,
    r`Khoản gửi đầu tiên sinh lãi $n$ lần, khoản cuối sinh lãi $1$ lần:
$S_n = 5(1{,}005 + 1{,}005^2 + \dots + 1{,}005^n) = 5 \cdot 1{,}005 \cdot \dfrac{1{,}005^n - 1}{0{,}005} = 1005(1{,}005^n - 1)$.
$S_n > 150 \Leftrightarrow 1{,}005^n > 1{,}14925 \Leftrightarrow n > \dfrac{\ln 1{,}14925}{\ln 1{,}005} \approx 27{,}9$. Vậy $n = 28$.`,
    { hint: r`Viết tổng của từng khoản gửi, đó là tổng một cấp số nhân.`, trap: r`$150 : 5 = 30$ bỏ qua tiền lãi.` }),
  nu('t03', 3, r`Một vật thể có đáy là hình tròn bán kính $3$. Mọi mặt phẳng vuông góc với một đường kính cố định của đáy đều cắt vật thể theo thiết diện là hình vuông có một cạnh nằm trên đáy. Thể tích vật thể bằng bao nhiêu?`, 144, '144',
    r`Đặt đường kính cố định trên trục $Ox$, tâm tại gốc. Tại hoành độ $x$, dây cung vuông góc có độ dài $2\sqrt{9 - x^2}$, đó là cạnh hình vuông.
Diện tích thiết diện: $S(x) = 4(9 - x^2)$.
$V = \int_{-3}^{3} 4(9 - x^2)\,dx = 4 \cdot 36 = 144$.`,
    { hint: r`$V = \int S(x)\,dx$. Cạnh hình vuông tại vị trí $x$ dài bao nhiêu?`, trap: r`Lấy cạnh là $\sqrt{9 - x^2}$ (nửa dây cung) sẽ ra $36$.` }),
  dr('t04', 3, r`Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA$ vuông góc với đáy và $SA = 2$. Gọi $O$ là tâm của đáy. Kéo giá trị đúng vào từng ô.`,
    [r`$\sqrt{2}$`, r`$\dfrac{\sqrt{2}}{2}$`, r`$2$`, r`$30^\circ$`, r`$45^\circ$`, r`$60^\circ$`],
    [[r`Khoảng cách từ $A$ đến $(SBC)$`, r`$\sqrt{2}$`], [r`Khoảng cách từ $O$ đến $(SBC)$`, r`$\dfrac{\sqrt{2}}{2}$`], [r`Góc giữa $(SBC)$ và mặt đáy`, r`$45^\circ$`]],
    r`$BC \perp AB$ và $BC \perp SA$ nên $BC \perp (SAB)$. Kẻ $AH \perp SB$ thì $AH \perp (SBC)$.
Tam giác $SAB$ vuông cân tại $A$, cạnh góc vuông $2$: $AH = \frac{2 \cdot 2}{2\sqrt{2}} = \sqrt{2}$.
$AC$ cắt $(SBC)$ tại $C$ và $CO = \frac{1}{2}CA$ nên khoảng cách từ $O$ bằng một nửa: $\frac{\sqrt{2}}{2}$.
Góc giữa $(SBC)$ và đáy là $\widehat{SBA} = 45^\circ$.`,
    { hint: r`Tính khoảng cách từ chân đường cao $A$ trước, rồi suy ra từ $O$ bằng tỉ số.` }),
  nu('t06', 3, r`Từ các chữ số $0, 1, 2, 3, 4, 5$ lập được bao nhiêu số tự nhiên có $5$ chữ số đôi một khác nhau và chia hết cho $5$?`, 216, '216',
    r`Chia trường hợp theo chữ số tận cùng.
Tận cùng $0$: bốn vị trí còn lại xếp từ $5$ chữ số: $5 \cdot 4 \cdot 3 \cdot 2 = 120$.
Tận cùng $5$: chữ số đầu khác $0$ và khác $5$: $4$ cách; ba vị trí giữa: $4 \cdot 3 \cdot 2 = 24$ cách. Có $96$ số.
Tổng: $120 + 96 = 216$.`,
    { hint: r`Tận cùng $0$ và tận cùng $5$ có số cách chọn chữ số đầu khác nhau.`, trap: r`Nhân đôi $120$ thành $240$, quên rằng khi tận cùng là $5$ thì chữ số đầu không được bằng $0$.` }),
  tf('t01', 3, r`Trong ba bạn An, Bình, Chi, mỗi bạn hoặc luôn nói thật hoặc luôn nói dối.
An: "Bình nói dối." Bình: "Chi nói dối." Chi: "An và Bình đều nói dối."
Xét các mệnh đề sau.`,
    [[r`An nói dối.`, true], [r`Bình nói thật.`, true], [r`Có đúng hai bạn nói thật.`, false], [r`Chi nói thật.`, false]],
    r`Giả sử An nói thật. Khi đó Bình nói dối, suy ra Chi nói thật, tức An nói dối: mâu thuẫn.
Vậy An nói dối, suy ra Bình nói thật, suy ra Chi nói dối. Kiểm tra: Chi nói "cả An và Bình đều nói dối" là câu sai, khớp với việc Chi nói dối.
Chỉ có Bình nói thật.`,
    { hint: r`Giả sử An nói thật rồi lần theo đến khi gặp mâu thuẫn hoặc khớp hết.` }),
  mu('t02', 3, r`Cho hàm số $y = |x^2 - 4x + 3|$. Chọn **tất cả** khẳng định đúng.`,
    [r`Hàm số có $3$ điểm cực trị.`, r`Hàm số đồng biến trên $(2; +\infty)$.`, r`Phương trình $|x^2 - 4x + 3| = 1$ có đúng $3$ nghiệm.`, r`Giá trị lớn nhất của hàm số trên $\mathbb{R}$ bằng $1$.`], [0, 2],
    r`Parabol $y = x^2 - 4x + 3$ có đỉnh $(2; -1)$, cắt $Ox$ tại $1$ và $3$. Lật phần âm lên trên ta được đồ thị có đáy tại $x = 1, x = 3$ và đỉnh $(2; 1)$.
A đúng: cực trị tại $1, 2, 3$.
B sai: trên $(2; 3)$ hàm giảm từ $1$ về $0$.
C đúng: đường $y = 1$ cắt hai nhánh ngoài và tiếp xúc tại $x = 2$.
D sai: $y \to +\infty$; giá trị $1$ chỉ là cực đại.`,
    { hint: r`Vẽ parabol rồi lật phần nằm dưới trục hoành lên.` }),
  mc('t05', 3, r`Cho dãy số $u_1 = 1$, $u_{n+1} = 2u_n + 3$. Số hạng đầu tiên lớn hơn $1000$ là`,
    [r`$u_8$`, r`$u_9$`, r`$u_{10}$`, r`$u_{11}$`], 1,
    r`Cộng $3$ vào hai vế: $u_{n+1} + 3 = 2(u_n + 3)$, nên $u_n + 3$ là cấp số nhân công bội $2$, số hạng đầu $4$.
$u_n = 4 \cdot 2^{n-1} - 3 = 2^{n+1} - 3$.
$2^{n+1} > 1003 \Rightarrow n + 1 \ge 10 \Rightarrow n = 9$, khi đó $u_9 = 1021$.`,
    { hint: r`Thêm một hằng số vào hai vế để biến dãy thành cấp số nhân.`, trap: r`$2^{10} = 1024$ ứng với $n + 1 = 10$, không phải $n = 10$.` }),
];

// ───────────── TƯ DUY ĐỌC HIỂU (2 văn bản, 20 câu) ─────────────
const reading = [
  {
    title: 'La bàn trong mắt chim',
    topic: 'Khoa học tự nhiên',
    paragraphs: [
      'Cuối tháng Chín, khi rừng ở Bắc Âu bắt đầu thưa lá, những con chim cổ đỏ nặng chưa đến hai mươi gam rời tổ và bay về phía nam. Chúng bay chủ yếu vào ban đêm. Nhiều con mới nở trong năm, chưa từng đi đường này và cũng không có chim bố mẹ dẫn lối. Vậy mà phần lớn đến đúng vùng trú đông cách đó hàng nghìn cây số. Trong nhiều thập kỉ, câu hỏi "chúng nhìn vào đâu để biết hướng" đã chia giới nghiên cứu thành các nhóm bảo vệ những lời giải khác nhau.',
      'Lời giải đầu tiên tìm lên bầu trời. Trong thập niên 1960, nhà sinh học Stephen Emlen đưa chim sẻ chàm vào nhà chiếu hình vũ trụ. Mỗi con được đặt trong một chiếc phễu giấy, dưới đáy có miếng mực: chim muốn bay về hướng nào thì nhảy lên thành phễu phía ấy và để lại vết chân. Khi bầu trời giả được xoay đi, vết chân cũng xoay theo. Chim đọc được các vì sao, cụ thể là vùng trời gần như đứng yên quanh cực bắc. Nhưng phát hiện này không khép lại câu chuyện, bởi những đêm nhiều mây chim vẫn lên đường.',
      'Hai vợ chồng nhà nghiên cứu Wolfgang và Roswitha Wiltschko thử một hướng khác. Họ nhốt chim cổ đỏ trong phòng kín, không cửa sổ, rồi dùng cuộn dây điện để thay đổi từ trường quanh lồng. Khi hướng bắc từ bị xoay, hướng nhảy của chim xoay theo. Chim có la bàn từ. Điều kì lạ nằm ở chi tiết tiếp theo: nếu chỉ đảo cực từ mà giữ nguyên độ nghiêng của đường sức so với mặt đất, chim không nhận ra khác biệt nào. La bàn của chúng không phân biệt bắc với nam như kim nam châm, mà phân biệt phía đường sức chúi xuống đất với phía đường sức ngẩng lên. Nói cách khác, chim biết đâu là "về phía cực" và đâu là "về phía xích đạo".',
      'Một manh mối nữa đến từ ánh sáng. Dưới ánh sáng xanh lam hoặc xanh lục, chim định hướng tốt; dưới ánh sáng đỏ, chúng nhảy loạn. Một chiếc la bàn bằng khoáng vật từ tính, nếu có, chẳng có lí do gì để quan tâm đến màu đèn. Vì vậy nhiều nhà khoa học cho rằng cảm nhận từ trường của chim gắn với thị giác. Ứng viên sáng giá là cryptochrome, một loại protein trong võng mạc. Khi hấp thụ ánh sáng xanh, protein này tạo ra một cặp phân tử có electron độc thân, và phản ứng hoá học tiếp theo của cặp ấy nhạy với hướng của từ trường. Nếu giả thuyết đúng, chim có thể "thấy" từ trường như một lớp sáng tối phủ lên cảnh vật.',
      'Giả thuyết đẹp chưa phải là bằng chứng. Cho đến nay, phần lớn thí nghiệm về cryptochrome được tiến hành trên protein tách riêng trong ống nghiệm, nơi từ trường dùng để thử thường mạnh hơn từ trường Trái Đất nhiều lần. Chưa ai ghi được tín hiệu thần kinh hoàn chỉnh chạy từ protein ấy đến vùng não ra quyết định bay. Một số nhà nghiên cứu vẫn cho rằng chim có thêm một cảm biến khác, có thể nằm ở mỏ, dùng để đo độ mạnh của từ trường chứ không phải hướng. Hai cơ chế này không loại trừ nhau: một bên giống la bàn, bên kia giống bản đồ.',
      'Câu chuyện có một nhánh rẽ bất ngờ ở thành phố Oldenburg, nước Đức. Suốt nhiều năm, chim cổ đỏ nhốt trong các căn nhà gỗ ở khuôn viên trường đại học không chịu định hướng, dù thí nghiệm lặp lại đúng quy trình cũ. Nhóm nghiên cứu thử bọc nhà gỗ bằng những tấm nhôm nối đất. Lớp bọc này không chặn từ trường Trái Đất nhưng chặn được nhiễu điện từ tần số thấp phát ra từ thiết bị điện trong thành phố. Chim lập tức định hướng trở lại. Khi tháo dây nối đất, chúng lại rối. Kết quả công bố năm 2014 cho thấy thứ nhiễu yếu hơn nhiều so với ngưỡng an toàn dành cho con người vẫn đủ làm hỏng la bàn của một con chim.',
      'Nhìn lại, điều đáng học ở đây có lẽ không chỉ là chuyện chim. Mỗi nhóm nghiên cứu đều đúng một phần: chim dùng sao khi trời quang, dùng từ trường khi trời mây, và hiệu chỉnh cái này bằng cái kia lúc hoàng hôn. Câu hỏi "chim dùng la bàn nào" hoá ra đặt sai, vì nó ngầm cho rằng chỉ có một. Khi các thí nghiệm tốt cho kết quả tưởng như chống nhau, đôi khi thứ cần sửa không phải là thí nghiệm mà là câu hỏi.',
    ],
    questions: [
      mc('dh02', 2, 'Ý nào nêu đúng nhất luận điểm chính của cả văn bản?',
        ['Chim di cư định hướng nhờ sao, còn la bàn từ chỉ là giả thuyết chưa có bằng chứng.', 'Chim di cư kết hợp nhiều nguồn định hướng, và hiểu được điều đó đòi hỏi đặt lại câu hỏi ban đầu.', 'Nhiễu điện từ ở thành phố là nguyên nhân chính khiến chim di cư lạc đường.', 'Protein cryptochrome đã được chứng minh là cơ quan cảm nhận từ trường của chim.'], 1,
        'Các đoạn [2], [3], [4] lần lượt đưa ra sao, từ trường, ánh sáng; đoạn [7] gộp lại: chim dùng nhiều la bàn và câu hỏi "dùng la bàn nào" đặt sai. Phương án A trái với đoạn [3]. Phương án C phóng đại đoạn [6]. Phương án D trái với đoạn [5].',
        { hint: 'Luận điểm chính phải bao được cả đoạn cuối, nơi tác giả nhìn lại.', trap: 'A, C, D đều lấy một chi tiết có thật trong bài rồi nói quá lên thành ý chính.' }),
      tx('dh01', 1, 'Điền một từ hoặc cụm từ lấy nguyên văn từ đoạn [2]: Trong thí nghiệm của Emlen, hướng chim muốn bay được suy ra từ những ……… mà chim để lại trên thành phễu.', ['vết chân'],
        'Đoạn [2]: chim nhảy lên thành phễu phía ấy "và để lại vết chân".', { hint: 'Tìm chi tiết miếng mực dưới đáy phễu dùng để làm gì.' }),
      mc('dh01', 1, 'Chi tiết nào cho thấy la bàn sao không thể là cách định hướng duy nhất của chim?',
        ['Chim non chưa từng bay đường này.', 'Vết chân xoay theo bầu trời giả.', 'Những đêm nhiều mây chim vẫn lên đường.', 'Vùng trời quanh cực bắc gần như đứng yên.'], 2,
        'Câu cuối đoạn [2] nêu lí do phát hiện về sao "không khép lại câu chuyện": trời nhiều mây không thấy sao mà chim vẫn bay.', { hint: 'Tìm câu có từ "nhưng" ở cuối đoạn [2].' }),
      tf('dh01', 2, 'Dựa vào đoạn [3], xét tính đúng, sai của các nhận định sau.',
        [['La bàn từ của chim hoạt động giống hệt kim nam châm.', false], ['Nếu chỉ đảo cực từ mà giữ nguyên độ nghiêng của đường sức, hướng nhảy của chim không đổi.', true], ['Chim phân biệt được phía cực và phía xích đạo.', true]],
        'a) Sai: la bàn của chim "không phân biệt bắc với nam như kim nam châm".\nb) Đúng: chim "không nhận ra khác biệt nào".\nc) Đúng: câu cuối đoạn nêu trực tiếp.', { hint: 'Đọc chậm câu bắt đầu bằng "Điều kì lạ nằm ở chi tiết tiếp theo".' }),
      mc('dh02', 3, 'Trong đoạn [4], tác giả nhắc đến "chiếc la bàn bằng khoáng vật từ tính" nhằm mục đích gì?',
        ['Khẳng định chim có khoáng vật từ tính trong mắt.', 'Giới thiệu một thiết bị dùng trong thí nghiệm ánh sáng.', 'Cho thấy vì sao ảnh hưởng của màu đèn gợi ý cơ chế gắn với thị giác.', 'Bác bỏ hoàn toàn khả năng chim có cảm biến ở mỏ.'], 2,
        'Đây là lập luận loại trừ: nếu la bàn là khoáng vật thì màu đèn không ảnh hưởng; thực tế màu đèn có ảnh hưởng, nên cơ chế nhiều khả năng dính tới thị giác. Đoạn [5] vẫn để ngỏ cảm biến ở mỏ nên D sai.', { hint: 'Hỏi: nếu bỏ câu này đi, lập luận của đoạn mất mắt xích nào?' }),
      mc('dh01', 2, 'Theo đoạn [5], vì sao giả thuyết cryptochrome chưa được coi là đã chứng minh?',
        ['Vì protein này không có trong võng mạc của chim.', 'Vì chim vẫn bay được dưới ánh sáng đỏ.', 'Vì thí nghiệm chủ yếu làm trên protein tách riêng, và đường tín hiệu đến não chưa được ghi lại đầy đủ.', 'Vì từ trường Trái Đất mạnh hơn từ trường dùng trong ống nghiệm.'], 2,
        'Đoạn [5] nêu hai chỗ hổng: thí nghiệm trong ống nghiệm với từ trường mạnh, và chưa ghi được tín hiệu thần kinh hoàn chỉnh. D nói ngược với văn bản.', { trap: 'D dùng đúng từ khoá nhưng đảo chiều so sánh "mạnh hơn".' }),
      dr('dh02', 2, 'Hoàn thành tóm tắt về hai cơ chế trong đoạn [5] bằng cách kéo từ thích hợp vào chỗ trống.',
        ['la bàn', 'bản đồ', 'hướng', 'độ mạnh', 'màu sắc'],
        [['Cảm biến ở mắt cho biết … của từ trường', 'hướng'], ['Cảm biến ở mỏ, nếu có, đo … của từ trường', 'độ mạnh'], ['Vì vậy cảm biến ở mỏ được ví với một tấm …', 'bản đồ']],
        'Đoạn [5]: cảm biến ở mỏ "dùng để đo độ mạnh của từ trường chứ không phải hướng"; "một bên giống la bàn, bên kia giống bản đồ". Đo hướng ứng với la bàn, đo độ mạnh ứng với bản đồ.', { hint: 'Ghép cặp: hướng với la bàn, độ mạnh với vị trí trên bản đồ.' }),
      mc('dh02', 3, 'Việc tháo dây nối đất và thấy chim rối trở lại có vai trò gì trong thí nghiệm ở Oldenburg?',
        ['Chứng minh tấm nhôm chặn được từ trường Trái Đất.', 'Cho thấy chim đã quen với lồng nên không cần la bàn.', 'Kiểm tra xem chim có mệt sau nhiều lần thử không.', 'Củng cố kết luận rằng chính việc chặn nhiễu, chứ không phải bản thân tấm nhôm, làm chim định hướng lại.'], 3,
        'Tấm nhôm vẫn còn, chỉ khác là không nối đất nên không chặn nhiễu. Kết quả đổi theo dây nối đất, vậy yếu tố quyết định là việc chặn nhiễu. Đây là một phép đối chứng.', { hint: 'Hai lần thử giống nhau ở điểm nào và chỉ khác ở điểm nào?' }),
      mu('dh02', 3, 'Chọn **tất cả** nhận định có thể suy ra từ đoạn [6].',
        ['Các thí nghiệm thất bại trước đó có thể do môi trường chứ không do quy trình sai.', 'Nhiễu vô hại với con người chưa chắc vô hại với loài khác.', 'Mọi thành phố đều làm chim di cư chết hàng loạt.', 'Tấm nhôm nối đất không làm mất từ trường Trái Đất trong nhà gỗ.'], [0, 1, 3],
        'A: quy trình lặp lại đúng nhưng chỉ khi chặn nhiễu mới thành công. B: nhiễu yếu hơn ngưỡng an toàn cho người vẫn làm hỏng la bàn của chim. D: đoạn văn nêu trực tiếp. C không có căn cứ: văn bản chỉ nói về định hướng của chim ở một địa điểm.', { trap: 'C nghe hợp với cảm xúc của bài nhưng văn bản không nói gì về chim chết hay về mọi thành phố.' }),
      mc('dh02', 3, 'Câu cuối văn bản hàm ý điều gì về cách làm khoa học?',
        ['Thí nghiệm cho kết quả trái nhau thì ít nhất một thí nghiệm đã làm sai.', 'Kết quả mâu thuẫn có thể là dấu hiệu cho thấy giả định trong câu hỏi cần được xem lại.', 'Nhà khoa học nên tránh những câu hỏi có nhiều lời giải.', 'Câu hỏi quan trọng hơn bằng chứng.'], 1,
        '"Thứ cần sửa không phải là thí nghiệm mà là câu hỏi": giả định "chỉ có một la bàn" nằm trong câu hỏi mới là chỗ sai. A trái ngược với ý này; C và D không được nêu.', { hint: 'Xem câu ngay trước: câu hỏi "ngầm cho rằng" điều gì?' }),
    ],
  },
  {
    title: 'Con đường làm chậm cả thành phố',
    topic: 'Kinh tế – xã hội',
    paragraphs: [
      'Khi một con đường tắc, phản ứng tự nhiên là mở rộng nó. Lập luận nghe rất chắc: cùng số xe ấy, thêm chỗ đi thì xe chạy nhanh hơn. Chính quyền nhiều nơi đã chi những khoản tiền khổng lồ theo lập luận này. Rồi vài năm sau, con đường rộng gấp đôi lại tắc y như cũ. Người ta thường đổ cho dân số tăng hay quy hoạch kém. Nhưng có một lời giải thích khác khó chịu hơn: chính việc mở đường đã tạo ra phần lớn số xe mới.',
      'Các nhà kinh tế gọi hiện tượng đó là nhu cầu phát sinh. Hãy hình dung thời gian đi đường như một mức giá. Khi đường tắc, giá cao, nhiều người chọn cách tránh trả giá: đi sớm hơn, đi xe buýt, gộp hai chuyến thành một, hoặc ở nhà. Đường vừa thông, giá giảm, những chuyến đi từng bị nén lại lập tức bung ra. Người đi xe buýt chuyển sang ô tô. Gia đình đang tính mua nhà thấy vùng ngoại ô bỗng gần hơn. Mỗi quyết định riêng lẻ đều hợp lí, nhưng cộng lại chúng lấp đầy khoảng trống vừa được tạo ra.',
      'Nhu cầu phát sinh nói rằng đường mới có thể vô ích. Năm 1968, nhà toán học Đức Dietrich Braess chứng minh một điều lạ hơn: đường mới có thể gây hại, kể cả khi số xe không tăng thêm chiếc nào. Ví dụ của ông có thể kể lại như sau. Có 4.000 xe cần đi từ A đến B, qua một trong hai tuyến. Mỗi tuyến gồm một đoạn cầu hẹp, mất số phút bằng số xe chia cho 100, và một đoạn đường vòng rộng rãi, luôn mất 45 phút. Hai tuyến như nhau nên xe chia đều, mỗi tuyến 2.000 chiếc. Ai cũng mất 20 phút qua cầu và 45 phút đường vòng, tổng cộng 65 phút.',
      'Bây giờ thành phố xây một đường nối cực nhanh giữa hai tuyến, coi như không mất thời gian, cho phép xe đi qua cầu thứ nhất, rẽ sang, rồi đi tiếp cầu thứ hai mà bỏ được cả hai đoạn đường vòng. Với từng tài xế, đi cầu không bao giờ tệ hơn đường vòng: dù tất cả 4.000 xe dồn vào, qua cầu cũng chỉ mất 40 phút, vẫn ít hơn 45. Thế là ai cũng chọn đi hai cầu. Kết quả, mỗi người mất 40 cộng 40, tức 80 phút. Con đường mới làm mọi người chậm thêm 15 phút, và không ai có thể tự mình cải thiện tình hình: một người quay lại tuyến cũ sẽ mất 85 phút.',
      'Nghịch lí nằm ở chỗ lợi ích của từng người và lợi ích chung tách khỏi nhau. Mỗi tài xế thêm vào cây cầu làm chậm tất cả những người phía sau một chút, nhưng không ai tính phần chậm mà mình gây ra cho người khác. Khi mọi lựa chọn đều hợp lí với người chọn mà kết quả chung lại tệ đi, lỗi không nằm ở đạo đức của người lái xe. Lỗi nằm ở cách sắp đặt các lựa chọn.',
      'Nếu thêm đường có thể gây hại thì bớt đường có thể có lợi. Ở Seoul, một tuyến đường trên cao từng chở hơn một trăm nghìn lượt xe mỗi ngày, che kín dòng suối Cheonggyecheon chảy qua trung tâm. Từ năm 2003, thành phố dỡ bỏ tuyến đường ấy và khôi phục dòng suối, hoàn thành năm 2005. Nhiều người dự đoán giao thông sẽ tê liệt. Điều đó không xảy ra. Một phần lượng xe chuyển sang tàu điện ngầm và xe buýt vốn được tăng cường cùng lúc, một phần phân tán sang giờ khác, và một phần đơn giản là biến mất.',
      'Câu chuyện Seoul không có nghĩa là cứ phá đường thì hết tắc. Thành phố ấy đã chuẩn bị phương tiện thay thế trước khi dỡ đường, và một ví dụ thành công không đủ để thành quy luật. Ở những vùng còn thiếu kết nối cơ bản, một con đường mới vẫn mang lại trường học, chợ và bệnh viện. Điều hai câu chuyện dạy ta khiêm tốn hơn nhiều: giao thông không phải là nước chảy trong ống, cứ nới ống là nước chảy nhanh. Nó là hàng triệu người phản ứng với nhau và với chính con đường. Muốn đoán một con đường sẽ làm gì, phải hỏi người ta sẽ làm gì khi có nó.',
    ],
    questions: [
      mc('dh02', 2, 'Mục đích chính của văn bản là gì?',
        ['Kêu gọi các thành phố dừng xây đường mới.', 'Giải thích vì sao thêm đường không chắc giảm tắc, do người đi đường thay đổi hành vi.', 'Giới thiệu lịch sử giao thông của Seoul.', 'Chứng minh tài xế thường ra quyết định thiếu lí trí.'], 1,
        'Đoạn [7] chốt lại: giao thông là "hàng triệu người phản ứng với nhau và với chính con đường". A bị đoạn [7] bác bỏ (đường mới vẫn có ích ở nơi thiếu kết nối). D trái với đoạn [2] và [5]: từng quyết định đều hợp lí.', { hint: 'Đoạn cuối nói rõ tác giả không khẳng định điều gì và khẳng định điều gì.' }),
      mc('dh01', 1, 'Trong đoạn [2], thời gian đi đường được so sánh với',
        ['một mức giá', 'một khoảng trống', 'dòng nước trong ống', 'một chuyến xe buýt'], 0,
        '"Hãy hình dung thời gian đi đường như một mức giá." Hình ảnh nước trong ống ở đoạn [7] dùng cho giao thông nói chung và bị tác giả bác bỏ.', { hint: 'Câu thứ hai của đoạn [2].' }),
      tx('dh01', 1, 'Điền cụm từ nguyên văn trong đoạn [2]: Số chuyến đi tăng lên vì đường vừa được mở rộng được các nhà kinh tế gọi là ………', ['nhu cầu phát sinh'],
        'Câu mở đầu đoạn [2]: "Các nhà kinh tế gọi hiện tượng đó là nhu cầu phát sinh."', { hint: 'Câu đầu tiên của đoạn [2].' }),
      nu('dh01', 2, 'Theo dữ kiện ở đoạn [3], nếu có 3.000 xe đi một tuyến (và 1.000 xe đi tuyến kia, chưa có đường nối) thì mỗi xe trên tuyến đông mất tổng cộng bao nhiêu phút?', 75, '75',
        'Qua cầu mất $3000 : 100 = 30$ phút, đường vòng luôn mất $45$ phút. Tổng $75$ phút. Tuyến kia chỉ mất $10 + 45 = 55$ phút, nên xe sẽ chuyển dần sang cho đến khi hai tuyến bằng nhau.', { hint: 'Thời gian qua cầu bằng số xe chia cho 100.' }),
      tf('dh01', 2, 'Dựa vào đoạn [3] và [4], xét tính đúng, sai của các nhận định sau.',
        [['Trước khi có đường nối, mỗi xe mất 65 phút.', true], ['Sau khi có đường nối, tổng số xe đi từ A đến B tăng lên.', false], ['Sau khi có đường nối, một tài xế quay lại tuyến cũ sẽ đi nhanh hơn những người khác.', false]],
        'a) Đúng: $20 + 45 = 65$.\nb) Sai: Braess xét trường hợp "số xe không tăng thêm chiếc nào".\nc) Sai: người đó mất $40 + 45 = 85$ phút, lâu hơn $80$ phút.', { trap: 'Ý b lẫn giữa hai hiện tượng: nhu cầu phát sinh thì số xe tăng, nghịch lí Braess thì không.' }),
      mc('dh02', 3, 'Điểm khác nhau cốt lõi giữa nhu cầu phát sinh và nghịch lí Braess theo văn bản là',
        ['một hiện tượng xảy ra trong thực tế, hiện tượng kia là sai lầm toán học.', 'nhu cầu phát sinh cần thêm chuyến đi mới, còn nghịch lí Braess xảy ra cả khi số xe không đổi.', 'nhu cầu phát sinh do tài xế ích kỉ, nghịch lí Braess do chính quyền kém.', 'nhu cầu phát sinh chỉ có ở ngoại ô, nghịch lí Braess chỉ có ở trung tâm.'], 1,
        'Đầu đoạn [3] đặt hai hiện tượng cạnh nhau: một bên nói đường mới "có thể vô ích", bên kia "có thể gây hại, kể cả khi số xe không tăng thêm chiếc nào".', { hint: 'So hai câu đầu của đoạn [3].' }),
      mc('dh02', 2, 'Trong đoạn [5], câu "Lỗi nằm ở cách sắp đặt các lựa chọn" gần nghĩa nhất với nhận định nào?',
        ['Cần phạt nặng tài xế thiếu ý thức.', 'Hệ thống khiến lựa chọn tốt cho từng người dẫn đến kết quả xấu cho tất cả.', 'Tài xế nên được phép tự do chọn đường.', 'Các lựa chọn trong ví dụ quá ít để so sánh.'], 1,
        'Cả đoạn nói về sự tách rời giữa lợi ích riêng và lợi ích chung; câu trước đó đã loại trừ nguyên nhân đạo đức nên A sai.'),
      dr('dh01', 1, 'Theo đoạn [6], lượng xe của tuyến đường bị dỡ ở Seoul đã đi đâu? Kéo cụm từ thích hợp vào chỗ trống.',
        ['tàu điện ngầm và xe buýt', 'các tuyến cao tốc mới', 'giờ khác', 'biến mất', 'thành phố khác'],
        [['Một phần chuyển sang', 'tàu điện ngầm và xe buýt'], ['Một phần phân tán sang', 'giờ khác'], ['Một phần đơn giản là', 'biến mất']],
        'Ba phần được liệt kê ở câu cuối đoạn [6].', { hint: 'Câu cuối cùng của đoạn [6].' }),
      mu('dh02', 3, 'Chọn **tất cả** lí do khiến tác giả thận trọng, không coi trường hợp Seoul là quy luật chung.',
        ['Seoul đã tăng cường phương tiện thay thế cùng lúc.', 'Một ví dụ thành công chưa đủ để thành quy luật.', 'Dòng suối được khôi phục không có giá trị về du lịch.', 'Có những nơi thiếu kết nối cơ bản, đường mới vẫn cần thiết.'], [0, 1, 3],
        'Đoạn [7] nêu cả ba lí do A, B, D. C không xuất hiện trong văn bản.', { hint: 'Đọc ba câu đầu của đoạn [7].' }),
      mc('dh02', 3, 'Thông tin nào, nếu đúng, sẽ làm **yếu** lập luận rằng dỡ đường ở Seoul không gây tê liệt nhờ người dân thay đổi cách đi lại?',
        ['Số lượt khách đi tàu điện ngầm tăng trong năm 2004.', 'Nhiều người dời giờ đi làm sớm hơn.', 'Khảo sát cho thấy nhiều gia đình bỏ bớt chuyến đi không cần thiết.', 'Đúng thời gian đó, một đường hầm lớn chạy song song được mở, gánh gần hết lượng xe cũ.'], 3,
        'Nếu lượng xe cũ chạy sang đường hầm mới thì giao thông ổn định nhờ có đường thay thế, không phải nhờ người dân đổi hành vi. A, B, C đều củng cố lập luận.', { hint: 'Tìm một nguyên nhân khác cũng giải thích được cùng kết quả.', trap: 'A, B, C liên quan trực tiếp nên dễ chọn, nhưng chúng ủng hộ chứ không làm yếu.' }),
    ],
  },
];

// ───────────── TƯ DUY KHOA HỌC / GIẢI QUYẾT VẤN ĐỀ (6 ngữ liệu, 40 câu) ─────────────
const science = [
  {
    title: 'Điện trở của dây dẫn', topic: 'Vật lí',
    text: r`Một nhóm học sinh khảo sát điện trở $R$ của dây kim loại ở nhiệt độ phòng qua ba thí nghiệm.
**Thí nghiệm 1:** dây constantan, tiết diện $0{,}5\text{ mm}^2$, thay đổi chiều dài $L$.
**Thí nghiệm 2:** dây constantan, chiều dài $2\text{ m}$, thay đổi tiết diện $S$.
**Thí nghiệm 3:** các dây khác chất, cùng chiều dài $2\text{ m}$ và tiết diện $0{,}5\text{ mm}^2$.`,
    tables: [
      { title: 'Thí nghiệm 1', headers: ['L (m)', '1,0', '2,0', '3,0', '4,0'], rows: [['R (Ω)', '1,0', '2,0', '3,0', '4,0']] },
      { title: 'Thí nghiệm 2', headers: ['S (mm²)', '0,25', '0,50', '1,00', '2,00'], rows: [['R (Ω)', '4,0', '2,0', '1,0', '0,5']] },
      { title: 'Thí nghiệm 3', headers: ['Chất', 'Đồng', 'Nhôm', 'Constantan', 'Nicrom'], rows: [['R (Ω)', '0,07', '0,11', '2,0', '4,4']] },
    ],
    questions: [
      mc('kh01', 1, 'Trong thí nghiệm 1, khi chiều dài dây tăng gấp ba thì điện trở', ['tăng gấp ba', 'giảm ba lần', 'tăng gấp chín', 'không đổi'], 0,
        r`Từ $L = 1$ đến $L = 3$, $R$ đi từ $1{,}0$ đến $3{,}0\ \Omega$. $R$ tỉ lệ thuận với $L$.`, { hint: 'So cột 1,0 m với cột 3,0 m.' }),
      mc('kh03', 1, 'Trong thí nghiệm 2, đại lượng nào được giữ không đổi?', ['Chỉ chất làm dây', 'Chất làm dây và chiều dài', 'Tiết diện và chiều dài', 'Điện trở'], 1,
        'Đề ghi rõ: đều là constantan và đều dài 2 m. Chỉ tiết diện thay đổi, nhờ vậy sự thay đổi của R quy được cho tiết diện.', { hint: 'Đọc lại mô tả thí nghiệm 2.' }),
      nu('kh01', 1, r`Dựa vào thí nghiệm 1, dây constantan tiết diện $0{,}5\text{ mm}^2$ dài $2{,}6\text{ m}$ có điện trở bao nhiêu ôm?`, 2.6, '2,6',
        r`Trong thí nghiệm 1, cứ $1\text{ m}$ ứng với $1\ \Omega$. $2{,}6\text{ m}$ nằm trong khoảng đã đo nên $R = 2{,}6\ \Omega$ (nội suy).`),
      mc('kh01', 2, r`Biểu thức nào phù hợp với cả hai thí nghiệm 1 và 2 ($k$ là hằng số của chất)?`, [r`$R = kLS$`, r`$R = k\dfrac{S}{L}$`, r`$R = k\dfrac{L}{S}$`, r`$R = k(L - S)$`], 2,
        r`Thí nghiệm 1: $R$ tỉ lệ thuận với $L$. Thí nghiệm 2: $S$ gấp đôi thì $R$ giảm một nửa, tức tỉ lệ nghịch. Kết hợp lại: $R = k\frac{L}{S}$.`, { hint: 'L nằm trên tử hay dưới mẫu? S thì sao?' }),
      nu('kh01', 2, r`Một dây constantan dài $6\text{ m}$, tiết diện $1{,}5\text{ mm}^2$ có điện trở bao nhiêu ôm?`, 2, '2',
        r`Lấy một cột bất kì để tìm $k$: $k = \frac{RS}{L} = \frac{1{,}0 \cdot 0{,}5}{1{,}0} = 0{,}5$.
$R = 0{,}5 \cdot \frac{6}{1{,}5} = 2\ \Omega$.`, { hint: 'Tìm hằng số k từ một cột của thí nghiệm 1.', trap: r`Chỉ nhân theo chiều dài ra $6\ \Omega$, quên tiết diện đã lớn gấp ba.` }),
      mc('kh03', 3, 'Một bạn thay dây đồng bằng dây nhôm cùng chiều dài và muốn điện trở không đổi. Dây nhôm phải có tiết diện khoảng', ['bằng dây đồng', 'nhỏ hơn dây đồng 1,6 lần', 'lớn gấp 1,6 lần dây đồng', 'lớn gấp 4 lần dây đồng'], 2,
        r`Cùng kích thước, nhôm có điện trở gấp $\frac{0{,}11}{0{,}07} \approx 1{,}6$ lần đồng. Muốn kéo $R$ xuống bằng đồng thì tiết diện phải tăng $1{,}6$ lần vì $R$ tỉ lệ nghịch với $S$.`, { hint: 'Cùng kích thước thì dây nào có điện trở lớn hơn, bao nhiêu lần?' }),
      tf('kh03', 3, 'Xét các kết luận sau.',
        [['Ba thí nghiệm cho phép kết luận nicrom hợp làm dây nung hơn đồng khi cần dây ngắn mà điện trở lớn.', true], ['Số liệu chứng minh điện trở constantan vẫn tỉ lệ thuận với chiều dài ở mọi nhiệt độ.', false], ['Nếu ở thí nghiệm 3 các dây có chiều dài khác nhau thì không thể so sánh trực tiếp các chất.', true]],
        'a) Đúng: cùng kích thước, nicrom có điện trở lớn hơn đồng khoảng 63 lần.\nb) Sai: cả ba thí nghiệm chỉ làm ở nhiệt độ phòng.\nc) Đúng: khi đó chiều dài trở thành biến gây nhiễu.', { hint: 'Với mỗi kết luận, hỏi: thí nghiệm có đo điều kiện này không?' }),
    ],
  },
  {
    title: 'Tốc độ phản ứng tạo kết tủa lưu huỳnh', topic: 'Hoá học',
    text: r`Khi trộn dung dịch natri thiosulfat với axit sulfuric loãng, lưu huỳnh kết tủa làm dung dịch đục dần:
$$\text{Na}_2\text{S}_2\text{O}_3 + \text{H}_2\text{SO}_4 \rightarrow \text{Na}_2\text{SO}_4 + \text{S} + \text{SO}_2 + \text{H}_2\text{O}$$
Học sinh đặt cốc lên tờ giấy có dấu X và đo thời gian $t$ từ lúc trộn đến khi không còn nhìn thấy dấu X. Tổng thể tích luôn là $50\text{ mL}$. Tốc độ phản ứng được coi là tỉ lệ với $\frac{1}{t}$.`,
    tables: [{ headers: ['Thí nghiệm', 'Na₂S₂O₃ (mL)', 'Nước (mL)', 'H₂SO₄ (mL)', 'Nhiệt độ (°C)', 't (giây)'], rows: [['1', '40', '0', '10', '25', '30'], ['2', '30', '10', '10', '25', '40'], ['3', '20', '20', '10', '25', '60'], ['4', '10', '30', '10', '25', '120'], ['5', '40', '0', '10', '35', '15'], ['6', '40', '0', '10', '45', '7,5']] }],
    questions: [
      mc('kh01', 1, 'Trong các thí nghiệm ở 25 °C, thí nghiệm nào có tốc độ phản ứng nhỏ nhất?', ['Thí nghiệm 1', 'Thí nghiệm 2', 'Thí nghiệm 3', 'Thí nghiệm 4'], 3,
        r`Tốc độ tỉ lệ với $\frac{1}{t}$. Thí nghiệm 4 có $t$ lớn nhất ($120$ giây) nên chậm nhất.`, { trap: 'Thời gian lớn không có nghĩa là tốc độ lớn.' }),
      mc('kh03', 1, 'Vì sao phải thêm nước ở các thí nghiệm 2, 3, 4?', ['Để làm nguội dung dịch', 'Để hoà tan lưu huỳnh', 'Để giữ tổng thể tích không đổi, nhờ đó nồng độ axit không đổi', 'Để tăng tốc độ phản ứng'], 2,
        r`Tổng luôn là $50\text{ mL}$ nên nồng độ axit như nhau và chiều cao cột dung dịch trên dấu X cũng như nhau. Khi đó chỉ nồng độ thiosulfat thay đổi.`, { hint: 'Cộng ba cột thể tích của từng thí nghiệm.' }),
      mc('kh03', 1, 'Cặp thí nghiệm nào dùng để khảo sát ảnh hưởng của nhiệt độ?', ['1 và 2', '1 và 5', '4 và 5', '3 và 6'], 1,
        'Muốn xét nhiệt độ thì mọi thứ khác phải giống nhau. Thí nghiệm 1 và 5 có cùng các thể tích, chỉ khác 25 °C và 35 °C.', { trap: 'Cặp 4 và 5 khác cả nhiệt độ lẫn nồng độ.' }),
      dr('kh01', 2, 'Kéo cụm từ thích hợp để hoàn thành nhận xét.', ['tăng gấp đôi', 'giảm một nửa', 'tăng gấp bốn', 'không đổi'],
        [[r`Khi thể tích $\text{Na}_2\text{S}_2\text{O}_3$ giảm từ $40$ xuống $20\text{ mL}$, tốc độ phản ứng`, 'giảm một nửa'], [r`Khi nhiệt độ tăng thêm $10^\circ\text{C}$, tốc độ phản ứng`, 'tăng gấp đôi'], [r`Khi nhiệt độ tăng từ $25$ lên $45^\circ\text{C}$, tốc độ phản ứng`, 'tăng gấp bốn']],
        r`Thí nghiệm 1 và 3: $t$ từ $30$ lên $60$, tốc độ giảm một nửa.
Thí nghiệm 1 và 5: $t$ từ $30$ xuống $15$, tốc độ gấp đôi.
Thí nghiệm 1 và 6: $t$ từ $30$ xuống $7{,}5$, tốc độ gấp bốn.`, { hint: 'Tốc độ thay đổi ngược với thời gian.' }),
      nu('kh01', 2, r`Dự đoán thời gian $t$ (giây) nếu dùng $25\text{ mL}$ $\text{Na}_2\text{S}_2\text{O}_3$, $15\text{ mL}$ nước, $10\text{ mL}$ $\text{H}_2\text{SO}_4$ ở $25^\circ\text{C}$.`, 48, '48',
        r`Ở $25^\circ\text{C}$, tích $V \cdot t$ không đổi: $40 \cdot 30 = 30 \cdot 40 = 20 \cdot 60 = 10 \cdot 120 = 1200$.
Với $V = 25$: $t = \frac{1200}{25} = 48$ giây.`, { hint: 'Nhân thể tích thiosulfat với thời gian trong từng thí nghiệm 1 đến 4.', trap: r`Lấy trung bình $\frac{40 + 60}{2} = 50$ là coi quan hệ giữa $t$ và $V$ là đường thẳng, nhưng đây là tỉ lệ nghịch.` }),
      nu('kh01', 3, r`Giả sử cả hai quy luật trên vẫn đúng. Dùng $20\text{ mL}$ $\text{Na}_2\text{S}_2\text{O}_3$, $20\text{ mL}$ nước, $10\text{ mL}$ $\text{H}_2\text{SO}_4$ ở $35^\circ\text{C}$ thì $t$ bằng bao nhiêu giây?`, 30, '30',
        r`Ở $25^\circ\text{C}$ là thí nghiệm 3: $60$ giây. Tăng $10^\circ\text{C}$ làm tốc độ gấp đôi nên thời gian còn một nửa: $30$ giây.`, { hint: 'Tìm thí nghiệm cùng thể tích ở 25 °C rồi hiệu chỉnh theo nhiệt độ.' }),
      mc('kh03', 3, 'Một học sinh đổi sang cốc có đáy hẹp hơn, giữ nguyên các thể tích và nhiệt độ. Thời gian đo được có thể thay đổi thế nào và vì sao?', ['Không đổi, vì nồng độ không đổi', 'Ngắn hơn, vì cột dung dịch cao hơn nên dấu X bị che sớm hơn dù tốc độ phản ứng như cũ', 'Dài hơn, vì cốc hẹp làm phản ứng chậm lại', 'Ngắn hơn, vì áp suất trong cốc tăng làm phản ứng nhanh hơn'], 1,
        'Cách đo dựa vào việc nhìn xuyên qua cột dung dịch. Cột cao hơn thì cần ít lưu huỳnh trên mỗi mL hơn để che dấu X. Tốc độ phản ứng không đổi nhưng phép đo gián tiếp bị lệch, vì vậy phải dùng cùng một loại cốc.', { hint: 'Thí nghiệm đo trực tiếp tốc độ phản ứng, hay đo lúc không còn nhìn thấy dấu X?' }),
    ],
  },
  {
    title: 'Ánh sáng, CO₂ và quang hợp', topic: 'Sinh học',
    text: r`Người ta đo lượng $\text{O}_2$ một nhóm lá thải ra ngoài mỗi giờ ở các cường độ ánh sáng khác nhau, với hai nồng độ $\text{CO}_2$. Giá trị âm nghĩa là lá lấy $\text{O}_2$ từ môi trường. Nhiệt độ được giữ ở $25^\circ\text{C}$.
Lượng $\text{O}_2$ đo được = lượng do quang hợp tạo ra − lượng do hô hấp tiêu thụ. Coi tốc độ hô hấp không phụ thuộc ánh sáng.`,
    figure: { kind: 'lines', x: [0, 1000], dx: 200, y: [-5, 35], dy: 5, xl: 'Cường độ ánh sáng (đơn vị quy ước)', yl: 'O₂ thải ra (mL/giờ)', height: 300, series: [{ name: 'CO₂ 0,04%', pts: [[0, -2], [100, 4], [200, 9], [400, 15], [600, 18], [800, 19], [1000, 19]] }, { name: 'CO₂ 0,10%', pts: [[0, -2], [100, 5], [200, 12], [400, 22], [600, 28], [800, 32], [1000, 33]] }] },
    tables: [{ headers: ['Ánh sáng', '0', '100', '200', '400', '600', '800', '1000'], rows: [['CO₂ 0,04%', '-2', '4', '9', '15', '18', '19', '19'], ['CO₂ 0,10%', '-2', '5', '12', '22', '28', '32', '33']] }],
    questions: [
      nu('kh01', 1, r`Tốc độ hô hấp của nhóm lá này là bao nhiêu mL $\text{O}_2$ mỗi giờ?`, 2, '2',
        r`Khi ánh sáng bằng $0$, không có quang hợp, lá chỉ hô hấp. Giá trị $-2$ nghĩa là lá tiêu thụ $2\text{ mL O}_2$ mỗi giờ.`, { hint: 'Điểm nào trên đồ thị chắc chắn không có quang hợp?' }),
      mc('kh01', 1, r`Ở nồng độ $\text{CO}_2$ $0{,}04\%$, đường biểu diễn gần như nằm ngang từ cường độ ánh sáng khoảng`, ['200', '400', '800', '100'], 2,
        r`Từ $800$ đến $1000$, giá trị giữ nguyên $19$. Trước đó đường vẫn còn đi lên.`, { hint: 'Tìm đoạn mà ánh sáng tăng nhưng O₂ không tăng.' }),
      nu('kh02', 2, r`Ở cường độ ánh sáng $600$ và $\text{CO}_2$ $0{,}04\%$, quang hợp thực sự tạo ra bao nhiêu mL $\text{O}_2$ mỗi giờ?`, 20, '20',
        r`Lượng đo được $=$ tạo ra $-$ tiêu thụ. $18 = x - 2 \Rightarrow x = 20$.`, { hint: 'Một phần O₂ tạo ra đã bị chính lá dùng để hô hấp.', trap: r`Lấy $18 - 2 = 16$ là trừ hô hấp hai lần.` }),
      mc('kh03', 2, r`Ở cường độ ánh sáng $1000$, tăng $\text{CO}_2$ từ $0{,}04\%$ lên $0{,}10\%$ làm lượng $\text{O}_2$ tăng mạnh, còn tăng thêm ánh sáng thì không. Yếu tố đang giới hạn quang hợp ở $\text{CO}_2$ $0{,}04\%$ và ánh sáng mạnh là`, ['ánh sáng', r`nồng độ $\text{CO}_2$`, 'tốc độ hô hấp', 'lượng nước trong lá'], 1,
        r`Yếu tố giới hạn là yếu tố mà khi tăng nó, tốc độ tăng theo. Ở đây chỉ tăng $\text{CO}_2$ mới có tác dụng.`, { hint: 'Tăng cái nào thì kết quả thay đổi, cái đó đang là nút thắt.' }),
      mc('kh01', 2, r`Trong khoảng ánh sáng từ $0$ đến $100$, hai đường gần như trùng nhau. Cách giải thích hợp lí nhất là`, [r`$\text{CO}_2$ không cần cho quang hợp`, 'dụng cụ đo bị hỏng ở ánh sáng yếu', r`khi ánh sáng yếu, ánh sáng là yếu tố giới hạn nên thêm $\text{CO}_2$ ít có tác dụng`, 'lá ngừng hô hấp khi ánh sáng yếu'], 2,
        r`Ánh sáng yếu thì quang hợp thiếu năng lượng, có thêm nguyên liệu $\text{CO}_2$ cũng không dùng hết. Khi ánh sáng tăng, hai đường tách nhau.`),
      nu('kh01', 3, r`Coi đường biểu diễn từ $0$ đến $100$ ở $\text{CO}_2$ $0{,}10\%$ là đoạn thẳng. Ở cường độ ánh sáng nào (làm tròn đến hàng đơn vị) lượng $\text{O}_2$ thải ra bằng $0$?`, 29, '29',
        r`Từ $-2$ đến $5$ tăng $7$ đơn vị trên $100$ đơn vị ánh sáng, độ dốc $0{,}07$.
Cần tăng $2$ đơn vị để về $0$: $\frac{2}{0{,}07} \approx 28{,}6$, làm tròn $29$.
Tại đó quang hợp vừa đủ bù hô hấp.`, { hint: 'Tính độ dốc của đoạn thẳng nối (0; −2) và (100; 5).' }),
      tf('kh03', 3, 'Xét các kết luận sau về việc trồng cây trong nhà kính.',
        [[r`Vào ngày nắng mạnh, bơm thêm $\text{CO}_2$ có thể tăng quang hợp rõ rệt.`, true], [r`Vào ban đêm, bơm thêm $\text{CO}_2$ giúp lá thải $\text{O}_2$.`, false], [r`Số liệu cho phép dự đoán chắc chắn kết quả ở $\text{CO}_2$ $1\%$.`, false]],
        r`a) Đúng: ở ánh sáng mạnh hai đường cách nhau rất xa.
b) Sai: ánh sáng bằng $0$ thì hai đường trùng nhau tại $-2$, lá chỉ hô hấp.
c) Sai: $1\%$ gấp mười lần nồng độ lớn nhất đã đo, đây là ngoại suy và có thể có tác dụng khác.`),
    ],
  },
  {
    title: 'Nước trên Trái Đất đến từ đâu?', topic: 'Quan điểm đối lập',
    text: r`Nguyên tố hiđro có đồng vị nặng là đơteri (D). Tỉ số D/H giống như "dấu vân tay" giúp so nguồn gốc của nước. Ba học sinh đưa ra ba quan điểm.
**Học sinh 1:** Trái Đất non trẻ quá nóng nên mất hết nước. Nước hiện nay do **sao chổi** băng từ vùng xa Mặt Trời mang đến.
**Học sinh 2:** Nước đến từ **thiên thạch loại chondrit cacbon**, vốn chứa nước trong khoáng vật, rơi xuống khi Trái Đất đang lớn dần.
**Học sinh 3:** Phần lớn nước có sẵn **từ bên trong**: đá tạo nên Trái Đất chứa hiđro, nước thoát dần ra qua núi lửa.`,
    tables: [{ headers: ['Nguồn', 'Đại dương', 'Sao chổi 67P', 'Sao chổi Halley', 'Sao chổi Hartley 2', 'Chondrit cacbon'], rows: [['D/H (×10⁻⁴)', '1,56', '5,3', '3,1', '1,6', '1,4']] }],
    questions: [
      mc('kh03', 1, 'Điểm khác nhau cơ bản giữa học sinh 3 và hai học sinh còn lại là', ['học sinh 3 cho rằng nước chủ yếu có từ bên trong Trái Đất', 'học sinh 3 không tin Trái Đất từng nóng', 'học sinh 3 cho rằng nước đến từ Mặt Trăng', 'học sinh 3 phủ nhận tỉ số D/H'], 0,
        'Học sinh 1 và 2 đều cho rằng nước được mang từ ngoài đến, học sinh 3 cho rằng nước có sẵn trong đá tạo nên Trái Đất.'),
      mc('kh01', 1, 'Nguồn nào trong bảng có tỉ số D/H gần với đại dương nhất?', ['Sao chổi 67P', 'Sao chổi Halley', 'Sao chổi Hartley 2', 'Chondrit cacbon'], 2,
        r`Chênh lệch với $1{,}56$: 67P là $3{,}74$; Halley $1{,}54$; Hartley 2 là $0{,}04$; chondrit $0{,}16$.`, { hint: 'Tính chênh lệch của từng nguồn với 1,56.' }),
      mc('kh03', 2, 'Số đo của sao chổi 67P ảnh hưởng thế nào đến quan điểm của học sinh 1?', ['Củng cố, vì 67P là sao chổi có nước', 'Làm yếu, vì nước của 67P có D/H cao hơn đại dương nhiều lần', 'Không liên quan, vì 67P không có hiđro', 'Bác bỏ hoàn toàn, vì mọi sao chổi đều giống 67P'], 1,
        r`$5{,}3$ gấp khoảng $3{,}4$ lần $1{,}56$, nên nước đại dương khó đến từ sao chổi kiểu này. Nhưng Hartley 2 lại rất khớp, nên không thể nói là bác bỏ hoàn toàn.`, { letterRefs: true, trap: 'D quá mạnh: một sao chổi không đại diện cho mọi sao chổi, và Hartley 2 là phản ví dụ ngay trong bảng.' }),
      mu('kh03', 3, 'Phát hiện nào sau đây, nếu đúng, sẽ **ủng hộ** quan điểm của học sinh 3? Chọn **tất cả**.', [r`Loại đá giống vật liệu ban đầu của Trái Đất chứa đủ hiđro để tạo ra nhiều đại dương.`, 'Khí núi lửa lấy từ lớp sâu chứa hơi nước chưa từng ở bề mặt.', 'Hầu hết sao chổi có D/H giống hệt đại dương.', 'Nước đã có trên Trái Đất trước khi thiên thạch chondrit cacbon rơi xuống nhiều.'], [0, 1, 3],
        'A cho thấy nguồn bên trong là đủ. B cho thấy có nước đi từ trong ra. D cho thấy nước có trước nguồn bên ngoài. C ủng hộ học sinh 1.', { hint: 'Với mỗi ý, hỏi: điều này làm quan điểm "nước từ bên trong" dễ tin hơn hay không?' }),
      mc('kh03', 2, 'Giả thiết nào cả ba học sinh đều cần để dùng được bảng D/H?', ['Sao chổi chỉ được tạo thành ở gần Mặt Trời.', 'Tỉ số D/H của nước đại dương không thay đổi quá nhiều kể từ khi nước xuất hiện.', 'Mọi núi lửa đều phun ra nước.', 'Trái Đất chưa từng bị nung nóng.'], 1,
        'Nếu D/H của đại dương đã thay đổi lớn theo thời gian thì so con số ngày nay với các nguồn không còn nói lên nguồn gốc. Dấu vân tay chỉ có ích khi nó không bị sửa.', { hint: 'Muốn so vân tay thì vân tay phải thế nào theo thời gian?' }),
      nu('kh02', 3, r`Giả sử đại dương chỉ là hỗn hợp nước từ sao chổi kiểu Halley ($3{,}1$) và chondrit cacbon ($1{,}4$). Để hỗn hợp có D/H bằng $1{,}56$, nước từ sao chổi chiếm khoảng bao nhiêu phần trăm? (Làm tròn đến hàng đơn vị.)`, 9, '9',
        r`Gọi phần nước sao chổi là $p$: $3{,}1p + 1{,}4(1 - p) = 1{,}56 \Rightarrow 1{,}7p = 0{,}16 \Rightarrow p \approx 0{,}094$, khoảng $9\%$.`, { hint: 'Đây là bài phối trộn: trung bình có trọng số của hai nguồn.' }),
    ],
  },
  {
    title: 'Những chiếc cốc giấy rơi', topic: 'Vật lí',
    text: r`Cốc giấy mỏng khi thả rơi sẽ nhanh chóng đạt tốc độ không đổi $v$, lúc đó lực cản không khí cân bằng với trọng lượng. Học sinh lồng $n$ chiếc cốc giống nhau vào nhau (khối lượng tăng $n$ lần, hình dạng bên ngoài gần như không đổi) và đo $v$ ở đoạn cuối. Lấy $g = 10\text{ m/s}^2$, mỗi cốc nặng $2\text{ g}$.`,
    tables: [{ headers: ['Số cốc n', '1', '2', '4', '9'], rows: [['v (m/s)', '1,0', '1,4', '2,0', '3,0'], ['v² (m²/s²)', '1,0', '2,0', '4,0', '9,0']] }],
    questions: [
      mc('kh01', 1, 'Khi số cốc tăng từ 1 lên 4 thì tốc độ cuối', ['tăng gấp bốn', 'tăng gấp đôi', 'không đổi', 'tăng gấp mười sáu'], 1,
        r`Từ $1{,}0$ lên $2{,}0\text{ m/s}$.`, { hint: 'Đọc cột n = 1 và n = 4 ở hàng v.' }),
      mc('kh01', 1, 'Đồ thị nào sẽ là đường thẳng đi qua gốc tọa độ?', [r`$v$ theo $n$`, r`$v^2$ theo $n$`, r`$v$ theo $n^2$`, r`$\frac{1}{v}$ theo $n$`], 1,
        r`Hàng $v^2$ bằng đúng $n$ ở mọi cột nên $v^2$ tỉ lệ thuận với $n$.`),
      nu('kh01', 1, r`Khi rơi đều, lực cản tác dụng lên chồng $4$ cốc bằng bao nhiêu niutơn?`, 0.08, '0,08',
        r`Rơi đều nghĩa là lực cản bằng trọng lượng: $m = 4 \cdot 2\text{ g} = 0{,}008\text{ kg}$, $F = mg = 0{,}08\text{ N}$.`, { hint: 'Vật chuyển động thẳng đều thì hợp lực bằng bao nhiêu?', trap: r`Quên đổi gam sang kilôgam sẽ ra $80$.` }),
      nu('kh01', 2, r`Dự đoán tốc độ cuối (m/s) của chồng $16$ cốc nếu quy luật vẫn đúng.`, 4, '4',
        r`$v^2 = n = 16 \Rightarrow v = 4\text{ m/s}$. Đây là ngoại suy vì $16 > 9$.`),
      mc('kh01', 2, 'Từ số liệu, lực cản F phụ thuộc vào tốc độ v theo dạng nào?', [r`$F$ tỉ lệ thuận với $v$`, r`$F$ tỉ lệ thuận với $v^2$`, r`$F$ không phụ thuộc $v$`, r`$F$ tỉ lệ nghịch với $v$`], 1,
        r`Khi rơi đều, $F = mg$ nên $F$ tỉ lệ với $n$. Mà $n$ tỉ lệ với $v^2$, vậy $F$ tỉ lệ với $v^2$.`, { hint: 'F tỉ lệ với n, còn n liên hệ với v ra sao?' }),
      mc('kh03', 3, 'Một bạn thả từ độ cao 0,3 m và thấy chồng 9 cốc chỉ đạt 2,2 m/s. Nguyên nhân hợp lí nhất là', ['quy luật sai với 9 cốc', 'chồng cốc chưa rơi đủ xa để đạt tốc độ không đổi', 'lực cản lớn hơn trọng lượng', 'khối lượng cốc giảm khi rơi'], 1,
        r`Ngay cả khi không có lực cản, rơi $0{,}3\text{ m}$ chỉ đạt $\sqrt{2 \cdot 10 \cdot 0{,}3} \approx 2{,}4\text{ m/s}$, chưa tới $3{,}0$. Chồng nặng cần quãng đường dài hơn để đạt tốc độ cuối.`, { hint: 'Nếu rơi tự do 0,3 m thì tốc độ tối đa là bao nhiêu?' }),
      tf('kh03', 3, 'Để kiểm tra ảnh hưởng của **diện tích** mặt cốc đến lực cản, xét các phương án sau.',
        [['Cần các cốc có diện tích khác nhau nhưng cùng khối lượng.', true], ['Lồng thêm cốc cùng loại là đủ để thay đổi diện tích.', false], ['Nên thả nhiều lần mỗi loại rồi lấy trung bình để giảm sai số ngẫu nhiên.', true]],
        'a) Đúng: chỉ thay đổi yếu tố cần xét.\nb) Sai: lồng cốc làm đổi khối lượng, còn hình dạng gần như không đổi.\nc) Đúng: lặp lại giảm sai số ngẫu nhiên khi bấm giờ.'),
    ],
  },
  {
    title: 'Độ tan và kết tinh', topic: 'Hoá học',
    text: r`Độ tan là số gam chất tan tối đa tan trong $100\text{ g}$ nước ở một nhiệt độ. Bảng cho độ tan của hai muối. Khi làm nguội dung dịch bão hoà, phần vượt quá độ tan sẽ tách ra thành tinh thể.`,
    figure: { kind: 'lines', x: [20, 80], dx: 20, y: [0, 180], dy: 30, xl: 'Nhiệt độ (°C)', yl: 'Độ tan (g/100 g nước)', series: [{ name: 'KNO₃', pts: [[20, 32], [40, 64], [60, 110], [80, 169]] }, { name: 'NaCl', pts: [[20, 36], [40, 36], [60, 37], [80, 38]] }] },
    tables: [{ headers: ['Nhiệt độ (°C)', '20', '40', '60', '80'], rows: [['KNO₃', '32', '64', '110', '169'], ['NaCl', '36', '36', '37', '38']] }],
    questions: [
      mc('kh01', 1, 'Muối nào có độ tan phụ thuộc mạnh vào nhiệt độ?', ['NaCl', r`$\text{KNO}_3$`, 'Cả hai như nhau', 'Không muối nào'], 1,
        r`$\text{KNO}_3$ tăng từ $32$ lên $169$, còn NaCl chỉ từ $36$ lên $38$.`),
      nu('kh02', 1, r`Ở $40^\circ\text{C}$, $250\text{ g}$ nước hoà tan được tối đa bao nhiêu gam $\text{KNO}_3$?`, 160, '160',
        r`$64\text{ g}$ cho mỗi $100\text{ g}$ nước, nên $250\text{ g}$ nước hoà tan $64 \cdot 2{,}5 = 160\text{ g}$.`),
      nu('kh02', 1, r`Làm nguội dung dịch $\text{KNO}_3$ bão hoà chứa $100\text{ g}$ nước từ $60^\circ\text{C}$ xuống $20^\circ\text{C}$. Bao nhiêu gam $\text{KNO}_3$ kết tinh?`, 78, '78',
        r`$110 - 32 = 78\text{ g}$.`, { hint: 'Lượng tan được ở nhiệt độ sau là bao nhiêu?' }),
      nu('kh02', 2, r`Có $210\text{ g}$ **dung dịch** $\text{KNO}_3$ bão hoà ở $60^\circ\text{C}$. Trong đó có bao nhiêu gam nước?`, 100, '100',
        r`Ở $60^\circ\text{C}$, cứ $100\text{ g}$ nước hoà tan $110\text{ g}$ muối, tạo $210\text{ g}$ dung dịch. Vậy có đúng $100\text{ g}$ nước.`, { hint: '100 g nước tạo ra bao nhiêu gam dung dịch bão hoà?', trap: r`Độ tan tính trên $100\text{ g}$ **nước**, không phải $100\text{ g}$ dung dịch.` }),
      mc('kh03', 3, r`Hỗn hợp rắn gồm $100\text{ g KNO}_3$ và $20\text{ g NaCl}$. Cách nào tách được phần lớn $\text{KNO}_3$ tinh khiết?`, [r`Hoà tan hết trong $100\text{ g}$ nước ở $60^\circ\text{C}$, làm nguội xuống $20^\circ\text{C}$ rồi lọc`, r`Hoà tan trong $100\text{ g}$ nước ở $20^\circ\text{C}$ rồi lọc lấy nước lọc`, r`Hoà tan ở $60^\circ\text{C}$ rồi cô cạn hết nước`, r`Hoà tan ở $20^\circ\text{C}$ rồi đun nóng lên $80^\circ\text{C}$`], 0,
        r`Ở $60^\circ\text{C}$, cả hai muối tan hết ($100 < 110$ và $20 < 37$). Khi về $20^\circ\text{C}$, $\text{KNO}_3$ chỉ còn tan $32\text{ g}$ nên khoảng $68\text{ g}$ kết tinh, trong khi NaCl ($20 < 36$) vẫn tan hết. Lọc sẽ thu được $\text{KNO}_3$.
(Coi hai muối không ảnh hưởng đến độ tan của nhau.)`, { hint: 'Tìm bước mà một muối phải tách ra còn muối kia vẫn tan hết.' }),
      mc('kh03', 3, 'Để thu muối ăn từ nước biển, người ta cho nước bay hơi thay vì làm lạnh. Lí do phù hợp nhất với số liệu là', ['NaCl không tan trong nước lạnh', 'độ tan của NaCl gần như không đổi theo nhiệt độ nên làm lạnh thu được rất ít tinh thể', 'nước biển không chứa NaCl bão hoà ở bất kì nhiệt độ nào', 'làm lạnh sẽ phá huỷ tinh thể NaCl'], 1,
        r`Từ $80$ xuống $20^\circ\text{C}$, mỗi $100\text{ g}$ nước chỉ tách ra $2\text{ g}$ NaCl. Bớt nước thì muối mới tách ra nhiều.`),
    ],
  },
];

export const TSA04 = buildExam('T4', {
  id: 'tsa-04', code: 'TSA-04', title: 'Đề sát thi 04',
  subtitle: 'La bàn trong mắt chim; Con đường làm chậm cả thành phố',
  desc: 'Văn bản dài như đề thật. Khoa học đủ Lý, Hoá, Sinh và một bài quan điểm đối lập.',
}, { math, reading, science });

// ĐỀ SÁT THI 05 — biên soạn mới. Đáp số Toán và Khoa học được tính lại độc lập trong scripts/verify_new_exams.py
import { buildExam, mc, mu, nu, tf, dr, tx } from './dsl.js';

const r = String.raw;

// ───────────── TƯ DUY TOÁN HỌC ─────────────
const math = [
  mc('t01', 1, r`Một ô tô đi nửa quãng đường đầu với tốc độ $40\text{ km/h}$, nửa quãng đường sau với tốc độ $60\text{ km/h}$. Tốc độ trung bình trên cả quãng đường là`,
    [r`$50\text{ km/h}$`, r`$48\text{ km/h}$`, r`$52\text{ km/h}$`, r`$45\text{ km/h}$`], 1,
    r`Chọn quãng đường $240\text{ km}$ cho dễ tính: nửa đầu mất $3$ giờ, nửa sau mất $2$ giờ. $v = \frac{240}{5} = 48\text{ km/h}$.`,
    { hint: r`Chọn một quãng đường cụ thể chia hết cho cả $40$ và $60$.`, trap: r`$50$ là trung bình cộng, chỉ đúng khi hai chặng tốn **thời gian** bằng nhau.` }),
  nu('t01', 1, r`Số học sinh khối 12 của một trường nằm trong khoảng từ $300$ đến $400$. Khi xếp hàng $12$, hàng $15$ hay hàng $18$ đều thừa $5$ em. Trường có bao nhiêu học sinh khối 12?`, 365, '365',
    r`Bớt $5$ em thì số còn lại chia hết cho cả $12, 15, 18$, tức là bội của $\operatorname{BCNN}(12, 15, 18) = 180$.
Các bội: $180, 360, 540, \dots$. Cộng lại $5$: $185, 365, 545$. Chỉ $365$ nằm trong khoảng.`,
    { hint: r`Nếu bớt đi $5$ em thì số còn lại có tính chất gì?`, trap: r`Trả lời $360$ vì quên cộng lại $5$.` }),
  mc('t02', 1, r`Tập xác định của hàm số $y = \ln(x^2 - 5x + 6)$ là`,
    [r`$(2; 3)$`, r`$(-\infty; 2] \cup [3; +\infty)$`, r`$\mathbb{R} \setminus \{2; 3\}$`, r`$(-\infty; 2) \cup (3; +\infty)$`], 3,
    r`Cần $x^2 - 5x + 6 > 0 \Leftrightarrow (x - 2)(x - 3) > 0$. Tam thức có hệ số $a > 0$ nên dương ở **ngoài** hai nghiệm: $x < 2$ hoặc $x > 3$.`,
    { hint: r`Biểu thức trong logarit phải lớn hơn hẳn $0$.` }),
  mc('t02', 1, r`Hàm số $y = f(x)$ liên tục trên $[-1; 4]$ và có bảng biến thiên như hình. Tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên $[-1; 4]$ bằng`,
    ['5', '6', '4', '8'], 1,
    r`Trên đoạn, so tất cả giá trị tại hai đầu mút và tại cực trị: $2, 5, 1, 3$. Lớn nhất là $5$, nhỏ nhất là $1$. Tổng bằng $6$.`,
    { figure: { kind: 'bbt', xs: ['-1', '0', '2', '4'], ds: ['+', '-', '+'], ys: ['2', '5', '1', '3'] }, hint: r`So cả giá trị ở hai đầu mút, không chỉ cực trị.` }),
  mc('t03', 1, r`Biết $\displaystyle\int_1^3 f(x)\,dx = 4$ và $\displaystyle\int_1^5 f(x)\,dx = 9$. Khi đó $\displaystyle\int_3^5 2f(x)\,dx$ bằng`,
    ['5', '13', '10', '26'], 2,
    r`$\int_3^5 f = \int_1^5 f - \int_1^3 f = 9 - 4 = 5$. Nhân $2$ được $10$.`,
    { hint: r`Đoạn $[1; 5]$ ghép từ $[1; 3]$ và $[3; 5]$.`, trap: r`Dừng ở $5$, quên hệ số $2$.` }),
  nu('t04', 1, r`Trong không gian $Oxyz$, mặt cầu $(S): x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0$ có bán kính bằng bao nhiêu?`, 4, '4',
    r`Gom thành bình phương: $(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 1 + 4 + 9 + 2 = 16$. Bán kính $R = 4$.`,
    { hint: r`Thêm bớt để có ba bình phương.`, trap: r`$R^2 = a^2 + b^2 + c^2 - d$ với $d = -2$, nên phải **cộng** $2$.` }),
  mc('t05', 1, r`Nghiệm của phương trình $9^x = 27^{x - 1}$ là`,
    [r`$x = 1$`, r`$x = 2$`, r`$x = \dfrac{3}{2}$`, r`$x = 3$`], 3,
    r`Đưa về cơ số $3$: $3^{2x} = 3^{3(x - 1)} \Leftrightarrow 2x = 3x - 3 \Leftrightarrow x = 3$.`,
    { hint: r`$9$ và $27$ đều là lũy thừa của $3$.`, trap: r`Viết $27^{x-1} = 3^{3x - 1}$, quên nhân $3$ vào số $-1$, ra $x = 1$.` }),
  mc('t06', 1, r`Một giải bóng đá có $8$ đội thi đấu vòng tròn hai lượt (mỗi cặp đội gặp nhau hai lần). Tổng số trận đấu là`,
    ['28', '56', '64', '16'], 1,
    r`Số cặp đội: $C_8^2 = 28$. Mỗi cặp đấu $2$ trận: $28 \cdot 2 = 56$. Cũng có thể nghĩ mỗi trận là một cặp có thứ tự (chủ nhà, khách): $A_8^2 = 56$.` ,
    { hint: r`Một lượt có bao nhiêu trận?` }),
  tf('t02', 1, r`Hình vẽ là đồ thị hàm số $y = x^3 - 3x^2 + 2$. Xét các mệnh đề sau.`,
    [[r`Hàm số đạt cực đại tại $x = 0$, giá trị cực đại bằng $2$.`, true], [r`Hàm số nghịch biến trên khoảng $(0; 2)$.`, true], [r`Đồ thị có tâm đối xứng là $(1; 0)$.`, true], [r`Phương trình $x^3 - 3x^2 + 2 = m$ có ba nghiệm phân biệt khi và chỉ khi $-2 \le m \le 2$.`, false]],
    r`$y' = 3x(x - 2)$, $y'' = 6x - 6$.
a) và b) Đúng: $y'$ đổi dấu từ dương sang âm tại $0$, âm trên $(0; 2)$.
c) Đúng: $y'' = 0 \Leftrightarrow x = 1$, $y(1) = 0$.
d) Sai: tại $m = \pm 2$ đường ngang tiếp xúc với đồ thị nên chỉ có $2$ nghiệm. Điều kiện đúng là $-2 < m < 2$.`,
    { figure: { kind: 'curve', x: [-1.4, 3.3], y: [-3, 3.2], poly: [1, -3, 0, 2], points: [{ x: 0, y: 2 }, { x: 2, y: -2 }] }, hint: r`Với ý d, thử thay đúng $m = 2$ rồi đếm nghiệm.` }),
  mc('t04', 1, r`Thể tích khối lăng trụ tam giác đều có cạnh đáy bằng $2$ và chiều cao bằng $3$ là`,
    [r`$\sqrt{3}$`, r`$6$`, r`$3\sqrt{3}$`, r`$6\sqrt{3}$`], 2,
    r`Diện tích tam giác đều cạnh $2$: $\frac{2^2\sqrt{3}}{4} = \sqrt{3}$. Thể tích lăng trụ: $\sqrt{3} \cdot 3 = 3\sqrt{3}$.`,
    { trap: r`Nhân thêm $\frac{1}{3}$ ra $\sqrt{3}$: đó là công thức khối chóp.` }),
  dr('t06', 1, r`Bảng ghi điểm kiểm tra của $40$ học sinh. Kéo giá trị đúng vào từng ô.`,
    ['7', '7,35', '7,5', '8', '12'],
    [[r`Mốt của mẫu số liệu`, '8'], [r`Trung vị của mẫu số liệu`, '7,5'], [r`Số trung bình`, '7,35']],
    r`Mốt là điểm có nhiều học sinh nhất: $8$ (có $12$ em).
Trung vị là trung bình của giá trị thứ $20$ và $21$. Cộng dồn: $4, 10, 20, 32, 40$. Giá trị thứ $20$ là $7$, thứ $21$ là $8$, nên trung vị $7{,}5$.
Trung bình: $\frac{20 + 36 + 70 + 96 + 72}{40} = \frac{294}{40} = 7{,}35$.`,
    { table: { headers: ['Điểm', '5', '6', '7', '8', '9'], rows: [['Số học sinh', '4', '6', '10', '12', '8']] }, hint: r`Cỡ mẫu chẵn nên trung vị nằm giữa giá trị thứ $20$ và $21$.`, trap: r`Mốt là **giá trị** $8$, không phải tần số $12$.` }),
  nu('t03', 1, r`Cho $F(x)$ là nguyên hàm của $f(x) = 6x^2 - 4$ thỏa mãn $F(1) = 2$. Tính $F(2)$.`, 12, '12',
    r`$F(x) = 2x^3 - 4x + C$. $F(1) = -2 + C = 2 \Rightarrow C = 4$. $F(2) = 16 - 8 + 4 = 12$.
Cách khác: $F(2) = F(1) + \int_1^2 f(x)\,dx = 2 + 10 = 12$.`,
    { hint: r`Tìm $C$ từ $F(1) = 2$.` }),
  tf('t05', 1, r`Cấp số nhân $(u_n)$ có $u_1 = 2$ và công bội $q = -3$. Xét các mệnh đề sau.`,
    [[r`$u_4 = -54$.`, true], [r`Tổng $4$ số hạng đầu bằng $-40$.`, true], [r`$(u_n)$ là dãy số giảm.`, false], [r`Số $1458$ là số hạng thứ $7$ của dãy.`, true]],
    r`a) Đúng: $u_4 = 2 \cdot (-3)^3 = -54$.
b) Đúng: $2 - 6 + 18 - 54 = -40$.
c) Sai: $2, -6, 18, -54, \dots$ đổi dấu liên tục, không tăng cũng không giảm.
d) Đúng: $u_7 = 2 \cdot (-3)^6 = 2 \cdot 729 = 1458$.`,
    { hint: r`Viết ra vài số hạng đầu.` }),
  mc('t04', 1, r`Tiếp tuyến của đường tròn $(x - 1)^2 + (y - 2)^2 = 25$ tại điểm $M(4; 6)$ có phương trình`,
    [r`$4x - 3y + 2 = 0$`, r`$3x + 4y - 36 = 0$`, r`$3x + 4y - 11 = 0$`, r`$4x + 3y - 34 = 0$`], 1,
    r`Tâm $I(1; 2)$. Tiếp tuyến vuông góc với bán kính $IM$ nên nhận $\vec{IM} = (3; 4)$ làm vectơ pháp tuyến.
$3(x - 4) + 4(y - 6) = 0 \Leftrightarrow 3x + 4y - 36 = 0$.`,
    { hint: r`Bán kính tới tiếp điểm và tiếp tuyến có quan hệ gì?`, trap: r`$4x - 3y + 2 = 0$ là đường thẳng $IM$. $3x + 4y - 11 = 0$ đi qua tâm chứ không qua $M$.` }),
  nu('t06', 1, r`Gieo đồng thời hai con xúc xắc cân đối. Xác suất để có ít nhất một con xuất hiện mặt $6$ chấm bằng bao nhiêu? (Nhập phân số.)`, 11 / 36, '11/36',
    r`Biến cố đối: không con nào ra $6$, xác suất $\frac{5}{6} \cdot \frac{5}{6} = \frac{25}{36}$. Vậy xác suất cần tìm $1 - \frac{25}{36} = \frac{11}{36}$.`,
    { hint: r`"Ít nhất một" thường dễ tính qua biến cố đối.`, trap: r`$\frac{1}{6} + \frac{1}{6} = \frac{12}{36}$ đếm hai lần trường hợp cả hai con cùng ra $6$.` }),
  mc('t01', 1, r`$12$ công nhân dự định làm xong một việc trong $15$ ngày. Sau $5$ ngày, có thêm $8$ công nhân (năng suất như nhau) đến làm cùng. Tính từ lúc bắt đầu, công việc hoàn thành sau`,
    ['6 ngày', '9 ngày', '11 ngày', '14 ngày'], 2,
    r`Toàn bộ công việc: $12 \cdot 15 = 180$ công. Sau $5$ ngày đã làm $60$ công, còn $120$.
Với $20$ người cần $120 : 20 = 6$ ngày nữa. Tổng cộng $5 + 6 = 11$ ngày.`,
    { hint: r`Đo công việc bằng "công" (số người nhân số ngày).`, trap: r`Trả lời $6$: đó là số ngày làm **thêm**, đề hỏi tính từ lúc bắt đầu.` }),

  // Mức 2
  nu('t02', 2, r`Có bao nhiêu giá trị nguyên của $m$ để hàm số $y = \dfrac{mx + 4}{x + m}$ nghịch biến trên từng khoảng xác định?`, 3, '3',
    r`$y' = \dfrac{m^2 - 4}{(x + m)^2}$. Nghịch biến khi $m^2 - 4 < 0 \Leftrightarrow -2 < m < 2$. Các giá trị nguyên: $-1, 0, 1$.`,
    { hint: r`Dấu của $y'$ chỉ phụ thuộc tử số $ad - bc$.`, trap: r`Lấy cả $m = \pm 2$ (ra $5$). Khi đó hàm số trở thành hằng số, không nghịch biến.` }),
  mc('t01', 2, r`Chữ số tận cùng của $7^{2026} + 3^{2027}$ là`,
    ['0', '2', '4', '6'], 3,
    r`Tận cùng của $7^n$ lặp theo chu kì $4$: $7, 9, 3, 1$. $2026$ chia $4$ dư $2$ nên tận cùng là $9$.
Tận cùng của $3^n$ lặp theo chu kì $4$: $3, 9, 7, 1$. $2027$ chia $4$ dư $3$ nên tận cùng là $7$.
$9 + 7 = 16$, tận cùng là $6$.`,
    { hint: r`Viết chữ số tận cùng của vài lũy thừa đầu để thấy chu kì.` }),
  nu('t03', 2, r`Một bể đang có $20$ lít nước. Từ $t = 0$, nước chảy vào bể với tốc độ $r(t) = 12 - 2t$ (lít/phút); khi $r(t) < 0$ nghĩa là nước chảy ra. Lượng nước lớn nhất trong bể đạt được là bao nhiêu lít?`, 56, '56',
    r`Lượng nước tăng khi $r(t) > 0$, tức $t < 6$, rồi giảm. Lớn nhất tại $t = 6$:
$20 + \int_0^6 (12 - 2t)\,dt = 20 + [12t - t^2]_0^6 = 20 + 36 = 56$ lít.`,
    { hint: r`Lượng nước đạt lớn nhất khi tốc độ chảy vào bằng bao nhiêu?`, trap: r`Quên $20$ lít có sẵn sẽ ra $36$.` }),
  mc('t04', 2, r`Hình chóp tứ giác đều có cạnh đáy bằng $2$ và cạnh bên bằng $\sqrt{5}$. Góc giữa mặt bên và mặt đáy bằng`,
    [r`$30^\circ$`, r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`], 2,
    r`Gọi $O$ là tâm đáy: $OA = \sqrt{2}$, chiều cao $SO = \sqrt{5 - 2} = \sqrt{3}$.
Gọi $M$ là trung điểm một cạnh đáy: $OM = 1$. Góc giữa mặt bên và đáy là $\widehat{SMO}$, $\tan\widehat{SMO} = \sqrt{3}$, nên góc bằng $60^\circ$.`,
    { hint: r`Góc giữa mặt bên và đáy nhìn từ **trung điểm cạnh đáy**, không phải từ đỉnh đáy.`, trap: r`Tính $\widehat{SAO}$ là góc của **cạnh** bên với đáy.` }),
  mu('t06', 2, r`Cho hai biến cố $A, B$ với $P(A) = 0{,}5$; $P(B) = 0{,}4$; $P(AB) = 0{,}2$. Chọn **tất cả** khẳng định đúng.`,
    [r`$A$ và $B$ độc lập.`, r`$A$ và $B$ xung khắc.`, r`$P(A \cup B) = 0{,}7$.`, r`$P(A \mid B) = 0{,}5$.`], [0, 2, 3],
    r`A đúng: $P(A)P(B) = 0{,}5 \cdot 0{,}4 = 0{,}2 = P(AB)$.
B sai: xung khắc thì $P(AB) = 0$.
C đúng: $0{,}5 + 0{,}4 - 0{,}2 = 0{,}7$.
D đúng: $\frac{0{,}2}{0{,}4} = 0{,}5 = P(A)$, khớp với việc hai biến cố độc lập.`,
    { hint: r`Độc lập: kiểm tra $P(AB) = P(A)P(B)$. Xung khắc: kiểm tra $P(AB) = 0$.`, trap: r`Độc lập và xung khắc là hai khái niệm khác hẳn nhau.` }),
  nu('t05', 2, r`Một chất phóng xạ có chu kì bán rã $8$ ngày. Sau $32$ ngày còn lại $5\text{ g}$. Khối lượng ban đầu là bao nhiêu gam?`, 80, '80',
    r`$32 : 8 = 4$ chu kì, mỗi chu kì còn một nửa. Đi ngược lại thì nhân đôi $4$ lần: $5 \cdot 2^4 = 80\text{ g}$.`,
    { hint: r`$32$ ngày là mấy lần giảm một nửa?`, trap: r`Nhân với $4$ thay vì với $2^4$.` }),
  dr('t02', 2, r`Cho hàm số $y = \dfrac{x^2 - 3x + 6}{x - 1}$. Kéo giá trị đúng vào từng ô.`,
    ['-5', '3', '-1', '5', r`$y = x - 2$`, r`$y = x - 4$`],
    [[r`Giá trị cực đại`, '-5'], [r`Giá trị cực tiểu`, '3'], [r`Tiệm cận xiên`, r`$y = x - 2$`]],
    r`Chia đa thức: $y = x - 2 + \dfrac{4}{x - 1}$, nên tiệm cận xiên là $y = x - 2$.
$y' = 1 - \dfrac{4}{(x - 1)^2} = 0 \Leftrightarrow x = -1$ hoặc $x = 3$.
$x = -1$: $y = -5$ (cực đại). $x = 3$: $y = 3$ (cực tiểu).
Giá trị cực đại nhỏ hơn giá trị cực tiểu: điều này bình thường vì chúng nằm trên hai nhánh khác nhau.`,
    { hint: r`Chia tử cho mẫu trước, mọi thứ sẽ gọn hơn.`, trap: r`Đảo $-5$ và $3$ vì nghĩ cực đại phải lớn hơn cực tiểu.` }),
  tf('t04', 2, r`Trong không gian $Oxyz$, cho đường thẳng $d: \dfrac{x - 1}{2} = \dfrac{y + 1}{1} = \dfrac{z - 2}{-2}$ và mặt phẳng $(P): x + 2y + 2z - 6 = 0$. Xét các mệnh đề sau.`,
    [[r`$\vec{u} = (2; 1; -2)$ là một vectơ chỉ phương của $d$.`, true], [r`$d$ vuông góc với $(P)$.`, false], [r`$d$ song song với $(P)$.`, true], [r`Khoảng cách giữa $d$ và $(P)$ bằng $1$.`, true]],
    r`$\vec{u} \cdot \vec{n} = 2 \cdot 1 + 1 \cdot 2 + (-2) \cdot 2 = 0$ nên $d$ song song với $(P)$ hoặc nằm trong $(P)$.
Điểm $M(1; -1; 2) \in d$: $1 - 2 + 4 - 6 = -3 \ne 0$, vậy $d \parallel (P)$.
Khoảng cách: $\dfrac{|-3|}{\sqrt{1 + 4 + 4}} = 1$.`,
    { hint: r`Tính $\vec{u} \cdot \vec{n}$ rồi thử một điểm của $d$ vào $(P)$.`, trap: r`$\vec{u} \cdot \vec{n} = 0$ nghĩa là $\vec{u} \perp \vec{n}$, tức $d$ **song song** (hoặc nằm trong), không phải vuông góc.` }),
  nu('t01', 2, r`Một số có hai chữ số với tổng hai chữ số bằng $11$. Đổi chỗ hai chữ số được số mới lớn hơn số cũ $27$ đơn vị. Tìm số ban đầu.`, 47, '47',
    r`Gọi số cần tìm là $\overline{ab}$: $a + b = 11$ và $(10b + a) - (10a + b) = 9(b - a) = 27 \Rightarrow b - a = 3$.
Giải ra $a = 4, b = 7$. Thử lại: $74 - 47 = 27$.`,
    { hint: r`Hiệu của số đảo và số ban đầu luôn là $9$ lần hiệu hai chữ số.` }),
  mc('t05', 2, r`Cho $\sin a = \dfrac{3}{5}$ với $\dfrac{\pi}{2} < a < \pi$. Giá trị $\cos\left(a + \dfrac{\pi}{3}\right)$ bằng`,
    [r`$\dfrac{4 - 3\sqrt{3}}{10}$`, r`$\dfrac{-4 - 3\sqrt{3}}{10}$`, r`$\dfrac{-4 + 3\sqrt{3}}{10}$`, r`$\dfrac{4 + 3\sqrt{3}}{10}$`], 1,
    r`$a$ ở góc phần tư thứ hai nên $\cos a = -\frac{4}{5}$.
$\cos\left(a + \frac{\pi}{3}\right) = \cos a \cos\frac{\pi}{3} - \sin a \sin\frac{\pi}{3} = -\frac{4}{10} - \frac{3\sqrt{3}}{10} = \frac{-4 - 3\sqrt{3}}{10}$.`,
    { hint: r`Xác định dấu của $\cos a$ trước.`, trap: r`Lấy $\cos a = +\frac{4}{5}$ sẽ ra $\frac{4 - 3\sqrt{3}}{10}$, có sẵn trong đáp án.` }),
  nu('t06', 2, r`Mẫu số liệu $2;\ 4;\ 4;\ 4;\ 5;\ 5;\ 7;\ 9$. Mỗi giá trị $x$ được đổi thành $3x + 1$. Độ lệch chuẩn của mẫu mới bằng bao nhiêu?`, 6, '6',
    r`Mẫu cũ có trung bình $5$. Tổng bình phương độ lệch: $9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32$, phương sai $\frac{32}{8} = 4$, độ lệch chuẩn $2$.
Nhân mỗi giá trị với $3$ thì độ lệch chuẩn nhân $3$; cộng $1$ không ảnh hưởng. Kết quả $6$.`,
    { hint: r`Phép cộng thêm hằng số có làm số liệu phân tán hơn không?`, trap: r`Nhân với $9$: đó là quy tắc của **phương sai**.` }),
  tf('t03', 2, r`Hình vẽ biểu diễn vận tốc của một xe theo thời gian. Xét các mệnh đề sau.`,
    [[r`Trong $4$ giây đầu, gia tốc của xe là $2\text{ m/s}^2$.`, true], [r`Quãng đường xe đi trong $14$ giây là $80\text{ m}$.`, true], [r`Tốc độ trung bình của xe trong $14$ giây là $8\text{ m/s}$.`, false], [r`Xe đi $40\text{ m}$ đầu tiên trong $7$ giây.`, true]],
    r`a) Đúng: $\frac{8 - 0}{4} = 2$.
b) Đúng: diện tích hình thang $\frac{(14 + 6) \cdot 8}{2} = 80$.
c) Sai: $\frac{80}{14} \approx 5{,}7\text{ m/s}$. Số $8$ là tốc độ lớn nhất.
d) Đúng: $4$ giây đầu đi $16\text{ m}$, còn $24\text{ m}$ ở tốc độ $8\text{ m/s}$ mất $3$ giây, tổng $7$ giây.`,
    { figure: { kind: 'lines', x: [0, 14], dx: 2, y: [0, 10], dy: 2, xl: 't (giây)', yl: 'v (m/s)', series: [{ name: 'v', pts: [[0, 0], [4, 8], [10, 8], [14, 0]] }] }, hint: r`Quãng đường là diện tích dưới đồ thị vận tốc.` }),

  // Mức 3
  nu('t02', 3, r`Một cửa hàng nhập áo với giá $20$ nghìn đồng một chiếc. Nếu bán $40$ nghìn đồng một chiếc thì mỗi ngày bán được $100$ chiếc. Cứ giảm giá $1$ nghìn đồng thì bán thêm được $10$ chiếc. Để lợi nhuận mỗi ngày lớn nhất, cửa hàng nên bán với giá bao nhiêu nghìn đồng một chiếc?`, 35, '35',
    r`Gọi $x$ là số nghìn đồng giảm. Lãi mỗi chiếc $20 - x$, số chiếc bán được $100 + 10x$.
Lợi nhuận $L(x) = (20 - x)(100 + 10x) = -10x^2 + 100x + 2000$, lớn nhất khi $x = 5$.
Giá bán $40 - 5 = 35$ nghìn đồng, lợi nhuận $2250$ nghìn đồng.`,
    { hint: r`Đặt ẩn là số tiền **giảm**, không phải giá bán.`, trap: r`Trả lời $5$ (mức giảm) thay vì $35$ (giá bán).` }),
  mc('t02', 3, r`Tìm tất cả giá trị của $m$ để hàm số $y = x^3 - 3mx^2 + 3(m^2 - 1)x + 1$ đạt cực tiểu tại $x = 2$.`,
    [r`$m = 3$`, r`$m = 1$ hoặc $m = 3$`, r`$m = 1$`, r`Không có $m$`], 2,
    r`$y' = 3(x^2 - 2mx + m^2 - 1) = 3(x - m + 1)(x - m - 1)$, nghiệm $x = m - 1$ và $x = m + 1$.
Hệ số bậc ba dương nên nghiệm lớn $x = m + 1$ là điểm cực tiểu. $m + 1 = 2 \Rightarrow m = 1$.
Với $m = 3$, $x = 2 = m - 1$ là điểm cực **đại**.`,
    { hint: r`$y'(2) = 0$ mới là điều kiện cần. Phải kiểm tra đó là cực đại hay cực tiểu.`, trap: r`Chọn "$m = 1$ hoặc $m = 3$" vì chỉ giải $y'(2) = 0$ mà không thử lại.` }),
  mc('t01', 3, r`Số $2027!$ có tận cùng bằng bao nhiêu chữ số $0$?`,
    ['405', '486', '506', '505'], 3,
    r`Mỗi chữ số $0$ tận cùng cần một cặp thừa số $2 \cdot 5$. Thừa số $2$ dư thừa nên chỉ đếm thừa số $5$:
$\left\lfloor\frac{2027}{5}\right\rfloor + \left\lfloor\frac{2027}{25}\right\rfloor + \left\lfloor\frac{2027}{125}\right\rfloor + \left\lfloor\frac{2027}{625}\right\rfloor = 405 + 81 + 16 + 3 = 505$.`,
    { hint: r`Số như $25$ đóng góp hai thừa số $5$.`, trap: r`Dừng ở $405$ là chỉ đếm bội của $5$ mà quên bội của $25, 125, 625$.` }),
  nu('t04', 3, r`Tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc, $OA = 3$, $OB = 6$, $OC = 3$. Khoảng cách từ $O$ đến mặt phẳng $(ABC)$ bằng bao nhiêu?`, 2, '2',
    r`$\dfrac{1}{d^2} = \dfrac{1}{OA^2} + \dfrac{1}{OB^2} + \dfrac{1}{OC^2} = \dfrac{1}{9} + \dfrac{1}{36} + \dfrac{1}{9} = \dfrac{9}{36} = \dfrac{1}{4} \Rightarrow d = 2$.
Cách khác: mặt phẳng $\frac{x}{3} + \frac{y}{6} + \frac{z}{3} = 1 \Leftrightarrow 2x + y + 2z - 6 = 0$, $d = \frac{6}{3} = 2$.`,
    { hint: r`Ba cạnh đôi một vuông góc gợi ý đặt hệ trục tại $O$.` }),
  nu('t06', 3, r`Một hộp có $10$ thẻ đánh số từ $1$ đến $10$. Rút ngẫu nhiên $3$ thẻ. Xác suất để tích ba số trên thẻ chia hết cho $3$ bằng bao nhiêu? (Nhập phân số tối giản.)`, 17 / 24, '17/24',
    r`Tích chia hết cho $3$ khi có ít nhất một thẻ là $3, 6, 9$.
Biến cố đối: cả ba thẻ lấy từ $7$ số còn lại, $C_7^3 = 35$ cách trên $C_{10}^3 = 120$.
$P = 1 - \frac{35}{120} = 1 - \frac{7}{24} = \frac{17}{24}$.`,
    { hint: r`Khi nào tích **không** chia hết cho $3$?` }),
  mc('t05', 3, r`Có bao nhiêu giá trị nguyên của $m$ nhỏ hơn $10$ để phương trình $4^x - 2m \cdot 2^x + m + 2 = 0$ có hai nghiệm phân biệt?`,
    ['6', '7', '8', '9'], 1,
    r`Đặt $t = 2^x > 0$: $t^2 - 2mt + m + 2 = 0$ cần có hai nghiệm **dương** phân biệt.
$\Delta' = m^2 - m - 2 > 0 \Leftrightarrow m < -1$ hoặc $m > 2$; tổng $2m > 0$; tích $m + 2 > 0$.
Giao lại: $m > 2$. Các giá trị nguyên nhỏ hơn $10$: $3, 4, \dots, 9$, có $7$ số.`,
    { hint: r`Mỗi $t > 0$ cho đúng một $x$. Vậy $t$ phải thỏa điều kiện gì?`, trap: r`Chỉ xét $\Delta' > 0$ sẽ nhận nhầm cả $m < -1$, khi đó $t$ không cùng dương.` }),
  mc('t03', 3, r`Một cổng hình parabol cao $8\text{ m}$, chân cổng rộng $8\text{ m}$. Người ta lắp một cửa hình chữ nhật rộng $4\text{ m}$, đặt giữa cổng, hai góc trên chạm parabol. Diện tích phần còn lại của cổng là`,
    [r`$\dfrac{128}{3}\text{ m}^2$`, r`$24\text{ m}^2$`, r`$\dfrac{56}{3}\text{ m}^2$`, r`$\dfrac{64}{3}\text{ m}^2$`], 2,
    r`Đặt gốc tại chính giữa chân cổng: $y = 8 - \frac{x^2}{2}$ (vì $y(4) = 0$).
Diện tích cổng: $\int_{-4}^{4}\left(8 - \frac{x^2}{2}\right)dx = \frac{128}{3}$.
Góc trên của cửa ở $x = \pm 2$: cao $8 - 2 = 6\text{ m}$, diện tích cửa $4 \cdot 6 = 24$.
Còn lại $\frac{128}{3} - 24 = \frac{56}{3}\text{ m}^2$.`,
    { hint: r`Đặt hệ trục sao cho trục $Oy$ là trục đối xứng của cổng.` }),
  tf('t04', 3, r`Cho khối chóp $S.ABC$ có thể tích $V$. Gọi $M, N, P$ lần lượt là trung điểm của $SB, SC, SA$. Xét các mệnh đề sau.`,
    [[r`Khối chóp $S.AMN$ có thể tích bằng $\dfrac{V}{4}$.`, true], [r`Khối chóp $A.BCNM$ có thể tích bằng $\dfrac{3V}{4}$.`, true], [r`$MN$ song song với mặt phẳng $(ABC)$.`, true], [r`Khối chóp $S.PMN$ có thể tích bằng $\dfrac{V}{6}$.`, false]],
    r`a) Đúng: $\frac{V_{S.AMN}}{V} = \frac{SA}{SA} \cdot \frac{SM}{SB} \cdot \frac{SN}{SC} = \frac{1}{4}$.
b) Đúng: phần còn lại của khối chóp, $V - \frac{V}{4}$.
c) Đúng: $MN$ là đường trung bình của tam giác $SBC$ nên $MN \parallel BC$.
d) Sai: cả ba cạnh đều bị chia đôi nên tỉ số là $\frac{1}{8}$.`,
    { hint: r`Dùng công thức tỉ số thể tích với ba cạnh cùng xuất phát từ $S$.` }),
  mc('t06', 3, r`Có bao nhiêu cách chia $8$ quyển vở giống hệt nhau cho $3$ bạn sao cho bạn nào cũng có ít nhất một quyển?`,
    ['56', '45', '28', '21'], 3,
    r`Xếp $8$ quyển thành một hàng, giữa chúng có $7$ khe. Đặt $2$ vách ngăn vào $2$ khe khác nhau để chia thành $3$ phần, phần nào cũng có ít nhất một quyển.
Số cách: $C_7^2 = 21$.`,
    { hint: r`Các quyển vở giống nhau nên chỉ quan tâm mỗi bạn được bao nhiêu quyển.`, trap: r`$C_{10}^2 = 45$ là số cách khi cho phép có bạn không được quyển nào.` }),
  nu('t01', 3, r`Có bao nhiêu số nguyên $n$ để $\dfrac{3n + 7}{n - 1}$ là số nguyên?`, 8, '8',
    r`$\dfrac{3n + 7}{n - 1} = \dfrac{3(n - 1) + 10}{n - 1} = 3 + \dfrac{10}{n - 1}$.
Cần $n - 1$ là ước của $10$: $\pm 1, \pm 2, \pm 5, \pm 10$, có $8$ giá trị.`,
    { hint: r`Tách phần nguyên ra, chỉ còn một phân số có tử là hằng số.`, trap: r`Quên các ước âm nên chỉ đếm được $4$.` }),
  mu('t02', 3, r`Cho hàm số $f(x) = x^4 - 2mx^2 + 1$ với $m$ là tham số. Chọn **tất cả** khẳng định đúng.`,
    [r`Với $m \le 0$, hàm số có đúng một điểm cực trị.`, r`Với $m = 1$, ba điểm cực trị của đồ thị tạo thành tam giác vuông cân.`, r`Với $m = 4$, khoảng cách giữa hai điểm cực tiểu của đồ thị bằng $4$.`, r`Với $m > 0$, giá trị nhỏ nhất của hàm số bằng $1$.`], [0, 1, 2],
    r`$f'(x) = 4x(x^2 - m)$.
A đúng: $m \le 0$ thì $f'$ chỉ đổi dấu tại $x = 0$.
B đúng: các điểm $(0; 1), (\pm 1; 0)$. Hai cạnh từ $(0; 1)$ có hệ số góc $\pm 1$ nên vuông góc và bằng nhau.
C đúng: cực tiểu tại $x = \pm 2$, cùng tung độ, cách nhau $4$.
D sai: giá trị nhỏ nhất là $f(\pm\sqrt{m}) = 1 - m^2 < 1$.`,
    { hint: r`Tìm $x$ và $y$ của ba điểm cực trị theo $m$ trước khi xét từng ý.` }),
  dr('t05', 3, r`Một vòng đu quay có bán kính $20\text{ m}$, tâm cách mặt đất $22\text{ m}$, quay đều một vòng hết $12$ phút. Một người bước lên cabin ở vị trí thấp nhất lúc $t = 0$. Kéo giá trị đúng vào từng ô.`,
    ['4', '6', '8', '12', '32', '42'],
    [[r`Độ cao (m) của người đó lúc $t = 4$ phút`, '32'], [r`Lần đầu lên đến điểm cao nhất sau (phút)`, '6'], [r`Trong một vòng, thời gian (phút) ở độ cao trên $32\text{ m}$`, '4']],
    r`Độ cao: $h(t) = 22 - 20\cos\frac{\pi t}{6}$ (tại $t = 0$ bằng $2$, thấp nhất).
$h(4) = 22 - 20\cos\frac{2\pi}{3} = 22 + 10 = 32$.
Cao nhất sau nửa vòng: $6$ phút.
$h > 32 \Leftrightarrow \cos\frac{\pi t}{6} < -\frac{1}{2} \Leftrightarrow 4 < t < 8$, tức $4$ phút.`,
    { hint: r`Bắt đầu ở điểm thấp nhất nên dùng $-\cos$. Vẽ vòng tròn và đánh dấu mốc $t = 4$, $t = 8$.` }),
];

// ───────────── TƯ DUY ĐỌC HIỂU ─────────────
const reading = [
  {
    title: 'Trí nhớ không phải là nhà kho',
    topic: 'Tâm lí học',
    paragraphs: [
      'Đêm trước ngày thi, nhiều học sinh làm cùng một việc: mở vở ra và đọc lại. Đọc lần thứ hai trôi chảy hơn lần thứ nhất, lần thứ ba trôi chảy hơn nữa, và cảm giác yên tâm lớn dần theo số lần đọc. Cảm giác ấy dễ hiểu nếu ta hình dung trí nhớ như một nhà kho: cất càng nhiều lần thì đồ càng nằm chắc. Nhưng một loạt nghiên cứu trong tâm lí học nhận thức cho thấy hình dung này sai ở điểm quan trọng nhất, và cảm giác yên tâm kia thường đánh lừa chúng ta.',
      'Năm 2006, Henry Roediger và Jeffrey Karpicke cho sinh viên đọc những đoạn văn khoa học ngắn. Sau lần đọc đầu, một nhóm được đọc lại đoạn văn, nhóm kia không được đọc lại mà phải viết ra tất cả những gì mình nhớ. Kiểm tra sau năm phút, nhóm đọc lại nhớ nhiều hơn: 81% so với 75%. Nếu dừng ở đây, ta sẽ kết luận đọc lại là cách học tốt. Nhưng khi kiểm tra sau một tuần, thứ tự đảo ngược. Nhóm từng tự viết lại còn nhớ 56%, nhóm đọc lại chỉ còn 42%.',
      'Điều gì đã xảy ra? Khi cố nhớ lại, ta không chỉ kiểm tra xem kiến thức còn đó hay không. Chính nỗ lực lôi nó ra làm thay đổi nó: đường dẫn đến kiến thức được đi thêm một lần nên lần sau dễ đi hơn. Đọc lại thì khác. Mắt lướt qua những dòng chữ quen, não ghi nhận sự quen thuộc, và ta nhầm sự quen thuộc ấy với hiểu biết. Các nhà nghiên cứu gọi đây là ảo giác thành thạo. Nhận ra một câu khi nhìn thấy nó dễ hơn nhiều so với tự nói ra câu ấy khi trang giấy trống trơn.',
      'Đáng chú ý là người học hiếm khi tự phát hiện điều này. Trong thí nghiệm trên, khi được hỏi ai sẽ nhớ tốt hơn sau một tuần, nhóm đọc lại tự tin hơn hẳn nhóm phải viết lại. Lí do nằm ở cảm giác khi học. Tự nhớ lại vừa chậm, vừa mệt, vừa phơi bày những chỗ trống, nên người học tưởng mình đang học kém. Đọc lại thì êm ái. Ta đánh giá cách học bằng độ dễ chịu của nó, trong khi thứ quyết định kết quả lại thường là độ khó vừa phải mà nó đòi hỏi.',
      'Thời điểm ôn cũng quan trọng như cách ôn. Cùng ba giờ học, chia thành ba buổi cách nhau vài ngày cho kết quả bền hơn dồn vào một tối. Nghe có vẻ nghịch lí: giữa các buổi ta quên bớt, vậy sao lại nhớ lâu hơn? Chính vì đã quên một phần nên lần nhớ lại sau phải gắng sức hơn, và sự gắng sức đó để lại dấu vết sâu hơn. Tuy vậy, khoảng cách quá dài khiến người học không còn gì để nhớ lại và phải học lại từ đầu. Khoảng cách tốt là khoảng cách đủ để thấy khó, nhưng chưa đủ để trắng tay.',
      'Không nên hiểu những kết quả này thành khẩu hiệu "cứ làm đề là giỏi". Tự kiểm tra chỉ có ích khi đi kèm việc xem lại chỗ sai; nếu không, người học có thể nhớ kĩ chính câu trả lời sai của mình. Với kiến thức hoàn toàn mới, cần có một lần học tử tế trước đã, vì không ai nhớ lại được điều chưa từng hiểu. Phần lớn thí nghiệm cũng dùng văn bản ngắn và danh sách từ; với những kĩ năng phức tạp như chứng minh một bài toán, lợi ích vẫn có nhưng khó đo hơn.',
      'Điều có thể mang theo khá đơn giản. Gấp vở lại sau mỗi mục và thử nói thành lời điều vừa đọc. Quay lại phần ấy sau hai ngày, rồi sau một tuần. Khi thấy khó chịu vì không nhớ ra, đừng vội mở vở. Khoảnh khắc khó chịu đó không phải dấu hiệu việc học đang thất bại. Rất có thể nó là lúc việc học đang diễn ra.',
    ],
    questions: [
      mc('dh02', 2, 'Ý chính của văn bản là gì?',
        ['Đọc lại nhiều lần là cách học vô ích trong mọi trường hợp.', 'Cố gắng tự nhớ lại, có giãn cách và có sửa sai, giúp nhớ bền hơn dù cảm giác khó chịu hơn.', 'Trí nhớ con người kém tin cậy nên cần ghi chép thật nhiều.', 'Học sinh nên làm thật nhiều đề thay cho việc học lí thuyết.'], 1,
        'Phương án B gộp đủ ba ý: tự nhớ lại (đoạn [2], [3]), giãn cách (đoạn [5]), sửa sai (đoạn [6]), và nêu nghịch lí cảm giác (đoạn [4], [7]). A quá mức: sau năm phút, đọc lại còn tốt hơn. D bị đoạn [6] bác bỏ trực tiếp.',
        { hint: 'Ý chính phải khớp cả đoạn [6], nơi tác giả nêu giới hạn.', trap: 'Các từ "mọi trường hợp", "thay cho" thường báo hiệu phương án nói quá.' }),
      mc('dh01', 1, 'Theo đoạn [1], hình ảnh nhà kho được dùng để diễn tả',
        ['cách trí nhớ thực sự hoạt động', 'một cách hiểu phổ biến nhưng sai về trí nhớ', 'nơi học sinh cất vở', 'kết quả của các nghiên cứu tâm lí'], 1,
        'Đoạn [1] nói các nghiên cứu "cho thấy hình dung này sai ở điểm quan trọng nhất".'),
      nu('dh01', 1, 'Theo đoạn [2], sau một tuần, nhóm tự viết lại nhớ hơn nhóm đọc lại bao nhiêu điểm phần trăm?', 14, '14',
        '$56 - 42 = 14$ điểm phần trăm.', { hint: 'Chú ý mốc thời gian: sau một tuần, không phải sau năm phút.', trap: 'Lấy nhầm số liệu sau năm phút sẽ ra 6.' }),
      tx('dh01', 1, 'Điền cụm từ nguyên văn trong đoạn [3]: Việc nhầm cảm giác quen thuộc với hiểu biết được các nhà nghiên cứu gọi là ………', ['ảo giác thành thạo'],
        'Đoạn [3]: "Các nhà nghiên cứu gọi đây là ảo giác thành thạo."', { hint: 'Tìm câu bắt đầu bằng "Các nhà nghiên cứu gọi đây là".' }),
      tf('dh01', 2, 'Dựa vào đoạn [2] và [4], xét tính đúng, sai của các nhận định sau.',
        [['Kiểm tra sau năm phút, nhóm đọc lại nhớ tốt hơn.', true], ['Nhóm tự viết lại tin rằng mình sẽ nhớ tốt hơn nhóm kia.', false], ['Mức giảm trí nhớ từ năm phút đến một tuần của nhóm đọc lại lớn hơn nhóm tự viết lại.', true]],
        'a) Đúng: 81% so với 75%.\nb) Sai: đoạn [4] nói nhóm đọc lại tự tin hơn hẳn.\nc) Đúng: nhóm đọc lại giảm $81 - 42 = 39$ điểm; nhóm tự viết giảm $75 - 56 = 19$ điểm.'),
      mc('dh02', 3, 'Vì sao tác giả viết "Nếu dừng ở đây, ta sẽ kết luận đọc lại là cách học tốt"?',
        ['Để thừa nhận thí nghiệm có lỗi thiết kế.', 'Để cho thấy thời điểm đo có thể đảo ngược kết luận.', 'Để khuyên người đọc không nên đọc tiếp các nghiên cứu.', 'Để chứng minh nhóm đọc lại thông minh hơn.'], 1,
        'Cùng thí nghiệm, đo sau năm phút và đo sau một tuần cho thứ tự ngược nhau. Câu này chuẩn bị cho sự đảo ngược ở câu sau.', { hint: 'Đọc câu ngay sau, bắt đầu bằng "Nhưng".' }),
      dr('dh01', 1, 'Theo đoạn [5], kéo cụm từ thích hợp vào chỗ trống.',
        ['gắng sức hơn', 'dễ dàng hơn', 'học lại từ đầu', 'nhớ mãi mãi'],
        [['Quên bớt một phần khiến lần nhớ lại sau phải', 'gắng sức hơn'], ['Nếu khoảng cách quá dài, người học phải', 'học lại từ đầu']],
        'Đoạn [5] nêu trực tiếp cả hai ý.', { hint: 'Tìm từ "gắng sức" và cụm "khoảng cách quá dài".' }),
      mu('dh02', 3, 'Chọn **tất cả** giới hạn mà tác giả nêu ra về việc tự kiểm tra.',
        ['Nếu không xem lại chỗ sai, người học có thể nhớ câu trả lời sai.', 'Kiến thức mới cần được học hiểu trước khi tự kiểm tra.', 'Tự kiểm tra làm người học mất tự tin vĩnh viễn.', 'Bằng chứng phần lớn đến từ các bài ngắn, khó đo với kĩ năng phức tạp.'], [0, 1, 3],
        'Đoạn [6] nêu lần lượt A, B, D. Đoạn [4] chỉ nói người học tưởng mình học kém, không nói mất tự tin vĩnh viễn.'),
      mc('dh02', 2, 'Tình huống nào minh hoạ rõ nhất cho "ảo giác thành thạo"?',
        ['Nam làm sai một bài, xem lời giải rồi tự làm lại sau ba ngày.', 'Lan xem lời giải thấy rất dễ hiểu, đến khi gấp sách lại thì không viết được bước đầu.', 'Hùng quên một công thức và tra lại trong sách.', 'Mai học một bài mới rất chậm nhưng nhớ lâu.'], 1,
        'Lan nhầm cảm giác quen, dễ hiểu khi nhìn lời giải với khả năng tự làm. Đó chính là nhầm sự quen thuộc với hiểu biết.', { hint: 'Ảo giác nằm ở chỗ "tưởng là biết" nhưng không tự làm được.' }),
      mc('dh02', 3, 'Từ văn bản có thể suy ra điều gì về hai học sinh cùng ôn một chương trong ba giờ: Bình học liền một tối, Chi chia ba buổi trong một tuần?',
        ['Ngay sáng hôm sau buổi cuối, Chi chắc chắn đạt điểm cao hơn Bình.', 'Chi có thể thấy việc ôn khó hơn, nhưng nhiều khả năng nhớ bền hơn sau vài tuần.', 'Bình sẽ quên toàn bộ kiến thức.', 'Cách học của hai bạn cho kết quả như nhau vì tổng thời gian bằng nhau.'], 1,
        'Đoạn [5]: giãn cách cho kết quả bền hơn và lần nhớ lại phải gắng sức hơn. A quá chắc chắn: đoạn [2] cho thấy kết quả ngắn hạn có thể khác. C quá mức. D trái với đoạn [5].', { trap: 'A dùng từ "chắc chắn" cho thời điểm mà văn bản không đảm bảo.' }),
    ],
  },
  {
    title: 'Cuộc đua với vi khuẩn',
    topic: 'Y sinh',
    paragraphs: [
      'Tháng 12 năm 1945, trong bài diễn văn nhận giải Nobel, Alexander Fleming dành phần cuối cho một lời cảnh báo. Người phát hiện ra penicillin lo rằng đến lúc ai cũng có thể mua thuốc ở cửa hàng, sẽ có người dùng liều quá thấp. Vi khuẩn không bị giết hết mà được "dạy" cách chống lại thuốc. Khi ấy penicillin vừa cứu vô số thương binh, và lời lo xa nghe có vẻ lạc điệu. Chỉ vài năm sau, các bệnh viện bắt đầu gặp những chủng tụ cầu mà penicillin không còn tác dụng.',
      'Chữ "dạy" của Fleming dễ gây hiểu lầm. Không con vi khuẩn nào học được điều gì. Trong một quần thể hàng tỉ tế bào, lỗi sao chép ADN xảy ra liên tục, và do ngẫu nhiên có vài tế bào mang đột biến giúp chúng chịu được thuốc. Khi chưa có thuốc, đột biến ấy thường vô dụng, thậm chí là gánh nặng. Khi thuốc xuất hiện, mọi tế bào nhạy cảm chết đi, để lại toàn bộ thức ăn và chỗ ở cho số ít sống sót. Thuốc không tạo ra vi khuẩn kháng thuốc. Thuốc chọn chúng.',
      'Năm 2016, một nhóm nghiên cứu ở Đại học Harvard làm cho quá trình này hiện ra trước mắt. Họ dựng một chiếc đĩa nuôi cấy dài hơn một mét, chia thành các dải: hai đầu không có kháng sinh, càng vào giữa nồng độ càng tăng, đến gấp nghìn lần liều đủ giết chủng ban đầu. Vi khuẩn thả ở hai đầu lan rất nhanh rồi dừng lại ở ranh giới dải đầu tiên. Một lúc sau, tại một điểm trên ranh giới, một đột biến xuất hiện và toả ra hình rẻ quạt sang dải kế tiếp. Cứ thế, sau khoảng mười một ngày, chúng chiếm được dải giữa. Điều đáng suy nghĩ là khi thử thả thẳng vi khuẩn vào vùng nồng độ cao, chúng không vượt qua được. Chính những bậc thang nồng độ trung gian đã giúp chúng leo lên.',
      'Vi khuẩn còn có một lối đi tắt mà động vật không có. Gen kháng thuốc thường nằm trên những vòng ADN nhỏ gọi là plasmid, có thể truyền từ tế bào này sang tế bào khác, kể cả khác loài. Nghĩa là một vi khuẩn vô hại trong ruột có thể trao gen kháng thuốc cho một vi khuẩn gây bệnh chưa từng gặp loại thuốc ấy. Vì vậy, kháng thuốc không phải chuyện riêng của người bệnh dùng thuốc sai. Kháng sinh trộn vào thức ăn chăn nuôi hay thải ra sông cũng góp vào cùng một kho gen chung.',
      'Nếu vi khuẩn chạy, sao ta không chạy nhanh hơn bằng thuốc mới? Trở ngại lớn nhất không hẳn nằm trong phòng thí nghiệm. Một loại thuốc huyết áp được uống mỗi ngày suốt nhiều năm. Một kháng sinh được uống vài ngày rồi thôi, và nếu thật sự mới, các bác sĩ sẽ cất nó làm vũ khí dự phòng, càng ít dùng càng tốt. Điều hợp lí với y tế cộng đồng lại là tin xấu với công ti bỏ tiền ra nghiên cứu. Từ sau thập niên 1980, số lớp kháng sinh thực sự mới được đưa vào sử dụng rất ít.',
      'Một số nước thử tách tiền trả cho công ti khỏi lượng thuốc bán ra: nhà nước trả một khoản cố định hằng năm để có quyền dùng khi cần, giống như trả phí cho đội cứu hoả dù trong năm không có đám cháy nào. Song song, giới khoa học quay lại một ý tưởng cũ là dùng thực khuẩn thể, những virus chỉ tấn công vi khuẩn. Chúng rất chọn lọc, không động đến vi khuẩn có ích. Nhưng chính sự chọn lọc ấy khiến bác sĩ phải biết đích xác thủ phạm trước khi điều trị, và vi khuẩn cũng có thể tiến hoá để kháng lại thực khuẩn thể.',
      'Có lẽ từ "cuộc đua" cũng chưa thật đúng, vì nó gợi ra một vạch đích. Không có thuốc nào thắng mãi, bởi mỗi lần dùng là một lần chọn lọc. Mục tiêu thực tế hơn là làm chậm: dùng đúng thuốc, đúng liều, chỉ khi cần, và giữ cho những bậc thang trung gian càng ít càng tốt. Lời cảnh báo năm 1945 không sai. Nó chỉ thiếu một điều: người phải học không phải là vi khuẩn.',
    ],
    questions: [
      mc('dh02', 2, 'Nhận định nào nêu đúng nhất quan điểm của tác giả?',
        ['Con người sẽ thắng vi khuẩn khi tìm được loại kháng sinh đủ mạnh.', 'Kháng thuốc là hệ quả của chọn lọc nên không thể xoá bỏ, chỉ có thể làm chậm bằng cách dùng thuốc hợp lí và thay đổi cách khuyến khích nghiên cứu.', 'Nguyên nhân duy nhất của kháng thuốc là bệnh nhân tự ý bỏ thuốc.', 'Thực khuẩn thể sẽ thay thế hoàn toàn kháng sinh.'], 1,
        'Đoạn [7]: "Không có thuốc nào thắng mãi", mục tiêu là "làm chậm". Đoạn [5], [6] bàn về cách khuyến khích nghiên cứu. C trái với đoạn [4]; D trái với hai câu cuối đoạn [6].', { hint: 'Đoạn cuối nói thẳng mục tiêu thực tế là gì.' }),
      mc('dh01', 1, 'Theo đoạn [1], Fleming lo ngại điều gì?',
        ['Penicillin quá đắt với người nghèo.', 'Người dùng liều quá thấp khiến vi khuẩn không bị giết hết.', 'Penicillin gây hại cho thương binh.', 'Các bệnh viện từ chối dùng penicillin.'], 1,
        'Đoạn [1]: "sẽ có người dùng liều quá thấp. Vi khuẩn không bị giết hết".'),
      mc('dh02', 3, 'Vì sao tác giả cho rằng chữ "dạy" của Fleming dễ gây hiểu lầm?',
        ['Vì vi khuẩn học rất chậm.', 'Vì chữ này gợi ý thuốc khiến từng vi khuẩn thay đổi để thích nghi, trong khi thực ra thuốc chỉ giữ lại những tế bào vốn đã mang đột biến.', 'Vì Fleming không hiểu về ADN.', 'Vì vi khuẩn kháng thuốc đã có trước khi con người xuất hiện.'], 1,
        'Đoạn [2]: đột biến xuất hiện ngẫu nhiên; "Thuốc không tạo ra vi khuẩn kháng thuốc. Thuốc chọn chúng."', { hint: 'So sánh hai động từ "tạo ra" và "chọn" ở cuối đoạn [2].' }),
      dr('dh01', 1, 'Sắp xếp diễn biến trong thí nghiệm ở đoạn [3] bằng cách kéo vào đúng thứ tự.',
        ['Vi khuẩn dừng lại ở ranh giới', 'Đột biến xuất hiện tại một điểm', 'Vi khuẩn lan sang dải kế tiếp', 'Kháng sinh bị phân huỷ hết'],
        [['Bước 1', 'Vi khuẩn dừng lại ở ranh giới'], ['Bước 2', 'Đột biến xuất hiện tại một điểm'], ['Bước 3', 'Vi khuẩn lan sang dải kế tiếp']],
        'Đoạn [3] mô tả đúng trình tự này và lặp lại ở mỗi dải. Văn bản không nói kháng sinh bị phân huỷ.'),
      mc('dh02', 3, 'Chi tiết vi khuẩn không vượt qua được khi thả thẳng vào vùng nồng độ cao gợi ý điều gì cho việc dùng thuốc?',
        ['Nên bắt đầu bằng liều thấp rồi tăng dần để cơ thể quen thuốc.', 'Nên tránh những mức nồng độ lưng chừng, chẳng hạn do uống thiếu liều.', 'Nên ngừng dùng kháng sinh trong mọi trường hợp.', 'Nên dùng liều gấp nghìn lần bình thường.'], 1,
        'Các bậc trung gian giúp vi khuẩn "leo lên". Uống thiếu liều tạo ra đúng những bậc như vậy. Đoạn [7] nhắc lại: "giữ cho những bậc thang trung gian càng ít càng tốt". A làm điều ngược lại.', { hint: 'Tìm chỗ đoạn [7] nhắc lại hình ảnh bậc thang.' }),
      tx('dh01', 1, 'Điền một từ nguyên văn trong đoạn [4]: Gen kháng thuốc thường nằm trên những vòng ADN nhỏ gọi là ………', ['plasmid'],
        'Đoạn [4], câu thứ hai.'),
      tf('dh01', 2, 'Dựa vào đoạn [4], xét tính đúng, sai của các nhận định sau.',
        [['Gen kháng thuốc có thể truyền giữa hai loài vi khuẩn khác nhau.', true], ['Một vi khuẩn chỉ có thể kháng thuốc nếu tổ tiên trực tiếp của nó từng gặp thuốc đó.', false], ['Kháng sinh dùng trong chăn nuôi có thể góp phần gây kháng thuốc ở người.', true]],
        'a) Đúng: "kể cả khác loài".\nb) Sai: nó có thể nhận plasmid từ vi khuẩn khác dù "chưa từng gặp loại thuốc ấy".\nc) Đúng: "góp vào cùng một kho gen chung".'),
      mc('dh01', 2, 'Theo đoạn [5], trở ngại lớn nhất trong việc phát triển kháng sinh mới là',
        ['khoa học không còn ý tưởng', 'thuốc mới càng tốt thì càng ít được dùng, nên công ti khó thu hồi vốn', 'bác sĩ không tin thuốc mới', 'bệnh nhân thích dùng thuốc huyết áp'], 1,
        'Đoạn [5]: thuốc mới được cất làm dự phòng, "điều hợp lí với y tế cộng đồng lại là tin xấu với công ti".'),
      mu('dh02', 2, 'Hình ảnh đội cứu hoả ở đoạn [6] giúp người đọc hiểu những điều nào? Chọn **tất cả** ý đúng.',
        ['Trả tiền cho sự sẵn sàng, không phải cho số lần sử dụng.', 'Thuốc dự phòng vẫn có giá trị dù ít khi dùng đến.', 'Vi khuẩn lây lan nhanh như lửa.', 'Khoản tiền trả là cố định, không phụ thuộc lượng thuốc bán ra.'], [0, 1, 3],
        'So sánh nhắm vào cách trả tiền: phí cố định cho sự sẵn sàng. C chỉ là liên tưởng tới lửa, không phải điểm được so sánh.', { trap: 'C bám vào từ "đám cháy" chứ không bám vào ý so sánh.' }),
      mc('dh02', 3, 'Câu kết "người phải học không phải là vi khuẩn" hàm ý điều gì?',
        ['Vi khuẩn đã đủ thông minh.', 'Con người cần thay đổi cách dùng và quản lí kháng sinh.', 'Fleming nên học thêm về vi khuẩn.', 'Học sinh cần học về vi khuẩn ở trường.'], 1,
        'Câu kết lật lại chữ "dạy" ở đoạn [1]: không phải vi khuẩn học, mà con người phải học cách dùng thuốc đúng, như đã nêu ở câu trước đó.', { hint: 'Nối câu kết với chữ "dạy" trong đoạn đầu.' }),
    ],
  },
];

// ───────────── TƯ DUY KHOA HỌC / GIẢI QUYẾT VẤN ĐỀ ─────────────
const science = [
  {
    title: 'Pin mới và pin cũ', topic: 'Vật lí',
    text: r`Học sinh mắc lần lượt một pin mới và một pin cũ vào mạch có biến trở, đo hiệu điện thế $U$ giữa hai cực pin khi cường độ dòng điện $I$ thay đổi. Lí thuyết cho biết $U = E - Ir$, trong đó $E$ là suất điện động và $r$ là điện trở trong của pin.`,
    figure: { kind: 'lines', x: [0, 1], dx: 0.2, y: [0, 1.6], dy: 0.2, xl: 'I (A)', yl: 'U (V)', series: [{ name: 'Pin mới', pts: [[0.2, 1.4], [0.4, 1.3], [0.6, 1.2], [0.8, 1.1], [1, 1]] }, { name: 'Pin cũ', pts: [[0.2, 1.3], [0.4, 1.1], [0.6, 0.9], [0.8, 0.7], [1, 0.5]] }] },
    tables: [{ headers: ['I (A)', '0,2', '0,4', '0,6', '0,8', '1,0'], rows: [['U pin mới (V)', '1,4', '1,3', '1,2', '1,1', '1,0'], ['U pin cũ (V)', '1,3', '1,1', '0,9', '0,7', '0,5']] }],
    questions: [
      mc('kh01', 1, 'Với cả hai pin, khi cường độ dòng điện tăng thì hiệu điện thế giữa hai cực', ['tăng đều', 'giảm đều', 'không đổi', 'tăng rồi giảm'], 1,
        r`Pin mới giảm $0{,}1\text{ V}$ và pin cũ giảm $0{,}2\text{ V}$ sau mỗi $0{,}2\text{ A}$.`),
      nu('kh01', 1, r`Suất điện động của pin mới bằng bao nhiêu vôn?`, 1.5, '1,5',
        r`$E$ là giá trị $U$ khi $I = 0$. Đi ngược một bước từ $I = 0{,}2$: $1{,}4 + 0{,}1 = 1{,}5\text{ V}$.`, { hint: 'Trong U = E − Ir, cho I = 0.' }),
      nu('kh01', 1, r`Điện trở trong của pin mới bằng bao nhiêu ôm?`, 0.5, '0,5',
        r`$r$ là độ lớn độ dốc: $\frac{1{,}4 - 1{,}0}{1{,}0 - 0{,}2} = \frac{0{,}4}{0{,}8} = 0{,}5\ \Omega$.`, { hint: 'Lấy độ giảm của U chia cho độ tăng của I.' }),
      mc('kh03', 2, 'So với pin mới, pin cũ khác chủ yếu ở điểm nào?', ['Suất điện động nhỏ hơn nhiều, điện trở trong như nhau', 'Suất điện động như nhau, điện trở trong lớn gấp đôi', 'Cả hai đại lượng đều giảm một nửa', 'Suất điện động lớn hơn, điện trở trong nhỏ hơn'], 1,
        r`Pin cũ: độ dốc $\frac{1{,}3 - 0{,}5}{0{,}8} = 1{,}0\ \Omega$; kéo về $I = 0$: $1{,}3 + 0{,}2 = 1{,}5\text{ V}$. Vậy $E$ như nhau, $r$ gấp đôi.`, { hint: 'Kéo dài cả hai đường về I = 0.' }),
      nu('kh01', 2, r`Mắc pin cũ với điện trở $R = 2\ \Omega$. Cường độ dòng điện trong mạch bằng bao nhiêu ampe?`, 0.5, '0,5',
        r`$I = \dfrac{E}{R + r} = \dfrac{1{,}5}{2 + 1} = 0{,}5\text{ A}$. Kiểm tra: $U = IR = 1\text{ V}$, nằm đúng trên đường của pin cũ.`, { trap: r`Quên điện trở trong sẽ ra $0{,}75\text{ A}$.` }),
      nu('kh02', 3, r`Công suất lớn nhất mà pin cũ có thể cung cấp cho mạch ngoài bằng bao nhiêu oát?`, 0.5625, '0,5625',
        r`$P = UI = (1{,}5 - I)I$, là parabol theo $I$, lớn nhất khi $I = 0{,}75\text{ A}$: $P = 0{,}75 \cdot 0{,}75 = 0{,}5625\text{ W}$.
Lúc đó điện trở ngoài đúng bằng điện trở trong, $1\ \Omega$.`, { hint: 'Viết P = U·I theo I rồi tìm đỉnh parabol.', tol: 0.005 }),
      tf('kh03', 3, 'Xét các kết luận sau.',
        [['Đo pin cũ bằng vôn kế khi pin không nối với thiết bị nào thì dễ nhầm là pin còn tốt.', true], ['Bóng đèn dùng pin cũ tối hơn vì phần lớn hiệu điện thế bị mất bên trong pin khi có dòng điện.', true], ['Số liệu chứng tỏ mọi loại pin khi cũ đi đều giữ nguyên suất điện động.', false]],
        r`a) Đúng: khi $I \approx 0$ thì $U \approx E = 1{,}5\text{ V}$ ở cả hai pin.
b) Đúng theo nghĩa phần sụt $Ir$ của pin cũ lớn gấp đôi; ở $1\text{ A}$ nó mất $1\text{ V}$ trong $1{,}5\text{ V}$.
c) Sai: thí nghiệm chỉ đo một pin cũ của một loại.`, { hint: 'Vôn kế có điện trở rất lớn nên dòng điện qua pin gần bằng bao nhiêu?' }),
    ],
  },
  {
    title: 'Chuẩn độ hai loại axit', topic: 'Hoá học',
    text: r`Nhỏ từ từ dung dịch $\text{NaOH}$ $0{,}1\text{ M}$ vào $25\text{ mL}$ dung dịch axit và ghi lại pH. Hai axit được dùng là axit clohiđric $\text{HCl}$ (axit mạnh) và axit axetic $\text{CH}_3\text{COOH}$ (axit yếu). Tại **điểm tương đương**, số mol $\text{NaOH}$ đã thêm vừa đủ phản ứng hết với axit và pH tăng vọt.`,
    figure: { kind: 'lines', x: [0, 30], dx: 5, y: [0, 14], dy: 2, xl: 'Thể tích NaOH (mL)', yl: 'pH', height: 310, noDots: true, series: [{ name: 'HCl', pts: [[0, 1.1], [5, 1.3], [10, 1.54], [15, 1.9], [18, 2.33], [19.5, 2.95], [19.9, 3.65], [20, 7], [20.1, 10.35], [20.5, 11.04], [22, 11.63], [25, 12], [30, 12.26]] }, { name: 'CH₃COOH', pts: [[0, 2.92], [2, 3.8], [5, 4.26], [10, 4.74], [15, 5.22], [18, 5.69], [19.5, 6.33], [19.9, 7.04], [20, 8.7], [20.1, 10.35], [20.5, 11.04], [22, 11.63], [25, 12], [30, 12.26]] }] },
    tables: [{ title: 'Khoảng pH đổi màu của chất chỉ thị', headers: ['Metyl da cam', 'Bromthymol xanh', 'Phenolphtalein'], rows: [['3,1 – 4,4', '6,0 – 7,6', '8,2 – 10,0']] }],
    questions: [
      mc('kh01', 1, r`Điểm tương đương của cả hai phép chuẩn độ ứng với thể tích $\text{NaOH}$ bằng`, ['10 mL', '15 mL', '20 mL', '25 mL'], 2,
        r`Cả hai đường đều dựng đứng tại $20\text{ mL}$.`, { hint: 'Tìm chỗ pH tăng vọt.' }),
      nu('kh02', 1, r`Nồng độ mol của dung dịch $\text{HCl}$ là bao nhiêu mol/L?`, 0.08, '0,08',
        r`Số mol $\text{NaOH}$: $0{,}1 \cdot 20 = 2\text{ mmol}$, bằng số mol $\text{HCl}$. $C = \frac{2}{25} = 0{,}08\text{ M}$.`, { hint: 'Tại điểm tương đương, số mol axit bằng số mol NaOH.' }),
      mc('kh01', 1, r`Trước khi thêm $\text{NaOH}$, dung dịch nào có pH thấp hơn?`, [r`$\text{HCl}$`, r`$\text{CH}_3\text{COOH}$`, 'Hai dung dịch bằng nhau', 'Không đọc được từ đồ thị'], 0,
        r`Tại $V = 0$: $\text{HCl}$ có pH khoảng $1{,}1$, axit axetic khoảng $2{,}9$.`),
      mc('kh03', 2, r`Chất chỉ thị phù hợp nhất để chuẩn độ axit axetic là`, ['metyl da cam', 'bromthymol xanh', 'phenolphtalein', 'cả ba đều phù hợp như nhau'], 2,
        r`Điểm tương đương của axit axetic ở pH khoảng $8{,}7$, nằm trong khoảng đổi màu $8{,}2$ – $10{,}0$ của phenolphtalein.`, { hint: 'Đọc pH của đường axit axetic tại 20 mL.', trap: 'Bromthymol xanh đổi màu quanh 7, hợp với HCl nhưng đổi màu sớm với axit axetic.' }),
      dr('kh01', 2, 'Kéo giá trị pH gần đúng vào từng ô.', ['1,5', '4,7', '7', '8,7', '12'],
        [[r`Điểm tương đương của $\text{HCl}$`, '7'], ['Điểm tương đương của axit axetic', '8,7'], [r`Axit axetic khi đã thêm $10\text{ mL}$ $\text{NaOH}$`, '4,7']],
        r`Đọc trên đồ thị: đường $\text{HCl}$ đi qua pH $7$ ở giữa đoạn dựng đứng; đường axit axetic có điểm giữa cao hơn, khoảng $8{,}7$. Tại $10\text{ mL}$, đường axit axetic ở khoảng $4{,}7$.`),
      nu('kh02', 3, r`Một học sinh dùng metyl da cam để chuẩn độ axit axetic và dừng lại khi chỉ thị đổi màu, lúc mới thêm $5\text{ mL}$ $\text{NaOH}$. Nồng độ axit bạn ấy tính ra là bao nhiêu mol/L?`, 0.02, '0,02',
        r`$C = \frac{0{,}1 \cdot 5}{25} = 0{,}02\text{ M}$, chỉ bằng một phần tư giá trị thật $0{,}08\text{ M}$. Chọn sai chỉ thị gây sai lệch lớn theo một chiều, làm lại nhiều lần cũng không hết.`, { hint: 'Bạn ấy tin rằng 5 mL là điểm tương đương.' }),
      tf('kh03', 3, 'Xét các nhận định sau.',
        [[r`Hai axit có cùng nồng độ và cùng thể tích cần cùng một lượng $\text{NaOH}$ để trung hoà.`, true], [r`Axit axetic yếu hơn nên cần ít $\text{NaOH}$ hơn.`, false], ['Chỉ cần đo pH ban đầu là so sánh được nồng độ của hai axit khác loại.', false]],
        r`a) Đúng: cả hai đều cần $20\text{ mL}$.
b) Sai: axit yếu phân li ít một lúc, nhưng khi $\text{H}^+$ bị trung hoà thì phân tử axit tiếp tục phân li cho đến hết.
c) Sai: hai axit ở đây cùng nồng độ $0{,}08\text{ M}$ mà pH ban đầu khác nhau.`),
    ],
  },
  {
    title: 'Hai enzyme và nhiệt độ', topic: 'Sinh học',
    text: r`Hoạt độ của enzyme được đo theo phần trăm so với giá trị lớn nhất. **Enzyme A** lấy từ một loài động vật có vú. **Enzyme B** lấy từ vi khuẩn sống trong suối nước nóng.
Trong một thí nghiệm bổ sung, enzyme A được giữ $10$ phút ở một nhiệt độ rồi đưa về $40^\circ\text{C}$ để đo lại.`,
    figure: { kind: 'lines', x: [20, 90], dx: 10, y: [0, 100], dy: 20, xl: 'Nhiệt độ (°C)', yl: 'Hoạt độ (%)', series: [{ name: 'Enzyme A', pts: [[20, 25], [30, 55], [40, 95], [50, 40], [60, 5], [70, 0], [80, 0], [90, 0]] }, { name: 'Enzyme B', pts: [[20, 2], [30, 5], [40, 10], [50, 20], [60, 40], [70, 75], [80, 98], [90, 60]] }] },
    tables: [
      { headers: ['Nhiệt độ (°C)', '20', '30', '40', '50', '60', '70', '80', '90'], rows: [['A (%)', '25', '55', '95', '40', '5', '0', '0', '0'], ['B (%)', '2', '5', '10', '20', '40', '75', '98', '60']] },
      { title: 'Thí nghiệm bổ sung với enzyme A', headers: ['Giữ 10 phút ở', '5 °C', '40 °C', '70 °C'], rows: [['Hoạt độ đo lại ở 40 °C', '95%', '95%', '0%']] },
    ],
    questions: [
      mc('kh01', 1, 'Trong các nhiệt độ đã đo, enzyme B hoạt động mạnh nhất ở', ['40 °C', '60 °C', '80 °C', '90 °C'], 2, r`Hoạt độ B lớn nhất là $98\%$ tại $80^\circ\text{C}$.`),
      mc('kh01', 1, 'Hai đường biểu diễn cắt nhau trong khoảng nhiệt độ nào?', ['30 – 40 °C', '40 – 50 °C', '50 – 60 °C', '60 – 70 °C'], 2,
        r`Ở $50^\circ\text{C}$: A là $40$, B là $20$ (A lớn hơn). Ở $60^\circ\text{C}$: A là $5$, B là $40$ (B lớn hơn). Vậy chúng cắt nhau ở giữa.`, { hint: 'Tìm hai cột liền nhau mà thứ tự lớn nhỏ của A và B đổi chỗ.' }),
      nu('kh01', 1, r`Ở $40^\circ\text{C}$, hoạt độ của enzyme A gấp bao nhiêu lần enzyme B?`, 9.5, '9,5', r`$\frac{95}{10} = 9{,}5$ lần.`),
      mc('kh03', 2, r`Vì sao hoạt độ của enzyme A giảm nhanh khi nhiệt độ vượt $40^\circ\text{C}$?`, ['Phân tử chuyển động chậm lại', 'Cấu trúc không gian của enzyme bị phá vỡ', 'Cơ chất bị bay hơi', 'Enzyme A chuyển thành enzyme B'], 1,
        r`Thí nghiệm bổ sung cho thấy sau khi qua $70^\circ\text{C}$, enzyme không hồi phục dù đã trở về $40^\circ\text{C}$. Điều này khớp với việc cấu trúc bị phá vỡ (biến tính).`, { hint: 'Dùng kết quả thí nghiệm bổ sung.' }),
      mc('kh03', 2, r`Phản ứng khuếch đại ADN (PCR) lặp lại nhiều chu kì, mỗi chu kì có một bước nung đến khoảng $95^\circ\text{C}$ rồi hạ xuống khoảng $70^\circ\text{C}$ để enzyme làm việc. Nên chọn enzyme có đặc điểm giống`, ['enzyme A, vì hoạt động mạnh ở nhiệt độ cơ thể', r`enzyme B, vì chịu được nhiệt độ cao và hoạt động tốt quanh $70^\circ\text{C}$`, 'enzyme A, vì hồi phục sau khi làm lạnh', 'enzyme nào cũng được, vì bước nung rất ngắn'], 1,
        r`Enzyme A mất hẳn hoạt tính sau $10$ phút ở $70^\circ\text{C}$. Enzyme B còn $75\%$ ở $70^\circ\text{C}$ và vẫn hoạt động ở $90^\circ\text{C}$. Thực tế PCR dùng enzyme Taq từ vi khuẩn suối nước nóng.`),
      nu('kh01', 3, r`Từ $30$ đến $60^\circ\text{C}$, hoạt độ enzyme B tăng gấp đôi sau mỗi $10^\circ\text{C}$. Nếu quy luật này cứ tiếp diễn, ở $80^\circ\text{C}$ hoạt độ sẽ là bao nhiêu phần trăm?`, 160, '160',
        r`$40 \rightarrow 80 \rightarrow 160$. Thực tế chỉ đo được $98\%$. Khoảng chênh cho thấy từ khoảng $70^\circ\text{C}$ trở đi enzyme B cũng bắt đầu bị nhiệt phá huỷ. Đây là một ví dụ về rủi ro khi ngoại suy.`, { hint: 'Từ 60 °C đến 80 °C có hai lần nhân đôi.' }),
      tf('kh03', 3, 'Dựa vào thí nghiệm bổ sung, xét các kết luận sau.',
        [['Nhiệt độ cao làm enzyme A mất hoạt tính theo cách không hồi phục được.', true], ['Nhiệt độ thấp phá huỷ enzyme A giống như nhiệt độ cao.', false], ['Bảo quản enzyme A trong tủ lạnh hợp lí hơn để ở nơi nóng 60 °C.', true]],
        r`a) Đúng: sau $70^\circ\text{C}$, hoạt độ vẫn là $0\%$ dù đã về $40^\circ\text{C}$.
b) Sai: sau $5^\circ\text{C}$, hoạt độ trở lại $95\%$. Lạnh chỉ làm chậm.
c) Đúng: suy từ hai ý trên.`),
    ],
  },
  {
    title: 'Vì sao khủng long biến mất?', topic: 'Quan điểm đối lập',
    text: r`Khoảng $66$ triệu năm trước, khủng long (trừ nhánh chim) và nhiều sinh vật khác biến mất. Trong lớp đá đúng thời điểm này trên khắp thế giới có một lớp sét mỏng giàu **iridi**, nguyên tố hiếm trong vỏ Trái Đất nhưng nhiều trong thiên thạch. Cũng quanh thời kì đó, ở vùng Deccan (Ấn Độ) có những đợt phun trào núi lửa khổng lồ, bắt đầu trước ranh giới tuyệt chủng vài trăm nghìn năm và kéo dài sau đó.
**Học sinh 1:** Một thiên thạch lớn va vào Trái Đất, tạo hố Chicxulub (Mexico). Bụi che ánh sáng, chuỗi thức ăn sụp đổ **trong thời gian rất ngắn**.
**Học sinh 2:** Núi lửa Deccan thải khí trong hàng trăm nghìn năm, làm khí hậu biến động và sinh vật **suy giảm dần** đến tuyệt chủng.
**Học sinh 3:** Núi lửa làm hệ sinh thái yếu đi từ trước, thiên thạch là **cú đánh cuối cùng**.`,
    questions: [
      mc('kh03', 1, 'Theo học sinh 1, hoá thạch khủng long trong các lớp đá phải thể hiện điều gì?', ['Giảm dần đều trong hàng triệu năm trước ranh giới', 'Còn phong phú đến sát ranh giới rồi mất đột ngột', 'Tăng lên sau ranh giới', 'Chỉ có ở Mexico'], 1,
        'Nếu nguyên nhân là một sự kiện rất ngắn thì trước đó quần thể phải bình thường và biến mất đột ngột.', { hint: 'Nguyên nhân tức thời thì hậu quả hiện ra thế nào trong các lớp đá?' }),
      mc('kh03', 1, 'Lớp sét giàu iridi trên toàn cầu là bằng chứng trực tiếp nhất cho', ['chỉ quan điểm của học sinh 2', 'phần có thiên thạch trong quan điểm của học sinh 1 và 3', 'cả ba quan điểm như nhau', 'không quan điểm nào'], 1,
        'Iridi hiếm trong vỏ Trái Đất nhưng nhiều trong thiên thạch. Cả học sinh 1 và 3 đều cần có va chạm.', { trap: 'Chỉ nghĩ đến học sinh 1 mà quên học sinh 3 cũng có thiên thạch.' }),
      mc('kh03', 2, 'Giả sử số loài khủng long giảm dần trong 300 nghìn năm trước ranh giới, rồi số còn lại biến mất rất nhanh ngay tại ranh giới. Kết quả này phù hợp nhất với', ['học sinh 1', 'học sinh 2', 'học sinh 3', 'không ai'], 2,
        'Giảm dần khớp với núi lửa, biến mất nhanh khớp với thiên thạch. Chỉ học sinh 3 dự đoán cả hai.', { hint: 'Kết quả có hai phần. Quan điểm nào giải thích được cả hai?' }),
      nu('kh01', 2, r`Ở một địa điểm, trầm tích lắng đều $2\text{ cm}$ mỗi $1000$ năm. Dấu vết khí hậu biến động đầu tiên nằm dưới ranh giới tuyệt chủng $3\text{ m}$. Biến động bắt đầu trước ranh giới bao nhiêu **nghìn năm**?`, 150, '150',
        r`$3\text{ m} = 300\text{ cm}$. $300 : 2 = 150$, mỗi phần ứng với $1$ nghìn năm, nên là $150$ nghìn năm.`, { hint: 'Đổi mét sang xentimét trước.' }),
      mu('kh03', 3, 'Phát hiện nào, nếu đúng, sẽ làm **yếu** quan điểm của học sinh 1? Chọn **tất cả**.', ['Hố Chicxulub được xác định lại là hình thành sớm hơn sự tuyệt chủng một triệu năm.', 'Phần lớn loài đã biến mất trước lớp iridi 200 nghìn năm.', 'Tìm thấy thêm khoáng vật bị biến dạng do va chạm mạnh ở đúng ranh giới.', 'Một va chạm có cùng độ lớn ở thời kì khác không gây ra tuyệt chủng nào.'], [0, 1, 3],
        'A làm sai thời điểm. B cho thấy tuyệt chủng xảy ra trước nguyên nhân. D cho thấy riêng va chạm chưa chắc đủ. C củng cố rằng có va chạm.', { hint: 'Nguyên nhân phải xảy ra đúng lúc và phải đủ sức gây ra kết quả.' }),
      mc('kh03', 3, 'Học sinh 2 phản bác: "Iridi cũng có trong khói của một số núi lửa." Để phân biệt, nên tìm thêm bằng chứng nào?', ['Đo lại hàm lượng iridi ở cùng một địa điểm nhiều lần', 'Tìm tinh thể thạch anh có vết nứt đặc trưng chỉ sinh ra dưới áp suất va chạm cực lớn, trong chính lớp sét đó', 'Đếm số núi lửa đang hoạt động ngày nay', 'Tìm thêm hoá thạch khủng long ở lớp đá cổ hơn nhiều'], 1,
        'Bằng chứng tốt là thứ chỉ một giả thuyết dự đoán được. Vết nứt do áp suất va chạm không sinh ra từ phun trào. Đo lại nhiều lần chỉ giảm sai số, không phân biệt được hai nguồn.', { hint: 'Tìm dấu vết mà thiên thạch tạo ra được còn núi lửa thì không.' }),
    ],
  },
  {
    title: 'Con lắc đơn', topic: 'Vật lí',
    text: r`Học sinh đo chu kì $T$ của con lắc đơn trong ba thí nghiệm. Thí nghiệm 1 dùng góc lệch nhỏ và quả nặng $100\text{ g}$. Thí nghiệm 2 và 3 dùng dây dài $1{,}00\text{ m}$. Lí thuyết với góc nhỏ: $T = 2\pi\sqrt{\dfrac{l}{g}}$.`,
    tables: [
      { title: 'Thí nghiệm 1: thay đổi chiều dài', headers: ['l (m)', '0,25', '0,50', '1,00', '2,25'], rows: [['T (s)', '1,0', '1,4', '2,0', '3,0'], ['T² (s²)', '1,0', '2,0', '4,0', '9,0']] },
      { title: 'Thí nghiệm 2: thay đổi khối lượng', headers: ['m (g)', '50', '100', '200'], rows: [['T (s)', '2,01', '2,01', '2,01']] },
      { title: 'Thí nghiệm 3: thay đổi góc lệch', headers: ['Góc lệch', '5°', '10°', '30°', '60°'], rows: [['T (s)', '2,01', '2,01', '2,04', '2,15']] },
    ],
    questions: [
      mc('kh03', 1, 'Yếu tố nào không ảnh hưởng đến chu kì trong phạm vi đã đo?', ['Chiều dài dây', 'Khối lượng quả nặng', 'Góc lệch', 'Cả ba đều ảnh hưởng'], 1, r`Thí nghiệm 2: khối lượng tăng bốn lần mà $T$ vẫn là $2{,}01\text{ s}$.`),
      nu('kh01', 1, 'Theo thí nghiệm 1, khi chiều dài dây tăng gấp 4 lần thì chu kì tăng gấp mấy lần?', 2, '2',
        r`Từ $l = 0{,}25$ đến $l = 1{,}00$ là gấp $4$, chu kì từ $1{,}0$ lên $2{,}0$ là gấp $2$.`, { hint: 'So cột 0,25 m với cột 1,00 m.' }),
      mc('kh03', 1, 'Khi khảo sát ảnh hưởng của chiều dài, vì sao phải giữ góc lệch nhỏ và như nhau?', ['Để con lắc không đứt dây', 'Vì góc lệch lớn cũng làm thay đổi chu kì, gây lẫn với ảnh hưởng của chiều dài', 'Để quả nặng rơi tự do', 'Vì góc lệch quyết định khối lượng'], 1,
        r`Thí nghiệm 3 cho thấy góc $30^\circ$ và $60^\circ$ làm $T$ tăng. Nếu góc thay đổi cùng lúc với chiều dài thì không biết phần thay đổi nào do đâu.`),
      nu('kh01', 2, r`Muốn chu kì bằng $4\text{ s}$ thì dây phải dài bao nhiêu mét?`, 4, '4',
        r`Từ bảng, $T^2 = 4l$. Với $T = 4$: $16 = 4l \Rightarrow l = 4\text{ m}$.`, { hint: 'Tìm hệ thức giữa hàng T² và hàng l.', trap: r`Chu kì gấp đôi so với $l = 1\text{ m}$ nên chiều dài phải gấp **bốn**, không phải gấp đôi.` }),
      nu('kh01', 2, r`Lấy $\pi^2 = 10$. Từ hệ thức $T^2 = 4l$ của thí nghiệm 1, gia tốc trọng trường $g$ tính được bằng bao nhiêu $\text{m/s}^2$?`, 10, '10',
        r`$T^2 = \dfrac{4\pi^2}{g}l = 4l \Rightarrow g = \pi^2 = 10\text{ m/s}^2$.`, { hint: 'Bình phương hai vế công thức lí thuyết.' }),
      nu('kh01', 3, r`Trên Mặt Trăng, $g$ nhỏ hơn trên Trái Đất $6$ lần. Con lắc dài $1{,}5\text{ m}$ trên Mặt Trăng có chu kì bao nhiêu giây?`, 6, '6',
        r`Trên Trái Đất $T^2 = 4 \cdot 1{,}5 = 6$. $T^2$ tỉ lệ nghịch với $g$ nên trên Mặt Trăng $T^2 = 6 \cdot 6 = 36$, $T = 6\text{ s}$.`, { hint: 'g giảm 6 lần thì T² thay đổi thế nào?', trap: r`Nhân thẳng $T$ với $6$. Chỉ $T^2$ mới tăng $6$ lần.` }),
      tf('kh03', 3, 'Xét các kết luận từ thí nghiệm 3.',
        [['Công thức lí thuyết dùng tốt khi góc lệch không quá 10°.', true], ['Chu kì hoàn toàn không phụ thuộc góc lệch.', false], ['Ở góc lệch 60°, chu kì lớn hơn khoảng 7% so với góc nhỏ.', true]],
        r`a) Đúng: ở $5^\circ$ và $10^\circ$ chu kì như nhau.
b) Sai: ở $30^\circ$ và $60^\circ$ chu kì tăng.
c) Đúng: $\frac{2{,}15}{2{,}01} \approx 1{,}07$.`),
    ],
  },
  {
    title: 'Dòng sông tự làm sạch', topic: 'Môi trường',
    text: r`Một nhà máy xả nước thải hữu cơ xuống sông tại vị trí $0\text{ km}$. Hai chỉ số được đo dọc theo dòng chảy: **DO** là lượng oxi hoà tan; **BOD** là lượng oxi mà vi sinh vật cần để phân huỷ chất hữu cơ, BOD càng cao nước càng bẩn.
Cá loài A cần DO từ $5\text{ mg/L}$ trở lên, cá loài B cần từ $3\text{ mg/L}$ trở lên.`,
    figure: { kind: 'lines', x: [-10, 80], dx: 10, y: [0, 20], dy: 4, xl: 'Khoảng cách từ điểm xả (km)', yl: 'mg/L', series: [{ name: 'DO', pts: [[-10, 8], [0, 7.5], [10, 5], [20, 3], [30, 2.5], [40, 3.5], [60, 5.5], [80, 7.5]] }, { name: 'BOD', pts: [[-10, 2], [0, 20], [10, 14], [20, 10], [30, 7], [40, 5], [60, 3], [80, 2]] }] },
    tables: [{ headers: ['Vị trí (km)', '-10', '0', '10', '20', '30', '40', '60', '80'], rows: [['DO', '8,0', '7,5', '5,0', '3,0', '2,5', '3,5', '5,5', '7,5'], ['BOD', '2', '20', '14', '10', '7', '5', '3', '2']] }],
    questions: [
      mc('kh01', 1, 'Dấu hiệu nào cho thấy nước thải được xả tại 0 km?', ['DO tăng vọt', 'BOD tăng vọt từ 2 lên 20', 'BOD giảm dần', 'DO đạt nhỏ nhất'], 1, r`Từ $-10$ đến $0\text{ km}$, BOD nhảy từ $2$ lên $20$, nghĩa là chất hữu cơ vừa được thêm vào.`),
      mc('kh01', 1, 'DO thấp nhất đo được ở vị trí', ['0 km', '10 km', '30 km', '60 km'], 2, r`$2{,}5\text{ mg/L}$ tại $30\text{ km}$.`),
      mc('kh03', 2, 'Vì sao DO thấp nhất không nằm ngay tại điểm xả mà ở cách đó 30 km?', ['Vì nước thải chứa nhiều oxi', 'Vì vi sinh vật cần thời gian để sinh sôi và tiêu thụ oxi trong lúc nước trôi về phía hạ lưu', 'Vì cá tập trung ở km 30', 'Vì BOD lớn nhất ở km 30'], 1,
        'Nước thải không lấy oxi ngay. Vi sinh vật phân huỷ chất hữu cơ mới là thứ dùng oxi, và quá trình này diễn ra trong khi nước vẫn chảy.', { hint: 'Ai là "người" tiêu thụ oxi, và có tức thời không?' }),
      nu('kh01', 3, r`Coi DO thay đổi đều giữa hai điểm đo liền nhau. Đoạn sông có DO dưới $5\text{ mg/L}$ dài bao nhiêu km?`, 45, '45',
        r`DO xuống tới $5$ tại $10\text{ km}$. Khi hồi phục, từ $40$ đến $60\text{ km}$ DO tăng từ $3{,}5$ lên $5{,}5$, tức $0{,}1$ mỗi km; cần tăng $1{,}5$ nên đạt $5$ tại $40 + 15 = 55\text{ km}$.
Chiều dài: $55 - 10 = 45\text{ km}$.`, { hint: 'Nội suy để tìm chính xác chỗ DO trở lại mức 5.' }),
      mc('kh03', 3, 'Vào mùa đông, nước lạnh hòa tan được nhiều oxi hơn và vi sinh vật hoạt động chậm hơn. Với cùng lượng nước thải, giá trị DO thấp nhất trên sông sẽ', ['thấp hơn mùa hè và ở gần điểm xả hơn', 'cao hơn mùa hè và ở xa điểm xả hơn', 'không đổi', 'bằng 0'], 1,
        'Nhiều oxi hơn lúc đầu và tiêu thụ chậm hơn nên đáy DO không xuống sâu bằng. Phân huỷ chậm hơn nên quá trình kéo dài về phía hạ lưu.', { hint: 'Xét riêng hai ảnh hưởng: lượng oxi ban đầu và tốc độ tiêu thụ.' }),
      tf('kh03', 2, 'Xét các kết luận sau.',
        [['Đến km 80, BOD đã trở về mức trước điểm xả.', true], ['Vì sông tự làm sạch nên có thể xả thêm bao nhiêu nước thải cũng được.', false], ['Cá loài B khó sống ở khu vực quanh km 30.', true]],
        r`a) Đúng: BOD bằng $2$ như ở $-10\text{ km}$.
b) Sai: xả thêm làm DO xuống thấp hơn nữa, có thể về $0$ và sông không hồi phục kịp.
c) Đúng: DO $2{,}5 < 3$.`),
    ],
  },
];

export const TSA05 = buildExam('T5', {
  id: 'tsa-05', code: 'TSA-05', title: 'Đề sát thi 05',
  subtitle: 'Trí nhớ không phải là nhà kho; Cuộc đua với vi khuẩn',
  desc: 'Nhiều đồ thị thí nghiệm hơn đề 04. Phần Toán có thêm bài thực tế và đọc hình.',
}, { math, reading, science });

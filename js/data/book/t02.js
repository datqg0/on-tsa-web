// Giáo trình T02: Hàm số, Đạo hàm & Tối ưu
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf, dr } = forModule('t02');

export default {
  1: {
    theory: [
      ['Hàm số là một cái máy', r`Hàm số nhận vào một số $x$ và trả ra **đúng một** số $f(x)$. Tập xác định là những $x$ mà máy chạy được. Ba tình huống làm máy hỏng: mẫu bằng $0$, căn bậc chẵn của số âm, logarit của số không dương. Với $\tan$ thì thêm điều kiện $\cos \ne 0$.
Có nhiều điều kiện thì phải thoả **cùng lúc**, nên lấy giao.`],
      ['Hàm chẵn, hàm lẻ nhìn trên đồ thị', r`Hàm chẵn: $f(-x) = f(x)$, đồ thị đối xứng qua trục $Oy$. Hàm lẻ: $f(-x) = -f(x)$, đồ thị đối xứng qua gốc $O$.
Trước khi tính $f(-x)$ phải kiểm tra tập xác định đối xứng qua $0$. Hàm $y = \sqrt{x}$ không chẵn, không lẻ vì $f(-1)$ không tồn tại.
Phần lớn hàm số không chẵn cũng không lẻ, ví dụ $y = x^2 + x$.`],
      ['Giới hạn: đi tới gần mà chưa cần chạm', r`$\lim_{x \to 2} f(x)$ hỏi $f(x)$ tiến về đâu khi $x$ rất gần $2$. Giá trị tại đúng $x = 2$ không quan trọng, thậm chí có thể không tồn tại.
Gặp dạng $\frac{0}{0}$ thì trên và dưới có chung một nhân tử. Phân tích rồi rút gọn:
$$\lim_{x \to 2} \frac{x^2 - 4}{x - 2} = \lim_{x \to 2}(x + 2) = 4.$$
Nếu có căn, nhân lượng liên hợp để lộ nhân tử chung.`],
      ['Giới hạn tại vô cực', r`Khi $x$ rất lớn, số mũ cao nhất lấn át các hạng tử khác. Chia cả tử và mẫu cho luỹ thừa cao nhất của mẫu:
$$\lim_{x \to +\infty} \frac{3x^2 - x}{2x^2 + 5} = \lim_{x \to +\infty} \frac{3 - \frac{1}{x}}{2 + \frac{5}{x^2}} = \frac{3}{2}.$$
Bậc tử nhỏ hơn bậc mẫu thì giới hạn bằng $0$, lớn hơn thì ra vô cực.`],
      ['Liên tục: vẽ không nhấc bút', r`$f$ liên tục tại $x_0$ khi ba thứ bằng nhau: giới hạn trái, giới hạn phải và giá trị $f(x_0)$. Với hàm cho bởi hai công thức, chỉ cần kiểm tra ở **điểm nối**.
Hệ quả hay dùng: nếu $f$ liên tục trên $[a; b]$ và $f(a) \cdot f(b) < 0$ thì phương trình $f(x) = 0$ có ít nhất một nghiệm trong $(a; b)$.`],
    ],
    types: [
      ['Tìm tập xác định nhiều điều kiện', 'Viết từng điều kiện trên một dòng, giải riêng, rồi lấy giao trên trục số.', r`Tìm tập xác định của $y = \dfrac{\sqrt{9 - x^2}}{\log_2(x + 1)}$.`, [r`Căn: $9 - x^2 \ge 0 \Leftrightarrow -3 \le x \le 3$.`, r`Logarit: $x + 1 > 0 \Leftrightarrow x > -1$.`, r`Mẫu: $\log_2(x + 1) \ne 0 \Leftrightarrow x + 1 \ne 1 \Leftrightarrow x \ne 0$.`, r`Giao lại: $D = (-1; 0) \cup (0; 3]$.`]],
      ['Khử dạng 0/0', 'Thay số trước để biết có đúng dạng 0/0 không. Đa thức thì phân tích, có căn thì nhân liên hợp.', r`Tính $\lim_{x \to 3} \dfrac{\sqrt{x + 1} - 2}{x - 3}$.`, [r`Thay $x = 3$ được $\frac{0}{0}$.`, r`Nhân tử và mẫu với $\sqrt{x + 1} + 2$: tử thành $(x + 1) - 4 = x - 3$.`, r`Rút gọn: $\lim_{x \to 3} \dfrac{1}{\sqrt{x + 1} + 2} = \dfrac{1}{4}$.`]],
      ['Tìm tham số để hàm liên tục', 'Tính giới hạn hai bên điểm nối rồi cho bằng nhau.', r`Tìm $a$ để $f(x) = \begin{cases} x^2 + a & x \le 1 \\ 3x + 2 & x > 1 \end{cases}$ liên tục trên $\mathbb{R}$.`, [r`Mỗi công thức là đa thức nên chỉ cần xét tại $x = 1$.`, r`Bên trái và giá trị tại $1$: $1 + a$. Bên phải: $3 + 2 = 5$.`, r`$1 + a = 5 \Rightarrow a = 4$.`]],
    ],
    ex: [
      nu(1, r`Tập xác định của $y = \sqrt{2x - 6} + \dfrac{1}{x - 8}$ có bao nhiêu số nguyên nhỏ hơn $12$?`, 8, '8', r`Điều kiện: $x \ge 3$ và $x \ne 8$. Số nguyên từ $3$ đến $11$ có $9$ số, bỏ $8$ còn $8$ số.`),
      mc(1, r`Hàm số nào là hàm số lẻ?`, [r`$y = x^2 + 1$`, r`$y = x^3 + 1$`, r`$y = x^3 - 2x$`, r`$y = |x|$`], 2, r`$(-x)^3 - 2(-x) = -(x^3 - 2x)$ nên là hàm lẻ. $x^3 + 1$ không lẻ vì hằng số $1$ không đổi dấu.`, { hint: r`Hàm lẻ xác định tại $0$ thì $f(0)$ phải bằng $0$.` }),
      nu(1, r`Tính $\lim_{x \to 2} \dfrac{x^2 + x - 6}{x - 2}$.`, 5, '5', r`$x^2 + x - 6 = (x - 2)(x + 3)$. Rút gọn còn $x + 3$, giới hạn bằng $5$.`),
      nu(2, r`Tính $\lim_{x \to 0} \dfrac{\sqrt{4 + x} - 2}{x}$. (Nhập phân số.)`, 0.25, '1/4', r`Nhân liên hợp: $\dfrac{(4 + x) - 4}{x(\sqrt{4 + x} + 2)} = \dfrac{1}{\sqrt{4 + x} + 2} \to \dfrac{1}{4}$.`),
      nu(2, r`Cho $f(x) = \begin{cases} \dfrac{x^2 - 9}{x - 3} & x \ne 3 \\ 2m - 4 & x = 3 \end{cases}$. Tìm $m$ để $f$ liên tục tại $x = 3$.`, 5, '5', r`$\lim_{x \to 3} f(x) = \lim_{x \to 3}(x + 3) = 6$. Cần $2m - 4 = 6 \Rightarrow m = 5$.`),
      mc(2, r`Tập xác định của $y = \log(x^2 - 2x)$ là`, [r`$(0; 2)$`, r`$(-\infty; 0) \cup (2; +\infty)$`, r`$(2; +\infty)$`, r`$\mathbb{R} \setminus \{0; 2\}$`], 1, r`$x^2 - 2x > 0 \Leftrightarrow x(x - 2) > 0 \Leftrightarrow x < 0$ hoặc $x > 2$.`, { trap: r`Tách thành $\log x + \log(x - 2)$ rồi đòi $x > 2$ làm mất khoảng $x < 0$.` }),
      nu(3, r`Biết $\lim_{x \to 1} \dfrac{x^2 + ax + b}{x - 1} = 5$. Tính $a^2 + b^2$.`, 25, '25', r`Mẫu tiến về $0$ mà giới hạn hữu hạn nên tử cũng tiến về $0$: $1 + a + b = 0$.
Khi đó tử là $(x - 1)(x - b)$ (tích hai nghiệm bằng $b$), giới hạn bằng $1 - b = 5 \Rightarrow b = -4$, $a = 3$.
$a^2 + b^2 = 9 + 16 = 25$.`, { hint: r`Mẫu về $0$ thì tử phải thế nào để kết quả là số hữu hạn?` }),
      tf(3, r`Xét phương trình $x^3 - 3x + 1 = 0$ và hàm $f(x) = x^3 - 3x + 1$.`, [[r`$f$ liên tục trên $\mathbb{R}$.`, true], [r`Phương trình có nghiệm trong khoảng $(0; 1)$.`, true], [r`Vì $f(-2) \cdot f(2) < 0$ nên phương trình có đúng một nghiệm trong $(-2; 2)$.`, false], [r`Phương trình có ba nghiệm phân biệt.`, true]], r`a) Đúng, đa thức liên tục mọi nơi.
b) $f(0) = 1$, $f(1) = -1$, trái dấu. Đúng.
c) Sai: trái dấu ở hai đầu chỉ cho biết có **ít nhất** một nghiệm.
d) $f(-2) = -1, f(0) = 1, f(1) = -1, f(2) = 3$: đổi dấu ba lần nên có ba nghiệm, phương trình bậc ba có tối đa ba. Đúng.`),
    ],
  },
  2: {
    theory: [
      ['Đạo hàm là độ dốc', r`Lấy hai điểm rất gần nhau trên đồ thị, độ dốc của đoạn nối chúng tiến về một số khi hai điểm sát lại. Số đó là đạo hàm $f'(x_0)$. Dốc $3$ nghĩa là đi ngang $1$ thì lên $3$; dốc $-2$ là đi ngang $1$ thì xuống $2$.
Các quy tắc hay dùng: $(x^n)' = nx^{n-1}$, $(uv)' = u'v + uv'$, $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, $(\sqrt{u})' = \frac{u'}{2\sqrt{u}}$, $(\ln u)' = \frac{u'}{u}$, $(e^u)' = u'e^u$.`],
      ['Từ dấu đạo hàm đến chiều biến thiên', r`$f' > 0$ trên một khoảng thì $f$ đồng biến trên khoảng đó, $f' < 0$ thì nghịch biến. Nếu $f' \ge 0$ và chỉ bằng $0$ tại **vài điểm rời rạc** thì $f$ vẫn đồng biến, ví dụ $y = x^3$.
Phải nói rõ từng khoảng. Hàm $y = \frac{1}{x}$ nghịch biến trên $(-\infty; 0)$ và trên $(0; +\infty)$, nhưng không nghịch biến trên cả tập xác định vì $f(-1) = -1 < f(1) = 1$.`],
      ['Cực trị: đạo hàm phải đổi dấu', r`Đỉnh đồi: đang lên rồi xuống, $f'$ đổi từ $+$ sang $-$, đó là cực đại. Đáy thung lũng: từ $-$ sang $+$, cực tiểu. $f'(x_0) = 0$ chỉ là điều kiện cần.
Với nghiệm của $f'$ là đa thức: nghiệm **đơn hoặc bội lẻ** thì đổi dấu, nghiệm **bội chẵn** thì không.
Phân biệt ba cách hỏi: điểm cực trị của hàm số là $x_0$, giá trị cực trị là $y_0$, điểm cực trị của đồ thị là $(x_0; y_0)$.`, { kind: 'curve', x: [-2.4, 2.4], y: [-3, 3.4], poly: [1, 0, -3, 0], points: [{ x: -1, y: 2 }, { x: 1, y: -2 }], label: 'Đồ thị y = x³ − 3x' }],
      ['Điểm uốn và độ chênh giữa hai cực trị', r`Đạo hàm bậc hai cho biết độ dốc đang tăng hay giảm. $f'' > 0$: đường cong ngửa lên như cái bát. $f'' < 0$: úp xuống như cái ô. Chỗ $f''$ đổi dấu là **điểm uốn**. Với hàm bậc ba, điểm uốn nằm đúng giữa hai điểm cực trị và là tâm đối xứng của đồ thị.
Muốn biết từ cực đại xuống cực tiểu giảm bao nhiêu mà đề chỉ cho $f'$, không cần tìm $f$: $f(x_1) - f(x_2) = -\int_{x_1}^{x_2} f'(x)\,dx$.
Ví dụ $f'(x) = 3(x - 1)(x - 3)$: hai cực trị tại $1$ và $3$, độ giảm là $\dfrac{3 \cdot (3 - 1)^3}{6} = 4$. Điểm uốn có hoành độ $\dfrac{1 + 3}{2} = 2$.`],
      ['Giá trị lớn nhất, nhỏ nhất trên một đoạn', r`Trên đoạn $[a; b]$, giá trị lớn nhất và nhỏ nhất chỉ có thể xảy ra tại hai đầu mút hoặc tại điểm $f' = 0$ **nằm trong** đoạn. Tính hết các giá trị đó rồi so sánh, không cần lập bảng.
Trên khoảng mở hoặc trên $\mathbb{R}$ thì phải lập bảng biến thiên, vì có thể không tồn tại.`],
      ['Bài toán tối ưu', r`Bốn bước: chọn biến và khoảng của biến; viết đại lượng cần tối ưu, thường có hai biến; dùng điều kiện của đề để bỏ bớt một biến; đạo hàm và so sánh. Đừng quên khoảng của biến, vì nghiệm của đạo hàm nằm ngoài khoảng thì vô nghĩa.`],
    ],
    types: [
      ['Tìm m để hàm đơn điệu trên ℝ', 'Với bậc ba: đạo hàm là tam thức không đổi dấu, dùng delta nhỏ hơn hoặc bằng 0.', r`Có bao nhiêu số nguyên $m$ để $y = -x^3 + mx^2 - 3x + 1$ nghịch biến trên $\mathbb{R}$?`, [r`$y' = -3x^2 + 2mx - 3 \le 0$ với mọi $x$.`, r`Hệ số $-3 < 0$ nên cần $\Delta' = m^2 - 9 \le 0$.`, r`$-3 \le m \le 3$: có $7$ số nguyên.`]],
      ['Tìm giá trị lớn nhất, nhỏ nhất trên đoạn', 'Đạo hàm, giữ nghiệm nằm trong đoạn, tính thêm hai đầu mút.', r`Tìm giá trị lớn nhất và nhỏ nhất của $y = x^3 - 3x^2 - 9x + 5$ trên $[-2; 2]$.`, [r`$y' = 3x^2 - 6x - 9 = 3(x + 1)(x - 3)$. Chỉ $x = -1$ nằm trong đoạn.`, r`$y(-2) = -8 - 12 + 18 + 5 = 3$; $y(-1) = -1 - 3 + 9 + 5 = 10$; $y(2) = 8 - 12 - 18 + 5 = -17$.`, r`Lớn nhất $10$, nhỏ nhất $-17$.`]],
      ['Tối ưu thực tế', 'Dùng điều kiện để còn một biến, ghi khoảng của biến, rồi đạo hàm.', r`Cắt bốn góc của tấm bìa vuông cạnh $12\text{ cm}$ bốn hình vuông bằng nhau rồi gấp thành hộp không nắp. Thể tích lớn nhất là bao nhiêu?`, [r`Gọi cạnh góc cắt là $x$, $0 < x < 6$. Đáy hộp là hình vuông cạnh $12 - 2x$, cao $x$.`, r`$V = x(12 - 2x)^2$, $V' = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x)$.`, r`Trong khoảng $(0; 6)$ chỉ có $x = 2$, $V'$ đổi từ dương sang âm. $V(2) = 2 \cdot 8^2 = 128\text{ cm}^3$.`]],
    ],
    ex: [
      nu(1, r`Hàm số $y = x^3 - 6x^2 + 9x + 2$ có giá trị cực đại bằng bao nhiêu?`, 6, '6', r`$y' = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$. $y'$ đổi từ $+$ sang $-$ tại $x = 1$: $y(1) = 1 - 6 + 9 + 2 = 6$.`, { trap: r`Trả lời $1$ là **điểm** cực đại, đề hỏi **giá trị** cực đại.` }),
      mc(1, r`Hàm số $y = x^4 - 8x^2 + 3$ đồng biến trên khoảng nào?`, [r`$(-2; 0)$`, r`$(0; 2)$`, r`$(-\infty; -2)$`, r`$(-2; 2)$`], 0, r`$y' = 4x(x - 2)(x + 2)$. Dấu: âm trên $(-\infty; -2)$, dương trên $(-2; 0)$, âm trên $(0; 2)$, dương trên $(2; +\infty)$.`),
      nu(1, r`Cho $f'(x) = x(x - 1)^2(x + 2)^3$. Hàm số $f$ có bao nhiêu điểm cực trị?`, 2, '2', r`Nghiệm $x = 0$ (đơn) và $x = -2$ (bội $3$) làm $f'$ đổi dấu. $x = 1$ là nghiệm kép nên không đổi dấu. Có $2$ điểm cực trị.`, { hint: r`Xét bội của từng nghiệm là chẵn hay lẻ.` }),
      nu(2, r`Giá trị nhỏ nhất của $y = x + \dfrac{9}{x}$ trên $(0; +\infty)$ bằng bao nhiêu?`, 6, '6', r`$y' = 1 - \frac{9}{x^2} = 0 \Leftrightarrow x = 3$ (lấy nghiệm dương). $y'$ đổi từ âm sang dương nên $y(3) = 6$ là nhỏ nhất.
Cách khác: $x + \frac{9}{x} \ge 2\sqrt{9} = 6$ theo bất đẳng thức Cô-si.`),
      nu(2, r`Tìm $m$ để hàm số $y = x^3 - mx^2 + 3x - 2$ đạt cực trị tại $x = 3$. (Nhập số.)`, 5, '5', r`$y' = 3x^2 - 2mx + 3$. $y'(3) = 27 - 6m + 3 = 0 \Rightarrow m = 5$.
Kiểm tra: $y' = 3x^2 - 10x + 3 = (3x - 1)(x - 3)$, nghiệm đơn tại $3$ nên đúng là cực trị.`),
      nu(2, r`Một mảnh vườn hình chữ nhật có một cạnh là bờ tường. Người ta dùng $60\text{ m}$ lưới rào ba cạnh còn lại. Diện tích lớn nhất rào được là bao nhiêu $\text{m}^2$?`, 450, '450', r`Gọi cạnh vuông góc với tường là $x$, cạnh song song là $60 - 2x$, $0 < x < 30$. $S = x(60 - 2x) = -2x^2 + 60x$, lớn nhất tại $x = 15$: $S = 15 \cdot 30 = 450$.`, { trap: r`Coi vườn là hình vuông cạnh $20$ được $400$. Ở đây một cạnh không tốn lưới nên hình vuông không phải tốt nhất.` }),
      nu(3, r`Có bao nhiêu số nguyên $m$ thuộc $[-10; 10]$ để hàm số $y = x^3 - 3(m + 1)x^2 + 3m(m + 2)x$ nghịch biến trên khoảng $(0; 1)$?`, 2, '2', r`$y' = 3[x^2 - 2(m + 1)x + m(m + 2)] = 3(x - m)(x - m - 2)$. Hàm nghịch biến trên $(m; m + 2)$.
Cần $(0; 1) \subset (m; m + 2)$: $m \le 0$ và $m + 2 \ge 1 \Leftrightarrow -1 \le m \le 0$. Có $2$ số: $-1$ và $0$.`, { hint: r`Hai nghiệm của $y'$ rất đẹp: tích là $m(m + 2)$, tổng là $2m + 2$.` }),
      nu(3, r`Một hộp sữa hình trụ có nắp, thể tích $54\pi\text{ cm}^3$. Bán kính đáy bằng bao nhiêu xentimét thì tốn ít vật liệu nhất?`, 3, '3', r`$\pi R^2 h = 54\pi \Rightarrow h = \frac{54}{R^2}$. Diện tích toàn phần $S = 2\pi R^2 + 2\pi R h = 2\pi\left(R^2 + \frac{54}{R}\right)$.
Đạo hàm phần trong ngoặc: $2R - \frac{54}{R^2} = 0 \Leftrightarrow R^3 = 27 \Leftrightarrow R = 3$. Khi đó $h = 6 = 2R$.`, { hint: r`Dùng thể tích để viết $h$ theo $R$.` }),
    ],
  },
  3: {
    theory: [
      ['Tiệm cận đứng và ngang', r`**Tiệm cận đứng** $x = x_0$: khi $x \to x_0$ thì $y$ vọt lên hoặc xuống vô cực. Thường gặp ở nghiệm của mẫu, với điều kiện tử tại đó **khác** $0$. Nếu cả tử và mẫu cùng bằng $0$ thì rút gọn rồi xét lại.
**Tiệm cận ngang** $y = y_0$: khi $x \to \pm\infty$ thì $y \to y_0$. Phải xét cả hai phía, vì hàm có căn có thể cho hai tiệm cận ngang khác nhau.`],
      ['Tiệm cận xiên', r`Khi bậc tử hơn bậc mẫu đúng $1$, chia đa thức: $\dfrac{x^2 + x + 3}{x - 1} = x + 2 + \dfrac{5}{x - 1}$. Khi $x$ rất lớn, phần $\dfrac{5}{x - 1}$ gần bằng $0$, nên đồ thị bám theo đường thẳng $y = x + 2$. Đó là tiệm cận xiên.`],
      ['Đồ thị hàm nhất biến', r`$y = \dfrac{ax + b}{cx + d}$ có $y' = \dfrac{ad - bc}{(cx + d)^2}$, dấu không đổi. Hàm đồng biến hoặc nghịch biến trên **từng khoảng xác định**, không có cực trị. Tâm đối xứng là giao của hai tiệm cận $\left(-\dfrac{d}{c}; \dfrac{a}{c}\right)$.`],
      ['Phương trình tiếp tuyến', r`Tiếp tuyến tại điểm có hoành độ $x_0$ đi qua $(x_0; f(x_0))$ với độ dốc $f'(x_0)$:
$$y = f'(x_0)(x - x_0) + f(x_0).$$
Ba kiểu đề: cho $x_0$ (thay vào ngay); cho hệ số góc $k$ (giải $f'(x_0) = k$); đi qua một điểm $A$ cho trước (gọi $x_0$ là ẩn, bắt tiếp tuyến đi qua $A$). Ở kiểu ba, $A$ **không nhất thiết** là tiếp điểm.
Song song với $y = kx + b$ thì cùng hệ số góc (nhớ loại trường hợp trùng); vuông góc thì tích hai hệ số góc bằng $-1$.`],
    ],
    types: [
      ['Đếm tiệm cận', 'Tìm tập xác định trước, rút gọn nếu được, rồi mới xét từng loại.', r`Đồ thị $y = \dfrac{x - 2}{x^2 - 4}$ có bao nhiêu đường tiệm cận?`, [r`Mẫu bằng $0$ tại $x = \pm 2$. Rút gọn: $y = \dfrac{1}{x + 2}$ với $x \ne 2$.`, r`Tại $x = 2$: $y \to \frac{1}{4}$, không phải tiệm cận. Tại $x = -2$: tiệm cận đứng.`, r`$x \to \pm\infty$: $y \to 0$, tiệm cận ngang $y = 0$. Có $2$ đường.`]],
      ['Tiếp tuyến khi biết hệ số góc', 'Giải phương trình f′(x₀) = k, mỗi nghiệm cho một tiếp tuyến.', r`Viết các tiếp tuyến của $y = x^3 - 3x^2 + 1$ song song với $y = 9x + 6$.`, [r`$y' = 3x^2 - 6x = 9 \Leftrightarrow x^2 - 2x - 3 = 0 \Leftrightarrow x = -1$ hoặc $x = 3$.`, r`$x = -1$: $y = -3$, tiếp tuyến $y = 9(x + 1) - 3 = 9x + 6$, trùng với đường đã cho nên loại.`, r`$x = 3$: $y = 1$, tiếp tuyến $y = 9(x - 3) + 1 = 9x - 26$.`]],
      ['Tiếp tuyến đi qua một điểm', 'Gọi hoành độ tiếp điểm là a, viết tiếp tuyến theo a, thay tọa độ điểm đã cho.', r`Có bao nhiêu tiếp tuyến của $y = x^2$ đi qua $A(1; -3)$?`, [r`Tiếp tuyến tại $x = a$: $y = 2a(x - a) + a^2 = 2ax - a^2$.`, r`Đi qua $A$: $-3 = 2a - a^2 \Leftrightarrow a^2 - 2a - 3 = 0$.`, r`$a = -1$ hoặc $a = 3$: có $2$ tiếp tuyến, $y = -2x - 1$ và $y = 6x - 9$.`]],
    ],
    ex: [
      mc(1, r`Tiệm cận ngang của đồ thị $y = \dfrac{3 - 2x}{x + 5}$ là`, [r`$y = 3$`, r`$y = -2$`, r`$x = -5$`, r`$y = \dfrac{3}{5}$`], 1, r`Hệ số của $x$ ở tử là $-2$, ở mẫu là $1$: $y = -2$.`, { trap: r`Lấy $3$ vì nó đứng trước. Phải nhìn hệ số của $x$.` }),
      nu(1, r`Hệ số góc của tiếp tuyến với đồ thị $y = \dfrac{x + 1}{x - 2}$ tại điểm có hoành độ $x = 3$ bằng bao nhiêu?`, -3, '-3', r`$y' = \dfrac{1 \cdot (-2) - 1 \cdot 1}{(x - 2)^2} = \dfrac{-3}{(x - 2)^2}$. Tại $x = 3$: $-3$.`),
      nu(1, r`Tiệm cận xiên của đồ thị $y = \dfrac{2x^2 - x + 1}{x + 1}$ có dạng $y = ax + b$. Tính $a + b$.`, -1, '-1', r`Chia: $2x^2 - x + 1 = (x + 1)(2x - 3) + 4$. Tiệm cận xiên $y = 2x - 3$, $a + b = -1$.`),
      nu(2, r`Đồ thị $y = \dfrac{x + 1}{x^2 - 3x - 4}$ có bao nhiêu đường tiệm cận (đứng và ngang)?`, 2, '2', r`Mẫu $= (x + 1)(x - 4)$. Rút gọn $y = \dfrac{1}{x - 4}$ với $x \ne -1$. Tiệm cận đứng $x = 4$, tiệm cận ngang $y = 0$.`, { trap: r`Đếm cả $x = -1$ được $3$. Tại đó giới hạn hữu hạn, bằng $-\frac{1}{5}$.` }),
      nu(2, r`Tiếp tuyến của đồ thị $y = x^3 - 3x + 2$ tại điểm có hoành độ $x = -2$ cắt đồ thị tại một điểm khác có hoành độ bằng bao nhiêu?`, 4, '4', r`$y'(-2) = 9$, $y(-2) = 0$. Tiếp tuyến $y = 9x + 18$.
$x^3 - 3x + 2 = 9x + 18 \Leftrightarrow x^3 - 12x - 16 = 0 \Leftrightarrow (x + 2)^2(x - 4) = 0$. Điểm khác: $x = 4$.`, { hint: r`$x = -2$ là nghiệm kép của phương trình hoành độ giao điểm.` }),
      nu(2, r`Tìm $m$ dương để đồ thị $y = \dfrac{mx + 1}{x - 2}$ có hai tiệm cận cùng hai trục tọa độ tạo thành hình chữ nhật có diện tích $10$.`, 5, '5', r`Tiệm cận $x = 2$ và $y = m$. Hình chữ nhật có hai cạnh $2$ và $|m|$: $2|m| = 10 \Rightarrow m = 5$ (lấy $m > 0$).`),
      nu(3, r`Có bao nhiêu tiếp tuyến của đồ thị $y = x^3 - 3x^2 + 2$ đi qua điểm $A(0; 3)$?`, 2, '2', r`Tiếp tuyến tại $x = a$: $y = (3a^2 - 6a)(x - a) + a^3 - 3a^2 + 2$. Thay $A(0; 3)$:
$3 = -3a^3 + 6a^2 + a^3 - 3a^2 + 2 \Leftrightarrow 2a^3 - 3a^2 + 1 = 0 \Leftrightarrow (a - 1)^2(2a + 1) = 0$.
$a = 1$ hoặc $a = -\frac{1}{2}$: hai tiếp điểm khác nhau, hai tiếp tuyến có hệ số góc $-3$ và $\frac{15}{4}$.`, { hint: r`Gọi hoành độ tiếp điểm là $a$, viết tiếp tuyến theo $a$ rồi thay toạ độ $A$.`, trap: r`$a = 1$ là nghiệm kép nhưng vẫn chỉ cho một tiếp tuyến.` }),
      tf(3, r`Cho $(C): y = \dfrac{x + 2}{x - 1}$ có tâm đối xứng $I$. Tiếp tuyến tại một điểm $M$ bất kì của $(C)$ cắt hai tiệm cận tại $A$ và $B$. Xét các mệnh đề.`, [[r`$I(1; 1)$.`, true], [r`$M$ là trung điểm của $AB$.`, true], [r`Diện tích tam giác $IAB$ không phụ thuộc vị trí của $M$.`, true], [r`Diện tích tam giác $IAB$ bằng $3$.`, false]], r`Viết $y = 1 + \frac{3}{x - 1}$. Đặt gốc tại $I$: $Y = \frac{3}{X}$. Tiếp tuyến tại $X_0$: $Y = -\frac{3}{X_0^2}(X - X_0) + \frac{3}{X_0}$.
Cắt $X = 0$ tại $Y = \frac{6}{X_0}$; cắt $Y = 0$ tại $X = 2X_0$. Trung điểm của $AB$ là $\left(X_0; \frac{3}{X_0}\right) = M$.
Diện tích $\frac{1}{2} \cdot |2X_0| \cdot \left|\frac{6}{X_0}\right| = 6$, không đổi. Vậy d sai.`, { hint: r`Dời gốc tọa độ về $I$ để hàm số thành $Y = \frac{3}{X}$.` }),
    ],
  },
  4: {
    theory: [
      ['Nghiệm của phương trình là giao điểm', r`Số nghiệm của $f(x) = g(x)$ là số giao điểm của hai đồ thị. Nếu tách được tham số về một vế, $f(x) = m$, thì chỉ cần kẻ đường ngang $y = m$ trên đồ thị hoặc bảng biến thiên của $f$ rồi đếm.`],
      ['Đọc bảng biến thiên', r`Mỗi mũi tên là một đoạn liên tục đi từ giá trị này đến giá trị kia, nên đường ngang $y = m$ cắt mũi tên đó đúng một lần nếu $m$ nằm **giữa** hai giá trị đầu cuối. Đi đúng qua giá trị cực trị thì hai giao điểm nhập làm một.
Nhớ rằng $\pm\infty$ và các giá trị giới hạn không được đạt tới.`],
      ['Hàm hợp: đếm nghiệm hai tầng', r`Phương trình $f(f(x)) = 0$ hay $f(x^2 - 1) = 2$ giải từng tầng: đặt $t$ là phần bên trong, tìm các $t$ thoả mãn, rồi với **mỗi** $t$ đếm số $x$.`],
      ['Cực trị của hàm hợp', r`$g(x) = f(u(x))$ có $g'(x) = u'(x) \cdot f'(u(x))$. Nghiệm gồm nghiệm của $u' = 0$ và các $x$ làm $u(x)$ bằng một điểm cực trị của $f$. Sau đó kiểm tra bội để biết có đổi dấu không.
Ví dụ $u = x^2$: luôn có thêm $x = 0$, và chỉ các điểm cực trị **dương** của $f$ mới cho thêm hai nghiệm $\pm$.`],
      ['Đồ thị có trị tuyệt đối', r`$y = |f(x)|$: giữ phần trên trục hoành, lật phần dưới lên. Số cực trị bằng số cực trị của $f$ cộng số giao điểm đơn với trục hoành.
$y = f(|x|)$: bỏ phần bên trái trục tung, lấy phần bên phải và đối xứng của nó qua $Oy$. Số cực trị bằng $2n + 1$ với $n$ là số cực trị **dương** của $f$.`],
    ],
    types: [
      ['Tìm m để f(x) = m có đúng k nghiệm', 'Lập bảng biến thiên, đọc xem đường ngang nằm ở dải nào.', r`Có bao nhiêu số nguyên $m$ để $x^4 - 4x^2 + 1 = m$ có $4$ nghiệm phân biệt?`, [r`$f(x) = x^4 - 4x^2 + 1$, $f' = 4x(x^2 - 2)$, cực đại $f(0) = 1$, cực tiểu $f(\pm\sqrt{2}) = 4 - 8 + 1 = -3$.`, r`Đường $y = m$ cắt bốn nhánh khi $-3 < m < 1$.`, r`Các số nguyên: $-2, -1, 0$. Có $3$ số.`]],
      ['Đếm nghiệm hàm hợp', 'Tìm các giá trị của tầng trong trước.', r`Cho $f(x) = x^2 - 2x$. Phương trình $f(f(x)) = 3$ có bao nhiêu nghiệm?`, [r`Đặt $t = f(x)$: $t^2 - 2t = 3 \Leftrightarrow t = 3$ hoặc $t = -1$.`, r`$x^2 - 2x = 3$: $x = 3$ hoặc $x = -1$, hai nghiệm.`, r`$x^2 - 2x = -1$: $(x - 1)^2 = 0$, một nghiệm. Tổng $3$ nghiệm.`]],
      ['Đếm cực trị của hàm hợp', 'Viết đạo hàm hàm hợp, giải từng thừa số, gộp nghiệm trùng.', r`$f'(x) = (x + 1)(x - 2)$. Hàm $g(x) = f(x^2 - 2)$ có bao nhiêu điểm cực trị?`, [r`$g'(x) = 2x \cdot (x^2 - 2 + 1)(x^2 - 2 - 2) = 2x(x^2 - 1)(x^2 - 4)$.`, r`Nghiệm đơn: $0, \pm 1, \pm 2$. Có $5$ điểm cực trị.`]],
    ],
    ex: [
      nu(1, r`Hàm $f$ có bảng biến thiên như hình. Phương trình $f(x) = 2$ có bao nhiêu nghiệm?`, 2, '2', r`Nhánh đầu đi từ $+\infty$ xuống $-3$ cắt $y = 2$ một lần. Nhánh thứ hai từ $-3$ lên $1$ không tới $2$. Nhánh thứ ba từ $1$ xuống $-3$ không tới. Nhánh cuối từ $-3$ lên $+\infty$ cắt một lần. Tổng $2$.`, { figure: { kind: 'bbt', xs: ['−∞', '-1', '0', '1', '+∞'], ds: ['-', '+', '-', '+'], ys: ['+∞', '-3', '1', '-3', '+∞'] } }),
      nu(1, r`Đường thẳng $y = x + 1$ cắt đồ thị $y = \dfrac{2x + 4}{x - 1}$ tại hai điểm. Tổng hoành độ hai giao điểm bằng bao nhiêu?`, 2, '2', r`$(x + 1)(x - 1) = 2x + 4 \Leftrightarrow x^2 - 2x - 5 = 0$. $\Delta' = 6 > 0$ và $x = 1$ không là nghiệm. Tổng hai nghiệm bằng $2$.`, { hint: r`Dùng định lý Vi-ét, không cần giải nghiệm.` }),
      nu(1, r`Có bao nhiêu số nguyên $m$ để phương trình $x^3 - 3x^2 + 1 = m$ có ba nghiệm phân biệt?`, 3, '3', r`Cực đại $f(0) = 1$, cực tiểu $f(2) = -3$. Cần $-3 < m < 1$: $-2, -1, 0$.`),
      nu(2, r`Cho $f(x) = x^3 - 3x$. Phương trình $|f(x)| = 1$ có bao nhiêu nghiệm?`, 6, '6', r`$f$ có cực đại $2$, cực tiểu $-2$. $f(x) = 1$ có $3$ nghiệm vì $-2 < 1 < 2$; $f(x) = -1$ cũng $3$ nghiệm. Tổng $6$.`),
      nu(2, r`Hàm $f$ có $f'(x) = x(x - 3)$. Hàm $g(x) = f(x^2)$ có bao nhiêu điểm cực trị?`, 3, '3', r`$g'(x) = 2x \cdot x^2(x^2 - 3) = 2x^3(x^2 - 3)$. Nghiệm $x = 0$ (bội $3$, đổi dấu) và $x = \pm\sqrt{3}$ (đơn). Có $3$ điểm cực trị.`, { hint: r`Thay $x^2$ vào $f'$, rồi nhân với đạo hàm của $x^2$.` }),
      nu(2, r`Hàm số $y = |x^3 - 3x^2|$ có bao nhiêu điểm cực trị?`, 3, '3', r`$f = x^3 - 3x^2 = x^2(x - 3)$ có hai điểm cực trị $x = 0$ (giá trị $0$) và $x = 2$ (giá trị $-4$), cắt trục hoành đơn tại $x = 3$.
Sau khi lật: cực tiểu tại $0$, cực đại tại $2$, cực tiểu tại $3$. Có $3$ điểm.`),
      nu(3, r`Cho hàm bậc ba $f(x) = x^3 - 3x$. Phương trình $f(f(x)) = 0$ có bao nhiêu nghiệm thực?`, 9, '9', r`$f(t) = 0 \Leftrightarrow t = 0$ hoặc $t = \pm\sqrt{3}$.
Vì $f$ có cực đại $2$, cực tiểu $-2$ và $0, \sqrt{3}, -\sqrt{3}$ đều nằm trong $(-2; 2)$ nên mỗi phương trình $f(x) = t$ có $3$ nghiệm. Tổng $9$.`, { hint: r`So $\sqrt{3} \approx 1{,}73$ với giá trị cực đại.` }),
      nu(3, r`Có bao nhiêu số nguyên $m$ để hàm số $y = |x^4 - 8x^2 + m|$ có $7$ điểm cực trị?`, 15, '15', r`$f = x^4 - 8x^2 + m$ có $3$ cực trị: cực đại $f(0) = m$, cực tiểu $f(\pm 2) = m - 16$.
Cần thêm $4$ giao điểm đơn với trục hoành: $m - 16 < 0 < m \Leftrightarrow 0 < m < 16$. Có $15$ số nguyên.`, { hint: r`$7 = 3 + 4$. Khi nào $f(x) = 0$ có bốn nghiệm phân biệt?` }),
    ],
  },
};

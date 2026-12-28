// Giáo trình T03: Nguyên hàm, Tích phân & Chuyển động
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf, dr } = forModule('t03');

export default {
  1: {
    theory: [
      ['Nguyên hàm là đi ngược đạo hàm', r`Biết $F'(x) = f(x)$ thì $F$ là một nguyên hàm của $f$. Cộng thêm hằng số bất kì vẫn đúng, vì đạo hàm của hằng số bằng $0$. Do đó họ nguyên hàm là $F(x) + C$.
Cách tự kiểm tra luôn dùng được: đạo hàm kết quả, phải ra lại đề bài.`],
      ['Bảng cần thuộc', r`$\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ với $n \ne -1$; $\int \dfrac{1}{x}\,dx = \ln|x| + C$; $\int e^x\,dx = e^x + C$; $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$; $\int \cos x\,dx = \sin x + C$; $\int \sin x\,dx = -\cos x + C$; $\int \dfrac{1}{\cos^2 x}\,dx = \tan x + C$.
Khi bên trong là $ax + b$, làm như thường rồi **chia cho** $a$: $\int e^{2x+1}\,dx = \dfrac{1}{2}e^{2x+1} + C$. Lý do: đạo hàm của $e^{2x+1}$ sinh ra thừa số $2$ nên phải bù lại.`],
      ['Đưa về dạng có trong bảng', r`Không có công thức cho tích hay thương. Phải biến đổi trước: nhân phá ngoặc, chia đa thức, tách phân số, hạ bậc.
$\int \dfrac{x^2 + 3x}{x}\,dx = \int (x + 3)\,dx$. $\int \sin^2 x\,dx = \int \dfrac{1 - \cos 2x}{2}\,dx$. $\int \sqrt{x}\,dx = \int x^{1/2}\,dx = \dfrac{2}{3}x\sqrt{x} + C$.`],
      ['Tích phân là tổng thay đổi', r`$\int_a^b f(x)\,dx = F(b) - F(a)$. Nếu $f$ là tốc độ thay đổi thì tích phân là tổng lượng thay đổi. Viết lại: $F(b) = F(a) + \int_a^b f(x)\,dx$, tức giá trị cuối bằng giá trị đầu cộng phần tăng thêm.
Các tính chất: đảo cận thì đổi dấu; nối đoạn $\int_a^c + \int_c^b = \int_a^b$; tách tổng, đưa hằng số ra ngoài. **Không** được tách tích thành tích của hai tích phân.`],
      ['Hàm chia khúc và trị tuyệt đối', r`Hàm có công thức khác nhau trên từng đoạn thì tách tích phân tại điểm đổi công thức. Với $|f(x)|$, tìm nghiệm của $f$ trong khoảng lấy tích phân rồi tách tại đó.`],
    ],
    types: [
      ['Tìm nguyên hàm thoả điều kiện', 'Tìm họ nguyên hàm có C, thay điều kiện để tìm C.', r`Tìm $F(x)$ biết $F'(x) = \dfrac{x^2 + 1}{x}$ với $x > 0$ và $F(1) = 2$.`, [r`Tách: $\dfrac{x^2 + 1}{x} = x + \dfrac{1}{x}$.`, r`$F(x) = \dfrac{x^2}{2} + \ln x + C$.`, r`$F(1) = \dfrac{1}{2} + 0 + C = 2 \Rightarrow C = \dfrac{3}{2}$.`]],
      ['Dùng tính chất, không cần biết f', 'Vẽ trục số, đánh dấu các cận, ghép hoặc bớt đoạn.', r`Biết $\int_0^6 f(x)\,dx = 10$ và $\int_2^6 f(x)\,dx = 7$. Tính $\int_0^2 [2f(x) + 3x^2]\,dx$.`, [r`$\int_0^2 f = \int_0^6 f - \int_2^6 f = 10 - 7 = 3$.`, r`$\int_0^2 3x^2\,dx = [x^3]_0^2 = 8$.`, r`Kết quả: $2 \cdot 3 + 8 = 14$.`]],
      ['Tích phân hàm chia khúc', 'Tách tại điểm nối.', r`Cho $f(x) = 2x$ khi $x \le 1$ và $f(x) = 3 - x$ khi $x > 1$. Tính $\int_0^3 f(x)\,dx$.`, [r`$\int_0^1 2x\,dx = 1$.`, r`$\int_1^3 (3 - x)\,dx = \left[3x - \dfrac{x^2}{2}\right]_1^3 = \dfrac{9}{2} - \dfrac{5}{2} = 2$.`, r`Tổng bằng $3$.`]],
    ],
    ex: [
      nu(1, r`Tính $\int_1^2 (4x^3 - 2x)\,dx$.`, 12, '12', r`$[x^4 - x^2]_1^2 = (16 - 4) - (1 - 1) = 12$.`),
      mc(1, r`Họ nguyên hàm của $f(x) = \cos 3x$ là`, [r`$3\sin 3x + C$`, r`$\dfrac{1}{3}\sin 3x + C$`, r`$-\dfrac{1}{3}\sin 3x + C$`, r`$\sin 3x + C$`], 1, r`Kiểm tra bằng đạo hàm: $\left(\frac{1}{3}\sin 3x\right)' = \frac{1}{3} \cdot 3\cos 3x = \cos 3x$.`, { trap: r`Nhân $3$ là làm như đạo hàm. Nguyên hàm thì chia cho $3$.` }),
      nu(1, r`Biết $\int_2^5 f(x)\,dx = 4$. Tính $\int_5^2 [1 - 2f(x)]\,dx$.`, 5, '5', r`$\int_2^5 [1 - 2f(x)]\,dx = 3 - 8 = -5$. Đảo cận thì đổi dấu: $5$.`),
      nu(2, r`Cho $f'(x) = 6x + 2$ và $f(1) = 7$. Tính $\int_0^1 f(x)\,dx$.`, 4, '4', r`$f(x) = 3x^2 + 2x + C$, $f(1) = 5 + C = 7 \Rightarrow C = 2$.
$\int_0^1 (3x^2 + 2x + 2)\,dx = 1 + 1 + 2 = 4$.`),
      nu(2, r`Tính $\int_0^3 |x - 1|\,dx$. (Số thập phân hoặc phân số.)`, 2.5, '5/2', r`Tách tại $x = 1$: $\int_0^1 (1 - x)\,dx + \int_1^3 (x - 1)\,dx = \frac{1}{2} + 2 = \frac{5}{2}$.
Có thể tính bằng diện tích hai tam giác vuông cân cạnh $1$ và $2$.`, { trap: r`Bỏ dấu trị tuyệt đối sẽ ra $\frac{3}{2}$.` }),
      nu(2, r`Biết $\int_1^3 \dfrac{2x + 1}{x}\,dx = a + \ln b$ với $a, b$ nguyên. Tính $a + b$.`, 7, '7', r`$\dfrac{2x + 1}{x} = 2 + \dfrac{1}{x}$. Tích phân: $[2x + \ln x]_1^3 = 4 + \ln 3$. $a + b = 7$.`),
      nu(3, r`Hàm $f$ liên tục trên $\mathbb{R}$ và $\int_0^8 f(x)\,dx = 24$. Tính $\int_0^2 f(4x)\,dx$.`, 6, '6', r`Đặt $u = 4x$, $du = 4\,dx$. Khi $x$ từ $0$ đến $2$ thì $u$ từ $0$ đến $8$: $\int_0^2 f(4x)\,dx = \dfrac{1}{4}\int_0^8 f(u)\,du = 6$.`, { hint: r`Đồ thị $f(4x)$ là đồ thị $f$ bị nén ngang $4$ lần. Diện tích thay đổi ra sao?` }),
      nu(3, r`Cho $f(x) = 3x^2 + 1 + x \cdot \int_0^1 f(t)\,dt$ với mọi $x$. Tính $f(2)$.`, 21, '21', r`Tích phân có hai cận là số nên nó là một hằng số. Đặt $k = \int_0^1 f(t)\,dt$, ta có $f(x) = 3x^2 + kx + 1$.
Thay ngược lại: $k = \int_0^1 (3x^2 + kx + 1)\,dx = 1 + \dfrac{k}{2} + 1 \Rightarrow k = 4$.
$f(2) = 12 + 8 + 1 = 21$.`, { hint: r`Tích phân xác định chỉ là một con số. Đặt tên cho nó là $k$.` }),
    ],
  },
  2: {
    theory: [
      ['Diện tích là cộng dồn các lát mỏng', r`Cắt miền phẳng thành các dải đứng rất mỏng. Dải tại $x$ cao $f(x) - g(x)$ (đường trên trừ đường dưới), rộng $dx$, diện tích $[f(x) - g(x)]\,dx$. Cộng tất cả lại là tích phân:
$$S = \int_a^b |f(x) - g(x)|\,dx.$$
Dấu trị tuyệt đối để phòng khi hai đường đổi vị trí cho nhau trong khoảng.`, { kind: 'curve', x: [-1.6, 3.4], y: [-2, 5], poly: [-1, 2, 3], points: [{ x: -1, y: 0, drop: false }, { x: 3, y: 0 }, { x: 1, y: 4 }], label: 'Parabol y = −x² + 2x + 3' }],
      ['Khi nào phải tách', r`Nếu hai đồ thị cắt nhau tại một điểm nằm **trong** $(a; b)$, phải tách tích phân tại đó. Nếu không tách, phần âm và phần dương triệt tiêu nhau, kết quả nhỏ hơn thật.
Đề không cho $a, b$ thì chúng là hoành độ các giao điểm.`],
      ['Công thức nhanh cho parabol', r`Miền giữa parabol có hệ số $a$ và một đường thẳng, cắt nhau tại $x_1 < x_2$: hiệu hai hàm là $a(x - x_1)(x - x_2)$, tích phân ra
$$S = \frac{|a|(x_2 - x_1)^3}{6}.$$
Với cổng parabol rộng $d$, cao $h$: $S = \dfrac{2}{3}dh$.`],
      ['Giá trị trung bình của hàm số', r`Trung bình cộng của vô số giá trị là $\dfrac{1}{b - a}\int_a^b f(x)\,dx$. Hình ảnh: san phẳng miền dưới đồ thị thành hình chữ nhật cùng đáy, chiều cao hình chữ nhật chính là giá trị trung bình.`],
      ['Thể tích', r`Cũng ý tưởng cắt lát: lát tại $x$ có diện tích $S(x)$, dày $dx$, nên $V = \int_a^b S(x)\,dx$.
Khi quay miền dưới $y = f(x)$ quanh $Ox$, lát là hình tròn bán kính $f(x)$: $V = \pi\int_a^b f^2(x)\,dx$. Quay miền giữa hai đường, lát là hình vành khăn: $V = \pi\int_a^b (f^2 - g^2)\,dx$, **không phải** $\pi\int (f - g)^2\,dx$.`],
    ],
    types: [
      ['Diện tích giữa hai đồ thị', 'Giải phương trình hoành độ giao điểm, thử một điểm giữa để biết đường nào ở trên.', r`Tính diện tích giới hạn bởi $y = x^3$ và $y = x$.`, [r`$x^3 = x \Leftrightarrow x \in \{-1; 0; 1\}$. Có giao điểm $0$ ở giữa nên phải tách.`, r`Trên $(0; 1)$: $x > x^3$, diện tích $\int_0^1 (x - x^3)\,dx = \dfrac{1}{2} - \dfrac{1}{4} = \dfrac{1}{4}$.`, r`Hai phần đối xứng qua gốc nên bằng nhau: $S = \dfrac{1}{2}$.`]],
      ['Bài toán cổng, cửa hình parabol', 'Đặt gốc tọa độ ở giữa chân hoặc ở đỉnh, viết phương trình parabol, rồi tính.', r`Một ô cửa hình parabol rộng $4\text{ m}$, cao $3\text{ m}$. Tính diện tích.`, [r`Gốc ở giữa chân cửa: $y = 3 - \dfrac{3}{4}x^2$ vì $y(2) = 0$.`, r`$S = \int_{-2}^{2}\left(3 - \dfrac{3}{4}x^2\right)dx = 2\left[3x - \dfrac{x^3}{4}\right]_0^2 = 2(6 - 2) = 8\text{ m}^2$.`, r`Khớp với $\dfrac{2}{3} \cdot 4 \cdot 3 = 8$.`]],
      ['Thể tích khối tròn xoay', 'Vẽ một lát cắt, xác định lát là hình tròn hay vành khăn.', r`Miền giới hạn bởi $y = \sqrt{x}$, $y = 0$, $x = 4$ quay quanh $Ox$. Tính thể tích.`, [r`Lát tại $x$ là hình tròn bán kính $\sqrt{x}$, diện tích $\pi x$.`, r`$V = \int_0^4 \pi x\,dx = \pi \cdot \dfrac{16}{2} = 8\pi$.`]],
    ],
    ex: [
      nu(1, r`Tính diện tích hình phẳng giới hạn bởi $y = x^2$, trục hoành và hai đường $x = 0$, $x = 3$.`, 9, '9', r`$\int_0^3 x^2\,dx = 9$.`),
      nu(1, r`Tính diện tích hình phẳng giới hạn bởi $y = x^2 - 4x$ và trục hoành. (Nhập phân số.)`, 32 / 3, '32/3', r`Cắt trục hoành tại $0$ và $4$. $S = \dfrac{4^3}{6} = \dfrac{32}{3}$. Tích phân $\int_0^4 (x^2 - 4x)\,dx$ âm vì parabol nằm dưới trục.`),
      nu(1, r`Giá trị trung bình của $f(x) = 3x^2$ trên $[0; 4]$ bằng bao nhiêu?`, 16, '16', r`$\dfrac{1}{4}\int_0^4 3x^2\,dx = \dfrac{64}{4} = 16$.`),
      nu(2, r`Tính diện tích giới hạn bởi $y = x^2$ và $y = 2x + 3$. (Nhập phân số.)`, 32 / 3, '32/3', r`$x^2 - 2x - 3 = 0 \Leftrightarrow x = -1$ hoặc $x = 3$. $S = \dfrac{(3 - (-1))^3}{6} = \dfrac{64}{6} = \dfrac{32}{3}$.`),
      nu(2, r`Tính tổng diện tích hai miền giới hạn bởi $y = x^3 - 4x$ và trục hoành.`, 8, '8', r`Cắt trục hoành tại $-2, 0, 2$. $\int_{-2}^0 (x^3 - 4x)\,dx = 0 - (4 - 8) = 4$. Miền kia đối xứng, cũng bằng $4$. Tổng $8$.`, { trap: r`$\int_{-2}^{2} (x^3 - 4x)\,dx = 0$: hai phần triệt tiêu vì không tách.` }),
      nu(2, r`Miền giới hạn bởi $y = 2x$, $y = 0$, $x = 3$ quay quanh $Ox$ tạo khối có thể tích bằng bao nhiêu lần $\pi$?`, 36, '36', r`$V = \pi\int_0^3 4x^2\,dx = \pi \cdot 36$. Kiểm tra: đây là khối nón bán kính $6$, cao $3$: $\frac{1}{3} \cdot 36 \cdot 3 = 36$.`),
      nu(3, r`Miền giới hạn bởi $y = x^2$ và $y = x$ quay quanh $Ox$ tạo khối có thể tích bằng bao nhiêu lần $\pi$? (Nhập phân số.)`, 2 / 15, '2/15', r`Giao tại $0$ và $1$, trên $(0; 1)$ thì $x > x^2$. Lát là vành khăn: $V = \pi\int_0^1 (x^2 - x^4)\,dx = \pi\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{2}{15}\pi$.`, { trap: r`$\pi\int_0^1 (x - x^2)^2\,dx = \frac{\pi}{30}$ là sai. Phải lấy hiệu các bình phương.` }),
      nu(3, r`Đường thẳng $y = k$ chia miền giới hạn bởi $y = x^2$ và $y = 4$ thành hai phần có diện tích bằng nhau. Tính $k^3$.`, 16, '16', r`Miền giữa $y = x^2$ và $y = c$ có hai giao điểm $\pm\sqrt{c}$, diện tích $\dfrac{(2\sqrt{c})^3}{6} = \dfrac{4}{3}c\sqrt{c}$.
Với $c = 4$: $\dfrac{32}{3}$. Phần dưới $y = k$ bằng một nửa: $\dfrac{4}{3}k\sqrt{k} = \dfrac{16}{3} \Rightarrow k\sqrt{k} = 4 \Rightarrow k^3 = 16$.`, { hint: r`Tính diện tích phần nằm dưới đường $y = k$ theo $k$.` }),
    ],
  },
  3: {
    theory: [
      ['Ba đại lượng nối nhau bằng đạo hàm', r`Vị trí $s(t)$, vận tốc $v(t) = s'(t)$, gia tốc $a(t) = v'(t)$. Đi xuống thì đạo hàm, đi ngược lên thì lấy tích phân và **cần điều kiện đầu**: $v(t) = v(0) + \int_0^t a\,du$.`],
      ['Độ dời và quãng đường', r`$\int_{t_1}^{t_2} v\,dt$ là độ dời: vị trí cuối trừ vị trí đầu, có thể âm. Quãng đường là $\int_{t_1}^{t_2} |v|\,dt$: tổng số mét đã đi.
Trên đồ thị $v$ theo $t$: phần trên trục cộng, phần dưới trục trừ thì ra độ dời; cộng cả hai diện tích thì ra quãng đường.`, { kind: 'lines', x: [0, 8], dx: 1, y: [-6, 6], dy: 2, xl: 't (giây)', yl: 'v (m/s)', series: [{ name: 'v', pts: [[0, 6], [8, -2]] }] }],
      ['Chuyển động chậm dần khi phanh', r`Phanh từ vận tốc $v_0$ với gia tốc $-a$: $v(t) = v_0 - at$, dừng lại khi $t = \dfrac{v_0}{a}$. Quãng đường phanh là diện tích tam giác: $\dfrac{1}{2} \cdot \dfrac{v_0}{a} \cdot v_0 = \dfrac{v_0^2}{2a}$. Tốc độ gấp đôi thì quãng phanh gấp **bốn**.
Luôn tìm thời điểm dừng trước. Sau khi dừng, công thức $v(t)$ không còn đúng.`],
      ['Không chỉ chuyển động', r`Bất cứ khi nào đề cho **tốc độ thay đổi** (nước chảy vào bể, dân số tăng, nhiệt độ giảm), tổng lượng thay đổi là tích phân của tốc độ. Lượng cuối bằng lượng đầu cộng tích phân. Lượng đạt lớn nhất khi tốc độ đổi từ dương sang âm.`],
    ],
    types: [
      ['Quãng đường khi có đổi chiều', 'Giải v(t) = 0, chia khoảng, cộng trị tuyệt đối từng đoạn.', r`Vật có $v(t) = 6 - 2t$ (m/s). Tính quãng đường và độ dời trong $5$ giây đầu.`, [r`$v = 0$ khi $t = 3$. Trước đó vật tiến, sau đó lùi.`, r`$\int_0^3 (6 - 2t)\,dt = 9$; $\int_3^5 (6 - 2t)\,dt = [6t - t^2]_3^5 = 5 - 9 = -4$.`, r`Quãng đường $9 + 4 = 13\text{ m}$, độ dời $9 - 4 = 5\text{ m}$.`]],
      ['Bài toán phanh xe', 'Viết v(t), tìm lúc dừng, tích phân đến lúc dừng.', r`Xe chạy $20\text{ m/s}$ thì phanh với gia tốc $-5\text{ m/s}^2$. Từ lúc phanh đến lúc dừng xe đi bao xa?`, [r`$v(t) = 20 - 5t$, dừng khi $t = 4$.`, r`$s = \int_0^4 (20 - 5t)\,dt = 80 - 40 = 40\text{ m}$.`]],
      ['Hai xe gặp nhau', 'Viết quãng đường của từng xe theo cùng một mốc thời gian rồi cho bằng nhau.', r`Xe A chạy đều $12\text{ m/s}$. Cùng lúc và cùng chỗ, xe B xuất phát từ nghỉ với gia tốc $3\text{ m/s}^2$. Khi nào B đuổi kịp A?`, [r`$s_A = 12t$. $v_B = 3t$ nên $s_B = \dfrac{3t^2}{2}$.`, r`$\dfrac{3t^2}{2} = 12t \Rightarrow t = 8$ giây (bỏ $t = 0$).`, r`Lúc đó cả hai đi được $96\text{ m}$, B đang chạy $24\text{ m/s}$.`]],
    ],
    ex: [
      nu(1, r`Vật chuyển động với $v(t) = 3t^2 + 2$ (m/s). Quãng đường đi được trong $3$ giây đầu là bao nhiêu mét?`, 33, '33', r`$v > 0$ nên quãng đường $= \int_0^3 (3t^2 + 2)\,dt = 27 + 6 = 33$.`),
      nu(1, r`Vật có gia tốc $a(t) = 6t$ và vận tốc đầu $4\text{ m/s}$. Vận tốc lúc $t = 3$ giây là bao nhiêu m/s?`, 31, '31', r`$v(3) = 4 + \int_0^3 6t\,dt = 4 + 27 = 31$.`, { trap: r`Quên vận tốc đầu sẽ ra $27$.` }),
      nu(1, r`Xe đang chạy $15\text{ m/s}$ thì phanh, $v(t) = 15 - 3t$. Xe đi thêm bao nhiêu mét thì dừng? (Số thập phân.)`, 37.5, '37,5', r`Dừng khi $t = 5$. $s = \dfrac{1}{2} \cdot 5 \cdot 15 = 37{,}5\text{ m}$.`),
      nu(2, r`Vật có $v(t) = t^2 - 4t + 3$ (m/s). Quãng đường đi được trong $3$ giây đầu là bao nhiêu mét? (Nhập phân số.)`, 8 / 3, '8/3', r`$v = (t - 1)(t - 3)$, âm trên $(1; 3)$.
$\int_0^1 v\,dt = \frac{1}{3} - 2 + 3 = \frac{4}{3}$. $\int_1^3 v\,dt = -\frac{(3-1)^3}{6} = -\frac{4}{3}$.
Quãng đường $\frac{4}{3} + \frac{4}{3} = \frac{8}{3}$. Độ dời bằng $0$.`),
      nu(2, r`Theo đồ thị vận tốc trong phần lý thuyết (đường thẳng từ $6\text{ m/s}$ lúc $t = 0$ đến $-2\text{ m/s}$ lúc $t = 8$), vật cách vị trí ban đầu bao nhiêu mét lúc $t = 8$?`, 16, '16', r`Diện tích phần trên trục: $\frac{1}{2} \cdot 6 \cdot 6 = 18$. Phần dưới: $\frac{1}{2} \cdot 2 \cdot 2 = 2$. Độ dời $18 - 2 = 16\text{ m}$. (Quãng đường là $20\text{ m}$.)`, { hint: r`Hỏi vị trí thì cần độ dời hay quãng đường?` }),
      nu(2, r`Tốc độ tiêu thụ điện của một toà nhà là $P(t) = 20 + 6t$ (kW) trong $0 \le t \le 5$ giờ. Điện năng tiêu thụ trong $5$ giờ là bao nhiêu kWh?`, 175, '175', r`$\int_0^5 (20 + 6t)\,dt = 100 + 75 = 175$.`),
      nu(3, r`Hai xe chạy cùng chiều trên một đường, xe sau chạy $20\text{ m/s}$, xe trước chạy $12\text{ m/s}$. Khi cách nhau $16\text{ m}$ xe sau bắt đầu phanh đều. Gia tốc phanh có độ lớn ít nhất bao nhiêu $\text{m/s}^2$ để không đâm vào xe trước?`, 2, '2', r`Xét chuyển động tương đối: xe sau tiến lại gần với tốc độ $8\text{ m/s}$ và giảm dần. Khoảng cách bị rút ngắn nhiều nhất là $\dfrac{8^2}{2a}$ (lúc hai xe cùng tốc độ).
Cần $\dfrac{64}{2a} \le 16 \Rightarrow a \ge 2$.`, { hint: r`Ngồi trên xe trước mà nhìn, xe sau đang tiến lại với tốc độ bao nhiêu?`, trap: r`Tính theo $20^2$ là bắt xe sau dừng hẳn, không cần thiết.` }),
      tf(3, r`Nước chảy vào bể với tốc độ $r(t) = t^2 - 6t + 8$ (lít/phút), $r < 0$ nghĩa là chảy ra. Lúc $t = 0$ bể có $10$ lít. Xét $0 \le t \le 6$.`, [[r`Từ phút $2$ đến phút $4$, lượng nước trong bể giảm.`, true], [r`Lượng nước lúc $t = 2$ là $\dfrac{50}{3}$ lít.`, true], [r`Trong $6$ phút, bể nhiều nước nhất lúc $t = 2$.`, false]], r`$r = (t - 2)(t - 4)$, âm trên $(2; 4)$ nên a đúng.
$V(2) = 10 + \int_0^2 r\,dt = 10 + \frac{20}{3} = \frac{50}{3}$, b đúng.
$V(6) = 10 + \int_0^6 r\,dt = 10 + 72 - 108 + 48 = 22 > \frac{50}{3}$. Mốc $t = 2$ chỉ là cực đại, giá trị lớn nhất nằm ở đầu mút $t = 6$. c sai.`, { hint: r`Lớn nhất trên một đoạn thì phải so cả hai đầu mút.` }),
    ],
  },
};

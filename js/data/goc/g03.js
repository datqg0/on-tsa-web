// Lấy gốc 3: Đồ thị, hình và số liệu
import { c, q, t } from './kit.js';

const r = String.raw;
const COT = { kind: 'bars', labels: ['T2', 'T3', 'T4', 'T5', 'T6'], values: [30, 45, 20, 50, 55], y: [0, 60], dy: 10, yl: 'Số sách mượn' };
const NUOC = { kind: 'lines', x: [0, 60], dx: 10, y: [0, 100], dy: 20, xl: 'Thời gian (phút)', yl: 'Nhiệt độ (°C)', series: [{ name: 'Nước', pts: [[0, 90], [10, 70], [20, 56], [30, 46], [40, 40], [50, 36], [60, 34]] }] };
const BANG = { headers: ['Chất lỏng', 'Khối lượng (g)', 'Thể tích (cm³)'], rows: [['Nước', '200', '200'], ['Dầu ăn', '270', '300'], ['Mật ong', '280', '200'], ['Cồn', '80', '100']] };

export default {
  1: {
    summary: 'Đọc toạ độ, vẽ và hiểu đường thẳng, làm quen parabol. Từ đây trở đi, công thức nào cũng nên hình dung thành hình.',
    remember: [r`Điểm $(x; y)$: đi ngang $x$, rồi đi dọc $y$.`, r`Điểm nằm trên đồ thị khi thay $x$ vào công thức ra đúng $y$.`, r`$y = ax + b$: $a$ là độ dốc, $b$ là chỗ cắt trục tung.`, r`Cắt trục hoành: cho $y = 0$. Cắt trục tung: cho $x = 0$.`],
    steps: [
      ['Toạ độ của một điểm', r`Điểm $A(3; 2)$: từ gốc $O$ đi ngang $3$ rồi đi lên $2$. Số đứng trước luôn là **ngang**. Số âm thì sang trái hoặc đi xuống.
Điểm trên trục hoành có $y = 0$, trên trục tung có $x = 0$.
Trung điểm là trung bình cộng từng toạ độ. Khoảng cách theo chiều ngang là hiệu hai hoành độ.`, r`Tìm trung điểm của $A(-1; 4)$ và $B(5; 2)$.`, [r`Hoành độ: $\dfrac{-1 + 5}{2} = 2$.`, r`Tung độ: $\dfrac{4 + 2}{2} = 3$.`, r`Trung điểm $(2; 3)$.`], [
        q(r`Điểm $M(-4; 7)$ có tung độ bằng bao nhiêu?`, 7, r`Số đứng trước là hoành độ, số đứng sau là tung độ: $7$.`),
        c(r`Điểm nào nằm trên trục **hoành**?`, [r`$(0; 3)$`, r`$(3; 3)$`, r`$(-3; 0)$`, r`$(0; -3)$`], 2, r`Trên trục hoành thì $y = 0$.`),
        q(r`Trung điểm của $A(2; 1)$ và $B(8; 5)$ có hoành độ bằng bao nhiêu?`, 5, r`Lấy trung bình cộng hai hoành độ: $\dfrac{2 + 8}{2} = 5$.`),
        q(r`$A(-3; 2)$ và $B(5; 2)$ cách nhau bao nhiêu?`, 8, r`Cùng độ cao, nên khoảng cách $5 - (-3) = 8$.`),
        q(r`Hình chữ nhật có hai đỉnh đối nhau $(1; 1)$ và $(6; 4)$, cạnh song song với trục. Diện tích bằng bao nhiêu?`, 15, r`Chiều ngang $6 - 1 = 5$, chiều dọc $4 - 1 = 3$. Diện tích $5 \cdot 3 = 15$.`),
      ]],
      ['Hàm số là cái máy', r`$f(x) = 2x - 1$ là cái máy: bỏ $x$ vào, nhân $2$ rồi trừ $1$, ra kết quả. $f(3) = 5$. Đọc là "f của 3", **không phải** $f$ nhân $3$.
Bỏ vào nhiều số, ghi các cặp $(x; f(x))$ rồi chấm lên mặt phẳng: đó là **đồ thị**.
Vậy "điểm $(3; 5)$ thuộc đồ thị" và "$f(3) = 5$" là cùng một câu.`, r`Điểm $(-2; 7)$ có thuộc đồ thị $y = x^2 - x + 1$ không?`, [r`Thay $x = -2$: $4 + 2 + 1 = 7$.`, r`Ra đúng $7$ nên điểm thuộc đồ thị.`], [
        q(r`$f(x) = 5 - 3x$. Tính $f(4)$.`, -7, r`Bỏ $4$ vào máy: $5 - 3 \cdot 4 = 5 - 12 = -7$.`),
        q(r`$f(x) = x^2 + 2x$. Tính $f(-3)$.`, 3, r`$(-3)^2 + 2 \cdot (-3) = 9 - 6 = 3$.`),
        q(r`$f(x) = 2x + 5$. Tìm $x$ để $f(x) = 11$.`, 3, r`Lần này biết kết quả, tìm đầu vào: $2x + 5 = 11$, $2x = 6$, $x = 3$.`),
        q(r`Điểm $(2; m)$ thuộc đồ thị $y = x^3 - 1$. Tìm $m$.`, 7, r`Điểm thuộc đồ thị nên thay $x = 2$ sẽ ra $m$: $m = 2^3 - 1 = 7$.`),
        c(r`Điểm nào thuộc đồ thị $y = 3x - 2$?`, [r`$(1; 3)$`, r`$(2; 4)$`, r`$(0; 2)$`, r`$(4; 2)$`], 1, r`Thử từng điểm. Với $(2; 4)$: $3 \cdot 2 - 2 = 4$, đúng bằng tung độ.`),
      ]],
      ['Đường thẳng y = ax + b', r`$b$ là chỗ xuất phát trên trục tung (khi $x = 0$). $a$ là **độ dốc**: sang phải $1$ thì lên $a$ (âm thì xuống).
$y = 2x + 1$: bắt đầu ở $1$, mỗi bước phải lên $2$.
Có hai điểm thì tính độ dốc: $a = \dfrac{y_2 - y_1}{x_2 - x_1}$, tức lên bao nhiêu chia cho ngang bao nhiêu.
Hai đường song song có cùng $a$.`, r`Tìm đường thẳng qua $A(1; 5)$ và $B(3; 9)$.`, [r`$a = \dfrac{9 - 5}{3 - 1} = 2$.`, r`$y = 2x + b$, thay $A$: $5 = 2 + b$, $b = 3$.`, r`$y = 2x + 3$. Thử $B$: $6 + 3 = 9$. Đúng.`], [
        q(r`Đường $y = -4x + 7$ cắt trục tung tại tung độ bao nhiêu?`, 7, r`Trên trục tung thì $x = 0$: $y = -4 \cdot 0 + 7 = 7$. Đó chính là số $b$.`),
        q(r`Đường $y = 2x - 10$ cắt trục hoành tại hoành độ bao nhiêu?`, 5, r`Trên trục hoành thì $y = 0$: $2x - 10 = 0$, $x = 5$.`),
        q(r`Độ dốc của đường thẳng qua $(2; 3)$ và $(5; 15)$ bằng bao nhiêu?`, 4, r`Sang phải $5 - 2 = 3$, lên $15 - 3 = 12$. Độ dốc $\dfrac{12}{3} = 4$.`),
        q(r`Độ dốc của đường thẳng qua $(0; 6)$ và $(3; 0)$ bằng bao nhiêu?`, -2, r`$\dfrac{0 - 6}{3} = -2$: đi xuống.`),
        q(r`Hai đường $y = 3x + 1$ và $y = x + 7$ cắt nhau tại hoành độ bao nhiêu?`, 3, r`$3x + 1 = x + 7$, $x = 3$.`),
      ], { kind: 'curve', x: [-2.4, 3.4], y: [-3, 6], poly: [2, 1], points: [{ x: 0, y: 1, drop: false }, { x: 1, y: 3 }, { x: 2, y: 5 }], label: 'Đường thẳng y = 2x + 1' }],
      ['Parabol', r`$y = ax^2 + bx + c$ là parabol: $a > 0$ thì ngửa lên, có điểm **thấp nhất**; $a < 0$ thì úp xuống, có điểm **cao nhất**.
Đỉnh nằm ở $x = -\dfrac{b}{2a}$, chính giữa hai nghiệm (nếu có). Thay vào để có tung độ.
Cắt trục tung tại $c$. Cắt trục hoành tại các nghiệm của $ax^2 + bx + c = 0$.`, r`Tìm giá trị nhỏ nhất của $y = x^2 - 6x + 11$.`, [r`$a = 1 > 0$: có điểm thấp nhất.`, r`Đỉnh $x = \dfrac{6}{2} = 3$.`, r`$y = 9 - 18 + 11 = 2$. Nhỏ nhất bằng $2$.`], [
        q(r`Đỉnh của $y = x^2 - 8x + 3$ có hoành độ bao nhiêu?`, 4, r`$x = -\dfrac{b}{2a} = -\dfrac{-8}{2} = 4$.`),
        q(r`Giá trị nhỏ nhất của $y = x^2 + 4x + 9$ bằng bao nhiêu?`, 5, r`Đỉnh $x = -2$: $4 - 8 + 9 = 5$.`),
        q(r`Giá trị lớn nhất của $y = -x^2 + 2x + 5$ bằng bao nhiêu?`, 6, r`Đỉnh $x = 1$: $-1 + 2 + 5 = 6$.`),
        q(r`Parabol $y = (x - 1)(x - 7)$ có đỉnh tại hoành độ bao nhiêu?`, 4, r`Chính giữa hai nghiệm: $\dfrac{1 + 7}{2} = 4$.`),
        q(r`Đường thẳng $y = 5$ cắt parabol $y = x^2 - 4$ tại bao nhiêu điểm?`, 2, r`$x^2 = 9$ có hai nghiệm.`),
      ], { kind: 'curve', x: [-0.6, 6.4], y: [-1, 9], poly: [1, -6, 8], points: [{ x: 3, y: -1 }, { x: 2, y: 0 }, { x: 4, y: 0 }], label: 'Parabol y = x² − 6x + 8' }],
    ],
    review: [
      q(r`Đường thẳng $y = ax + 2$ đi qua $(3; 14)$. Tìm $a$.`, 4, r`Thay điểm vào: $14 = 3a + 2$, $3a = 12$, $a = 4$.`),
      q(r`Diện tích tam giác tạo bởi $y = -x + 6$ và hai trục toạ độ bằng bao nhiêu?`, 18, r`Cắt hai trục tại $6$ và $6$: $\dfrac{6 \cdot 6}{2} = 18$.`),
      q(r`Khoảng cách giữa hai giao điểm của $y = x^2 - 5x + 4$ với trục hoành bằng bao nhiêu?`, 3, r`$x^2 - 5x + 4 = 0$ có nghiệm $1$ và $4$. Khoảng cách $4 - 1 = 3$.`),
      q(r`Nước trong bể: $y = 200 - 8x$ (lít, $x$ phút). Bể cạn sau bao nhiêu phút?`, 25, r`Cạn khi $y = 0$: $200 - 8x = 0$, $x = 200 : 8 = 25$ phút.`),
      q(r`$f(x) = x^2 - 3$. Tính $f(f(2))$.`, -2, r`$f(2) = 1$, $f(1) = -2$. Tính máy trong trước.`),
      c(r`Đường nào **song song** với $y = -2x + 5$?`, [r`$y = 2x + 5$`, r`$y = -2x - 1$`, r`$y = \dfrac{1}{2}x$`, r`$y = 5x - 2$`], 1, r`Song song thì cùng độ dốc. Độ dốc ở đây là $-2$, chỉ $y = -2x - 1$ có.`),
    ],
  },
  2: {
    summary: 'Góc, diện tích, Pythagore, đồng dạng, sin cos trong tam giác vuông. Đủ để theo được mọi bài hình phía sau.',
    remember: [r`Tổng ba góc tam giác $180^\circ$.`, r`Pythagore: $c^2 = a^2 + b^2$, với $c$ là cạnh huyền (đối diện góc vuông, dài nhất).`, r`$\sin = \dfrac{\text{đối}}{\text{huyền}}$, $\cos = \dfrac{\text{kề}}{\text{huyền}}$, $\tan = \dfrac{\text{đối}}{\text{kề}}$.`, r`Phóng to $k$ lần thì diện tích $\times k^2$, thể tích $\times k^3$.`],
    steps: [
      ['Góc', r`Góc bẹt $180^\circ$: hai góc kề nhau trên một đường thẳng cộng lại bằng $180^\circ$. Hai góc đối đỉnh bằng nhau.
Tổng ba góc của tam giác là $180^\circ$, của tứ giác là $360^\circ$.
Tam giác **cân** có hai góc đáy bằng nhau. Tam giác **đều** có ba góc $60^\circ$.
Đường thẳng cắt hai đường song song: góc so le trong bằng nhau, đồng vị bằng nhau.`, r`Tam giác cân tại $A$ có góc $A = 40^\circ$. Tính góc $B$.`, [r`$B + C = 180^\circ - 40^\circ = 140^\circ$.`, r`$B = C$ nên $B = 70^\circ$.`], [
        q(r`Tam giác có hai góc $50^\circ$ và $65^\circ$. Góc còn lại bao nhiêu độ?`, 65, r`Ba góc cộng lại $180^\circ$: $180 - 50 - 65 = 65$.`),
        q(r`Tam giác vuông có một góc $35^\circ$. Góc nhọn kia bao nhiêu độ?`, 55, r`Góc vuông đã chiếm $90^\circ$, hai góc nhọn chia nhau $90^\circ$ còn lại: $90 - 35 = 55$.`),
        q(r`Tam giác cân có góc **ở đáy** $72^\circ$. Góc ở đỉnh bao nhiêu độ?`, 36, r`Hai góc đáy bằng nhau, tổng $144^\circ$. Góc đỉnh $180 - 144 = 36$.`),
        q(r`Tứ giác có ba góc $80^\circ, 95^\circ, 110^\circ$. Góc thứ tư bao nhiêu độ?`, 75, r`Bốn góc cộng lại $360^\circ$: $360 - 80 - 95 - 110 = 75$.`),
        q(r`Kim giờ và kim phút lúc $4$ giờ đúng tạo góc bao nhiêu độ?`, 120, r`Mỗi giờ là $360 : 12 = 30$ độ, $4 \cdot 30 = 120$.`),
      ]],
      ['Chu vi, diện tích, thể tích', r`Diện tích đếm số ô vuông. Hình chữ nhật: dài nhân rộng. Tam giác là **nửa** hình chữ nhật: $\dfrac{\text{đáy} \cdot \text{cao}}{2}$, chiều cao phải vuông góc với đáy. Hình thang: $\dfrac{(a + b)h}{2}$.
Hình tròn bán kính $R$: chu vi $2\pi R$, diện tích $\pi R^2$. Đề cho đường kính thì chia đôi trước.
Khối có hai đáy giống nhau (hộp, trụ): thể tích là diện tích đáy nhân chiều cao.
Hình lạ: cắt thành các hình quen, hoặc lấy hình to trừ phần thiếu.`, r`Khu vườn $10\text{ m} \times 8\text{ m}$ có lối đi rộng $1\text{ m}$ chạy vòng quanh bên trong. Phần còn lại trồng rau. Diện tích trồng rau?`, [r`Mỗi chiều mất $1\text{ m}$ ở **hai** đầu: còn $8\text{ m}$ và $6\text{ m}$.`, r`$8 \cdot 6 = 48\text{ m}^2$.`], [
        q(r`Tam giác có đáy $12$, chiều cao $7$. Diện tích bằng bao nhiêu?`, 42, r`$\dfrac{12 \cdot 7}{2} = 42$.`),
        q(r`Hình thang có hai đáy $5$ và $9$, cao $4$. Diện tích bằng bao nhiêu?`, 28, r`$\dfrac{14 \cdot 4}{2} = 28$.`),
        q(r`Hình tròn **đường kính** $10$ có diện tích bằng bao nhiêu lần $\pi$?`, 25, r`Bán kính $5$, $5^2 = 25$.`, { trap: r`$100$ là dùng nhầm đường kính.` }),
        q(r`Hình trụ bán kính đáy $3$, cao $10$ có thể tích bằng bao nhiêu lần $\pi$?`, 90, r`Diện tích đáy $\pi \cdot 3^2 = 9\pi$, nhân chiều cao $10$ được $90\pi$.`),
        q(r`Hình vuông cạnh $6$ bị khoét một hình chữ nhật $2 \times 3$. Diện tích còn lại bằng bao nhiêu?`, 30, r`Hình to $6 \cdot 6 = 36$, phần khoét $2 \cdot 3 = 6$. Còn $30$.`),
      ]],
      ['Pythagore và tam giác đồng dạng', r`Trong tam giác **vuông**: bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông. Tìm huyền thì **cộng**, tìm cạnh góc vuông thì **trừ**.
Vài bộ nên thuộc: $3, 4, 5$; $5, 12, 13$; $8, 15, 17$; và các bội của chúng như $6, 8, 10$.
**Đồng dạng**: hai tam giác cùng góc thì cùng hình dáng, một cái là bản phóng to của cái kia. Các cạnh tương ứng cùng tỉ số.`, r`Thang dài $5\text{ m}$ dựa tường, chân thang cách tường $3\text{ m}$. Đầu thang cao bao nhiêu?`, [r`Thang là cạnh huyền.`, r`Chiều cao: $\sqrt{25 - 9} = \sqrt{16} = 4\text{ m}$.`], [
        q(r`Hai cạnh góc vuông $6$ và $8$. Cạnh huyền bằng bao nhiêu?`, 10, r`Tìm cạnh huyền thì cộng: $\sqrt{36 + 64} = \sqrt{100} = 10$.`),
        q(r`Cạnh huyền $13$, một cạnh góc vuông $5$. Cạnh kia bằng bao nhiêu?`, 12, r`Tìm cạnh góc vuông thì trừ: $\sqrt{169 - 25} = \sqrt{144} = 12$.`),
        q(r`Khoảng cách từ $A(1; 2)$ đến $B(4; 6)$ bằng bao nhiêu?`, 5, r`Ngang $3$, dọc $4$: $\sqrt{9 + 16} = 5$.`),
        q(r`Cột cao $2\text{ m}$ có bóng dài $3\text{ m}$. Cây có bóng dài $12\text{ m}$ cao bao nhiêu mét?`, 8, r`Bóng gấp $4$ lần nên cây cao gấp $4$ lần.`),
        q(r`Tam giác có ba cạnh $4, 5, 7$ đồng dạng với tam giác có cạnh lớn nhất $21$. Cạnh nhỏ nhất của tam giác kia bằng bao nhiêu?`, 12, r`Tỉ số $21 : 7 = 3$, $4 \cdot 3 = 12$.`),
      ], { kind: 'tri', base: '4', height: '3', hyp: '5' }],
      ['Sin, cos, tan trong tam giác vuông', r`Đứng ở góc $\alpha$ mà nhìn: cạnh **đối** ở phía trước mặt, cạnh **kề** ở sát bên, cạnh **huyền** là cạnh dài nhất.
Mọi tam giác vuông có cùng góc $\alpha$ đều đồng dạng, nên các tỉ số không đổi. Đặt tên cho chúng: $\sin\alpha$, $\cos\alpha$, $\tan\alpha$.
Vài giá trị cần nhớ: $\sin 30^\circ = \dfrac{1}{2}$, $\cos 60^\circ = \dfrac{1}{2}$, $\tan 45^\circ = 1$, $\sin 60^\circ = \dfrac{\sqrt{3}}{2}$, $\sin 45^\circ = \dfrac{\sqrt{2}}{2}$.
Dùng: biết góc và một cạnh thì tìm được cạnh khác.`, r`Dốc nghiêng $30^\circ$, dài $40\text{ m}$. Đỉnh dốc cao bao nhiêu?`, [r`Dốc là cạnh huyền $40$, độ cao là cạnh đối của góc $30^\circ$.`, r`$\sin 30^\circ = \dfrac{h}{40}$.`, r`$h = 40 \cdot \dfrac{1}{2} = 20\text{ m}$.`], [
        q(r`Tam giác vuông có cạnh đối góc $\alpha$ là $3$, cạnh huyền $5$. Tính $\sin\alpha$.`, '3/5', r`Sin là đối chia huyền: $\dfrac{3}{5}$.`),
        q(r`Tam giác vuông có hai cạnh góc vuông $5$ và $12$. Góc $\alpha$ đối diện cạnh $5$. Tính $\cos\alpha$.`, '12/13', r`Cạnh huyền $\sqrt{25 + 144} = 13$. Cạnh đối là $5$ nên cạnh kề là $12$. Cos là kề chia huyền: $\dfrac{12}{13}$.`),
        q(r`Tam giác vuông có cạnh huyền $18$ và một góc $30^\circ$. Cạnh đối góc đó bằng bao nhiêu?`, 9, r`$18 \cdot \dfrac{1}{2} = 9$.`),
        q(r`Đứng cách tháp $25\text{ m}$, nhìn đỉnh tháp dưới góc $45^\circ$. Tháp cao hơn mắt bao nhiêu mét?`, 25, r`$\tan 45^\circ = 1$ nên cao bằng khoảng cách.`),
        q(r`$\tan\alpha = \dfrac{3}{4}$, cạnh kề bằng $8$. Cạnh đối bằng bao nhiêu?`, 6, r`$8 \cdot \dfrac{3}{4} = 6$.`),
      ]],
    ],
    review: [
      q(r`Hình chữ nhật có một cạnh $9$, đường chéo $15$. Diện tích bằng bao nhiêu?`, 108, r`Cạnh kia $12$, $9 \cdot 12 = 108$.`),
      q(r`Tam giác cân có cạnh bên $10$, đáy $12$. Diện tích bằng bao nhiêu?`, 48, r`Chiều cao $\sqrt{100 - 36} = 8$, $\dfrac{12 \cdot 8}{2} = 48$.`),
      q(r`Hình vuông có diện tích $49$. Chu vi bằng bao nhiêu?`, 28, r`Cạnh là $\sqrt{49} = 7$. Chu vi $4 \cdot 7 = 28$.`),
      q(r`Phóng to một bức ảnh lên $3$ lần mỗi chiều. Diện tích gấp bao nhiêu lần?`, 9, r`Dài gấp $3$ và rộng cũng gấp $3$, nên diện tích gấp $3 \cdot 3 = 9$ lần.`),
      q(r`Bể hình hộp đáy $2\text{ m} \times 1{,}5\text{ m}$, nước cao $0{,}4\text{ m}$. Có bao nhiêu lít nước?`, 1200, r`$2 \cdot 1{,}5 \cdot 0{,}4 = 1{,}2\text{ m}^3 = 1200$ lít.`),
      q(r`Tam giác vuông có $\sin\alpha = 0{,}8$ và cạnh huyền $20$. Cạnh **kề** góc $\alpha$ bằng bao nhiêu?`, 12, r`Đối $16$, kề $\sqrt{400 - 256} = 12$.`),
    ],
  },
  3: {
    summary: 'Đọc bảng, biểu đồ, tính trung bình và đọc mô tả thí nghiệm. Đây là gốc của cả phần Khoa học.',
    remember: [r`Đọc theo thứ tự: tên, đơn vị, vạch chia, rồi mới tới số.`, r`Trung bình = tổng chia số lượng. Muốn có tổng thì nhân ngược lại.`, r`"Trên một đơn vị" thì chia: g trên $\text{cm}^3$ là số gam chia số $\text{cm}^3$.`, r`Trong thí nghiệm: cái gì **mình đổi**, cái gì **đo được**, cái gì **giữ nguyên**.`],
    steps: [
      ['Đọc biểu đồ cột', r`Trước khi trả lời, chỉ tay vào ba chỗ: trục đứng là gì, đơn vị gì; mỗi vạch cách nhau bao nhiêu; trục ngang là gì.
Trong biểu đồ dưới, mỗi vạch là $10$ quyển, nên cột nằm giữa $40$ và $50$ là $45$.
"Nhiều hơn bao nhiêu **quyển**" thì trừ. "Gấp mấy **lần**" thì chia. "Nhiều hơn bao nhiêu **phần trăm**" thì lấy hiệu chia cho số đem ra so.`, r`Theo biểu đồ, thứ Năm nhiều hơn thứ Tư bao nhiêu phần trăm?`, [r`Thứ Năm $50$, thứ Tư $20$. Hiệu $30$.`, r`So với thứ Tư nên chia cho $20$: $\dfrac{30}{20} = 1{,}5$.`, r`Nhiều hơn $150\%$.`], [
        q(r`Thứ Sáu cho mượn bao nhiêu quyển sách?`, 55, r`Cột nằm giữa $50$ và $60$.`, { figure: COT }),
        q(r`Cả tuần cho mượn bao nhiêu quyển?`, 200, r`$30 + 45 + 20 + 50 + 55 = 200$.`, { figure: COT }),
        q(r`Ngày nhiều nhất hơn ngày ít nhất bao nhiêu quyển?`, 35, r`Nhiều nhất là thứ Sáu ($55$), ít nhất là thứ Tư ($20$). Hiệu $55 - 20 = 35$.`, { figure: COT }),
        q(r`Từ thứ Hai sang thứ Ba tăng bao nhiêu phần trăm?`, 50, r`$\dfrac{45 - 30}{30} = 50\%$.`, { figure: COT }),
        q(r`Thứ Tư chiếm bao nhiêu phần trăm số sách cả tuần?`, 10, r`$\dfrac{20}{200} = 10\%$.`, { figure: COT }),
      ], COT],
      ['Đọc đồ thị đường', r`Đồ thị đường cho thấy sự thay đổi theo thời gian. Muốn biết giá trị tại một lúc: từ trục ngang đi thẳng lên chạm đường, rồi sang ngang.
Đường **đi xuống** là giảm. **Dốc** là đổi nhanh, **thoải** là đổi chậm.
Tốc độ thay đổi trung bình: hiệu hai giá trị chia cho khoảng thời gian.`, r`Trong $10$ phút đầu, nước nguội trung bình bao nhiêu độ mỗi phút?`, [r`Từ $90$ xuống $70$: giảm $20$ độ.`, r`$20 : 10 = 2$ độ mỗi phút.`], [
        q(r`Sau $30$ phút nước bao nhiêu độ?`, 46, r`Đọc tại $30$ phút: hơi dưới nửa giữa $40$ và $60$, theo số liệu là $46$.`, { figure: NUOC, tol: 2, hint: r`Mỗi vạch đứng là $20$ độ. Ước lượng trong khoảng $2$ độ là được.` }),
        q(r`Mất bao nhiêu phút để nước nguội còn $40$ độ?`, 40, r`Từ $40$ độ dóng ngang gặp đường, dóng xuống được $40$ phút.`, { figure: NUOC }),
        c(r`Khoảng nào nước nguội **nhanh nhất**?`, ['0 đến 10 phút', '20 đến 30 phút', '30 đến 40 phút', '50 đến 60 phút'], 0, r`Đoạn đầu dốc nhất: $10$ phút giảm $20$ độ. Các đoạn sau giảm ít hơn hẳn.`, { figure: NUOC }),
        c(r`Sau $2$ giờ nữa, nhiệt độ có khả năng nhất là`, ['Gần 0 độ', 'Gần bằng nhiệt độ phòng, khoảng 30 độ', 'Tăng trở lại 90 độ', 'Dưới 0 độ'], 1, r`Đường thoải dần quanh hơn $30$ độ: nước nguội đến nhiệt độ phòng rồi dừng.`, { figure: NUOC }),
        q(r`Xe đi được $20\text{ km}$ lúc $8$ giờ và $95\text{ km}$ lúc $9$ giờ $30$. Tốc độ trung bình trong khoảng đó là bao nhiêu km/h?`, 50, r`$75\text{ km}$ trong $1{,}5$ giờ: $50$.`),
      ], NUOC],
      ['Trung bình và "trên một đơn vị"', r`Trung bình là chia đều: gom tất cả lại rồi chia cho số lượng. $4, 7, 10$ có tổng $21$, chia $3$ được $7$.
Biết trung bình thì suy ra tổng: $5$ bài trung bình $8$ điểm thì tổng $40$ điểm. Hầu hết bài khó về trung bình đều giải bằng **tổng**.
"g/cm³", "km/h", "đồng/kg" đều là phép chia. Khối lượng riêng $= \dfrac{\text{khối lượng}}{\text{thể tích}}$.`, r`$4$ bài đầu trung bình $6{,}5$. Bài thứ năm được $9$. Trung bình cả năm bài?`, [r`Tổng bốn bài: $4 \cdot 6{,}5 = 26$.`, r`Tổng năm bài: $26 + 9 = 35$.`, r`$35 : 5 = 7$.`], [
        q(r`Tính trung bình của $12, 15, 9, 20$.`, 14, r`Tổng $12 + 15 + 9 + 20 = 56$, chia $4$ số được $14$.`),
        q(r`$6$ người nặng trung bình $55\text{ kg}$. Tổng cân nặng là bao nhiêu kg?`, 330, r`Tổng bằng trung bình nhân số người: $6 \cdot 55 = 330$.`),
        q(r`Khối lượng riêng của mật ong là bao nhiêu $\text{g/cm}^3$?`, '1,4', r`Khối lượng chia thể tích: $280 : 200 = 1{,}4$.`, { table: BANG }),
        c(r`Chất lỏng nào nổi trên tất cả chất còn lại (nhẹ nhất với cùng thể tích)?`, ['Nước', 'Dầu ăn', 'Mật ong', 'Cồn'], 3, r`Khối lượng riêng: nước $1$; dầu $0{,}9$; mật ong $1{,}4$; cồn $0{,}8$.`, { table: BANG }),
        q(r`$500\text{ cm}^3$ dầu ăn nặng bao nhiêu gam?`, 450, r`$0{,}9 \cdot 500 = 450$.`, { table: BANG }),
      ]],
      ['Đọc mô tả thí nghiệm', r`Mọi thí nghiệm đều có ba loại thứ: cái **mình chủ động đổi**, cái **đo được**, và những cái **giữ nguyên** để so cho công bằng.
"Trồng ba chậu đậu giống nhau, tưới $50$, $100$, $150\text{ mL}$ mỗi ngày, sau hai tuần đo chiều cao." Đổi: lượng nước. Đo: chiều cao. Giữ nguyên: giống đậu, đất, ánh sáng, chậu.
Đọc xong một thí nghiệm, tự nói ba thứ đó rồi mới xem câu hỏi.`, r`Hoà cùng một lượng đường vào nước $20$, $40$, $60$ độ rồi bấm giờ đến khi tan hết. Nêu ba thứ.`, [r`Đổi: nhiệt độ nước.`, r`Đo: thời gian tan.`, r`Giữ nguyên: lượng đường, loại đường, lượng nước, cách khuấy.`], [
        c(r`Thả bóng từ các độ cao khác nhau rồi đo độ nảy. Thứ được **đo** là`, ['Độ cao thả', 'Độ nảy', 'Loại bóng', 'Loại sàn'], 1, r`Độ cao thả là thứ mình đổi, loại bóng và loại sàn phải giữ nguyên.`),
        c(r`So hai loại phân bón trên hai luống cây. Thứ nào **không** cần giữ nguyên?`, ['Loại cây', 'Lượng nước tưới', 'Loại phân bón', 'Ánh sáng'], 2, r`Loại phân bón là thứ cần thử nên phải khác nhau.`),
        c(r`Bạn đo thời gian rơi $5$ lần rồi lấy trung bình để`, ['Kết quả lớn hơn', 'Giảm ảnh hưởng của sai lệch từng lần bấm giờ', 'Vật rơi chậm lại', 'Đổi được đơn vị'], 1, r`Lần bấm sớm, lần bấm muộn bù cho nhau.`),
        c(r`Pin A để ở phòng nóng, pin B để ở phòng lạnh, pin A hết nhanh hơn. Kết luận nào đúng?`, ['Pin A kém hơn pin B', 'Pin B kém hơn pin A', 'Chưa biết do loại pin hay do nhiệt độ', 'Nhiệt độ không ảnh hưởng'], 2, r`Hai thứ cùng khác nhau nên không biết thứ nào gây ra kết quả.`),
        q(r`Tưới $50, 100, 150\text{ mL}$ thì cây cao $12, 20, 28\text{ cm}$. Cứ thêm $50\text{ mL}$ thì cao thêm bao nhiêu xentimét?`, 8, r`$20 - 12 = 8$, $28 - 20 = 8$: tăng đều.`),
      ]],
    ],
    review: [
      q(r`Bốn số có trung bình $10$. Ba số là $7, 9, 14$. Số còn lại bằng bao nhiêu?`, 10, r`Tổng $40$, trừ $30$ còn $10$.`),
      q(r`Theo biểu đồ, trung bình mỗi ngày cho mượn bao nhiêu quyển?`, 40, r`Tổng cả tuần $200$ quyển, chia cho $5$ ngày được $40$.`, { figure: COT }),
      q(r`Vật nặng $540\text{ g}$, thể tích $200\text{ cm}^3$. Khối lượng riêng bao nhiêu $\text{g/cm}^3$?`, '2,7', r`$540 : 200 = 2{,}7$. Đây là nhôm.`),
      q(r`Từ phút $10$ đến phút $30$, nước nguội trung bình bao nhiêu độ mỗi phút? ($70$ độ xuống $46$ độ.)`, '1,2', r`Giảm $70 - 46 = 24$ độ trong $20$ phút: $24 : 20 = 1{,}2$.`),
      q(r`Lớp A $20$ em trung bình $7$ điểm, lớp B $30$ em trung bình $8$ điểm. Trung bình chung là bao nhiêu?`, '7,6', r`$\dfrac{140 + 240}{50} = 7{,}6$.`, { trap: r`$7{,}5$ chỉ đúng khi hai lớp bằng số em.` }),
      c(r`Bạn muốn biết nước nóng có làm muối tan nhanh hơn không. Cách nào đúng?`, ['Nước nóng với muối hạt to, nước lạnh với muối hạt nhỏ', 'Cùng lượng nước, cùng loại và lượng muối, chỉ khác nhiệt độ', 'Chỉ thử với nước nóng', 'Nước nóng thì khuấy, nước lạnh thì không'], 1, r`Chỉ đổi đúng thứ cần thử.`),
    ],
  },
};

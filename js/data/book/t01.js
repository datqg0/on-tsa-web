// Giáo trình T01: Đại số & Số học
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf } = forModule('t01');

export default {
  1: {
    theory: [
      ['Tỉ số so sánh hai lượng bằng phép chia', r`Nói "tỉ số nam và nữ là $3 : 5$" nghĩa là cứ $3$ nam thì có $5$ nữ. Ta chưa biết có bao nhiêu người, chỉ biết tổng chia thành $3 + 5 = 8$ phần bằng nhau. Vì thế gặp tỉ số, việc đầu tiên là **đếm số phần**, rồi tìm một phần ứng với bao nhiêu.
Ví dụ lớp $40$ em: một phần là $40 : 8 = 5$ em, nên có $15$ nam và $25$ nữ.`],
      ['Phần trăm luôn cần một gốc', r`$20\%$ tự nó không có nghĩa. Phải hỏi: $20\%$ **của cái gì**? Tăng $a\%$ là nhân với $1 + \frac{a}{100}$, giảm $a\%$ là nhân với $1 - \frac{a}{100}$.
Nhiều lần tăng giảm liên tiếp thì **nhân** các hệ số, vì mỗi lần gốc đã đổi. Tăng $10\%$ rồi tăng $10\%$ nữa là $1{,}1 \cdot 1{,}1 = 1{,}21$, tức tăng $21\%$ chứ không phải $20\%$.
Muốn quay về giá cũ sau khi giảm $20\%$, phải nhân với $\frac{1}{0{,}8} = 1{,}25$, tức tăng $25\%$.`],
      ['Tỉ lệ bản đồ: dài nhân k, diện tích nhân k bình phương', r`Bản đồ $1 : k$ nghĩa là $1\text{ cm}$ trên giấy ứng với $k\text{ cm}$ ngoài đời. Một ô vuông cạnh $1\text{ cm}$ trên giấy là ô vuông cạnh $k\text{ cm}$ ngoài đời, diện tích $k \cdot k = k^2\text{ cm}^2$. Vì vậy diện tích phải nhân với $k^2$.
An toàn nhất: đổi từng cạnh ra mét trước, rồi mới nhân hai cạnh.`],
      ['Vì sao tốc độ trung bình không phải trung bình cộng', r`Đi $s$ km với tốc độ $v_1$ mất $\frac{s}{v_1}$ giờ, đi $s$ km với $v_2$ mất $\frac{s}{v_2}$ giờ. Tổng đường $2s$, nên
$$v_{tb} = \frac{2s}{\frac{s}{v_1} + \frac{s}{v_2}} = \frac{2v_1v_2}{v_1 + v_2}.$$
Quãng đường $s$ tự biến mất, nên đề không cần cho. Công thức này **chỉ đúng khi hai chặng dài bằng nhau**. Nếu hai chặng đi trong thời gian bằng nhau thì trung bình cộng lại đúng.`],
      ['Bài làm chung: đổi sang "mỗi giờ được mấy phần"', r`Một người làm xong việc trong $6$ giờ thì mỗi giờ làm $\frac{1}{6}$ việc. Hai người cùng làm thì cộng hai phân số. Thời gian xong là nghịch đảo của tổng.
Không bao giờ cộng hay lấy trung bình trực tiếp số giờ.`],
    ],
    types: [
      ['Chia theo tỉ số', 'Đếm tổng số phần, tính một phần, rồi nhân lên. Nếu đề cho hiệu hai phần thì chia cho hiệu số phần.', r`Ba lớp góp sách theo tỉ số $4 : 5 : 6$. Lớp góp nhiều nhất hơn lớp góp ít nhất $24$ quyển. Cả ba lớp góp bao nhiêu quyển?`, [r`Lớp nhiều nhất hơn lớp ít nhất $6 - 4 = 2$ phần, ứng với $24$ quyển.`, r`Một phần là $24 : 2 = 12$ quyển.`, r`Tổng số phần: $4 + 5 + 6 = 15$. Cả ba lớp góp $15 \cdot 12 = 180$ quyển.`]],
      ['Tốc độ trung bình nhiều chặng', 'Lập bảng ba cột: quãng đường, tốc độ, thời gian. Cộng cột đường và cột giờ, rồi chia.', r`Một xe đi $60\text{ km}$ đầu với tốc độ $40\text{ km/h}$, rồi đi tiếp $1$ giờ với tốc độ $60\text{ km/h}$. Tính tốc độ trung bình cả chuyến.`, [r`Chặng một: $60\text{ km}$, mất $60 : 40 = 1{,}5$ giờ.`, r`Chặng hai: $1$ giờ, đi được $60\text{ km}$.`, r`Tổng $120\text{ km}$ trong $2{,}5$ giờ: $v = 120 : 2{,}5 = 48\text{ km/h}$.`]],
      ['Làm chung, chảy chung', 'Gọi cả công việc là 1. Viết năng suất mỗi giờ của từng người, vòi xả mang dấu trừ.', r`Hai người cùng làm thì xong việc trong $4$ giờ. Nếu làm một mình, người thứ nhất cần $6$ giờ. Người thứ hai làm một mình cần bao lâu?`, [r`Mỗi giờ hai người làm $\frac{1}{4}$ việc, riêng người thứ nhất làm $\frac{1}{6}$ việc.`, r`Người thứ hai mỗi giờ làm $\frac{1}{4} - \frac{1}{6} = \frac{1}{12}$ việc.`, r`Vậy cần $12$ giờ.`]],
    ],
    ex: [
      nu(1, r`Tỉ số tuổi mẹ và tuổi con là $7 : 2$. Mẹ hơn con $25$ tuổi. Con bao nhiêu tuổi?`, 10, '10', r`Hiệu số phần: $7 - 2 = 5$ phần ứng với $25$ tuổi, một phần là $5$ tuổi. Con $2 \cdot 5 = 10$ tuổi. Thử lại: mẹ $35$ tuổi, hơn con $25$.`, { hint: r`$25$ tuổi ứng với mấy phần?` }),
      mc(1, r`Một cửa hàng tăng giá $25\%$ rồi giảm $20\%$ so với giá mới. So với giá ban đầu, giá cuối`, ['Tăng 5%', 'Không đổi', 'Giảm 5%', 'Tăng 10%'], 1, r`$1{,}25 \cdot 0{,}8 = 1$. Giá trở về đúng như cũ.`, { trap: r`$25\% - 20\% = 5\%$ là cộng trừ hai phần trăm khác gốc.` }),
      nu(1, r`Trên bản đồ tỉ lệ $1 : 50\,000$, hai trường cách nhau $6\text{ cm}$. Khoảng cách thật là bao nhiêu kilômét?`, 3, '3', r`$6 \cdot 50\,000 = 300\,000\text{ cm} = 3000\text{ m} = 3\text{ km}$.`),
      nu(2, r`Vòi thứ nhất chảy đầy bể trong $3$ giờ, vòi thứ hai trong $6$ giờ. Mở vòi thứ nhất trước $1$ giờ rồi mở thêm vòi thứ hai. Hỏi từ lúc mở vòi thứ hai, sau bao nhiêu **phút** thì bể đầy?`, 80, '80', r`Sau $1$ giờ, bể có $\frac{1}{3}$, còn thiếu $\frac{2}{3}$.
Hai vòi cùng chảy, mỗi giờ được $\frac{1}{3} + \frac{1}{6} = \frac{1}{2}$ bể.
Cần thêm $\frac{2}{3} : \frac{1}{2} = \frac{4}{3}$ giờ $= 80$ phút.`, { hint: r`Tính phần bể còn trống khi vòi hai bắt đầu chảy.` }),
      nu(2, r`Một mảnh đất trên bản đồ tỉ lệ $1 : 2000$ có diện tích $15\text{ cm}^2$. Diện tích thật là bao nhiêu $\text{m}^2$?`, 6000, '6000', r`$1\text{ cm}$ trên giấy là $2000\text{ cm} = 20\text{ m}$, nên $1\text{ cm}^2$ trên giấy là $20 \cdot 20 = 400\text{ m}^2$. Diện tích thật: $15 \cdot 400 = 6000\text{ m}^2$.`, { trap: r`$15 \cdot 2000 = 30\,000\text{ cm}^2 = 3\text{ m}^2$: chỉ nhân một lần $k$.` }),
      mc(2, r`Nước biển chứa $5\%$ muối. Phải đổ thêm bao nhiêu kilôgam nước ngọt vào $40\text{ kg}$ nước biển để được nước chứa $2\%$ muối?`, ['40', '50', '60', '100'], 2, r`Lượng muối không đổi: $40 \cdot 5\% = 2\text{ kg}$. Khi muối chiếm $2\%$ thì tổng khối lượng là $2 : 0{,}02 = 100\text{ kg}$. Đổ thêm $100 - 40 = 60\text{ kg}$.`, { hint: r`Đại lượng nào không thay đổi khi đổ thêm nước?`, trap: r`Trả lời $100$: đó là tổng khối lượng, không phải phần thêm.` }),
      nu(3, r`Một người đi từ A đến B gồm đoạn lên dốc rồi đoạn xuống dốc. Lên dốc đi $30\text{ km/h}$, xuống dốc đi $60\text{ km/h}$. Lúc đi mất $2$ giờ, lúc về mất $2{,}5$ giờ. Quãng đường AB dài bao nhiêu kilômét?`, 90, '90', r`Gọi đoạn lên dốc lúc đi là $x$, xuống dốc là $y$ (km). Lúc về hai đoạn đổi vai trò.
Đi: $\frac{x}{30} + \frac{y}{60} = 2$. Về: $\frac{y}{30} + \frac{x}{60} = 2{,}5$.
Cộng hai vế: $(x + y)\left(\frac{1}{30} + \frac{1}{60}\right) = 4{,}5 \Rightarrow (x + y) \cdot \frac{1}{20} = 4{,}5$.
$x + y = 90\text{ km}$.`, { hint: r`Cộng hai phương trình lại, chưa cần tìm riêng từng đoạn.` }),
      tf(3, r`Giá xăng tăng $25\%$. Một gia đình xét các cách xử lý sau.`, [[r`Muốn tiền xăng không đổi thì phải giảm lượng dùng $25\%$.`, false], [r`Muốn tiền xăng không đổi thì phải giảm lượng dùng $20\%$.`, true], [r`Nếu lượng dùng giảm $10\%$ thì tiền xăng tăng $12{,}5\%$.`, true]], r`Tiền $=$ giá $\times$ lượng. Giá nhân $1{,}25$ thì lượng phải nhân $\frac{1}{1{,}25} = 0{,}8$, tức giảm $20\%$. Ý a sai, ý b đúng.
c) $1{,}25 \cdot 0{,}9 = 1{,}125$, tiền tăng $12{,}5\%$. Đúng.`),
    ],
  },
  2: {
    theory: [
      ['Bất phương trình bậc nhất: chỉ một quy tắc phải nhớ', r`Chuyển vế đổi dấu, chia hai vế cho cùng một số. Khi nhân hoặc chia cho **số âm** thì bất đẳng thức đổi chiều. Lý do: $2 < 5$ nhưng $-2 > -5$, vì lấy đối xứng qua $0$ làm thứ tự đảo lại.`],
      ['Dấu của tam thức bậc hai', r`Xét $f(x) = ax^2 + bx + c$ có hai nghiệm $x_1 < x_2$. Viết $f(x) = a(x - x_1)(x - x_2)$.
- Khi $x$ ở **giữa** hai nghiệm, một thừa số dương, một thừa số âm nên tích $(x - x_1)(x - x_2)$ âm: $f$ trái dấu với $a$.
- Khi $x$ ở **ngoài**, hai thừa số cùng dấu: $f$ cùng dấu với $a$.
Câu nhớ "trong trái, ngoài cùng" chính là lập luận này.`, { kind: 'curve', x: [-1.6, 5.4], y: [-5, 5], poly: [1, -4, 0], points: [{ x: 0, y: 0, drop: false }, { x: 4, y: 0 }], label: 'Parabol âm giữa hai nghiệm 0 và 4' }],
      ['Khi tam thức không đổi dấu', r`Nếu $\Delta < 0$, parabol không chạm trục hoành nên $f$ luôn cùng dấu với $a$. Từ đó có điều kiện hay gặp:
$$f(x) \ge 0 \text{ với mọi } x \Leftrightarrow a > 0 \text{ và } \Delta \le 0.$$
Dấu bằng trong $\Delta \le 0$ được giữ vì $f(x) \ge 0$ cho phép chạm trục hoành. Nếu đề đòi $f(x) > 0$ thì phải là $\Delta < 0$.`],
      ['Đếm số nguyên trong một khoảng', r`Từ $a$ đến $b$ kể cả hai đầu ($a, b$ nguyên) có $b - a + 1$ số nguyên. Bỏ một đầu thì trừ $1$, bỏ cả hai đầu còn $b - a - 1$.
Nếu đầu mút không nguyên, hãy tìm số nguyên nhỏ nhất và lớn nhất nằm trong khoảng rồi áp dụng công thức trên.`],
      ['Lập phương trình từ lời văn', r`Bốn bước: chọn ẩn và ghi đơn vị; biểu diễn các đại lượng khác theo ẩn; tìm câu trong đề nói hai thứ **bằng nhau** hoặc hơn kém; giải rồi kiểm tra với điều kiện thực tế (số người phải nguyên dương, thời gian không âm).`],
    ],
    types: [
      ['Đếm nghiệm nguyên của bất phương trình', 'Tìm nghiệm của tam thức, xác định lấy trong hay ngoài, rồi đếm.', r`Bất phương trình $x^2 - 3x - 10 < 0$ có bao nhiêu nghiệm nguyên?`, [r`$x^2 - 3x - 10 = (x + 2)(x - 5)$, hai nghiệm $-2$ và $5$.`, r`Hệ số $a = 1 > 0$, cần giá trị âm nên lấy khoảng giữa: $-2 < x < 5$.`, r`Dấu $<$ nên bỏ hai đầu. Số nguyên từ $-1$ đến $4$: $4 - (-1) + 1 = 6$ số.`]],
      ['Tìm m để tam thức luôn dương', 'Kiểm tra hệ số a trước, nếu a chứa m thì xét riêng trường hợp a bằng 0.', r`Tìm $m$ để $x^2 - 2mx + m + 6 > 0$ với mọi $x$.`, [r`$a = 1 > 0$ nên chỉ cần $\Delta' < 0$.`, r`$\Delta' = m^2 - m - 6 = (m + 2)(m - 3)$.`, r`$\Delta' < 0$ khi $m$ nằm giữa hai nghiệm: $-2 < m < 3$.`]],
      ['Bài toán có lời văn', 'Đặt ẩn cho đại lượng đề hỏi, hoặc đại lượng nhỏ nhất.', r`Một rạp bán $200$ vé gồm vé $50$ nghìn và vé $80$ nghìn, thu $11{,}8$ triệu đồng. Có bao nhiêu vé loại $80$ nghìn?`, [r`Gọi số vé $80$ nghìn là $x$, số vé $50$ nghìn là $200 - x$.`, r`Tiền thu (nghìn đồng): $80x + 50(200 - x) = 11\,800$.`, r`$30x = 1800 \Rightarrow x = 60$. Thử lại: $60 \cdot 80 + 140 \cdot 50 = 4800 + 7000 = 11\,800$.`]],
    ],
    ex: [
      nu(1, r`Bất phương trình $x^2 - 9x + 14 \le 0$ có bao nhiêu nghiệm nguyên?`, 6, '6', r`$(x - 2)(x - 7) \le 0 \Leftrightarrow 2 \le x \le 7$. Có $7 - 2 + 1 = 6$ số.`),
      nu(1, r`Tìm số nguyên $x$ lớn nhất thoả mãn $7 - 3x > -8$.`, 4, '4', r`$-3x > -15 \Leftrightarrow x < 5$ (chia cho $-3$ nên đổi chiều). Số nguyên lớn nhất là $4$.`, { trap: r`Trả lời $5$: dấu $>$ không cho phép bằng.` }),
      mc(1, r`Tập nghiệm của bất phương trình $-x^2 + 6x - 5 \ge 0$ là`, [r`$[1; 5]$`, r`$(-\infty; 1] \cup [5; +\infty)$`, r`$(1; 5)$`, r`$[-5; -1]$`], 0, r`Tam thức có nghiệm $1$ và $5$, hệ số $a = -1 < 0$. Trong khoảng hai nghiệm nó trái dấu với $a$, tức là dương. Lấy cả hai đầu: $[1; 5]$.`, { hint: r`Nhân hai vế với $-1$ cho dễ, nhớ đổi chiều.` }),
      nu(2, r`Có bao nhiêu số nguyên $m$ để $x^2 + 2mx + 9 \ge 0$ với mọi $x$?`, 7, '7', r`Cần $\Delta' = m^2 - 9 \le 0 \Leftrightarrow -3 \le m \le 3$, có $7$ số nguyên.`, { trap: r`Bỏ mất $m = \pm 3$ sẽ ra $5$. Khi $m = 3$, biểu thức là $(x + 3)^2 \ge 0$, vẫn đúng.` }),
      nu(2, r`Một đội xe dự định chở $120$ tấn hàng. Khi đi có $2$ xe bị hỏng nên mỗi xe còn lại phải chở thêm $5$ tấn. Lúc đầu đội có bao nhiêu xe?`, 8, '8', r`Gọi số xe lúc đầu là $x$ ($x > 2$). $\frac{120}{x - 2} - \frac{120}{x} = 5$.
Quy đồng: $240 = 5x(x - 2) \Leftrightarrow x^2 - 2x - 48 = 0 \Leftrightarrow x = 8$ hoặc $x = -6$ (loại).
Thử lại: $120 : 8 = 15$, $120 : 6 = 20$, hơn $5$ tấn.`, { hint: r`Viết số tấn mỗi xe chở trước và sau, rồi lấy hiệu.` }),
      nu(2, r`Bất phương trình $\dfrac{x + 3}{x - 4} \le 0$ có bao nhiêu nghiệm nguyên?`, 7, '7', r`Thương $\le 0$ khi tử và mẫu trái dấu hoặc tử bằng $0$: $-3 \le x < 4$. Số nguyên từ $-3$ đến $3$: $7$ số.`, { trap: r`Lấy cả $x = 4$ sẽ ra $8$, nhưng mẫu không được bằng $0$.` }),
      mc(3, r`Tìm tất cả $m$ để bất phương trình $mx^2 - 4x + m \ge 0$ đúng với mọi $x \in \mathbb{R}$.`, [r`$m \ge 2$`, r`$m \le -2$ hoặc $m \ge 2$`, r`$-2 \le m \le 2$`, r`$m > 0$`], 0, r`Nếu $m = 0$: $-4x \ge 0$ không đúng với mọi $x$, loại.
Nếu $m \ne 0$: cần $m > 0$ và $\Delta' = 4 - m^2 \le 0 \Leftrightarrow m \le -2$ hoặc $m \ge 2$. Kết hợp $m > 0$: $m \ge 2$.`, { trap: r`Chỉ xét $\Delta'$ mà quên điều kiện $a > 0$ sẽ nhận nhầm $m \le -2$.` }),
      nu(3, r`Một khách sạn có $50$ phòng. Giá $400$ nghìn đồng một đêm thì kín phòng. Cứ tăng giá $20$ nghìn đồng thì có thêm $1$ phòng trống. Doanh thu một đêm lớn nhất là bao nhiêu **triệu đồng**?`, 24.5, '24,5', r`Gọi $x$ là số lần tăng $20$ nghìn. Doanh thu (nghìn đồng): $(400 + 20x)(50 - x) = -20x^2 + 600x + 20\,000$.
Lớn nhất tại $x = \frac{600}{40} = 15$: giá $700$ nghìn, $35$ phòng, doanh thu $24\,500$ nghìn $= 24{,}5$ triệu đồng.`, { hint: r`Đỉnh parabol tại $x = -\frac{b}{2a}$.` }),
    ],
  },
  3: {
    theory: [
      ['Chia có dư và cách viết đồng dư', r`Chia $a$ cho $m$ được thương $q$ và dư $r$: $a = mq + r$ với $0 \le r < m$. Hai số có cùng số dư khi chia cho $m$ được viết là $a \equiv b \pmod m$. Nói cách khác, $a - b$ chia hết cho $m$.
Ví dụ $17 \equiv 5 \pmod 6$ vì cả hai cùng dư $5$. Cũng có $5 \equiv -1 \pmod 6$. Dùng số âm nhỏ thường giúp tính nhanh.`],
      ['Vì sao được thay một số bằng số dư của nó', r`Giả sử $a = mk + r$ và $b = ml + s$. Nhân ra: $ab = m(\dots) + rs$. Phần đầu chia hết cho $m$ nên $ab$ và $rs$ có cùng số dư. Vì vậy khi chỉ cần số dư của tích hay tổng, cứ thay mỗi số bằng số dư của nó ngay từ đầu, không cần tính số to.
Ví dụ số dư của $2027 \cdot 1996$ khi chia cho $5$ là số dư của $2 \cdot 1 = 2$.`],
      ['Lũy thừa thì tuần hoàn', r`Dãy số dư của $a, a^2, a^3, \dots$ chỉ nhận hữu hạn giá trị nên phải lặp lại. Để tìm số dư của $a^n$: viết các số dư đến khi gặp $1$, đếm chu kì $T$, rồi lấy $n$ chia $T$.
Hai mẹo: nếu gặp $-1$ sau $k$ bước thì chu kì là $2k$. Nếu $p$ nguyên tố và $a$ không chia hết cho $p$ thì $a^{p-1} \equiv 1 \pmod p$ (định lý Fermat nhỏ), nên chu kì là ước của $p - 1$.`],
      ['Dấu hiệu chia hết từ đâu ra', r`Vì $10 \equiv 1 \pmod 9$ nên $10^k \equiv 1$, và số $\overline{abc} = 100a + 10b + c \equiv a + b + c \pmod 9$. Đó là lý do cộng chữ số để xét chia hết cho $3$ và $9$.
Vì $10 \equiv -1 \pmod{11}$ nên với $11$ phải cộng trừ xen kẽ: $\overline{abc} \equiv a - b + c$.
Chia hết cho $4$ chỉ cần xét hai chữ số cuối, cho $8$ xét ba chữ số cuối, vì $100$ chia hết cho $4$ và $1000$ chia hết cho $8$.`],
      ['Chia hết cho tích', r`Muốn chứng minh chia hết cho $6$, xét riêng $2$ và $3$ là đủ vì hai số này nguyên tố cùng nhau. Nhưng chia hết cho $4$ và $6$ **không** suy ra chia hết cho $24$ (thử $12$), chỉ suy ra chia hết cho $\operatorname{BCNN}(4, 6) = 12$.`],
    ],
    types: [
      ['Số dư của lũy thừa lớn', 'Thu gọn cơ số, tìm chu kì, chia số mũ cho chu kì.', r`Tìm số dư khi chia $2027^{100}$ cho $7$.`, [r`$2027 = 7 \cdot 289 + 4$ nên $2027 \equiv 4 \pmod 7$. Cần số dư của $4^{100}$.`, r`$4^1 \equiv 4$, $4^2 = 16 \equiv 2$, $4^3 \equiv 8 \equiv 1$. Chu kì là $3$.`, r`$100 = 3 \cdot 33 + 1$ nên $4^{100} \equiv 4^1 = 4$. Số dư là $4$.`]],
      ['Tìm chữ số thoả mãn điều kiện chia hết', 'Xử lí điều kiện về chữ số cuối trước, tổng chữ số sau.', r`Tìm các chữ số $a, b$ để $\overline{52a7b}$ chia hết cho $45$.`, [r`$45 = 5 \cdot 9$, hai số nguyên tố cùng nhau, nên cần chia hết cho cả $5$ và $9$.`, r`Chia hết cho $5$: $b = 0$ hoặc $b = 5$.`, r`$b = 0$: tổng chữ số $14 + a$ chia hết cho $9$ khi $a = 4$. $b = 5$: $19 + a$ chia hết cho $9$ khi $a = 8$. Được $52470$ và $52875$.`]],
      ['Tìm số khi biết nhiều số dư', 'Liệt kê các số thoả điều kiện chặt nhất rồi thử điều kiện còn lại.', r`Tìm số nguyên dương nhỏ nhất chia $5$ dư $3$ và chia $7$ dư $2$.`, [r`Số chia $7$ dư $2$: $2, 9, 16, 23, 30, \dots$`, r`Số dư khi chia cho $5$: $2, 4, 1, 3, \dots$ Gặp dư $3$ ở số $23$.`, r`Đáp số $23$. Các số khác cách nhau $35$: $58, 93, \dots$`]],
    ],
    ex: [
      nu(1, r`Tìm số dư khi chia $2^{50}$ cho $7$.`, 4, '4', r`$2^3 = 8 \equiv 1 \pmod 7$. $50 = 3 \cdot 16 + 2$ nên $2^{50} \equiv 2^2 = 4$.`, { hint: r`$2^3$ chia $7$ dư mấy?` }),
      nu(1, r`Tìm chữ số tận cùng của $3^{2026}$.`, 9, '9', r`Chu kì tận cùng của $3^n$: $3, 9, 7, 1$. $2026 = 4 \cdot 506 + 2$ nên lấy vị trí thứ hai: $9$.`),
      mc(1, r`Số nào sau đây chia hết cho $36$?`, ['1 234', '5 436', '7 218', '2 344'], 1, r`$36 = 4 \cdot 9$. Hai chữ số cuối phải chia hết cho $4$: loại $1234$ ($34$) và $7218$ ($18$). Tổng chữ số phải chia hết cho $9$: $5 + 4 + 3 + 6 = 18$ đạt, $2 + 3 + 4 + 4 = 13$ không đạt.`),
      nu(2, r`Hôm nay là thứ Hai. Sau $2^{20}$ ngày nữa là thứ mấy? (Nhập số: thứ Hai là $2$, ..., thứ Bảy là $7$, Chủ nhật là $8$.)`, 6, '6', r`$2^{20} = (2^3)^6 \cdot 2^2 \equiv 1 \cdot 4 = 4 \pmod 7$. Sau $4$ ngày kể từ thứ Hai là thứ Sáu.`, { hint: r`Các thứ lặp lại sau $7$ ngày.` }),
      nu(2, r`Có bao nhiêu số có ba chữ số chia hết cho $5$ và chia $9$ dư $1$?`, 20, '20', r`Số chia hết cho $5$ và chia $9$ dư $1$: nhỏ nhất là $10$, các số tiếp theo cách nhau $45$: $10, 55, 100, 145, \dots$
Trong khoảng $100$ đến $999$: từ $100$ đến $955$, có $\frac{955 - 100}{45} + 1 = 20$ số.`, { hint: r`Hai điều kiện cùng đúng thì lặp lại sau $\operatorname{BCNN}(5, 9)$.` }),
      tf(2, r`Với $n$ là số nguyên, xét các mệnh đề sau.`, [[r`Số chính phương chia cho $4$ chỉ có thể dư $0$ hoặc $1$.`, true], [r`Nếu $n$ chia hết cho $4$ và cho $6$ thì $n$ chia hết cho $24$.`, false], [r`Số chính phương chia cho $3$ có thể dư $2$.`, false]], r`a) $n$ chẵn: $n^2 = 4k^2$ dư $0$. $n$ lẻ: $(2k + 1)^2 = 4(k^2 + k) + 1$ dư $1$. Đúng.
b) $12$ chia hết cho $4$ và $6$ nhưng không chia hết cho $24$. Sai.
c) $0^2, 1^2, 2^2$ chia $3$ dư $0, 1, 1$. Không bao giờ dư $2$. Sai.`),
      nu(3, r`Tìm hai chữ số tận cùng của $7^{2027}$. (Nhập số có hai chữ số.)`, 43, '43', r`Xét số dư khi chia cho $100$: $7^2 = 49$; $7^4 = 2401 \equiv 1 \pmod{100}$. Chu kì $4$.
$2027 = 4 \cdot 506 + 3$ nên $7^{2027} \equiv 7^3 = 343 \equiv 43$.`, { hint: r`Tính $7^4$.` }),
      nu(3, r`Có bao nhiêu số nguyên dương $n \le 100$ để $n^2 + n + 1$ chia hết cho $7$?`, 29, '29', r`Thử $n \equiv 0, 1, \dots, 6 \pmod 7$: $n^2 + n + 1$ có số dư $1, 3, 0, 6, 0, 3, 1$. Đạt khi $n$ chia $7$ dư $2$ hoặc dư $4$.
Từ $1$ đến $98$ có $14$ nhóm $7$ số, mỗi nhóm cho $2$ số: $28$ số. Còn $99$ (dư $1$) không đạt, $100$ (dư $2$) đạt. Tổng $29$ số.`, { hint: r`Chỉ cần thử bảy số dư, không cần thử $100$ số.`, trap: r`Trả lời $28$ vì quên hai số lẻ ra ở cuối.` }),
    ],
  },
  4: {
    theory: [
      ['Mọi số đều ghép từ các số nguyên tố', r`Mỗi số nguyên lớn hơn $1$ viết được **đúng một cách** thành tích các số nguyên tố, ví dụ $360 = 2^3 \cdot 3^2 \cdot 5$. Hãy nghĩ các số nguyên tố là những viên gạch. Mọi câu hỏi về ước, bội, chính phương đều thành câu hỏi về **số mũ**.`],
      ['Công thức đếm ước', r`Một ước của $360 = 2^3 \cdot 3^2 \cdot 5^1$ có dạng $2^a 3^b 5^c$ với $0 \le a \le 3$, $0 \le b \le 2$, $0 \le c \le 1$. Có $4$ cách chọn $a$, $3$ cách chọn $b$, $2$ cách chọn $c$, tổng cộng $4 \cdot 3 \cdot 2 = 24$ ước.
Số $+1$ trong công thức $(a + 1)(b + 1)(c + 1)$ là vì số mũ được phép bằng $0$.`],
      ['Số chính phương qua số mũ', r`$n = k^2$ thì mọi số mũ trong phân tích của $n$ đều chẵn, và ngược lại. Hai hệ quả:
- Số chính phương có **số ước lẻ**, vì mỗi thừa số $(a_i + 1)$ đều lẻ. Các số khác có số ước chẵn vì ước đi thành cặp $d$ và $\frac{n}{d}$.
- Muốn nhân thêm để thành số chính phương, bù cho các số mũ lẻ.`],
      ['Ước chung lớn nhất và bội chung nhỏ nhất', r`ƯCLN lấy số mũ **nhỏ** hơn của từng thừa số chung, BCNN lấy số mũ **lớn** hơn của mọi thừa số. Vì $\min + \max$ của hai số bằng tổng của chúng nên
$$\operatorname{ƯCLN}(a, b) \cdot \operatorname{BCNN}(a, b) = a \cdot b.$$
Chia đều thành nhiều nhóm nhất: dùng ƯCLN. Cùng lặp lại lần tiếp theo: dùng BCNN.`],
      ['Số mũ của p trong n giai thừa', r`Trong $1 \cdot 2 \cdots n$, có $\left\lfloor\frac{n}{p}\right\rfloor$ số chia hết cho $p$, mỗi số góp ít nhất một thừa số. Các số chia hết cho $p^2$ góp thêm một thừa số nữa, có $\left\lfloor\frac{n}{p^2}\right\rfloor$ số, và cứ thế. Cộng lại ra công thức Legendre.`],
    ],
    types: [
      ['Đếm ước có điều kiện', 'Dịch điều kiện sang số mũ: ước chẵn thì số mũ của 2 từ 1 trở lên, ước chính phương thì số mũ chẵn, chia hết cho d thì số mũ ít nhất bằng của d.', r`Số $720$ có bao nhiêu ước dương chia hết cho $6$?`, [r`$720 = 2^4 \cdot 3^2 \cdot 5$.`, r`Ước chia hết cho $6 = 2 \cdot 3$ nên số mũ của $2$ từ $1$ đến $4$ ($4$ cách), của $3$ từ $1$ đến $2$ ($2$ cách), của $5$ là $0$ hoặc $1$ ($2$ cách).`, r`Có $4 \cdot 2 \cdot 2 = 16$ ước.`]],
      ['Biến thành số chính phương', 'Phân tích, tìm các số mũ lẻ, nhân thêm đúng mỗi thừa số đó một lần.', r`Tìm số nguyên dương nhỏ nhất $k$ để $756k$ là số chính phương.`, [r`$756 = 2^2 \cdot 3^3 \cdot 7$.`, r`Số mũ lẻ: của $3$ và của $7$. Cần nhân thêm $3 \cdot 7 = 21$.`, r`$756 \cdot 21 = 15\,876 = 126^2$. Đáp số $k = 21$.`]],
      ['Phương trình tích số nguyên', 'Đưa về dạng tích bằng một số rồi liệt kê ước.', r`Tìm các cặp số nguyên dương $(x; y)$ thoả mãn $xy - 2x - 3y = 1$.`, [r`Thêm $6$ vào hai vế: $xy - 2x - 3y + 6 = 7 \Leftrightarrow (x - 3)(y - 2) = 7$.`, r`$7$ có ước $\pm 1, \pm 7$. $x - 3 = 1, y - 2 = 7$ cho $(4; 9)$; $x - 3 = 7, y - 2 = 1$ cho $(10; 3)$.`, r`Với ước âm: $x - 3 = -1, y - 2 = -7$ cho $y = -5$ (loại); $x - 3 = -7$ cho $x = -4$ (loại). Có hai cặp.`]],
    ],
    ex: [
      nu(1, r`Số $540$ có bao nhiêu ước dương?`, 24, '24', r`$540 = 2^2 \cdot 3^3 \cdot 5$. Số ước: $3 \cdot 4 \cdot 2 = 24$.`),
      nu(1, r`Tìm ước chung lớn nhất của $84$ và $126$.`, 42, '42', r`$84 = 2^2 \cdot 3 \cdot 7$, $126 = 2 \cdot 3^2 \cdot 7$. Lấy số mũ nhỏ hơn: $2 \cdot 3 \cdot 7 = 42$.`),
      mc(1, r`Số nào sau đây có số ước dương là số lẻ?`, ['120', '144', '150', '180'], 1, r`Chỉ số chính phương có số ước lẻ. $144 = 12^2$.`, { hint: r`Ước đi thành cặp. Khi nào một ước tự cặp với chính nó?` }),
      nu(2, r`Số $2^5 \cdot 3^4 \cdot 5^2$ có bao nhiêu ước dương là số lẻ?`, 15, '15', r`Ước lẻ không chứa thừa số $2$: số mũ của $2$ bằng $0$. Còn $5$ cách cho số mũ của $3$ và $3$ cách cho số mũ của $5$: $15$ ước.`),
      nu(2, r`Người ta chia $96$ quyển vở, $72$ bút và $60$ thước thành nhiều phần thưởng nhất, các phần giống hệt nhau. Mỗi phần có tất cả bao nhiêu món?`, 19, '19', r`Số phần là $\operatorname{ƯCLN}(96, 72, 60) = 12$. Mỗi phần có $8$ vở, $6$ bút, $5$ thước: $19$ món.`, { trap: r`Trả lời $12$ là số phần, đề hỏi số món trong một phần.` }),
      nu(2, r`Tìm số nguyên dương $n$ nhỏ nhất để $n!$ có tận cùng ít nhất $7$ chữ số $0$.`, 30, '30', r`Số chữ số $0$ của $n!$ là số thừa số $5$. $25!$ có $5 + 1 = 6$. $29!$ vẫn là $6$. $30!$ có $6 + 1 = 7$. Vậy $n = 30$.`, { hint: r`Số chữ số $0$ chỉ tăng khi $n$ là bội của $5$.` }),
      nu(3, r`Hai số nguyên dương $a < b$ có tích bằng $2160$ và ƯCLN bằng $12$. Có bao nhiêu cặp $(a; b)$ như vậy?`, 2, '2', r`Đặt $a = 12x$, $b = 12y$ với $x < y$ và $x, y$ nguyên tố cùng nhau. $144xy = 2160 \Rightarrow xy = 15$.
Các cặp nguyên tố cùng nhau: $(1; 15)$ và $(3; 5)$. Có $2$ cặp: $(12; 180)$ và $(36; 60)$.`, { hint: r`Đặt $a = 12x, b = 12y$.` }),
      mu(3, r`Có $100$ ngăn tủ đóng, đánh số $1$ đến $100$. Người thứ $k$ (với $k = 1, 2, \dots, 100$) đổi trạng thái mọi ngăn có số chia hết cho $k$. Chọn **tất cả** khẳng định đúng khi mọi người đã đi qua.`, [r`Ngăn số $36$ mở.`, r`Ngăn số $50$ mở.`, r`Có đúng $10$ ngăn mở.`, r`Các ngăn mở là các số nguyên tố.`], [0, 2], r`Ngăn số $n$ bị đổi trạng thái đúng bằng số ước của $n$. Ngăn mở khi số lần đổi là lẻ, tức $n$ là số chính phương.
Có $10$ số chính phương từ $1$ đến $100$. $36$ là số chính phương nên mở, $50$ thì không.`, { hint: r`Ngăn số $n$ bị đổi trạng thái bao nhiêu lần?` }),
    ],
  },
};

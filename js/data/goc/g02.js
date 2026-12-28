// Lấy gốc 2: Chữ và phương trình
import { c, q, t } from './kit.js';

const r = String.raw;

export default {
  1: {
    summary: 'Chữ x chỉ là một số chưa biết. Bài này tập thu gọn, nhân phá ngoặc và thay số, chưa giải gì cả.',
    remember: [r`Chỉ cộng được các hạng tử **cùng loại**: $3x + 5x = 8x$, còn $3x + 5$ để nguyên.`, r`$a(b + c) = ab + ac$. Số đứng ngoài nhân với **mọi** số bên trong.`, r`Trước ngoặc có dấu trừ thì đổi dấu **tất cả** bên trong.`, r`Thay số âm vào chữ thì đặt trong ngoặc.`],
    steps: [
      ['Chữ là chỗ trống chờ số', r`$3x$ nghĩa là $3 \cdot x$, dấu nhân được giấu đi. $x$ đứng một mình là $1x$. $x^2$ là $x \cdot x$.
Khi biết $x$ là mấy, ta **thay** vào rồi tính như bài số. Nhớ đặt số trong ngoặc, nhất là số âm: với $x = -3$ thì $2x + 1 = 2 \cdot (-3) + 1 = -5$.`, r`Tính $5 - 2x$ khi $x = -4$.`, [r`Thay: $5 - 2 \cdot (-4)$.`, r`Nhân trước: $5 - (-8)$.`, r`$5 + 8 = 13$.`], [
        q(r`Tính $4x + 3$ khi $x = 2$.`, 11, r`Thay $x$ bằng $2$: $4 \cdot 2 + 3 = 8 + 3 = 11$.`),
        q(r`Tính $7 - 3x$ khi $x = -1$.`, 10, r`$7 - 3 \cdot (-1) = 7 + 3 = 10$.`),
        q(r`Tính $x^2 + x$ khi $x = -5$.`, 20, r`$(-5)^2 = 25$, rồi cộng $-5$: $25 - 5 = 20$.`),
        q(r`Tính $2a - b$ khi $a = 3$, $b = -4$.`, 10, r`$2 \cdot 3 - (-4) = 6 + 4 = 10$. Trừ số âm thành cộng.`),
        q(r`Vé người lớn $50$ nghìn, trẻ em $20$ nghìn. Tiền vé cho $x$ người lớn và $y$ trẻ em là $50x + 20y$. Tính khi $x = 2$, $y = 3$.`, 160, r`$50 \cdot 2 + 20 \cdot 3 = 100 + 60 = 160$ nghìn.`),
      ]],
      ['Gom các hạng tử cùng loại', r`$3$ quả táo cộng $5$ quả táo là $8$ quả táo. $3x + 5x = 8x$ cũng vậy.
Táo không cộng với cam được: $3x + 5$ hay $3x + 5x^2$ phải để nguyên.
Khi gom, mang theo **dấu đứng trước** hạng tử: trong $7x - 4 - 2x + 9$, nhóm $x$ là $7x - 2x = 5x$, nhóm số là $-4 + 9 = 5$. Kết quả $5x + 5$.`, r`Thu gọn $4a - 3b - 6a + 5b$.`, [r`Nhóm $a$: $4a - 6a = -2a$.`, r`Nhóm $b$: $-3b + 5b = 2b$.`, r`Kết quả $-2a + 2b$.`], [
        q(r`$6x + 3x = kx$. Tìm $k$.`, 9, r`$6$ cái $x$ thêm $3$ cái $x$ là $9$ cái $x$. Vậy $k = 9$.`),
        q(r`$2x - 7x = kx$. Tìm $k$.`, -5, r`Có $2$ cái $x$, bớt $7$ cái: $2 - 7 = -5$. Vậy $k = -5$.`),
        q(r`$x + x + x - 5x = kx$. Tìm $k$.`, -2, r`$x$ đứng một mình là $1x$. Vậy $1 + 1 + 1 - 5 = -2$.`),
        c(r`Thu gọn $5x - 3 - 2x + 8$ được`, [r`$8x$`, r`$3x + 5$`, r`$7x + 5$`, r`$3x - 11$`], 1, r`$5x - 2x = 3x$; $-3 + 8 = 5$.`),
        c(r`Biểu thức nào **không** thu gọn thêm được?`, [r`$2x + x$`, r`$4x^2 - x^2$`, r`$3x + 2x^2$`, r`$5 - 9$`], 2, r`$3x$ và $2x^2$ khác loại, giống táo và cam, nên phải để nguyên. Ba biểu thức kia gom được thành $3x$, $3x^2$ và $-4$.`),
      ]],
      ['Nhân phá ngoặc', r`Mua $3$ phần, mỗi phần gồm $1$ bánh và $2$ kẹo. Tổng cộng $3$ bánh và $6$ kẹo. Vậy $3(b + 2k) = 3b + 6k$: số ở ngoài nhân với **từng** hạng tử bên trong.
Dấu trừ trước ngoặc là nhân với $-1$, nên đổi dấu hết: $-(x - 5) = -x + 5$.
$-2(x - 3) = -2x + 6$: chú ý $(-2) \cdot (-3) = +6$.`, r`Thu gọn $4(x - 2) - 3(x - 5)$.`, [r`$4(x - 2) = 4x - 8$.`, r`$-3(x - 5) = -3x + 15$.`, r`Gom lại: $4x - 3x - 8 + 15 = x + 7$.`], [
        c(r`$5(2x - 1)$ bằng`, [r`$10x - 1$`, r`$10x - 5$`, r`$7x - 5$`, r`$10x + 5$`], 1, r`$5 \cdot 2x = 10x$, $5 \cdot (-1) = -5$.`),
        c(r`$-(3x - 4)$ bằng`, [r`$-3x - 4$`, r`$3x + 4$`, r`$-3x + 4$`, r`$3x - 4$`], 2, r`Dấu trừ trước ngoặc đổi dấu cả hai hạng tử: $3x$ thành $-3x$, $-4$ thành $+4$.`),
        q(r`$2(x + 6) + 3x = 5x + k$. Tìm $k$.`, 12, r`$2x + 12 + 3x = 5x + 12$.`),
        q(r`$7x - 2(x - 4) = 5x + k$. Tìm $k$.`, 8, r`$-2$ nhân với $x$ được $-2x$, nhân với $-4$ được $+8$. Gom lại: $7x - 2x + 8 = 5x + 8$.`, { trap: r`$-8$ là quên $(-2) \cdot (-4) = +8$.` }),
        q(r`Thu gọn rồi tính $3(x + 1) - (x - 7)$ tại $x = 10$.`, 30, r`$3x + 3 - x + 7 = 2x + 10$. Tại $10$: $30$.`),
      ]],
      ['Nhân hai ngoặc', r`$(x + 2)(x + 3)$: mỗi hạng tử của ngoặc đầu nhân với mỗi hạng tử của ngoặc sau. Có $2 \cdot 2 = 4$ tích:
$$x \cdot x + x \cdot 3 + 2 \cdot x + 2 \cdot 3 = x^2 + 5x + 6.$$
Hình dung hình chữ nhật cạnh $x + 2$ và $x + 3$ được cắt thành bốn mảnh.
Để ý: hệ số của $x$ là **tổng** ($2 + 3$), số cuối là **tích** ($2 \cdot 3$). Điều này sẽ dùng để làm ngược lại ở bài 4.`, r`Nhân $(x - 4)(x + 1)$.`, [r`Bốn tích: $x^2$, $+x$, $-4x$, $-4$.`, r`Gom: $x - 4x = -3x$.`, r`Kết quả $x^2 - 3x - 4$.`], [
        q(r`$(x + 4)(x + 5) = x^2 + kx + 20$. Tìm $k$.`, 9, r`Hai tích chứa $x$ là $5 \cdot x$ và $4 \cdot x$, cộng lại $9x$. Vậy $k = 4 + 5 = 9$.`),
        q(r`$(x - 2)(x + 7) = x^2 + 5x + k$. Tìm $k$.`, -14, r`Số cuối là tích hai số trong ngoặc: $(-2) \cdot 7 = -14$.`),
        q(r`$(x - 3)(x - 6) = x^2 + kx + 18$. Tìm $k$.`, -9, r`Hai tích chứa $x$ là $-6x$ và $-3x$, cộng lại $-9x$.`),
        c(r`$(2x + 1)(x - 3)$ bằng`, [r`$2x^2 - 3$`, r`$2x^2 - 5x - 3$`, r`$2x^2 + 5x - 3$`, r`$2x^2 - 6x + 1$`], 1, r`$2x^2 - 6x + x - 3 = 2x^2 - 5x - 3$.`),
        q(r`Tính nhanh $(x + 3)(x - 3)$ tại $x = 10$.`, 91, r`$13 \cdot 7 = 91$, cũng là $x^2 - 9 = 91$.`),
      ]],
    ],
    review: [
      q(r`Tính $x^2 - 2x + 1$ khi $x = -3$.`, 16, r`$(-3)^2 = 9$ và $-2 \cdot (-3) = 6$. Vậy $9 + 6 + 1 = 16$.`),
      q(r`$8x - 5 - (3x - 9) = 5x + k$. Tìm $k$.`, 4, r`Bỏ ngoặc, đổi dấu: $8x - 5 - 3x + 9$. Phần số: $-5 + 9 = 4$.`),
      q(r`$3(2x - 1) - 2(x + 4) = 4x + k$. Tìm $k$.`, -11, r`$6x - 3 - 2x - 8$. Phần số: $-3 - 8 = -11$.`),
      c(r`Chu vi hình chữ nhật có hai cạnh $x$ và $x + 5$ là`, [r`$2x + 5$`, r`$4x + 5$`, r`$4x + 10$`, r`$x^2 + 5x$`], 2, r`$2(x + x + 5) = 4x + 10$. $x^2 + 5x$ là diện tích.`),
      q(r`$(x + 6)(x - 2) = x^2 + ax + b$. Tính $a + b$.`, -8, r`$a = 6 - 2 = 4$ (tổng), $b = 6 \cdot (-2) = -12$ (tích). Vậy $a + b = -8$.`),
      q(r`Tính $\dfrac{2x + 1}{x - 3}$ khi $x = -1$.`, '1/4', r`$\dfrac{-1}{-4} = \dfrac{1}{4}$.`),
    ],
  },
  2: {
    summary: 'Giải phương trình là giữ cân thăng bằng. Làm gì ở vế trái thì làm y như vậy ở vế phải.',
    remember: [r`Cộng, trừ, nhân, chia **cả hai vế** với cùng một số (nhân, chia thì khác $0$).`, r`Chuyển một hạng tử sang vế kia thì đổi dấu.`, r`Luôn thay nghiệm vào phương trình **ban đầu** để thử.`, r`Hệ hai ẩn: làm mất một ẩn, tìm ẩn còn lại, rồi quay lại.`],
    steps: [
      ['Cân thăng bằng', r`$x + 5 = 12$ là cái cân: bên trái có $x$ và $5$ quả cân, bên phải $12$ quả. Bớt $5$ quả ở **cả hai bên**, cân vẫn thăng bằng: $x = 7$.
$3x = 21$: ba hộp nặng $21$. Chia đều cả hai bên cho $3$: $x = 7$.
Muốn gỡ phép nào thì dùng phép ngược lại: cộng gỡ bằng trừ, nhân gỡ bằng chia.
Tìm xong thì thay vào thử: $7 + 5 = 12$. Đúng.`, r`Giải $\dfrac{x}{4} = -3$.`, [r`$x$ đang bị chia cho $4$, gỡ bằng nhân $4$ cả hai vế.`, r`$x = -12$. Thử: $-12 : 4 = -3$. Đúng.`], [
        q(r`Giải $x + 9 = 4$.`, -5, r`Trừ $9$ hai vế: $x = 4 - 9 = -5$.`),
        q(r`Giải $x - 6 = -2$.`, 4, r`Cộng $6$ hai vế: $x = 4$.`),
        q(r`Giải $5x = -35$.`, -7, r`$x$ đang bị nhân $5$, gỡ bằng cách chia hai vế cho $5$: $x = -35 : 5 = -7$.`),
        q(r`Giải $-x = 8$.`, -8, r`$-x$ là $-1 \cdot x$. Nhân hai vế với $-1$: $x = -8$.`),
        q(r`Giải $\dfrac{x}{3} = 7$.`, 21, r`$x$ đang bị chia $3$, gỡ bằng cách nhân hai vế với $3$: $x = 21$.`),
      ]],
      ['Hai bước, và x ở cả hai vế', r`$2x + 3 = 11$. Gỡ từ ngoài vào: bỏ $+3$ trước ($2x = 8$), rồi bỏ nhân $2$ ($x = 4$).
Khi $x$ có ở cả hai vế, gom $x$ về một bên, số về bên kia: $5x - 4 = 2x + 8$. Trừ $2x$ hai vế: $3x - 4 = 8$. Cộng $4$: $3x = 12$, $x = 4$.
Viết tắt gọi là **chuyển vế đổi dấu**, nhưng bản chất vẫn là làm cùng một việc ở hai bên.`, r`Giải $7 - 2x = 3x + 22$.`, [r`Gom $x$ sang phải, số sang trái: $7 - 22 = 3x + 2x$.`, r`$-15 = 5x$.`, r`$x = -3$. Thử: $7 + 6 = 13$ và $-9 + 22 = 13$. Đúng.`], [
        q(r`Giải $3x + 4 = 19$.`, 5, r`Trừ $4$ hai vế: $3x = 15$. Chia $3$: $x = 5$. Thử: $15 + 4 = 19$. Đúng.`),
        q(r`Giải $10 - 4x = 2$.`, 2, r`Trừ $10$ hai vế: $-4x = -8$. Chia $-4$: $x = 2$. Thử: $10 - 8 = 2$. Đúng.`),
        q(r`Giải $6x - 5 = 4x + 9$.`, 7, r`Trừ $4x$ hai vế: $2x - 5 = 9$. Cộng $5$: $2x = 14$, $x = 7$.`),
        q(r`Giải $x + 8 = 5x - 12$.`, 5, r`Gom $x$ sang phải cho hệ số dương: $8 + 12 = 5x - x$, tức $20 = 4x$, $x = 5$.`),
        q(r`Giải $2x + 1 = 7x + 2$. (Nhập phân số.)`, '-1/5', r`$-1 = 5x$, $x = -\dfrac{1}{5}$.`),
      ]],
      ['Có ngoặc và có mẫu', r`Có ngoặc thì phá ngoặc trước, thu gọn mỗi vế, rồi mới chuyển vế.
Có mẫu thì **nhân cả hai vế với mẫu chung** để mẫu biến mất. Mọi hạng tử đều được nhân, kể cả số không có mẫu: $\dfrac{x}{2} + 1 = \dfrac{x}{3}$, nhân $6$: $3x + 6 = 2x$, nên $x = -6$.`, r`Giải $\dfrac{x - 1}{2} = \dfrac{x + 2}{3}$.`, [r`Nhân $6$ hai vế: $3(x - 1) = 2(x + 2)$.`, r`Phá ngoặc: $3x - 3 = 2x + 4$.`, r`$x = 7$. Thử: $\dfrac{6}{2} = 3$, $\dfrac{9}{3} = 3$. Đúng.`], [
        q(r`Giải $2(x + 3) = 16$.`, 5, r`$2x + 6 = 16$, $x = 5$. Cũng có thể chia $2$ trước: $x + 3 = 8$.`),
        q(r`Giải $3(x - 2) = x + 10$.`, 8, r`$3x - 6 = x + 10$, $2x = 16$, $x = 8$.`),
        q(r`Giải $5 - (x - 2) = 3$.`, 4, r`$5 - x + 2 = 3$, $x = 4$.`, { trap: r`Quên đổi dấu $-2$ thành $+2$ sẽ ra $0$.` }),
        q(r`Giải $\dfrac{x}{2} + \dfrac{x}{3} = 10$.`, 12, r`Nhân $6$: $3x + 2x = 60$, $x = 12$.`),
        q(r`Giải $\dfrac{2x + 1}{5} = 3$.`, 7, r`Nhân $5$ hai vế: $2x + 1 = 15$. Trừ $1$: $2x = 14$, $x = 7$.`),
      ]],
      ['Hệ hai phương trình', r`Hai ẩn cần hai phương trình. Ý tưởng duy nhất: **làm mất một ẩn**.
**Cộng, trừ hai phương trình**: $x + y = 10$ và $x - y = 4$. Cộng lại thì $y$ biến mất: $2x = 14$, $x = 7$, rồi $y = 3$.
**Thế**: nếu có sẵn $y = 2x$ thì thay $2x$ vào chỗ của $y$ trong phương trình kia.
Hệ số chưa khớp thì nhân cả phương trình lên trước rồi mới cộng, trừ.`, r`Giải $2x + 3y = 13$ và $x + y = 5$.`, [r`Nhân phương trình sau với $2$: $2x + 2y = 10$.`, r`Lấy phương trình đầu trừ đi: $y = 3$.`, r`$x = 5 - 3 = 2$. Thử: $4 + 9 = 13$. Đúng.`], [
        q(r`Cho $x + y = 9$ và $x - y = 1$. Tìm $x$.`, 5, r`Cộng hai phương trình thì $y$ biến mất: $2x = 10$, $x = 5$. Khi đó $y = 4$.`),
        q(r`Cho $y = 3x$ và $x + y = 20$. Tìm $x$.`, 5, r`Thay $3x$ vào chỗ của $y$: $x + 3x = 20$, $4x = 20$, $x = 5$.`),
        q(r`Cho $2x + y = 11$ và $x + y = 7$. Tìm $y$.`, 3, r`Lấy phương trình đầu trừ phương trình sau: $x = 4$. Thay lại: $y = 7 - 4 = 3$.`),
        q(r`Cho $3x + 2y = 12$ và $x - 2y = 4$. Tìm $x$.`, 4, r`Cộng: $4x = 16$, $x = 4$.`),
        q(r`Cho $x + 2y = 8$ và $3x - y = 3$. Tìm $y$.`, 3, r`Nhân phương trình sau với $2$: $6x - 2y = 6$. Cộng: $7x = 14$, $x = 2$, $y = 3$.`),
      ]],
    ],
    review: [
      q(r`Giải $4x - 7 = 2x + 5$.`, 6, r`Trừ $2x$ hai vế: $2x - 7 = 5$. Cộng $7$: $2x = 12$, $x = 6$.`),
      q(r`Giải $2(3x - 1) = 4(x + 2)$.`, 5, r`$6x - 2 = 4x + 8$, $x = 5$.`),
      q(r`Giải $\dfrac{x}{4} - 1 = \dfrac{x}{6}$.`, 12, r`Nhân $12$: $3x - 12 = 2x$.`),
      q(r`Cho $S = \dfrac{(a + b)h}{2}$ với $S = 30$, $a = 4$, $h = 5$. Tìm $b$.`, 8, r`$60 = 5(4 + b)$, $4 + b = 12$, $b = 8$.`),
      q(r`Cho $5x + 3y = 21$ và $2x - 3y = 0$. Tính $x + y$.`, 5, r`Cộng: $7x = 21$, $x = 3$, $y = 2$.`),
      c(r`Phương trình $2(x + 1) = 2x + 5$ có mấy nghiệm?`, ['Không có nghiệm nào', 'Đúng một nghiệm', 'Đúng hai nghiệm', 'Mọi số đều là nghiệm'], 0, r`$2x + 2 = 2x + 5$ dẫn đến $2 = 5$, vô lý.`),
    ],
  },
  3: {
    summary: 'Biến câu chữ thành phương trình. Bài này đi thật chậm, vì khó nhất là bước đọc đề, không phải bước giải.',
    remember: [r`Gọi đại lượng **đề hỏi** (hoặc đại lượng nhỏ nhất) là $x$, ghi rõ đơn vị.`, r`Viết mọi đại lượng khác theo $x$ trước khi viết dấu bằng.`, r`"Hơn" là cộng, "gấp" là nhân, "bằng", "là", "được" là dấu bằng.`, r`Đọc lại đề xem mình đã trả lời đúng thứ được hỏi chưa.`],
    steps: [
      ['Dịch từng cụm từ', r`Tập dịch từng cụm trước khi làm bài dài. Gọi số cần tìm là $x$:
- "hơn $x$ là $5$" thành $x + 5$
- "kém $x$ là $5$" thành $x - 5$
- "gấp $3$ lần $x$" thành $3x$
- "một nửa của $x$" thành $\dfrac{x}{2}$
- "tổng của $x$ và $7$, rồi gấp đôi" thành $2(x + 7)$, cần ngoặc vì gấp đôi **cả tổng**.`, r`"Lấy một số nhân $4$ rồi trừ $7$ thì được $21$." Tìm số đó.`, [r`Gọi số đó là $x$. Nhân $4$ rồi trừ $7$: $4x - 7$.`, r`"Được $21$": $4x - 7 = 21$.`, r`$4x = 28$, $x = 7$.`], [
        c(r`"$3$ kém $x$ hai đơn vị" viết thành`, [r`$3 - x = 2$`, r`$3 = x - 2$`, r`$x = 3 - 2$`, r`$3 = 2x$`], 1, r`Thứ nhỏ hơn là $3$, bằng $x$ bớt đi $2$.`),
        c(r`"Gấp đôi tổng của $x$ và $3$" viết thành`, [r`$2x + 3$`, r`$x + 6$`, r`$2(x + 3)$`, r`$2 + x + 3$`], 2, r`Cộng trước rồi mới gấp đôi, nên cần ngoặc.`),
        q(r`Gấp $5$ một số rồi cộng $4$ được $39$. Tìm số đó.`, 7, r`$5x + 4 = 39$. Trừ $4$: $5x = 35$, $x = 7$.`),
        q(r`Một nửa của một số lớn hơn $6$ đúng $9$ đơn vị. Tìm số đó.`, 30, r`$\dfrac{x}{2} = 6 + 9 = 15$, $x = 30$.`),
        q(r`Cộng $8$ vào một số rồi gấp ba lên được $36$. Tìm số đó.`, 4, r`$3(x + 8) = 36$, $x + 8 = 12$, $x = 4$.`),
      ]],
      ['Hai đại lượng, một ẩn', r`Bài thường có hai, ba đại lượng. Chỉ gọi **một** ẩn, rồi viết các đại lượng khác theo nó.
"Anh hơn em $6$ tuổi, tổng tuổi hai anh em là $30$": gọi tuổi em là $x$ thì anh là $x + 6$. Phương trình $x + (x + 6) = 30$, nên $x = 12$, anh $18$.
Nên gọi đại lượng **nhỏ hơn** là $x$ để các đại lượng khác là phép cộng hoặc phép nhân.`, r`Ba bạn có $70$ viên bi. Bình có gấp đôi An, Chi có nhiều hơn An $10$ viên. An có bao nhiêu viên?`, [r`Gọi số bi của An là $x$. Bình $2x$, Chi $x + 10$.`, r`Tổng: $x + 2x + x + 10 = 70$.`, r`$4x = 60$, $x = 15$. Thử: $15 + 30 + 25 = 70$. Đúng.`], [
        q(r`Hai số hơn kém nhau $8$, tổng bằng $50$. Tìm số **nhỏ**.`, 21, r`$x + x + 8 = 50$, $x = 21$.`),
        q(r`Hình chữ nhật có chiều dài gấp $3$ chiều rộng, chu vi $48\text{ cm}$. Chiều rộng bao nhiêu xentimét?`, 6, r`$2(x + 3x) = 48$, $8x = 48$, $x = 6$.`),
        q(r`Lớp có $42$ em, nữ nhiều hơn nam $4$ em. Có bao nhiêu em **nữ**?`, 23, r`Nam $x$: $2x + 4 = 42$, $x = 19$. Nữ $23$.`, { trap: r`$19$ là số nam. Đọc lại câu hỏi.` }),
        q(r`Mẹ $40$ tuổi, con $12$ tuổi. Sau bao nhiêu năm nữa mẹ gấp đôi tuổi con?`, 16, r`$40 + x = 2(12 + x)$, $x = 16$. Khi đó $56$ và $28$.`),
        q(r`Ba số tự nhiên liên tiếp có tổng $72$. Tìm số lớn nhất.`, 25, r`$x + x + 1 + x + 2 = 72$, $x = 23$. Số lớn nhất $25$.`),
      ]],
      ['Hai loại vật: lập bảng', r`"$20$ xe gồm xe đạp và ô tô, tổng $52$ bánh." Gọi số ô tô là $x$ thì xe đạp là $20 - x$. Lập bảng ba cột: số xe, số bánh mỗi xe, tổng bánh. Ô tô: $x$, $4$, $4x$. Xe đạp: $20 - x$, $2$, $2(20 - x)$.
Cộng cột cuối: $4x + 2(20 - x) = 52$, nên $x = 6$.
Dạng này gặp ở vé, tiền, câu đúng câu sai, pha trộn. Cứ lập bảng.`, r`Mua $15$ bút gồm bút $4$ nghìn và bút $7$ nghìn, hết $78$ nghìn. Có bao nhiêu bút $7$ nghìn?`, [r`Bút $7$ nghìn: $x$ cây, tiền $7x$. Bút $4$ nghìn: $15 - x$ cây, tiền $4(15 - x)$.`, r`$7x + 60 - 4x = 78$.`, r`$3x = 18$, $x = 6$.`], [
        q(r`$36$ con vừa gà vừa chó, có $100$ chân. Có bao nhiêu con chó?`, 14, r`$4x + 2(36 - x) = 100$, $2x = 28$, $x = 14$.`),
        q(r`Bán $50$ vé gồm vé $20$ nghìn và vé $30$ nghìn, thu $1200$ nghìn. Có bao nhiêu vé $30$ nghìn?`, 20, r`$30x + 20(50 - x) = 1200$, $10x = 200$.`),
        q(r`Bài thi $25$ câu, đúng được $4$ điểm, sai bị trừ $1$ điểm. Nam làm hết và được $70$ điểm. Nam đúng bao nhiêu câu?`, 19, r`$4x - (25 - x) = 70$, $5x = 95$, $x = 19$.`),
        q(r`Có $30$ tờ tiền gồm loại $10$ nghìn và $50$ nghìn, tổng $700$ nghìn. Có bao nhiêu tờ $50$ nghìn?`, 10, r`$50x + 10(30 - x) = 700$, $40x = 400$.`),
        q(r`Trộn dung dịch đường $5\%$ với dung dịch đường $20\%$ để được $300\text{ g}$ dung dịch $10\%$. Cần bao nhiêu gam loại $20\%$?`, 100, r`$0{,}2x + 0{,}05(300 - x) = 30$, $0{,}15x = 15$, $x = 100$.`),
      ]],
      ['Chuyển động', r`Chỉ có một công thức: **quãng đường = tốc độ $\times$ thời gian**. Lập bảng ba cột $s$, $v$, $t$ cho từng chặng hoặc từng xe.
Tìm điều **bằng nhau**: đi và về thì quãng đường bằng nhau; hai xe xuất phát cùng lúc rồi gặp nhau thì thời gian bằng nhau.
Đi ngược chiều, mỗi giờ lại gần nhau thêm **tổng** hai tốc độ. Đuổi cùng chiều, mỗi giờ gần thêm **hiệu** hai tốc độ.`, r`Đi từ A đến B với tốc độ $40\text{ km/h}$, về với $50\text{ km/h}$, thời gian về ít hơn $1$ giờ. AB dài bao nhiêu?`, [r`Gọi thời gian đi là $x$ giờ thì về là $x - 1$.`, r`Quãng đường bằng nhau: $40x = 50(x - 1)$.`, r`$10x = 50$, $x = 5$. AB dài $200\text{ km}$.`], [
        q(r`Xe đi $45\text{ km/h}$ trong $2$ giờ $20$ phút được bao nhiêu km?`, 105, r`$2$ giờ $20$ phút là $\dfrac{7}{3}$ giờ. $45 \cdot \dfrac{7}{3} = 105$.`),
        q(r`Hai xe cách nhau $180\text{ km}$ đi ngược chiều, tốc độ $40$ và $50\text{ km/h}$. Sau bao nhiêu giờ thì gặp nhau?`, 2, r`Mỗi giờ gần thêm $90\text{ km}$: $180 : 90 = 2$.`),
        q(r`Xe máy $30\text{ km/h}$ đi trước ô tô $60\text{ km}$. Ô tô $50\text{ km/h}$ đuổi theo. Sau bao nhiêu giờ thì kịp?`, 3, r`Mỗi giờ gần thêm $20\text{ km}$: $60 : 20 = 3$.`),
        q(r`Đi bộ $4\text{ km/h}$ đến trường mất nhiều hơn đi xe đạp $12\text{ km/h}$ là $20$ phút. Nhà cách trường bao nhiêu km?`, 2, r`$\dfrac{x}{4} - \dfrac{x}{12} = \dfrac{1}{3}$, $\dfrac{x}{6} = \dfrac{1}{3}$, $x = 2$.`),
        q(r`Thuyền xuôi dòng $20\text{ km/h}$, ngược dòng $14\text{ km/h}$. Tốc độ dòng nước là bao nhiêu km/h?`, 3, r`Xuôi là thuyền cộng nước, ngược là thuyền trừ nước. Hiệu $6$ là hai lần tốc độ nước.`),
      ]],
    ],
    review: [
      q(r`Một số cộng với gấp đôi của nó được $51$. Tìm số đó.`, 17, r`Số đó là $x$, gấp đôi là $2x$. $x + 2x = 51$, $3x = 51$, $x = 17$.`),
      q(r`Cửa hàng bán $\dfrac{1}{3}$ số gạo rồi bán thêm $20\text{ kg}$ thì còn $60\text{ kg}$. Lúc đầu có bao nhiêu kg?`, 120, r`$\dfrac{2}{3}x - 20 = 60$, $x = 120$.`),
      q(r`Hai đội có $90$ người. Chuyển $10$ người từ đội I sang đội II thì hai đội bằng nhau. Lúc đầu đội I có bao nhiêu người?`, 55, r`Sau khi chuyển mỗi đội $45$. Đội I lúc đầu $55$.`),
      q(r`Gọi điện: phí cố định $10$ nghìn và $2$ nghìn mỗi phút. Hoá đơn $64$ nghìn. Gọi bao nhiêu phút?`, 27, r`$10 + 2x = 64$, $x = 27$.`),
      q(r`Quãng đường $150\text{ km}$, nửa đầu **thời gian** đi $40\text{ km/h}$, nửa sau thời gian đi $60\text{ km/h}$. Đi hết bao nhiêu giờ?`, 3, r`Gọi nửa thời gian là $x$: $40x + 60x = 150$, $x = 1{,}5$. Cả chuyến $3$ giờ.`),
      q(r`Một người có $20$ đồng xu loại $2$ và loại $5$ nghìn, tổng $70$ nghìn. Có bao nhiêu xu loại $5$ nghìn?`, 10, r`$5x + 2(20 - x) = 70$, $3x = 30$.`),
    ],
  },
  4: {
    summary: 'Ba hằng đẳng thức, đưa về tích, rồi giải phương trình bậc hai. Có công thức chung nên bài nào cũng làm được.',
    remember: [r`$(a \pm b)^2 = a^2 \pm 2ab + b^2$; $a^2 - b^2 = (a - b)(a + b)$.`, r`Tích bằng $0$ khi **một trong các** thừa số bằng $0$.`, r`$\Delta = b^2 - 4ac$; $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$.`, r`Vi-ét: tổng hai nghiệm $-\dfrac{b}{a}$, tích $\dfrac{c}{a}$.`],
    steps: [
      ['Ba hằng đẳng thức', r`Nhân thử $(a + b)(a + b)$: được $a^2 + ab + ab + b^2 = a^2 + 2ab + b^2$. Chỗ hay quên nhất là $2ab$ ở giữa.
Tương tự $(a - b)^2 = a^2 - 2ab + b^2$.
Còn $(a - b)(a + b) = a^2 + ab - ab - b^2 = a^2 - b^2$: hai tích giữa triệt tiêu.
Quên công thức thì nhân ra lại, mất mười giây.`, r`Khai triển $(2x - 3)^2$.`, [r`$a = 2x$, $b = 3$.`, r`$a^2 = 4x^2$, $2ab = 12x$, $b^2 = 9$.`, r`$4x^2 - 12x + 9$.`], [
        q(r`$(x + 7)^2 = x^2 + kx + 49$. Tìm $k$.`, 14, r`Số ở giữa là $2ab$ với $a = x$, $b = 7$: $2 \cdot 7 = 14$.`),
        q(r`$(x - 5)^2 = x^2 - 10x + k$. Tìm $k$.`, 25, r`Số cuối là bình phương của $5$, luôn dương: $25$.`),
        c(r`$(3x + 1)^2$ bằng`, [r`$9x^2 + 1$`, r`$9x^2 + 6x + 1$`, r`$3x^2 + 6x + 1$`, r`$9x^2 + 3x + 1$`], 1, r`$2 \cdot 3x \cdot 1 = 6x$.`),
        q(r`Tính nhanh $51 \cdot 49$.`, 2499, r`$(50 + 1)(50 - 1) = 2500 - 1$.`),
        q(r`Tính nhanh $102^2$.`, 10404, r`$(100 + 2)^2 = 10\,000 + 400 + 4$.`),
      ]],
      ['Viết ngược lại thành tích', r`Làm ngược phép nhân phá ngoặc. Theo thứ tự:
- **Đặt nhân tử chung**: $6x^2 - 9x = 3x(2x - 3)$.
- **Hiệu hai bình phương**: $x^2 - 16 = (x - 4)(x + 4)$.
- **Tìm hai số**: với $x^2 + 5x + 6$, tìm hai số có **tích** $6$ và **tổng** $5$, là $2$ và $3$. Vậy $(x + 2)(x + 3)$.
Khi tích âm thì hai số khác dấu; tích dương thì cùng dấu.`, r`Phân tích $x^2 - 2x - 15$.`, [r`Cần tích $-15$, tổng $-2$.`, r`Các cặp tích $-15$: $1$ và $-15$; $3$ và $-5$. Cặp $3, -5$ có tổng $-2$.`, r`$(x + 3)(x - 5)$. Nhân lại để thử.`], [
        c(r`$4x^2 - 12x$ bằng`, [r`$4x(x - 3)$`, r`$4(x^2 - 12x)$`, r`$x(4x - 3)$`, r`$4x(x - 12)$`], 0, r`$4$ và $12$ cùng chia hết cho $4$, cả hai đều có $x$. Đặt $4x$ ra ngoài: $4x \cdot x - 4x \cdot 3 = 4x(x - 3)$.`),
        c(r`$x^2 - 25$ bằng`, [r`$(x - 5)^2$`, r`$(x - 5)(x + 5)$`, r`$(x - 25)(x + 1)$`, r`$x(x - 25)$`], 1, r`$25 = 5^2$ nên đây là hiệu hai bình phương: $x^2 - 5^2 = (x - 5)(x + 5)$.`),
        q(r`$x^2 + 9x + 20 = (x + 4)(x + k)$. Tìm $k$.`, 5, r`Tích $20$, tổng $9$: $4$ và $5$.`),
        q(r`$x^2 - 7x + 10 = (x - 2)(x - k)$. Tìm $k$.`, 5, r`$2 \cdot 5 = 10$, $2 + 5 = 7$.`),
        q(r`$x^2 + 3x - 28 = (x + 7)(x - k)$. Tìm $k$.`, 4, r`$7 \cdot (-4) = -28$, $7 - 4 = 3$.`),
      ]],
      ['Tích bằng 0', r`Hai số nhân nhau bằng $0$ thì ít nhất một số phải bằng $0$. Vì vậy muốn giải $x^2 - 5x + 6 = 0$, viết thành $(x - 2)(x - 3) = 0$, suy ra $x = 2$ hoặc $x = 3$.
Phải đưa **hết về một vế** cho vế kia bằng $0$ rồi mới phân tích.
Đừng chia hai vế cho $x$: $x^2 = 4x$ mà chia $x$ sẽ mất nghiệm $x = 0$. Đúng là $x(x - 4) = 0$.
Với $x^2 = 9$ có **hai** nghiệm $\pm 3$.`, r`Giải $x^2 + 2x = 8$.`, [r`Đưa về một vế: $x^2 + 2x - 8 = 0$.`, r`Tích $-8$, tổng $2$: $4$ và $-2$. $(x + 4)(x - 2) = 0$.`, r`$x = -4$ hoặc $x = 2$.`], [
        q(r`Tìm nghiệm **dương** của $x^2 = 64$.`, 8, r`$x = 8$ hoặc $x = -8$ vì cả hai đều bình phương lên $64$. Lấy số dương: $8$.`),
        q(r`Tìm nghiệm **khác 0** của $x^2 - 6x = 0$.`, 6, r`$x(x - 6) = 0$ nên $x = 0$ hoặc $x = 6$. Nghiệm khác $0$ là $6$.`),
        q(r`Tìm nghiệm **lớn hơn** của $x^2 - 9x + 14 = 0$.`, 7, r`Hai số có tích $14$, tổng $9$ là $2$ và $7$: $(x - 2)(x - 7) = 0$. Nghiệm lớn hơn là $7$.`),
        q(r`Tìm nghiệm **âm** của $x^2 + x - 12 = 0$.`, -4, r`Hai số có tích $-12$, tổng $1$ là $4$ và $-3$: $(x + 4)(x - 3) = 0$. Nghiệm âm là $-4$.`),
        q(r`Tổng các nghiệm của $(x - 1)(x + 5)(x - 8) = 0$ bằng bao nhiêu?`, 4, r`Cho từng ngoặc bằng $0$: $x = 1$, $x = -5$, $x = 8$. Tổng $1 - 5 + 8 = 4$.`),
      ]],
      ['Công thức nghiệm và Vi-ét', r`Khi không nhẩm được, dùng công thức cho $ax^2 + bx + c = 0$. Tính $\Delta = b^2 - 4ac$:
- $\Delta > 0$: hai nghiệm $\dfrac{-b \pm \sqrt{\Delta}}{2a}$.
- $\Delta = 0$: một nghiệm kép $-\dfrac{b}{2a}$.
- $\Delta < 0$: không có nghiệm thực, vì không lấy căn của số âm được.
Viết rõ $a, b, c$ **kèm dấu** trước khi thay. Không cần nghiệm mà chỉ cần tổng, tích thì dùng Vi-ét.`, r`Giải $2x^2 - 3x - 5 = 0$.`, [r`$a = 2$, $b = -3$, $c = -5$.`, r`$\Delta = 9 - 4 \cdot 2 \cdot (-5) = 49$, $\sqrt{\Delta} = 7$.`, r`$x = \dfrac{3 + 7}{4} = \dfrac{5}{2}$ hoặc $x = \dfrac{3 - 7}{4} = -1$.`], [
        q(r`Tính $\Delta$ của $x^2 - 4x + 1 = 0$.`, 12, r`$a = 1$, $b = -4$, $c = 1$. $\Delta = (-4)^2 - 4 \cdot 1 \cdot 1 = 12$.`),
        q(r`Phương trình $x^2 + 2x + 5 = 0$ có bao nhiêu nghiệm thực?`, 0, r`$\Delta = 2^2 - 4 \cdot 1 \cdot 5 = -16 < 0$ nên không có nghiệm thực nào.`),
        q(r`Tìm nghiệm **dương** của $3x^2 - 2x - 1 = 0$.`, 1, r`$\Delta = (-2)^2 - 4 \cdot 3 \cdot (-1) = 16$. $x = \dfrac{2 + 4}{6} = 1$; nghiệm kia là $\dfrac{2 - 4}{6} = -\dfrac{1}{3}$.`),
        q(r`Tổng hai nghiệm của $2x^2 - 10x + 3 = 0$ bằng bao nhiêu?`, 5, r`$-\dfrac{b}{a} = \dfrac{10}{2} = 5$.`),
        q(r`Tìm $m$ để $x^2 - 6x + m = 0$ có nghiệm kép.`, 9, r`$\Delta = 36 - 4m = 0$, $m = 9$.`),
      ]],
    ],
    review: [
      q(r`Tính $37^2 - 13^2$ bằng cách nhanh nhất.`, 1200, r`$(37 - 13)(37 + 13) = 24 \cdot 50$.`),
      q(r`Tìm nghiệm lớn hơn của $x^2 - x = 20$.`, 5, r`Đưa về $x^2 - x - 20 = 0$, tức $(x - 5)(x + 4) = 0$. Nghiệm lớn hơn là $5$.`),
      q(r`Tích hai nghiệm của $x^2 + 7x - 18 = 0$ bằng bao nhiêu?`, -18, r`Theo Vi-ét, tích bằng $\dfrac{c}{a} = \dfrac{-18}{1} = -18$.`),
      q(r`Hình chữ nhật dài hơn rộng $3\text{ m}$, diện tích $40\text{ m}^2$. Chiều rộng bao nhiêu mét?`, 5, r`$x(x + 3) = 40$, $(x - 5)(x + 8) = 0$, lấy $x = 5$.`),
      q(r`Hai nghiệm của $x^2 - 5x + 3 = 0$ là $x_1, x_2$. Tính $x_1^2 + x_2^2$.`, 19, r`$(x_1 + x_2)^2 - 2x_1x_2 = 25 - 6 = 19$.`),
      c(r`Rút gọn $\dfrac{x^2 - 9}{x - 3}$ với $x \ne 3$ được`, [r`$x - 3$`, r`$x + 3$`, r`$x - 6$`, r`$x + 6$`], 1, r`$\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$.`),
    ],
  },
  5: {
    summary: 'Bất phương trình giống phương trình, chỉ khác một điều: nhân với số âm thì đổi chiều. Vẽ trục số là không nhầm.',
    remember: [r`Nhân, chia hai vế với số **âm** thì đổi chiều dấu.`, r`Ngoặc vuông: lấy cả đầu mút. Ngoặc tròn: không lấy.`, r`"Và" là phần **chung**, "hoặc" là **gộp** cả hai.`, r`Bậc hai: trong khoảng hai nghiệm trái dấu với $a$, ngoài khoảng cùng dấu với $a$.`],
    steps: [
      ['Khoảng và đoạn trên trục số', r`$x > 2$ là mọi số bên phải số $2$, không kể $2$. Viết $(2; +\infty)$, trên trục vẽ chấm **rỗng** ở $2$.
$x \ge 2$ thì kể cả $2$: $[2; +\infty)$, chấm **đặc**.
$-1 < x \le 3$ là một đoạn ở giữa: $(-1; 3]$.
Đếm số nguyên: liệt kê ra nếu ít. Từ $a$ đến $b$ kể cả hai đầu có $b - a + 1$ số.`, r`Có bao nhiêu số nguyên thuộc $(-2; 4]$?`, [r`Đầu $-2$ không lấy, đầu $4$ lấy.`, r`Các số: $-1, 0, 1, 2, 3, 4$.`, r`Có $6$ số.`], [
        q(r`Có bao nhiêu số nguyên $x$ thoả $1 \le x \le 9$?`, 9, r`Kể cả hai đầu nên cộng thêm $1$: $9 - 1 + 1 = 9$.`),
        q(r`Có bao nhiêu số nguyên thuộc $(-3; 3)$?`, 5, r`Ngoặc tròn nên bỏ hai đầu $-3$ và $3$. Còn $-2, -1, 0, 1, 2$: $5$ số.`),
        q(r`Có bao nhiêu số nguyên thuộc $[-4; 2)$?`, 6, r`Lấy $-4$, bỏ $2$: $-4, -3, -2, -1, 0, 1$. Có $6$ số.`),
        c(r`$x \le 5$ viết thành`, [r`$(-\infty; 5)$`, r`$(-\infty; 5]$`, r`$[5; +\infty)$`, r`$(5; +\infty)$`], 1, r`Lấy cả $5$ nên dùng ngoặc vuông, và lấy phần bên trái.`),
        q(r`Số nguyên **nhỏ nhất** lớn hơn $-2{,}5$ là số nào?`, -2, r`Bên phải $-2{,}5$, số nguyên đầu tiên gặp là $-2$.`, { trap: r`$-3$ nằm bên trái, tức là nhỏ hơn.` }),
      ], { kind: 'axis', from: -4, to: 6, range: [-2, 4, true, false] }],
      ['Giải bất phương trình bậc nhất', r`Chuyển vế, cộng trừ như phương trình. Điều khác duy nhất: **nhân hoặc chia với số âm thì đổi chiều**.
Vì sao? $2 < 5$, nhân $-1$ hai vế: $-2$ và $-5$, mà $-2 > -5$. Trục số bị lật ngược.
Ví dụ $-3x < 12$, chia $-3$: $x > -4$.
Muốn tránh, chuyển $x$ sang phía có hệ số dương: $5 - 2x \le 1$ thành $4 \le 2x$.`, r`Giải $4 - 3x \ge 10$.`, [r`$-3x \ge 6$.`, r`Chia $-3$, đổi chiều: $x \le -2$.`, r`Thử $x = -3$: $4 + 9 = 13 \ge 10$. Đúng.`], [
        q(r`Tìm số nguyên **lớn nhất** thoả $2x + 1 \le 12$.`, 5, r`$2x \le 11$, $x \le 5{,}5$. Số nguyên lớn nhất không vượt quá $5{,}5$ là $5$.`),
        q(r`Tìm số nguyên **nhỏ nhất** thoả $3x - 4 > 8$.`, 5, r`$3x > 12$, $x > 4$. Không lấy $4$ nên số nguyên nhỏ nhất là $5$.`),
        q(r`$-2x < 10$ có nghiệm $x > k$. Tìm $k$.`, -5, r`Chia $-2$ và đổi chiều: $x > -5$.`),
        q(r`Tìm số nguyên lớn nhất thoả $7 - 2x > -4$.`, 5, r`$-2x > -11$, chia $-2$ và đổi chiều: $x < 5{,}5$. Số nguyên lớn nhất là $5$.`),
        q(r`Có bao nhiêu số nguyên dương $x$ thoả $5x - 3 < 2x + 15$?`, 5, r`$3x < 18$, $x < 6$: $1, 2, 3, 4, 5$.`),
      ]],
      ['Nhiều điều kiện cùng lúc', r`"$x > 1$ **và** $x < 5$": vẽ cả hai lên một trục số, lấy phần bị tô **hai lần**: $(1; 5)$.
"$x < 1$ **hoặc** $x > 5$": lấy mọi phần được tô, viết với dấu $\cup$: $(-\infty; 1) \cup (5; +\infty)$.
Bất phương trình ba vế $-3 \le 2x + 1 < 7$: làm cùng một phép cho cả ba: trừ $1$, chia $2$: $-2 \le x < 3$.`, r`Có bao nhiêu số nguyên thoả cả $x + 3 > 0$ và $2x - 5 \le 4$?`, [r`$x > -3$ và $x \le 4{,}5$.`, r`Phần chung: $(-3; 4{,}5]$.`, r`Số nguyên từ $-2$ đến $4$: $7$ số.`], [
        q(r`Có bao nhiêu số nguyên thoả $x \ge 2$ và $x < 8$?`, 6, r`Lấy $2$, bỏ $8$: các số từ $2$ đến $7$, có $6$ số.`),
        q(r`Có bao nhiêu số nguyên thoả $-1 < 2x + 1 \le 9$?`, 5, r`$-1 < x \le 4$: $0, 1, 2, 3, 4$.`),
        q(r`Có bao nhiêu số nguyên từ $1$ đến $10$ thoả $x < 3$ **hoặc** $x > 7$?`, 5, r`Nhỏ hơn $3$: $1, 2$. Lớn hơn $7$: $8, 9, 10$. Gộp lại $5$ số.`),
        q(r`Có bao nhiêu số nguyên thoả $3x > 6$ và $10 - x \ge 4$?`, 4, r`$x > 2$ và $x \le 6$: $3, 4, 5, 6$.`),
        c(r`$x > 4$ **và** $x < 1$ có tập nghiệm là`, [r`$(1; 4)$`, r`$(-\infty; 1) \cup (4; +\infty)$`, 'Không có số nào', 'Mọi số thực'], 2, r`Không số nào vừa lớn hơn $4$ vừa nhỏ hơn $1$.`),
      ]],
      ['Bậc hai: xét dấu bằng hai nghiệm', r`$(x - 1)(x - 4) < 0$: tích âm khi hai thừa số **trái dấu**. Thử một số ở từng vùng:
- $x = 0$: $(-1)(-4) = 4 > 0$
- $x = 2$: $1 \cdot (-2) = -2 < 0$
- $x = 5$: $4 \cdot 1 = 4 > 0$
Vậy tích âm đúng ở **giữa** hai nghiệm: $1 < x < 4$.
Quy tắc: tìm hai nghiệm, thử một số ở giữa. Không cần thuộc lòng.`, r`Giải $x^2 - 2x - 3 \ge 0$.`, [r`$(x - 3)(x + 1) = 0$ có nghiệm $-1$ và $3$.`, r`Thử $x = 0$ ở giữa: $-3 < 0$, không đạt. Vậy lấy phía ngoài.`, r`$x \le -1$ hoặc $x \ge 3$.`], [
        q(r`Có bao nhiêu số nguyên thoả $(x - 2)(x - 7) \le 0$?`, 6, r`Tích không dương khi $x$ ở giữa hai nghiệm, kể cả nghiệm: $2 \le x \le 7$, có $6$ số.`),
        q(r`Có bao nhiêu số nguyên thoả $(x + 3)(x - 1) < 0$?`, 3, r`$-3 < x < 1$: $-2, -1, 0$.`),
        q(r`Có bao nhiêu số nguyên thoả $x^2 \le 16$?`, 9, r`$x^2 - 16 \le 0$, hai nghiệm $\pm 4$, lấy ở giữa: $-4 \le x \le 4$, có $9$ số.`, { trap: r`Không phải chỉ $x \le 4$: số $-10$ có bình phương $100$.` }),
        q(r`Có bao nhiêu số nguyên thoả $x^2 - 6x + 5 < 0$?`, 3, r`$(x - 1)(x - 5) < 0$ khi $1 < x < 5$: các số $2, 3, 4$.`),
        c(r`$x^2 + 1 > 0$ đúng khi`, [r`$x > -1$`, r`$x > 1$ hoặc $x < -1$`, r`$x \ne 0$`, 'Với mọi số thực x'], 3, r`$x^2 \ge 0$ nên $x^2 + 1 \ge 1 > 0$ luôn đúng.`),
      ]],
    ],
    review: [
      q(r`Tìm số nguyên lớn nhất thoả $3(x - 1) < x + 8$.`, 5, r`$3x - 3 < x + 8$, $2x < 11$, $x < 5{,}5$. Số nguyên lớn nhất là $5$.`),
      q(r`Có bao nhiêu số nguyên thoả $-7 \le 3x - 1 \le 8$?`, 6, r`Cộng $1$ cả ba vế: $-6 \le 3x \le 9$. Chia $3$: $-2 \le x \le 3$, có $6$ số.`),
      q(r`Có bao nhiêu số nguyên thoả $x^2 - 3x - 10 \le 0$?`, 8, r`$(x - 5)(x + 2) \le 0$: từ $-2$ đến $5$.`),
      q(r`Thuê xe: $200$ nghìn và $8$ nghìn mỗi km. Có $500$ nghìn thì đi được nhiều nhất bao nhiêu km (số nguyên)?`, 37, r`$200 + 8x \le 500$, $x \le 37{,}5$.`),
      q(r`Có bao nhiêu số nguyên $x$ để $\sqrt{x - 2}$ và $\sqrt{9 - x}$ cùng có nghĩa?`, 8, r`Cần $x - 2 \ge 0$ và $9 - x \ge 0$, tức $2 \le x \le 9$. Có $8$ số.`),
      c(r`Từ $-4x \le 8$ suy ra`, [r`$x \le -2$`, r`$x \ge -2$`, r`$x \le 2$`, r`$x \ge 2$`], 1, r`Chia hai vế cho $-4$ là số âm nên phải đổi chiều: $x \ge -2$.`),
    ],
  },
};

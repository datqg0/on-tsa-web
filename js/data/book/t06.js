// Giáo trình T06: Tổ hợp, Xác suất & Thống kê
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf, dr } = forModule('t06');

export default {
  1: {
    theory: [
      ['Cộng khi chia trường hợp, nhân khi làm tiếp', r`Làm **việc này hoặc việc kia** (không làm cả hai) thì cộng số cách. Làm **việc này rồi việc kia** thì nhân. Trước khi viết phép tính, nói thành lời các bước chọn; mỗi chữ "rồi" là một dấu nhân.`],
      ['Hoán vị, chỉnh hợp, tổ hợp', r`Xếp $n$ vật khác nhau thành hàng: $n! = n(n - 1)\cdots 1$, vì chỗ đầu có $n$ cách, chỗ sau còn $n - 1$...
Chọn $k$ vật **có thứ tự**: $A_n^k = \dfrac{n!}{(n - k)!}$. Chọn $k$ vật **không thứ tự**: mỗi nhóm $k$ vật bị đếm $k!$ lần trong $A_n^k$, nên $C_n^k = \dfrac{A_n^k}{k!}$.
Câu hỏi để phân biệt: đổi chỗ hai người được chọn thì có thành kết quả khác không?`],
      ['Ràng buộc: xử lý chỗ khó trước', r`- **Phải đứng cạnh nhau**: buộc lại thành một khối, xếp khối với các vật còn lại, rồi hoán vị trong khối.
- **Không được đứng cạnh nhau**: xếp những vật tự do trước, tạo ra các khe, chèn vật bị cấm vào các khe khác nhau.
- **Số tự nhiên có $k$ chữ số**: chọn chữ số đầu trước vì khác $0$, hoặc chọn chữ số cuối trước nếu đòi chẵn.
- **Có ít nhất một**: đếm tất cả rồi trừ số cách không có cái nào.`],
      ['Đường đi trên lưới', r`Đi từ góc dưới trái đến góc trên phải, chỉ sang phải hoặc lên trên, cần $m$ bước phải và $n$ bước lên. Đường đi được quyết định bởi việc chọn vị trí của $m$ bước phải trong $m + n$ bước: $C_{m+n}^m$.
Phải đi qua điểm $P$ thì nhân số đường đến $P$ với số đường từ $P$. Phải tránh $P$ thì lấy tất cả trừ đi số đường qua $P$.`],
      ['Hai cách đếm trùng và cách tránh', r`Đếm trùng hay xảy ra khi "chọn trước một cái cho đủ điều kiện, rồi chọn thêm tuỳ ý". Ví dụ chọn $3$ bạn có ít nhất $1$ nữ mà lấy $1$ nữ trước rồi chọn $2$ bạn bất kì: nhóm có hai nữ bị đếm hai lần. Chia trường hợp theo **đúng** bao nhiêu nữ, hoặc dùng phần bù.
Bù trừ hai tập: $|A \cup B| = |A| + |B| - |A \cap B|$.`],
    ],
    types: [
      ['Lập số thoả điều kiện', 'Chọn vị trí bị ràng buộc nhiều nhất trước.', r`Từ các chữ số $0, 1, 2, 3, 4, 5$ lập được bao nhiêu số chẵn có $3$ chữ số khác nhau?`, [r`Chữ số cuối là $0$: hai chữ số đầu có $5 \cdot 4 = 20$ cách.`, r`Chữ số cuối là $2$ hoặc $4$: $2$ cách; chữ số đầu khác $0$ và khác chữ số cuối: $4$ cách; chữ số giữa: $4$ cách. Có $32$ số.`, r`Tổng $52$ số.`]],
      ['Xếp hàng có ràng buộc', 'Cạnh nhau thì buộc khối, không cạnh nhau thì chèn khe.', r`Xếp $4$ nam và $3$ nữ thành hàng ngang sao cho không có hai nữ nào đứng cạnh nhau. Có bao nhiêu cách?`, [r`Xếp $4$ nam: $4! = 24$ cách, tạo $5$ khe (kể cả hai đầu).`, r`Chọn $3$ khe có thứ tự cho $3$ nữ: $A_5^3 = 60$.`, r`$24 \cdot 60 = 1440$ cách.`]],
      ['Chọn nhóm có điều kiện', 'Phần bù hoặc chia theo số lượng chính xác.', r`Tổ có $6$ nam, $4$ nữ. Chọn $4$ bạn có cả nam và nữ. Có bao nhiêu cách?`, [r`Tất cả: $C_{10}^4 = 210$.`, r`Toàn nam: $C_6^4 = 15$. Toàn nữ: $C_4^4 = 1$.`, r`$210 - 16 = 194$ cách.`]],
    ],
    ex: [
      nu(1, r`Một thực đơn có $4$ món chính, $3$ món canh, $5$ món tráng miệng. Chọn mỗi loại một món, có bao nhiêu cách?`, 60, '60', r`$4 \cdot 3 \cdot 5 = 60$.`),
      nu(1, r`Lớp có $12$ bạn trong đội văn nghệ. Chọn $1$ đội trưởng và $1$ đội phó, có bao nhiêu cách?`, 132, '132', r`Hai chức khác nhau nên có thứ tự: $12 \cdot 11 = 132$.`, { trap: r`$C_{12}^2 = 66$ coi hai chức như nhau.` }),
      nu(1, r`Trên lưới ô vuông, đi từ $(0; 0)$ đến $(4; 3)$ chỉ sang phải hoặc lên trên. Có bao nhiêu đường đi?`, 35, '35', r`$C_7^3 = 35$.`),
      nu(2, r`Trên lưới đi từ $(0; 0)$ đến $(5; 4)$ chỉ sang phải hoặc lên trên, đường tại điểm $(2; 2)$ bị rào. Có bao nhiêu đường đi hợp lệ?`, 66, '66', r`Tất cả: $C_9^4 = 126$. Qua $(2; 2)$: $C_4^2 \cdot C_5^2 = 6 \cdot 10 = 60$. Còn $66$.`),
      nu(2, r`Xếp $5$ quyển sách Toán khác nhau và $2$ quyển Lý khác nhau lên một hàng sao cho hai quyển Lý cạnh nhau. Có bao nhiêu cách?`, 1440, '1440', r`Buộc hai quyển Lý thành một khối: xếp $6$ vật được $6! = 720$, đổi chỗ trong khối $2$ cách. $1440$.`),
      nu(2, r`Có bao nhiêu số tự nhiên có $4$ chữ số khác nhau và chia hết cho $5$?`, 952, '952', r`Tận cùng $0$: $9 \cdot 8 \cdot 7 = 504$. Tận cùng $5$: chữ số đầu $8$ cách, hai chữ số giữa $8 \cdot 7$: $448$. Tổng $952$.`, { trap: r`Quên rằng khi tận cùng là $5$ thì chữ số đầu vẫn không được là $0$.` }),
      nu(3, r`Có bao nhiêu mật khẩu dài $5$ kí tự từ ba chữ $A, B, C$ sao cho hai kí tự cạnh nhau khác nhau và kí tự đầu khác kí tự cuối?`, 30, '30', r`Gọi $a_n$ là số chuỗi dài $n$ có kề nhau khác nhau và đầu khác cuối. Tổng số chuỗi kề nhau khác nhau là $3 \cdot 2^{n-1}$.
Chuỗi có đầu trùng cuối dài $n$: bỏ kí tự cuối được chuỗi dài $n - 1$ có đầu khác cuối. Vậy $a_n = 3 \cdot 2^{n-1} - a_{n-1}$.
$a_2 = 6$, $a_3 = 12 - 6 = 6$, $a_4 = 24 - 6 = 18$, $a_5 = 48 - 18 = 30$.`, { hint: r`Nếu kí tự đầu trùng kí tự cuối, bỏ kí tự cuối đi thì còn chuỗi loại nào?` }),
      nu(3, r`Chia $10$ quyển vở giống nhau cho $3$ bạn, mỗi bạn được ít nhất $1$ quyển. Có bao nhiêu cách?`, 36, '36', r`Xếp $10$ quyển thành hàng, có $9$ khe. Đặt $2$ vách ngăn vào $2$ khe khác nhau: $C_9^2 = 36$.`, { hint: r`Chia một hàng $10$ quyển thành $3$ đoạn cần mấy vách ngăn?`, trap: r`Vở giống nhau nên không dùng $3^{10}$.` }),
    ],
  },
  2: {
    theory: [
      ['Xác suất là phần thuận lợi trên tất cả', r`Khi mọi kết quả có khả năng như nhau, $P(A) = \dfrac{n(A)}{n(\Omega)}$. Điều quan trọng là tử và mẫu phải **đếm cùng một kiểu**: đã tính có thứ tự ở mẫu thì tử cũng phải có thứ tự.`],
      ['Biến cố đối', r`$P(\overline{A}) = 1 - P(A)$. "Có ít nhất một" thường khó đếm, còn "không có cái nào" thì dễ. Gặp "ít nhất một", thử phần bù trước.`],
      ['Độc lập và nhân xác suất', r`Hai biến cố độc lập khi việc này xảy ra không làm thay đổi khả năng của việc kia. Khi đó $P(A \cap B) = P(A) \cdot P(B)$.
Hai người bắn độc lập, trúng $0{,}8$ và $0{,}7$: cả hai trượt là $0{,}2 \cdot 0{,}3 = 0{,}06$, có ít nhất một người trúng là $0{,}94$.
Không độc lập với **xung khắc**: hai biến cố xung khắc (không thể cùng xảy ra) thì $P(A \cup B) = P(A) + P(B)$.`],
      ['Xác suất có điều kiện: thu nhỏ thế giới', r`$P(A \mid B)$ là xác suất của $A$ khi **đã biết** $B$ xảy ra. Chỉ còn xét trong $B$, nên
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
Đọc bảng số liệu: $P(A \mid B)$ lấy mẫu số là tổng của hàng hoặc cột $B$, không phải tổng cả bảng.`],
      ['Bayes bằng cách tưởng tượng 1000 người', r`Đừng thuộc công thức. Tưởng tượng $1000$ (hoặc $10\,000$) người, chia nhánh theo từng tỉ lệ, rồi đếm. Ví dụ bệnh có tỉ lệ $1\%$, máy phát hiện $90\%$ người bệnh, báo nhầm $5\%$ người khoẻ. Trong $1000$ người: $10$ bệnh, $9$ báo dương; $990$ khoẻ, khoảng $49{,}5$ báo nhầm. Trong số dương, tỉ lệ thật sự bệnh là $\dfrac{9}{58{,}5} \approx 15\%$.
Tỉ lệ nền thấp thì phần lớn báo dương là nhầm.`],
    ],
    types: [
      ['Xác suất rút không hoàn lại', 'Dùng tổ hợp cả tử và mẫu.', r`Hộp có $5$ bi đỏ, $4$ bi xanh, $3$ bi vàng. Lấy ngẫu nhiên $3$ bi. Tính xác suất ba bi khác màu.`, [r`Mẫu: $C_{12}^3 = 220$.`, r`Tử: $5 \cdot 4 \cdot 3 = 60$.`, r`$P = \dfrac{60}{220} = \dfrac{3}{11}$.`]],
      ['Bảng hai chiều', 'Khoanh đúng hàng hoặc cột đã biết trước.', r`Khảo sát $200$ học sinh: $120$ nam trong đó $72$ thích bóng đá; $80$ nữ trong đó $24$ thích bóng đá. Chọn ngẫu nhiên một em **thích bóng đá**, xác suất em đó là nữ bằng bao nhiêu?`, [r`Tổng số em thích bóng đá: $72 + 24 = 96$.`, r`Trong đó nữ: $24$.`, r`$P = \dfrac{24}{96} = \dfrac{1}{4}$.`]],
      ['Bayes', 'Tưởng tượng một số lớn, chia nhánh, đếm.', r`Nhà máy có dây chuyền I làm $60\%$ sản phẩm, lỗi $2\%$; dây chuyền II làm $40\%$, lỗi $5\%$. Lấy một sản phẩm thấy lỗi. Xác suất nó từ dây chuyền II là bao nhiêu?`, [r`Tưởng tượng $1000$ sản phẩm: dây I có $600$, lỗi $12$; dây II có $400$, lỗi $20$.`, r`Tổng lỗi $32$, trong đó $20$ từ dây II.`, r`$P = \dfrac{20}{32} = \dfrac{5}{8}$.`]],
    ],
    ex: [
      nu(1, r`Gieo hai con xúc xắc cân đối. Xác suất để tổng số chấm bằng $8$ là bao nhiêu? (Nhập phân số.)`, 5 / 36, '5/36', r`Các cặp $(2;6),(3;5),(4;4),(5;3),(6;2)$: $5$ trên $36$.`, { trap: r`Đếm $(2;6)$ và $(6;2)$ là một thì tử và mẫu không cùng kiểu.` }),
      nu(1, r`Hai máy độc lập có xác suất hỏng trong ngày là $0{,}1$ và $0{,}2$. Xác suất cả hai cùng chạy tốt là bao nhiêu?`, 0.72, '0,72', r`$0{,}9 \cdot 0{,}8 = 0{,}72$.`),
      nu(1, r`Gieo một đồng xu cân đối $4$ lần. Xác suất có ít nhất một mặt ngửa là bao nhiêu? (Nhập phân số.)`, 15 / 16, '15/16', r`Không có ngửa: $\left(\dfrac{1}{2}\right)^4 = \dfrac{1}{16}$. Phần bù $\dfrac{15}{16}$.`),
      nu(2, r`Hộp có $6$ bóng tốt và $4$ bóng hỏng. Lấy lần lượt hai bóng không hoàn lại. Biết bóng đầu hỏng, xác suất bóng thứ hai cũng hỏng là bao nhiêu? (Nhập phân số.)`, 1 / 3, '1/3', r`Còn $9$ bóng, trong đó $3$ hỏng: $\dfrac{3}{9} = \dfrac{1}{3}$.`),
      nu(2, r`Cho $P(A) = 0{,}5$, $P(B) = 0{,}4$, $P(A \cup B) = 0{,}7$. Tính $P(A \mid B)$.`, 0.5, '0,5', r`$P(A \cap B) = 0{,}5 + 0{,}4 - 0{,}7 = 0{,}2$. $P(A \mid B) = \dfrac{0{,}2}{0{,}4} = 0{,}5$. Bằng $P(A)$, nên hai biến cố độc lập.`),
      nu(2, r`Chọn ngẫu nhiên $3$ học sinh từ $7$ nam và $3$ nữ. Xác suất có đúng $1$ nữ là bao nhiêu? (Nhập phân số.)`, 21 / 40, '21/40', r`$\dfrac{3 \cdot C_7^2}{C_{10}^3} = \dfrac{63}{120} = \dfrac{21}{40}$.`),
      nu(3, r`Một bộ lọc thư rác: $30\%$ thư đến là rác, bộ lọc chặn đúng $90\%$ thư rác và chặn nhầm $4\%$ thư thường. Trong số thư bị chặn, tỉ lệ thư thường là bao nhiêu phần trăm? Làm tròn đến một chữ số thập phân.`, 9.4, '9,4', r`Tưởng tượng $1000$ thư: $300$ rác, chặn $270$; $700$ thường, chặn nhầm $28$. Tỉ lệ thư thường trong số bị chặn: $\dfrac{28}{298} \approx 9{,}4\%$.`, { tol: 0.05, hint: r`Chia $1000$ thư thành hai nhóm rồi đếm số thư bị chặn.` }),
      nu(3, r`An và Bình thi đấu, mỗi ván An thắng với xác suất $\dfrac{2}{3}$, không có hoà. Ai thắng trước $2$ ván thì thắng chung cuộc. Xác suất An thắng chung cuộc là bao nhiêu? (Nhập phân số.)`, 20 / 27, '20/27', r`An thắng $2-0$: $\dfrac{4}{9}$. An thắng $2-1$: thua một trong hai ván đầu rồi thắng ván ba: $2 \cdot \dfrac{2}{3} \cdot \dfrac{1}{3} \cdot \dfrac{2}{3} = \dfrac{8}{27}$. Tổng $\dfrac{12}{27} + \dfrac{8}{27} = \dfrac{20}{27}$.`, { hint: r`Trận kết thúc sau $2$ hoặc $3$ ván. Ván cuối phải do An thắng.` }),
    ],
  },
  3: {
    theory: [
      ['Ba số đo trung tâm', r`**Trung bình** $\overline{x} = \dfrac{\text{tổng}}{n}$: chịu ảnh hưởng của số quá lớn hoặc quá nhỏ. **Trung vị**: số đứng giữa khi đã sắp thứ tự, ít bị ảnh hưởng. **Mốt**: giá trị xuất hiện nhiều nhất.
Lương $10, 10, 11, 12, 100$ triệu: trung bình $28{,}6$, trung vị $11$. Trung vị mô tả người điển hình đúng hơn.`],
      ['Trung vị và tứ phân vị', r`Sắp tăng dần trước. $n$ lẻ thì trung vị ở vị trí $\dfrac{n + 1}{2}$; $n$ chẵn thì là trung bình của hai số giữa.
$Q_1$ là trung vị của nửa dưới, $Q_3$ là trung vị của nửa trên (khi $n$ lẻ, không tính số giữa). Khoảng tứ phân vị $\Delta_Q = Q_3 - Q_1$.
Giá trị nhỏ hơn $Q_1 - 1{,}5\Delta_Q$ hoặc lớn hơn $Q_3 + 1{,}5\Delta_Q$ được coi là ngoại lệ.`],
      ['Phương sai và độ lệch chuẩn', r`$s^2 = \dfrac{(x_1 - \overline{x})^2 + \dots + (x_n - \overline{x})^2}{n} = \overline{x^2} - (\overline{x})^2$. Độ lệch chuẩn $s$ cùng đơn vị với số liệu, đo mức phân tán.
Công thức thứ hai tiện khi tính: trung bình của bình phương trừ bình phương của trung bình.`],
      ['Cộng, nhân cả dãy số', r`Cộng $c$ vào mọi số: trung bình tăng $c$, độ lệch chuẩn **không đổi** (cả dãy dịch đi, khoảng cách giữ nguyên).
Nhân mọi số với $k$: trung bình nhân $k$, độ lệch chuẩn nhân $|k|$, phương sai nhân $k^2$.`],
      ['Mẫu số liệu ghép nhóm', r`Coi mọi số trong nhóm bằng trung điểm nhóm để tính trung bình. Trung vị của nhóm $[a; a + h)$ chứa vị trí $\dfrac{n}{2}$:
$$M_e = a + \frac{\frac{n}{2} - F}{f} \cdot h,$$
$F$ là số phần tử ở các nhóm trước, $f$ là tần số nhóm đó. Ý nghĩa: đi vào nhóm đúng tỉ lệ số phần tử còn thiếu.`],
    ],
    types: [
      ['Thêm, bớt một số liệu', 'Dùng tổng, đừng lấy trung bình của trung bình.', r`Trung bình cân nặng của $9$ bạn là $48\text{ kg}$. Thêm một bạn thì trung bình là $49\text{ kg}$. Bạn đó nặng bao nhiêu?`, [r`Tổng cũ $9 \cdot 48 = 432$. Tổng mới $10 \cdot 49 = 490$.`, r`Bạn mới nặng $490 - 432 = 58\text{ kg}$.`]],
      ['Tính độ lệch chuẩn', 'Trung bình, độ lệch từng số, bình phương, trung bình, căn.', r`Tính độ lệch chuẩn của $4, 6, 8, 10, 12$.`, [r`Trung bình $8$. Độ lệch: $-4, -2, 0, 2, 4$.`, r`Bình phương: $16, 4, 0, 4, 16$, trung bình $8$.`, r`$s = \sqrt{8} = 2\sqrt{2}$.`]],
      ['Trung vị ghép nhóm', 'Tìm nhóm chứa vị trí n/2, đi vào nhóm theo tỉ lệ.', r`Thời gian tự học của $40$ em: $[0; 20)$ có $6$ em, $[20; 40)$ có $10$ em, $[40; 60)$ có $16$ em, $[60; 80)$ có $8$ em. Tính trung vị.`, [r`Vị trí $\dfrac{40}{2} = 20$. Hai nhóm đầu có $16$ em, nên trung vị ở nhóm $[40; 60)$.`, r`$M_e = 40 + \dfrac{20 - 16}{16} \cdot 20 = 45$ phút.`]],
    ],
    ex: [
      nu(1, r`Trung vị của dãy $7, 3, 9, 4, 12, 5$ là bao nhiêu?`, 6, '6', r`Sắp lại: $3, 4, 5, 7, 9, 12$. Hai số giữa $5$ và $7$, trung bình $6$.`, { trap: r`Chưa sắp thứ tự sẽ lấy hai số giữa là $9$ và $4$.` }),
      nu(1, r`Dãy số có phương sai $9$. Nhân mọi số với $2$ rồi cộng $5$, độ lệch chuẩn mới bằng bao nhiêu?`, 6, '6', r`Độ lệch chuẩn cũ $3$, nhân $2$ thành $6$. Cộng $5$ không ảnh hưởng.`),
      nu(1, r`Bốn bài đầu An được trung bình $7{,}5$. Bài thứ năm phải được bao nhiêu điểm để trung bình cả năm bài là $8$?`, 10, '10', r`$5 \cdot 8 - 4 \cdot 7{,}5 = 40 - 30 = 10$.`),
      nu(2, r`Bảng điểm một lớp: điểm $6$ có $5$ em, điểm $7$ có $x$ em, điểm $8$ có $10$ em, điểm $9$ có $5$ em. Trung bình $7{,}6$. Tính $x$.`, 5, '5', r`$30 + 7x + 80 + 45 = 7{,}6(20 + x) \Leftrightarrow 155 + 7x = 152 + 7{,}6x \Leftrightarrow 0{,}6x = 3 \Leftrightarrow x = 5$.`),
      nu(2, r`Khoảng tứ phân vị của $2, 4, 5, 7, 8, 9, 12, 15$ bằng bao nhiêu?`, 6, '6', r`Nửa dưới $2, 4, 5, 7$: $Q_1 = 4{,}5$. Nửa trên $8, 9, 12, 15$: $Q_3 = 10{,}5$. $\Delta_Q = 6$.`),
      nu(2, r`Chiều cao của $50$ em ghép nhóm: $[150; 155)$ có $8$, $[155; 160)$ có $15$, $[160; 165)$ có $20$, $[165; 170)$ có $7$. Trung vị bằng bao nhiêu xentimét? (Số thập phân.)`, 160.5, '160,5', r`Vị trí $25$. Trước đó $23$ em. $M_e = 160 + \dfrac{25 - 23}{20} \cdot 5 = 160{,}5$.`),
      nu(3, r`Nhóm I có $10$ số, trung bình $6$, phương sai $4$. Nhóm II có $10$ số, trung bình $10$, phương sai $4$. Gộp lại, phương sai của $20$ số bằng bao nhiêu?`, 8, '8', r`Trung bình chung $8$. $\overline{x^2}$ của nhóm I là $4 + 36 = 40$, của nhóm II là $4 + 100 = 104$. Trung bình cả hai $72$. Phương sai $72 - 64 = 8$.`, { hint: r`Dùng $s^2 = \overline{x^2} - (\overline{x})^2$ để tìm trung bình của bình phương từng nhóm.`, trap: r`Trả lời $4$: hai nhóm cách xa nhau nên gộp lại phân tán hơn.` }),
      mu(3, r`Một lớp có $5$ điểm kiểm tra: $4, 7, 7, 8, 9$. Thầy phát hiện điểm $4$ chép nhầm, đúng ra là $9$. Sau khi sửa, những đại lượng nào **tăng**?`, ['Trung bình', 'Trung vị', 'Khoảng biến thiên', 'Độ lệch chuẩn'], [0, 1], r`Dãy mới: $7, 7, 8, 9, 9$. Trung bình từ $7$ lên $8$. Trung vị từ $7$ lên $8$. Khoảng biến thiên từ $9 - 4 = 5$ xuống $9 - 7 = 2$. Độ lệch chuẩn giảm vì điểm $4$ xa nhất đã mất.`, { hint: r`Viết lại dãy sau khi sửa, sắp thứ tự, rồi tính từng đại lượng.` }),
    ],
  },
};

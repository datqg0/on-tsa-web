// Lấy gốc 1: Số và phép tính
import { c, q, t } from './kit.js';

const r = String.raw;

export default {
  1: {
    summary: 'Cộng, trừ, nhân, chia với số âm và làm đúng thứ tự. Đây là chỗ mất điểm nhiều nhất dù em hiểu bài.',
    remember: [r`Cộng số âm là đi lùi. Trừ số âm là đi tới: $a - (-b) = a + b$.`, r`Nhân, chia: cùng dấu ra dương, khác dấu ra âm.`, r`Thứ tự: ngoặc, luỹ thừa, nhân chia, cộng trừ. Cùng bậc thì từ trái sang phải.`, r`$-3^2 = -9$ nhưng $(-3)^2 = 9$.`],
    steps: [
      ['Cộng là đi trên trục số', r`Đứng ở một số trên trục. Cộng số dương thì bước sang **phải**, cộng số âm thì bước sang **trái**.
$-3 + 5$: đứng ở $-3$, bước phải $5$ bước, tới $2$.
Hai số cùng âm thì cộng phần số rồi giữ dấu trừ: $-4 + (-6) = -10$, giống như nợ $4$ rồi nợ thêm $6$.`, r`Tính $-7 + 4$.`, [r`Đứng ở $-7$.`, r`Bước sang phải $4$ bước: $-6, -5, -4, -3$.`, r`$-7 + 4 = -3$. Nợ $7$, trả được $4$, còn nợ $3$.`], [
        t('-3 + 8', 5, r`Từ $-3$ bước phải $8$ bước: tới $5$.`),
        t('-9 + 2', -7, r`Nợ $9$, trả $2$, còn nợ $7$.`),
        t('6 + (-10)', -4, r`Từ $6$ bước trái $10$ bước: tới $-4$.`),
        t('-5 + (-8)', -13, r`Nợ $5$ rồi nợ thêm $8$: nợ $13$.`),
        t('-12 + 12', 0, r`Nợ $12$, trả đủ $12$: hết nợ. Hai số đối nhau cộng lại bằng $0$.`),
      ], { kind: 'axis', from: -5, to: 5, hop: [-3, 2] }],
      ['Trừ là cộng với số đối', r`Mọi phép trừ đều đổi được thành phép cộng: $a - b = a + (-b)$. Đổi xong thì làm như bước 1.
Trừ một số âm: $5 - (-3) = 5 + 3 = 8$. Hiểu thế này: ai đó xoá cho em món nợ $3$, em giàu lên $3$.
Mẹo viết: gặp hai dấu trừ đứng liền nhau $-(-$ thì đổi thành dấu cộng.`, r`Tính $-4 - (-9)$.`, [r`Hai dấu trừ liền nhau đổi thành cộng: $-4 + 9$.`, r`Từ $-4$ bước phải $9$ bước.`, r`Kết quả $5$.`], [
        t('3 - 10', -7, r`Đổi trừ thành cộng số đối: $3 + (-10)$. Có $3$ mà phải trả $10$, còn nợ $7$, tức $-7$.`),
        t('7 - (-2)', 9, r`Hai dấu trừ liền nhau đổi thành cộng: $7 + 2 = 9$.`),
        t('-6 - 5', -11, r`$-6 + (-5) = -11$. Đã nợ $6$ lại nợ thêm $5$.`),
        t('-8 - (-8)', 0, r`Đổi thành $-8 + 8 = 0$. Số nào trừ chính nó cũng bằng $0$.`),
        q(r`Buổi sáng $-3°C$, buổi trưa $6°C$. Nhiệt độ tăng bao nhiêu độ?`, 9, r`Lấy sau trừ trước: $6 - (-3) = 6 + 3 = 9$.`),
      ]],
      ['Nhân, chia: chỉ cần nhớ dấu', r`Tính phần số như bình thường, rồi xét dấu:
- **Cùng dấu** (cùng dương hoặc cùng âm) thì kết quả dương.
- **Khác dấu** thì kết quả âm.
Có nhiều thừa số thì đếm số dấu trừ: **chẵn** dấu trừ thì dương, **lẻ** dấu trừ thì âm.
Cẩn thận: quy tắc này chỉ cho nhân và chia. $-3 + (-4)$ vẫn là $-7$, không phải $7$.`, r`Tính $(-2) \cdot 3 \cdot (-5)$.`, [r`Phần số: $2 \cdot 3 \cdot 5 = 30$.`, r`Có hai dấu trừ, là số chẵn, nên kết quả dương.`, r`Bằng $30$.`], [
        t(r`(-6) \cdot 7`, -42, r`$6 \cdot 7 = 42$, khác dấu nên âm.`),
        t(r`(-8) \cdot (-5)`, 40, r`$8 \cdot 5 = 40$, cùng dấu nên dương.`),
        t(r`36 : (-9)`, -4, r`$36 : 9 = 4$, khác dấu nên âm.`),
        t(r`(-1) \cdot (-1) \cdot (-1)`, -1, r`Ba dấu trừ, là số lẻ, nên âm.`),
        t(r`(-2) \cdot (-3) \cdot (-4)`, -24, r`$2 \cdot 3 \cdot 4 = 24$, ba dấu trừ nên âm.`),
      ]],
      ['Thứ tự phép tính', r`Làm theo thứ tự: **ngoặc**, rồi **luỹ thừa**, rồi **nhân chia**, cuối cùng **cộng trừ**. Các phép cùng bậc thì làm từ trái sang phải.
Mỗi dòng chỉ làm **một** phép, viết lại cả dòng. Chậm nhưng không sai.
Dấu trừ và luỹ thừa: $(-3)^2 = (-3) \cdot (-3) = 9$. Còn $-3^2$ là bình phương $3$ trước rồi mới đặt dấu trừ: $-9$.`, r`Tính $10 - 2 \cdot (3 - 7)$.`, [r`Trong ngoặc trước: $3 - 7 = -4$. Còn $10 - 2 \cdot (-4)$.`, r`Nhân: $2 \cdot (-4) = -8$. Còn $10 - (-8)$.`, r`$10 + 8 = 18$.`], [
        t(r`5 + 3 \cdot 4`, 17, r`Nhân trước: $3 \cdot 4 = 12$, rồi $5 + 12 = 17$.`, { trap: r`$32$ là do cộng $5 + 3$ trước.` }),
        t(r`20 - 12 : 4 - 1`, 16, r`$12 : 4 = 3$. $20 - 3 - 1 = 16$.`),
        t('-5^2', -25, r`Bình phương trước: $25$, rồi đặt dấu trừ.`, { trap: r`$(-5)^2$ mới bằng $25$.` }),
        t(r`(-4)^2 - 3 \cdot (-2)`, 22, r`$16 - (-6) = 16 + 6 = 22$.`),
        t(r`24 : 6 \cdot 2`, 8, r`Cùng bậc thì từ trái sang: $24 : 6 = 4$, $4 \cdot 2 = 8$.`, { trap: r`Làm $6 \cdot 2 = 12$ trước sẽ ra $2$.` }),
      ]],
    ],
    review: [
      t('-15 + 6 - 4', -13, r`Từ trái sang: $-15 + 6 = -9$, $-9 - 4 = -13$.`),
      t(r`8 - (-3) \cdot 2`, 14, r`$(-3) \cdot 2 = -6$. $8 - (-6) = 14$.`),
      t(r`(-2)^3`, -8, r`Ba thừa số âm nên kết quả âm: $-8$.`),
      t(r`[4 - (-6)] : (-5)`, -2, r`Trong ngoặc $4 + 6 = 10$. $10 : (-5) = -2$.`),
      q(r`Thay $x = -2$ vào biểu thức $x^2 - 3x$ rồi tính.`, 10, r`$(-2)^2 - 3 \cdot (-2) = 4 + 6 = 10$.`, { hint: r`Khi thay số âm, luôn đặt nó trong ngoặc.` }),
      c('Kết quả nào là số **dương**?', [r`$-7 + 5$`, r`$(-7) \cdot 5$`, r`$-7^2$`, r`$-7 - (-9)$`], 3, r`$-7 - (-9) = -7 + 9 = 2$. Ba kết quả kia đều âm.`),
    ],
  },
  2: {
    summary: 'Hiểu phân số là gì rồi mới cộng, trừ, nhân, chia. Nắm chắc bài này thì phương trình và xác suất nhẹ đi một nửa.',
    remember: [r`Nhân cả tử và mẫu với cùng một số (khác $0$) thì phân số không đổi.`, r`Cộng, trừ: quy đồng mẫu rồi cộng, trừ **tử**, giữ nguyên mẫu.`, r`Nhân: tử nhân tử, mẫu nhân mẫu. Chia: nhân với phân số lật ngược.`, r`"$\frac{a}{b}$ **của** một số" nghĩa là nhân.`],
    steps: [
      ['Phân số là chia phần', r`$\dfrac{3}{4}$ nghĩa là chia một cái bánh thành $4$ phần **bằng nhau** rồi lấy $3$ phần. Nó cũng chính là phép chia $3 : 4 = 0{,}75$.
Cắt mỗi phần làm đôi thì có $8$ phần nhỏ, và ta đang giữ $6$ phần: $\dfrac{3}{4} = \dfrac{6}{8}$. Lượng bánh không đổi.
Vì vậy ta được nhân, hoặc chia, cả tử và mẫu cho cùng một số. **Rút gọn** là chia cả hai cho ước chung, đến khi không chia được nữa.`, r`Rút gọn $\dfrac{18}{24}$.`, [r`Cả hai chia hết cho $2$: $\dfrac{9}{12}$.`, r`Cả hai chia hết cho $3$: $\dfrac{3}{4}$.`, r`$3$ và $4$ không còn ước chung nào ngoài $1$. Xong.`], [
        q(r`Tìm số còn thiếu: $\dfrac{2}{5} = \dfrac{?}{20}$.`, 8, r`Mẫu nhân $4$ nên tử cũng nhân $4$: $2 \cdot 4 = 8$.`),
        q(r`Rút gọn $\dfrac{12}{16}$. (Nhập dạng a/b.)`, '3/4', r`Chia cả hai cho $4$: $\dfrac{3}{4}$.`),
        q(r`Rút gọn $\dfrac{35}{50}$.`, '7/10', r`Chia cả hai cho $5$: $\dfrac{7}{10}$.`),
        q(r`Viết $\dfrac{1}{4}$ dưới dạng số thập phân.`, '0,25', r`Phân số là phép chia: $1 : 4 = 0{,}25$. Giống như $1$ đồng chia $4$ người, mỗi người $25$ xu.`),
        c(r`Phân số nào **bằng** $\dfrac{2}{3}$?`, [r`$\dfrac{4}{5}$`, r`$\dfrac{8}{12}$`, r`$\dfrac{6}{8}$`, r`$\dfrac{3}{2}$`], 1, r`Nhân cả tử và mẫu với $4$: $\dfrac{8}{12}$. Cộng cùng một số vào tử và mẫu, như $\dfrac{4}{5}$, thì phân số bị đổi.`),
      ], { kind: 'strip', rows: [[4, 3], [8, 6]] }],
      ['Cộng, trừ: phải cùng cỡ miếng', r`Cộng $\dfrac{1}{5} + \dfrac{2}{5}$: một miếng cộng hai miếng cùng cỡ là ba miếng, $\dfrac{3}{5}$. Mẫu chỉ là **tên cỡ miếng** nên giữ nguyên.
Khác mẫu là khác cỡ miếng, chưa cộng được. Phải cắt lại cho cùng cỡ, gọi là **quy đồng**. Với $\dfrac{1}{2} + \dfrac{1}{3}$: số nhỏ nhất chia hết cho cả $2$ và $3$ là $6$, nên $\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$.`, r`Tính $\dfrac{3}{4} - \dfrac{1}{6}$.`, [r`Mẫu chung: số nhỏ nhất chia hết cho $4$ và $6$ là $12$.`, r`$\dfrac{3}{4} = \dfrac{9}{12}$, $\dfrac{1}{6} = \dfrac{2}{12}$.`, r`$\dfrac{9}{12} - \dfrac{2}{12} = \dfrac{7}{12}$.`], [
        t(r`\dfrac{2}{7} + \dfrac{3}{7}`, '5/7', r`Cùng mẫu: cộng tử, giữ mẫu.`),
        t(r`\dfrac{1}{2} + \dfrac{1}{4}`, '3/4', r`$\dfrac{2}{4} + \dfrac{1}{4} = \dfrac{3}{4}$.`, { trap: r`$\dfrac{2}{6}$ là do cộng cả tử lẫn mẫu.` }),
        t(r`\dfrac{2}{3} - \dfrac{1}{2}`, '1/6', r`$\dfrac{4}{6} - \dfrac{3}{6} = \dfrac{1}{6}$.`),
        t(r`1 - \dfrac{3}{8}`, '5/8', r`$1 = \dfrac{8}{8}$, trừ $\dfrac{3}{8}$ còn $\dfrac{5}{8}$.`),
        t(r`\dfrac{1}{3} - \dfrac{3}{4}`, '-5/12', r`$\dfrac{4}{12} - \dfrac{9}{12} = -\dfrac{5}{12}$.`),
      ]],
      ['Nhân: phần của một phần', r`$\dfrac{1}{2} \cdot \dfrac{1}{3}$ là "một nửa **của** một phần ba". Chia một phần ba làm đôi thì được $\dfrac{1}{6}$. Vì vậy nhân phân số thì tử nhân tử, mẫu nhân mẫu, **không cần quy đồng**.
Nên rút gọn trước khi nhân cho nhẹ: $\dfrac{3}{4} \cdot \dfrac{8}{9}$, gạch $3$ với $9$, gạch $8$ với $4$, còn $\dfrac{1}{1} \cdot \dfrac{2}{3} = \dfrac{2}{3}$.
"$\dfrac{2}{5}$ của $30$" là $\dfrac{2}{5} \cdot 30 = 12$.`, r`Lớp có $40$ em, $\dfrac{3}{8}$ là nữ. Có bao nhiêu em nữ?`, [r`Chữ "của" ngầm ở đây: $\dfrac{3}{8}$ của $40$.`, r`Một phần tám của $40$ là $5$.`, r`Ba phần tám là $3 \cdot 5 = 15$ em.`], [
        t(r`\dfrac{2}{3} \cdot \dfrac{4}{5}`, '8/15', r`$\dfrac{2 \cdot 4}{3 \cdot 5} = \dfrac{8}{15}$.`),
        t(r`\dfrac{3}{5} \cdot 20`, 12, r`$20 : 5 = 4$, $4 \cdot 3 = 12$.`),
        t(r`\dfrac{5}{6} \cdot \dfrac{3}{10}`, '1/4', r`Gạch $5$ với $10$, $3$ với $6$: $\dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{4}$.`),
        t(r`\left(-\dfrac{1}{2}\right) \cdot \dfrac{6}{7}`, '-3/7', r`$\dfrac{6}{14} = \dfrac{3}{7}$, khác dấu nên âm.`),
        q(r`Quyển sách dày $150$ trang, Lan đã đọc $\dfrac{2}{5}$. Lan đã đọc bao nhiêu trang?`, 60, r`Chia $150$ trang thành $5$ phần, mỗi phần $30$ trang. Hai phần là $60$ trang.`),
      ]],
      ['Chia: có bao nhiêu phần vừa trong đó', r`$3 : \dfrac{1}{2}$ hỏi: trong $3$ cái bánh có bao nhiêu nửa cái? Có $6$. Vậy chia cho $\dfrac{1}{2}$ là nhân với $2$.
Tổng quát: chia cho một phân số thì **nhân với phân số lật ngược**. $\dfrac{3}{4} : \dfrac{2}{5} = \dfrac{3}{4} \cdot \dfrac{5}{2} = \dfrac{15}{8}$. Chỉ lật phân số **đứng sau** dấu chia.`, r`Tính $\dfrac{5}{6} : \dfrac{10}{3}$.`, [r`Giữ $\dfrac{5}{6}$, lật $\dfrac{10}{3}$ thành $\dfrac{3}{10}$.`, r`$\dfrac{5}{6} \cdot \dfrac{3}{10}$, rút gọn được $\dfrac{1}{4}$.`], [
        t(r`4 : \dfrac{1}{3}`, 12, r`Mỗi đơn vị có $3$ phần ba, nên $4$ đơn vị có $4 \cdot 3 = 12$ phần.`),
        t(r`\dfrac{2}{3} : \dfrac{4}{9}`, '3/2', r`$\dfrac{2}{3} \cdot \dfrac{9}{4} = \dfrac{18}{12} = \dfrac{3}{2}$.`),
        t(r`\dfrac{3}{5} : 6`, '1/10', r`$6 = \dfrac{6}{1}$, lật thành $\dfrac{1}{6}$: $\dfrac{3}{30} = \dfrac{1}{10}$.`),
        q(r`Có $6$ lít nước, rót vào các chai $\dfrac{3}{4}$ lít. Được bao nhiêu chai đầy?`, 8, r`$6 : \dfrac{3}{4} = 6 \cdot \dfrac{4}{3} = 8$.`),
        q(r`$\dfrac{2}{3}$ của một số bằng $18$. Tìm số đó.`, 27, r`Hai phần là $18$, một phần là $9$, ba phần là $27$. Cũng là $18 : \dfrac{2}{3}$.`),
      ]],
    ],
    review: [
      t(r`\dfrac{1}{2} + \dfrac{2}{3} - \dfrac{1}{6}`, 1, r`$\dfrac{3}{6} + \dfrac{4}{6} - \dfrac{1}{6} = \dfrac{6}{6} = 1$.`),
      t(r`\dfrac{1}{2} + \dfrac{1}{2} \cdot \dfrac{2}{3}`, '5/6', r`Nhân trước: $\dfrac{1}{3}$. Rồi $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$.`),
      t(r`\dfrac{\frac{3}{4}}{\frac{9}{8}}`, '2/3', r`Phân số chồng là phép chia: $\dfrac{3}{4} \cdot \dfrac{8}{9} = \dfrac{2}{3}$.`),
      q(r`Bình đọc $\dfrac{1}{3}$ quyển sách hôm qua, $\dfrac{1}{4}$ quyển hôm nay. Còn lại mấy phần quyển sách? (Nhập phân số.)`, '5/12', r`Đã đọc $\dfrac{4}{12} + \dfrac{3}{12} = \dfrac{7}{12}$. Còn $\dfrac{5}{12}$.`),
      c(r`Số nào lớn nhất?`, [r`$\dfrac{1}{2}$`, r`$\dfrac{3}{5}$`, r`$\dfrac{5}{8}$`, r`$\dfrac{4}{7}$`], 2, r`Đổi ra thập phân: $\dfrac{1}{2} = 0{,}5$; $\dfrac{4}{7} \approx 0{,}571$; $\dfrac{3}{5} = 0{,}6$; $\dfrac{5}{8} = 0{,}625$. Lớn nhất là $\dfrac{5}{8}$.`),
      q(r`Bể đang có $\dfrac{1}{4}$ nước. Đổ thêm $30$ lít thì được $\dfrac{2}{3}$ bể. Bể đầy chứa bao nhiêu lít?`, 72, r`$30$ lít ứng với $\dfrac{2}{3} - \dfrac{1}{4} = \dfrac{5}{12}$ bể. Một phần mười hai là $6$ lít, cả bể $72$ lít.`, { hint: r`$30$ lít là mấy phần của bể?` }),
    ],
  },
  3: {
    summary: 'Tỉ số, quy tắc tam suất, phần trăm và đổi đơn vị. Phần Khoa học dùng bốn thứ này ở hầu hết mọi câu.',
    remember: [r`Tìm **một** phần trước, rồi mới tìm nhiều phần.`, r`$p\%$ của $A$ là $\frac{p}{100} \cdot A$.`, r`Tăng $p\%$: nhân $1 + \frac{p}{100}$. Giảm $p\%$: nhân $1 - \frac{p}{100}$.`, r`Dài đổi $\times 100$ (m sang cm) thì diện tích đổi $\times 100^2$, thể tích $\times 100^3$.`],
    steps: [
      ['Tìm một đơn vị trước', r`$5$ quyển vở giá $40$ nghìn. Hỏi $8$ quyển giá bao nhiêu? Đừng vội viết công thức. Tìm giá **một** quyển trước: $40 : 5 = 8$ nghìn. Rồi $8$ quyển là $64$ nghìn.
Cách này gọi là **rút về đơn vị**, dùng khi hai đại lượng cùng tăng theo một tỉ lệ.
Có khi hai đại lượng ngược nhau: **nhiều** người hơn thì xong **ít** ngày hơn. Khi đó tính tổng công việc trước.`, r`$6$ người xây xong tường trong $10$ ngày. $4$ người (làm như nhau) xây trong bao nhiêu ngày?`, [r`Ít người hơn thì lâu hơn: tỉ lệ ngược.`, r`Tổng công việc: $6 \cdot 10 = 60$ ngày công.`, r`$4$ người cần $60 : 4 = 15$ ngày.`], [
        q(r`$3$ kg cam giá $75$ nghìn đồng. $5$ kg giá bao nhiêu nghìn đồng?`, 125, r`Một kg $25$ nghìn, $5$ kg là $125$ nghìn.`),
        q(r`Xe đi $120$ km hết $8$ lít xăng. Đi $210$ km hết bao nhiêu lít?`, 14, r`Một lít đi $15$ km. $210 : 15 = 14$ lít.`),
        q(r`In $20$ trang mất $50$ giây. In $36$ trang mất bao nhiêu giây?`, 90, r`Một trang $2{,}5$ giây. $36 \cdot 2{,}5 = 90$.`),
        q(r`$8$ công nhân làm xong trong $9$ ngày. $12$ công nhân làm xong trong bao nhiêu ngày?`, 6, r`Tổng $72$ ngày công, chia cho $12$ là $6$ ngày.`, { trap: r`Nhiều người hơn thì phải **ít** ngày hơn, không thể ra $13{,}5$.` }),
        q(r`Tìm $x$ biết $\dfrac{x}{6} = \dfrac{10}{4}$.`, 15, r`$x = 6 \cdot \dfrac{10}{4} = 15$.`),
      ]],
      ['Phần trăm là phần của 100', r`$1\%$ là $\dfrac{1}{100}$. Vì vậy $15\%$ của $200$ là $\dfrac{15}{100} \cdot 200 = 30$.
Tính nhẩm: $10\%$ là chia cho $10$, $1\%$ là chia cho $100$, $50\%$ là một nửa, $25\%$ là một phần tư.
Hỏi ngược "$12$ là bao nhiêu phần trăm của $80$?" thì lấy $\dfrac{12}{80} = 0{,}15 = 15\%$. Số đứng sau chữ **của** nằm ở mẫu.`, r`Lớp có $32$ em, $8$ em đeo kính. Bao nhiêu phần trăm đeo kính?`, [r`Mẫu là cả lớp: $\dfrac{8}{32}$.`, r`$\dfrac{8}{32} = \dfrac{1}{4} = 0{,}25$.`, r`Bằng $25\%$.`], [
        q(r`$20\%$ của $350$ bằng bao nhiêu?`, 70, r`$10\%$ là $35$, $20\%$ là $70$.`),
        q(r`$35\%$ của $60$ bằng bao nhiêu?`, 21, r`$35\%$ là $0{,}35$. Lấy $0{,}35 \cdot 60 = 21$.`),
        q(r`$9$ là bao nhiêu phần trăm của $45$?`, 20, r`$\dfrac{9}{45} = \dfrac{1}{5} = 20\%$.`),
        q(r`$30\%$ của một số bằng $24$. Tìm số đó.`, 80, r`$10\%$ là $8$, nên $100\%$ là $80$.`),
        q(r`Trong $250\text{ g}$ dung dịch có $10\text{ g}$ muối. Nồng độ muối là bao nhiêu phần trăm?`, 4, r`$\dfrac{10}{250} = 0{,}04 = 4\%$.`),
      ]],
      ['Tăng, giảm phần trăm', r`Giá $200$ nghìn tăng $10\%$: thêm $20$ nghìn thành $220$. Làm gọn một bước: $200 \cdot 1{,}1 = 220$. Số $1{,}1$ là $100\% + 10\%$.
Giảm $10\%$ thì còn $90\%$, nhân với $0{,}9$.
Tăng hay giảm **hai lần liên tiếp** thì nhân hai lần, vì lần sau tính trên giá mới. $100$ tăng $10\%$ thành $110$, rồi giảm $10\%$ thành $99$, không về $100$.`, r`Áo giá $300$ nghìn, giảm $20\%$, sau đó giảm thêm $10\%$ trên giá đã giảm. Còn bao nhiêu?`, [r`Lần một còn $80\%$: $300 \cdot 0{,}8 = 240$.`, r`Lần hai còn $90\%$ của giá mới: $240 \cdot 0{,}9 = 216$.`, r`Còn $216$ nghìn, tức giảm tổng cộng $28\%$, không phải $30\%$.`], [
        q(r`$400$ tăng $5\%$ thành bao nhiêu?`, 420, r`$400 \cdot 1{,}05 = 420$.`),
        q(r`$250$ giảm $30\%$ còn bao nhiêu?`, 175, r`$250 \cdot 0{,}7 = 175$.`),
        q(r`Số học sinh từ $500$ lên $540$. Tăng bao nhiêu phần trăm?`, 8, r`Tăng thêm $40$, so với số **cũ**: $\dfrac{40}{500} = 8\%$.`, { trap: r`Chia cho $540$ là lấy nhầm gốc.` }),
        q(r`$1000$ tăng $20\%$ rồi tăng tiếp $10\%$. Được bao nhiêu?`, 1320, r`$1000 \cdot 1{,}2 \cdot 1{,}1 = 1320$.`),
        q(r`Sau khi giảm $25\%$, món đồ giá $90$ nghìn. Giá ban đầu là bao nhiêu nghìn?`, 120, r`$90$ là $75\%$ giá cũ: $90 : 0{,}75 = 120$.`),
      ]],
      ['Đổi đơn vị không sợ sai', r`Viết đơn vị cần đổi ra thành số rồi nhân: $3{,}5\text{ km} = 3{,}5 \cdot 1000\text{ m} = 3500\text{ m}$.
Diện tích và thể tích: đổi từng cạnh. $1\text{ m} = 100\text{ cm}$ nên $1\text{ m}^2 = 100 \cdot 100 = 10\,000\text{ cm}^2$ và $1\text{ m}^3 = 1\,000\,000\text{ cm}^3$. Một lít là $1\text{ dm}^3 = 1000\text{ cm}^3$.
Tốc độ: $1\text{ m/s}$ là mỗi giờ đi $3600\text{ m} = 3{,}6\text{ km}$, nên $1\text{ m/s} = 3{,}6\text{ km/h}$.
Tự kiểm tra: đổi sang đơn vị **nhỏ hơn** thì con số phải **lớn hơn**.`, r`Đổi $72\text{ km/h}$ ra m/s.`, [r`$72\text{ km} = 72\,000\text{ m}$, $1$ giờ $= 3600$ giây.`, r`$72\,000 : 3600 = 20$.`, r`$20\text{ m/s}$. Cũng là $72 : 3{,}6$.`], [
        q(r`$2{,}4$ giờ bằng bao nhiêu phút?`, 144, r`Mỗi giờ có $60$ phút: $2{,}4 \cdot 60 = 144$. Kiểm tra: $2$ giờ là $120$, $0{,}4$ giờ là $24$.`, { trap: r`$2{,}4$ giờ không phải $2$ giờ $40$ phút.` }),
        q(r`$0{,}35\text{ kg}$ bằng bao nhiêu gam?`, 350, r`$0{,}35 \cdot 1000 = 350$.`),
        q(r`$15\text{ m/s}$ bằng bao nhiêu km/h?`, 54, r`$1\text{ m/s} = 3{,}6\text{ km/h}$, nên $15 \cdot 3{,}6 = 54$.`),
        q(r`$3\text{ m}^2$ bằng bao nhiêu $\text{cm}^2$?`, 30000, r`$3 \cdot 10\,000 = 30\,000$.`, { trap: r`$300$ là đổi như độ dài.` }),
        q(r`Bể có thể tích $0{,}5\text{ m}^3$ chứa bao nhiêu lít?`, 500, r`$1\text{ m}^3 = 1000$ lít nên $0{,}5\text{ m}^3 = 500$ lít.`),
      ]],
    ],
    review: [
      q(r`Pha sơn theo tỉ lệ $2$ phần xanh, $3$ phần trắng. Cần $20$ lít sơn thì dùng bao nhiêu lít xanh?`, 8, r`$5$ phần là $20$ lít, một phần $4$ lít, xanh $8$ lít.`),
      q(r`Bài kiểm tra $40$ câu, An đúng $34$ câu. An đúng bao nhiêu phần trăm?`, 85, r`$\dfrac{34}{40} = 85\%$.`),
      q(r`Dân số xã năm ngoái $8000$, năm nay tăng $2{,}5\%$. Năm nay bao nhiêu người?`, 8200, r`$8000 \cdot 1{,}025 = 8200$.`),
      q(r`Xe đi $90\text{ km}$ trong $1{,}5$ giờ. Tốc độ bao nhiêu m/s? Làm tròn đến một chữ số thập phân.`, '16,7', r`$60\text{ km/h} : 3{,}6 \approx 16{,}7$.`, { tol: 0.05 }),
      c(r`Một món tăng $50\%$ rồi giảm $50\%$. So với lúc đầu`, ['Không đổi', 'Tăng 25%', 'Giảm 25%', 'Giảm 50%'], 2, r`$1{,}5 \cdot 0{,}5 = 0{,}75$: còn $75\%$.`),
      q(r`Hộp cao $20\text{ cm}$, đáy $30\text{ cm} \times 40\text{ cm}$ chứa bao nhiêu lít?`, 24, r`$2 \cdot 3 \cdot 4 = 24\text{ dm}^3 = 24$ lít. Đổi ra đề-xi-mét trước thì ra lít ngay.`),
    ],
  },
  4: {
    summary: 'Luỹ thừa, số mũ âm, căn bậc hai. Chỉ có vài quy tắc, và quy tắc nào cũng tự suy ra được bằng cách đếm thừa số.',
    remember: [r`$a^m \cdot a^n = a^{m+n}$; $\dfrac{a^m}{a^n} = a^{m-n}$; $(a^m)^n = a^{mn}$.`, r`$a^0 = 1$; $a^{-n} = \dfrac{1}{a^n}$ (với $a \ne 0$).`, r`$\sqrt{a}$ là số **không âm** có bình phương bằng $a$.`, r`$\sqrt{ab} = \sqrt{a}\sqrt{b}$, nhưng $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$.`],
    steps: [
      ['Số mũ là đếm số thừa số', r`$2^5$ là năm số $2$ nhân nhau: $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$. Không phải $2 \cdot 5$.
Nhân $2^3 \cdot 2^4$: ba số $2$ rồi thêm bốn số $2$, tổng bảy số $2$, nên $2^7$. Vì vậy **nhân thì cộng mũ**.
Chia $\dfrac{2^6}{2^2}$: sáu số $2$ ở trên, gạch bớt hai, còn $2^4$. **Chia thì trừ mũ**.
Quên quy tắc thì viết hẳn ra và đếm.`, r`Viết $3^2 \cdot 3^5 : 3^4$ dưới dạng $3^k$ rồi tính.`, [r`Nhân: $3^{2+5} = 3^7$.`, r`Chia: $3^{7-4} = 3^3$.`, r`$3^3 = 27$.`], [
        t('2^6', 64, r`Gấp đôi dần sáu lần: $2, 4, 8, 16, 32, 64$.`),
        t('5^3', 125, r`$5 \cdot 5 = 25$, $25 \cdot 5 = 125$.`, { trap: r`$15$ là $5 \cdot 3$.` }),
        q(r`Tìm $k$ biết $7^4 \cdot 7^5 = 7^k$.`, 9, r`Nhân thì cộng mũ: $4 + 5 = 9$.`),
        t(r`\dfrac{10^8}{10^5}`, 1000, r`$10^{8-5} = 10^3 = 1000$.`),
        t(r`2^3 + 2^4`, 24, r`$8 + 16 = 24$. Đây là phép **cộng**, không có quy tắc cộng mũ.`, { trap: r`$2^7 = 128$ là của phép nhân.` }),
      ]],
      ['Mũ của mũ, mũ 0 và mũ âm', r`$(2^3)^2$ là $2^3 \cdot 2^3 = 2^6$: **mũ của mũ thì nhân**. $(ab)^2 = a^2b^2$.
Chia dần cho $2$: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$, rồi $2^0 = 1$, $2^{-1} = \dfrac{1}{2}$, $2^{-2} = \dfrac{1}{4}$. Cứ bớt một ở mũ là chia thêm một lần.
Vậy mũ âm **không** làm số thành âm. Nó là lật ngược: $a^{-n} = \dfrac{1}{a^n}$.`, r`Tính $\left(\dfrac{2}{3}\right)^{-2}$.`, [r`Mũ âm thì lật: $\left(\dfrac{3}{2}\right)^2$.`, r`Bình phương cả tử và mẫu: $\dfrac{9}{4}$.`], [
        q(r`Tìm $k$ biết $(5^2)^4 = 5^k$.`, 8, r`Mũ của mũ thì nhân: $2 \cdot 4 = 8$.`),
        t('9^0', 1, r`Mọi số khác $0$ mũ $0$ đều bằng $1$.`),
        t('4^{-2}', '1/16', r`$\dfrac{1}{4^2} = \dfrac{1}{16}$.`, { trap: r`Mũ âm không cho kết quả âm.` }),
        t(r`10^{-3}`, '0,001', r`$\dfrac{1}{1000} = 0{,}001$.`),
        q(r`Tìm $k$ biết $8^5 = 2^k$.`, 15, r`$8 = 2^3$ nên $8^5 = (2^3)^5 = 2^{15}$.`),
      ]],
      ['Số rất lớn và rất nhỏ', r`Khoa học viết $300\,000\,000$ thành $3 \cdot 10^8$, viết $0{,}00002$ thành $2 \cdot 10^{-5}$. Số mũ cho biết dời dấu phẩy mấy chỗ: mũ dương dời sang phải, mũ âm dời sang trái.
Nhân hai số dạng này: nhân phần số với nhau, cộng số mũ. $(2 \cdot 10^3) \cdot (4 \cdot 10^5) = 8 \cdot 10^8$.
So sánh: nhìn số mũ trước.`, r`Tính $\dfrac{6 \cdot 10^7}{2 \cdot 10^3}$.`, [r`Phần số: $6 : 2 = 3$.`, r`Phần mũ: $10^{7-3} = 10^4$.`, r`$3 \cdot 10^4 = 30\,000$.`], [
        q(r`Viết $45\,000 = 4{,}5 \cdot 10^k$. Tìm $k$.`, 4, r`Từ $4{,}5$ phải dời dấu phẩy sang phải $4$ chỗ mới thành $45\,000$. Vậy $k = 4$.`),
        q(r`Viết $0{,}0007 = 7 \cdot 10^k$. Tìm $k$.`, -4, r`Dời sang trái $4$ chỗ nên mũ $-4$.`),
        q(r`$(3 \cdot 10^4) \cdot (2 \cdot 10^3) = 6 \cdot 10^k$. Tìm $k$.`, 7, r`Phần số: $3 \cdot 2 = 6$. Phần mũ thì cộng: $4 + 3 = 7$.`),
        c(r`Số nào **nhỏ** nhất?`, [r`$9 \cdot 10^{-3}$`, r`$2 \cdot 10^{-2}$`, r`$5 \cdot 10^{-4}$`, r`$1 \cdot 10^{-3}$`], 2, r`Số mũ nhỏ nhất là $-4$: $0{,}0005$.`),
        q(r`Vi khuẩn dài $2 \cdot 10^{-6}\text{ m}$. Bao nhiêu con xếp nối nhau thì dài $1\text{ mm}$ ($10^{-3}\text{ m}$)?`, 500, r`$\dfrac{10^{-3}}{2 \cdot 10^{-6}} = 0{,}5 \cdot 10^3 = 500$.`),
      ]],
      ['Căn bậc hai là câu hỏi ngược', r`$\sqrt{49}$ hỏi: số không âm nào bình phương lên được $49$? Là $7$. Nên thuộc các bình phương $1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144$.
Đưa số ra ngoài căn: tìm số chính phương trong đó. $\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}$.
Căn là phép "nặng": $\sqrt{9 + 16} = \sqrt{25} = 5$, **không** phải $3 + 4 = 7$. Và $\sqrt{(-3)^2} = 3$, vì kết quả của căn không âm.`, r`Rút gọn $\sqrt{12} + \sqrt{27}$.`, [r`$\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$.`, r`$\sqrt{27} = \sqrt{9 \cdot 3} = 3\sqrt{3}$.`, r`Cộng như cộng quả táo: $2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}$.`], [
        t(r`\sqrt{81}`, 9, r`Số không âm nào bình phương lên bằng $81$? Là $9$, vì $9 \cdot 9 = 81$.`),
        t(r`\sqrt{36 + 64}`, 10, r`Cộng trong căn trước: $36 + 64 = 100$, rồi $\sqrt{100} = 10$.`, { trap: r`$6 + 8 = 14$ là tách căn của tổng, không được phép.` }),
        q(r`$\sqrt{72} = a\sqrt{2}$. Tìm $a$.`, 6, r`$72 = 36 \cdot 2$ nên $\sqrt{72} = 6\sqrt{2}$.`),
        t(r`\sqrt{3} \cdot \sqrt{12}`, 6, r`Gộp vào một căn: $\sqrt{3 \cdot 12} = \sqrt{36} = 6$.`),
        t(r`\sqrt{(-5)^2}`, 5, r`$\sqrt{25} = 5$. Kết quả của căn không bao giờ âm.`),
      ]],
    ],
    review: [
      t(r`\dfrac{3^5 \cdot 3^2}{3^6}`, 3, r`Trên cộng mũ, dưới trừ mũ: $5 + 2 - 6 = 1$, nên bằng $3^1 = 3$.`),
      t(r`2^{-1} + 3^{-1}`, '5/6', r`$\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$.`),
      t(r`(-2)^4 - 2^4`, 0, r`$(-2)^4$ có bốn dấu trừ nên dương: $16$. $2^4 = 16$. Hiệu bằng $0$.`),
      q(r`$\sqrt{20} + \sqrt{45} = a\sqrt{5}$. Tìm $a$.`, 5, r`$2\sqrt{5} + 3\sqrt{5} = 5\sqrt{5}$.`),
      q(r`Tìm $x$ biết $2^x = 32$.`, 5, r`Gấp đôi dần: $2, 4, 8, 16, 32$. Đến lần thứ năm được $32$, nên $x = 5$.`),
      c(r`Phép biến đổi nào **đúng**?`, [r`$2^3 \cdot 2^2 = 4^5$`, r`$(3^2)^3 = 3^5$`, r`$\sqrt{16 + 9} = 7$`, r`$5^{-1} = 0{,}2$`], 3, r`$5^{-1} = \dfrac{1}{5} = 0{,}2$. Sửa lại: $2^3 \cdot 2^2 = 2^5$, $(3^2)^3 = 3^6$, $\sqrt{16 + 9} = \sqrt{25} = 5$.`),
    ],
  },
};

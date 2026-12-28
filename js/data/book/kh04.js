// Giáo trình KH04: Phân loại, Xác suất chẩn đoán & Mô hình
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf, dr } = forModule('kh04');

const MT = { title: 'Máy soi lỗi trên 1000 linh kiện', headers: ['', 'Máy báo lỗi', 'Máy báo đạt'], rows: [['Lỗi thật', '45', '5'], ['Đạt thật', '95', '855']] };
const TANG = { title: 'Khảo sát tỉ lệ nhà có lắp pin mặt trời', headers: ['Khu', 'Tổng số nhà', 'Số nhà khảo sát', 'Có lắp'], rows: [['Trung tâm', '6000', '100', '10'], ['Ngoại ô', '3000', '100', '30'], ['Nông thôn', '1000', '100', '50']] };

export default {
  1: {
    theory: [
      ['Bốn ô của một lần phân loại', r`Mỗi vật có một sự thật (lỗi hay đạt) và một lời báo (báo lỗi hay báo đạt). Ghép lại thành bốn ô: **báo đúng lỗi** (TP), **bỏ sót** (FN: lỗi thật mà báo đạt), **báo nhầm** (FP: đạt mà báo lỗi), **cho qua đúng** (TN).
Hàng là sự thật, cột là lời báo. Trước khi tính, cộng tổng từng hàng và từng cột ra lề.`],
      ['Độ nhạy và độ đặc hiệu: nhìn theo hàng', r`**Độ nhạy** $= \dfrac{TP}{TP + FN}$: trong những vật lỗi thật, máy bắt được bao nhiêu. **Độ đặc hiệu** $= \dfrac{TN}{TN + FP}$: trong những vật đạt, máy cho qua đúng bao nhiêu. **Tỉ lệ báo nhầm** $= 1 -$ độ đặc hiệu.
Mẫu số là một hàng, nên các tỉ lệ này là đặc tính của máy, không phụ thuộc hàng tốt hay xấu.`],
      ['Độ chính xác của lời báo: nhìn theo cột', r`Khi máy đã kêu, xác suất vật đó lỗi thật là $\dfrac{TP}{TP + FP}$. Mẫu số là một **cột**.
Con số này phụ thuộc mạnh vào tỉ lệ lỗi có sẵn. Lỗi càng hiếm thì báo nhầm càng lấn át, dù máy vẫn y như cũ.`],
      ['Tỉ lệ đúng chung có thể đánh lừa', r`Nếu chỉ $1\%$ sản phẩm lỗi, một cái máy hỏng luôn báo "đạt" cũng đúng $99\%$. Với sự việc hiếm, đừng tin tỉ lệ đúng chung. Hãy hỏi độ nhạy.`],
      ['Đổi ngưỡng: được cái này mất cái kia', r`Máy cho mỗi vật một điểm nghi ngờ, vượt ngưỡng thì kêu. **Hạ ngưỡng**: kêu nhiều hơn, bớt bỏ sót nhưng thêm báo nhầm. **Nâng ngưỡng** thì ngược lại.
Chọn ngưỡng theo hậu quả: bỏ sót ung thư nguy hiểm hơn báo nhầm nên hạ ngưỡng; chặn nhầm thư quan trọng phiền hơn lọt thư rác nên nâng ngưỡng.`],
    ],
    types: [
      ['Đọc các tỉ lệ từ bảng', 'Xác định mẫu số trước: hàng hay cột?', r`Bảng máy soi: lỗi thật $45 + 5$, đạt thật $95 + 855$. Tính độ nhạy, tỉ lệ báo nhầm và độ chính xác của lời báo lỗi.`, [r`Độ nhạy $\dfrac{45}{50} = 90\%$ (hàng lỗi thật).`, r`Tỉ lệ báo nhầm $\dfrac{95}{950} = 10\%$ (hàng đạt thật).`, r`Độ chính xác của lời báo $\dfrac{45}{45 + 95} = \dfrac{45}{140} \approx 32\%$ (cột báo lỗi). Hơn hai phần ba số lần kêu là nhầm.`]],
      ['Dựng bảng từ các tỉ lệ', 'Chọn tổng số tròn, chia hàng trước, rồi chia ô.', r`Bệnh có tỉ lệ $2\%$, xét nghiệm nhạy $95\%$, báo nhầm $5\%$. Trong $10\,000$ người, bao nhiêu người dương tính? Trong đó mấy phần bệnh thật?`, [r`Bệnh $200$, khoẻ $9800$.`, r`Dương tính thật $190$, dương tính nhầm $490$. Tổng $680$.`, r`$\dfrac{190}{680} \approx 28\%$.`]],
      ['Tính chi phí của hai ngưỡng', 'Số lần mỗi loại sai nhân giá của nó, cộng lại.', r`Bỏ sót một linh kiện tốn $200$ nghìn, báo nhầm tốn $5$ nghìn. Ngưỡng I: sót $5$, nhầm $95$. Ngưỡng II: sót $12$, nhầm $20$. Ngưỡng nào rẻ hơn?`, [r`I: $5 \cdot 200 + 95 \cdot 5 = 1475$ nghìn.`, r`II: $12 \cdot 200 + 20 \cdot 5 = 2500$ nghìn.`, r`Ngưỡng I rẻ hơn dù tổng số lần sai nhiều hơn ($100$ so với $32$).`]],
    ],
    ex: [
      nu(1, r`Có bao nhiêu linh kiện bị máy **bỏ sót**?`, 5, '5', r`Lỗi thật mà máy báo đạt: $5$.`, { table: MT }),
      nu(1, r`Tỉ lệ đúng chung của máy là bao nhiêu phần trăm?`, 90, '90', r`$\dfrac{45 + 855}{1000} = 90\%$.`, { table: MT }),
      mc(1, r`Độ nhạy trả lời câu hỏi nào?`, ['Trong số vật bị báo lỗi, bao nhiêu lỗi thật?', 'Trong số vật lỗi thật, bao nhiêu bị báo lỗi?', 'Trong số tất cả các vật, bao nhiêu được phân loại đúng?', 'Trong số vật đạt, bao nhiêu bị báo lỗi?'], 1, r`Mẫu số của độ nhạy là số vật lỗi thật.`),
      nu(2, r`Trong các linh kiện máy báo **đạt**, tỉ lệ thật sự đạt là bao nhiêu phần trăm? Làm tròn đến một chữ số thập phân.`, 99.4, '99,4', r`$\dfrac{855}{855 + 5} = \dfrac{855}{860} \approx 99{,}4\%$. Lời báo đạt rất đáng tin, lời báo lỗi thì không.`, { table: MT, tol: 0.05 }),
      nu(2, r`$10\,000$ giao dịch có $50$ gian lận. Hệ thống bắt được $80\%$ gian lận và báo nhầm $1\%$ giao dịch thường. Hệ thống báo tổng cộng bao nhiêu giao dịch? Làm tròn đến số nguyên.`, 140, '140', r`Đúng: $40$. Nhầm: $9950 \cdot 1\% = 99{,}5$. Tổng khoảng $139{,}5$, làm tròn $140$.`, { tol: 0.6 }),
      dr(2, r`Hạ ngưỡng báo động thì các đại lượng thay đổi thế nào?`, ['tăng hoặc giữ nguyên', 'giảm hoặc giữ nguyên'], [['Số lần bỏ sót', 'giảm hoặc giữ nguyên'], ['Số lần báo nhầm', 'tăng hoặc giữ nguyên'], ['Độ nhạy', 'tăng hoặc giữ nguyên'], ['Độ đặc hiệu', 'giảm hoặc giữ nguyên']], r`Ngưỡng thấp thì dễ kêu hơn: bắt thêm vật lỗi (bớt sót, độ nhạy tăng) nhưng cũng kêu thêm với vật đạt (thêm nhầm, độ đặc hiệu giảm).`),
      nu(3, r`Xét nghiệm nhạy $90\%$, báo nhầm $10\%$. Tỉ lệ bệnh là $10\%$. Một người dương tính được xét nghiệm lại, độc lập, và lại dương tính. Xác suất người đó bệnh thật là bao nhiêu phần trăm?`, 90, '90', r`Tưởng tượng $1000$ người: $100$ bệnh, $900$ khoẻ. Lần một dương: $90$ bệnh, $90$ khoẻ (chỉ $50\%$). Lần hai dương: $81$ bệnh, $9$ khoẻ. $\dfrac{81}{90} = 90\%$.`, { hint: r`Theo dõi $1000$ người qua hai lần xét nghiệm.` }),
      tf(3, r`Cùng một máy (nhạy $90\%$, báo nhầm $10\%$) được đem sang dây chuyền khác có tỉ lệ lỗi $50\%$. Xét $1000$ linh kiện ở đó.`, [[r`Độ nhạy của máy vẫn là $90\%$.`, true], [r`Máy kêu $500$ lần.`, true], [r`Khi máy kêu, xác suất lỗi thật vẫn khoảng $32\%$ như dây chuyền cũ.`, false]], r`$500$ lỗi, $500$ đạt. Kêu đúng $450$, kêu nhầm $50$, tổng $500$. Khi kêu, xác suất lỗi thật là $\dfrac{450}{500} = 90\%$. Máy không đổi, tỉ lệ nền đổi.`),
    ],
  },
  2: {
    theory: [
      ['Từ mẫu suy ra tổng thể', r`Không thể hỏi hết mọi người, nên lấy một mẫu. Mẫu chỉ dùng được khi nó **đại diện**: các nhóm trong mẫu có tỉ lệ giống ngoài đời, hoặc ta biết cách chỉnh lại khi nó lệch.
Mẫu lớn mà lệch vẫn cho kết quả sai. Hỏi $10\,000$ người ở phòng tập về thói quen thể thao không cho biết cả thành phố.`],
      ['Phân tầng', r`Chia tổng thể thành các tầng khá giống nhau bên trong (khu vực, lứa tuổi, loại đất), lấy mẫu ở mỗi tầng. Lợi: chắc chắn tầng nhỏ cũng có mặt, và so sánh được giữa các tầng.
Nhưng nếu mỗi tầng lấy số mẫu bằng nhau trong khi quy mô khác nhau, **không được gộp thẳng** các số đếm.`],
      ['Ước lượng tổng thể đúng cách', r`Mỗi tầng: tỉ lệ mẫu $\dfrac{k_i}{n_i}$ nhân quy mô $N_i$ ra số ước lượng của tầng. Cộng các tầng, chia tổng quy mô:
$$\hat{p} = \frac{N_1\frac{k_1}{n_1} + N_2\frac{k_2}{n_2} + \dots}{N_1 + N_2 + \dots}$$
Đây vẫn là trung bình có trọng số của KH02, trọng số là quy mô tầng.`],
      ['Phân bổ mẫu theo tỉ lệ', r`Nếu lấy mẫu tỉ lệ với quy mô ($60\%$ mẫu cho tầng chiếm $60\%$ dân), thì gộp thẳng lại đúng. Đó là lí do nhiều khảo sát dùng cách này: tính đơn giản, khó sai.`],
      ['Bắt, đánh dấu, bắt lại', r`Đếm cá trong hồ: bắt $M$ con, đánh dấu, thả. Lần sau bắt $n$ con thấy $m$ con có dấu. Tỉ lệ có dấu trong mẻ gần bằng tỉ lệ trong hồ: $\dfrac{m}{n} \approx \dfrac{M}{N}$, nên $N \approx \dfrac{Mn}{m}$.
Điều kiện: cá đã trộn đều, dấu không rơi, không có nhiều cá sinh ra hay chết đi giữa hai lần.`],
    ],
    types: [
      ['Ước lượng từ khảo sát phân tầng', 'Mỗi tầng một dòng: tỉ lệ, nhân quy mô, rồi mới cộng.', r`Bảng pin mặt trời: ước lượng tỉ lệ nhà có lắp của cả vùng.`, [r`Trung tâm: $10\% \cdot 6000 = 600$. Ngoại ô: $30\% \cdot 3000 = 900$. Nông thôn: $50\% \cdot 1000 = 500$.`, r`Tổng $2000$ trên $10\,000$ nhà: $20\%$.`, r`Gộp thẳng $\dfrac{90}{300} = 30\%$ là sai vì nông thôn được tính ngang với trung tâm.`]],
      ['Bắt lại', 'Lập tỉ lệ thức.', r`Đánh dấu $80$ con cá, tuần sau bắt $60$ con thấy $12$ con có dấu. Hồ có khoảng bao nhiêu con?`, [r`Tỉ lệ có dấu trong mẻ: $\dfrac{12}{60} = \dfrac{1}{5}$.`, r`$80$ con là $\dfrac{1}{5}$ của hồ: khoảng $400$ con.`]],
      ['Chia mẫu theo quy mô', 'Tỉ lệ quy mô nhân cỡ mẫu.', r`Trường có $500$ em khối $10$, $400$ em khối $11$, $300$ em khối $12$. Lấy mẫu $60$ em theo tỉ lệ. Mỗi khối bao nhiêu em?`, [r`Tổng $1200$ em, tỉ lệ lấy mẫu $\dfrac{60}{1200} = \dfrac{1}{20}$.`, r`$25$, $20$, $15$ em.`]],
    ],
    ex: [
      nu(1, r`Ước lượng số nhà có lắp pin ở khu ngoại ô.`, 900, '900', r`$\dfrac{30}{100} \cdot 3000 = 900$.`, { table: TANG }),
      nu(1, r`Đánh dấu $50$ con chim, đợt sau bắt $40$ con thấy $5$ con có dấu. Ước lượng số chim.`, 400, '400', r`$N \approx \dfrac{50 \cdot 40}{5} = 400$.`),
      mc(1, r`Muốn biết tỉ lệ học sinh cả trường thích đọc sách, mẫu nào đại diện nhất?`, ['100 em đang ở thư viện', '100 em bốc thăm từ danh sách toàn trường', '300 em tự nguyện trả lời trên mạng', 'Cả câu lạc bộ sách'], 1, r`Bốc thăm từ danh sách đầy đủ cho mọi em cơ hội như nhau. Mẫu $300$ em lớn hơn nhưng chỉ gồm người muốn trả lời.`, { trap: 'Mẫu lớn không tự động là mẫu tốt.' }),
      nu(2, r`Kho I có $800$ thùng, kiểm $40$ thùng thấy $2$ hỏng. Kho II có $200$ thùng, kiểm $40$ thùng thấy $10$ hỏng. Ước lượng tỉ lệ hỏng chung là bao nhiêu phần trăm?`, 9, '9', r`Kho I: $5\% \cdot 800 = 40$. Kho II: $25\% \cdot 200 = 50$. $\dfrac{90}{1000} = 9\%$.`, { trap: r`Gộp thẳng $\dfrac{12}{80} = 15\%$.` }),
      nu(2, r`Một xã có $1500$ hộ làm ruộng, $900$ hộ buôn bán, $600$ hộ làm nghề khác. Lấy mẫu $100$ hộ theo tỉ lệ quy mô. Lấy bao nhiêu hộ buôn bán?`, 30, '30', r`$\dfrac{900}{3000} \cdot 100 = 30$.`),
      mc(2, r`Trong bài đánh dấu và bắt lại, nếu một số dấu bị **rơi mất** thì ước lượng số cá sẽ`, ['Cao hơn thật', 'Thấp hơn thật', 'Không đổi', 'Bằng 0'], 0, r`Dấu rơi làm $m$ nhỏ đi. $N \approx \dfrac{Mn}{m}$ có mẫu số nhỏ hơn nên lớn hơn thật.`, { hint: r`Dấu rơi thì $m$ tăng hay giảm?` }),
      nu(3, r`Một thành phố có hai quận. Quận I $60\,000$ dân, quận II $40\,000$ dân. Khảo sát cho tỉ lệ ủng hộ chung (đã tính trọng số) là $52\%$, riêng quận I là $40\%$. Tỉ lệ ủng hộ ở quận II là bao nhiêu phần trăm?`, 70, '70', r`$0{,}6 \cdot 40 + 0{,}4 \cdot x = 52 \Rightarrow 0{,}4x = 28 \Rightarrow x = 70$.`),
      tf(3, r`Dựa vào bảng pin mặt trời, xét các phát biểu.`, [[r`Trong mẫu, nông thôn chiếm $\dfrac{1}{3}$, nhưng trong vùng chỉ chiếm $\dfrac{1}{10}$ số nhà.`, true], [r`Nếu khảo sát $180$ nhà trung tâm, $90$ ngoại ô, $30$ nông thôn thì có thể gộp thẳng.`, true], [r`Số nhà lắp pin nhiều nhất nằm ở nông thôn vì tỉ lệ ở đó cao nhất.`, false]], r`a) $\dfrac{100}{300}$ và $\dfrac{1000}{10\,000}$. Đúng.
b) $180 : 90 : 30 = 6 : 3 : 1$, đúng tỉ lệ quy mô. Đúng.
c) Số nhà: $600, 900, 500$. Nhiều nhất là ngoại ô. Tỉ lệ cao không có nghĩa số lượng nhiều. Sai.`, { table: TANG }),
    ],
  },
  3: {
    theory: [
      ['Mô hình là một lời dự đoán', r`Mô hình là công thức cho ra con số ở nơi chưa đo. Mô hình tốt không phải mô hình phức tạp, mà là mô hình **dự đoán đúng số liệu mới**.
Hai mô hình khác nhau có thể cùng khớp vài điểm đầu. Khi đó số liệu đang có **chưa đủ** để chọn.`, { kind: 'lines', x: [0, 5], dx: 1, y: [0, 60], dy: 10, xl: 'x', yl: 'y', noDots: true, series: [{ name: 'L: y = 10x', pts: [[0, 0], [5, 50]] }, { name: 'Q: y = 2x² + 4x', pts: [[0, 0], [0.5, 2.5], [1, 6], [1.5, 10.5], [2, 16], [2.5, 22.5], [3, 30], [3.5, 38.5], [4, 48], [4.4, 56.3]] }] }],
      ['Đo độ khớp bằng phần dư', r`Phần dư = giá trị đo trừ giá trị mô hình. Phần dư nhỏ và lúc âm lúc dương lộn xộn: mô hình ổn. Phần dư có **quy luật** (âm, dương, âm): mô hình sai dạng, dù các con số nhỏ.
So hai mô hình bằng tổng $|$phần dư$|$ hoặc tổng bình phương phần dư.`],
      ['Nhận dạng tuyến tính, bậc hai, mũ', r`Với các bước $x$ đều nhau:
- Hiệu của $y$ không đổi: tuyến tính.
- Hiệu của hiệu không đổi: bậc hai.
- **Tỉ số** $y$ sau chia $y$ trước không đổi: mũ.
Lập thêm một, hai hàng hiệu dưới bảng là thấy.`],
      ['Chọn điểm đo để phân biệt', r`Tính độ chênh $|L(x) - Q(x)|$ tại từng điểm có thể đo. Điểm đáng đo nhất là nơi độ chênh **lớn nhất**, và phải lớn hơn sai số của máy đo. Điểm mà hai mô hình cho cùng kết quả thì đo bao nhiêu lần cũng không phân biệt được.`],
      ['Mô hình có miền áp dụng', r`Một mô hình khớp trong vùng này có thể sai ở vùng khác. Mô hình quãng phanh tỉ lệ bình phương tốc độ đúng trên đường khô, không đúng trên băng. Khi kết luận, luôn kèm điều kiện: "trong khoảng đã đo, mô hình Q khớp hơn".`],
    ],
    types: [
      ['Nhận dạng quy luật từ bảng', 'Lập hàng hiệu, rồi hàng tỉ số.', r`$x = 0, 1, 2, 3$; $y = 5, 8, 15, 26$. Quy luật nào phù hợp?`, [r`Hiệu: $3, 7, 11$, không đổi thì không.`, r`Hiệu của hiệu: $4, 4$, không đổi. Bậc hai.`, r`$y = ax^2 + bx + 5$ với $2a = 4$, $a = 2$; $a + b = 3$ nên $b = 1$. Thử $x = 3$: $18 + 3 + 5 = 26$. Đúng.`]],
      ['Chọn điểm phân biệt', 'Tính độ chênh ở từng điểm được phép đo.', r`$L(x) = 6x + 2$, $Q(x) = x^2 + 3x + 4$. Được đo tại $x = 1, 2, 3$ hoặc $5$. Chọn điểm nào?`, [r`$Q - L = x^2 - 3x + 2 = (x - 1)(x - 2)$.`, r`Tại $1$ và $2$: bằng $0$, vô ích. Tại $3$: $2$. Tại $5$: $12$.`, r`Chọn $x = 5$.`]],
      ['So độ khớp', 'Tính phần dư từng mô hình trên mọi điểm đo.', r`Đo được $(1; 7), (2; 12), (3; 21)$. So $L = 7x$ với $Q = 2x^2 + 5$.`, [r`$L$: $7, 14, 21$, phần dư $0, -2, 0$. Tổng $|\cdot|$ là $2$.`, r`$Q$: $7, 13, 23$, phần dư $0, -1, -2$. Tổng $3$.`, r`$L$ khớp hơn trên ba điểm này, nhưng chênh ít. Cần đo thêm ở $x$ lớn hơn, chẳng hạn $x = 6$: $L = 42$, $Q = 77$.`]],
    ],
    ex: [
      nu(1, r`$L(x) = 4x + 1$, $Q(x) = x^2 + 1$. Tại $x = 6$, hai mô hình chênh nhau bao nhiêu?`, 12, '12', r`$L(6) = 25$, $Q(6) = 37$. Chênh $12$.`),
      mc(1, r`$x = 0, 1, 2, 3$ và $y = 3, 6, 12, 24$. Quy luật phù hợp nhất là`, ['Tuyến tính', 'Bậc hai', 'Mũ', 'Hằng số'], 2, r`Tỉ số $6 : 3 = 12 : 6 = 24 : 12 = 2$ không đổi: $y = 3 \cdot 2^x$.`),
      nu(1, r`Mô hình $y = 5x + 3$. Tại $x = 4$ đo được $21$. Phần dư (đo trừ mô hình) bằng bao nhiêu?`, -2, '-2', r`Mô hình cho $23$. $21 - 23 = -2$.`),
      nu(2, r`$L(x) = 8x$ và $Q(x) = x^2 + 12$ cho cùng kết quả tại hai giá trị $x$. Tổng hai giá trị đó bằng bao nhiêu?`, 8, '8', r`$x^2 - 8x + 12 = 0 \Rightarrow x = 2$ hoặc $x = 6$. Đo tại hai điểm này không phân biệt được hai mô hình.`),
      mc(2, r`$L(x) = 10x$ và $Q(x) = 2x^2 + 4x$. Được đo thêm một điểm. Điểm nào giúp phân biệt tốt nhất?`, ['x = 1', 'x = 2', 'x = 3', 'x = 5'], 3, r`$Q - L = 2x^2 - 6x$: tại $1$ là $-4$, tại $2$ là $-4$, tại $3$ là $0$, tại $5$ là $20$. Chọn $x = 5$.`, { trap: r`Tại $x = 3$ hai mô hình cùng cho $30$.` }),
      nu(2, r`Quãng phanh theo mô hình $s = kv^2$. Ở $40\text{ km/h}$ phanh hết $10\text{ m}$. Mô hình dự đoán ở $60\text{ km/h}$ là bao nhiêu mét? (Số thập phân.)`, 22.5, '22,5', r`Tốc độ gấp $1{,}5$ lần thì quãng phanh gấp $1{,}5^2 = 2{,}25$ lần: $22{,}5\text{ m}$.`, { trap: r`$15\text{ m}$ là theo mô hình tỉ lệ thuận.` }),
      mc(3, r`Dùng mô hình đường thẳng cho $7$ điểm đo, phần dư theo thứ tự $x$ tăng là $+3, +1, -1, -2, -1, +1, +3$. Nhận xét đúng nhất là`, ['Mô hình tốt vì các phần dư đều nhỏ', 'Mô hình tốt vì có cả phần dư âm và dương', 'Phần dư có quy luật cong, nên thử mô hình bậc hai', 'Số liệu đo sai và phải bỏ'], 2, r`Dương, rồi âm, rồi dương một cách đều đặn: số liệu cong lên mà đường thẳng không cong. Phần dư của mô hình đúng dạng phải lộn xộn.`),
      tf(3, r`Đo được $(0; 2), (1; 5), (2; 10), (3; 17)$. Xét $L = 5x + 1$ và $Q = x^2 + 2x + 2$.`, [[r`$Q$ khớp cả bốn điểm.`, true], [r`Tổng $|$phần dư$|$ của $L$ bằng $4$.`, true], [r`$Q$ khớp hoàn hảo nên chắc chắn đúng với mọi $x$.`, false], [r`Đo thêm tại $x = 10$ là phép thử mạnh, vì hai mô hình chênh nhau $71$.`, true]], r`$Q$: $2, 5, 10, 17$, khớp hết. $L$: $1, 6, 11, 16$, phần dư $1, -1, -1, 1$, tổng $4$.
Khớp trong vùng $0$ đến $3$ không bảo đảm ngoài vùng.
$Q(10) = 122$, $L(10) = 51$, chênh $71$.`, { hint: r`Lập bảng giá trị của cả hai mô hình tại bốn điểm.` }),
    ],
  },
};

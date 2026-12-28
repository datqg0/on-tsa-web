// Giáo trình KH01: Đồ thị, Nội suy & Ngoại suy thực nghiệm
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf, dr } = forModule('kh01');

const LO_XO = { title: 'Chiều dài lò xo khi treo vật', headers: ['Khối lượng treo (g)', '0', '50', '100', '150', '200'], rows: [['Chiều dài (cm)', '12,0', '14,0', '16,0', '18,0', '20,0']] };
const DUONG_CHUAN = { title: 'Độ hấp thụ của dung dịch thuốc nhuộm', headers: ['Nồng độ (mg/L)', '2', '4', '6', '8'], rows: [['Độ hấp thụ', '0,17', '0,29', '0,41', '0,53']] };
const NUOC = { title: 'Số đọc đồng hồ nước', headers: ['Giờ', '6', '8', '9', '12', '16'], rows: [['Số đọc (L)', '1200', '1260', '1320', '1380', '1500']] };
const CAY = { title: 'Chiều cao cây đậu', headers: ['Ngày', '0', '4', '8', '12', '16', '20'], rows: [['Chiều cao (cm)', '3', '7', '17', '29', '35', '37']] };
const TAN = { title: 'Độ tan của một muối', headers: ['Nhiệt độ (°C)', '10', '20', '30', '40'], rows: [['Độ tan (g/100 g nước)', '20', '26', '32', '38']] };

export default {
  1: {
    theory: [
      ['Đọc bảng như đọc một câu chuyện', r`Trước khi tính, hãy trả lời ba câu: đại lượng nào do người làm **chủ động thay đổi** (thường ở hàng đầu), đại lượng nào **đo được**, và đơn vị của từng đại lượng. Sau đó đọc xu hướng bằng lời: khi cái này tăng thì cái kia tăng, giảm hay không đổi?
Có câu trả lời cho ba câu đó, em đã làm được khoảng một phần ba số câu hỏi.`],
      ['Khi nào số liệu là tuyến tính', r`Nếu $x$ tăng những bước **bằng nhau** mà $y$ cũng thay đổi những lượng bằng nhau thì $y = mx + n$. Bảng lò xo bên dưới: cứ thêm $50\text{ g}$ thì dài thêm $2\text{ cm}$.
Nếu các bước $x$ không đều, đừng so các hiệu của $y$. Hãy so các **tỉ số** $\dfrac{\Delta y}{\Delta x}$.`, { kind: 'lines', x: [0, 200], dx: 50, y: [10, 22], dy: 2, xl: 'Khối lượng treo (g)', yl: 'Chiều dài (cm)', series: [{ name: 'Chiều dài', pts: [[0, 12], [50, 14], [100, 16], [150, 18], [200, 20]] }] }],
      ['Hai con số đều có ý nghĩa', r`$n$ là giá trị khi $x = 0$: chiều dài lò xo khi chưa treo gì, số đọc của máy khi chưa có mẫu, phí cố định trước khi dùng. $m$ là lượng $y$ thay đổi khi $x$ tăng **một đơn vị**, và đơn vị của $m$ là đơn vị của $y$ chia cho đơn vị của $x$.
Tuyến tính **không phải** tỉ lệ thuận. Chỉ khi $n = 0$ thì $x$ gấp đôi mới kéo theo $y$ gấp đôi.`],
      ['Đường chuẩn: đo một thứ để biết thứ khác', r`Máy quang phổ không đo được nồng độ, nó đo độ hấp thụ. Người ta đo vài mẫu đã biết nồng độ, dựng đường thẳng, rồi dùng đường đó **đọc ngược**: từ $y$ suy ra $x = \dfrac{y - n}{m}$. Nhiệt kế, cân điện tử, que thử đường huyết đều hoạt động theo cách này.`],
      ['Hai kiểu máy đo sai', r`**Lệch điểm không**: mọi số đọc cùng cộng thêm một lượng. Đường thẳng tịnh tiến lên hoặc xuống, $n$ đổi, $m$ giữ nguyên. Hiệu giữa hai lần đo vẫn đúng.
**Lệch tỉ lệ**: mọi số đọc cùng nhân với một hệ số. Cả $m$ và $n$ cùng nhân lên, hiệu hai lần đo cũng sai.`],
    ],
    types: [
      ['Lập công thức từ bảng', 'Kiểm tra các bước đều, tìm m, tìm n, thử bằng một cột khác.', r`Taxi: đi $3\text{ km}$ trả $45$ nghìn, $5\text{ km}$ trả $73$ nghìn, $8\text{ km}$ trả $115$ nghìn. Cước có tuyến tính không? Phí mở cửa là bao nhiêu?`, [r`$\dfrac{73 - 45}{5 - 3} = 14$; $\dfrac{115 - 73}{8 - 5} = 14$. Hai tỉ số bằng nhau nên tuyến tính, mỗi km $14$ nghìn.`, r`$n = 45 - 3 \cdot 14 = 3$.`, r`Phí mở cửa $3$ nghìn, công thức $y = 14x + 3$.`]],
      ['Đọc ngược từ đường chuẩn', 'Trừ n trước rồi mới chia m.', r`Từ bảng thuốc nhuộm: nồng độ $2$ và $8\text{ mg/L}$ có độ hấp thụ $0{,}17$ và $0{,}53$. Mẫu lạ có độ hấp thụ $0{,}35$. Nồng độ là bao nhiêu?`, [r`$m = \dfrac{0{,}53 - 0{,}17}{8 - 2} = 0{,}06$.`, r`$n = 0{,}17 - 0{,}12 = 0{,}05$.`, r`$x = \dfrac{0{,}35 - 0{,}05}{0{,}06} = 5\text{ mg/L}$.`]],
      ['Mẫu đã pha loãng', 'Đọc ngược ra nồng độ sau pha loãng, rồi nhân với số lần pha loãng.', r`Nước thải quá đậm nên được pha loãng $10$ lần rồi đo, độ hấp thụ $0{,}47$ (dùng đường chuẩn trên). Nồng độ nước thải ban đầu là bao nhiêu?`, [r`Nồng độ trong mẫu đo: $\dfrac{0{,}47 - 0{,}05}{0{,}06} = 7\text{ mg/L}$.`, r`Nước ban đầu đậm gấp $10$: $70\text{ mg/L}$.`, r`Không được nhân độ hấp thụ với $10$, vì phần $n = 0{,}05$ không tỉ lệ với nồng độ.`]],
    ],
    ex: [
      nu(1, r`Lò xo dài bao nhiêu xentimét khi treo vật $120\text{ g}$? (Số thập phân.)`, 16.8, '16,8', r`$m = \dfrac{2}{50} = 0{,}04\text{ cm/g}$, $n = 12$. $y = 12 + 0{,}04 \cdot 120 = 16{,}8$.`, { table: LO_XO }),
      mc(1, r`Trong công thức $y = 0{,}04x + 12$ của lò xo, số $12$ cho biết điều gì?`, ['Lò xo dài thêm 12 cm khi treo thêm 1 g', 'Chiều dài lò xo khi chưa treo vật', 'Khối lượng lớn nhất lò xo chịu được', 'Chiều dài lớn nhất của lò xo'], 1, r`$12$ là giá trị $y$ khi $x = 0$, tức là khi chưa treo gì.`, { table: LO_XO }),
      nu(1, r`Một cây nến cao $20\text{ cm}$ cháy đều, sau $3$ giờ còn $14\text{ cm}$. Sau bao nhiêu giờ kể từ lúc đốt thì nến cháy hết?`, 10, '10', r`Mỗi giờ ngắn đi $2\text{ cm}$. $20 : 2 = 10$ giờ.`),
      nu(2, r`Mẫu lạ có độ hấp thụ $0{,}44$. Nồng độ thuốc nhuộm là bao nhiêu mg/L? (Số thập phân.)`, 6.5, '6,5', r`$y = 0{,}06x + 0{,}05$. $x = \dfrac{0{,}44 - 0{,}05}{0{,}06} = 6{,}5$.`, { table: DUONG_CHUAN, trap: r`$0{,}44 : 0{,}06 \approx 7{,}3$ là quên trừ $n$.` }),
      tf(2, r`Dùng bảng lò xo, xét các phát biểu.`, [[r`Treo vật nặng gấp đôi thì lò xo dài gấp đôi.`, false], [r`Treo vật nặng gấp đôi thì độ **dãn** gấp đôi.`, true], [r`Cần treo $175\text{ g}$ để lò xo dài $19\text{ cm}$.`, true]], r`a) $100\text{ g}$ cho $16$, $200\text{ g}$ cho $20$, không gấp đôi. Sai.
b) Độ dãn (chiều dài trừ $12$) là $4$ và $8\text{ cm}$, tỉ lệ thuận. Đúng.
c) $\dfrac{19 - 12}{0{,}04} = 175$. Đúng.`, { table: LO_XO }),
      nu(2, r`Nhiệt kế hỏng: trong nước đá đang tan chỉ $2$ độ, trong hơi nước sôi chỉ $97$ độ. Khi nó chỉ $40$ độ thì nhiệt độ thật là bao nhiêu độ C?`, 40, '40', r`Số chỉ $= mT + n$ với $n = 2$, $m = \dfrac{97 - 2}{100} = 0{,}95$. $T = \dfrac{40 - 2}{0{,}95} = 40$. Đây là nhiệt độ duy nhất nhiệt kế này chỉ đúng.`, { hint: r`Hai mốc thật là $0$ và $100$ độ.` }),
      mc(3, r`Máy đo độ hấp thụ bị lệch, mọi số đọc đều cao hơn thật $0{,}03$. Người đo dựng đường chuẩn **bằng chính máy đó** rồi đo mẫu lạ cũng bằng máy đó. Nồng độ tính ra sẽ`, ['Cao hơn thật 0,5 mg/L', 'Thấp hơn thật 0,5 mg/L', 'Đúng với giá trị thật', 'Không thể xác định'], 2, r`Đường chuẩn đo được là $y = 0{,}06x + 0{,}08$, số đọc của mẫu cũng cao thêm $0{,}03$. Khi trừ $n$, hai phần lệch triệt tiêu. Đây là lí do người ta dựng đường chuẩn trên chính máy sẽ dùng.`, { table: DUONG_CHUAN, hint: r`Viết $x = \frac{y - n}{m}$ rồi xem $y$ và $n$ cùng đổi ra sao.` }),
      nu(3, r`Mẫu nước được pha loãng $5$ lần rồi đo, độ hấp thụ $0{,}23$. Sau đó người ta phát hiện mẫu này thật ra chỉ được pha loãng $4$ lần. Nồng độ đúng của nước ban đầu là bao nhiêu mg/L?`, 12, '12', r`Nồng độ trong cuvet: $\dfrac{0{,}23 - 0{,}05}{0{,}06} = 3\text{ mg/L}$. Pha loãng $4$ lần: $3 \cdot 4 = 12$.`, { table: DUONG_CHUAN }),
    ],
  },
  2: {
    theory: [
      ['Số cộng dồn và số trong từng khoảng', r`Đồng hồ nước, công tơ điện, số ca nhiễm tích luỹ, quãng đường đi được đều là số **cộng dồn**: chúng chỉ tăng. Muốn biết lúc nào nhanh, phải lấy hiệu hai lần đọc rồi chia cho khoảng thời gian.
$$\text{tốc độ trung bình} = \frac{\text{số sau} - \text{số trước}}{\text{giờ sau} - \text{giờ trước}}$$`],
      ['Khoảng thời gian không đều', r`Đề hay cho các mốc lệch nhau: $6$ giờ, $8$ giờ, $9$ giờ, $12$ giờ. Nếu chỉ nhìn hiệu $60, 60, 60$ em sẽ tưởng tốc độ không đổi. Chia cho $2$, $1$, $3$ giờ được $30, 60, 20$: khoảng giữa nhanh nhất.`],
      ['Trên đồ thị, tốc độ là độ dốc', r`Đoạn càng dốc thì càng nhanh. Đoạn nằm ngang nghĩa là đứng yên, không có gì chảy, không tăng thêm. Đường cong dốc dần lên là đang nhanh lên, thoải dần là đang chậm lại, dù giá trị **vẫn tăng**.`, { kind: 'lines', x: [0, 20], dx: 4, y: [0, 40], dy: 10, xl: 'Ngày', yl: 'Chiều cao (cm)', series: [{ name: 'Cây đậu', pts: [[0, 3], [4, 7], [8, 17], [12, 29], [16, 35], [20, 37]] }] }],
      ['Trung bình cả quá trình', r`Tốc độ trung bình cả quá trình là **tổng thay đổi chia tổng thời gian**. Lấy trung bình cộng các tốc độ từng khoảng chỉ đúng khi các khoảng dài bằng nhau.`],
      ['Dự báo từ khoảng gần nhất', r`Khi đề nói "nếu tốc độ của khoảng cuối tiếp tục", lấy số đọc cuối cộng với tốc độ cuối nhân thời gian. Không dùng tốc độ trung bình của cả quá trình. Đọc kĩ xem đề giả sử tốc độ nào tiếp tục.`],
    ],
    types: [
      ['Tìm khoảng nhanh nhất', 'Thêm hai hàng nháp dưới bảng: hiệu số đọc, rồi chia cho độ dài khoảng.', r`Theo bảng đồng hồ nước: số đọc lúc $6, 8, 9, 12, 16$ giờ là $1200, 1260, 1320, 1380, 1500$ lít. Khoảng nào dùng nước nhanh nhất?`, [r`Hiệu: $60, 60, 60, 120$.`, r`Độ dài khoảng: $2, 1, 3, 4$ giờ. Tốc độ: $30, 60, 20, 30\text{ L/giờ}$.`, r`Nhanh nhất từ $8$ đến $9$ giờ. Hiệu lớn nhất ($120$) lại không phải nhanh nhất.`]],
      ['Dự báo theo khoảng cuối', 'Số cuối cộng tốc độ khoảng cuối nhân thời gian thêm.', r`Vẫn bảng đó. Nếu tốc độ của khoảng cuối tiếp tục, lúc $20$ giờ đồng hồ chỉ bao nhiêu?`, [r`Tốc độ khoảng cuối: $30\text{ L/giờ}$.`, r`Từ $16$ đến $20$ giờ thêm $4 \cdot 30 = 120$.`, r`$1500 + 120 = 1620$ lít.`]],
      ['Ước lượng giá trị ở giữa hai mốc', 'Coi tốc độ trong khoảng là đều.', r`Ước lượng số đọc lúc $11$ giờ.`, [r`$11$ giờ nằm trong khoảng $9$ đến $12$, tốc độ $20\text{ L/giờ}$.`, r`$1320 + 2 \cdot 20 = 1360$ lít.`, r`Đây là ước lượng: thật ra nước có thể được dùng dồn vào một lúc.`]],
    ],
    ex: [
      nu(1, r`Tốc độ dùng nước trung bình từ $6$ đến $16$ giờ là bao nhiêu lít mỗi giờ?`, 30, '30', r`$\dfrac{1500 - 1200}{16 - 6} = 30$.`, { table: NUOC }),
      mc(1, r`Cây đậu lớn nhanh nhất trong khoảng nào?`, ['Ngày 0 đến 4', 'Ngày 4 đến 8', 'Ngày 8 đến 12', 'Ngày 16 đến 20'], 2, r`Các khoảng dài bằng nhau nên so hiệu: $4, 10, 12, 6, 2$. Lớn nhất ở khoảng $8$ đến $12$.`, { table: CAY, trap: r`Ngày $20$ cây cao nhất nhưng lúc đó gần như ngừng lớn.` }),
      nu(1, r`Từ ngày $4$ đến ngày $8$ cây đậu cao thêm trung bình bao nhiêu xentimét mỗi ngày? (Số thập phân.)`, 2.5, '2,5', r`$\dfrac{17 - 7}{4} = 2{,}5$.`, { table: CAY }),
      nu(2, r`Coi cây lớn đều trong từng khoảng. Cây cao $20\text{ cm}$ vào ngày thứ mấy?`, 9, '9', r`$20$ nằm giữa $17$ (ngày $8$) và $29$ (ngày $12$), tốc độ $3\text{ cm/ngày}$. $8 + \dfrac{20 - 17}{3} = 9$.`, { table: CAY }),
      mu(2, r`Dựa vào bảng cây đậu, chọn các nhận định đúng.`, ['Từ ngày 12, cây lớn chậm dần', 'Từ ngày 12, cây thấp dần', 'Từ ngày 0 đến ngày 12, tốc độ lớn tăng dần qua từng khoảng', 'Tốc độ trung bình cả 20 ngày là 1,7 cm/ngày'], [0, 2, 3], r`Hiệu từng khoảng: $4, 10, 12, 6, 2$. Trước ngày $12$ tăng dần, sau đó giảm dần nhưng vẫn dương nên cây vẫn cao lên. Trung bình: $\dfrac{37 - 3}{20} = 1{,}7$.`, { table: CAY, trap: 'Lớn chậm lại khác với thấp đi.' }),
      nu(2, r`Pin điện thoại: lúc $8$ giờ còn $90\%$, $10$ giờ còn $78\%$, $13$ giờ còn $48\%$. Nếu tốc độ tụt của khoảng cuối tiếp tục, pin về $0\%$ lúc mấy giờ? (Số thập phân.)`, 17.8, '17,8', r`Khoảng cuối tụt $30\%$ trong $3$ giờ, tức $10\%$ mỗi giờ. $48 : 10 = 4{,}8$ giờ. $13 + 4{,}8 = 17{,}8$, tức $17$ giờ $48$ phút.`),
      nu(3, r`Một bể đang có $100\text{ L}$ thì mở vòi vào, sau $5$ phút có $160\text{ L}$. Lúc đó mở thêm vòi xả, sau $10$ phút nữa còn $130\text{ L}$. Vòi xả chảy bao nhiêu lít mỗi phút?`, 15, '15', r`Vòi vào: $\dfrac{60}{5} = 12\text{ L/phút}$. Khi cả hai mở, thay đổi $\dfrac{130 - 160}{10} = -3\text{ L/phút}$. Vòi xả: $12 + 3 = 15$.`, { hint: r`Tốc độ thay đổi bằng vào trừ ra.` }),
      tf(3, r`Số ca bệnh **tích luỹ** cuối các tuần $1$ đến $5$ là $20, 60, 140, 200, 230$.`, [[r`Số ca mới nhiều nhất ở tuần $3$.`, true], [r`Tuần $5$ dịch đang nặng nhất vì tổng số ca cao nhất.`, false], [r`Từ tuần $4$ số ca mới mỗi tuần giảm.`, true], [r`Số ca mới tuần $5$ bằng $\dfrac{1}{2}$ số ca mới tuần $4$.`, true]], r`Ca mới từng tuần: $20, 40, 80, 60, 30$. Nhiều nhất ở tuần $3$, từ tuần $4$ giảm ($60$, rồi $30$). Tổng tích luỹ luôn tăng nên không cho biết tuần nào nặng nhất.`, { hint: 'Viết ra số ca mới của từng tuần.' }),
    ],
  },
  3: {
    theory: [
      ['Trong vùng đo và ngoài vùng đo', r`**Nội suy**: đoán giá trị ở giữa các điểm đã đo. Có số liệu chặn hai bên nên thường đáng tin. **Ngoại suy**: đoán ra ngoài. Không có gì bảo đảm quy luật vẫn đúng.
Hai việc dùng **cùng một phép tính**, chỉ khác độ tin cậy. Vì thế câu hỏi thường gồm hai phần: tính ra bao nhiêu, và có nên tin không.`],
      ['Vì sao quy luật gãy', r`Mỗi hiện tượng có giới hạn riêng: lò xo kéo quá thì không co lại, nước đến $100$ độ thì sôi chứ không nóng thêm, enzyme quá nóng thì mất hoạt tính, dung dịch tới lúc bão hoà. Câu hỏi "vì sao dự đoán kém tin cậy" luôn có hai ý: điểm nằm ngoài vùng đo, và một lí do vật lí khiến quy luật đổi.`],
      ['Sai số ngẫu nhiên và sai số hệ thống', r`**Ngẫu nhiên**: lần cao lần thấp quanh giá trị thật. Đo nhiều lần rồi lấy trung bình thì giảm được.
**Hệ thống**: lần nào cũng lệch về một phía (cân chưa chỉnh về $0$, thước bị mòn đầu, đồng hồ chạy nhanh). Đo thêm bao nhiêu lần trung bình vẫn lệch. Phải chỉnh máy hoặc so với một chuẩn.
Các lần đo rất sát nhau chỉ chứng tỏ sai số ngẫu nhiên nhỏ, không chứng tỏ kết quả đúng.`],
      ['Độ trễ của cảm biến', r`Nhúng nhiệt kế vào nước nóng, số chỉ không nhảy ngay mà bò dần lên. Đọc quá sớm thì thấp hơn thật. Khi đại lượng đang tăng, máy có độ trễ luôn báo thấp hơn thật; khi đang giảm thì báo cao hơn. Muốn đúng, đợi số chỉ ổn định.`],
      ['Điểm lạc: bỏ hay giữ?', r`Một điểm nằm xa đường xu hướng cần được **đo lại**. Chỉ được bỏ khi có lí do rõ ràng (tràn mẫu, ghi nhầm). Bỏ vì nó làm hỏng đường thẳng đẹp là gian dối.`],
    ],
    types: [
      ['Nội suy tuyến tính', 'Tìm hai mốc kẹp giá trị cần đoán, đi theo tỉ lệ.', r`Độ tan ở $20°C$ là $26\text{ g}$, ở $30°C$ là $32\text{ g}$ (trong $100\text{ g}$ nước). Ước lượng độ tan ở $24°C$.`, [r`$24$ nằm giữa $20$ và $30$, đi được $\dfrac{4}{10}$ đoạn.`, r`Độ tan tăng $6\text{ g}$ cả đoạn, nên thêm $0{,}4 \cdot 6 = 2{,}4$.`, r`$26 + 2{,}4 = 28{,}4\text{ g}$.`]],
      ['Đánh giá một dự đoán', 'Vùng đo từ đâu đến đâu, có lí do nào khiến quy luật đổi?', r`Bảng chỉ đo từ $10$ đến $40°C$. Có người dùng cùng quy luật để tính độ tan ở $110°C$. Nhận xét.`, [r`Phép tính cho $38 + 0{,}6 \cdot 70 = 80\text{ g}$.`, r`$110°C$ ở xa ngoài vùng đo $10$ đến $40$: ngoại suy.`, r`Ở áp suất thường nước đã sôi ở $100°C$, nên điều kiện "trong $100\text{ g}$ nước lỏng" không còn. Kết quả không đáng tin.`]],
      ['Nhận ra loại sai số', 'So nhiều lần đo với giá trị thật: lệch một phía hay hai phía?', r`Quả cân chuẩn $200\text{ g}$ được cân $4$ lần: $203{,}1$; $202{,}9$; $203{,}0$; $203{,}0$. Kết luận gì? Vật khác cân được $158{,}0\text{ g}$ thì thật ra nặng khoảng bao nhiêu?`, [r`Bốn lần rất sát nhau: sai số ngẫu nhiên nhỏ.`, r`Tất cả đều cao hơn $200$ khoảng $3\text{ g}$: sai số hệ thống.`, r`Nếu lệch điểm không, vật kia nặng khoảng $155{,}0\text{ g}$. Muốn chắc là lệch điểm không hay lệch tỉ lệ, phải cân thêm một quả chuẩn khác.`]],
    ],
    ex: [
      nu(1, r`Ước lượng độ tan ở $35°C$ (g trong $100\text{ g}$ nước).`, 35, '35', r`Giữa $30$ và $40$: $\dfrac{32 + 38}{2} = 35$.`, { table: TAN }),
      mc(1, r`Dự đoán nào là **nội suy**?`, ['Độ tan ở 5°C', 'Độ tan ở 27°C', 'Độ tan ở 45°C', 'Độ tan ở 60°C'], 1, r`Vùng đo từ $10$ đến $40°C$. Chỉ $27$ nằm trong.`, { table: TAN }),
      mc(1, r`Đo chiều dài một thanh $5$ lần bằng thước bị mòn mất $2\text{ mm}$ ở đầu số $0$. Lấy trung bình $5$ lần thì`, ['Hết sai số vì đã lấy trung bình', 'Vẫn lệch khoảng 2 mm', 'Lệch khoảng 0,4 mm', 'Lệch khoảng 10 mm'], 1, r`Lần nào cũng lệch cùng một lượng nên trung bình vẫn lệch đúng lượng đó.`),
      dr(2, r`Ghép mỗi tình huống với loại vấn đề.`, ['sai số hệ thống', 'sai số ngẫu nhiên', 'độ trễ cảm biến', 'ngoại suy'], [['Cân chưa chỉnh về 0 trước khi đo', 'sai số hệ thống'], ['Năm bạn bấm giờ cùng một lượt chạy, kết quả lệch nhau vài phần trăm giây về cả hai phía', 'sai số ngẫu nhiên'], ['Nhúng nhiệt kế 3 giây đã đọc', 'độ trễ cảm biến'], ['Đo trong 5 năm rồi đoán cho 50 năm sau', 'ngoại suy']], r`Lệch cố định về một phía là hệ thống. Lúc cao lúc thấp là ngẫu nhiên. Đọc khi máy chưa ổn định là độ trễ. Đoán ngoài vùng đo là ngoại suy.`),
      nu(2, r`Cân lệch điểm không: để trống vẫn chỉ $1{,}5\text{ g}$. Cốc rỗng cân được $51{,}5\text{ g}$, cốc có muối cân được $76{,}2\text{ g}$. Khối lượng muối là bao nhiêu gam? (Số thập phân.)`, 24.7, '24,7', r`$76{,}2 - 51{,}5 = 24{,}7$. Phần lệch có ở cả hai lần nên tự triệt tiêu khi trừ.`, { trap: r`Trừ thêm $1{,}5$ nữa là sửa hai lần.` }),
      nu(2, r`Một phản ứng enzyme có tốc độ $4, 8, 12$ (đơn vị) ở $10, 20, 30°C$. Kéo dài đường thẳng thì ở $80°C$ tốc độ là bao nhiêu? (Chỉ tính, chưa xét có đáng tin không.)`, 32, '32', r`Mỗi $10°C$ thêm $4$: $12 + 5 \cdot 4 = 32$. Con số này không đáng tin, vì ở $80°C$ đa số enzyme đã biến tính và tốc độ gần bằng $0$.`),
      mc(3, r`Nhiệt độ một lò đang **giảm** đều. Cảm biến có độ trễ $2$ phút: nó hiện nhiệt độ của $2$ phút trước. Lò giảm $3°C$ mỗi phút. Khi cảm biến chỉ $180°C$, nhiệt độ thật là`, ['174°C', '177°C', '183°C', '186°C'], 0, r`$180$ là nhiệt độ của $2$ phút trước. Từ đó đến giờ giảm thêm $2 \cdot 3 = 6$ độ: $174°C$.`, { hint: 'Lò đang nguội đi, vậy bây giờ phải nóng hơn hay nguội hơn số cảm biến hiện?' }),
      mu(3, r`Một nhóm đo thời gian rơi ở độ cao $1$ đến $5\text{ m}$. Điểm $4\text{ m}$ lệch hẳn khỏi đường cong. Những cách xử lí nào **hợp lí**?`, ['Đo lại ở độ cao 4 m vài lần', 'Xoá điểm đó vì nó làm đồ thị xấu', 'Xem lại sổ ghi xem có ghi nhầm hoặc có sự cố lúc đo không', 'Sửa số cho khớp với đường cong', 'Giữ điểm đó trong báo cáo và nói rõ nó bất thường'], [0, 2, 4], r`Điểm lạ cần kiểm tra và báo cáo trung thực. Xoá hay sửa chỉ vì không hợp ý là làm sai dữ liệu.`),
    ],
  },
};

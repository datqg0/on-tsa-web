// Giáo trình KH02: Bảo toàn, Phối trộn & Kế toán vật chất
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf, dr } = forModule('kh02');

const HO = { title: 'Nước của một hồ chứa trong tháng 6 (nghìn m³)', headers: ['Khoản', 'Lượng'], rows: [['Có đầu tháng', '500'], ['Suối chảy vào', '120'], ['Mưa rơi trực tiếp', '30'], ['Xả tưới', '160'], ['Bốc hơi', '45'], ['Đo được cuối tháng', '425']] };
const GHEP = { title: 'Đường huyết 6 người, đo cùng lúc bằng hai máy (mmol/L)', headers: ['Người', '1', '2', '3', '4', '5', '6'], rows: [['Máy A (chuẩn)', '5,0', '6,0', '7,0', '8,0', '5,5', '6,5'], ['Máy B', '5,4', '5,8', '7,6', '8,2', '5,9', '6,9']] };

export default {
  1: {
    theory: [
      ['Vẽ hộp, vẽ mũi tên', r`Mọi bài bảo toàn đều bắt đầu bằng một cái hộp: hồ nước, cơ thể, lò phản ứng, kho hàng. Vẽ mũi tên đi vào, mũi tên đi ra. Khi đó
$$\text{cuối} = \text{đầu} + \text{vào} - \text{ra}.$$
Chỉ có một phương trình, nên biết hết trừ một đại lượng là tính được đại lượng còn lại.`],
      ['Phần chưa giải trình', r`Tính số cuối **theo sổ sách**, so với số **đo thật**. Chênh lệch là phần chưa giải trình: thực tế ít hơn sổ thì có dòng ra chưa ghi (rò rỉ, thấm, bay hơi), nhiều hơn sổ thì có dòng vào chưa ghi.
Chênh lệch cũng có thể do phép đo sai. Vì vậy nó là **gợi ý** để tìm tiếp, chưa phải bằng chứng về nguyên nhân.`],
      ['Bảo toàn khối lượng và nguyên tố trong hoá học', r`Tổng khối lượng trước phản ứng bằng tổng khối lượng sau. Số mol từng nguyên tố cũng không đổi. Nếu cân bình hở thấy nhẹ đi, phần mất là khí thoát ra: đo được khối lượng khí mà không cần thu khí.
Nếu nặng thêm (sắt gỉ, đồng nung trong không khí), phần thêm là chất lấy từ không khí.`],
      ['Hiệu suất và hao hụt', r`Hiệu suất $= \dfrac{\text{có ích}}{\text{đưa vào}}$. Qua nhiều công đoạn, hiệu suất **nhân** với nhau: $80\%$ rồi $90\%$ còn $72\%$. Đi ngược từ thành phẩm về nguyên liệu thì **chia**.`],
      ['Trạng thái cân bằng động', r`Khi lượng trong hộp không đổi theo thời gian thì tốc độ vào bằng tốc độ ra, dù vẫn có dòng chảy liên tục. Thời gian lưu trung bình bằng lượng trong hộp chia cho tốc độ dòng: hồ $600\text{ m}^3$ có dòng $20\text{ m}^3$/ngày thì nước lưu trung bình $30$ ngày.`],
    ],
    types: [
      ['Tìm phần chưa giải trình', 'Tính theo sổ, trừ số đo.', r`Hồ chứa trong bảng: đầu tháng $500$, vào $120 + 30$, ra $160 + 45$, đo cuối tháng $425$ (nghìn $\text{m}^3$). Lượng chưa giải trình là bao nhiêu?`, [r`Theo sổ: $500 + 150 - 205 = 445$.`, r`Đo được $425$, ít hơn sổ $20$.`, r`Có khoảng $20$ nghìn $\text{m}^3$ ra khỏi hồ mà chưa ghi, có thể do thấm. Muốn chắc phải đo thấm trực tiếp.`]],
      ['Khối lượng khí thoát ra', 'Cân bình hở trước và sau.', r`Cho $10{,}0\text{ g}$ đá vôi vào bình chứa $100{,}0\text{ g}$ dung dịch axit dư. Phản ứng xong, khối lượng trong bình còn $106{,}7\text{ g}$. Khí $\text{CO}_2$ thoát ra bao nhiêu gam? Đá vôi chứa bao nhiêu phần trăm $\text{CaCO}_3$ ($M = 100$; $\text{CO}_2$: $44$)?`, [r`Trước: $110{,}0\text{ g}$, sau $106{,}7\text{ g}$. Khí: $3{,}3\text{ g}$.`, r`Số mol $\text{CO}_2$: $\dfrac{3{,}3}{44} = 0{,}075$, bằng số mol $\text{CaCO}_3$, tức $7{,}5\text{ g}$.`, r`Chiếm $75\%$ mẫu đá vôi.`]],
      ['Chuỗi công đoạn', 'Đi xuôi thì nhân hiệu suất, đi ngược thì chia.', r`Sấy cà phê: phơi giữ lại $40\%$ khối lượng, rang giữ lại $80\%$. Cần bao nhiêu kilôgam quả tươi để có $16\text{ kg}$ cà phê rang?`, [r`Trước khi rang: $16 : 0{,}8 = 20\text{ kg}$.`, r`Trước khi phơi: $20 : 0{,}4 = 50\text{ kg}$.`]],
    ],
    ex: [
      nu(1, r`Theo sổ sách, cuối tháng $6$ hồ phải có bao nhiêu nghìn $\text{m}^3$ nước?`, 445, '445', r`$500 + 120 + 30 - 160 - 45 = 445$.`, { table: HO }),
      nu(1, r`Đun $50\text{ g}$ một muối ngậm nước đến khi khối lượng không đổi, còn $32\text{ g}$. Nước chiếm bao nhiêu phần trăm khối lượng muối ban đầu?`, 36, '36', r`Nước mất đi $18\text{ g}$: $\dfrac{18}{50} = 36\%$.`),
      mc(1, r`Đốt magie trong không khí, cân thấy chất rắn sau khi đốt **nặng hơn** magie ban đầu. Lí do là`, ['Nhiệt có khối lượng', 'Magie kết hợp với oxi trong không khí', 'Cân bị sai do nóng', 'Khối lượng không bảo toàn trong phản ứng cháy'], 1, r`Phần nặng thêm chính là oxi đã kết hợp. Nếu tính cả oxi thì khối lượng trước và sau bằng nhau.`),
      nu(2, r`Một người uống $1{,}8\text{ L}$ nước, thức ăn cung cấp $0{,}9\text{ L}$, chuyển hoá tạo ra $0{,}3\text{ L}$. Nước tiểu $1{,}5\text{ L}$, mồ hôi và hơi thở $1{,}0\text{ L}$, phân $0{,}1\text{ L}$. Lượng nước trong cơ thể tăng bao nhiêu lít? (Số thập phân.)`, 0.4, '0,4', r`Vào $3{,}0$, ra $2{,}6$. Tăng $0{,}4\text{ L}$.`),
      nu(2, r`Nhà máy điện có lò hơi hiệu suất $90\%$, tuabin $40\%$, máy phát $95\%$. Hiệu suất chung là bao nhiêu phần trăm? (Số thập phân.)`, 34.2, '34,2', r`$0{,}9 \cdot 0{,}4 \cdot 0{,}95 = 0{,}342$.`, { trap: r`Lấy trung bình cộng ba hiệu suất.` }),
      nu(2, r`Bể cá $300\text{ L}$ được thay nước liên tục $25\text{ L}$ mỗi giờ, mực nước không đổi. Nước lưu trong bể trung bình bao nhiêu giờ?`, 12, '12', r`$300 : 25 = 12$ giờ.`),
      nu(3, r`Nung $20\text{ g}$ $\text{CaCO}_3$ một thời gian, còn $15{,}6\text{ g}$ chất rắn. Bao nhiêu phần trăm $\text{CaCO}_3$ đã phân huỷ? ($\text{CaCO}_3 = 100$, $\text{CO}_2 = 44$)`, 50, '50', r`Khí thoát ra $4{,}4\text{ g}$, tức $0{,}1$ mol. Ứng với $0{,}1$ mol $\text{CaCO}_3 = 10\text{ g}$ đã phân huỷ, chiếm $50\%$.`, { hint: r`Chất rắn nhẹ đi vì khí nào thoát ra?`, trap: r`$\dfrac{4{,}4}{20} = 22\%$ là phần khối lượng mất, không phải phần đã phân huỷ.` }),
      tf(3, r`Dựa vào bảng hồ chứa, xét các kết luận về phần chênh giữa sổ sách và số đo.`, [[r`Sổ sách cao hơn số đo $20$ nghìn $\text{m}^3$.`, true], [r`Số liệu chứng minh hồ bị thấm $20$ nghìn $\text{m}^3$.`, false], [r`Nếu lượng xả tưới thật ra là $180$ thay vì $160$ thì sổ và số đo khớp nhau.`, true], [r`Đo lượng nước thấm qua đáy hồ sẽ giúp kiểm tra giả thuyết thấm.`, true]], r`a) $445 - 425 = 20$. Đúng.
b) Chênh lệch có thể do thấm, do ghi thiếu, hoặc do đo mực nước sai. Bảng chưa chứng minh được. Sai.
c) Ra thêm $20$ thì sổ còn $425$. Đúng.
d) Đúng, đó là cách đo trực tiếp.`, { table: HO }),
    ],
  },
  2: {
    theory: [
      ['Cộng được lượng, không cộng được nồng độ', r`Trộn $1\text{ L}$ nước $20°C$ với $1\text{ L}$ nước $60°C$ không thành $80°C$. Nhiệt độ, nồng độ, giá mỗi kilôgam là những con số "trên một đơn vị", không cộng được.
Cái cộng được là **lượng**: lượng muối, lượng nhiệt, số tiền. Vì vậy đổi hết ra lượng, cộng lại, rồi chia cho tổng lượng nền.`],
      ['Trung bình có trọng số', r`Trộn $m_1$ có nồng độ $c_1$ với $m_2$ có nồng độ $c_2$:
$$c = \frac{m_1c_1 + m_2c_2}{m_1 + m_2}.$$
Kết quả luôn nằm **giữa** $c_1$ và $c_2$, lệch về phía có nhiều hơn. Chỉ khi $m_1 = m_2$ mới bằng trung bình cộng. Dùng nhận xét này để loại nhanh phương án sai.`],
      ['Sơ đồ đường chéo', r`Từ công thức trên suy ra $\dfrac{m_1}{m_2} = \dfrac{|c_2 - c|}{|c - c_1|}$: tỉ lệ hai lượng **ngược** với khoảng cách đến kết quả. Muốn có $30\%$ từ $20\%$ và $60\%$: khoảng cách là $10$ và $30$, nên $m_{20} : m_{60} = 30 : 10 = 3 : 1$.`],
      ['Cân bằng nhiệt', r`Trộn hai vật khác nhiệt độ trong bình cách nhiệt: nhiệt toả bằng nhiệt thu, $m_1c_1(t_1 - t) = m_2c_2(t - t_2)$. Cùng một chất thì nhiệt dung riêng triệt tiêu, trở về công thức trung bình có trọng số.
Nếu có nhiệt mất ra ngoài, nhiệt độ thật thấp hơn tính toán.`],
      ['Chọn đúng lượng nền', r`Nồng độ phần trăm khối lượng thì nền là khối lượng. Nồng độ mol thì nền là thể tích. Mật độ dân số thì nền là diện tích, năng suất thì nền là diện tích, điểm trung bình thì nền là số tín chỉ. Đọc phần "trên một ..." của đơn vị để biết nền.`],
    ],
    types: [
      ['Trộn hai nguồn', 'Tính lượng từng nguồn, cộng, chia tổng nền.', r`Trộn $200\text{ g}$ dung dịch đường $10\%$ với $300\text{ g}$ dung dịch $25\%$. Nồng độ mới là bao nhiêu?`, [r`Đường: $20 + 75 = 95\text{ g}$.`, r`Tổng $500\text{ g}$.`, r`$\dfrac{95}{500} = 19\%$. Nằm giữa $10$ và $25$, gần $25$ hơn: hợp lí.`]],
      ['Tìm tỉ lệ trộn', 'Khoảng cách ngược.', r`Có nước $90°C$ và nước $25°C$. Pha thế nào để được $6{,}5\text{ L}$ nước $40°C$ (bỏ qua mất nhiệt)?`, [r`Khoảng cách từ $40$: đến $90$ là $50$, đến $25$ là $15$.`, r`Tỉ lệ nóng : nguội $= 15 : 50 = 3 : 10$.`, r`Tổng $13$ phần ứng với $6{,}5\text{ L}$, mỗi phần $0{,}5\text{ L}$: $1{,}5\text{ L}$ nóng và $5\text{ L}$ nguội.`]],
      ['Thay bớt nhiều lần', 'Mỗi lần giữ lại một tỉ lệ thì nhân tỉ lệ đó.', r`Bình $10\text{ L}$ chứa nước muối $16\%$. Rút $5\text{ L}$ rồi đổ đầy nước ngọt, làm hai lần. Nồng độ cuối?`, [r`Mỗi lần giữ lại một nửa lượng muối.`, r`Sau hai lần còn $16\% \cdot \dfrac{1}{2} \cdot \dfrac{1}{2} = 4\%$.`]],
    ],
    ex: [
      nu(1, r`Trộn $2\text{ kg}$ gạo giá $18$ nghìn/kg với $3\text{ kg}$ gạo giá $28$ nghìn/kg. Giá mỗi kilôgam gạo trộn là bao nhiêu nghìn đồng?`, 24, '24', r`$\dfrac{36 + 84}{5} = 24$.`, { trap: r`$23$ là trung bình cộng, chỉ đúng khi hai loại bằng khối lượng.` }),
      nu(1, r`Đổ $300\text{ g}$ nước $80°C$ vào $200\text{ g}$ nước $20°C$, bỏ qua mất nhiệt. Nhiệt độ cuối là bao nhiêu độ C?`, 56, '56', r`$\dfrac{300 \cdot 80 + 200 \cdot 20}{500} = 56$.`),
      mc(1, r`Trộn một ít dung dịch $5\%$ với **nhiều** dung dịch $15\%$. Nồng độ thu được có thể là`, ['4%', '8%', '12%', '20%'], 2, r`Phải nằm giữa $5$ và $15$, và gần $15$ hơn vì dung dịch đó nhiều hơn. Chỉ $12\%$ phù hợp.`),
      nu(2, r`Hợp kim I chứa $40\%$ đồng, hợp kim II chứa $70\%$ đồng. Cần bao nhiêu kilôgam hợp kim I để trộn thành $12\text{ kg}$ hợp kim chứa $60\%$ đồng?`, 4, '4', r`Khoảng cách từ $60$: đến $40$ là $20$, đến $70$ là $10$. Tỉ lệ I : II $= 10 : 20 = 1 : 2$. I chiếm $\dfrac{1}{3}$ của $12$: $4\text{ kg}$.`),
      nu(2, r`Lớp A có $30$ em, trung bình $7{,}0$. Lớp B có $20$ em, trung bình $8{,}0$. Trung bình chung hai lớp là bao nhiêu? (Số thập phân.)`, 7.4, '7,4', r`$\dfrac{210 + 160}{50} = 7{,}4$.`),
      nu(2, r`Người ta trộn $2\text{ kg}$ thức ăn X ($12\text{ MJ/kg}$) với một lượng thức ăn Y ($18\text{ MJ/kg}$) để được hỗn hợp $16\text{ MJ/kg}$. Cần bao nhiêu kilôgam Y?`, 4, '4', r`$24 + 18y = 16(2 + y) \Rightarrow 2y = 8 \Rightarrow y = 4$.`),
      nu(3, r`Tính theo lí thuyết, trộn $200\text{ g}$ nước $90°C$ với $300\text{ g}$ nước $20°C$ được $48°C$. Thực tế đo được $45°C$. Nhiệt mất ra ngoài là bao nhiêu kilôjun? Lấy $c = 4{,}2\text{ J/(g}\cdot\text{K)}$. (Số thập phân.)`, 6.3, '6,3', r`$500\text{ g}$ nước thấp hơn $3$ độ: $500 \cdot 4{,}2 \cdot 3 = 6300\text{ J} = 6{,}3\text{ kJ}$.`, { hint: r`So trạng thái cuối thực tế với trạng thái cuối lí thuyết.` }),
      tf(3, r`Bệnh viện I chữa khỏi $90\%$ ca nhẹ và $30\%$ ca nặng. Bệnh viện II chữa khỏi $85\%$ ca nhẹ và $20\%$ ca nặng. Bệnh viện I nhận $100$ ca nhẹ, $400$ ca nặng; bệnh viện II nhận $400$ ca nhẹ, $100$ ca nặng.`, [[r`Tỉ lệ khỏi chung của bệnh viện I là $42\%$.`, true], [r`Tỉ lệ khỏi chung của bệnh viện II cao hơn bệnh viện I.`, true], [r`Vậy người bệnh nặng nên chọn bệnh viện II.`, false]], r`I: $90 + 120 = 210$ trên $500$, $42\%$. II: $340 + 20 = 360$ trên $500$, $72\%$.
Bệnh viện I tốt hơn ở **cả hai** loại ca, nhưng tỉ lệ chung thấp hơn vì nhận nhiều ca nặng. Người bệnh nặng nên chọn I ($30\%$ so với $20\%$). Hiện tượng này gọi là nghịch lí Simpson: trọng số khác nhau làm đảo kết quả chung.`, { hint: 'Tính số người khỏi của từng loại rồi mới cộng.' }),
    ],
  },
  3: {
    theory: [
      ['Vì sao đo ghép cặp', r`Muốn so hai máy đo, cho mỗi máy đo một nhóm người khác nhau là cách dở: người này vốn khác người kia, ta không biết chênh lệch do máy hay do người. Cho **cả hai máy cùng đo một người** thì phần khác nhau giữa người với người bị loại. Chỉ còn độ lệch $d = B - A$.`],
      ['Độ lệch có dấu: máy lệch về phía nào', r`$\overline{d}$ là trung bình các $d$, **giữ dấu**. Dương nghĩa là B thường báo cao hơn. Đây là số đo sai số hệ thống của B so với A.
Nếu $\overline{d} \approx 0$ thì B không thiên lệch, nhưng **chưa chắc** chính xác: $+5$ và $-5$ cũng cho trung bình $0$.`],
      ['Độ lệch tuyệt đối: máy sai nhiều hay ít', r`Lấy $|d|$ rồi trung bình. Số này cho biết mỗi lần đo sai khoảng bao nhiêu, không quan tâm hướng.
Đọc cả hai số cùng nhau: trung bình có dấu gần bằng trung bình tuyệt đối thì máy lệch đều một phía, **sửa được** bằng cách trừ đi. Có dấu gần $0$ mà tuyệt đối lớn thì máy thất thường, không sửa được bằng phép trừ.`],
      ['Hiệu chỉnh', r`Nếu B lệch trung bình $+0{,}3$, trừ $0{,}3$ khỏi mọi số của B. Trung bình có dấu về $0$, còn độ phân tán của các $d$ giữ nguyên. Hiệu chỉnh chỉ chữa phần hệ thống.`],
      ['Sai số tương đối', r`Lệch $0{,}5$ ở mức $5$ là $10\%$, ở mức $50$ là $1\%$. Khi các giá trị đo khác nhau nhiều, hãy so $\dfrac{|d|}{\text{giá trị chuẩn}}$. Nếu $|d|$ lớn dần theo giá trị chuẩn, máy có thể bị lệch **tỉ lệ**, trừ một hằng số không đủ.`],
    ],
    types: [
      ['Tính hai loại độ lệch', 'Thêm hai hàng nháp: d và |d|.', r`Máy chuẩn đo $4$ mẫu: $10, 12, 15, 20$. Máy B: $11, 11, 17, 22$. Tính độ lệch có dấu và tuyệt đối trung bình.`, [r`$d$: $1, -1, 2, 2$. Trung bình $\dfrac{4}{4} = 1$.`, r`$|d|$: $1, 1, 2, 2$. Trung bình $\dfrac{6}{4} = 1{,}5$.`, r`Máy B hơi thiên cao, nhưng có lần lại thấp hơn.`]],
      ['Chọn máy để hiệu chỉnh', 'So độ phân tán của d, không so độ lớn.', r`Máy P có $d$: $5, 5, 6, 4$. Máy Q có $d$: $-4, 3, -3, 4$. Máy nào dùng tốt hơn sau khi hiệu chỉnh?`, [r`P lệch trung bình $+5$, còn lại sau khi trừ $5$: $0, 0, 1, -1$.`, r`Q lệch trung bình $0$, trừ xong vẫn $-4, 3, -3, 4$.`, r`P tốt hơn: sai số của P gần như toàn hệ thống nên sửa được.`]],
      ['Tìm giá trị bị thiếu', 'Dùng tổng các d.', r`$5$ cặp đo có trung bình $d$ là $0{,}4$. Bốn giá trị $d$ đầu là $0{,}2;\ 0{,}5;\ -0{,}1;\ 0{,}6$. Tìm $d$ thứ năm.`, [r`Tổng phải là $5 \cdot 0{,}4 = 2{,}0$.`, r`Bốn số đầu cộng lại $1{,}2$. Số thứ năm $0{,}8$.`]],
    ],
    ex: [
      nu(1, r`Độ lệch có dấu $d = B - A$ của người số $2$ là bao nhiêu? (Số thập phân, có dấu.)`, -0.2, '-0,2', r`$5{,}8 - 6{,}0 = -0{,}2$.`, { table: GHEP }),
      nu(1, r`Độ lệch có dấu trung bình của máy B so với máy A là bao nhiêu? (Số thập phân.)`, 0.3, '0,3', r`$d$: $0{,}4;\ -0{,}2;\ 0{,}6;\ 0{,}2;\ 0{,}4;\ 0{,}4$. Tổng $1{,}8$, chia $6$ được $0{,}3$.`, { table: GHEP }),
      mc(1, r`Vì sao nên cho hai máy đo **cùng một người** thay vì hai nhóm người khác nhau?`, ['Để tiết kiệm que thử', 'Để loại phần khác nhau giữa người với người', 'Để tăng số lần đo', 'Để hai máy cho kết quả bằng nhau'], 1, r`Cùng một người thì chênh lệch còn lại chỉ do máy (và sai số ngẫu nhiên), không do người này đường huyết cao hơn người kia.`),
      nu(2, r`Độ lệch **tuyệt đối** trung bình của máy B là bao nhiêu? Làm tròn đến hai chữ số thập phân.`, 0.37, '0,37', r`$|d|$: $0{,}4;\ 0{,}2;\ 0{,}6;\ 0{,}2;\ 0{,}4;\ 0{,}4$. Tổng $2{,}2$, chia $6 \approx 0{,}37$.`, { table: GHEP, tol: 0.005 }),
      nu(2, r`Sau khi hiệu chỉnh máy B bằng cách trừ độ lệch trung bình, số đo của người số $3$ là bao nhiêu? (Số thập phân.)`, 7.3, '7,3', r`$7{,}6 - 0{,}3 = 7{,}3$. Vẫn lệch $0{,}3$ so với máy chuẩn: hiệu chỉnh không xoá hết sai số của từng người.`, { table: GHEP }),
      dr(2, r`Ghép mô tả độ lệch với kết luận.`, ['lệch hệ thống, trừ đi là dùng được', 'thất thường, trừ đi không giúp gì', 'chính xác và ổn định'], [[r`Có dấu $+2{,}0$; tuyệt đối $2{,}0$; các $d$ gần bằng nhau`, 'lệch hệ thống, trừ đi là dùng được'], [r`Có dấu $0{,}0$; tuyệt đối $3{,}5$`, 'thất thường, trừ đi không giúp gì'], [r`Có dấu $0{,}1$; tuyệt đối $0{,}1$`, 'chính xác và ổn định']], r`Trung bình có dấu cho biết thiên về phía nào, trung bình tuyệt đối cho biết sai bao nhiêu. So hai số để biết sai số có sửa được không.`),
      mc(3, r`Cân B so với cân chuẩn: vật $100\text{ g}$ báo $102$, vật $200\text{ g}$ báo $204$, vật $500\text{ g}$ báo $510$. Cách hiệu chỉnh đúng là`, ['Trừ 2 khỏi mọi số đọc', 'Trừ 5,3 khỏi mọi số đọc', 'Chia mọi số đọc cho 1,02', 'Không cần hiệu chỉnh'], 2, r`Độ lệch $2, 4, 10$ tăng theo khối lượng, luôn bằng $2\%$. Đây là lệch tỉ lệ: số đọc bằng $1{,}02$ lần thật, nên chia cho $1{,}02$.`, { hint: r`Độ lệch có như nhau ở mọi vật không?`, trap: r`$5{,}3$ là trung bình các độ lệch, trừ đi sẽ làm sai cả ba vật.` }),
      nu(3, r`Hai máy đo $5$ mẫu, độ lệch có dấu trung bình bằng $0$ và độ lệch tuyệt đối trung bình bằng $2$. Tổng các độ lệch **dương** bằng bao nhiêu?`, 5, '5', r`Gọi tổng phần dương là $P$, tổng độ lớn phần âm là $N$. $P - N = 0$ và $P + N = 5 \cdot 2 = 10$. $P = 5$.`, { hint: r`Viết hai trung bình thành tổng phần dương và phần âm.` }),
    ],
  },
};

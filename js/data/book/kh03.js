// Giáo trình KH03: Thiết kế thí nghiệm & Nhân tố tương tác
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf, dr } = forModule('kh03');

const LUA = { title: 'Năng suất lúa (tạ/ha)', headers: ['', 'Không bón đạm', 'Có bón đạm'], rows: [['Tưới ít', '30', '34'], ['Tưới đủ', '38', '56']] };
const LOC = { title: 'Các phương án lọc nước', headers: ['Phương án', 'P', 'Q', 'R', 'S', 'T'], rows: [['Chi phí (triệu)', '10', '20', '25', '30', '50'], ['Tạp chất loại được (%)', '40', '65', '60', '80', '90']] };

export default {
  1: {
    theory: [
      ['Bốn ô, bốn điều kiện', r`Muốn biết tác dụng của hai yếu tố A và B, đo đủ bốn trường hợp: không có gì ($y_{00}$), chỉ A ($y_{10}$), chỉ B ($y_{01}$), cả hai ($y_{11}$). Ô "không có gì" là **đối chứng**, mốc để so mọi ô khác.
Trước khi tính, chỉ tay vào từng ô và nói thành lời ô đó là điều kiện gì.`],
      ['Tác dụng riêng', r`Tác dụng riêng của A là $y_{10} - y_{00}$: chỉ bật A, mọi thứ khác giữ nguyên. Tác dụng riêng của B là $y_{01} - y_{00}$.
Tác dụng của A **khi đã có B** là $y_{11} - y_{01}$. Hai số này có thể khác nhau, và đó chính là điều thú vị.`],
      ['Cộng gộp và tương tác', r`Nếu hai yếu tố không ảnh hưởng lẫn nhau, ta đoán ô cuối là
$$y_{00} + (y_{10} - y_{00}) + (y_{01} - y_{00}) = y_{10} + y_{01} - y_{00}.$$
**Tương tác** là phần thực tế khác với dự đoán đó: $I = y_{11} - (y_{10} + y_{01} - y_{00})$.
$I > 0$: hai yếu tố giúp nhau. $I < 0$: cản nhau hoặc trùng việc. $I = 0$: cộng gộp.`],
      ['Nhìn trên đồ thị', r`Vẽ hai đường: một cho "không B", một cho "có B", trục ngang là A tắt và A bật. Hai đường **song song** thì không có tương tác. Hai đường xoè ra hoặc cắt nhau thì có tương tác.`, { kind: 'lines', x: [0, 1], dx: 1, y: [20, 60], dy: 10, xl: 'Đạm (0 = không, 1 = có)', yl: 'Năng suất (tạ/ha)', series: [{ name: 'Tưới ít', pts: [[0, 30], [1, 34]] }, { name: 'Tưới đủ', pts: [[0, 38], [1, 56]] }] }],
      ['Đơn vị và chiều tốt', r`Với năng suất, lớn là tốt. Với thời gian chạy, số lỗi, lượng khí thải, nhỏ là tốt, nên tác dụng riêng mang dấu âm lại là có lợi. Tương tác âm khi đó nghĩa là cả hai cùng làm giảm **nhiều hơn** dự đoán. Luôn hỏi: đại lượng này lớn hay nhỏ thì tốt?`],
    ],
    types: [
      ['Tính tương tác', 'Đoán ô cuối theo cộng gộp, so với số thật.', r`Bảng lúa: không gì $30$; chỉ đạm $34$; chỉ tưới đủ $38$; cả hai $56$. Tính tương tác.`, [r`Tác dụng riêng: đạm $+4$, nước $+8$.`, r`Cộng gộp dự đoán $30 + 4 + 8 = 42$.`, r`Thật là $56$, tương tác $+14$. Đủ nước thì cây mới dùng được đạm.`]],
      ['Tác dụng phụ thuộc điều kiện', 'Tính tác dụng của A trong từng hàng.', r`Khi tưới ít, bón đạm tăng bao nhiêu? Khi tưới đủ thì sao?`, [r`Tưới ít: $34 - 30 = 4$.`, r`Tưới đủ: $56 - 38 = 18$.`, r`Vì vậy câu "bón đạm tăng $4$ tạ" chỉ đúng khi tưới ít. Hiệu $18 - 4 = 14$ chính là tương tác.`]],
      ['Điền ô còn thiếu', 'Giả sử không có tương tác thì ô cuối tính được.', r`Phản ứng mất $80$ giây ở điều kiện thường, $50$ giây khi có xúc tác, $60$ giây khi đun nóng. Nếu cộng gộp, cả hai cùng dùng thì mất bao lâu? Thật ra mất $20$ giây, nghĩa là gì?`, [r`Xúc tác $-30$, đun nóng $-20$. Dự đoán $80 - 50 = 30$ giây.`, r`Thật $20$ giây, ít hơn $10$ giây.`, r`Thời gian càng ngắn càng tốt, nên hai yếu tố hỗ trợ nhau.`]],
    ],
    ex: [
      nu(1, r`Tác dụng riêng của việc tưới đủ (khi không bón đạm) là bao nhiêu tạ/ha?`, 8, '8', r`$38 - 30 = 8$.`, { table: LUA }),
      nu(1, r`Khi đã tưới đủ, bón đạm làm năng suất tăng thêm bao nhiêu tạ/ha?`, 18, '18', r`$56 - 38 = 18$.`, { table: LUA, trap: r`$34 - 30 = 4$ là khi tưới ít.` }),
      nu(1, r`Đối chứng $20$, chỉ A được $26$, chỉ B được $29$. Nếu không có tương tác thì dùng cả hai được bao nhiêu?`, 35, '35', r`$26 + 29 - 20 = 35$.`),
      nu(2, r`Số lỗi của một phần mềm: ban đầu $50$, chỉ kiểm thử tự động $30$, chỉ đọc chéo mã $35$, cả hai $18$. Tương tác bằng bao nhiêu? (Có dấu.)`, 3, '3', r`Dự đoán $30 + 35 - 50 = 15$. Thật $18$. $I = 3$: còn nhiều lỗi hơn dự đoán một chút, vì có lỗi mà cả hai cách cùng bắt được (trùng việc).`),
      mc(2, r`Trên đồ thị hai đường ứng với "có B" và "không B", dấu hiệu nào cho thấy **không** có tương tác?`, ['Hai đường cắt nhau', 'Hai đường song song', 'Hai đường cùng đi lên', 'Hai đường bắt đầu từ cùng một điểm'], 1, r`Song song nghĩa là tác dụng của A như nhau dù có B hay không. Hai đường cùng đi lên nhưng độ dốc khác nhau thì vẫn có tương tác.`),
      tf(2, r`Trồng cây: không gì cao $10\text{ cm}$; chỉ thêm sáng $16$; chỉ thêm phân $10$; cả hai $24$.`, [[r`Phân bón một mình không có tác dụng.`, true], [r`Vậy phân bón vô ích trong mọi trường hợp.`, false], [r`Tương tác là $+8$.`, true]], r`Phân một mình: $10 - 10 = 0$. Nhưng khi đủ sáng, phân thêm được $24 - 16 = 8$. Tương tác $24 - (16 + 10 - 10) = 8$. Phân cần ánh sáng mới phát huy.`),
      nu(3, r`Thí nghiệm có $y_{00} = 12$, tác dụng riêng của A là $5$, của B là $3$, tương tác là $-4$. Tính $y_{11}$.`, 16, '16', r`$12 + 5 + 3 - 4 = 16$. Dùng cả hai chỉ được $16$, kém cả dùng riêng A ($17$).`),
      mu(3, r`Thử hai loại thuốc giảm đau X và Y, điểm đau càng **thấp** càng tốt. Không thuốc: $8$. Chỉ X: $5$. Chỉ Y: $6$. Cả hai: $5$. Chọn kết luận phù hợp với số liệu.`, ['X một mình giảm 3 điểm', 'Khi đã dùng X, thêm Y không giảm thêm', 'Hai thuốc hỗ trợ nhau', 'Nếu cộng gộp thì dùng cả hai còn 3 điểm'], [0, 1, 3], r`X giảm $3$, Y giảm $2$. Cộng gộp dự đoán $8 - 5 = 3$. Thật là $5$: đau hơn dự đoán, nên hai thuốc không hỗ trợ nhau. Khi đã có X, thêm Y: $5 - 5 = 0$.`),
    ],
  },
  2: {
    theory: [
      ['Hai trục: được gì và mất gì', r`Mỗi phương án là một điểm có hai toạ độ: chi phí và lợi ích. Không có phương án "tốt nhất" nếu chưa nói tiêu chí. Đề sẽ cho một trong ba tiêu chí: lợi ích cao nhất **trong ngân sách**, chi phí thấp nhất **đạt mức yêu cầu**, hoặc hiệu quả trên mỗi đồng cao nhất.`],
      ['Phương án bị trội', r`X bị Y **trội** nếu Y rẻ hơn hoặc bằng, tốt hơn hoặc bằng, và hơn hẳn ở ít nhất một mặt. Phương án bị trội không bao giờ đáng chọn, dù tiêu chí nào, nên loại ngay từ đầu.
Trong bảng lọc nước: R ($25$ triệu, $60\%$) bị Q ($20$ triệu, $65\%$) trội.`],
      ['Chi phí tăng thêm cho mỗi đơn vị lợi ích', r`Khi đang ở phương án rẻ và cân nhắc nâng cấp, hỏi: thêm bao nhiêu tiền, được thêm bao nhiêu lợi ích?
$$\frac{\Delta\text{chi phí}}{\Delta\text{lợi ích}}$$
Con số này thường **tăng dần**: những phần trăm đầu rẻ, những phần trăm cuối rất đắt.`],
      ['Trung bình khác với tăng thêm', r`Phương án T: $\dfrac{50}{90} \approx 0{,}56$ triệu mỗi phần trăm, nghe rẻ. Nhưng từ S lên T: thêm $20$ triệu được thêm $10\%$, tức $2$ triệu mỗi phần trăm. Quyết định nâng cấp phải nhìn vào phần **tăng thêm**.`],
      ['Ràng buộc trước, tối ưu sau', r`Đọc hết các ràng buộc (ngân sách, mức tối thiểu, thời gian, an toàn). Gạch bỏ phương án vi phạm. Chỉ so sánh những phương án còn lại. Làm ngược thứ tự rất dễ chọn phải phương án đẹp nhưng không được phép.`],
    ],
    types: [
      ['Loại phương án bị trội', 'Xếp theo chi phí tăng dần; phương án nào không tốt hơn phương án rẻ hơn thì loại.', r`Bốn gói học: A ($2$ triệu, $5$ điểm), B ($3$, $4$), C ($4$, $8$), D ($6$, $8$). Gói nào bị loại?`, [r`B đắt hơn A mà điểm thấp hơn: bị A trội.`, r`D đắt hơn C mà điểm bằng: bị C trội.`, r`Còn lại A và C.`]],
      ['Tối ưu dưới ràng buộc', 'Lọc theo ràng buộc rồi mới chọn.', r`Bảng lọc nước, ngân sách $35$ triệu, cần loại ít nhất $60\%$ tạp chất. Chọn rẻ nhất.`, [r`Trong ngân sách: P, Q, R, S.`, r`Đạt $60\%$: Q ($65$), R ($60$), S ($80$).`, r`Rẻ nhất là Q, $20$ triệu.`]],
      ['Chi phí tăng thêm', 'Hiệu chia hiệu, giữa hai phương án không bị trội liền nhau.', r`Tính chi phí tăng thêm mỗi phần trăm khi đi từ Q lên S, và từ S lên T.`, [r`Q lên S: $\dfrac{30 - 20}{80 - 65} \approx 0{,}67$ triệu mỗi phần trăm.`, r`S lên T: $\dfrac{50 - 30}{90 - 80} = 2$ triệu.`, r`Bước sau đắt gấp ba. Chỉ đáng khi $10\%$ cuối thật sự cần.`]],
    ],
    ex: [
      mc(1, r`Phương án nào bị phương án khác trội?`, ['P', 'Q', 'R', 'S'], 2, r`Q rẻ hơn R ($20 < 25$) mà loại được nhiều hơn ($65 > 60$).`, { table: LOC }),
      mc(1, r`Ngân sách tối đa $30$ triệu, muốn loại nhiều tạp chất nhất. Chọn`, ['Q', 'R', 'S', 'T'], 2, r`Trong $30$ triệu có P, Q, R, S. S loại được $80\%$, cao nhất.`, { table: LOC }),
      nu(1, r`Từ P lên Q, mỗi phần trăm tạp chất loại thêm tốn bao nhiêu triệu đồng? (Số thập phân.)`, 0.4, '0,4', r`$\dfrac{20 - 10}{65 - 40} = 0{,}4$.`, { table: LOC }),
      nu(2, r`Pin X giá $300$ nghìn dùng được $500$ lần sạc. Pin Y giá $480$ nghìn dùng được $1200$ lần. Mỗi lần sạc, pin Y rẻ hơn pin X bao nhiêu đồng?`, 200, '200', r`X: $300\,000 : 500 = 600$ đồng. Y: $480\,000 : 1200 = 400$ đồng. Rẻ hơn $200$ đồng.`),
      mu(2, r`Năm xe: K ($20$ triệu, đi được $40\text{ km}$), L ($25$, $60$), M ($28$, $55$), N ($35$, $90$), O ($40$, $90$). Chọn các xe **không** bị trội.`, ['K', 'L', 'M', 'N', 'O'], [0, 1, 3], r`M đắt hơn L mà đi ngắn hơn. O đắt hơn N mà bằng quãng đường. Còn K, L, N.`),
      nu(2, r`Đèn LED giá $90$ nghìn, công suất $10\text{ W}$. Đèn sợi đốt giá $15$ nghìn, công suất $60\text{ W}$. Điện giá $2$ nghìn mỗi kWh. Sau bao nhiêu giờ dùng thì tổng chi phí hai đèn bằng nhau?`, 750, '750', r`Chênh giá $75$ nghìn. Mỗi giờ LED tiết kiệm $0{,}05\text{ kWh} = 0{,}1$ nghìn. $75 : 0{,}1 = 750$ giờ.`, { hint: r`Mỗi giờ LED tiết kiệm được bao nhiêu tiền điện?` }),
      nu(3, r`Có $100$ triệu để lắp hai loại thiết bị. Loại I giá $20$ triệu, mỗi máy giảm $12$ tấn khí thải. Loại II giá $30$ triệu, mỗi máy giảm $20$ tấn. Giảm được nhiều nhất bao nhiêu tấn?`, 64, '64', r`$20a + 30b \le 100$. Thử $b$: $b = 3$, $a = 0$ được $60$; $b = 2$, $a = 2$ được $24 + 40 = 64$; $b = 1$, $a = 3$ được $56$; $b = 0$, $a = 5$ được $60$. Lớn nhất $64$.`, { hint: r`Loại II hiệu quả hơn trên mỗi triệu, nhưng dùng hết loại II thì thừa tiền.`, trap: r`Chọn $3$ máy loại II rồi dừng, bỏ phí $10$ triệu.` }),
      tf(3, r`Dựa vào bảng lọc nước, xét các lập luận.`, [[r`T có chi phí trung bình mỗi phần trăm cao hơn P.`, true], [r`Nếu yêu cầu bắt buộc là $85\%$ thì phải chọn T dù chi phí tăng thêm cao.`, true], [r`Vì từ S lên T tốn $2$ triệu mỗi phần trăm nên T bị S trội.`, false]], r`a) P: $\dfrac{10}{40} = 0{,}25$. T: $\dfrac{50}{90} \approx 0{,}56$. Đúng.
b) Chỉ T đạt $85\%$. Đúng.
c) T đắt hơn nhưng cũng tốt hơn, nên không bị trội. Đắt trên mỗi phần trăm tăng thêm không phải là bị trội. Sai.`, { table: LOC }),
    ],
  },
  3: {
    theory: [
      ['Chỉ đổi một thứ mỗi lần', r`Nếu hai nhóm khác nhau ở hai chỗ thì không biết chỗ nào gây ra kết quả. Thí nghiệm công bằng đổi đúng **một** yếu tố cần thử và giữ nguyên mọi yếu tố khác.
Yếu tố mình thay đổi gọi là biến độc lập, yếu tố đo được là biến phụ thuộc, còn lại là các điều kiện phải giữ cố định.`],
      ['Nhóm đối chứng', r`Nhóm đối chứng nhận mọi thứ giống nhóm thử, trừ đúng yếu tố cần thử. Nó trả lời câu hỏi: "Nếu không làm gì thì chuyện gì sẽ xảy ra?". $80\%$ người uống thuốc cảm khỏi sau một tuần nghe hay, cho đến khi biết $80\%$ người không uống cũng khỏi.
Với người, đối chứng nên dùng **giả dược**, vì chỉ riêng việc tin rằng mình được chữa cũng làm người ta thấy đỡ.`],
      ['Biến nhiễu', r`Biến nhiễu là yếu tố thứ ba thay đổi **cùng lúc** với yếu tố cần thử và cũng ảnh hưởng đến kết quả. Lớp học buổi sáng điểm cao hơn buổi chiều, nhưng lớp sáng do thầy khác dạy: không biết nhờ buổi hay nhờ thầy.
Cách nhận ra: hỏi "hai nhóm còn khác nhau ở điểm nào nữa?".`],
      ['Bốn công cụ', r`- **Ngẫu nhiên hoá**: bốc thăm chia nhóm, để những khác biệt không biết trước rải đều.
- **Lặp lại**: mỗi điều kiện nhiều mẫu, vì một mẫu có thể do may rủi.
- **Làm mù**: người tham gia (và người đo) không biết ai thuộc nhóm nào.
- **Xáo thứ tự**: nếu đo lần lượt, đảo thứ tự để tránh mệt, quen tay, hay thiết bị nóng dần.`],
      ['Tương quan chưa phải nguyên nhân', r`Quan sát thấy A và B đi cùng nhau có ba cách giải thích: A gây B, B gây A, hoặc C gây cả hai. Chỉ thí nghiệm có can thiệp và đối chứng mới tách được. Khi không làm được thí nghiệm (vì đạo đức hay chi phí), phải so các nhóm giống nhau về C.`],
    ],
    types: [
      ['Tìm biến nhiễu', 'Liệt kê mọi điểm khác nhau giữa hai nhóm, trừ yếu tố cần thử.', r`Nông dân bón phân mới cho ruộng gần sông, phân cũ cho ruộng trên đồi. Ruộng gần sông năng suất cao hơn. Kết luận phân mới tốt hơn có vững không?`, [r`Yếu tố cần thử: loại phân.`, r`Hai ruộng còn khác nhau: nước, chất đất, ánh sáng. Đó là biến nhiễu.`, r`Chưa vững. Nên chia mỗi ruộng thành nhiều ô, bốc thăm ô nào dùng phân nào.`]],
      ['Chọn đối chứng đúng', 'Đối chứng phải giống nhóm thử ở mọi thứ trừ yếu tố cần thử.', r`Thử tác dụng của vitamin C pha trong nước cam. Đối chứng nên uống gì?`, [r`Không uống gì thì khác nhau cả ở nước cam, đường, lượng nước.`, r`Nước lọc cũng vậy.`, r`Đúng nhất: đồ uống có cùng vị, cùng lượng đường và nước, không có vitamin C, và người uống không biết mình thuộc nhóm nào.`]],
      ['Sửa một thiết kế', 'Gọi tên lỗi, rồi chọn công cụ chữa đúng lỗi đó.', r`So hai phần mềm học từ vựng: mỗi em dùng phần mềm I trước, II sau. Điểm sau II cao hơn. Lỗi gì, sửa thế nào?`, [r`Lỗi thứ tự: khi dùng II các em đã quen dạng bài và đã thuộc bớt từ.`, r`Sửa: nửa lớp dùng I trước, nửa lớp dùng II trước, bốc thăm chia nửa, dùng bộ từ khác nhau.`]],
    ],
    ex: [
      mc(1, r`Muốn biết cây có cần ánh sáng để nảy mầm không, cách bố trí nào đúng nhất?`, ['Một chậu ngoài nắng tưới nhiều, một chậu trong tối tưới ít', 'Nhiều chậu cùng loại hạt, đất, nước, nhiệt độ; một nửa để sáng, một nửa che tối', 'Một chậu đậu để sáng, một chậu ngô để tối', 'Tất cả các chậu để ngoài sáng'], 1, r`Chỉ ánh sáng khác nhau, mọi thứ khác giữ nguyên, và có nhiều chậu mỗi nhóm.`),
      mc(1, r`Nhóm đối chứng trong thử thuốc mới nên nhận`, ['Liều thuốc gấp đôi', 'Viên giống hệt nhưng không có hoạt chất', 'Không gì cả, và được báo trước là không có thuốc', 'Một thuốc khác bất kì'], 1, r`Giả dược giúp hai nhóm giống nhau cả về tâm lí, chỉ khác ở hoạt chất.`),
      dr(2, r`Ghép mỗi cách làm với vấn đề nó giải quyết.`, ['khác biệt không biết trước giữa các nhóm', 'kết quả do may rủi', 'tâm lí người tham gia ảnh hưởng', 'mệt hoặc quen tay theo thời gian'], [['Bốc thăm chia nhóm', 'khác biệt không biết trước giữa các nhóm'], ['Làm 30 mẫu mỗi nhóm', 'kết quả do may rủi'], ['Dùng giả dược và không báo ai nhận gì', 'tâm lí người tham gia ảnh hưởng'], ['Đảo thứ tự đo', 'mệt hoặc quen tay theo thời gian']], r`Ngẫu nhiên hoá rải đều khác biệt, lặp lại giảm may rủi, làm mù loại tâm lí, xáo thứ tự loại ảnh hưởng của thời gian.`),
      mc(1, r`Trong thí nghiệm đo thời gian tan của đường ở các nhiệt độ nước khác nhau, **biến phụ thuộc** là`, ['Nhiệt độ nước', 'Lượng đường', 'Thời gian tan', 'Thể tích nước'], 2, r`Biến phụ thuộc là thứ được đo. Nhiệt độ là thứ mình thay đổi, lượng đường và thể tích nước phải giữ cố định.`),
      mu(2, r`Một trường thấy học sinh ăn sáng có điểm cao hơn học sinh bỏ bữa sáng. Yếu tố nào có thể là **biến nhiễu**?`, ['Học sinh ăn sáng thường ngủ đủ hơn', 'Gia đình có điều kiện hơn thường chuẩn bị bữa sáng', 'Điểm số được chấm theo thang 10', 'Học sinh ăn sáng thường đi học đúng giờ hơn'], [0, 1, 3], r`Biến nhiễu phải vừa liên quan đến việc ăn sáng, vừa có thể ảnh hưởng đến điểm. Thang điểm giống nhau cho mọi người nên không phải.`),
      mc(2, r`So hai loại pin bằng cách chạy pin I vào buổi sáng ($22°C$) và pin II vào buổi trưa ($34°C$). Cách cải thiện **tốt nhất** là`, ['Chạy thêm cả hai loại đúng như cũ nhiều lần', 'Chạy cả hai loại cùng lúc trong cùng một phòng, mỗi loại nhiều viên', 'Chỉ dùng pin II vì trưa nóng hơn', 'Lấy trung bình hai nhiệt độ rồi so'], 1, r`Nhiệt độ là biến nhiễu. Lặp lại y như cũ thì vẫn bị nhiễu. Chạy cùng lúc cùng phòng loại được nó.`, { trap: 'Lặp lại chỉ chữa may rủi, không chữa thiết kế bị lệch.' }),
      nu(3, r`Thử thuốc: $200$ người dùng thuốc, $150$ người khỏi; $200$ người dùng giả dược, $110$ người khỏi. Cứ $100$ người dùng thuốc thì có thêm bao nhiêu người khỏi **nhờ thuốc**?`, 20, '20', r`Thuốc $75\%$, giả dược $55\%$. Phần nhờ thuốc $20\%$, tức $20$ người trên $100$.`, { trap: r`$75$ người khỏi, nhưng $55$ người trong đó có lẽ vẫn khỏi nếu không dùng thuốc.` }),
      tf(3, r`Người ta quan sát $10$ thành phố: nơi có nhiều cây xanh hơn thì tỉ lệ hen thấp hơn.`, [[r`Đây là một thí nghiệm có đối chứng.`, false], [r`Có thể nơi nhiều cây cũng là nơi ít xe cộ.`, true], [r`So các khu có mật độ xe như nhau nhưng số cây khác nhau sẽ giúp kiểm tra tốt hơn.`, true], [r`Số liệu đủ để kết luận trồng thêm cây sẽ làm giảm hen.`, false]], r`Đây là quan sát, không ai can thiệp. Mật độ xe có thể là biến nhiễu. So các khu giống nhau về xe là cách kiểm soát biến nhiễu. Khi chưa kiểm soát thì chưa kết luận được nguyên nhân.`),
    ],
  },
};

// Giáo trình DH02: Phân tích lập luận & Văn bản khoa học. Văn bản do nhóm soạn viết riêng cho web.
import { forModule } from '../exams/dsl.js';

const { mc, mu, tf, dr, tx } = forModule('dh02');

export default {
  1: {
    theory: [
      ['Mô hình nào cũng bỏ bớt', `Bản đồ tàu điện không vẽ đúng khoảng cách, nhưng giúp em đổi tuyến rất nhanh. Nó hữu ích **vì** đã bỏ bớt. Mô hình là bản rút gọn của thực tế để trả lời một loại câu hỏi.
Vì vậy đừng hỏi "mô hình đúng hay sai", hãy hỏi "mô hình này dùng để trả lời câu hỏi nào, và nó bỏ đi điều gì".`],
      ['Bốn lớp thông tin', `Khi đọc bài nói về một mô hình, tách ra bốn lớp:
- Mô hình **giữ lại** điều gì.
- Mô hình **bỏ qua** hoặc bóp méo điều gì.
- Vì vậy nó **dùng tốt** cho việc gì.
- Và **dễ gây hiểu nhầm** ở đâu.
Phần lớn câu hỏi của dạng này rơi vào lớp hai và lớp bốn.`],
      ['Lỗi dùng sai câu hỏi', `Người ta sai khi đem mô hình trả lời câu hỏi mà nó không được làm ra để trả lời. Dùng bản đồ tàu điện để ước lượng thời gian đi bộ. Dùng mức lương trung bình để đoán lương của một người cụ thể.
Phương án đúng thường có dạng: "suy ra ... từ mô hình là không hợp lí vì mô hình không thể hiện ...".`],
      ['Thái độ của tác giả', `Tác giả hiếm khi nói "bỏ mô hình đi". Thường gặp nhất là thái độ cân bằng: công nhận ích lợi, chỉ ra giới hạn, đề nghị dùng đúng chỗ. Phương án cực đoan ("vô giá trị", "hoàn hảo") hầu như luôn sai.`],
    ],
    types: [
      ['Mô hình giữ gì, bỏ gì', 'Lập hai cột.', '"Chỉ số BMI bằng cân nặng chia bình phương chiều cao. Nó dễ tính và giúp so sánh các nhóm đông người, nhưng không phân biệt cơ với mỡ." BMI giữ gì, bỏ gì, dùng tốt cho việc gì?', ['Giữ: cân nặng và chiều cao.', 'Bỏ: thành phần cơ thể.', 'Dùng tốt cho so sánh nhóm lớn. Dễ nhầm với một vận động viên nhiều cơ.']],
      ['Tìm suy luận dùng sai mô hình', 'Suy luận nào cần đến thứ mà mô hình đã bỏ?', 'Bản đồ địa hình thể hiện độ cao nhưng không thể hiện rừng rậm. Suy luận nào không chắc: "Đỉnh A cao hơn đỉnh B" hay "Đi đường A nhanh hơn đường B"?', ['So độ cao: bản đồ có thể hiện. Được.', 'So thời gian đi: phụ thuộc cả rừng rậm, thứ bị bỏ.', 'Suy luận thứ hai không chắc.']],
      ['Nhận ra thái độ tác giả', 'Tìm câu khen và câu chê, xem câu cuối nghiêng về đâu.', '"Mô hình dự báo này sai ở vài trận bão lớn. Dẫu vậy, nếu không có nó, ta chỉ còn cách đoán." Tác giả nghĩ gì về mô hình?', ['Có một câu nêu điểm yếu.', 'Sau "dẫu vậy" là ý chính: mô hình vẫn hơn không có.', 'Thái độ: biết giới hạn nhưng vẫn coi là có ích.']],
    ],
    passage: { title: 'Tấm bản đồ làm Greenland khổng lồ', paragraphs: [
      'Mặt cong của Trái Đất không thể trải phẳng mà không bị kéo giãn. Mỗi loại bản đồ thế giới phải chọn: giữ đúng góc, giữ đúng diện tích, hay chấp nhận sai mỗi thứ một ít. Không bản đồ phẳng nào giữ đúng tất cả.',
      'Năm 1569, Gerardus Mercator công bố một cách vẽ dành cho người đi biển. Trên bản đồ của ông, một đường thẳng ứng với việc giữ nguyên hướng la bàn. Thuỷ thủ chỉ cần kẻ một đường, đo góc, rồi lái theo góc ấy. Để giữ đúng góc, các vùng càng gần cực càng bị phóng to.',
      'Cái giá phải trả là diện tích. Greenland trông to gần bằng châu Phi, trong khi châu Phi thật ra rộng gấp khoảng mười bốn lần. Nhiều thế hệ học sinh nhìn bản đồ này trên tường lớp học và hình thành cảm giác sai về độ lớn của các châu lục, dù bản đồ vốn không được vẽ để so sánh diện tích.',
      'Có người đề nghị bỏ hẳn cách vẽ này. Đề nghị đó bỏ sót một điều: nhiều bản đồ trực tuyến vẫn dùng một dạng của nó, vì khi phóng to một thành phố, các góc phố vẫn vuông vắn. Điều cần thay đổi có lẽ không phải là tấm bản đồ, mà là thói quen dùng một tấm cho mọi câu hỏi.',
    ] },
    ex: [
      dr(1, 'Theo văn bản, bản đồ Mercator xử lí các yếu tố sau thế nào?', ['giữ đúng', 'bóp méo'], [['Góc và hướng', 'giữ đúng'], ['Diện tích các vùng gần cực', 'bóp méo']], 'Đoạn [2]: để giữ đúng góc, các vùng gần cực bị phóng to.'),
      mc(1, 'Mercator vẽ bản đồ này trước hết để phục vụ ai?', ['Học sinh học địa lí', 'Người đi biển', 'Người đo diện tích đất', 'Người làm bản đồ trực tuyến'], 1, 'Đoạn [2]: "một cách vẽ dành cho người đi biển".'),
      mc(2, 'Suy luận nào **dùng sai** bản đồ Mercator?', ['Kẻ đường thẳng để tìm hướng la bàn giữa hai cảng', 'Thấy Greenland to gần bằng châu Phi nên nói hai nơi rộng gần bằng nhau', 'Phóng to một thành phố để xem hình dạng các góc phố', 'Đo góc giữa một đường đi và hướng bắc'], 1, 'So diện tích là việc bản đồ này không giữ đúng. Ba việc còn lại đều dựa vào góc.', { hint: 'Việc nào cần diện tích?' }),
      tf(2, 'Xét các phát biểu theo văn bản.', [['Có loại bản đồ phẳng giữ đúng cả góc lẫn diện tích.', false], ['Càng gần cực, các vùng càng bị phóng to trên bản đồ Mercator.', true], ['Châu Phi rộng gấp khoảng mười bốn lần Greenland.', true]], 'a) Đoạn [1]: không bản đồ phẳng nào giữ đúng tất cả, phải chọn. b) Đoạn [2]. c) Đoạn [3].'),
      mc(3, 'Thái độ của tác giả đối với đề nghị bỏ hẳn bản đồ Mercator là', ['Đồng tình hoàn toàn', 'Không đồng tình, vì bản đồ vẫn có ích khi dùng đúng việc', 'Không đồng tình, vì bản đồ này không có sai lệch', 'Không bày tỏ thái độ'], 1, 'Câu "Đề nghị đó bỏ sót một điều" cho thấy tác giả không tán thành. Lí do là bản đồ vẫn dùng tốt cho góc phố. Bài thừa nhận có sai lệch diện tích, nên phương án "không có sai lệch" là sai.'),
      mc(3, 'Tình huống nào giống nhất với bài học ở câu cuối văn bản?', ['Dùng điểm trung bình môn để so học lực chung, rồi dùng luôn nó để đoán em nào giỏi vẽ', 'Dùng thước đo chiều dài cái bàn', 'Dùng nhiệt kế đo nhiệt độ phòng nhiều lần rồi lấy trung bình', 'Mua hai tấm bản đồ khác nhau cho hai việc khác nhau'], 0, 'Bài học: đừng dùng một công cụ cho mọi câu hỏi. Điểm trung bình được dùng ngoài việc nó thể hiện. Phương án mua hai tấm bản đồ là làm đúng lời khuyên, không phải mắc lỗi.', { trap: 'Đề hỏi tình huống giống **bài học về thói quen sai**, không phải cách sửa.' }),
    ],
  },
  2: {
    theory: [
      ['Lập luận có ba phần', `**Bằng chứng** (điều đã thấy), **kết luận** (điều muốn ta tin), và **giả định ngầm** (cây cầu nối hai bên mà tác giả không nói ra). Câu hỏi khó hầu như luôn đánh vào cây cầu.
Ví dụ: "Quán đông khách, vậy đồ ăn ngon." Giả định ngầm: người ta đến vì đồ ăn, không phải vì gần trường hay vì rẻ.`],
      ['Làm yếu và củng cố', `**Làm yếu**: đưa ra một nguyên nhân khác cũng sinh ra đúng bằng chứng đó, hoặc cho thấy giả định ngầm sai.
**Củng cố**: loại bớt một nguyên nhân khác, hoặc cho thấy giả định ngầm đúng.
Nhắc lại bằng chứng cũ không củng cố thêm. Nói lạc sang chủ đề gần đó cũng không.`],
      ['Hỏi: ta đang không nhìn thấy ai?', `Rất nhiều kết luận vội đến từ mẫu bị lọc sẵn. Ta chỉ thấy người thành công kể chuyện, chỉ thấy bệnh nhân đến bệnh viện, chỉ thấy sản phẩm được gửi trả. Phần **không xuất hiện** trong dữ liệu có khi quan trọng nhất. Lỗi này gọi là thiên lệch sống sót.`],
      ['Phép thử tốt nhất', `Dữ liệu kiểm chứng mạnh là dữ liệu mà **hai cách giải thích dự đoán khác nhau**. Nếu cách nào cũng dự đoán giống nhau thì thu thập thêm bao nhiêu cũng vô ích. Khi đề hỏi "dữ liệu nào giúp chọn giữa hai giả thuyết", hãy thử từng phương án: giả thuyết 1 nói gì, giả thuyết 2 nói gì?`],
    ],
    types: [
      ['Tìm giả định ngầm', 'Thử phủ định từng phương án; nếu phủ định làm lập luận sụp thì đó là giả định.', '"Từ khi lắp camera, số vụ mất xe được báo giảm. Vậy camera làm giảm trộm xe." Giả định ngầm là gì?', ['Bằng chứng: số vụ **được báo** giảm. Kết luận: số vụ trộm giảm.', 'Cây cầu: người mất xe vẫn đi báo như trước.', 'Thử phủ định: nếu người ta ngại báo hơn thì số báo giảm mà trộm không giảm. Lập luận sụp, đúng là giả định cần tìm.']],
      ['Chọn câu làm yếu nhất', 'Tìm nguyên nhân khác sinh ra đúng bằng chứng đó.', '"Học sinh dùng ứng dụng X có điểm cao hơn, vậy X giúp học tốt." Câu nào làm yếu nhất: (1) X có nhiều hình ảnh; (2) Trường chỉ cho học sinh khá giỏi dùng X; (3) Có học sinh không thích X?', ['(1) nói về đặc điểm của X, không đụng đến lập luận.', '(3) chỉ là cảm nhận.', '(2) cho thấy điểm cao có trước khi dùng X. Làm yếu nhất.']],
      ['Chọn dữ liệu phân biệt hai giả thuyết', 'Ghi dự đoán của từng giả thuyết cho mỗi dữ liệu.', 'Cây ven đường vàng lá. Giả thuyết 1: thiếu nước. Giả thuyết 2: muối rắc đường ngấm vào đất. Dữ liệu nào phân biệt: màu lá, hay độ mặn của đất?', ['Màu lá: cả hai đều dự đoán vàng. Vô ích.', 'Độ mặn đất: giả thuyết 2 dự đoán cao, giả thuyết 1 không dự đoán cao.', 'Chọn độ mặn của đất.']],
    ],
    passage: { title: 'Những vết đạn không nhìn thấy', paragraphs: [
      'Trong Thế chiến thứ hai, quân đội Mỹ muốn bọc thêm thép cho máy bay ném bom. Bọc khắp nơi thì quá nặng, nên phải chọn chỗ. Người ta đếm vết đạn trên những chiếc trở về và thấy chúng dày ở cánh, thân, thưa ở vùng động cơ.',
      'Đề nghị đầu tiên nghe rất hợp lí: bọc thép chỗ có nhiều vết đạn nhất. Đó là nơi máy bay hay bị bắn trúng, và số liệu cho thấy rõ như vậy.',
      'Nhà thống kê Abraham Wald nhìn cùng số liệu và nghĩ khác. Tập số liệu chỉ gồm những chiếc bay về được. Nếu đạn địch rải khá đều lên thân máy bay, thì vùng động cơ ít vết đạn không phải vì ít bị bắn, mà vì những chiếc trúng động cơ đã không trở về để được đếm.',
      'Theo cách nghĩ đó, chỗ cần bảo vệ là chỗ thưa vết đạn. Wald không có số liệu của những chiếc đã rơi, nhưng ông chỉ ra rằng sự vắng mặt của chúng cũng là một loại thông tin.',
    ] },
    ex: [
      mc(1, 'Số liệu vết đạn được lấy từ đâu?', ['Mọi máy bay tham chiến', 'Những máy bay trở về được', 'Những máy bay bị bắn rơi', 'Các thử nghiệm bắn trên mặt đất'], 1, 'Đoạn [1]: "đếm vết đạn trên những chiếc trở về". Cả lập luận của Wald xoay quanh điều này.'),
      tx(1, 'Điền **nguyên văn** hai từ trong đoạn [4]: "sự ... của chúng cũng là một loại thông tin."', ['vắng mặt'], 'Câu cuối bài: "sự vắng mặt của chúng cũng là một loại thông tin".'),
      mc(2, 'Đề nghị ở đoạn [2] dựa trên giả định ngầm nào?', ['Thép đủ nhẹ để bọc mọi chỗ', 'Vết đạn trên máy bay trở về cho biết nơi mọi máy bay bị bắn trúng', 'Động cơ không quan trọng với máy bay', 'Đạn địch luôn nhắm vào cánh'], 1, 'Đề nghị coi máy bay trở về đại diện cho mọi máy bay. Nếu phủ định điều này, lập luận sụp đổ, và đó đúng là việc Wald làm.', { hint: 'Phủ định từng phương án xem phương án nào làm đề nghị sụp.' }),
      mc(2, 'Thông tin nào sẽ **củng cố** cách nghĩ của Wald nhiều nhất?', ['Máy bay trở về có trung bình hơn 30 vết đạn', 'Các máy bay rơi được trục vớt có nhiều vết đạn ở động cơ', 'Phi công thích máy bay nhẹ', 'Thép thời đó khá đắt'], 1, 'Wald đoán những chiếc trúng động cơ không về được. Vớt được máy bay rơi có vết đạn ở động cơ là bằng chứng trực tiếp cho phần dữ liệu bị thiếu.'),
      mc(3, 'Thông tin nào nếu đúng sẽ **làm yếu** cách nghĩ của Wald nhiều nhất?', ['Đạn địch hầu như không bắn tới vùng động cơ vì góc bắn', 'Máy bay ném bom có nhiều động cơ', 'Một số máy bay trở về có vết đạn ở động cơ', 'Wald sinh ra ở châu Âu'], 0, 'Wald giả định đạn rải khá đều. Nếu vùng động cơ thật sự ít bị bắn thì vết đạn thưa ở đó có cách giải thích khác. Việc có vài chiếc trúng động cơ mà vẫn về không mâu thuẫn, vì ông không nói mọi chiếc trúng động cơ đều rơi.', { hint: 'Tìm chữ "nếu" trong đoạn [3].' }),
      mu(3, 'Tình huống nào mắc **cùng loại lỗi** với đề nghị ở đoạn [2]?', ['Phỏng vấn các công ty thành công để tìm bí quyết, không hỏi các công ty đã phá sản', 'Nói nhà cổ bền hơn nhà mới vì các ngôi nhà cổ còn lại đều rất chắc', 'Đo chiều cao của mọi học sinh trong lớp rồi lấy trung bình', 'Hỏi ý kiến về chất lượng dịch vụ chỉ từ khách hàng còn ở lại'], [0, 1, 3], 'Ba tình huống đều chỉ nhìn phần còn "sống sót": công ty còn tồn tại, ngôi nhà chưa đổ, khách chưa bỏ đi. Đo mọi học sinh trong lớp thì không ai bị thiếu.'),
    ],
  },
  3: {
    theory: [
      ['Lĩnh vực lạ, khung cũ', `Bài có thể nói về gen lúa, gốm cổ hay pin mặt trời. Em không cần biết trước lĩnh vực đó. Hầu hết bài khoa học ngắn đi theo một khung: **vấn đề, ý tưởng, cách thử, kết quả, giới hạn**. Vừa đọc vừa điền vào khung.`],
      ['Sơ đồ bốn dòng', `Sau khi đọc, tự viết ra nháp bốn dòng rất ngắn:
- Vấn đề: ...
- Cách làm: ...
- Được gì: ...
- Còn vướng gì: ...
Bốn dòng này trả lời được khoảng một nửa số câu hỏi mà không cần đọc lại bài.`],
      ['Xử lí thuật ngữ', `Gặp từ lạ, đừng dừng lại. Đọc tiếp nửa câu, tác giả thường giải thích ngay ("tức là", "nghĩa là", trong ngoặc, hoặc sau dấu hai chấm). Nếu không thấy giải thích, gọi nó là "chất X" rồi theo dõi **X làm gì**. Câu hỏi hỏi về việc nó làm, hiếm khi hỏi định nghĩa.`],
      ['Đọc nhanh nhưng dừng đúng chỗ', `Đọc lướt ở ví dụ và liệt kê. Đọc chậm ở: câu có *nhưng, tuy nhiên, thực ra, chỉ khi*; câu có số liệu so sánh; hai câu cuối bài.
Không đọc thầm từng tiếng, đưa mắt theo cụm ba đến bốn từ. Tập mỗi ngày một bài ngắn, bấm giờ, và luôn kiểm tra lại mình hiểu bao nhiêu.`],
    ],
    types: [
      ['Lập sơ đồ bốn dòng', 'Mỗi dòng không quá mười từ.', '"Lưới đánh cá bỏ hoang vẫn tiếp tục giết cá. Một nhóm làm lưới từ vật liệu tự phân huỷ sau khoảng hai năm. Thử nghiệm bắt cá gần bằng lưới thường, nhưng giá cao gấp đôi." Lập sơ đồ.', ['Vấn đề: lưới bỏ hoang vẫn giết cá.', 'Cách làm: lưới tự phân huỷ sau hai năm. Được: bắt cá gần bằng lưới thường.', 'Vướng: giá gấp đôi.']],
      ['Đoán nghĩa thuật ngữ từ văn cảnh', 'Tìm xem nó làm gì.', '"Vỏ hạt chứa phytat, chất giữ chặt sắt và kẽm khiến ruột khó hấp thu. Ngâm hạt qua đêm làm giảm phytat." Ngâm hạt có lợi gì?', ['Phytat: thứ giữ sắt và kẽm.', 'Ngâm thì phytat giảm, nên sắt và kẽm bớt bị giữ.', 'Vậy ngâm hạt giúp cơ thể hấp thu sắt và kẽm tốt hơn.']],
      ['Câu có chữ "không", "ngoại trừ"', 'Khoanh chữ phủ định, tìm ba ý có trong bài, ý còn lại là đáp án.', 'Bài nói lưới tự huỷ: bắt cá tốt, đắt, phân huỷ trong hai năm. "Bài nhắc đến mọi điều sau, ngoại trừ": giá, thời gian phân huỷ, màu lưới, khả năng bắt cá?', ['Khoanh "ngoại trừ".', 'Giá, thời gian, khả năng bắt cá đều có.', 'Màu lưới không có: chọn.']],
    ],
    passage: { title: 'Giống lúa biết nín thở', paragraphs: [
      'Lúa mọc trong nước, nhưng không có nghĩa là lúa sống được dưới nước. Khi lũ phủ kín cả cây hơn một tuần, phần lớn giống lúa chết. Lí do khá trớ trêu: cây cố vươn dài để ngoi lên khỏi mặt nước, dốc cạn đường dự trữ, rồi kiệt sức khi nước rút.',
      'Từ giữa thế kỉ 20, người ta đã biết một giống lúa cổ truyền ở miền đông Ấn Độ chịu ngập giỏi hơn hẳn. Nhưng giống này năng suất thấp, gạo không ngon. Năm 2006, các nhà khoa học công bố đoạn gen chính tạo nên khả năng đó, gọi là Sub1A. Khi bị ngập, gen này hãm việc vươn dài. Cây gần như nằm im, giữ lại đường, chờ nước rút.',
      'Nhờ biết vị trí của gen, các nhà chọn giống lai nó vào những giống lúa năng suất cao, rồi dùng xét nghiệm ADN để chọn đúng cây con mang gen mà vẫn giữ các tính trạng quen thuộc. Khi không ngập, giống mới cho năng suất tương đương giống gốc. Khi ngập khoảng hai tuần, nó phục hồi trong khi giống gốc mất gần hết.',
      'Tuy nhiên, nín thở chỉ có ích khi nước rút sớm. Ở những vùng nước sâu ngập hàng tháng, cây phải làm điều ngược lại: vươn thật nhanh để ngọn luôn ở trên mặt nước. Không có một giống lúa chịu lũ cho mọi loại lũ.',
    ] },
    ex: [
      dr(1, 'Điền sơ đồ bốn dòng của bài.', ['đưa gen Sub1A vào giống năng suất cao', 'phục hồi sau khoảng hai tuần ngập', 'lúa kiệt sức khi bị ngập kín', 'không hợp với vùng ngập hàng tháng'], [['Vấn đề', 'lúa kiệt sức khi bị ngập kín'], ['Cách làm', 'đưa gen Sub1A vào giống năng suất cao'], ['Được gì', 'phục hồi sau khoảng hai tuần ngập'], ['Còn vướng', 'không hợp với vùng ngập hàng tháng']], 'Bốn dòng ứng với bốn đoạn của bài.'),
      mc(1, 'Theo đoạn [1], vì sao phần lớn giống lúa chết khi ngập kín?', ['Rễ bị thối vì thừa nước', 'Cây dùng cạn đường dự trữ để vươn dài', 'Nước lũ quá lạnh', 'Cá ăn hết lá'], 1, 'Đoạn [1]: cây cố vươn dài, "dốc cạn đường dự trữ, rồi kiệt sức". Các nguyên nhân khác bài không nhắc đến.'),
      mc(2, 'Tên bài "Giống lúa biết nín thở" gợi đến việc gì?', ['Cây ngừng hô hấp hoàn toàn khi ngập', 'Cây hãm việc vươn dài và giữ lại đường, chờ nước rút', 'Cây hút không khí qua rễ', 'Cây ngoi lên mặt nước để thở'], 1, 'Đoạn [2]: "Cây gần như nằm im, giữ lại đường, chờ nước rút". "Nín thở" là cách nói hình ảnh, không phải ngừng hô hấp hoàn toàn.', { trap: 'Hiểu hình ảnh theo nghĩa đen.' }),
      mc(2, 'Bài nhắc đến mọi điều sau về giống lúa cổ truyền ở Ấn Độ, **ngoại trừ**', ['Chịu ngập giỏi', 'Năng suất thấp', 'Gạo không ngon', 'Chịu mặn tốt'], 3, 'Đoạn [2] nêu ba điều đầu. Không chỗ nào nói đến chịu mặn.'),
      tf(3, 'Xét các suy luận từ văn bản.', [['Gieo giống mang Sub1A ở vùng ngập sâu ba tháng là lựa chọn tốt.', false], ['Biết vị trí gen giúp chọn đúng cây con mang gen đó.', true], ['Trong năm không có lũ, nông dân trồng giống mới sẽ bị thiệt năng suất đáng kể.', false]], 'a) Đoạn [4]: vùng ngập hàng tháng cần cây vươn nhanh. b) Đoạn [3]: dùng xét nghiệm ADN để chọn cây con. c) Đoạn [3]: khi không ngập, năng suất tương đương.'),
      mc(3, 'Kết quả nào sẽ là **đối chứng** quan trọng nhất cho kết luận ở đoạn [3]?', ['Giống mới và giống gốc trồng cạnh nhau, cùng bị ngập, cùng cách chăm sóc', 'Giống mới trồng ở nhiều nước khác nhau', 'Giống gốc trồng ở vùng không có lũ', 'Giống mới trồng trong nhà kính không ngập'], 0, 'Muốn quy khả năng phục hồi cho gen, hai giống phải chỉ khác nhau ở gen đó và cùng chịu một điều kiện ngập.', { hint: 'Nhớ nguyên tắc: chỉ đổi một thứ mỗi lần.' }),
    ],
  },
};

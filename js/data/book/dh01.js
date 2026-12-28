// Giáo trình DH01: Kỹ năng đọc hiểu cốt lõi. Văn bản do nhóm soạn viết riêng cho web.
import { forModule } from '../exams/dsl.js';

const { mc, mu, tf, dr, tx } = forModule('dh01');

export default {
  1: {
    theory: [
      ['Đọc để biết đoạn này làm việc gì', `Một văn bản nghị luận hay khoa học giống một cỗ máy, mỗi đoạn là một bộ phận có việc riêng. Người đọc giỏi sau mỗi đoạn không hỏi "đoạn này nói về cái gì" mà hỏi "đoạn này **để làm gì**".
Nhãn "nói về tổ mối" giúp em tìm lại chỗ. Nhãn "bác bỏ cách giải thích cũ" giúp em trả lời câu hỏi.`],
      ['Bảy vai trò hay gặp', `- **Đặt vấn đề**: nêu câu hỏi, điều lạ, khó khăn.
- **Giải thích quen thuộc**: điều nhiều người vẫn tin.
- **Bác bỏ hoặc phản biện**: thường mở đầu bằng "tuy nhiên", "nhưng", "thực ra".
- **Bằng chứng**: số đo, thí nghiệm, ví dụ.
- **Cơ chế**: vì sao chuyện đó xảy ra.
- **Giới hạn**: điều chưa biết, trường hợp không đúng.
- **Kết luận hoặc mở rộng**: bài học, ý nghĩa.`],
      ['Câu ý chính nằm ở đâu', `Ý chính của đoạn thường ở câu đầu hoặc câu cuối. Nếu câu đầu là ví dụ hay câu hỏi, hãy nhìn câu cuối. Nếu giữa đoạn có "nhưng", ý chính nằm **sau** chữ đó.
Ý chính của cả bài phải bao được mọi đoạn. Phương án chỉ đúng với một đoạn là quá hẹp; phương án nói cả những điều bài không bàn là quá rộng.`],
      ['Chia 30 phút', `Hai văn bản, mỗi văn bản 15 phút. Đọc hết và gắn nhãn: 4 phút. Câu hỏi có chỉ số đoạn: làm trước, mỗi câu khoảng 1 phút. Câu ý chính, thái độ tác giả: làm sau. Để lại 1 đến 2 phút soát câu đúng/sai và câu điền từ.
Quá 2 phút chưa chọn được thì đánh dấu, chọn tạm, đi tiếp.`],
    ],
    types: [
      ['Gắn nhãn vai trò cho đoạn văn', 'Tìm từ nối đầu câu, tìm câu mang phán xét của tác giả.', `"Nhiều người cho rằng gấu ngủ đông vì lạnh. Tuy nhiên, gấu trong vườn thú được sưởi ấm nhưng thiếu thức ăn vẫn giảm hoạt động, còn gấu được cho ăn đủ thì ít ngủ hơn dù trời lạnh." Đoạn này làm việc gì?`, ['Câu đầu có "nhiều người cho rằng": nêu cách hiểu quen thuộc.', 'Câu sau có "tuy nhiên" và đưa ra quan sát ngược lại.', 'Vai trò: bác bỏ cách giải thích quen thuộc bằng quan sát. Không phải "giới thiệu tập tính của gấu".']],
      ['Chọn ý chính của bài', 'Thử từng phương án: có bao được mọi đoạn không, có thêm điều bài không nói không?', 'Bài có ba đoạn: xe đạp công cộng ở một thành phố ít người dùng; khảo sát cho thấy trạm xe đặt xa bến buýt; khi dời trạm, lượt dùng tăng gấp ba. Ý chính là gì: "Xe đạp tốt cho sức khoẻ", "Trạm xe ở xa bến buýt", hay "Vị trí trạm quyết định việc xe đạp công cộng có được dùng hay không"?', ['"Tốt cho sức khoẻ": bài không bàn. Loại.', '"Trạm ở xa bến buýt": chỉ là nội dung đoạn hai. Quá hẹp.', 'Phương án thứ ba nối được cả vấn đề, nguyên nhân và kết quả. Chọn.']],
      ['Câu "tác giả nhắc đến X để làm gì"', 'Nhìn câu đứng ngay trước và ngay sau X.', '"Máy lọc rẻ không có nghĩa là được dùng. Ở một xã, hai trăm máy được phát miễn phí, một năm sau chỉ còn ba mươi máy hoạt động." Tác giả nhắc đến xã này để làm gì?', ['Câu đứng trước là một nhận định: rẻ chưa chắc được dùng.', 'Xã kia là ví dụ cụ thể cho nhận định đó.', 'Trả lời: minh hoạ rằng cung cấp thiết bị chưa bảo đảm người dân sử dụng.']],
    ],
    passage: { title: 'Tổ mối và toà nhà không máy lạnh', paragraphs: [
      'Giữa thập niên 1990, một toà nhà văn phòng ở Harare, Zimbabwe, được khánh thành với hệ thống làm mát rất lạ. Thay vì dựa vào máy lạnh thông thường, nó dùng quạt đưa không khí mát ban đêm qua các khối bê tông lớn, để ban ngày khối bê tông hút bớt nhiệt. Kiến trúc sư kể rằng ông lấy cảm hứng từ những tổ mối cao vài mét ở châu Phi.',
      'Cách hiểu phổ biến lúc đó khá gọn gàng. Hơi nóng từ đàn mối bốc lên trong ống giữa của tổ, không khí mát bị hút vào từ phía dưới, nhờ vậy nhiệt độ bên trong gần như không đổi. Tổ mối được xem như một ống khói tự điều hoà.',
      'Tuy nhiên, khi các nhà nghiên cứu đặt cảm biến vào những tổ mối thật, bức tranh thay đổi. Nhiệt độ trong tổ lên xuống theo mùa, bám khá sát nhiệt độ của đất xung quanh. Phần tổ nổi trên mặt đất dường như giúp trao đổi khí nhờ gió nhiều hơn là giúp giữ nhiệt độ ổn định.',
      'Điều đó không làm toà nhà ở Harare kém đi. Nó vẫn tiêu thụ ít năng lượng cho việc làm mát hơn các toà nhà tương tự. Câu chuyện này nhắc rằng một ý tưởng có thể hữu ích dù cách hiểu ban đầu về nguồn cảm hứng chưa đúng, và chính các phép đo mới cho kĩ sư thêm ý tưởng khác: học cách tổ mối dùng gió để thở.',
    ] },
    ex: [
      dr(1, 'Kéo thả vai trò phù hợp với từng đoạn.', ['bác bỏ bằng số đo thực tế', 'giới thiệu công trình và nguồn cảm hứng', 'rút ra bài học', 'trình bày cách hiểu phổ biến'], [['Đoạn [1]', 'giới thiệu công trình và nguồn cảm hứng'], ['Đoạn [2]', 'trình bày cách hiểu phổ biến'], ['Đoạn [3]', 'bác bỏ bằng số đo thực tế'], ['Đoạn [4]', 'rút ra bài học']], 'Dấu hiệu: đoạn [2] có "cách hiểu phổ biến lúc đó", đoạn [3] mở đầu bằng "tuy nhiên" và nói đến cảm biến, đoạn [4] có "câu chuyện này nhắc rằng".'),
      mc(1, 'Theo đoạn [1], toà nhà được làm mát chủ yếu nhờ', ['Máy lạnh công suất lớn chạy ban đêm', 'Không khí mát ban đêm đi qua các khối bê tông', 'Ống khói hút hơi nóng ở giữa toà nhà', 'Tường làm bằng đất như tổ mối'], 1, 'Đoạn [1] viết rằng quạt đưa không khí mát ban đêm qua khối bê tông, ban ngày khối bê tông hút bớt nhiệt. Ống khói là cách hiểu về tổ mối ở đoạn [2], không phải cách toà nhà hoạt động theo đoạn [1].', { trap: 'Lấy chi tiết của đoạn [2] gán cho toà nhà.' }),
      mc(2, 'Quan sát nào trong bài trực tiếp làm yếu cách hiểu ở đoạn [2]?', ['Toà nhà dùng ít năng lượng', 'Tổ mối cao vài mét', 'Nhiệt độ trong tổ thay đổi theo mùa, bám theo nhiệt độ đất', 'Kiến trúc sư lấy cảm hứng từ tổ mối'], 2, 'Đoạn [2] nói nhiệt độ trong tổ gần như không đổi. Số đo cho thấy nó thay đổi theo mùa, trái ngược trực tiếp.', { hint: 'Tìm câu trong đoạn [2] có thể kiểm tra bằng cảm biến.' }),
      tf(2, 'Xét các phát biểu theo văn bản.', [['Toà nhà ở Harare hoạt động kém vì hiểu sai về tổ mối.', false], ['Các phép đo cho thấy phần tổ nổi trên mặt đất có thể giúp trao đổi khí.', true], ['Tác giả cho rằng kết quả đo mới mở ra hướng học hỏi khác.', true]], 'a) Đoạn [4] nói toà nhà vẫn tiết kiệm năng lượng. b) Đoạn [3], có chữ "dường như" nên "có thể" là đúng mức. c) Đoạn [4]: các phép đo mới cho kĩ sư thêm ý tưởng khác.'),
      tx(2, 'Điền **nguyên văn** cụm hai từ trong đoạn [2] còn thiếu: "Tổ mối được xem như một ... tự điều hoà."', ['ống khói'], 'Câu cuối đoạn [2]: "Tổ mối được xem như một ống khói tự điều hoà."'),
      mc(3, 'Ý chính của toàn bài là', ['Tổ mối điều hoà nhiệt độ tốt hơn máy lạnh', 'Các kiến trúc sư nên đo đạc trước khi thiết kế', 'Nguồn cảm hứng có thể bị hiểu sai mà ý tưởng vẫn có ích, và đo đạc kĩ lại mở thêm ý tưởng', 'Toà nhà ở Harare tiết kiệm năng lượng nhờ kĩ thuật mới'], 2, 'Phương án đúng bao được cả bốn đoạn: cảm hứng, cách hiểu cũ, số đo, bài học. "Tiết kiệm năng lượng" chỉ là một chi tiết. "Tốt hơn máy lạnh" trái với đoạn [3]. "Nên đo trước khi thiết kế" là lời khuyên bài không đưa ra.', { hint: 'Đọc lại câu cuối của bài.' }),
    ],
  },
  2: {
    theory: [
      ['Câu điền từ: tìm đúng chỗ, chép đúng chữ', `Đọc câu trong đề, gạch hai ba từ đặc biệt (tên riêng, con số, danh từ lạ) rồi quét văn bản tìm chúng. Tới đúng câu thì chép **nguyên văn**, không đổi từ đồng nghĩa, không thêm bớt. Đếm số từ nếu đề có giới hạn. Cuối cùng đọc lại cả câu xem có trôi không.`],
      ['Câu đúng/sai: tách từng thành phần', `Một phát biểu thường gồm nhiều mảnh: ai, làm gì, khi nào, bao nhiêu, vì sao. Chỉ cần **một mảnh** sai là cả câu sai. Người ra đề rất hay giữ đúng ba mảnh và sửa mảnh thứ tư.
Hãy đặt phát biểu cạnh câu gốc, dò từng mảnh.`],
      ['Năm kiểu bẫy', `- **Phóng đại**: bài viết "nhiều", đề viết "mọi", "luôn", "duy nhất".
- **Đảo nhân quả**: bài viết A dẫn đến B, đề viết B dẫn đến A.
- **Ghép nhầm**: đúng chi tiết nhưng gán cho người khác, năm khác.
- **Biến khả năng thành sự thật**: bỏ mất chữ "có thể".
- **Đúng ngoài đời, không có trong bài**: em biết điều đó đúng nhưng bài không nói.`],
      ['Mức độ của từ', `Xếp từ yếu đến mạnh: *đôi khi, một số, nhiều, phần lớn, hầu hết, tất cả*. Phát biểu dùng từ **yếu hơn** bài gốc thường vẫn đúng ("phần lớn" thì cũng là "nhiều"). Dùng từ **mạnh hơn** thì sai.`],
    ],
    types: [
      ['Dò từng mảnh của phát biểu', 'Gạch chéo chia phát biểu thành mảnh, đối chiếu từng mảnh.', 'Bài viết: "Năm 1928, Fleming nhận thấy nấm mốc ngăn vi khuẩn phát triển, nhưng việc sản xuất penicillin hàng loạt chỉ bắt đầu trong Thế chiến thứ hai nhờ các nhóm khác." Phát biểu: "Fleming đã sản xuất hàng loạt penicillin từ năm 1928." Đúng hay sai?', ['Mảnh "Fleming": có trong bài. Mảnh "1928": có trong bài.', 'Mảnh "sản xuất hàng loạt": bài gán cho các nhóm khác, thời Thế chiến thứ hai.', 'Sai: ghép nhầm việc của người khác vào năm 1928.']],
      ['Phóng đại hay vừa mức', 'So từ chỉ mức độ của bài với của đề.', 'Bài viết: "Phần lớn các hộ trong xã đã có nước máy." Xét: (1) "Nhiều hộ trong xã có nước máy." (2) "Mọi hộ trong xã đều có nước máy."', ['(1) "nhiều" yếu hơn "phần lớn": vẫn đúng.', '(2) "mọi" mạnh hơn "phần lớn": sai.']],
      ['Điền từ nguyên văn', 'Quét từ khoá, chép đúng, đọc lại.', 'Bài viết: "Muối làm giảm nhiệt độ đông đặc của nước, vì thế người ta rắc muối lên đường băng giá." Điền: "Muối làm giảm ... của nước." (bốn từ)', ['Từ khoá "làm giảm" và "của nước".', 'Phần nằm giữa: "nhiệt độ đông đặc". Đủ bốn từ.', 'Không viết "điểm đông" dù cùng nghĩa.']],
    ],
    passage: { title: 'Chiếc đồng hồ đi biển', paragraphs: [
      'Thế kỉ 18, thuỷ thủ châu Âu tìm vĩ độ khá dễ, chỉ cần đo độ cao của Mặt Trời hoặc sao Bắc Cực. Kinh độ thì khác. Trái Đất quay 15 độ mỗi giờ, nên biết kinh độ nghĩa là biết giờ tại chỗ lệch bao nhiêu so với giờ ở một cảng gốc. Khó ở chỗ không có đồng hồ nào chạy đúng trên con tàu chao đảo.',
      'Năm 1714, nước Anh treo một giải thưởng lớn cho ai tìm được cách xác định kinh độ đủ chính xác. Nhiều nhà thiên văn tin rằng lời giải nằm trên bầu trời, ở vị trí của Mặt Trăng so với các ngôi sao. John Harrison, một thợ mộc tự học nghề làm đồng hồ, chọn hướng khác: chế tạo chiếc đồng hồ chịu được sóng, nóng, lạnh và ẩm.',
      'Ông làm việc này trong mấy chục năm. Ba mẫu đầu to và nặng. Mẫu thứ tư chỉ như một chiếc đồng hồ bỏ túi cỡ lớn. Trong chuyến đi thử đến Jamaica khởi hành năm 1761, sau hơn hai tháng trên biển, nó chỉ chậm khoảng năm giây.',
      'Dù vậy, hội đồng giải thưởng nghi ngờ kết quả là do may mắn và đòi thử thêm. Harrison chỉ nhận được phần lớn số tiền khi đã rất già. Phương pháp Mặt Trăng cũng không biến mất ngay: trong nhiều năm, đồng hồ đi biển còn quá đắt, nên nhiều tàu vẫn dùng cách tính theo bầu trời.',
    ] },
    ex: [
      tx(1, 'Điền **nguyên văn** một cụm từ trong đoạn [1]: "Trái Đất quay ... mỗi giờ."', ['15 độ'], 'Đoạn [1]: "Trái Đất quay 15 độ mỗi giờ".'),
      mc(1, 'Theo đoạn [2], Harrison khác nhiều nhà thiên văn ở điểm nào?', ['Ông muốn dùng vị trí của Mặt Trăng', 'Ông chế tạo đồng hồ chính xác trên biển', 'Ông muốn đo vĩ độ chính xác hơn', 'Ông không quan tâm đến giải thưởng'], 1, 'Các nhà thiên văn tìm lời giải trên bầu trời, Harrison "chọn hướng khác: chế tạo chiếc đồng hồ". Bài không nói ông không quan tâm đến giải thưởng.'),
      tf(2, 'Xét các phát biểu theo văn bản.', [['Tìm vĩ độ trên biển thời đó khó hơn tìm kinh độ.', false], ['Mẫu đồng hồ thứ tư nhỏ hơn ba mẫu đầu.', true], ['Trong chuyến thử đến Jamaica, đồng hồ chạy nhanh khoảng năm giây.', false]], 'a) Đảo ngược: vĩ độ "khá dễ". b) Đoạn [3]: ba mẫu đầu to và nặng, mẫu thứ tư như đồng hồ bỏ túi cỡ lớn. c) Bài viết "chậm", đề viết "nhanh": chỉ một mảnh bị đổi.', { trap: 'Câu c giữ đúng nơi chốn và con số, chỉ đổi "chậm" thành "nhanh".' }),
      mc(2, 'Vì sao biết giờ ở cảng gốc lại giúp tìm được kinh độ?', ['Vì Mặt Trời mọc cùng lúc ở mọi nơi', 'Vì độ lệch giờ tương ứng với góc Trái Đất đã quay', 'Vì giờ ở cảng gốc cho biết độ cao của sao Bắc Cực', 'Vì tàu luôn chạy với tốc độ không đổi'], 1, 'Đoạn [1]: Trái Đất quay 15 độ mỗi giờ, nên mỗi giờ lệch ứng với 15 độ kinh độ.', { hint: 'Nếu giờ tại chỗ lệch 2 tiếng so với cảng gốc thì tàu cách bao nhiêu độ?' }),
      mu(3, 'Những phát biểu nào **mạnh hơn** điều văn bản cho phép?', ['Sau khi có đồng hồ của Harrison, mọi tàu đều bỏ cách tính theo bầu trời', 'Nhiều nhà thiên văn tin vào phương pháp Mặt Trăng', 'Hội đồng giải thưởng khẳng định kết quả là do may mắn', 'Trong nhiều năm, đồng hồ đi biển còn đắt'], [0, 2], '"Mọi tàu đều bỏ" trái với "nhiều tàu vẫn dùng". Hội đồng chỉ "nghi ngờ", không khẳng định. Hai phát biểu còn lại đúng mức như trong bài.', { hint: 'So từng từ chỉ mức độ: nhiều, mọi, nghi ngờ, khẳng định.' }),
      mc(3, 'Đoạn [4] cho thấy điều gì về một phát minh mới?', ['Kết quả tốt thì được chấp nhận ngay', 'Phát minh chỉ có giá trị khi được trao giải', 'Hoạt động tốt chưa đủ, còn cần được tin và đủ rẻ để dùng rộng', 'Cách làm cũ luôn tốt hơn cách làm mới'], 2, 'Đoạn [4] nêu hai trở ngại: hội đồng nghi ngờ (cần được tin) và giá còn đắt (cần đủ rẻ). "Luôn tốt hơn" là phóng đại.'),
    ],
  },
  3: {
    theory: [
      ['Ba loại câu trong bài khoa học', `- **Quan sát**: điều đã nhìn thấy hoặc đo được. "Có 40 con mắc cạn trong đêm."
- **Giả thuyết**: lời giải thích được đề nghị. "Có thể tiếng ồn làm chúng mất phương hướng."
- **Điều kiện xác nhận**: cần thấy gì thì mới tin. "Nếu đúng, các vụ mắc cạn phải xảy ra ngay sau khi có tiếng ồn."
Đọc mỗi câu, tự hỏi nó thuộc loại nào.`],
      ['Từ báo hiệu', `Giả thuyết: *có thể, dường như, cho rằng, nhiều khả năng, giả sử, một cách giải thích là*.
Bằng chứng: *đo được, ghi nhận, so sánh cho thấy, trong số ... có ...*.
Điều kiện: *nếu ... thì, cần phải, chỉ khi, để xác nhận*.
Giới hạn: *chưa rõ, chưa đủ, không loại trừ*.`],
      ['Không nói chắc hơn bài', `Lỗi nhiều nhất ở dạng này là chọn phương án đúng chủ đề nhưng chắc chắn hơn tác giả. Bài viết "có liên quan đến", phương án viết "gây ra". Bài viết "một số vụ", phương án viết "các vụ". Khi phân vân giữa hai phương án, chọn phương án **khiêm tốn hơn**.`],
      ['Điều gì xác nhận được giả thuyết', `Suy từ giả thuyết ra một điều kiểm tra được: "Nếu A là nguyên nhân thì khi có A phải thấy B, khi không có A phải không thấy B". Dữ liệu cần tìm phải kiểm tra được **cả hai vế**. Chỉ đếm những lần có A và B thì chưa đủ.`],
    ],
    types: [
      ['Phân loại câu', 'Tìm từ báo hiệu, rồi hỏi: đã thấy, hay đang đoán, hay đang đòi?', 'Phân loại: (1) "Mực nước giếng giảm 2 m trong mười năm." (2) "Có lẽ do trồng cà phê cần nhiều nước." (3) "Nếu đúng vậy, vùng không trồng cà phê phải không giảm."', ['(1) có số đo: quan sát.', '(2) có "có lẽ": giả thuyết.', '(3) "nếu ... thì phải": điều kiện để kiểm tra.']],
      ['Loại phương án quá chắc', 'Gạch từ chỉ mức chắc chắn trong bài và trong phương án.', 'Bài: "Người ngủ ít có xu hướng tăng cân, có thể do hoóc-môn đói thay đổi." Phương án nào đúng: "Ngủ ít làm tăng cân do hoóc-môn" hay "Hoóc-môn đói là một cách giải thích được nêu ra cho mối liên hệ giữa ngủ ít và tăng cân"?', ['Bài chỉ nói "có xu hướng" và "có thể".', 'Phương án đầu biến liên hệ thành nguyên nhân chắc chắn. Loại.', 'Phương án sau giữ đúng mức "một cách giải thích". Chọn.']],
      ['Tìm dữ liệu cần thêm', 'Viết giả thuyết dưới dạng "nếu thì", kiểm tra cả khi có và khi không có nguyên nhân.', 'Giả thuyết: đèn đường làm rùa con đi lạc vào bờ. Cần dữ liệu gì?', ['Nếu đúng: bãi có đèn thì rùa con lạc nhiều, bãi tối thì ít.', 'Cần so hai loại bãi giống nhau về mọi thứ, hoặc cùng một bãi khi bật và khi tắt đèn.', 'Chỉ đếm rùa lạc ở bãi có đèn thì chưa đủ.']],
    ],
    passage: { title: 'Vì sao cá voi mắc cạn?', paragraphs: [
      'Người dân ven biển từ lâu đã ghi lại những vụ cá voi mắc cạn. Có vụ chỉ một con già yếu, có vụ hàng chục con khoẻ mạnh cùng dạt vào bờ. Những loài sống thành đàn chặt chẽ thường xuất hiện trong các vụ đông.',
      'Một cách giải thích dựa vào tập tính bầy đàn: khi con dẫn đầu bị bệnh hoặc lạc hướng, những con khác có thể đi theo. Cách giải thích khác chú ý đến địa hình. Ở những bãi rất thoải, tiếng vọng mà cá voi dùng để dò đường có thể quay lại yếu và rối, khiến chúng khó nhận ra bờ.',
      'Từ vài chục năm nay, các nhà khoa học còn chú ý đến sóng âm mạnh của tàu quân sự. Một số vụ mắc cạn của cá voi mõm khoằm xảy ra ngay sau các cuộc tập trận có dùng sóng âm, và khám nghiệm cho thấy tổn thương giống như khi thợ lặn nổi lên quá nhanh. Tuy vậy, phần lớn các vụ mắc cạn trên thế giới không trùng với cuộc tập trận nào được biết.',
      'Vì thế, nhiều nhà nghiên cứu cho rằng không có một nguyên nhân chung. Muốn quy một vụ cụ thể cho sóng âm, cần biết thời điểm phát sóng, vị trí đàn cá lúc đó và kết quả khám nghiệm, đồng thời phải so với những ngày không phát sóng ở cùng vùng biển.',
    ] },
    ex: [
      dr(1, 'Phân loại các câu lấy ý từ văn bản.', ['quan sát', 'giả thuyết', 'điều kiện để xác nhận'], [['Loài sống thành đàn thường xuất hiện trong các vụ mắc cạn đông', 'quan sát'], ['Bãi thoải có thể làm tiếng vọng yếu và rối', 'giả thuyết'], ['Cần so với những ngày không phát sóng ở cùng vùng biển', 'điều kiện để xác nhận']], 'Câu đầu là điều được ghi nhận. Câu hai có "có thể". Câu ba có "cần" và nói đến phép so sánh.'),
      mc(1, 'Bằng chứng nào trong bài ủng hộ vai trò của sóng âm ở một số vụ?', ['Cá voi già yếu mắc cạn một mình', 'Tổn thương giống như khi thợ lặn nổi lên quá nhanh', 'Bãi biển rất thoải', 'Cá voi sống thành đàn'], 1, 'Đoạn [3] nêu hai bằng chứng: thời điểm ngay sau cuộc tập trận và kết quả khám nghiệm.'),
      mc(2, 'Kết luận nào **vừa mức** với đoạn [3]?', ['Sóng âm quân sự là nguyên nhân của các vụ cá voi mắc cạn', 'Sóng âm không liên quan đến việc cá voi mắc cạn', 'Sóng âm có thể góp phần vào một số vụ, nhưng không giải thích được phần lớn các vụ', 'Mọi cá voi mõm khoằm mắc cạn đều do sóng âm'], 2, 'Bài nói "một số vụ" và "phần lớn không trùng". Phương án đúng giữ cả hai ý. Hai phương án nói "là nguyên nhân" và "mọi" đều quá mạnh, phương án "không liên quan" bỏ qua bằng chứng.', { hint: 'Đoạn này có hai nửa, ngăn cách bằng "tuy vậy".' }),
      tf(2, 'Xét các phát biểu theo văn bản.', [['Bài khẳng định con dẫn đầu bị bệnh là lí do của các vụ mắc cạn đông.', false], ['Các nhà nghiên cứu được nhắc đến trong đoạn [4] nghiêng về việc có nhiều nguyên nhân.', true], ['Mọi vụ mắc cạn đều gồm nhiều con.', false]], 'a) Bài chỉ nêu đó là "một cách giải thích", có chữ "có thể". b) "Không có một nguyên nhân chung". c) Đoạn [1]: có vụ chỉ một con.'),
      mc(3, 'Vì sao đoạn [4] đòi so sánh với những ngày **không** phát sóng?', ['Để cá voi được nghỉ ngơi', 'Để biết các vụ mắc cạn có xảy ra với tần suất tương tự khi không có sóng âm hay không', 'Để tiết kiệm chi phí khám nghiệm', 'Để chứng minh địa hình là nguyên nhân'], 1, 'Nếu ngày không phát sóng cũng có nhiều vụ như vậy thì sóng âm không giải thích được gì. Đây chính là nhóm đối chứng.', { hint: 'Ngày không phát sóng đóng vai trò gì trong một thí nghiệm?' }),
      mu(3, 'Dữ liệu nào giúp **kiểm tra** giả thuyết về địa hình ở đoạn [2]?', ['So số vụ mắc cạn ở bãi thoải và bãi dốc có mật độ cá voi như nhau', 'Đếm số loài cá voi trên thế giới', 'Đo độ mạnh của tiếng vọng ở bãi thoải và bãi dốc', 'Hỏi người dân thích bãi thoải hay bãi dốc'], [0, 2], 'Giả thuyết có hai mắt xích: bãi thoải làm tiếng vọng yếu, và vì vậy cá voi mắc cạn nhiều hơn. Đo tiếng vọng kiểm tra mắt xích đầu, so số vụ kiểm tra mắt xích sau.'),
    ],
  },
};

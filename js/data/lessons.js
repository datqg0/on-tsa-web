// Nội dung bài giảng chi tiết cho 12 chuyên đề (39 bài học từ gốc cơ bản đến nâng cao)
// Mỗi bài có: summary, formulas, example, trap, tips

export const LESSON_CONTENT = {
  // ===== T01: Từ gốc Đại số & Số học =====
  't01/1': {
    summary: 'Nhiều câu TSA mở đầu kiểm tra khả năng quy đổi đơn vị và tránh bẫy cộng trung bình sai. Nắm vững tỉ lệ bản đồ theo diện tích (bình phương tỉ lệ độ dài) và tốc độ trung bình (tổng quãng đường / tổng thời gian) giúp bạn ăn chắc điểm ngay phút đầu.',
    formulas: [
      'Tỉ lệ bản đồ $1:k$: độ dài thực $= d_{\\text{bản đồ}} \\cdot k$; diện tích thực $= S_{\\text{bản đồ}} \\cdot k^2$. Đổi $1\\text{ m} = 100\\text{ cm} \\Rightarrow 1\\text{ m}^2 = 10^4\\text{ cm}^2$.',
      'Tốc độ trung bình cả hành trình: $v_{\\text{tb}} = \\dfrac{\\sum s_i}{\\sum t_i}$. Khi đi và về cùng quãng đường với $v_1, v_2$: $v_{\\text{tb}} = \\dfrac{2 v_1 v_2}{v_1 + v_2}$ (trung bình điều hòa!).',
      'Hai đèn nháy chu kỳ $a, b$ cùng lúc $t=0$: các lần trùng tiếp theo là bội của $\\operatorname{BCNN}(a, b)$. Số lần từ sau $0$ đến $T$ là $\\left\\lfloor \\dfrac{T}{\\operatorname{BCNN}(a,b)} \\right\\rfloor$.',
    ],
    example: {
      problem: 'Bản đồ tỉ lệ $1:8000$ vẽ khu đất chữ nhật $6\\text{ cm} \\times 3\\text{ cm}$. Tính diện tích thực ($\\text{m}^2$).',
      steps: 'Cạnh thực lần lượt là $6 \\times 8000 = 48000\\text{ cm} = 480\\text{ m}$ và $3 \\times 8000 = 24000\\text{ cm} = 240\\text{ m}$. Diện tích thực $= 480 \\times 240 = 115\\,200\\text{ m}^2$.',
    },
    trap: 'Sai lầm phổ biến nhất là nhân diện tích bản đồ với $k$ thay vì $k^2$, hoặc lấy trung bình cộng $(v_1+v_2)/2$ thay vì trung bình điều hòa khi đi về cùng quãng đường!',
  },
  't01/2': {
    summary: 'Bất phương trình tích bậc hai và bài toán mô hình hóa lượng tồn kho lặp ngày là dạng rất hay gặp trong TSA. Chìa khóa là xét dấu chuẩn xác và phân biệt "nhỏ hơn" ($<$) với "không quá" ($\\le$).',
    formulas: [
      'Với $a < b$: bất phương trình $(x-a)(x-b) \\le 0$ có tập nghiệm là đoạn $[a; b]$. Số nghiệm nguyên trong $[p; q]$ giao $[a; b]$ là $\\max(0, \\min(q,b) - \\max(p,a) + 1)$.',
      'Kho bắt đầu $N_0$, mỗi ngày tăng ròng $\\Delta = \\text{nhập} - \\text{xuất}$: sau $d$ ngày trọn vẹn lượng là $N_d = N_0 + d \\cdot \\Delta$.',
    ],
    example: {
      problem: 'Kho có $100$ kiện, mỗi ngày nhận $4$ kiện, giao $10$ kiện. Sau bao nhiêu ngày trọn vẹn lượng cuối ngày lần đầu nhỏ hơn $96$ kiện?',
      steps: 'Mỗi ngày giảm $10 - 4 = 6$ kiện. Sau $d=1$ ngày còn $100 - 6 = 94 < 96$. Vậy đáp án là $1$ ngày.',
    },
    trap: 'Luôn kiểm tra kỹ điều kiện "lần đầu nhỏ hơn" và có thể thay trực tiếp $d=0, 1, 2$ để tránh lỗi làm tròn khi giải bất phương trình.',
  },
  't01/3': {
    summary: 'Số học đồng dư giúp giải các bài lũy thừa khổng lồ như $5^{42} \\bmod 13$ hay chữ số tận cùng của $n^{n!}$ chỉ trong 20 giây nhờ định lý Fermat nhỏ và quy luật chu kỳ.',
    formulas: [
      'Tính chất đồng dư: nếu $a \\equiv r \\pmod m$ thì $a^k \\equiv r^k \\pmod m$.',
      'Định lý Fermat nhỏ: với $p$ nguyên tố và $\\gcd(a, p) = 1$ thì $a^{p-1} \\equiv 1 \\pmod p$.',
      'Tìm chữ số tận cùng $\\equiv$ tìm số dư khi chia cho $10$. Với $n \\ge 5$, $n!$ chia hết cho $4$ nên $a^{n!}$ luôn có tận cùng trùng $a^4$ (nếu $a$ không chia hết cho $10$).',
    ],
    example: {
      problem: 'Tính số dư của $5^{42}$ khi chia cho $13$.',
      steps: 'Ta có $5^2 = 25 \\equiv -1 \\pmod{13} \\Rightarrow 5^4 \\equiv 1 \\pmod{13}$. Do $42 = 4\\cdot 10 + 2$, nên $5^{42} \\equiv (5^4)^{10} \\cdot 5^2 \\equiv 1 \\cdot (-1) \\equiv 12 \\pmod{13}$.',
    },
    trap: 'Chú ý nếu đề hỏi số dư, kết quả bắt buộc nằm trong $\\{0, 1, \\dots, m-1\\}$, không để số âm như $-1$!',
  },
  't01/4': {
    summary: 'Phân tích thừa số nguyên tố giúp đếm nhanh ước dương, ước chính phương và số mũ của thừa số nguyên tố trong giai thừa (công thức Legendre).',
    formulas: [
      'Nếu $N = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k}$ thì số ước dương là $(a_1+1)(a_2+1)\\cdots(a_k+1)$.',
      'Số ước dương là **số chính phương**: mỗi số mũ phải chẵn, chọn trong $\\{0, 2, 4, \\dots, 2\\lfloor a_i/2\\rfloor\\}$, có $\\prod (\\lfloor a_i/2 \\rfloor + 1)$ cách.',
      'Công thức Legendre — số mũ của số nguyên tố $p$ trong $n!$: $v_p(n!) = \\left\\lfloor\\frac{n}{p}\\right\\rfloor + \\left\\lfloor\\frac{n}{p^2}\\right\\rfloor + \\left\\lfloor\\frac{n}{p^3}\\right\\rfloor + \\dots$',
    ],
    example: {
      problem: 'Số $2^{10} \\cdot 7^7$ có bao nhiêu ước dương là số chính phương?',
      steps: 'Số mũ của $2$ chọn chẵn trong $\\{0,2,4,6,8,10\\}$ ($6$ cách). Số mũ của $7$ chọn chẵn trong $\\{0,2,4,6\\}$ ($4$ cách). Tổng: $6 \\times 4 = 24$ ước.',
    },
    trap: 'Đừng quên số $1 = 2^0 \\cdot 7^0$ cũng là ước chính phương! Nhiều bạn quên trường hợp số mũ bằng $0$.',
  },

  // ===== T02: Hàm số, Đạo hàm & Tối ưu =====
  't02/1': {
    summary: 'Phần mở đầu Giải tích kiểm tra kỹ năng đọc điều kiện xác định (căn bậc chẵn, mẫu khác 0, biểu thức trong loga > 0), xét tính chẵn/lẻ và điều kiện liên tục tại một điểm.',
    formulas: [
      'Tập xác định: $\\sqrt{u} \\Rightarrow u \\ge 0$; $\\dfrac{1}{v} \\Rightarrow v \\ne 0$; $\\log_a(w) \\Rightarrow w > 0$.',
      'Hàm chẵn: tập xác định đối xứng và $f(-x) = f(x)$ (VD: $\\cos x, x^2, |x|$). Hàm lẻ: $f(-x) = -f(x)$ (VD: $\\sin x, x^3$).',
      'Liên tục tại $x_0$: $\\lim_{x \\to x_0} f(x) = f(x_0)$.',
    ],
    example: {
      problem: 'Tìm tập xác định của $y = \\sqrt{x - 1} + \\log(6 - x)$.',
      steps: 'Điều kiện: $x - 1 \\ge 0 \\Leftrightarrow x \\ge 1$ và $6 - x > 0 \\Leftrightarrow x < 6$. Kết hợp được $D = [1; 6)$.',
    },
    trap: 'Với hàm $y = \\ln(x^2)$ hay $\\log((x-1)^{2026})$, mũ chẵn làm biểu thức dương với mọi $x \\ne 0$ (hoặc $x \\ne 1$), KHÔNG phải chỉ $(0;+\\infty)$!',
  },
  't02/2': {
    summary: 'Đạo hàm bậc nhất quyết định đơn điệu và cực trị; đạo hàm bậc hai quyết định tính lồi/lõm và điểm uốn. Độ chênh giữa hai cực trị có thể tính nhanh bằng tích phân của $f\'(x)$ mà không cần tìm hằng số $C$.',
    formulas: [
      'Hàm bậc ba $y = ax^3 + bx^2 + cx + d$ có hoành độ điểm uốn $x_I = -\\dfrac{b}{3a}$ (nghiệm của $y\'\' = 0$). Tung độ $y_I = y(x_I)$.',
      'Nếu $f\'(x) = (x-x_1)(x-x_2)$ với $x_1 < x_2$, độ giảm giữa hai cực trị là $f(x_1) - f(x_2) = \\dfrac{(x_2 - x_1)^3}{6}$.',
      'Mở rộng cho $f\'(x) = a(x-x_1)(x-x_2)$ ($a>0$): $f(x_1) - f(x_2) = \\dfrac{a(x_2 - x_1)^3}{6}$.',
    ],
    example: {
      problem: 'Đồ thị $y = x^3 - 30x^2 + 7x + 5$ có điểm uốn $I$. Tính tung độ của $I$.',
      steps: '$y\' = 3x^2 - 60x + 7$, $y\'\' = 6x - 60 = 0 \\Rightarrow x_I = 10$. Thay vào hàm: $y_I = 10^3 - 30\\cdot 10^2 + 7\\cdot 10 + 5 = 1000 - 3000 + 70 + 5 = -1925$.',
    },
    trap: 'Chú ý dấu trừ khi tính $f(x_1) - f(x_2)$: giữa hai nghiệm của $f\'$ hệ số $a>0$ thì $f\'(x) < 0$ nên $f$ giảm, do đó $f(x_1) > f(x_2)$ và độ giảm luôn dương.',
  },
  't02/3': {
    summary: 'Hàm phân thức bậc nhất/bậc nhất $y = \\dfrac{ax+b}{cx+d}$ xuất hiện đều đặn trong TSA: tâm đối xứng là giao hai tiệm cận, hệ số góc tiếp tuyến là đạo hàm tại tiếp điểm.',
    formulas: [
      'Với $y = \\dfrac{ax+b}{cx+d}$ ($ad - bc \\ne 0$): TCĐ $x = -\\dfrac{d}{c}$, TCN $y = \\dfrac{a}{c}$. Tâm đối xứng $I\\left(-\\dfrac{d}{c}; \\dfrac{a}{c}\\right)$.',
      'Phương trình tiếp tuyến tại $x_0$: $y = f\'(x_0)(x - x_0) + f(x_0)$. Hệ số góc $k = f\'(x_0)$.',
    ],
    example: {
      problem: 'Tâm đối xứng của đồ thị $y = \\dfrac{13x+4}{x-3}$ có tổng hai tọa độ là bao nhiêu?',
      steps: 'TCĐ $x = 3$, TCN $y = 13 \\Rightarrow I(3; 13)$. Tổng hai tọa độ $= 3 + 13 = 16$.',
    },
    trap: 'Kiểm tra kỹ thứ tự biến ở mẫu số (đôi khi đề viết $3 - x$ thay vì $x - 3$, làm dấu TCN đổi ngược!).',
  },
  't02/4': {
    summary: 'Khai thác bảng biến thiên (BBT) để đếm nghiệm phương trình $f(x) = m$ và tính số cực trị hàm hợp $g(x) = h(f(x))$ thông qua quy tắc dây chuyền $g\'(x) = h\'(f(x))\\cdot f\'(x)$.',
    formulas: [
      'Số nghiệm của $f(x) = m$ bằng số giao điểm của đường ngang $y = m$ với đồ thị / các nhánh BBT của $f$.',
      'Với hàm hợp $g(x) = h(f(x))$: $g\'(x) = 0 \\Leftrightarrow f\'(x) = 0$ hoặc $h\'(f(x)) = 0$. Chỉ các nghiệm đơn/bội lẻ đổi dấu mới tạo cực trị.',
      'Độ dài hình chiếu đoạn nối 2 giao điểm $(x_1, y_1)$ và $(x_2, y_2)$ lên trục $Ox$ là $|x_2 - x_1| = \\dfrac{\\sqrt{\\Delta}}{|a|}$ của phương trình hoành độ giao điểm.',
    ],
    example: {
      problem: 'Tìm độ dài hình chiếu lên $Ox$ của đoạn nối 2 giao điểm của $y = 7x+7$ và $y = x^2 - 17x + 135$.',
      steps: 'Phương trình hoành độ: $x^2 - 24x + 128 = 0 \\Rightarrow (x-8)(x-16) = 0 \\Rightarrow x_1 = 8, x_2 = 16$. Hình chiếu $= |16 - 8| = 8$.',
    },
    trap: 'Đề hỏi "độ dài hình chiếu lên trục $Ox$" thì chỉ lấy $|x_2 - x_1|$, KHÔNG tính khoảng cách Euclid $\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$!',
  },

  // ===== T03: Nguyên hàm, Tích phân & Chuyển động =====
  't03/1': {
    summary: 'Nguyên hàm – tích phân cơ bản yêu cầu nhớ chắc bảng công thức sơ cấp và dấu trị tuyệt đối trong $\\ln|x|$, cùng tính chất cộng trừ tuyến tính.',
    formulas: [
      '$\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C\\;(n\\ne -1)$; $\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$.',
      '$\\int e^{ax}\\,dx = \\dfrac{1}{a}e^{ax} + C$; $\\int \\sin x\\,dx = -\\cos x + C$; $\\int \\cos x\\,dx = \\sin x + C$.',
      'Định lý Newton–Leibniz: $\\int_a^b f(x)\\,dx = F(b) - F(a)$ và $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$.',
    ],
    example: {
      problem: 'Biết $\\int_1^4 f(x)\\,dx = 7$ và $\\int_1^4 g(x)\\,dx = -2$. Tính $\\int_1^4 [2f(x) - 3g(x)]\\,dx$.',
      steps: '$2\\cdot 7 - 3\\cdot(-2) = 14 + 6 = 20$. Chỗ dễ sai là dấu: trừ đi một số âm thành cộng.',
    },
    trap: 'Cẩn thận khi đề đảo cận tích phân (từ $3$ đến $-1$ thay vì từ $-1$ đến $3$) — rất nhiều bạn mất điểm oan vì quên dấu trừ!',
  },
  't03/2': {
    summary: 'Diện tích miền kín giữa hai đường cong và giá trị trung bình của hàm số trên $[a;b]$ là hai câu rất dễ lấy điểm nếu thuộc công thức tổng quát.',
    formulas: [
      'Diện tích miền giới hạn bởi $y = ax^2+bx+c$ và đường thẳng (2 giao điểm $x_1 < x_2$): $S = \\int_{x_1}^{x_2} |f(x)-g(x)|\\,dx = \\dfrac{|a|(x_2-x_1)^3}{6}$.',
      'Giá trị trung bình của $f(x)$ trên $[a; b]$: $f_{\\text{tb}} = \\dfrac{1}{b-a}\\int_a^b f(x)\\,dx$.',
    ],
    example: {
      problem: 'Tìm giá trị trung bình của $f(x) = 30x^2 + 12x + 10$ trên $[0; 4]$.',
      steps: '$\\int_0^4 (30x^2+12x+10)\\,dx = [10x^3+6x^2+10x]_0^4 = 640+96+40 = 776$. Chia cho $(4-0)=4$ được $194$.',
    },
    trap: 'Đừng quên chia cho độ dài đoạn $(b - a)$ khi tính giá trị trung bình!',
  },
  't03/3': {
    summary: 'Phân biệt rạch ròi độ dời (tích phân vận tốc có dấu) với tổng quãng đường (tích phân trị tuyệt đối tốc độ) là bài "đặc sản" của TSA.',
    formulas: [
      'Độ dời từ $t_1$ đến $t_2$: $\\Delta x = \\int_{t_1}^{t_2} v(t)\\,dt$ (có thể âm hoặc bằng $0$).',
      'Tổng quãng đường đi được: $s = \\int_{t_1}^{t_2} |v(t)|\\,dt$. Nếu $v(t) = k(t-t_0)$ đổi dấu tại $t_0 \\in (t_1, t_2)$ thì $s$ bằng tổng diện tích hai tam giác trên đồ thị $v$–$t$!',
    ],
    example: {
      problem: 'Xe có $v(t) = 8(t-6)\\text{ m/s}$. Tìm tổng quãng đường trong $[0; 12]$ giây.',
      steps: 'Tại $t=0, |v|=48$; tại $t=6, v=0$; tại $t=12, |v|=48$. Diện tích 2 tam giác $= \\frac{1}{2}\\cdot 6\\cdot 48 + \\frac{1}{2}\\cdot 6\\cdot 48 = 144 + 144 = 288\\text{ m}$.',
    },
    trap: 'Nếu lấy thẳng $\\int_0^{12} 8(t-6)\\,dt$ bạn sẽ ra $0$ — đó là ĐỘ DỜI (xe quay về chỗ cũ), KHÔNG phải quãng đường đi được!',
  },

  // ===== T04: Hình học phẳng, Không gian & Oxyz =====
  't04/1': {
    summary: 'Các bài hình học phẳng TSA thường yêu cầu nhớ nhanh định lý đường phân giác, đường song song đáy hình thang, diện tích hình quạt và độ dài tiếp tuyến đường tròn.',
    formulas: [
      'Đường phân giác trong $AD$ của $\\triangle ABC$: $\\dfrac{BD}{DC} = \\dfrac{AB}{AC} \\Rightarrow BD = BC \\cdot \\dfrac{AB}{AB+AC}$.',
      'Hình thang hai đáy $a, b$ ($a < b$): đoạn song song hai đáy cách đáy nhỏ tỉ lệ $\\lambda$ chiều cao có độ dài $l = a + \\lambda(b-a)$.',
      'Bình phương tiếp tuyến từ $P$ tới đường tròn tâm $I$, bán kính $R$: $PT^2 = PI^2 - R^2$.',
      'Diện tích hình quạt bán kính $R$, góc $\\alpha^\\circ$: $S = \\dfrac{\\alpha}{360}\\pi R^2$.',
    ],
    example: {
      problem: '$\\triangle ABC$ có $AB=12, AC=21, BC=24$. Phân giác trong $AD$ gặp $BC$ tại $D$. Tính $BD$.',
      steps: '$BD = 24 \\cdot \\dfrac{12}{12+21} = 24 \\cdot \\dfrac{12}{33} = 24 \\cdot \\dfrac{4}{11} = \\dfrac{96}{11}$.',
    },
    trap: 'Khi đề cho tỉ lệ $t$ tính từ ĐÁY NHỎ hay ĐÁY LỚN của hình thang, nhớ đọc kỹ chiều để không lấy nhầm $1 - t$!',
  },
  't04/2': {
    summary: 'Tỉ số thể tích khối đồng dạng theo lập phương tỉ lệ độ dài ($k^3$) giúp xử lý hình chóp cụt chỉ trong 1 dòng tính.',
    formulas: [
      'Cắt chóp thể tích $V$ bằng mặt phẳng song song đáy cách đỉnh tỉ lệ $k = \\dfrac{h_1}{h}$: phần chóp đỉnh có $V_{\\text{trên}} = k^3 V$, phần cụt sát đáy có $V_{\\text{dưới}} = (1 - k^3)V$.',
      'Lăng trụ đứng đáy tam giác vuông cạnh $a, b$, cạnh huyền $c$, cao $h$: $S_{\\text{tp}} = ab + (a+b+c)h$ (2 mặt đáy + 3 mặt bên!).',
    ],
    example: {
      problem: 'Hình chóp $V = 1024\\text{ cm}^3$, cắt song song đáy cách đỉnh $\\frac{7}{8}$ chiều cao. Tính phần sát đáy.',
      steps: '$V_{\\text{dưới}} = 1024\\left(1 - \\left(\\frac{7}{8}\\right)^3\\right) = 1024\\cdot \\frac{512 - 343}{512} = 2 \\cdot 169 = 338\\text{ cm}^3$.',
    },
    trap: 'Diện tích toàn phần lăng trụ có **hai** đáy ($2S_{\\text{đáy}} + S_{\\text{xq}}$), còn diện tích xung quanh mới chỉ là $P_{\\text{đáy}} \\cdot h$.',
  },
  't04/3': {
    summary: 'Khối trụ, nón, cầu là chủ đề quen thuộc khi kiểm tra độ biến thiên diện tích toàn phần hoặc góc giữa cạnh bên và mặt đáy.',
    formulas: [
      'Hình trụ kín bán kính $R$, cao $h$: $S_{\\text{tp}} = 2\\pi R(R+h) = 2\\pi R^2 + 2\\pi Rh$; $V = \\pi R^2 h$.',
      'Mặt cầu tâm $I(a,b,c)$ bán kính $R$: $(x-a)^2+(y-b)^2+(z-c)^2=R^2$. Đường kính $d = 2R$.',
      'Góc giữa $SB$ và mặt đáy $(ABC)$ khi $SA \\perp (ABC)$: $\\tan \\widehat{SBA} = \\dfrac{SA}{AB}$.',
    ],
    example: {
      problem: 'Hình trụ kín cao $12\\text{ cm}$, $R = 13\\text{ cm}$. Tăng $R$ thêm $2\\text{ cm}$ giữ $h$. Diện tích toàn phần tăng bao nhiêu $\\pi\\text{ cm}^2$?',
      steps: '$\\Delta S_{\\text{tp}} / \\pi = 2(15^2 + 15\\cdot 12) - 2(13^2 + 13\\cdot 12) = 2(225+180) - 2(169+156) = 810 - 650 = 160$.',
    },
    trap: 'Kiểm tra đề hỏi BÁN KÍNH hay ĐƯỜNG KÍNH mặt cầu, và diện tích toàn phần hay diện tích xung quanh (ống hở không nắp)!',
  },
  't04/4': {
    summary: 'Hình học Oxyz trong TSA tập trung vào kỹ năng tính nhanh vectơ pháp tuyến, chỉ phương, tích có hướng, khoảng cách điểm đến mặt phẳng và góc giữa 2 mặt phẳng.',
    formulas: [
      'Mặt phẳng qua $A(x_0, y_0, z_0)$ với VTPT $\\vec{n}=(A,B,C)$: $A(x-x_0)+B(y-y_0)+C(z-z_0)=0 \\Leftrightarrow Ax+By+Cz = D$.',
      'Góc giữa hai mặt phẳng: $\\cos \\varphi = \\dfrac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}$.',
      'Khoảng cách từ $M(x_0, y_0, z_0)$ đến $(P): Ax+By+Cz+D=0$: $d = \\dfrac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$.',
    ],
    example: {
      problem: 'Mặt phẳng qua $A(7,10,7)$ có VTPT $\\vec{n}=(2,-1,18)$ viết dạng $2x - y + 18z = D$. Tìm $D$.',
      steps: '$D = 2\\cdot 7 - 1\\cdot 10 + 18\\cdot 7 = 14 - 10 + 126 = 130$.',
    },
    trap: 'Đừng quên trị tuyệt đối ở tử số khi tính góc giữa 2 mặt phẳng / 2 đường thẳng (luôn thuộc $[0^\\circ; 90^\\circ]$) và cẩn thận dấu của $1-z = -(z-1)$ trong PT chính tắc!',
  },

  // ===== T05: Mũ, Lôgarit, Dãy số & Lượng giác =====
  't05/1': {
    summary: 'Lôgarit chuyển phép nhân/chia lũy thừa thành phép cộng/trừ đơn giản. Các bài toán tăng trưởng vi khuẩn, lãi kép, phóng xạ đều tuân theo quy luật hàm mũ.',
    formulas: [
      '$\\log_a(MN) = \\log_a M + \\log_a N$; $\\log_a(M/N) = \\log_a M - \\log_a N$; $\\log_a(M^k) = k\\log_a M$.',
      'Tăng trưởng gấp đôi mỗi chu kỳ: $S(t) = S_0 \\cdot 2^{t/T}$.',
    ],
    example: {
      problem: 'Biết $6^u = 6^{12}$ và $6^v = 6^7$. Tính $\\log_6\\!\\left(\\dfrac{6^u \\cdot 6^{2v}}{6^6}\\right)$.',
      steps: 'Rút gọn biểu thức trong log: $u + 2v - 6 = 12 + 2\\cdot 7 - 6 = 20$.',
    },
    trap: 'Với bài toán $S(t) = S_0\\cdot 2^t$, nhớ thống nhất đơn vị ("nghìn con" vs "triệu con": $10$ triệu $= 10\\,000$ nghìn).',
  },
  't05/2': {
    summary: 'Cấp số cộng, cấp số nhân và dãy truy hồi tuyến tính/tuần hoàn rất hay xuất hiện ở dạng điền số.',
    formulas: [
      'CSC: $u_n = u_1 + (n-1)d$; $S_n = \\dfrac{n(u_1+u_n)}{2}$.',
      'CSN ($q\\ne 1$): $u_n = u_1 q^{n-1}$; $S_n = u_1\\dfrac{q^n - 1}{q - 1}$.',
      'Dãy truy hồi $u_{n+1} = au_n + b$ ($a\\ne 1$): tính từng bước với $n$ nhỏ hoặc tìm điểm bất động $L = \\dfrac{b}{1-a}$ để được $u_n - L = a^{n-1}(u_1 - L)$.',
    ],
    example: {
      problem: 'Cho $u_1 = 2,\\; u_{n+1} = 4u_n + 7$. Tìm $u_4$.',
      steps: '$u_2 = 4(2)+7 = 15$; $u_3 = 4(15)+7 = 67$; $u_4 = 4(67)+7 = 275$.',
    },
    trap: 'Với dãy $a_{n+1} = a_n - a_{n-1}$, nhớ dãy tuần hoàn chu kỳ $6$ ($a_{n+6} = a_n$) và tổng $6$ số hạng liên tiếp luôn bằng $0$!',
  },
  't05/3': {
    summary: 'Các bài lượng giác TSA thường gắn với ngữ cảnh thực tế như thủy triều, sóng âm, góc quay hoặc kiểm tra nhanh công thức nhân đôi – công thức cộng.',
    formulas: [
      '$\\sin 2x = 2\\sin x\\cos x = (\\sin x + \\cos x)^2 - 1$.',
      '$\\tan(a+b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a\\tan b}$.',
      'Hàm $h(t) = A\\cos(\\omega t + \\varphi) + B$ đạt cực đại $A+B$ khi $\\omega t + \\varphi = k2\\pi$.',
    ],
    example: {
      problem: 'Nếu $\\sin x + \\cos x = \\dfrac{1}{5}$ thì $\\sin 2x$ bằng bao nhiêu?',
      steps: 'Bình phương hai vế: $1 + \\sin 2x = \\dfrac{1}{25} \\Rightarrow \\sin 2x = -\\dfrac{24}{25}$.',
    },
    trap: 'Trong bài toán chu kỳ thủy triều, nhớ kiểm tra thời điểm $t$ phải thuộc $[0; 24]$ giờ trong ngày.',
  },

  // ===== T06: Tổ hợp, Xác suất & Thống kê =====
  't06/1': {
    summary: 'Quy tắc nhân, chuỗi ràng buộc liền kề và đếm đường đi ngắn nhất trên lưới tọa độ là nền tảng tổ hợp cực kỳ thực tiễn.',
    formulas: [
      'Chuỗi dài $L$ từ bảng $k$ ký hiệu, 2 ký hiệu liên tiếp khác nhau: $k \\cdot (k-1)^{L-1}$.',
      'Đếm đường đi chỉ sang phải / lên trên từ $(0,0)$ đến $(m,n)$: $C_{m+n}^{m}$. Nếu bắt buộc qua $(a,b)$: $C_{a+b}^a \\cdot C_{(m-a)+(n-b)}^{m-a}$.',
    ],
    example: {
      problem: 'Từ $(0,0)$ đến $(4,6)$ (chỉ sang phải/lên trên), có bao nhiêu đường đi qua $(3,2)$?',
      steps: 'Từ $(0,0)$ đến $(3,2)$: $C_5^3 = 10$ đường. Từ $(3,2)$ đến $(4,6)$: $C_5^1 = 5$ đường. Tổng: $10 \\times 5 = 50$ đường.',
    },
    trap: 'Phân biệt "qua điểm $(a,b)$" (nhân hai chặng) với "không qua $(a,b)$" (lấy tổng trừ đi số đường qua $(a,b)$).',
  },
  't06/2': {
    summary: 'Xác suất TSA chú trọng tính biến cố đối, xác suất có điều kiện (thu hẹp không gian mẫu!) và công thức Bayes.',
    formulas: [
      'Biến cố "có ít nhất 1": $P(A) = 1 - P(\\overline{A})$.',
      'Xác suất có điều kiện: $P(A\\mid B) = \\dfrac{P(A\\cap B)}{P(B)}$.',
      'Công thức Bayes: $P(H_i\\mid E) = \\dfrac{P(H_i)P(E\\mid H_i)}{\\sum_j P(H_j)P(E\\mid H_j)}$.',
      'Kỳ vọng biến ngẫu nhiên rời rạc: $E(X) = \\sum x_i P(X = x_i)$.',
    ],
    example: {
      problem: 'Chọn ngẫu nhiên 2 số phân biệt từ $1$ đến $17$. Tính xác suất tổng là số lẻ.',
      steps: 'Có $9$ số lẻ và $8$ số chẵn. Tổng lẻ khi chọn $1$ lẻ + $1$ chẵn: $\\dfrac{9 \\cdot 8}{C_{17}^2} = \\dfrac{72}{136} = \\dfrac{9}{17}$.',
    },
    trap: 'Khi đề viết "Biết rằng tổng bằng $12$, tính xác suất...", mẫu số phải là số cặp thỏa điều kiện "tổng $= 12$", KHÔNG phải toàn bộ không gian mẫu ban đầu!',
  },
  't06/3': {
    summary: 'Đọc bảng tần số, ghép nhóm, tìm mốt, khoảng biến thiên, tứ phân vị và tính chất biến đổi tuyến tính của phương sai là những câu rất dễ ghi điểm tuyệt đối.',
    formulas: [
      'Cỡ mẫu $N = \\sum n_i$; Mốt là **giá trị** $x_i$ có tần số $n_i$ lớn nhất (không phải giá trị tần số!).',
      'Khoảng biến thiên $R = x_{\\max} - x_{\\min}$.',
      'Biến đổi $y = ax + b$: trung bình $\\bar{y} = a\\bar{x} + b$; phương sai $s_y^2 = a^2 s_x^2$ (hằng số $b$ KHÔNG ảnh hưởng phương sai!).',
    ],
    example: {
      problem: 'Mẫu có phương sai $12$. Đổi mỗi $x$ thành $6x - 3$. Phương sai mới là bao nhiêu?',
      steps: '$s_y^2 = 6^2 \\cdot 12 = 36 \\cdot 12 = 432$.',
    },
    trap: 'Hai bẫy kinh điển: (1) ghi nhầm tần số lớn nhất làm mốt, (2) cộng thêm $b$ hoặc quên bình phương $a$ khi tính phương sai mới.',
  },

  // ===== ĐH01 & ĐH02: Đọc hiểu =====
  'dh01/1': {
    summary: 'Phần Tư duy Đọc hiểu có 30 phút cho 20 câu (thường 2 văn bản dài). Đừng đọc lan man từng chữ trước — hãy đọc lướt 45 giây để gắn nhãn 1 dòng cho mỗi đoạn [1], [2], [3], [4] trước khi trả lời câu hỏi.',
    formulas: [
      'Quy trình 4 bước: (1) Đọc tiêu đề & câu đầu/cuối mỗi đoạn → gắn nhãn mục đích; (2) Giải câu trích xuất & câu ghép đoạn trước; (3) Giải câu suy luận; (4) Dành 2 phút kiểm tra lại câu Đúng/Sai.',
      'Phân bổ thời gian chuẩn: 13 phút văn bản 1 + 13 phút văn bản 2 + 4 phút soát đáp án.',
    ],
    example: {
      problem: 'Đoạn [2] ghi: "Mai nhấc cả hai bản đến cùng bàn, giữ nguyên khoảng cách tới đèn." Nhãn vai trò đúng là gì?',
      steps: 'Đây là "Thay điều kiện quan sát / Thực hiện phép đối chứng", tách yếu tố ánh sáng khỏi vật thật.',
    },
    trap: 'Đừng chọn mô tả đoạn nghe "có vẻ hay" nhưng nội dung nằm ở đoạn khác — luôn chỉ tay vào đúng số đoạn chứa động từ khóa!',
  },
  'dh01/2': {
    summary: 'Câu điền cụm từ kiểm tra độ chính xác khi trích dẫn trực tiếp văn bản. Câu Đúng/Sai phức hợp đòi hỏi cả 2 ý đều chuẩn — sai 1 ý mất trọn điểm câu đó.',
    formulas: [
      'Khi điền cụm từ còn thiếu: chép **nguyên văn** cụm từ trong bài, kiểm tra lại từ đứng ngay trước và ngay sau chỗ trống để không dư hoặc thiếu chữ.',
      'Khi xét Đúng/Sai: gạch chân các từ tuyệt đối hóa ("luôn luôn", "chứng minh chắc chắn", "mọi", "duy nhất", "chỉ") — 80% mệnh đề chứa từ tuyệt đối không có căn cứ là **SAI**.',
    ],
    example: {
      problem: 'Văn bản: "Trên nhãn, Mai để câu hỏi về mực ở dạng giả thuyết." Mệnh đề "Mai xác nhận hai bản dùng hai loại mực" Đúng hay Sai?',
      steps: 'SAI — vì cô ấy mới để ở dạng giả thuyết, chưa có sổ pha mực để xác nhận.',
    },
    trap: 'Chấp nhận suy luận theo cảm giác đời thường thay vì bám sát văn bản cho sẵn là lỗi số 1 của thí sinh môn Đọc hiểu.',
  },
  'dh01/3': {
    summary: 'Trong văn bản khoa học – kỹ thuật, tác giả luôn tách bạch rõ: (1) quan sát ban đầu, (2) giả thuyết đặt ra, và (3) điều kiện / dữ liệu cần thêm để xác nhận.',
    formulas: [
      'Giả thuyết ≠ Kết luận đã kiểm chứng.',
      'Dấu hiệu điều kiện xác nhận: các cụm "muốn xác nhận", "cần thêm ghi chép", "chỉ đúng khi", "tùy thuộc vào".',
    ],
    example: {
      problem: 'Muốn xác nhận nghệ nhân có đổi mực không, dữ liệu nào trực tiếp nhất?',
      steps: 'Sổ pha mực ứng với từng lượt in (thay vì màu sơn tường hay số khách xem).',
    },
    trap: 'Cẩn thận đáp án bẫy chứa thông tin có xuất hiện trong bài nhưng KHÔNG trả lời trực tiếp câu hỏi được hỏi.',
  },
  'dh02/1': {
    summary: 'Mọi mô hình (bản đồ đường đồng mức, ảnh số chính diện, trung bình thống kê) đều **tinh giản** thực tế để làm nổi bật một quan hệ. Đọc hiểu nâng cao yêu cầu bạn nhận ra mô hình *giữ lại cái gì* và *bỏ đi cái gì*.',
    formulas: [
      'Khung phân tích mô hình: Đầu vào/Ký hiệu → Quan hệ được làm rõ → Yếu tố bị bỏ qua/giới hạn → Dữ liệu thực địa cần bổ sung.',
    ],
    example: {
      problem: 'Bản đồ đường đồng mức tinh giản mặt đất, nên tuyến thoải mất nhiều giờ hơn có bác bỏ quy tắc đọc độ dốc không?',
      steps: 'Chưa, vì thời gian đi còn phụ thuộc bề mặt (đá trơn, bụi rậm) vốn không nằm trên bản đồ.',
    },
    trap: 'Đừng nhầm "chưa đủ để bác bỏ" thành "quy tắc sai hoàn toàn" hay "bản đồ đủ cho mọi dự đoán".',
  },
  'dh02/2': {
    summary: 'Dữ liệu kiểm chứng tốt nhất phải tác động trực tiếp lên giả thuyết cạnh tranh (ví dụ tách thời điểm sản xuất vật liệu với thời điểm xây công trình).',
    formulas: [
      'Kiểm tra tính độc lập: hai biến quan sát đi cùng nhau chưa đủ kết luận nguyên nhân – kết quả nếu thiếu biến đối chứng hoặc thứ tự thời gian.',
    ],
    example: {
      problem: 'Một bức ảnh chính diện cho phép so sắc độ tốt, nhưng làm mất trải nghiệm nào?',
      steps: 'Quan sát ánh sáng/độ bóng thay đổi theo góc nghiêng của người xem.',
    },
    trap: 'Khi gặp câu "Hai người đồng ý ở điểm nào?", hãy tìm **điểm giao** duy nhất mà cả hai nhân vật cùng thừa nhận, bỏ qua phần tranh luận sau từ "nhưng".',
  },
  'dh02/3': {
    summary: 'Khi đối mặt văn bản dài đa lĩnh vực (môi trường, đô thị, bảo tồn di sản, công nghệ), kỹ thuật lập sơ đồ mạch lập luận 4 dòng giúp giảm quá tải trí nhớ làm việc.',
    formulas: [
      '4 câu hỏi quét nhanh: (1) Vấn đề ban đầu là gì? (2) Thao tác/thay đổi kiểm chứng là gì? (3) Giới hạn/ngoại lệ nằm ở đâu? (4) Kết luận có điều kiện ra sao?',
    ],
    example: {
      problem: 'Tại sao phải ghi riêng phần suy từ nét bản đồ và phần hỏi người vừa đi qua?',
      steps: 'Để biết sai lệch dự đoán (nếu có) xuất phát từ lớp thông tin nào, thuận tiện hiệu chỉnh mô hình.',
    },
    trap: 'Đọc câu hỏi quá vội khiến bỏ lỡ từ phủ định ("KHÔNG", "ngoại trừ", "yếu nhất"). Luôn khoanh tròn từ khóa câu hỏi!',
  },

  // ===== KH01–KH04: Tư duy Khoa học / GQVĐ =====
  'kh01/1': {
    summary: 'Nhiều hồ sơ Khoa học cho 4 cặp đo $(x, y)$ giả sử tuân theo $y = mx + n$. Chỉ cần tính độ dốc $m$ và tung độ gốc $n$ một lần là giải trọn 5–6 câu liền kề!',
    formulas: [
      'Độ dốc: $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$. Giá trị nền ($x=0$): $n = y_1 - m x_1$.',
      'Ước lượng ngược từ $y$: $x = \\dfrac{y - n}{m}$.',
      'Sai số quy đổi: nếu $y$ lệch tối đa $\\Delta y$ thì $x$ lệch tối đa $\\Delta x = \\dfrac{\\Delta y}{|m|}$.',
      'Nếu mọi số đọc $y$ đều cộng thêm $c$ tại cùng $x$: $m$ giữ nguyên, $n_{\\text{mới}} = n + c$.',
    ],
    example: {
      problem: 'Các điểm chuẩn $(0;7), (10;47), (20;87), (30;127)$. Tính $y(15)$ và $\\Delta x$ khi $\\Delta y = 4$.',
      steps: '$m = (47-7)/10 = 4$, $n = 7 \\Rightarrow y = 4x + 7$. Tại $x=15$: $y = 67$. Sai lệch $\\Delta x = 4/4 = 1$.',
    },
    trap: 'Kiểm tra kỹ đơn vị trên trục $x$ và $y$, và nhớ $m = \\Delta y / \\Delta x$ (KHÔNG đảo ngược thành $\\Delta x / \\Delta y$)!',
  },
  'kh01/2': {
    summary: 'Từ bảng số liệu rời rạc theo thời gian $(t_i, s_i)$, tốc độ trung bình của từng khoảng chính là độ dốc đoạn nối hai mốc liên tiếp.',
    formulas: [
      'Tốc độ trung bình trên $[t_i; t_{i+1}]$: $v_i = \\dfrac{s_{i+1} - s_i}{t_{i+1} - t_i}$.',
      'Nội suy tuyến tính tại điểm giữa $[t_i; t_{i+1}]$: $\\dfrac{s_i + s_{i+1}}{2}$.',
      'Tỉ phần quãng đường trong 2 khoảng đầu: $\\dfrac{s_2 - s_0}{s_{\\text{cuối}} - s_0}$.',
    ],
    example: {
      problem: 'Quãng đường tại $t=0,2,4,6,8$ lần lượt $0, 14, 39, 49, 66$ cm. Khoảng nào nhanh nhất?',
      steps: 'Mức tăng lần lượt $14, 25, 10, 17$ (mỗi khoảng đều $2$ phút). Lớn nhất là khoảng $2$–$4$ phút ($12{,}5\\text{ cm/phút}$).',
    },
    trap: 'Bốn chấm rời rạc KHÔNG chứng minh tốc độ tức thời là hằng số trong từng khoảng!',
  },
  'kh01/3': {
    summary: 'Nội suy là dự đoán BÊN TRONG khoảng $x$ đã đo; ngoại suy là dự đoán BÊN NGOÀI khoảng đã đo — luôn tiềm ẩn rủi ro mô hình gãy khúc.',
    formulas: [
      'Nếu dữ liệu đo từ $x_{\\min}$ đến $x_{\\max}$: $x \\in [x_{\\min}, x_{\\max}] \\Rightarrow$ **Nội suy**; $x < x_{\\min}$ hoặc $x > x_{\\max} \\Rightarrow$ **Ngoại suy**.',
      'Độ trễ nhiệt/cảm biến: chuyển từ bể lạnh sang ấm rồi đọc ngay $\\Rightarrow$ giá trị đọc sớm thấp hơn giá trị cân bằng.',
    ],
    example: {
      problem: 'Đo nhiệt kế tại $x = 0, 18, 36, 54^\\circ\\text{C}$. Dự báo tại $x = 72^\\circ\\text{C}$ gọi là gì?',
      steps: 'Vì $72 > 54$ (ngoài miền đo), đó là **ngoại suy**. Bốn điểm chuẩn không đảm bảo độ dốc giữ nguyên ở ngoài miền.',
    },
    trap: 'Nếu bộ mã hóa bánh xe quay trên mặt trơn, nó cộng thêm quãng đường giả dù xe đứng yên — đây là lỗi hệ thống của phương pháp đo gián tiếp.',
  },
  'kh02/1': {
    summary: 'Kế toán vật chất xuất hiện ở cả Hóa, Sinh, Môi trường lẫn Kỹ thuật sản xuất. Chỉ cần đúng một phương trình cân bằng là giải sạch mọi câu.',
    formulas: [
      '$\\text{Cuối kỳ} = \\text{Đầu kỳ} + \\text{Vào} - \\text{Ra đã ghi} - \\text{Chưa giải trình}$.',
      'Suy ra: $\\text{Chưa giải trình} = (\\text{Đầu kỳ} + \\text{Vào}) - (\\text{Ra đã ghi} + \\text{Cuối kỳ})$.',
      'Sai số xấu nhất: để Chưa giải trình LỚN NHẤT, lấy Đầu kỳ LỚN nhất và Cuối kỳ NHỎ nhất!',
    ],
    example: {
      problem: 'Đầu $64$, Vào $36$, Ra $30$, Cuối $65$ kg. Tìm phần chưa giải trình & tỉ lệ trên tổng sẵn có.',
      steps: 'Tổng sẵn có $= 64+36 = 100$. Chưa giải trình $= 100 - (30+65) = 5\\text{ kg}$. Tỉ lệ $= 5/100 = 1/20$.',
    },
    trap: 'Chênh lệch chưa giải trình KHÔNG chứng minh chắc chắn có mất mát vật lý — nó có thể do sai số cân/kiểm kê hoặc phiếu xuất ghi sót!',
  },
  'kh02/2': {
    summary: 'Trộn hai nguồn có đại lượng riêng (năng lượng riêng kJ/kg, nồng độ %, mật độ...) luôn tuân theo **trung bình có trọng số** theo lượng nền.',
    formulas: [
      'Tổng lượng thành phần nguồn $i$: $T_i = m_i \\cdot e_i$.',
      'Giá trị riêng hỗn hợp: $e_{\\text{hh}} = \\dfrac{m_1 e_1 + m_2 e_2}{m_1 + m_2}$ (luôn nằm giữa $e_1$ và $e_2$).',
      'Để đạt mục tiêu $e^*$: quy tắc đường chéo $\\dfrac{m_2}{m_1 + m_2} = \\dfrac{e^* - e_1}{e_2 - e_1}$.',
    ],
    example: {
      problem: 'Nguồn I: $6\\text{ kg}$, $6\\text{ kJ/kg}$. Nguồn II: $10\\text{ kg}$, $17\\text{ kJ/kg}$. Tính $e_{\\text{hh}}$.',
      steps: '$e_{\\text{hh}} = \\dfrac{6\\cdot 6 + 10\\cdot 17}{6+10} = \\dfrac{36 + 170}{16} = \\dfrac{206}{16} = \\dfrac{103}{8} = 12{,}875\\text{ kJ/kg}$.',
    },
    trap: 'Thêm nước không sinh năng lượng làm tăng mẫu số (khối lượng) trong khi tử số giữ nguyên, nên năng lượng trên $1\\text{ kg}$ ẩm **giảm**!',
  },
  'kh02/3': {
    summary: 'Khi so sánh hai thiết bị đo A và B trên cùng tập đối tượng (thiết kế ghép cặp), ta triệt tiêu được biến động giữa các đối tượng để tập trung vào độ lệch $d = B - A$.',
    formulas: [
      'Độ lệch có dấu trung bình: $\\bar{d} = \\dfrac{1}{n}\\sum (B_i - A_i)$.',
      'Độ lệch tuyệt đối trung bình (MAE): $\\dfrac{1}{n}\\sum |B_i - A_i|$.',
      'Quy đổi gần đúng $B$ về $A$: $A_{\\text{ước}} = B - \\bar{d}$.',
    ],
    example: {
      problem: 'Bốn cặp $(A,B)$ có $d = B-A$ là $-2, +2, +5, +3$. Tính $\\bar{d}$, MAE và quy đổi $B = 41$.',
      steps: '$\\bar{d} = (-2+2+5+3)/4 = 2$. MAE $= (2+2+5+3)/4 = 3$. Quy đổi: $41 - 2 = 39$.',
    },
    trap: 'Riêng bảng ghép cặp A vs B KHÔNG chứng minh được máy nào "đúng tuyệt đối" — bắt buộc phải so với mẫu chuẩn độc lập!',
  },
  'kh03/1': {
    summary: 'Bảng thí nghiệm $2\\times 2$ (hai yếu tố A, B mỗi yếu tố bật/tắt) là dạng bài tư duy khoa học cực kỳ hay của TSA để kiểm tra hiệu ứng cộng gộp vs tương tác.',
    formulas: [
      'Gọi $y_{00}$ (cả hai tắt), $y_{10}$ (A bật, B tắt), $y_{01}$ (A tắt, B bật), $y_{11}$ (cả hai bật).',
      'Hiệu ứng riêng: $\\Delta A = y_{10} - y_{00}$; $\\Delta B = y_{01} - y_{00}$.',
      'Dự báo cộng đơn thuần: $\\hat{y}_{11} = y_{00} + \\Delta A + \\Delta B = y_{10} + y_{01} - y_{00}$.',
      'Phần vượt (tương tác): $I = y_{11} - \\hat{y}_{11}$. Nếu $I \\ne 0$, hai yếu tố có tương tác!',
    ],
    example: {
      problem: 'Cho $y_{00}=9, y_{10}=12, y_{01}=13, y_{11}=22$. Tính dự báo cộng gộp và phần tương tác.',
      steps: '$\\Delta A = 3$, $\\Delta B = 4 \\Rightarrow \\hat{y}_{11} = 9+3+4 = 16$. Phần vượt $= 22 - 16 = 6$.',
    },
    trap: 'Chỉ có 2 ô trên đường chéo ($y_{00}$ và $y_{11}$) KHÔNG thể tách riêng tác dụng của A và B!',
  },
  'kh03/2': {
    summary: 'Khi so sánh nhiều cấu hình theo lợi ích (càng lớn càng tốt) và chi phí (càng nhỏ càng tốt), ta chọn phương án tối ưu dưới ngân sách trần và loại phương án bị trội (dominated).',
    formulas: [
      'Chi phí biên cho mỗi đơn vị lợi ích tăng thêm từ cấu hình 1 sang 2: $\\dfrac{\\text{CP}_2 - \\text{CP}_1}{\\text{LI}_2 - \\text{LI}_1}$.',
      'Cấu hình $K$ bị cấu hình $M$ trội khi $K$ có chi phí $\\ge M$ nhưng lợi ích $< M$ (hoặc chi phí $> M$ và lợi ích $\\le M$).',
    ],
    example: {
      problem: 'L(21đ, 4W), M(26đ, 6W), K(24đ, 6W), N(33đ, 9W). Chi phí biên từ L lên M và cấu hình bị trội?',
      steps: 'Chi phí biên $= (6-4)/(26-21) = 2/5 = 0{,}4\\text{ W/đv}$. Cấu hình K bị M trội vì cùng $6\\text{ W}$ nhưng $24 < 26$.',
    },
    trap: 'Cấu hình rẻ nhất KHÔNG phải lúc nào cũng cho lợi ích cao nhất ở mọi mức ngân sách trần!',
  },
  'kh03/3': {
    summary: 'Để quy chênh lệch kết quả cho đúng yếu tố thí nghiệm, cần giữ nguyên điều kiện nền (đối chứng), xáo thứ tự đo (ngẫu nhiên hóa) và loại biến nhiễu.',
    formulas: [
      'Biến nhiễu (confounding): một yếu tố khác thay đổi đồng thời với nhóm thí nghiệm (ví dụ một tấm đặt ngay trước luồng hơi mạnh hơn, một máng nhận mẻ hạt dễ phân hơn).',
      'Cách khắc phục trực tiếp: cố định biến nhiễu, đổi chỗ luân phiên hai thiết bị, hoặc đo cả phần tồn lại lẫn phần thu được.',
    ],
    example: {
      problem: 'Thêm gờ dẫn làm tăng nước trong bình. Làm sao tách "tạo ra thêm nước ngưng" khỏi "gom giọt tốt hơn"?',
      steps: 'Đo **cả** lượng nước chảy vào bình lẫn lượng nước còn bám trên tấm.',
    },
    trap: 'Đo lặp lại nhiều lần ở cùng 1 vị trí sai chỉ làm giảm sai số ngẫu nhiên, KHÔNG loại được sai số hệ thống!',
  },
  'kh04/1': {
    summary: 'Ma trận nhầm lẫn $2\\times 2$ là công cụ đánh giá máy quét lỗi, test y khoa, bộ lọc AI — kiến thức cốt lõi của cả TSA lẫn Khoa học dữ liệu!',
    formulas: [
      'Trong hàng thực sự **Dương**: TP = báo đúng dương, FN = **bỏ sót** (máy báo âm). Độ nhạy (Recall) $= \\dfrac{\\text{TP}}{\\text{TP} + \\text{FN}}$.',
      'Trong hàng thực sự **Âm**: FP = **báo động giả** (máy báo dương), TN = báo đúng âm.',
      'Độ chính xác dương (Precision) $= \\dfrac{\\text{TP}}{\\text{TP} + \\text{FP}}$. Tổng kết luận đúng $= \\text{TP} + \\text{TN}$; tổng sai $= \\text{FN} + \\text{FP}$.',
    ],
    example: {
      problem: 'Có đốm: TP=25, FN=4. Không đốm: FP=6, TN=35. Tính độ nhạy và độ chính xác dương.',
      steps: 'Độ nhạy $= 25/(25+4) = 25/29$. Precision $= 25/(25+6) = 25/31$. Đúng $= 25+35 = 60$.',
    },
    trap: 'Nhầm mẫu số giữa Độ nhạy (chia theo HÀNG dương thật) và Precision (chia theo CỘT máy báo dương) là lỗi mất điểm nhiều nhất!',
  },
  'kh04/2': {
    summary: 'Khi lấy mẫu ở các tầng có quy mô khác nhau, phải ước lượng số phần tử từng tầng trước rồi cộng lại (hoặc tính trung bình theo trọng số quy mô tầng).',
    formulas: [
      'Tầng $i$ có quy mô $N_i$, kiểm $n_i$, đạt $k_i$: ước lượng số đạt $= N_i \\cdot \\dfrac{k_i}{n_i}$.',
      'Tỉ lệ ước lượng toàn tổng thể: $\\hat{p} = \\dfrac{\\sum N_i \\cdot (k_i/n_i)}{\\sum N_i}$.',
    ],
    example: {
      problem: 'Vườn 1: $N=102$, kiểm $17$, đạt $2$. Vườn 2: $N=119$, kiểm $17$, đạt $10$. Ước lượng tổng số lá khuyết.',
      steps: 'Vườn 1: $102 \\cdot (2/17) = 12$. Vườn 2: $119 \\cdot (10/17) = 70$. Tổng: $12 + 70 = 82$ lá. Tỉ lệ $= 82/221$.',
    },
    trap: 'Chỉ được lấy trung bình cộng hai tỉ lệ mẫu khi hai tầng có **quy mô $N_i$ bằng nhau**, không phải khi số mẫu kiểm $n_i$ bằng nhau!',
  },
  'kh04/3': {
    summary: 'Hai mô hình toán học khác nhau (như đường thẳng $L$ và parabol $Q$) có thể đi qua cùng 2 điểm đầu nhưng tách xa nhau ở điểm lớn hơn. Chọn điểm thử mới sao cho độ chênh dự báo lớn nhất giúp phân biệt mô hình hiệu quả nhất.',
    formulas: [
      'Sai lệch tuyệt đối tại $x$: $e = |y_{\\text{đo}} - y_{\\text{dự báo}}|$.',
      'Độ chênh hai mô hình: $\\Delta(x) = |y_Q(x) - y_L(x)|$. Muốn chọn mức thử phân biệt tốt nhất, chọn $x$ làm $\\Delta(x)$ lớn nhất!',
    ],
    example: {
      problem: 'So sánh $L: y=5+4x$ và $Q: y=5+4x^2$. Đo tại $x=3$ được $y=18$. Nên ưu tiên mô hình nào ở $x=3$?',
      steps: '$L(3) = 17$ (sai lệch $1$). $Q(3) = 41$ (sai lệch $23$). Ưu tiên $L$ vì sai lệch nhỏ hơn nhiều.',
    },
    trap: 'Hai mô hình cùng khớp tại $x=0$ và $x=1$ hoàn toàn KHÔNG có nghĩa chúng trùng nhau ở mọi $x$!',
  },
};

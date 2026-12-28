// Giáo trình T04: Hình học phẳng, Không gian & Oxyz
import { forModule } from '../exams/dsl.js';

const r = String.raw;
const { mc, mu, nu, tf, dr } = forModule('t04');

export default {
  1: {
    theory: [
      ['Đồng dạng: cùng hình dáng, khác kích thước', r`Hai tam giác có hai góc bằng nhau từng đôi thì đồng dạng, các cạnh tương ứng cùng một tỉ số $k$. Khi đó chu vi cũng tỉ số $k$, còn **diện tích tỉ số** $k^2$.
Nguồn đồng dạng hay gặp nhất là đường thẳng song song với một cạnh: $DE \parallel BC$ thì $\triangle ADE \sim \triangle ABC$.`],
      ['Hình thang: kéo dài hai cạnh bên', r`Hình thang có hai đáy $a > b$: kéo dài hai cạnh bên cho gặp nhau, ta được hai tam giác đồng dạng tỉ số $\dfrac{b}{a}$. Mọi bài tỉ lệ trong hình thang đều quy về đó.
Hai đường chéo cắt nhau cũng tạo hai tam giác đồng dạng tỉ số $\dfrac{b}{a}$, diện tích tỉ số $\dfrac{b^2}{a^2}$; hai tam giác nằm hai bên thì có diện tích **bằng nhau**. Đường trung bình dài $\dfrac{a + b}{2}$, diện tích hình thang bằng đường trung bình nhân chiều cao.`],
      ['Phân giác chia cạnh đối theo tỉ số hai cạnh kề', r`Vì sao $\dfrac{BD}{DC} = \dfrac{AB}{AC}$? Tính diện tích hai tam giác $ABD$ và $ACD$ theo hai cách. Chung chiều cao từ $A$: tỉ số diện tích là $\dfrac{BD}{DC}$. $D$ cách đều $AB$ và $AC$: tỉ số diện tích là $\dfrac{AB}{AC}$. Hai cách tính cùng một thứ nên bằng nhau.
Mẹo so diện tích hai cách này dùng được cho rất nhiều bài.`],
      ['Hệ thức lượng trong tam giác', r`Định lý cosin: $a^2 = b^2 + c^2 - 2bc\cos A$. Dùng khi biết hai cạnh và góc xen giữa, hoặc biết ba cạnh.
Định lý sin: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C} = 2R$. Dùng khi biết một cạnh và hai góc.
Diện tích: $S = \dfrac{1}{2}ah_a = \dfrac{1}{2}bc\sin A = pr = \sqrt{p(p-a)(p-b)(p-c)}$ với $p$ là nửa chu vi, $r$ là bán kính đường tròn nội tiếp.`],
      ['Đường tròn', r`Bán kính vuông góc với tiếp tuyến tại tiếp điểm. Từ $P$ ngoài đường tròn: $PT^2 = PI^2 - R^2$ (Pythagore). Dây cung cách tâm $d$ dài $2\sqrt{R^2 - d^2}$.
Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung, nên góc nội tiếp chắn nửa đường tròn là góc vuông.
Quạt góc $\alpha^\circ$ chiếm $\dfrac{\alpha}{360}$ cả hình: diện tích $\dfrac{\alpha}{360}\pi R^2$, cung dài $\dfrac{\alpha}{360} \cdot 2\pi R$.`],
      ['Đường thẳng, đường tròn trong toạ độ phẳng', r`Đường thẳng $ax + by + c = 0$ có vectơ pháp tuyến $(a; b)$. Khoảng cách từ $M(x_0; y_0)$: $\dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.
Đường tròn tâm $(a; b)$ bán kính $R$: $(x - a)^2 + (y - b)^2 = R^2$. Đường thẳng tiếp xúc khi khoảng cách từ tâm bằng $R$.`],
    ],
    types: [
      ['Tính cạnh nhờ song song hoặc phân giác', 'Viết tỉ số theo đúng thứ tự đỉnh tương ứng.', r`Tam giác $ABC$ có $BC = 15$, $M$ trên $AB$ với $AM = \frac{2}{5}AB$. Kẻ $MN \parallel BC$ ($N \in AC$). Tính $MN$ và tỉ số diện tích $AMN$ với hình thang $MNCB$.`, [r`$\triangle AMN \sim \triangle ABC$ tỉ số $\frac{2}{5}$ nên $MN = \frac{2}{5} \cdot 15 = 6$.`, r`Diện tích $AMN$ bằng $\left(\frac{2}{5}\right)^2 = \frac{4}{25}$ diện tích $ABC$.`, r`Hình thang chiếm $\frac{21}{25}$. Tỉ số cần tìm $\frac{4}{21}$.`]],
      ['Tam giác biết ba cạnh', 'Cosin để tìm góc, Heron để tìm diện tích, rồi suy ra đường cao, bán kính.', r`Tam giác có ba cạnh $13, 14, 15$. Tính diện tích và chiều cao ứng với cạnh $14$.`, [r`$p = 21$, $S = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$.`, r`Chiều cao: $h = \dfrac{2S}{14} = 12$.`]],
      ['Tiếp tuyến trong toạ độ', 'Khoảng cách từ tâm đến đường thẳng bằng bán kính.', r`Tìm $m > 0$ để đường thẳng $3x + 4y + m = 0$ tiếp xúc với đường tròn $(x - 1)^2 + (y + 2)^2 = 9$.`, [r`Tâm $(1; -2)$, $R = 3$.`, r`$\dfrac{|3 - 8 + m|}{5} = 3 \Leftrightarrow |m - 5| = 15$.`, r`$m = 20$ hoặc $m = -10$. Lấy $m = 20$.`]],
    ],
    ex: [
      nu(1, r`Tam giác $ABC$ có $AB = 6$, $AC = 9$, phân giác $AD$ với $BD = 4$. Tính $DC$.`, 6, '6', r`$\dfrac{BD}{DC} = \dfrac{6}{9} = \dfrac{2}{3} \Rightarrow DC = 6$.`),
      nu(1, r`Tam giác có hai cạnh $5$ và $8$, góc xen giữa $60^\circ$. Cạnh còn lại dài bao nhiêu?`, 7, '7', r`$a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 49$.`),
      nu(1, r`Đường tròn bán kính $13$ có một dây cung cách tâm $5$. Dây dài bao nhiêu?`, 24, '24', r`$2\sqrt{169 - 25} = 2 \cdot 12 = 24$.`, { trap: r`$12$ mới là nửa dây.` }),
      nu(2, r`Một cây cao $x$ mét có bóng dài $12\text{ m}$. Cùng lúc, một cọc cao $1{,}5\text{ m}$ có bóng dài $2\text{ m}$. Tính $x$.`, 9, '9', r`Hai tam giác vuông đồng dạng: $\dfrac{x}{12} = \dfrac{1{,}5}{2} \Rightarrow x = 9$.`),
      nu(2, r`Tam giác có ba cạnh $5, 12, 13$. Bán kính đường tròn nội tiếp bằng bao nhiêu?`, 2, '2', r`Tam giác vuông vì $25 + 144 = 169$. $S = 30$, $p = 15$, $r = \dfrac{S}{p} = 2$.`),
      nu(2, r`Trong mặt phẳng $Oxy$, khoảng cách từ $A(3; 4)$ đến đường thẳng $5x - 12y + 7 = 0$ bằng bao nhiêu?`, 2, '2', r`$\dfrac{|15 - 48 + 7|}{13} = \dfrac{26}{13} = 2$.`),
      nu(3, r`Tam giác $ABC$ có diện tích $60$. $M$ là trung điểm $BC$, $N$ trên $AC$ với $AN = 2NC$. $AM$ cắt $BN$ tại $I$. Diện tích tam giác $ABI$ bằng bao nhiêu?`, 24, '24', r`$S_{ABM} = 30$. Cần tỉ số $\dfrac{AI}{AM}$.
Kẻ $MK \parallel BN$ với $K$ trên $NC$. $M$ là trung điểm $BC$ nên $K$ là trung điểm $NC$, $NK = \frac{1}{2}NC$. Mà $AN = 2NC = 4NK$.
$IN \parallel MK$ nên $\dfrac{AI}{AM} = \dfrac{AN}{AK} = \dfrac{4}{5}$. $S_{ABI} = \frac{4}{5} \cdot 30 = 24$.`, { hint: r`Kẻ thêm qua $M$ đường song song với $BN$.` }),
      mc(3, r`Ba đường tròn bán kính $2$ đôi một tiếp xúc ngoài nhau. Diện tích phần nằm giữa ba đường tròn bằng`, [r`$4\sqrt{3} - 2\pi$`, r`$4\sqrt{3} - \pi$`, r`$\sqrt{3} - \dfrac{\pi}{2}$`, r`$8\sqrt{3} - 2\pi$`], 0, r`Ba tâm tạo tam giác đều cạnh $4$, diện tích $\dfrac{16\sqrt{3}}{4} = 4\sqrt{3}$. Bỏ ba hình quạt $60^\circ$ bán kính $2$, ghép lại thành nửa hình tròn: $\dfrac{1}{2}\pi \cdot 4 = 2\pi$. Còn $4\sqrt{3} - 2\pi$.`, { hint: r`Nối ba tâm.` }),
    ],
  },
  2: {
    theory: [
      ['Hai công thức gốc', r`Lăng trụ: $V = S_{\text{đáy}} \cdot h$. Chóp: $V = \dfrac{1}{3}S_{\text{đáy}} \cdot h$. Con số $\dfrac{1}{3}$ đến từ việc một lăng trụ tam giác cắt được thành ba khối chóp có thể tích bằng nhau.
$h$ là khoảng cách **vuông góc** từ đỉnh đến mặt đáy, không phải độ dài cạnh bên (trừ khi cạnh bên vuông góc với đáy).`],
      ['Xác định chân đường cao', r`- Cạnh bên vuông góc với đáy: chân là đầu cạnh đó.
- Mặt bên vuông góc với đáy: đường cao nằm trong mặt bên ấy, kẻ vuông góc với giao tuyến.
- Hai mặt bên cùng vuông góc với đáy: đường cao là giao tuyến của hai mặt đó.
- Chóp đều, hoặc các cạnh bên bằng nhau: chân là tâm đường tròn ngoại tiếp đáy.`],
      ['Tỉ số thể tích khi các cạnh cùng xuất phát từ S', r`$M, N, P$ lần lượt trên $SA, SB, SC$ thì
$$\frac{V_{S.MNP}}{V_{S.ABC}} = \frac{SM}{SA} \cdot \frac{SN}{SB} \cdot \frac{SP}{SC}.$$
Công thức chỉ dùng cho chóp **tam giác**. Chóp tứ giác phải cắt thành hai chóp tam giác.`],
      ['Khối đồng dạng và chóp cụt', r`Cắt chóp bằng mặt phẳng song song với đáy, cách đỉnh $k$ lần chiều cao: phần chứa đỉnh có thể tích $k^3V$. Phần còn lại là chóp cụt: $(1 - k^3)V$. Hoặc dùng trực tiếp $V = \dfrac{h}{3}\left(S_1 + S_2 + \sqrt{S_1S_2}\right)$ với hai đáy $S_1, S_2$.`],
      ['Diện tích xung quanh và toàn phần', r`Trải các mặt ra mặt phẳng rồi cộng. Lăng trụ đứng có diện tích xung quanh $S_{xq}$ bằng chu vi đáy nhân chiều cao. $S_{tp} = S_{xq} + 2S_{\text{đáy}}$. Hình hộp chữ nhật cạnh $a, b, c$ có đường chéo $\sqrt{a^2 + b^2 + c^2}$.`],
    ],
    types: [
      ['Thể tích chóp đều', 'Từ cạnh bên hoặc góc, dựng tam giác vuông chứa chiều cao.', r`Chóp tứ giác đều có cạnh đáy $6$, cạnh bên tạo với đáy góc $45^\circ$. Tính thể tích.`, [r`Tâm đáy $O$, $OA = \dfrac{6\sqrt{2}}{2} = 3\sqrt{2}$.`, r`Góc $\widehat{SAO} = 45^\circ$ nên $SO = OA = 3\sqrt{2}$.`, r`$V = \dfrac{1}{3} \cdot 36 \cdot 3\sqrt{2} = 36\sqrt{2}$.`]],
      ['Mặt bên vuông góc với đáy', 'Đường cao của tam giác mặt bên chính là đường cao của chóp.', r`$S.ABC$ có $ABC$ vuông cân tại $B$, $AB = 4$. Tam giác $SAB$ đều và nằm trong mặt phẳng vuông góc với đáy. Tính thể tích.`, [r`Gọi $H$ là trung điểm $AB$ thì $SH \perp AB$, suy ra $SH \perp (ABC)$. $SH = \dfrac{4\sqrt{3}}{2} = 2\sqrt{3}$.`, r`$S_{ABC} = \dfrac{1}{2} \cdot 4 \cdot 4 = 8$.`, r`$V = \dfrac{1}{3} \cdot 8 \cdot 2\sqrt{3} = \dfrac{16\sqrt{3}}{3}$.`]],
      ['Tỉ số thể tích chóp tứ giác', 'Chia đáy bằng đường chéo rồi áp dụng công thức cho từng chóp tam giác.', r`Chóp $S.ABCD$ đáy là hình bình hành, thể tích $V$. $M, N$ là trung điểm $SC, SD$. Tính thể tích $S.ABMN$.`, [r`$V_{S.ABC} = V_{S.ACD} = \dfrac{V}{2}$.`, r`$V_{S.ABM} = \dfrac{SM}{SC} \cdot \dfrac{V}{2} = \dfrac{V}{4}$. $V_{S.AMN} = \dfrac{1}{2} \cdot \dfrac{1}{2} \cdot \dfrac{V}{2} = \dfrac{V}{8}$.`, r`Tổng $\dfrac{3V}{8}$.`]],
    ],
    ex: [
      nu(1, r`Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông $6$ và $8$, chiều cao $10$. Tính diện tích toàn phần.`, 288, '288', r`Cạnh huyền $10$. $S_{xq} = (6 + 8 + 10) \cdot 10 = 240$. Hai đáy $2 \cdot 24 = 48$. Tổng $288$.`),
      nu(1, r`Chóp $S.ABC$ có $SA$ vuông góc với đáy, $SA = 6$, đáy là tam giác vuông tại $B$ với $AB = 5$, $BC = 4$. Tính thể tích.`, 20, '20', r`$\dfrac{1}{3} \cdot 10 \cdot 6 = 20$.`),
      nu(1, r`Hình hộp chữ nhật có ba kích thước $2, 3, 6$. Đường chéo dài bao nhiêu?`, 7, '7', r`$\sqrt{4 + 9 + 36} = 7$.`),
      nu(2, r`Chóp tứ giác đều có cạnh đáy $8$ và cạnh bên $9$. Tính thể tích. (Nhập phân số.)`, 448 / 3, '448/3', r`$OA = 4\sqrt{2}$, $SO = \sqrt{81 - 32} = 7$. $V = \dfrac{1}{3} \cdot 64 \cdot 7 = \dfrac{448}{3}$.`),
      nu(2, r`Chóp $S.ABC$ có thể tích $72$. $M, N$ lần lượt trên $SB, SC$ với $SM = \frac{1}{3}SB$, $SN = \frac{3}{4}SC$. Tính thể tích khối $A.BCNM$.`, 54, '54', r`$V_{S.AMN} = \frac{1}{3} \cdot \frac{3}{4} \cdot 72 = 18$. Phần còn lại $72 - 18 = 54$.`, { trap: r`Trả lời $18$ là phần chứa $S$.` }),
      nu(2, r`Một xô hình chóp cụt đều có hai đáy là hình vuông cạnh $2\text{ dm}$ và $4\text{ dm}$, cao $3\text{ dm}$. Xô chứa được bao nhiêu lít nước?`, 28, '28', r`$V = \dfrac{3}{3}(4 + 16 + \sqrt{4 \cdot 16}) = 4 + 16 + 8 = 28\text{ dm}^3 = 28$ lít.`),
      nu(3, r`Chóp $S.ABCD$ có đáy là hình bình hành, thể tích $48$. $M$ là trung điểm $SC$. Mặt phẳng qua $AM$ song song với $BD$ cắt $SB, SD$ tại $E, F$. Tính thể tích $S.AEMF$.`, 16, '16', r`Gọi $O$ là tâm đáy, $I = AM \cap SO$. $AM$ và $SO$ là hai trung tuyến của tam giác $SAC$ nên $I$ là trọng tâm, $SI = \frac{2}{3}SO$.
$EF$ qua $I$ và song song $BD$ nên $\frac{SE}{SB} = \frac{SF}{SD} = \frac{2}{3}$.
$V_{S.AEM} = \frac{2}{3} \cdot \frac{1}{2} \cdot 24 = 8$, tương tự $V_{S.AFM} = 8$. Tổng $16$.`, { hint: r`$I$ là giao của hai trung tuyến trong tam giác $SAC$.` }),
      nu(3, r`Đổ nước vào một phễu hình nón úp ngược (đỉnh ở dưới), mực nước cao bằng nửa chiều cao phễu. Bịt miệng rồi lật ngược phễu lại. Phần không có nước bây giờ cao bằng $k$ lần chiều cao phễu. Tính $k^3$. (Nhập phân số.)`, 7 / 8, '7/8', r`Ban đầu nước chiếm $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ thể tích, phần trống $\frac{7}{8}$.
Lật lại, đỉnh ở trên, phần trống là khối nón nhỏ đồng dạng tỉ số $k$: $k^3 = \frac{7}{8}$.`, { hint: r`Sau khi lật, phần trống có hình gì?` }),
    ],
  },
  3: {
    theory: [
      ['Góc giữa đường thẳng và mặt phẳng', r`Tìm hình chiếu của đường lên mặt rồi lấy góc giữa đường và hình chiếu. Với $SC$ và đáy khi $SH \perp$ đáy: hình chiếu của $S$ là $H$, $C$ nằm sẵn trong đáy nên góc là $\widehat{SCH}$.`],
      ['Góc giữa hai mặt phẳng', r`Tìm giao tuyến $d$. Từ chân đường cao $H$ kẻ $HK \perp d$. Khi đó $SK \perp d$ và góc giữa hai mặt là $\widehat{SKH}$.
Sai lầm hay gặp là nối $H$ với một đỉnh nằm trên giao tuyến thay vì với chân đường vuông góc.`],
      ['Khoảng cách từ một điểm đến mặt phẳng', r`Bài gốc: từ chân đường cao $A$ đến $(SBC)$. Kẻ $AK \perp BC$, rồi $AH \perp SK$, $AH$ là khoảng cách, với $\dfrac{1}{AH^2} = \dfrac{1}{SA^2} + \dfrac{1}{AK^2}$.
Với điểm khác, **dời** về chân đường cao: nếu đường nối hai điểm song song với mặt phẳng thì khoảng cách bằng nhau; nếu cắt tại $I$ thì tỉ số khoảng cách bằng tỉ số khoảng cách tới $I$.
Cách dự phòng: $d = \dfrac{3V}{S}$.`],
      ['Khoảng cách giữa hai đường chéo nhau', r`Dựng mặt phẳng chứa đường này và song song với đường kia, rồi tính khoảng cách từ đường kia đến mặt đó. Nếu hai đường vuông góc, tìm mặt phẳng chứa một đường và vuông góc với đường còn lại sẽ nhanh hơn.`],
      ['Trụ, nón, cầu', r`Trụ: $V = \pi R^2h$, $S_{xq} = 2\pi Rh$. Nón: $V = \dfrac{1}{3}\pi R^2h$, $S_{xq} = \pi Rl$, $l^2 = R^2 + h^2$. Cầu: $V = \dfrac{4}{3}\pi R^3$, $S = 4\pi R^2$.
Mặt cầu ngoại tiếp chóp có $SA \perp$ đáy: $R^2 = R_{\text{đáy}}^2 + \left(\dfrac{SA}{2}\right)^2$. Tâm nằm trên trục của đường tròn đáy, ở độ cao $\dfrac{SA}{2}$.`],
    ],
    types: [
      ['Khoảng cách, có dời điểm', 'Tính từ chân đường cao, rồi nhân tỉ số.', r`Chóp $S.ABCD$ đáy là hình vuông cạnh $4$, $SA \perp$ đáy, $SA = 3$. Tính khoảng cách từ trung điểm $M$ của $AB$ đến $(SBC)$.`, [r`$BC \perp (SAB)$ nên kẻ $AH \perp SB$ thì $AH \perp (SBC)$. $AH = \dfrac{3 \cdot 4}{5} = 2{,}4$.`, r`$AB$ cắt $(SBC)$ tại $B$, $MB = \dfrac{1}{2}AB$.`, r`$d(M, (SBC)) = \dfrac{2{,}4}{2} = 1{,}2$.`]],
      ['Góc giữa hai mặt phẳng', 'Kẻ từ chân đường cao vuông góc với giao tuyến.', r`Chóp $S.ABC$ có $SA \perp$ đáy, tam giác $ABC$ đều cạnh $2$, $SA = 3$. Tính góc giữa $(SBC)$ và đáy.`, [r`Giao tuyến $BC$. Gọi $K$ là trung điểm $BC$, $AK \perp BC$, $AK = \sqrt{3}$.`, r`Góc cần tìm là $\widehat{SKA}$, $\tan = \dfrac{3}{\sqrt{3}} = \sqrt{3}$.`, r`Góc bằng $60^\circ$.`]],
      ['Mặt cầu ngoại tiếp', 'Nếu nhiều điểm cùng nhìn một đoạn dưới góc vuông thì đoạn đó là đường kính.', r`Chóp $S.ABC$ có $SA \perp$ đáy, $ABC$ vuông tại $B$, $SA = 6$, $AC = 8$. Tính bán kính mặt cầu ngoại tiếp.`, [r`$\widehat{SAC} = 90^\circ$. $BC \perp (SAB)$ nên $\widehat{SBC} = 90^\circ$.`, r`$A$ và $B$ cùng nhìn $SC$ dưới góc vuông nên $SC$ là đường kính.`, r`$SC = \sqrt{36 + 64} = 10$, $R = 5$.`]],
    ],
    ex: [
      nu(1, r`Hình trụ có bán kính đáy $5$, chiều cao $7$. Diện tích xung quanh bằng bao nhiêu lần $\pi$?`, 70, '70', r`$2 \cdot 5 \cdot 7 = 70$.`),
      nu(1, r`Hình nón có chiều cao $8$, bán kính đáy $6$. Diện tích xung quanh bằng bao nhiêu lần $\pi$?`, 60, '60', r`$l = \sqrt{64 + 36} = 10$. $S_{xq} = \pi \cdot 6 \cdot 10 = 60\pi$.`, { trap: r`Dùng chiều cao thay cho đường sinh sẽ ra $48$.` }),
      mc(1, r`Chóp $S.ABCD$ đáy là hình vuông cạnh $a$, $SA \perp$ đáy, $SA = a\sqrt{2}$. Góc giữa $SC$ và đáy bằng`, [r`$30^\circ$`, r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`], 1, r`Góc $\widehat{SCA}$, $AC = a\sqrt{2} = SA$ nên góc $45^\circ$.`),
      nu(2, r`Chóp $S.ABC$ có $SA \perp$ đáy, $SA = 12$, tam giác $ABC$ vuông tại $B$, $AB = 5$. Khoảng cách từ $A$ đến $(SBC)$ bằng bao nhiêu? (Nhập phân số.)`, 60 / 13, '60/13', r`$BC \perp (SAB)$ nên khoảng cách là đường cao từ $A$ của tam giác vuông $SAB$: $\dfrac{12 \cdot 5}{13} = \dfrac{60}{13}$.`),
      nu(2, r`Một hình lập phương nội tiếp mặt cầu bán kính $3$. Tính thể tích hình lập phương chia cho $\sqrt{3}$.`, 24, '24', r`Đường chéo hình lập phương là đường kính: $a\sqrt{3} = 6 \Rightarrow a = 2\sqrt{3}$. $V = a^3 = 24\sqrt{3}$.`),
      nu(2, r`Thả một viên bi sắt bán kính $3\text{ cm}$ vào cốc hình trụ bán kính đáy $6\text{ cm}$ đang có nước, bi chìm hoàn toàn. Mực nước dâng thêm bao nhiêu xentimét?`, 1, '1', r`Thể tích bi $\dfrac{4}{3}\pi \cdot 27 = 36\pi$. Nước dâng $h$: $36\pi h = 36\pi \Rightarrow h = 1$.`),
      nu(3, r`Chóp $S.ABCD$ đáy là hình vuông cạnh $6$, $SA \perp$ đáy, $SA = 8$. Khoảng cách giữa hai đường thẳng $AB$ và $SC$ bằng bao nhiêu? (Số thập phân.)`, 4.8, '4,8', r`$AB \parallel CD$ nên $AB \parallel (SCD)$. Khoảng cách bằng $d(A, (SCD))$.
$CD \perp (SAD)$, kẻ $AH \perp SD$: $AH = \dfrac{8 \cdot 6}{10} = 4{,}8$.`, { hint: r`Mặt phẳng nào chứa $SC$ và song song với $AB$?` }),
      nu(3, r`Chóp $S.ABC$ có $SA \perp$ đáy, $SA = 4$, tam giác $ABC$ đều cạnh $2\sqrt{3}$. Bình phương bán kính mặt cầu ngoại tiếp bằng bao nhiêu?`, 8, '8', r`Bán kính đường tròn ngoại tiếp đáy: $\dfrac{2\sqrt{3}}{\sqrt{3}} = 2$. $R^2 = 2^2 + \left(\dfrac{4}{2}\right)^2 = 8$.`, { hint: r`$R^2 = R_{\text{đáy}}^2 + \left(\frac{SA}{2}\right)^2$.` }),
    ],
  },
  4: {
    theory: [
      ['Vectơ trong không gian', r`$\overrightarrow{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$. Độ dài là căn của tổng bình phương. Tích vô hướng $\vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2 + a_3b_3 = |\vec{a}||\vec{b}|\cos\varphi$, bằng $0$ khi vuông góc.`],
      ['Tích có hướng', r`$[\vec{a}, \vec{b}] = (a_2b_3 - a_3b_2;\ a_3b_1 - a_1b_3;\ a_1b_2 - a_2b_1)$ vuông góc với **cả hai** vectơ. Độ dài của nó là diện tích hình bình hành dựng trên hai vectơ, nên diện tích tam giác $ABC$ là $\dfrac{1}{2}|[\overrightarrow{AB}, \overrightarrow{AC}]|$.
Tự kiểm tra: nhân vô hướng kết quả với $\vec{a}$ và $\vec{b}$, cả hai phải bằng $0$.`],
      ['Mặt phẳng cần một điểm và một pháp tuyến', r`$A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$. Tìm pháp tuyến ở đâu?
- Qua ba điểm: $[\overrightarrow{AB}, \overrightarrow{AC}]$.
- Song song với mặt khác: lấy luôn pháp tuyến của mặt đó.
- Vuông góc với một đường: lấy chỉ phương của đường đó.
- Vuông góc với hai mặt: tích có hướng của hai pháp tuyến.
- Mặt chắn ba trục tại $a, b, c$: $\dfrac{x}{a} + \dfrac{y}{b} + \dfrac{z}{c} = 1$.`],
      ['Đường thẳng cần một điểm và một chỉ phương', r`Tham số: $x = x_0 + at,\ y = y_0 + bt,\ z = z_0 + ct$. Dạng tham số rất tiện khi tìm giao điểm: thay vào phương trình mặt phẳng, giải ra $t$.
Xét đường và mặt: $\vec{u} \cdot \vec{n} \ne 0$ thì cắt; bằng $0$ thì song song hoặc nằm trong, thử một điểm để biết.`],
      ['Hình chiếu và đối xứng', r`Hình chiếu của $M$ lên mặt $(P)$: viết đường qua $M$ nhận pháp tuyến của $(P)$ làm chỉ phương, rồi tìm giao điểm $H$. Điểm đối xứng $M'$ có $H$ là trung điểm $MM'$.
Hình chiếu lên đường $d$: lấy điểm $H$ trên $d$ theo tham số $t$, cho $\overrightarrow{MH} \cdot \vec{u} = 0$.`],
      ['Mặt cầu', r`$x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ có tâm $(a; b; c)$, $R^2 = a^2 + b^2 + c^2 - d$ (cần dương). Mặt phẳng cách tâm $h$: $h < R$ thì cắt theo đường tròn bán kính $\sqrt{R^2 - h^2}$, $h = R$ thì tiếp xúc.`],
    ],
    types: [
      ['Mặt phẳng qua ba điểm', 'Hai vectơ, một tích có hướng, một điểm.', r`Viết phương trình mặt phẳng qua $A(1; 0; 2)$, $B(2; 1; 1)$, $C(0; 2; 1)$.`, [r`$\overrightarrow{AB} = (1; 1; -1)$, $\overrightarrow{AC} = (-1; 2; -1)$.`, r`$[\overrightarrow{AB}, \overrightarrow{AC}] = (1 \cdot (-1) - (-1) \cdot 2;\ (-1)(-1) - 1 \cdot (-1);\ 1 \cdot 2 - 1 \cdot (-1)) = (1; 2; 3)$.`, r`$(x - 1) + 2y + 3(z - 2) = 0 \Leftrightarrow x + 2y + 3z - 7 = 0$. Thử $B$: $2 + 2 + 3 - 7 = 0$.`]],
      ['Hình chiếu của điểm lên mặt phẳng', 'Đường vuông góc rồi giao điểm.', r`Tìm điểm đối xứng của $M(3; 1; 4)$ qua $(P): x + 2y - 2z - 6 = 0$.`, [r`Đường qua $M$ vuông góc $(P)$: $(3 + t; 1 + 2t; 4 - 2t)$.`, r`Thay vào $(P)$: $3 + t + 2 + 4t - 8 + 4t - 6 = 0 \Rightarrow 9t = 9 \Rightarrow t = 1$. $H(4; 3; 2)$.`, r`$M' = 2H - M = (5; 5; 0)$.`]],
      ['Mặt cầu và mặt phẳng', 'So khoảng cách từ tâm với bán kính.', r`Mặt cầu tâm $I(1; 2; 3)$ cắt $(P): 2x - y + 2z + 3 = 0$ theo đường tròn bán kính $4$. Tính bán kính mặt cầu.`, [r`$d(I, (P)) = \dfrac{|2 - 2 + 6 + 3|}{3} = 3$.`, r`$R = \sqrt{3^2 + 4^2} = 5$.`]],
    ],
    ex: [
      nu(1, r`Cho $\vec{a} = (1; 2; -2)$, $\vec{b} = (3; 0; 4)$. Tính $\vec{a} \cdot \vec{b}$.`, -5, '-5', r`$3 + 0 - 8 = -5$.`),
      nu(1, r`Cho $A(1; 2; 3)$, $B(3; 5; 9)$. Độ dài $AB$ bằng bao nhiêu?`, 7, '7', r`$\overrightarrow{AB} = (2; 3; 6)$, độ dài $\sqrt{4 + 9 + 36} = 7$.`),
      mc(1, r`Mặt phẳng nào vuông góc với đường thẳng $\dfrac{x - 1}{2} = \dfrac{y}{-1} = \dfrac{z + 3}{4}$?`, [r`$2x - y + 4z + 1 = 0$`, r`$x - 3z + 2 = 0$`, r`$2x + y + 4z = 0$`, r`$x + 2y = 0$`], 0, r`Mặt vuông góc với đường khi pháp tuyến cùng phương với chỉ phương $(2; -1; 4)$.`, { trap: r`$x + 2y = 0$ có pháp tuyến $(1; 2; 0)$, tích với $(2; -1; 4)$ bằng $0$: mặt đó **song song** với đường thẳng.` }),
      nu(2, r`Tam giác $ABC$ có $A(1; 0; 0)$, $B(0; 2; 0)$, $C(0; 0; 2)$. Bình phương diện tích tam giác bằng bao nhiêu?`, 6, '6', r`$\overrightarrow{AB} = (-1; 2; 0)$, $\overrightarrow{AC} = (-1; 0; 2)$. Tích có hướng $(4; 2; 2)$, độ dài $\sqrt{24}$. $S = \frac{\sqrt{24}}{2}$, $S^2 = 6$.`),
      nu(2, r`Đường thẳng $x = 1 + t,\ y = 2 - t,\ z = 3t$ cắt mặt phẳng $2x + y + z - 12 = 0$ tại điểm có cao độ $z$ bằng bao nhiêu?`, 6, '6', r`$2(1 + t) + (2 - t) + 3t - 12 = 0 \Leftrightarrow 4t = 8 \Leftrightarrow t = 2$. $z = 6$.`),
      nu(2, r`Hình chiếu của $M(2; 3; 1)$ lên đường thẳng $x = 1 + 2t,\ y = -1 + t,\ z = 2t$ ứng với $t$ bằng bao nhiêu? (Nhập phân số.)`, 8 / 9, '8/9', r`$\overrightarrow{MH} = (2t - 1; t - 4; 2t - 1)$. Nhân với $\vec{u} = (2; 1; 2)$: $4t - 2 + t - 4 + 4t - 2 = 9t - 8 = 0 \Rightarrow t = \dfrac{8}{9}$.`),
      nu(3, r`Mặt phẳng $(P)$ đi qua $M(1; 2; 4)$ và cắt ba tia $Ox, Oy, Oz$ tại $A, B, C$. Thể tích nhỏ nhất của tứ diện $OABC$ bằng bao nhiêu?`, 36, '36', r`$\dfrac{1}{a} + \dfrac{2}{b} + \dfrac{4}{c} = 1$, $V = \dfrac{abc}{6}$. Theo Cô-si: $1 \ge 3\sqrt[3]{\dfrac{8}{abc}} \Rightarrow abc \ge 216$. $V \ge 36$, đạt khi $a = 3, b = 6, c = 12$.`, { hint: r`Dùng phương trình mặt chắn và bất đẳng thức Cô-si cho ba số.` }),
      nu(3, r`Cho $A(2; 0; 1)$, $B(0; 4; 3)$ và mặt phẳng $(Oxy)$. Điểm $M$ trên $(Oxy)$ sao cho $MA^2 + MB^2$ nhỏ nhất. Giá trị nhỏ nhất đó bằng bao nhiêu?`, 20, '20', r`Gọi $I(1; 2; 2)$ là trung điểm $AB$. $MA^2 + MB^2 = 2MI^2 + \dfrac{AB^2}{2}$.
$AB^2 = 4 + 16 + 4 = 24$. $MI$ nhỏ nhất bằng khoảng cách từ $I$ đến $(Oxy)$, là $2$.
Kết quả $2 \cdot 4 + 12 = 20$.`, { hint: r`Dùng công thức trung tuyến với trung điểm $I$ của $AB$.` }),
    ],
  },
};

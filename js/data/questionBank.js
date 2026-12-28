// FILE ĐƯỢC SINH & KIỂM CHỨNG TỰ ĐỘNG BỞI scripts/generate_and_validate_tsa.py (Python + SymPy)
// 3 đề thi thật TSA (300 câu: 40 Toán + 20 Đọc hiểu + 40 Khoa học / đề) + 36 câu luyện chuyên sâu.
// KHÔNG sửa tay đáp án — hãy sửa trong script rồi chạy `npm run generate` và `npm run validate`.

export const PASSAGES = {
  "T1-P1": {
    "id": "T1-P1",
    "title": "Bản in dưới ánh đèn",
    "paragraphs": [
      "[1] Trong buổi dựng phòng tranh, Mai đặt hai bản in cùng khuôn cạnh nhau. Bản dưới đèn vàng trông sẫm hơn. Bản kê sát cửa lại hiện rõ từng vệt thớ giấy. Một khách sớm kết luận rằng nghệ nhân đã thay mực giữa hai lần in.",
      "[2] Mai nhấc cả hai bản đến cùng một bàn, giữ nguyên khoảng cách tới đèn. Chênh lệch sắc độ dịu đi nhưng đường gấp ở góc vẫn còn. Cô gọi thao tác ấy là đổi chỗ đối chứng. Nó giúp tách điều mắt thấy do ánh sáng phòng khỏi dấu vết gắn liền với tờ giấy.",
      "[3] Người thiết kế muốn thay cả hai bằng ảnh số cùng độ sáng. Với ông, so sắc độ cần có mặt bằng chung. Mai đồng ý dùng ảnh cho việc ấy, nhưng khi nghiêng tờ giấy, phần xơ nổi hắt sáng khác hẳn phần phẳng. Một góc chụp chính diện đã bỏ qua chuyển động của người xem.",
      "[4] Sau cùng, khách được xem ảnh cạnh bản thật và thử đổi góc đứng. Trên nhãn, Mai để câu hỏi về mực ở dạng giả thuyết. Muốn xác nhận, cô cần thêm ghi chép của người pha màu."
    ]
  },
  "T1-P2": {
    "id": "T1-P2",
    "title": "Đường đồng mức biết nói gì",
    "paragraphs": [
      "[1] Trên bản đồ địa hình, một nét khép kín nối các điểm có cùng độ cao. Người đọc mới hay tưởng đó là con đường có thật. Thực ra, có thể chẳng có lối mòn nào dưới nét mực.",
      "[2] Hai đường liền kề chênh nhau cùng một khoảng cao. Ở nơi chúng sít lại, người đi theo hướng cắt vuông góc phải đổi độ cao ấy trong quãng ngang ngắn. Dấu hiệu này nói về độ dốc.",
      "[3] Tuy vậy, khách bộ hành còn gặp đá trơn và bụi rậm. Đoạn thoải trên giấy đôi khi đi lâu hơn dốc trống. Bản đồ đã tinh giản mặt đất để giữ một quan hệ rõ, nên thời gian đi còn cần thông tin bề mặt.",
      "[4] Người dẫn đường khoanh hai tuyến rồi ghi riêng phần suy từ nét vẽ và phần cần hỏi người vừa đi qua. Cách ghi giúp biết lỗi dự đoán có thể nằm ở lớp thông tin nào."
    ]
  },
  "T2-P1": {
    "id": "T2-P1",
    "title": "Những phút vắng trên bản đồ xe",
    "paragraphs": [
      "[1] Ứng dụng xe buýt báo tuyến số 8 chỉ mất hai mươi phút qua cầu. Chiều mưa thứ Sáu, An ngồi trên xe suốt bốn mươi phút. Cậu cho rằng ứng dụng đã tính sai khoảng cách địa lý.",
      "[2] Khi mở phần ghi chú, An thấy thời gian ước lượng được lấy từ mức trung bình của khung giờ thông thoáng. Quãng đường trên bản đồ vẫn chính xác, chỉ có vận tốc thực tế sụt mạnh khi mưa lớn.",
      "[3] Nhà vận hành muốn thêm biểu đồ lịch sử theo từng khung giờ mưa. Tuy nhiên, nếu một tai nạn bất ngờ chắn làn, số liệu trung bình các tuần trước vẫn không đoán trước được sự cố đơn lẻ.",
      "[4] An đề nghị ứng dụng hiển thị kèm dải dao động thay vì một con số duy nhất. Chỉ khi đối chiếu dữ liệu lưu lượng tức thời với lịch sử mới đánh giá đúng nguyên nhân chậm chuyến."
    ]
  },
  "T2-P2": {
    "id": "T2-P2",
    "title": "Gạch cũ trong ngôi nhà mới",
    "paragraphs": [
      "[1] Khi tu sửa một ngôi nhà cổ, người thợ nhặt được viên gạch khắc niên hiệu năm 1890. Một vị khách vội ghi vào sổ tay rằng ngôi nhà chắc chắn được dựng ngay trong năm ấy.",
      "[2] Kiến trúc sư giải thích rằng gạch tốt thường được tháo dỡ và tái sử dụng qua nhiều đời. Niên hiệu giúp định một mốc cho vật liệu, còn việc xây tường hiện tại là sự kiện khác.",
      "[3] Ở kho lưu trữ, người ta tìm thêm sổ mua gỗ đề năm 1920 cùng một tấm ảnh mờ. Tuy nhiên, không có ký hiệu trùng khớp chứng minh số gỗ ấy đúng là phần cột đang thấy trong ảnh.",
      "[4] Nhóm bảo tồn thống nhất ghi riêng mốc sản xuất gạch và giai đoạn dựng hoặc sửa nhà. Chỉ khi phân tích kỹ thuật nối mộng và đối chiếu hồ sơ đầy đủ mới chốt được niên đại công trình."
    ]
  },
  "T3-P1": {
    "id": "T3-P1",
    "title": "Mẻ gốm bên cửa lò",
    "paragraphs": [
      "[1] Trong một xưởng thủ công, các bát đặt sát cửa lò thường nứt men nhiều hơn hàng đặt giữa. Thợ phụ nghi rằng đất sét ở lô thứ hai pha quá loãng nên dễ vỡ.",
      "[2] Bà chủ lò đổi vị trí thử: đặt cùng một lô đất ở cả cửa lò lẫn giữa lò trong cùng mẻ nung. Tỉ lệ nứt vẫn dồn về phía cửa lò. Phép thử này loại bỏ nghi ngờ ban đầu về riêng lô đất.",
      "[3] Tuy vậy, camera nhiệt chỉ ghi nhiệt độ trần lò mà bỏ qua luồng gió lạnh lùa qua khe cửa khi tắt lửa. Chính độ giảm nhiệt đột ngột mới là yếu tố chưa hiện lên trên bảng số liệu.",
      "[4] Muốn kết luận chắc chắn về nguyên nhân nứt men, xưởng cần đặt thêm đầu dò ngay tại khe cửa để theo dõi tốc độ hạ nhiệt theo từng phút."
    ]
  },
  "T3-P2": {
    "id": "T3-P2",
    "title": "Một điểm ảnh trên ruộng",
    "paragraphs": [
      "[1] Ảnh vệ tinh tô màu xanh đậm cho cả một thửa ruộng lớn. Nhìn từ màn hình, nhiều người nghĩ toàn bộ diện tích đều phát triển đồng đều và xanh tốt như nhau.",
      "[2] Thực chất, mỗi điểm ảnh gộp ánh sáng phản xạ của cả một ô đất rộng hàng chục mét vuông. Nếu một góc bị úng nước còn phần giữa tốt tươi, màu trung bình vẫn có thể trông khá xanh.",
      "[3] Ngoài ra, lớp mây mỏng hoặc sương sáng làm sắc độ thay đổi giữa hai ngày chụp. Người phân tích thiếu kinh nghiệm dễ nhầm biến động ánh sáng thành biến động sức khỏe cây trồng.",
      "[4] Do đó, trạm khuyến nông kết hợp ảnh vệ tinh để khoanh vùng nghi vấn lớn với bước khảo sát thực địa tại các ô mẫu nhằm xác nhận tình trạng rễ và mực nước."
    ]
  }
};

export const SCIENCE_CASES = {
  "T1-C1": {
    "id": "T1-C1",
    "title": "Cánh tay cân mômen",
    "text": "Để kiểm tra phép đo, nhóm giữ điều kiện ổn định và ghi cặp chuẩn giữa $x$: khoảng cách đặt quả nặng (cm) và $y$: chỉ số mômen (vạch). Trong miền chuẩn, giả sử quan hệ tuyến tính dạng $y = mx + n$.",
    "table": {
      "headers": [
        "khoảng cách đặt quả nặng (cm)",
        "0",
        "10",
        "20",
        "30"
      ],
      "rows": [
        [
          "chỉ số mômen (vạch)",
          "7",
          "47",
          "87",
          "127"
        ]
      ]
    }
  },
  "T1-C2": {
    "id": "T1-C2",
    "title": "Xe mô hình trên ray",
    "text": "Bộ mã hóa cộng chiều dài lăn theo một chiều kể từ lúc về $0$. Bảng ghi các số đọc thực tế theo thời gian (cm theo phút). Giữa hai mốc chỉ dùng nội suy tuyến tính khi câu hỏi yêu cầu.",
    "table": {
      "headers": [
        "Thời gian (phút)",
        "0",
        "2",
        "4",
        "6",
        "8"
      ],
      "rows": [
        [
          "Quãng đường (cm)",
          "0",
          "14",
          "39",
          "49",
          "66"
        ]
      ]
    }
  },
  "T1-C3": {
    "id": "T1-C3",
    "title": "Đèn chiếu cho khay cây",
    "text": "Chỉ tiêu lợi ích là **độ rọi tâm (đv)** (càng lớn càng tốt); chi phí là **công suất (W)** (càng nhỏ càng tốt). Mỗi lượt thử dùng đúng một cấu hình theo cùng quy trình.",
    "table": {
      "headers": [
        "Cấu hình",
        "độ rọi tâm (đv)",
        "công suất (W)"
      ],
      "rows": [
        [
          "L",
          "21",
          "4"
        ],
        [
          "M",
          "26",
          "6"
        ],
        [
          "K",
          "24",
          "6"
        ],
        [
          "N",
          "33",
          "9"
        ]
      ]
    }
  },
  "T1-C4": {
    "id": "T1-C4",
    "title": "Thu nước ngưng trên tấm",
    "text": "Hai yếu tố bật/tắt độc lập: **A** = thêm gờ dẫn, **B** = tăng độ nghiêng. Đại lượng đáp ứng là **thể tích nước thu (mL)**. Mỗi ô ghi trung bình các mẫu thử độc lập ở cùng điều kiện nền.",
    "table": {
      "headers": [
        "Điều kiện",
        "B tắt",
        "B bật"
      ],
      "rows": [
        [
          "A tắt",
          "9",
          "13"
        ],
        [
          "A bật",
          "12",
          "22"
        ]
      ]
    }
  },
  "T1-C5": {
    "id": "T1-C5",
    "title": "Lá bị khuyết ở hai vườn (Lấy mẫu phân tầng)",
    "text": "Nhóm chia tổng thể thành hai tầng rồi chọn ngẫu nhiên riêng trong từng tầng. Khi ước lượng, coi tỉ lệ mẫu đại diện cho tầng tương ứng.",
    "table": {
      "headers": [
        "Tầng",
        "Quy mô (N)",
        "Đã kiểm (n)",
        "Đạt dấu hiệu (k)"
      ],
      "rows": [
        [
          "Vườn ven đường",
          "102",
          "17",
          "2"
        ],
        [
          "Vườn trong sân",
          "119",
          "17",
          "10"
        ]
      ]
    }
  },
  "T2-C1": {
    "id": "T2-C1",
    "title": "Nhiệt kế điện tử",
    "text": "Để kiểm tra phép đo, nhóm giữ điều kiện ổn định và ghi cặp chuẩn giữa $x$: nhiệt độ chuẩn (°C) và $y$: chỉ số hiển thị (vạch). Trong miền chuẩn, giả sử quan hệ tuyến tính dạng $y = mx + n$.",
    "table": {
      "headers": [
        "nhiệt độ chuẩn (°C)",
        "0",
        "18",
        "36",
        "54"
      ],
      "rows": [
        [
          "chỉ số hiển thị (vạch)",
          "8",
          "62",
          "116",
          "170"
        ]
      ]
    }
  },
  "T2-C2": {
    "id": "T2-C2",
    "title": "Băng chuyền đo hành trình",
    "text": "Bộ mã hóa cộng chiều dài lăn theo một chiều kể từ lúc về $0$. Bảng ghi các số đọc thực tế theo thời gian (cm theo phút). Giữa hai mốc chỉ dùng nội suy tuyến tính khi câu hỏi yêu cầu.",
    "table": {
      "headers": [
        "Thời gian (phút)",
        "0",
        "2",
        "4",
        "6",
        "8"
      ],
      "rows": [
        [
          "Quãng đường (cm)",
          "0",
          "18",
          "30",
          "56",
          "72"
        ]
      ]
    }
  },
  "T2-C3": {
    "id": "T2-C3",
    "title": "Thiết kế máng phân loại",
    "text": "Chỉ tiêu lợi ích là **số hạt đúng khay** (càng lớn càng tốt); chi phí là **thời gian xử lý (s)** (càng nhỏ càng tốt). Mỗi lượt thử dùng đúng một cấu hình theo cùng quy trình.",
    "table": {
      "headers": [
        "Cấu hình",
        "số hạt đúng khay",
        "thời gian xử lý (s)"
      ],
      "rows": [
        [
          "N",
          "14",
          "3"
        ],
        [
          "M",
          "18",
          "5"
        ],
        [
          "L",
          "16",
          "5"
        ],
        [
          "K",
          "23",
          "8"
        ]
      ]
    }
  },
  "T2-C4": {
    "id": "T2-C4",
    "title": "Bề mặt đường dốc",
    "text": "Hai yếu tố bật/tắt độc lập: **A** = đổi lớp phủ, **B** = thêm rãnh ngang. Đại lượng đáp ứng là **lực kéo đều (đv lực)**. Mỗi ô ghi trung bình các mẫu thử độc lập ở cùng điều kiện nền.",
    "table": {
      "headers": [
        "Điều kiện",
        "B tắt",
        "B bật"
      ],
      "rows": [
        [
          "A tắt",
          "16",
          "23"
        ],
        [
          "A bật",
          "22",
          "31"
        ]
      ]
    }
  },
  "T2-C5": {
    "id": "T2-C5",
    "title": "Tìm lá có đốm màu (Ma trận nhầm lẫn)",
    "text": "Nhãn đối chiếu do mắt kiểm theo tấm mẫu chuẩn. Mục tiêu là **lá có đốm**. Máy báo dương khi dự đoán có mục tiêu.",
    "table": {
      "headers": [
        "Đối chiếu thực tế",
        "Máy báo dương",
        "Máy báo âm"
      ],
      "rows": [
        [
          "Lá có đốm",
          "25",
          "4"
        ],
        [
          "Lá không đốm",
          "6",
          "35"
        ]
      ]
    }
  },
  "T3-C1": {
    "id": "T3-C1",
    "title": "Cảm biến lực lò xo",
    "text": "Để kiểm tra phép đo, nhóm giữ điều kiện ổn định và ghi cặp chuẩn giữa $x$: độ giãn (mm) và $y$: số đọc lực (đv). Trong miền chuẩn, giả sử quan hệ tuyến tính dạng $y = mx + n$.",
    "table": {
      "headers": [
        "độ giãn (mm)",
        "0",
        "8",
        "16",
        "24"
      ],
      "rows": [
        [
          "số đọc lực (đv)",
          "6",
          "46",
          "86",
          "126"
        ]
      ]
    }
  },
  "T3-C2": {
    "id": "T3-C2",
    "title": "Robot dò đường trong hành lang",
    "text": "Bộ mã hóa cộng chiều dài lăn theo một chiều kể từ lúc về $0$. Bảng ghi các số đọc thực tế theo thời gian (cm theo phút). Giữa hai mốc chỉ dùng nội suy tuyến tính khi câu hỏi yêu cầu.",
    "table": {
      "headers": [
        "Thời gian (phút)",
        "0",
        "3",
        "6",
        "9",
        "12"
      ],
      "rows": [
        [
          "Quãng đường (cm)",
          "0",
          "12",
          "36",
          "66",
          "84"
        ]
      ]
    }
  },
  "T3-C3": {
    "id": "T3-C3",
    "title": "Cấu hình bộ lọc khí",
    "text": "Chỉ tiêu lợi ích là **tỉ lệ lọc bụi (%)** (càng lớn càng tốt); chi phí là **điện năng (W)** (càng nhỏ càng tốt). Mỗi lượt thử dùng đúng một cấu hình theo cùng quy trình.",
    "table": {
      "headers": [
        "Cấu hình",
        "tỉ lệ lọc bụi (%)",
        "điện năng (W)"
      ],
      "rows": [
        [
          "A",
          "72",
          "5"
        ],
        [
          "B",
          "84",
          "9"
        ],
        [
          "C",
          "80",
          "9"
        ],
        [
          "D",
          "92",
          "13"
        ]
      ]
    }
  },
  "T3-C4": {
    "id": "T3-C4",
    "title": "Sấy khay hạt nông sản",
    "text": "Hai yếu tố bật/tắt độc lập: **A** = tăng quạt gió, **B** = đảo lớp mỏng. Đại lượng đáp ứng là **khối lượng nước bay hơi (g)**. Mỗi ô ghi trung bình các mẫu thử độc lập ở cùng điều kiện nền.",
    "table": {
      "headers": [
        "Điều kiện",
        "B tắt",
        "B bật"
      ],
      "rows": [
        [
          "A tắt",
          "14",
          "20"
        ],
        [
          "A bật",
          "19",
          "30"
        ]
      ]
    }
  },
  "T3-C5": {
    "id": "T3-C5",
    "title": "Thức ăn ở trạm cấp tự động (Kế toán vật chất)",
    "text": "Bốn số được quy về cùng đơn vị kg. Mô hình kế toán vật chất: **Cuối kỳ = Đầu kỳ + Vào − Ra đã ghi − Chưa giải trình**. Không có sự tạo mới vật chất.",
    "table": {
      "headers": [
        "Đầu kỳ (kg)",
        "Vào (kg)",
        "Ra đã ghi (kg)",
        "Cuối kỳ (kg)"
      ],
      "rows": [
        [
          "64",
          "36",
          "30",
          "65"
        ]
      ]
    }
  },
  "DR-MIX": {
    "id": "DR-MIX",
    "title": "Năng lượng trong hai loại viên nén (Phối trộn)",
    "text": "Trộn hai nguồn nhiên liệu có năng lượng riêng khác nhau (kJ/kg). Trong mô hình lý tưởng, tổng năng lượng và tổng khối lượng được bảo toàn.",
    "table": {
      "headers": [
        "Nguồn",
        "Khối lượng (kg)",
        "Năng lượng riêng (kJ/kg)"
      ],
      "rows": [
        [
          "I",
          "6",
          "6"
        ],
        [
          "II",
          "10",
          "17"
        ]
      ]
    }
  },
  "DR-MOD": {
    "id": "DR-MOD",
    "title": "Vòng đệm cao su (So sánh mô hình L vs Q)",
    "text": "Hai mô hình phản lực theo mức nén $x$: **L**: $y = 5 + 4x$ và **Q**: $y = 5 + 4x^2$. Sai lệch tại mỗi mốc được tính bằng $|y_{\\text{đo}} - y_{\\text{dự báo}}|$.",
    "table": {
      "headers": [
        "Mức nén x",
        "0",
        "1",
        "3"
      ],
      "rows": [
        [
          "Số đo y",
          "5",
          "9",
          "18"
        ]
      ]
    }
  },
  "DR-PAIR": {
    "id": "DR-PAIR",
    "title": "Đọc độ rọi trong hộp đèn (Ghép cặp)",
    "text": "So sánh đầu dò A và đầu dò B trên 4 mức sáng ổn định. Quy ước độ lệch có dấu $d = B - A$.",
    "table": {
      "headers": [
        "Cặp đo",
        "I",
        "II",
        "III",
        "IV"
      ],
      "rows": [
        [
          "Đầu dò A",
          "40",
          "35",
          "39",
          "37"
        ],
        [
          "Đầu dò B",
          "38",
          "37",
          "44",
          "40"
        ]
      ]
    }
  }
};

export const MOCK_EXAMS = [
  {
    "id": "tsa-01",
    "code": "TSA-01",
    "title": "Đề thi thật TSA-01 · Chuẩn cấu trúc ĐHBKHN",
    "subtitle": "Bản in dưới ánh đèn · Đường đồng mức · Lấy mẫu phân tầng",
    "desc": "Bám sát tỉ lệ chuẩn: 40 Toán (60p) · 20 Đọc hiểu (30p) · 40 Khoa học (60p).",
    "parts": [
      {
        "id": "math",
        "section": "toan",
        "label": "Tư duy Toán học",
        "minutes": 60,
        "count": 40,
        "points": 40
      },
      {
        "id": "reading",
        "section": "doc-hieu",
        "label": "Tư duy Đọc hiểu",
        "minutes": 30,
        "count": 20,
        "points": 20
      },
      {
        "id": "science",
        "section": "khoa-hoc",
        "label": "Tư duy Khoa học",
        "minutes": 60,
        "count": 40,
        "points": 40
      }
    ],
    "questions": [
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Hình lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông $21$, $28$ và chiều cao $6$. Tính diện tích toàn phần.",
        "options": [
          "1092",
          "504",
          "2184",
          "546"
        ],
        "answer": 0,
        "explanation": "Cạnh huyền đáy: $c = \\sqrt{21^2+28^2} = 35$. Diện tích 2 đáy: $2 \\cdot \\frac{1}{2}(21\\cdot 28) = 588$. Diện tích xung quanh: $(21+28+35)\\cdot 6 = 504$. Tổng diện tích toàn phần $= 588 + 504 = 1092$. Bẫy phổ biến là quên cộng 2 mặt đáy.",
        "section": "toan",
        "id": "T1-M01"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "number",
        "stem": "Đồ thị hàm số $y = x^3 - 30x^2 + 7x + 5$ có điểm uốn $I$. Tính tung độ của $I$.",
        "answer": -1925,
        "displayAnswer": "-1925",
        "tol": 1e-06,
        "explanation": "$y' = 3x^2 - 60x + 7$, $y'' = 6x - 60 = 0 \\Rightarrow x_I = 10$. Thay vào $y$ được $y_I = -1925$.",
        "section": "toan",
        "id": "T1-M02"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Hình chóp có thể tích $1024\\text{ cm}^3$. Cắt chóp bằng mặt phẳng song song đáy, cách đỉnh $\\dfrac{7}{8}$ chiều cao. Phần còn lại sát đáy có thể tích bao nhiêu $\\text{cm}^3$?",
        "options": [
          "686",
          "128",
          "338",
          "676"
        ],
        "answer": 2,
        "explanation": "Phần chóp nhỏ ở đỉnh đồng dạng tỉ lệ $k = \\frac{7}{8}$, nên có thể tích $V_{\\text{trên}} = 1024\\cdot \\left(\\frac{7}{8}\\right)^3 = 686$. Thể tích phần còn lại sát đáy $= 1024 - 686 = 338\\text{ cm}^3$.",
        "section": "toan",
        "id": "T1-M03"
      },
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Trong $Oxyz$, mặt phẳng qua $A(7; 10; 7)$ nhận vectơ $(2; -1; 18)$ làm pháp tuyến. Viết phương trình dạng $2x - 1y + 18z = D$. Tìm $D$.",
        "options": [
          "130",
          "-130",
          "132",
          "128"
        ],
        "answer": 0,
        "explanation": "Thay tọa độ $A$ vào vế trái: $D = (2)(7) + (-1)(10) + (18)(7) = 130$.",
        "section": "toan",
        "id": "T1-M04"
      },
      {
        "moduleId": "t02",
        "difficulty": 2,
        "type": "number",
        "stem": "Cho $f'(x) = (x - 13)(x - 16)$. Đồ thị $f$ đi xuống giữa hai điểm cực trị. Độ giảm $f(13) - f(16)$ bằng bao nhiêu? (nhập phân số tối giản nếu có)",
        "answer": 4.5,
        "displayAnswer": "9/2",
        "tol": 0.001,
        "explanation": "$f(13) - f(16) = -\\int_{13}^{16} (x-13)(x-16)\\,dx = \\dfrac{(16-13)^3}{6} = \\dfrac{27}{6} = 9/2$.",
        "section": "toan",
        "id": "T1-M05"
      },
      {
        "moduleId": "t06",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Gieo hai xúc xắc cân đối, mỗi con có các mặt từ $1$ đến $11$. Biết tổng hai mặt bằng $12$, xác suất hai mặt hơn kém nhau đúng $10$ đơn vị là bao nhiêu?",
        "options": [
          "2/121",
          "3/11",
          "1/11",
          "2/11"
        ],
        "answer": 3,
        "explanation": "Không gian mẫu thu hẹp (tổng $= 12$) có $11$ cặp kết quả đồng khả năng. Các cặp thỏa $|a-b| = 10$ là: (1,11), (11,1) ($2$ cặp). Vậy xác suất $= \\dfrac{2}{11} = 2/11$.",
        "section": "toan",
        "id": "T1-M06"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "number",
        "stem": "Đường thẳng $y = 7x + 7$ cắt parabol $y = x^2 - 17x + 135$ tại hai điểm phân biệt. Tính độ dài hình chiếu của đoạn nối hai giao điểm lên trục $Ox$.",
        "answer": 8,
        "displayAnswer": "8",
        "tol": 1e-06,
        "explanation": "Hoành độ giao điểm thỏa $x^2 - 24x + 128 = 0 \\Rightarrow x = 8$ hoặc $x = 16$. Độ dài hình chiếu lên $Ox$ là $|16 - 8| = 8$.",
        "section": "toan",
        "id": "T1-M07"
      },
      {
        "moduleId": "t03",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Hai đồ thị $y = 6x$ và $y = x^2$ tạo thành một miền kín. Tính diện tích miền đó.",
        "options": [
          "72",
          "36",
          "18",
          "108"
        ],
        "answer": 1,
        "explanation": "Hoành độ giao điểm: $x^2 = 6x \\Rightarrow x = 0$ hoặc $x = 6$. Diện tích $S = \\int_0^{6} (6x - x^2)\\,dx = \\dfrac{6^3}{6} = 36$.",
        "section": "toan",
        "id": "T1-M08"
      },
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Tam giác $ABC$ có $AB = 12$, $AC = 21$, $BC = 24$. Phân giác trong từ $A$ gặp $BC$ tại $D$. Tính $BD$.",
        "options": [
          "96/11",
          "168/11",
          "299/33",
          "12"
        ],
        "answer": 0,
        "explanation": "Theo tính chất đường phân giác: $\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{12}{21} \\Rightarrow BD = BC \\cdot \\frac{AB}{AB+AC} = 24 \\cdot \\frac{12}{33} = 96/11$.",
        "section": "toan",
        "id": "T1-M09"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "tf",
        "stem": "Một mẫu dữ liệu được thống kê trong bảng tần số dưới đây. Xét tính Đúng/Sai của hai mệnh đề:",
        "table": {
          "headers": [
            "Giá trị",
            "14",
            "16",
            "22",
            "27"
          ],
          "rows": [
            [
              "Tần số",
              "3",
              "4",
              "10",
              "9"
            ]
          ]
        },
        "statements": [
          {
            "text": "Cỡ mẫu bằng 26 và khoảng biến thiên bằng 13.",
            "answer": true
          },
          {
            "text": "Mốt của mẫu dữ liệu bằng 14 (và trung bình bằng 595/26).",
            "answer": false
          }
        ],
        "explanation": "a) Đúng: cỡ mẫu $N = 3+4+10+9 = 26$, khoảng biến thiên $= 27 - 14 = 13$. b) Sai: mốt là giá trị có tần số lớn nhất (10), tức bằng **22** (không phải 14); trung bình đúng là $569/26$.",
        "section": "toan",
        "id": "T1-M10"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "number",
        "stem": "Một bản đồ tỉ lệ $1 : 8000$ thể hiện khu đất hình chữ nhật $6\\text{ cm} \\times 3\\text{ cm}$. Diện tích thực bằng bao nhiêu $\\text{m}^2$?",
        "answer": 115200,
        "displayAnswer": "115200",
        "tol": 1e-06,
        "explanation": "Chiều dài thực $= 6\\cdot 8000\\text{ cm} = 480\\text{ m}$; chiều rộng thực $= 3\\cdot 8000\\text{ cm} = 240\\text{ m}$. Diện tích $= 115200\\text{ m}^2$ (lưu ý phải nhân với $k^2$, không phải $k$).",
        "section": "toan",
        "id": "T1-M11"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Đi quãng đường $30\\text{ km}$ với tốc độ $25\\text{ km/h}$ rồi quay về theo đường cũ với tốc độ $30\\text{ km/h}$. Tốc độ trung bình cả chuyến bằng bao nhiêu $\\text{km/h}$?",
        "options": [
          "300/11",
          "55/2",
          "150/11",
          "55"
        ],
        "answer": 0,
        "explanation": "Tổng quãng đường $= 60\\text{ km}$, tổng thời gian $= \\frac{30}{25} + \\frac{30}{30}$. Do đó $v_{\\text{tb}} = \\dfrac{2\\cdot 25\\cdot 30}{25+30} = 300/11\\text{ km/h}$ (luôn nhỏ hơn trung bình cộng $55/2$).",
        "section": "toan",
        "id": "T1-M12"
      },
      {
        "moduleId": "t05",
        "difficulty": 1,
        "type": "number",
        "stem": "Cho dãy số $u_1 = 2$, $u_{n+1} = 4u_n + 7$. Tìm $u_4$.",
        "answer": 275,
        "displayAnswer": "275",
        "tol": 1e-06,
        "explanation": "Tính lần lượt: $u_1 = 2$, $u_2 = 15$, $u_3 = 67$, $u_4 = 275$.",
        "section": "toan",
        "id": "T1-M13"
      },
      {
        "moduleId": "t05",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Biết $6^u = 6^{12}$ và $6^v = 6^{7}$. Tính $\\log_{6}\\!\\left(\\dfrac{6^u \\cdot 6^{2v}}{6^{6}}\\right)$.",
        "options": [
          "13",
          "32",
          "20",
          "22"
        ],
        "answer": 2,
        "explanation": "Ta có $u = 12, v = 7$. Biểu thức $= u + 2v - 6 = 12 + 2\\cdot 7 - 6 = 20$.",
        "section": "toan",
        "id": "T1-M14"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Đồ thị $y = \\dfrac{13x + 4}{x - 3}$ có tâm đối xứng $I$. Tính tổng hai tọa độ của $I$.",
        "options": [
          "32",
          "10",
          "18",
          "16"
        ],
        "answer": 3,
        "explanation": "Tiệm cận đứng $x = 3$, tiệm cận ngang $y = 13$. Tâm đối xứng $I(3; 13)$ nên tổng hai tọa độ $= 3 + 13 = 16$.",
        "section": "toan",
        "id": "T1-M15"
      },
      {
        "moduleId": "t01",
        "difficulty": 2,
        "type": "number",
        "stem": "Tính số dư của $5^{42}$ khi chia cho $13$.",
        "answer": 12,
        "displayAnswer": "12",
        "tol": 1e-06,
        "explanation": "Theo định lý Fermat nhỏ, vì $13$ nguyên tố và $\\gcd(5,13)=1$, nên $5^{12} \\equiv 1 \\pmod{13}$. Rút gọn số mũ: $42 \\bmod 12 = 6$, suy ra $5^{42} \\equiv 5^{6} \\equiv 12 \\pmod{13}$.",
        "section": "toan",
        "id": "T1-M16"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Hai đèn nháy lần lượt sau mỗi $26$ giây và $4$ giây. Chúng cùng nháy lúc $t = 0$. Từ **sau** lúc $t = 0$ đến hết giây thứ $372$, có bao nhiêu lần cả hai cùng nháy?",
        "options": [
          "8",
          "6",
          "14",
          "7"
        ],
        "answer": 3,
        "explanation": "$\\operatorname{BCNN}(26, 4) = 52$ giây. Số bội dương không vượt quá $372$ là $\\lfloor 372/52 \\rfloor = 7$ lần.",
        "section": "toan",
        "id": "T1-M17"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "number",
        "stem": "Có bao nhiêu chuỗi độ dài $3$ lập từ bảng chữ cái gồm $8$ ký hiệu sao cho hai vị trí liên tiếp luôn khác nhau?",
        "answer": 392,
        "displayAnswer": "392",
        "tol": 1e-06,
        "explanation": "Vị trí 1 có $8$ cách chọn; mỗi vị trí tiếp theo khác ký tự liền trước nên có $7$ cách. Tổng $= 8 \\cdot 7^{2} = 392$.",
        "section": "toan",
        "id": "T1-M18"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Một tấm bìa hình thang có hai đáy dài $18\\text{ cm}$ và $8\\text{ cm}$, chiều cao $10\\text{ cm}$. Cắt song song hai đáy ở chính giữa chiều cao. Diện tích phần sát đáy dài bằng bao nhiêu $\\text{cm}^2$?",
        "answer": 77.5,
        "displayAnswer": "155/2",
        "tol": 0.001,
        "explanation": "Đường trung bình dài $\\frac{18+8}{2} = 13\\text{ cm}$, chiều cao phần dưới $= 5\\text{ cm}$. Diện tích $= \\frac{1}{2}(13+18)\\cdot 5 = 155/2\\text{ cm}^2$.",
        "section": "toan",
        "id": "T1-M19"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Trong mặt phẳng tọa độ, đường tròn tâm $I(5; 13)$ đi qua $M(11; 24)$. Tính bình phương độ dài tiếp tuyến kẻ từ $P(18; 24)$ tới đường tròn.",
        "options": [
          "134",
          "132",
          "135",
          "133"
        ],
        "answer": 3,
        "explanation": "$R^2 = IM^2 = 157$; $PI^2 = 290$. Theo định lý Pitago: $PT^2 = PI^2 - R^2 = 290 - 157 = 133$.",
        "section": "toan",
        "id": "T1-M20"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "number",
        "stem": "Chọn ngẫu nhiên hai số phân biệt từ $1$ đến $17$. Xác suất để tổng hai số là số lẻ bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.5294117647058824,
        "displayAnswer": "9/17",
        "tol": 0.001,
        "explanation": "Từ $1$ đến $17$ có $9$ số lẻ và $8$ số chẵn. Tổng lẻ khi chọn $1$ lẻ và $1$ chẵn: $P = \\dfrac{9\\cdot 8}{C_{17}^2} = \\dfrac{72}{136} = 9/17$.",
        "section": "toan",
        "id": "T1-M21"
      },
      {
        "moduleId": "t03",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Một xe chuyển động với vận tốc có dấu $v(t) = 8(t - 6)\\text{ m/s}$. Trong khoảng thời gian từ $0$ đến $12$ giây, xe đi được tổng quãng đường bao nhiêu mét?",
        "options": [
          "0",
          "144",
          "288",
          "576"
        ],
        "answer": 2,
        "explanation": "$v(t)$ đổi dấu tại $t = 6\\text{ s}$. Tổng quãng đường $= \\int_0^{12} |8(t-6)|\\,dt = 288\\text{ m}$ (trong khi độ dời $\\int_0^{12} v(t)\\,dt$ chỉ bằng $0\\text{ m}$).",
        "section": "toan",
        "id": "T1-M22"
      },
      {
        "moduleId": "t06",
        "difficulty": 2,
        "type": "number",
        "stem": "Trên lưới tọa độ, chỉ được bước sang phải hoặc lên trên một đơn vị. Từ $(0,0)$ đến $(4,6)$, có bao nhiêu đường đi qua $(3,2)$?",
        "answer": 50,
        "displayAnswer": "50",
        "tol": 1e-06,
        "explanation": "Chặng 1 $(0,0)\\to(3,2)$: $C_{5}^{3} = 10$ đường. Chặng 2 $(3,2)\\to(4,6)$: $C_{5}^{1} = 5$ đường. Tổng $= 50$.",
        "section": "toan",
        "id": "T1-M23"
      },
      {
        "moduleId": "t01",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Số $2^{10} \\cdot 7^{7}$ có bao nhiêu ước dương là số chính phương?",
        "options": [
          "88",
          "27",
          "24",
          "22"
        ],
        "answer": 2,
        "explanation": "Ước chính phương phải có tất cả số mũ chẵn: số mũ của $2$ có $6$ cách ($0,2,\\dots,10$); số mũ của $7$ có $4$ cách ($0,2,\\dots,6$). Tổng: $24$ ước.",
        "section": "toan",
        "id": "T1-M24"
      },
      {
        "moduleId": "t03",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Tìm giá trị trung bình của hàm số $f(x) = 30x^2 + 12x + 10$ trên đoạn $[0; 4]$.",
        "options": [
          "195",
          "193",
          "194",
          "776"
        ],
        "answer": 2,
        "explanation": "$f_{\\text{tb}} = \\dfrac{1}{4}\\int_0^{4} (30x^2 + 12x + 10)\\,dx = 194$.",
        "section": "toan",
        "id": "T1-M25"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "number",
        "stem": "Một trò chơi cộng $26$ điểm khi rút được thẻ vàng, trừ $3$ điểm khi rút thẻ khác. Có $6$ thẻ vàng trong $13$ thẻ đồng khả năng. Điểm kỳ vọng cho một lượt bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 10.384615384615385,
        "displayAnswer": "135/13",
        "tol": 0.001,
        "explanation": "$E(X) = 26\\cdot\\frac{6}{13} + (-3)\\cdot\\frac{7}{13} = \\frac{135}{13} = 135/13$.",
        "section": "toan",
        "id": "T1-M26"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Trong đoạn $[2; 19]$, có bao nhiêu nghiệm nguyên của bất phương trình $(x - 13)(x - 19) \\le 0$?",
        "options": [
          "6",
          "8",
          "9",
          "7"
        ],
        "answer": 3,
        "explanation": "Tập nghiệm là $[13; 19]$. Giao với $[2; 19]$ là $[13; 19]$, có $19 - 13 + 1 = 7$ nghiệm nguyên.",
        "section": "toan",
        "id": "T1-M27"
      },
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "number",
        "stem": "Một hình quạt có bán kính $8\\text{ cm}$ và góc ở tâm $30^\\circ$. Diện tích hình quạt bằng bao nhiêu lần $\\pi\\text{ cm}^2$? (nhập phân số tối giản)",
        "answer": 5.333333333333333,
        "displayAnswer": "16/3",
        "tol": 0.001,
        "explanation": "$S = \\dfrac{30}{360}\\pi R^2 = \\dfrac{30}{360}\\cdot 8^2\\pi = 16/3\\pi\\text{ cm}^2$.",
        "section": "toan",
        "id": "T1-M28"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Hình thang có hai đáy dài $6\\text{ cm}$ và $20\\text{ cm}$. Đường thẳng song song hai đáy nằm ở $\\dfrac{4}{5}$ chiều cao tính từ đáy nhỏ. Đoạn chắn giữa hai cạnh bên dài bao nhiêu $\\text{cm}$?",
        "answer": 17.2,
        "displayAnswer": "86/5",
        "tol": 0.001,
        "explanation": "$\\ell = 6 + \\dfrac{4}{5}(20 - 6) = 86/5\\text{ cm}$.",
        "section": "toan",
        "id": "T1-M29"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Kho bắt đầu với $100$ kiện hàng, mỗi ngày nhận thêm $4$ kiện và giao đi $10$ kiện. Sau bao nhiêu ngày trọn vẹn lượng hàng cuối ngày **lần đầu** nhỏ hơn $96$ kiện?",
        "options": [
          "2",
          "1",
          "0",
          "3"
        ],
        "answer": 1,
        "explanation": "Mỗi ngày kho giảm ròng $6$ kiện. Sau $1$ ngày lượng hàng là $100 - 1\\cdot 6 = 94 < 96$ (sau $0$ ngày là $100 \\ge 96$).",
        "section": "toan",
        "id": "T1-M30"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "number",
        "stem": "Cần bớt đi ít nhất bao nhiêu đơn vị khỏi số $203$ để số còn lại là một số chính phương?",
        "answer": 7,
        "displayAnswer": "7",
        "tol": 1e-06,
        "explanation": "Số chính phương lớn nhất không vượt quá $203$ là $14^2 = 196$. Vậy cần bớt ít nhất $203 - 196 = 7$.",
        "section": "toan",
        "id": "T1-M31"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Một mẫu dữ liệu có phương sai bằng $12$. Mỗi giá trị $x$ được chuyển thành $6x - 3$. Phương sai của mẫu mới là bao nhiêu?",
        "options": [
          "72",
          "432",
          "429",
          "431"
        ],
        "answer": 1,
        "explanation": "Phép tịnh tiến $(-3)$ không làm thay đổi độ phân tán, còn hệ số $6$ làm phương sai nhân với $6^2$: $s_y^2 = 6^2 \\cdot 12 = 432$.",
        "section": "toan",
        "id": "T1-M32"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Một hình trụ kín cao $12\\text{ cm}$, bán kính đáy $13\\text{ cm}$. Tăng bán kính thêm $2\\text{ cm}$ và giữ nguyên chiều cao. Diện tích toàn phần tăng thêm bao nhiêu lần $\\pi\\text{ cm}^2$?",
        "answer": 160,
        "displayAnswer": "160",
        "tol": 1e-06,
        "explanation": "$S_{\\text{tp}} = 2\\pi R(R+h)$. Tăng thêm $= 2[15(27) - 13(25)]\\pi = 160\\pi\\text{ cm}^2$.",
        "section": "toan",
        "id": "T1-M33"
      },
      {
        "moduleId": "t05",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Cho cấp số nhân $(u_n)$ có $u_1 = -3$ và công bội $q = -2$. Tính tổng $10$ số hạng đầu tiên $S_{10}$.",
        "options": [
          "-1023",
          "1025",
          "1023",
          "1021"
        ],
        "answer": 2,
        "explanation": "$S_{10} = u_1\\dfrac{q^{10} - 1}{q - 1} = (-3)\\cdot\\dfrac{(-2)^{10} - 1}{-2 - 1} = 1023$.",
        "section": "toan",
        "id": "T1-M34"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Tìm tập xác định của hàm số $y = 2\\sqrt{x} + \\log(3 - x)$.",
        "options": [
          "(0; 3)",
          "[0; +∞)",
          "[0; 3)",
          "(-∞; 3)"
        ],
        "answer": 2,
        "explanation": "Điều kiện xác định gồm $x \\ge 0$ (căn bậc hai) và $3 - x > 0 \\Leftrightarrow x < 3$ (lôgarit). Giao lại được $[0; 3)$.",
        "section": "toan",
        "id": "T1-M35"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Trong $Oxyz$, cho hai mặt phẳng $(P): 2x - y - z - 3 = 0$ và $(Q): x - z - 2 = 0$. Góc giữa $(P)$ và $(Q)$ bằng bao nhiêu độ?",
        "answer": 30,
        "displayAnswer": "30",
        "tol": 1e-06,
        "explanation": "$\\cos\\varphi = \\dfrac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{|\\vec{n}_P|\\,|\\vec{n}_Q|} = \\dfrac{3}{\\sqrt{6}\\cdot\\sqrt{2}} = \\dfrac{\\sqrt{3}}{2} \\Rightarrow \\varphi = 30^\\circ$.",
        "section": "toan",
        "id": "T1-M36"
      },
      {
        "moduleId": "t03",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Biết $\\int_a^b f(x)\\,dx = 10$ và $\\int_a^b g(x)\\,dx = 5$. Giá trị của $\\int_a^b [3f(x) - 5g(x)]\\,dx$ bằng bao nhiêu?",
        "options": [
          "-5",
          "5",
          "55",
          "10"
        ],
        "answer": 1,
        "explanation": "Áp dụng tính chất tuyến tính: $3\\cdot 10 - 5\\cdot 5 = 30 - 25 = 5$.",
        "section": "toan",
        "id": "T1-M37"
      },
      {
        "moduleId": "t05",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Nếu $\\sin x + \\cos x = 1/2$ thì $\\sin 2x$ bằng bao nhiêu?",
        "options": [
          "3/4",
          "1/4",
          "-3/8",
          "-3/4"
        ],
        "answer": 3,
        "explanation": "Bình phương hai vế: $(\\sin x + \\cos x)^2 = 1 + \\sin 2x = \\left(1/2\\right)^2 = 1/4$. Do đó $\\sin 2x = 1/4 - 1 = -3/4$.",
        "section": "toan",
        "id": "T1-M38"
      },
      {
        "moduleId": "t06",
        "difficulty": 3,
        "type": "drag",
        "stem": "Giỏ A chứa $2$ bi trắng và $3$ bi đen; giỏ B chứa $1$ bi trắng và $3$ bi đen. Chọn ngẫu nhiên một giỏ rồi lấy $1$ bi, biết bi lấy ra là **bi trắng**. Kéo giá trị đúng vào hai ô trống:",
        "bank": [
          "8/13",
          "5/13",
          "2/3",
          "2/5"
        ],
        "blanks": [
          {
            "label": "(1) Xác suất bi lấy từ giỏ A:",
            "answer": "8/13"
          },
          {
            "label": "(2) Xác suất bi lấy từ giỏ B:",
            "answer": "5/13"
          }
        ],
        "explanation": "Theo Bayes: $P(W\\mid A) = 2/5$, $P(W\\mid B) = 1/4$. Do đó $P(A\\mid W) = \\dfrac{2/5}{2/5+1/4} = 8/13$ và $P(B\\mid W) = 5/13$.",
        "section": "toan",
        "id": "T1-M39"
      },
      {
        "moduleId": "t06",
        "difficulty": 2,
        "type": "number",
        "stem": "Trong một lưới ô vuông kích thước $5 \\times 5$, có tất cả bao nhiêu hình vuông (mọi kích thước từ $1\\times 1$ đến $5\\times 5$)?",
        "answer": 55,
        "displayAnswer": "55",
        "tol": 1e-06,
        "explanation": "Số hình vuông cạnh $k$ trong lưới $n\\times n$ là $(n-k+1)^2$. Tổng $= 1^2 + 2^2 + 3^2 + 4^2 + 5^2 = \\dfrac{5(5+1)(11)}{6} = 55$.",
        "section": "toan",
        "id": "T1-M40"
      },
      {
        "id": "T1-R01",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T1-P1",
        "type": "mcq",
        "stem": "Vì sao đường gấp có sức nặng bằng chứng khác sắc độ ban đầu?",
        "options": [
          "Nó xác định được năm in",
          "Nó còn thấy sau khi đổi chỗ đối chứng",
          "Nó chỉ xuất hiện dưới đèn vàng",
          "Nó cho biết công thức pha màu"
        ],
        "answer": 1,
        "explanation": "Đoạn [2] nêu rõ sau khi đưa hai bản về cùng bàn và cùng ánh sáng, chênh lệch màu dịu đi còn đường gấp vẫn giữ nguyên -> dấu vết thật đi theo tờ giấy."
      },
      {
        "id": "T1-R02",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T1-P1",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “Cô gọi thao tác ấy là ………”.",
        "answer": [
          "đổi chỗ đối chứng"
        ],
        "explanation": "Câu 3 đoạn [2]: “Cô gọi thao tác ấy là đổi chỗ đối chứng.”"
      },
      {
        "id": "T1-R03",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T1-P1",
        "type": "mcq",
        "stem": "Mai và người thiết kế đồng ý ở điểm nào?",
        "options": [
          "Nên cất cả hai bản thật vào kho",
          "Cần thay mực khi đổi đèn",
          "Ảnh cùng độ sáng tiện cho việc so sắc độ",
          "Chỗ ngồi quyết định loại giấy"
        ],
        "answer": 2,
        "explanation": "Đoạn [3] nói: “Với ông, so sắc độ cần có mặt bằng chung. Mai đồng ý dùng ảnh cho việc ấy”."
      },
      {
        "id": "T1-R04",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T1-P1",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: đặt điều kiện để kết luận? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "4",
          "đoạn 4",
          "[4]"
        ],
        "explanation": "Đoạn [4] nêu rõ cần thêm ghi chép của người pha màu mới xác nhận được giả thuyết về mực."
      },
      {
        "id": "T1-R05",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T1-P1",
        "type": "mcq",
        "stem": "Nếu chỉ giữ ảnh chụp chính diện, trải nghiệm nào mất đi?",
        "options": [
          "Đọc chú thích trên nhãn",
          "Nhìn đường viền bản in",
          "Đặt hai ảnh cạnh nhau",
          "Quan sát ánh sáng hắt thay đổi theo góc nghiêng"
        ],
        "answer": 3,
        "explanation": "Đoạn [3]: phần xơ nổi hắt sáng khác phần phẳng khi nghiêng tờ giấy; ảnh chụp chính diện bỏ qua chuyển động của người xem."
      },
      {
        "id": "T1-R06",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T1-P1",
        "type": "drag",
        "stem": "Dựa vào văn bản “Bản in dưới ánh đèn”, ghép mỗi đoạn văn với mô tả chức năng phù hợp nhất:",
        "bank": [
          "Ghi nhận ấn tượng ban đầu",
          "Thay điều kiện quan sát",
          "Chỉ ra giới hạn của ảnh chụp",
          "Đặt điều kiện để kết luận"
        ],
        "blanks": [
          {
            "label": "(1) Đoạn [2]:",
            "answer": "Thay điều kiện quan sát"
          },
          {
            "label": "(2) Đoạn [1]:",
            "answer": "Ghi nhận ấn tượng ban đầu"
          }
        ],
        "explanation": "Đoạn [1]: Ghi nhận ấn tượng ban đầu. Đoạn [2]: Thay điều kiện quan sát. Đoạn [3]: Chỉ ra giới hạn của ảnh chụp. Đoạn [4]: Đặt điều kiện để kết luận."
      },
      {
        "id": "T1-R07",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T1-P1",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “Bản kê sát cửa lại hiện rõ từng vệt ………”.",
        "answer": [
          "thớ giấy"
        ],
        "explanation": "Đoạn [1]: “Bản kê sát cửa lại hiện rõ từng vệt thớ giấy.”"
      },
      {
        "id": "T1-R08",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T1-P1",
        "type": "mcq",
        "stem": "Dữ liệu nào giúp trả lời trực tiếp nhất câu hỏi về mực in ở cuối văn bản?",
        "options": [
          "Màu sơn tường phòng tranh",
          "Số khách đổi góc đứng",
          "Kích thước khung ảnh số",
          "Sổ pha mực ứng với từng lượt in"
        ],
        "answer": 3,
        "explanation": "Đoạn [4]: muốn xác nhận giả thuyết thay mực, Mai cần ghi chép của người pha màu."
      },
      {
        "id": "T1-R09",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T1-P1",
        "type": "tf",
        "stem": "Đối chiếu hai nhận định sau với thông tin trực tiếp trong văn bản “Bản in dưới ánh đèn”:",
        "statements": [
          {
            "text": "Mai đã xác nhận chắc chắn hai bản in dùng hai loại mực khác nhau.",
            "answer": false
          },
          {
            "text": "Mai đã đưa hai bản về cùng một bàn để giữ nguyên khoảng cách tới đèn.",
            "answer": true
          }
        ],
        "explanation": "a) Sai: Mai để câu hỏi về mực ở dạng giả thuyết. b) Đúng: trích nguyên văn đoạn [2]."
      },
      {
        "id": "T1-R10",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T1-P1",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: chỉ ra giới hạn của ảnh chụp? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "3",
          "đoạn 3",
          "[3]"
        ],
        "explanation": "Đoạn [3] phân tích góc chụp chính diện bỏ qua chuyển động và độ hắt sáng của xơ nổi."
      },
      {
        "id": "T1-R11",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T1-P2",
        "type": "mcq",
        "stem": "Lời người vừa đi qua bổ sung tốt nhất điều gì?",
        "options": [
          "Màu mực in của bản đồ",
          "Độ cao bằng nhau trên một nét",
          "Định nghĩa đường đồng mức",
          "Tình trạng đá trơn hay bụi rậm trên tuyến"
        ],
        "answer": 3,
        "explanation": "Đoạn [3] & [4]: bản đồ tinh giản bề mặt nên cần hỏi người thực địa về đá trơn và bụi rậm."
      },
      {
        "id": "T1-R12",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T1-P2",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “nên thời gian đi còn cần ………”.",
        "answer": [
          "thông tin bề mặt"
        ],
        "explanation": "Đoạn [3]: “nên thời gian đi còn cần thông tin bề mặt.”"
      },
      {
        "id": "T1-R13",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T1-P2",
        "type": "mcq",
        "stem": "Để so độ dốc qua độ sít của nét đồng mức, cần điều kiện nào?",
        "options": [
          "Mỗi đường là một lối đi",
          "Khoảng cao giữa hai đường kề nhau như nhau",
          "Hai tuyến dài bằng nhau",
          "Đất hoàn toàn không có cây"
        ],
        "answer": 1,
        "explanation": "Đoạn [2]: hai đường liền kề chênh nhau cùng một khoảng cao thì khoảng cách ngang mới phản ánh độ dốc."
      },
      {
        "id": "T1-R14",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T1-P2",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: phân tách nguồn dự báo? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "4",
          "đoạn 4",
          "[4]"
        ],
        "explanation": "Đoạn [4]: ghi riêng phần suy từ nét vẽ và phần cần hỏi người đi qua."
      },
      {
        "id": "T1-R15",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T1-P2",
        "type": "mcq",
        "stem": "Tác giả đánh giá sự tinh giản của bản đồ như thế nào?",
        "options": [
          "Nó đủ cho mọi dự đoán di chuyển",
          "Nó làm rõ một quan hệ và lược bỏ vài yếu tố khác",
          "Nó biến mọi nét mực thành đường đi",
          "Nó luôn gây sai độ cao"
        ],
        "answer": 1,
        "explanation": "Đoạn [3] khẳng định bản đồ tinh giản mặt đất để giữ một quan hệ rõ nhưng thời gian đi còn cần thông tin bề mặt."
      },
      {
        "id": "T1-R16",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T1-P2",
        "type": "drag",
        "stem": "Dựa vào văn bản “Đường đồng mức biết nói gì”, ghép mỗi đoạn văn với mô tả chức năng phù hợp nhất:",
        "bank": [
          "Giải nghĩa một ký hiệu",
          "Suy độ dốc từ khoảng cách",
          "Nêu yếu tố ngoài bản đồ",
          "Phân tách nguồn dự báo"
        ],
        "blanks": [
          {
            "label": "(1) Đoạn [2]:",
            "answer": "Suy độ dốc từ khoảng cách"
          },
          {
            "label": "(2) Đoạn [1]:",
            "answer": "Giải nghĩa một ký hiệu"
          }
        ],
        "explanation": "Đoạn [1]: Giải nghĩa một ký hiệu. Đoạn [2]: Suy độ dốc từ khoảng cách. Đoạn [3]: Nêu yếu tố ngoài bản đồ. Đoạn [4]: Phân tách nguồn dự báo."
      },
      {
        "id": "T1-R17",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T1-P2",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “Thực ra, có thể chẳng có ……… nào dưới nét mực”.",
        "answer": [
          "lối mòn"
        ],
        "explanation": "Đoạn [1]: “Thực ra, có thể chẳng có lối mòn nào dưới nét mực.”"
      },
      {
        "id": "T1-R18",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T1-P2",
        "type": "mcq",
        "stem": "Việc một tuyến thoải mất nhiều giờ hơn có bác bỏ quy tắc đọc độ dốc không?",
        "options": [
          "Có, nếu bản đồ có nét khép kín",
          "Có, vì thời gian đi đồng nhất với độ dốc",
          "Chưa, thời gian còn phụ thuộc bề mặt",
          "Chưa, vì mọi tuyến đều mất thời gian bằng nhau"
        ],
        "answer": 2,
        "explanation": "Quy tắc chỉ nói về độ dốc địa hình; thời gian thực tế còn chịu ảnh hưởng đá trơn, bụi rậm."
      },
      {
        "id": "T1-R19",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T1-P2",
        "type": "tf",
        "stem": "Đối chiếu hai nhận định sau với thông tin trực tiếp trong văn bản “Đường đồng mức biết nói gì”:",
        "statements": [
          {
            "text": "Khoảng cách ngang ngắn cho cùng độ đổi cao hàm ý địa hình dốc hơn.",
            "answer": true
          },
          {
            "text": "Một nét khép kín trên bản đồ chứng minh có con đường đi vòng quanh.",
            "answer": false
          }
        ],
        "explanation": "a) Đúng theo đoạn [2]. b) Sai theo đoạn [1] — có thể chẳng có lối mòn nào."
      },
      {
        "id": "T1-R20",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T1-P2",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: suy độ dốc từ khoảng cách? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "2",
          "đoạn 2",
          "[2]"
        ],
        "explanation": "Đoạn [2] giải thích nơi đường đồng mức sít lại có độ dốc lớn hơn."
      },
      {
        "id": "T1-S01",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C1",
        "type": "number",
        "stem": "Nội suy giá trị $y$ tại $x = 15$.",
        "answer": 67,
        "displayAnswer": "67",
        "tol": 1e-06,
        "explanation": "Độ dốc $m = \\dfrac{47-7}{10-0} = 4$, tung độ gốc $n = 7$. Vậy $y(15) = 4\\cdot 15 + 7 = 67$."
      },
      {
        "id": "T1-S02",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C1",
        "type": "mcq",
        "stem": "Khi $x = 0$, giá trị nền của $y$ bằng bao nhiêu?",
        "options": [
          "0",
          "4",
          "11",
          "7"
        ],
        "answer": 3,
        "explanation": "Đọc trực tiếp tại cột $x = 0$ trong bảng chuẩn: $n = 7$."
      },
      {
        "id": "T1-S03",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C1",
        "type": "mcq",
        "stem": "Một mẫu mới cho số chỉ $y = 103$. Ước lượng $x$ của mẫu.",
        "options": [
          "25",
          "23",
          "24",
          "12"
        ],
        "answer": 2,
        "explanation": "Giải $4x + 7 = 103 \\Rightarrow x = \\dfrac{103 - 7}{4} = 24$."
      },
      {
        "id": "T1-S04",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C1",
        "type": "number",
        "stem": "Nếu $x$ tăng $1$ đơn vị thì chỉ số $y$ tăng bao nhiêu?",
        "answer": 4,
        "displayAnswer": "4",
        "tol": 1e-06,
        "explanation": "Mức tăng $y$ trên một đơn vị $x$ chính là hệ số góc $m = 4$."
      },
      {
        "id": "T1-S05",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T1-C1",
        "type": "mcq",
        "stem": "Nếu đọc ngay khi thiết bị chưa kịp cân bằng sau khi tăng mức đầu vào từ nhỏ lên lớn, số đọc sớm thường lệch thế nào?",
        "options": [
          "Luôn trùng mức cân bằng",
          "Thấp hơn mức sau cân bằng do độ trễ",
          "Cao hơn mức sau cân bằng",
          "Không phụ thuộc thời gian chờ"
        ],
        "answer": 1,
        "explanation": "Khi chuyển từ mức thấp lên mức cao, tín hiệu tăng dần theo thời gian nên đọc sớm cho giá trị thấp hơn mức cân bằng."
      },
      {
        "id": "T1-S06",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T1-C1",
        "type": "tf",
        "stem": "Xét phạm vi sử dụng hợp lệ của đường chuẩn:",
        "statements": [
          {
            "text": "Bốn chấm chuẩn đã chứng minh chắc chắn độ dốc vẫn bằng 4 với mọi $x > 30$.",
            "answer": false
          },
          {
            "text": "Dùng mô hình tuyến tính tại $x = 40$ là phép ngoại suy.",
            "answer": true
          }
        ],
        "explanation": "a) Sai: ngoài miền $[0; 30]$ mô hình có thể phi tuyến hoặc bão hòa. b) Đúng: $40 > 30$ nên nằm ngoài miền đo."
      },
      {
        "id": "T1-S07",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T1-C1",
        "type": "number",
        "stem": "Nếu số chỉ $y$ có thể lệch tối đa $4$ đơn vị (coi hệ số chuẩn chính xác), sai lệch tối đa quy ra $x$ là bao nhiêu?",
        "answer": 1.0,
        "displayAnswer": "1",
        "tol": 0.0001,
        "explanation": "$\\Delta x = \\dfrac{\\Delta y}{m} = \\dfrac{4}{4} = 1$."
      },
      {
        "id": "T1-S08",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C1",
        "type": "number",
        "stem": "Sau một lần hiệu chỉnh, mọi tín hiệu $y$ đều tăng thêm $4$ đơn vị ở cùng $x$. Hệ số $n$ mới bằng bao nhiêu?",
        "answer": 11,
        "displayAnswer": "11",
        "tol": 1e-06,
        "explanation": "Tịnh tiến cả đường thẳng lên $4$ đơn vị giữ nguyên $m$, còn $n_{\\text{mới}} = 7 + 4 = 11$."
      },
      {
        "id": "T1-S09",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C2",
        "type": "mcq",
        "stem": "Khoảng thời gian nào có tốc độ trung bình lớn nhất?",
        "options": [
          "0–2 phút",
          "2–4 phút",
          "4–6 phút",
          "6–8 phút"
        ],
        "answer": 1,
        "explanation": "Tốc độ từng khoảng (cm/phút): 0–2 phút: 7, 2–4 phút: 25/2, 4–6 phút: 5, 6–8 phút: 17/2. Lớn nhất là 2–4 phút."
      },
      {
        "id": "T1-S10",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C2",
        "type": "mcq",
        "stem": "Riêng khoảng từ phút $2$ đến phút $6$, quãng đường tăng thêm bao nhiêu cm?",
        "options": [
          "35",
          "37",
          "36",
          "33"
        ],
        "answer": 0,
        "explanation": "$49 - 14 = 35\\text{ cm}$."
      },
      {
        "id": "T1-S11",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C2",
        "type": "number",
        "stem": "Giả sử tăng tuyến tính giữa hai mốc đầu. Giá trị quãng đường ở chính giữa khoảng đầu là bao nhiêu cm?",
        "answer": 7.0,
        "displayAnswer": "7",
        "tol": 0.0001,
        "explanation": "Trung bình cộng hai mốc đầu: $\\dfrac{0+14}{2} = 7\\text{ cm}$."
      },
      {
        "id": "T1-S12",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C2",
        "type": "number",
        "stem": "Tốc độ trung bình trong khoảng cuối cùng bằng bao nhiêu cm/phút? (nhập phân số tối giản hoặc số thập phân)",
        "answer": 8.5,
        "displayAnswer": "17/2",
        "tol": 0.001,
        "explanation": "$v = \\dfrac{66-49}{8-6} = 17/2\\text{ cm/phút}$."
      },
      {
        "id": "T1-S13",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C2",
        "type": "mcq",
        "stem": "Nếu giữ nguyên tốc độ trung bình của khoảng cuối trong thêm $2$ phút, quãng đường tích lũy sẽ đạt bao nhiêu cm?",
        "options": [
          "82",
          "84",
          "132",
          "83"
        ],
        "answer": 3,
        "explanation": "Trong thêm $2$ phút tăng thêm $17\\text{ cm}$, đạt $66 + 17 = 83\\text{ cm}$."
      },
      {
        "id": "T1-S14",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T1-C2",
        "type": "tf",
        "stem": "Xét những điều có thể suy ra chắc chắn từ bảng mốc đo:",
        "statements": [
          {
            "text": "Tốc độ tức thời chắc chắn không đổi (hằng số) trong từng khoảng.",
            "answer": false
          },
          {
            "text": "Tổng mức tăng của cả bốn khoảng luôn bằng số đọc cuối cùng (tính từ mốc 0).",
            "answer": true
          }
        ],
        "explanation": "a) Sai: các mốc rời rạc không cho biết chuyển động bên trong khoảng. b) Đúng: tổng sai phân trượt $(d_1-d_0)+(d_2-d_1)+(d_3-d_2)+(d_4-d_3) = d_4 - 0$."
      },
      {
        "id": "T1-S15",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T1-C2",
        "type": "number",
        "stem": "Tỉ phần của tổng quãng đường được đi trong **hai khoảng đầu** bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.5909090909090909,
        "displayAnswer": "13/22",
        "tol": 0.001,
        "explanation": "$\\dfrac{39}{66} = 13/22$."
      },
      {
        "id": "T1-S16",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T1-C2",
        "type": "mcq",
        "stem": "Nếu bánh xe quay tại chỗ trên một đoạn trơn, bộ mã hóa chỉ đếm số vòng quay sẽ gặp lỗi gì?",
        "options": [
          "Đo chính xác vận tốc thực",
          "Cộng thêm quãng đường giả dù vật chưa tiến",
          "Tự nhận ra trượt từ số vòng",
          "Tự trừ phần quãng đường cũ"
        ],
        "answer": 1,
        "explanation": "Cảm biến đếm vòng không phân biệt được lăn thật hay trượt quay tại chỗ, nên sẽ cộng dồn quãng đường sai."
      },
      {
        "id": "T1-S17",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C3",
        "type": "number",
        "stem": "Chi phí tăng thêm cho mỗi đơn vị lợi ích tăng khi chuyển từ **L** sang **M** là bao nhiêu? (nhập phân số tối giản hoặc số thập phân)",
        "answer": 0.4,
        "displayAnswer": "2/5",
        "tol": 0.0001,
        "explanation": "$\\dfrac{\\Delta\\text{CP}}{\\Delta\\text{LI}} = \\dfrac{6-4}{26-21} = 2/5$."
      },
      {
        "id": "T1-S18",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C3",
        "type": "mcq",
        "stem": "Với ngân sách chi phí tối đa $6$, cấu hình nào cho lợi ích lớn nhất trong số hợp lệ?",
        "options": [
          "L",
          "M",
          "K",
          "N"
        ],
        "answer": 1,
        "explanation": "Các cấu hình có chi phí $\\le 6$ là: L (21), M (26), K (24). Cao nhất là **M**."
      },
      {
        "id": "T1-S19",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C3",
        "type": "mcq",
        "stem": "Cấu hình nào bị một cấu hình khác vượt trội về lợi ích tại đúng cùng mức chi phí?",
        "options": [
          "L",
          "M",
          "K",
          "N"
        ],
        "answer": 2,
        "explanation": "**K** (24, chi phí 6) bị **M** (26, cùng chi phí 6) trội hoàn toàn."
      },
      {
        "id": "T1-S20",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C3",
        "type": "number",
        "stem": "Nâng từ **M** lên **N**, lợi ích tăng thêm bao nhiêu đơn vị?",
        "answer": 7,
        "displayAnswer": "7",
        "tol": 1e-06,
        "explanation": "$33 - 26 = 7$ đơn vị."
      },
      {
        "id": "T1-S21",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C3",
        "type": "mcq",
        "stem": "Để đạt lợi ích ít nhất $27$, chi phí tối thiểu trong bảng bằng bao nhiêu?",
        "options": [
          "18",
          "9",
          "11",
          "7"
        ],
        "answer": 1,
        "explanation": "Chỉ cấu hình **N** đạt lợi ích $\\ge 27$, với chi phí $9$."
      },
      {
        "id": "T1-S22",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T1-C3",
        "type": "tf",
        "stem": "Đánh giá hai kết luận sau từ bảng:",
        "statements": [
          {
            "text": "Ở trần chi phí 9, cấu hình N cho lợi ích cao nhất.",
            "answer": true
          },
          {
            "text": "L có chi phí thấp nhất nên luôn cho lợi ích cao nhất ở mọi mức trần chi phí.",
            "answer": false
          }
        ],
        "explanation": "a) Đúng. b) Sai: khi trần chi phí tăng lên, các cấu hình khác như M hoặc N cho lợi ích cao hơn hẳn L."
      },
      {
        "id": "T1-S23",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C3",
        "type": "number",
        "stem": "Chạy **L** một lượt và **N** một lượt. Lợi ích trung bình mỗi lượt bằng bao nhiêu?",
        "answer": 27.0,
        "displayAnswer": "27",
        "tol": 0.0001,
        "explanation": "$\\dfrac{21 + 33}{2} = 27$."
      },
      {
        "id": "T1-S24",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T1-C3",
        "type": "mcq",
        "stem": "Để đánh giá công bằng hiệu quả tổng thể của các cấu hình trong thực tế, nguyên tắc nào quan trọng nhất?",
        "options": [
          "Chỉ giữ lại lượt cho kết quả cao nhất",
          "Thử nghiệm cùng điều kiện đầu vào và chỉ tiêu phản ánh toàn bộ phạm vi cần xử lý",
          "Tăng cỡ mẻ riêng cho cấu hình tốt",
          "So sánh theo độ dài tên mã"
        ],
        "answer": 1,
        "explanation": "Đánh giá khoa học đòi hỏi kiểm soát đầu vào đồng nhất (công bằng) và dùng chỉ tiêu bao quát đúng mục tiêu thực tế."
      },
      {
        "id": "T1-S25",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C4",
        "type": "mcq",
        "stem": "Khi **B tắt**, riêng biện pháp thêm gờ dẫn (bật A) làm đáp ứng tăng bao nhiêu?",
        "options": [
          "5",
          "2",
          "1",
          "3"
        ],
        "answer": 3,
        "explanation": "$12 - 9 = 3$."
      },
      {
        "id": "T1-S26",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C4",
        "type": "number",
        "stem": "Nếu hai hiệu ứng riêng chỉ **cộng đơn thuần** với nhau (không tương tác), giá trị dự báo cho ô bật cả A lẫn B là bao nhiêu?",
        "answer": 16,
        "displayAnswer": "16",
        "tol": 1e-06,
        "explanation": "$\\Delta A = 12-9=3$, $\\Delta B = 13-9=4$. Dự báo $= 9 + 3 + 4 = 16$."
      },
      {
        "id": "T1-S27",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C4",
        "type": "number",
        "stem": "Khi **A đang bật**, hiệu ứng của việc bật B (tăng độ nghiêng) là bao nhiêu?",
        "answer": 10,
        "displayAnswer": "10",
        "tol": 1e-06,
        "explanation": "$22 - 12 = 10$."
      },
      {
        "id": "T1-S28",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T1-C4",
        "type": "mcq",
        "stem": "Phép kiểm chứng nào giúp tách riêng tác động thực của hai yếu tố khỏi sai lệch do cách thu gom/đo đạc?",
        "options": [
          "Tăng thời gian riêng cho ô tốt nhất",
          "Đo cả phần chính thu được lẫn phần tồn/thất thoát còn lại trong cùng quy trình",
          "Chỉ đọc lặp lại một ô nhiều lần",
          "Đổi thứ tự ghi chép trong bảng"
        ],
        "answer": 1,
        "explanation": "Đo đủ cả phần thu được lẫn phần còn lại giúp phân biệt tăng hiệu suất tạo ra hay chỉ giảm hao hụt lúc thu."
      },
      {
        "id": "T1-S29",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T1-C4",
        "type": "mcq",
        "stem": "Phần vượt (tương tác cộng hưởng) so với dự báo cộng đơn thuần ở ô bật cả hai bằng bao nhiêu?",
        "options": [
          "5",
          "7",
          "6",
          "8"
        ],
        "answer": 2,
        "explanation": "$22 - 16 = 6$."
      },
      {
        "id": "T1-S30",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T1-C4",
        "type": "number",
        "stem": "Nếu một nửa số lượt dùng (A bật, B tắt) và nửa còn lại dùng (A bật, B bật), giá trị đáp ứng trung bình dự báo là bao nhiêu?",
        "answer": 17.0,
        "displayAnswer": "17",
        "tol": 0.0001,
        "explanation": "$\\dfrac{12 + 22}{2} = 17$."
      },
      {
        "id": "T1-S31",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T1-C4",
        "type": "tf",
        "stem": "Xét hai cách diễn giải bảng $2\\times 2$ trên:",
        "statements": [
          {
            "text": "Chỉ hai ô trên đường chéo (cả hai tắt và cả hai bật) đã đủ tách riêng hiệu ứng của A và B.",
            "answer": false
          },
          {
            "text": "Mức tăng do bật A khác nhau giữa hai cột (khi B tắt và khi B bật).",
            "answer": true
          }
        ],
        "explanation": "a) Sai: thiếu hai ô trung gian không thể tách tác động riêng. b) Đúng: khi B tắt A tăng 3; khi B bật A tăng 9 ≠ 3."
      },
      {
        "id": "T1-S32",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T1-C4",
        "type": "mcq",
        "stem": "Tình huống nào làm suy yếu mạnh nhất việc quy chênh lệch kết quả cho đúng hai biện pháp A và B?",
        "options": [
          "Xáo ngẫu nhiên thứ tự chạy cấu hình",
          "Dùng cùng đơn vị đo cho mọi ô",
          "Đánh mã mẫu ẩn trước khi đọc số",
          "Một nhóm mẫu bị đặt lệch điều kiện môi trường (biến nhiễu)"
        ],
        "answer": 3,
        "explanation": "Ngẫu nhiên hóa, cùng đơn vị và làm mù giúp tăng độ tin cậy; riêng biến nhiễu môi trường làm sai lệch nhân quả."
      },
      {
        "id": "T1-S33",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 1,
        "caseId": "T1-C5",
        "type": "mcq",
        "stem": "Tỉ lệ quan sát thấy dấu hiệu ở mẫu vườn ven đường là bao nhiêu?",
        "options": [
          "3/17",
          "2/17",
          "4/17",
          "0"
        ],
        "answer": 1,
        "explanation": "$\\dfrac{2}{17} = 2/17$."
      },
      {
        "id": "T1-S34",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 1,
        "caseId": "T1-C5",
        "type": "number",
        "stem": "Ước lượng tổng số lá khuyết mép riêng ở **vườn trong sân**.",
        "answer": 70,
        "displayAnswer": "70",
        "tol": 1e-06,
        "explanation": "$119\\cdot\\dfrac{10}{17} = 70$ lá."
      },
      {
        "id": "T1-S35",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 2,
        "caseId": "T1-C5",
        "type": "tf",
        "stem": "Xét cách gộp kết quả từ hai tầng:",
        "statements": [
          {
            "text": "Vì hai tầng cùng kiểm 17 lá nên phải nhận trọng số bằng nhau khi suy rộng cho tổng thể.",
            "answer": false
          },
          {
            "text": "Hai tầng có cùng số đơn vị được kiểm mẫu.",
            "answer": true
          }
        ],
        "explanation": "a) Sai: trọng số suy rộng phải theo **quy mô tầng** (102 vs 119), không theo cỡ mẫu kiểm. b) Đúng: cùng bằng 17."
      },
      {
        "id": "T1-S36",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 2,
        "caseId": "T1-C5",
        "type": "number",
        "stem": "Ước lượng tổng số lá khuyết mép của **cả hai vườn**.",
        "answer": 82,
        "displayAnswer": "82",
        "tol": 1e-06,
        "explanation": "Vườn ven đường: $102\\cdot\\frac{2}{17} = 12$. Vườn trong sân: $70$. Tổng $= 82$ lá."
      },
      {
        "id": "T1-S37",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 2,
        "caseId": "T1-C5",
        "type": "mcq",
        "stem": "Lấy 10 lá trên cùng một cây có hạn chế gì so với lấy 10 lá từ nhiều cây khác nhau?",
        "options": [
          "Tự xác định giống của cả vườn",
          "Luôn cho tỉ lệ chính xác hơn",
          "Ít bao phủ biến động giữa các cây trong vườn",
          "Không thể đếm vết khuyết"
        ],
        "answer": 2,
        "explanation": "10 lá cùng 1 cây có độ tương quan cao, kém đại diện hơn mẫu trải trên nhiều cây."
      },
      {
        "id": "T1-S38",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 2,
        "caseId": "T1-C5",
        "type": "mcq",
        "stem": "Tỉ lệ ước lượng trong toàn bộ tổng thể sau khi xét trọng số quy mô từng tầng bằng bao nhiêu?",
        "options": [
          "83/221",
          "80/221",
          "82/221",
          "6/17"
        ],
        "answer": 2,
        "explanation": "$\\dfrac{82}{102+119} = \\dfrac{82}{221} = 82/221$."
      },
      {
        "id": "T1-S39",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 1,
        "caseId": "T1-C5",
        "type": "number",
        "stem": "Chọn ngẫu nhiên 1 lá trong toàn bộ tổng thể. Xác suất lá đó thuộc vườn ven đường là bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.46153846153846156,
        "displayAnswer": "6/13",
        "tol": 0.0001,
        "explanation": "$\\dfrac{102}{221} = 6/13$."
      },
      {
        "id": "T1-S40",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 2,
        "caseId": "T1-C5",
        "type": "number",
        "stem": "Nếu phát hiện thêm $1$ lá trong mẫu vườn trong sân đạt dấu hiệu (quy mô không đổi), ước lượng tổng tăng bao nhiêu lá?",
        "answer": 7,
        "displayAnswer": "7",
        "tol": 1e-06,
        "explanation": "Mỗi lá trong mẫu vườn trong sân đại diện cho $\\dfrac{119}{17} = 7$ lá."
      }
    ]
  },
  {
    "id": "tsa-02",
    "code": "TSA-02",
    "title": "Đề thi thật TSA-02 · Tăng tốc & Phản biện",
    "subtitle": "Những phút vắng trên bản đồ xe · Gạch cũ · Ma trận nhầm lẫn",
    "desc": "Tập trung tốc độ tính nhanh, phân tích bảng dữ liệu & ma trận chẩn đoán.",
    "parts": [
      {
        "id": "math",
        "section": "toan",
        "label": "Tư duy Toán học",
        "minutes": 60,
        "count": 40,
        "points": 40
      },
      {
        "id": "reading",
        "section": "doc-hieu",
        "label": "Tư duy Đọc hiểu",
        "minutes": 30,
        "count": 20,
        "points": 20
      },
      {
        "id": "science",
        "section": "khoa-hoc",
        "label": "Tư duy Khoa học",
        "minutes": 60,
        "count": 40,
        "points": 40
      }
    ],
    "questions": [
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Hình lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông $9$, $12$ và chiều cao $10$. Tính diện tích toàn phần.",
        "options": [
          "360",
          "936",
          "468",
          "234"
        ],
        "answer": 2,
        "explanation": "Cạnh huyền đáy: $c = \\sqrt{9^2+12^2} = 15$. Diện tích 2 đáy: $2 \\cdot \\frac{1}{2}(9\\cdot 12) = 108$. Diện tích xung quanh: $(9+12+15)\\cdot 10 = 360$. Tổng diện tích toàn phần $= 108 + 360 = 468$. Bẫy phổ biến là quên cộng 2 mặt đáy.",
        "section": "toan",
        "id": "T2-M01"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "number",
        "stem": "Đồ thị hàm số $y = x^3 - 18x^2 + 5x + 2$ có điểm uốn $I$. Tính tung độ của $I$.",
        "answer": -400,
        "displayAnswer": "-400",
        "tol": 1e-06,
        "explanation": "$y' = 3x^2 - 36x + 5$, $y'' = 6x - 36 = 0 \\Rightarrow x_I = 6$. Thay vào $y$ được $y_I = -400$.",
        "section": "toan",
        "id": "T2-M02"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Hình chóp có thể tích $686\\text{ cm}^3$. Cắt chóp bằng mặt phẳng song song đáy, cách đỉnh $\\dfrac{5}{7}$ chiều cao. Phần còn lại sát đáy có thể tích bao nhiêu $\\text{cm}^3$?",
        "options": [
          "250",
          "436",
          "196",
          "872"
        ],
        "answer": 1,
        "explanation": "Phần chóp nhỏ ở đỉnh đồng dạng tỉ lệ $k = \\frac{5}{7}$, nên có thể tích $V_{\\text{trên}} = 686\\cdot \\left(\\frac{5}{7}\\right)^3 = 250$. Thể tích phần còn lại sát đáy $= 686 - 250 = 436\\text{ cm}^3$.",
        "section": "toan",
        "id": "T2-M03"
      },
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Trong $Oxyz$, mặt phẳng qua $A(3; -2; 5)$ nhận vectơ $(4; 1; -2)$ làm pháp tuyến. Viết phương trình dạng $4x + 1y - 2z = D$. Tìm $D$.",
        "options": [
          "0",
          "2",
          "-2",
          "4"
        ],
        "answer": 0,
        "explanation": "Thay tọa độ $A$ vào vế trái: $D = (4)(3) + (1)(-2) + (-2)(5) = 0$.",
        "section": "toan",
        "id": "T2-M04"
      },
      {
        "moduleId": "t02",
        "difficulty": 2,
        "type": "number",
        "stem": "Cho $f'(x) = (x - 4)(x - 10)$. Đồ thị $f$ đi xuống giữa hai điểm cực trị. Độ giảm $f(4) - f(10)$ bằng bao nhiêu? (nhập phân số tối giản nếu có)",
        "answer": 36.0,
        "displayAnswer": "36",
        "tol": 0.001,
        "explanation": "$f(4) - f(10) = -\\int_{4}^{10} (x-4)(x-10)\\,dx = \\dfrac{(10-4)^3}{6} = \\dfrac{216}{6} = 36$.",
        "section": "toan",
        "id": "T2-M05"
      },
      {
        "moduleId": "t06",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Gieo hai xúc xắc cân đối, mỗi con có các mặt từ $1$ đến $10$. Biết tổng hai mặt bằng $11$, xác suất hai mặt hơn kém nhau đúng $7$ đơn vị là bao nhiêu?",
        "options": [
          "1/50",
          "1/5",
          "3/10",
          "1/10"
        ],
        "answer": 1,
        "explanation": "Không gian mẫu thu hẹp (tổng $= 11$) có $10$ cặp kết quả đồng khả năng. Các cặp thỏa $|a-b| = 7$ là: (2,9), (9,2) ($2$ cặp). Vậy xác suất $= \\dfrac{2}{10} = 1/5$.",
        "section": "toan",
        "id": "T2-M06"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "number",
        "stem": "Đường thẳng $y = 4x + 5$ cắt parabol $y = x^2 - 14x + 77$ tại hai điểm phân biệt. Tính độ dài hình chiếu của đoạn nối hai giao điểm lên trục $Ox$.",
        "answer": 6,
        "displayAnswer": "6",
        "tol": 1e-06,
        "explanation": "Hoành độ giao điểm thỏa $x^2 - 18x + 72 = 0 \\Rightarrow x = 6$ hoặc $x = 12$. Độ dài hình chiếu lên $Ox$ là $|12 - 6| = 6$.",
        "section": "toan",
        "id": "T2-M07"
      },
      {
        "moduleId": "t03",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Hai đồ thị $y = 9x$ và $y = x^2$ tạo thành một miền kín. Tính diện tích miền đó.",
        "options": [
          "243",
          "243/4",
          "243/2",
          "729/2"
        ],
        "answer": 2,
        "explanation": "Hoành độ giao điểm: $x^2 = 9x \\Rightarrow x = 0$ hoặc $x = 9$. Diện tích $S = \\int_0^{9} (9x - x^2)\\,dx = \\dfrac{9^3}{6} = 243/2$.",
        "section": "toan",
        "id": "T2-M08"
      },
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Tam giác $ABC$ có $AB = 10$, $AC = 15$, $BC = 20$. Phân giác trong từ $A$ gặp $BC$ tại $D$. Tính $BD$.",
        "options": [
          "8",
          "12",
          "25/3",
          "10"
        ],
        "answer": 0,
        "explanation": "Theo tính chất đường phân giác: $\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{10}{15} \\Rightarrow BD = BC \\cdot \\frac{AB}{AB+AC} = 20 \\cdot \\frac{10}{25} = 8$.",
        "section": "toan",
        "id": "T2-M09"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "tf",
        "stem": "Một mẫu dữ liệu được thống kê trong bảng tần số dưới đây. Xét tính Đúng/Sai của hai mệnh đề:",
        "table": {
          "headers": [
            "Giá trị",
            "10",
            "13",
            "14",
            "22"
          ],
          "rows": [
            [
              "Tần số",
              "5",
              "8",
              "9",
              "6"
            ]
          ]
        },
        "statements": [
          {
            "text": "Cỡ mẫu bằng 28 và khoảng biến thiên bằng 12.",
            "answer": true
          },
          {
            "text": "Mốt của mẫu dữ liệu bằng 10 (và trung bình bằng 110/7).",
            "answer": false
          }
        ],
        "explanation": "a) Đúng: cỡ mẫu $N = 5+8+9+6 = 28$, khoảng biến thiên $= 22 - 10 = 12$. b) Sai: mốt là giá trị có tần số lớn nhất (9), tức bằng **14** (không phải 10); trung bình đúng là $103/7$.",
        "section": "toan",
        "id": "T2-M10"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "number",
        "stem": "Một bản đồ tỉ lệ $1 : 5000$ thể hiện khu đất hình chữ nhật $8\\text{ cm} \\times 4\\text{ cm}$. Diện tích thực bằng bao nhiêu $\\text{m}^2$?",
        "answer": 80000,
        "displayAnswer": "80000",
        "tol": 1e-06,
        "explanation": "Chiều dài thực $= 8\\cdot 5000\\text{ cm} = 400\\text{ m}$; chiều rộng thực $= 4\\cdot 5000\\text{ cm} = 200\\text{ m}$. Diện tích $= 80000\\text{ m}^2$ (lưu ý phải nhân với $k^2$, không phải $k$).",
        "section": "toan",
        "id": "T2-M11"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Đi quãng đường $60\\text{ km}$ với tốc độ $20\\text{ km/h}$ rồi quay về theo đường cũ với tốc độ $30\\text{ km/h}$. Tốc độ trung bình cả chuyến bằng bao nhiêu $\\text{km/h}$?",
        "options": [
          "25",
          "12",
          "24",
          "50"
        ],
        "answer": 2,
        "explanation": "Tổng quãng đường $= 120\\text{ km}$, tổng thời gian $= \\frac{60}{20} + \\frac{60}{30}$. Do đó $v_{\\text{tb}} = \\dfrac{2\\cdot 20\\cdot 30}{20+30} = 24\\text{ km/h}$ (luôn nhỏ hơn trung bình cộng $25$).",
        "section": "toan",
        "id": "T2-M12"
      },
      {
        "moduleId": "t05",
        "difficulty": 1,
        "type": "number",
        "stem": "Cho dãy số $u_1 = 3$, $u_{n+1} = 3u_n + 5$. Tìm $u_4$.",
        "answer": 146,
        "displayAnswer": "146",
        "tol": 1e-06,
        "explanation": "Tính lần lượt: $u_1 = 3$, $u_2 = 14$, $u_3 = 47$, $u_4 = 146$.",
        "section": "toan",
        "id": "T2-M13"
      },
      {
        "moduleId": "t05",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Biết $2^u = 2^{10}$ và $2^v = 2^{2}$. Tính $\\log_{2}\\!\\left(\\dfrac{2^u \\cdot 2^{2v}}{2^{6}}\\right)$.",
        "options": [
          "8",
          "6",
          "20",
          "10"
        ],
        "answer": 0,
        "explanation": "Ta có $u = 10, v = 2$. Biểu thức $= u + 2v - 6 = 10 + 2\\cdot 2 - 6 = 8$.",
        "section": "toan",
        "id": "T2-M14"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Đồ thị $y = \\dfrac{7x - 5}{x + 2}$ có tâm đối xứng $I$. Tính tổng hai tọa độ của $I$.",
        "options": [
          "10",
          "5",
          "9",
          "7"
        ],
        "answer": 1,
        "explanation": "Tiệm cận đứng $x = -2$, tiệm cận ngang $y = 7$. Tâm đối xứng $I(-2; 7)$ nên tổng hai tọa độ $= -2 + 7 = 5$.",
        "section": "toan",
        "id": "T2-M15"
      },
      {
        "moduleId": "t01",
        "difficulty": 2,
        "type": "number",
        "stem": "Tính số dư của $7^{50}$ khi chia cho $11$.",
        "answer": 1,
        "displayAnswer": "1",
        "tol": 1e-06,
        "explanation": "Theo định lý Fermat nhỏ, vì $11$ nguyên tố và $\\gcd(7,11)=1$, nên $7^{10} \\equiv 1 \\pmod{11}$. Rút gọn số mũ: $50 \\bmod 10 = 0$, suy ra $7^{50} \\equiv 7^{0} \\equiv 1 \\pmod{11}$.",
        "section": "toan",
        "id": "T2-M16"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Hai đèn nháy lần lượt sau mỗi $12$ giây và $18$ giây. Chúng cùng nháy lúc $t = 0$. Từ **sau** lúc $t = 0$ đến hết giây thứ $216$, có bao nhiêu lần cả hai cùng nháy?",
        "options": [
          "7",
          "5",
          "6",
          "18"
        ],
        "answer": 2,
        "explanation": "$\\operatorname{BCNN}(12, 18) = 36$ giây. Số bội dương không vượt quá $216$ là $\\lfloor 216/36 \\rfloor = 6$ lần.",
        "section": "toan",
        "id": "T2-M17"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "number",
        "stem": "Có bao nhiêu chuỗi độ dài $4$ lập từ bảng chữ cái gồm $6$ ký hiệu sao cho hai vị trí liên tiếp luôn khác nhau?",
        "answer": 750,
        "displayAnswer": "750",
        "tol": 1e-06,
        "explanation": "Vị trí 1 có $6$ cách chọn; mỗi vị trí tiếp theo khác ký tự liền trước nên có $5$ cách. Tổng $= 6 \\cdot 5^{3} = 750$.",
        "section": "toan",
        "id": "T2-M18"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Một tấm bìa hình thang có hai đáy dài $22\\text{ cm}$ và $10\\text{ cm}$, chiều cao $8\\text{ cm}$. Cắt song song hai đáy ở chính giữa chiều cao. Diện tích phần sát đáy dài bằng bao nhiêu $\\text{cm}^2$?",
        "answer": 76.0,
        "displayAnswer": "76",
        "tol": 0.001,
        "explanation": "Đường trung bình dài $\\frac{22+10}{2} = 16\\text{ cm}$, chiều cao phần dưới $= 4\\text{ cm}$. Diện tích $= \\frac{1}{2}(16+22)\\cdot 4 = 76\\text{ cm}^2$.",
        "section": "toan",
        "id": "T2-M19"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Trong mặt phẳng tọa độ, đường tròn tâm $I(2; -1)$ đi qua $M(5; 3)$. Tính bình phương độ dài tiếp tuyến kẻ từ $P(10; 5)$ tới đường tròn.",
        "options": [
          "75",
          "76",
          "74",
          "77"
        ],
        "answer": 0,
        "explanation": "$R^2 = IM^2 = 25$; $PI^2 = 100$. Theo định lý Pitago: $PT^2 = PI^2 - R^2 = 100 - 25 = 75$.",
        "section": "toan",
        "id": "T2-M20"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "number",
        "stem": "Chọn ngẫu nhiên hai số phân biệt từ $1$ đến $15$. Xác suất để tổng hai số là số lẻ bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.5333333333333333,
        "displayAnswer": "8/15",
        "tol": 0.001,
        "explanation": "Từ $1$ đến $15$ có $8$ số lẻ và $7$ số chẵn. Tổng lẻ khi chọn $1$ lẻ và $1$ chẵn: $P = \\dfrac{8\\cdot 7}{C_{15}^2} = \\dfrac{56}{105} = 8/15$.",
        "section": "toan",
        "id": "T2-M21"
      },
      {
        "moduleId": "t03",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Một xe chuyển động với vận tốc có dấu $v(t) = 12(t - 4)\\text{ m/s}$. Trong khoảng thời gian từ $0$ đến $6$ giây, xe đi được tổng quãng đường bao nhiêu mét?",
        "options": [
          "72",
          "60",
          "240",
          "120"
        ],
        "answer": 3,
        "explanation": "$v(t)$ đổi dấu tại $t = 4\\text{ s}$. Tổng quãng đường $= \\int_0^{6} |12(t-4)|\\,dt = 120\\text{ m}$ (trong khi độ dời $\\int_0^{6} v(t)\\,dt$ chỉ bằng $-72\\text{ m}$).",
        "section": "toan",
        "id": "T2-M22"
      },
      {
        "moduleId": "t06",
        "difficulty": 2,
        "type": "number",
        "stem": "Trên lưới tọa độ, chỉ được bước sang phải hoặc lên trên một đơn vị. Từ $(0,0)$ đến $(13,5)$, có bao nhiêu đường đi qua $(11,2)$?",
        "answer": 780,
        "displayAnswer": "780",
        "tol": 1e-06,
        "explanation": "Chặng 1 $(0,0)\\to(11,2)$: $C_{13}^{11} = 78$ đường. Chặng 2 $(11,2)\\to(13,5)$: $C_{5}^{2} = 10$ đường. Tổng $= 780$.",
        "section": "toan",
        "id": "T2-M23"
      },
      {
        "moduleId": "t01",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Số $7^{10} \\cdot 11^{6}$ có bao nhiêu ước dương là số chính phương?",
        "options": [
          "77",
          "27",
          "24",
          "22"
        ],
        "answer": 2,
        "explanation": "Ước chính phương phải có tất cả số mũ chẵn: số mũ của $7$ có $6$ cách ($0,2,\\dots,10$); số mũ của $11$ có $4$ cách ($0,2,\\dots,6$). Tổng: $24$ ước.",
        "section": "toan",
        "id": "T2-M24"
      },
      {
        "moduleId": "t03",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Tìm giá trị trung bình của hàm số $f(x) = 12x^2 + 6x + 4$ trên đoạn $[0; 3]$.",
        "options": [
          "50",
          "49",
          "48",
          "147"
        ],
        "answer": 1,
        "explanation": "$f_{\\text{tb}} = \\dfrac{1}{3}\\int_0^{3} (12x^2 + 6x + 4)\\,dx = 49$.",
        "section": "toan",
        "id": "T2-M25"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "number",
        "stem": "Một trò chơi cộng $20$ điểm khi rút được thẻ vàng, trừ $4$ điểm khi rút thẻ khác. Có $5$ thẻ vàng trong $12$ thẻ đồng khả năng. Điểm kỳ vọng cho một lượt bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 6.0,
        "displayAnswer": "6",
        "tol": 0.001,
        "explanation": "$E(X) = 20\\cdot\\frac{5}{12} + (-4)\\cdot\\frac{7}{12} = \\frac{72}{12} = 6$.",
        "section": "toan",
        "id": "T2-M26"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Trong đoạn $[1; 15]$, có bao nhiêu nghiệm nguyên của bất phương trình $(x - 6)(x - 12) \\le 0$?",
        "options": [
          "6",
          "8",
          "9",
          "7"
        ],
        "answer": 3,
        "explanation": "Tập nghiệm là $[6; 12]$. Giao với $[1; 15]$ là $[6; 12]$, có $12 - 6 + 1 = 7$ nghiệm nguyên.",
        "section": "toan",
        "id": "T2-M27"
      },
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "number",
        "stem": "Một hình quạt có bán kính $12\\text{ cm}$ và góc ở tâm $60^\\circ$. Diện tích hình quạt bằng bao nhiêu lần $\\pi\\text{ cm}^2$? (nhập phân số tối giản)",
        "answer": 24.0,
        "displayAnswer": "24",
        "tol": 0.001,
        "explanation": "$S = \\dfrac{60}{360}\\pi R^2 = \\dfrac{60}{360}\\cdot 12^2\\pi = 24\\pi\\text{ cm}^2$.",
        "section": "toan",
        "id": "T2-M28"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Hình thang có hai đáy dài $10\\text{ cm}$ và $25\\text{ cm}$. Đường thẳng song song hai đáy nằm ở $\\dfrac{3}{5}$ chiều cao tính từ đáy nhỏ. Đoạn chắn giữa hai cạnh bên dài bao nhiêu $\\text{cm}$?",
        "answer": 19.0,
        "displayAnswer": "19",
        "tol": 0.001,
        "explanation": "$\\ell = 10 + \\dfrac{3}{5}(25 - 10) = 19\\text{ cm}$.",
        "section": "toan",
        "id": "T2-M29"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Kho bắt đầu với $120$ kiện hàng, mỗi ngày nhận thêm $5$ kiện và giao đi $12$ kiện. Sau bao nhiêu ngày trọn vẹn lượng hàng cuối ngày **lần đầu** nhỏ hơn $100$ kiện?",
        "options": [
          "4",
          "2",
          "5",
          "3"
        ],
        "answer": 3,
        "explanation": "Mỗi ngày kho giảm ròng $7$ kiện. Sau $3$ ngày lượng hàng là $120 - 3\\cdot 7 = 99 < 100$ (sau $2$ ngày là $106 \\ge 100$).",
        "section": "toan",
        "id": "T2-M30"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "number",
        "stem": "Cần bớt đi ít nhất bao nhiêu đơn vị khỏi số $300$ để số còn lại là một số chính phương?",
        "answer": 11,
        "displayAnswer": "11",
        "tol": 1e-06,
        "explanation": "Số chính phương lớn nhất không vượt quá $300$ là $17^2 = 289$. Vậy cần bớt ít nhất $300 - 289 = 11$.",
        "section": "toan",
        "id": "T2-M31"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Một mẫu dữ liệu có phương sai bằng $8$. Mỗi giá trị $x$ được chuyển thành $5x + 7$. Phương sai của mẫu mới là bao nhiêu?",
        "options": [
          "40",
          "207",
          "200",
          "199"
        ],
        "answer": 2,
        "explanation": "Phép tịnh tiến $(+7)$ không làm thay đổi độ phân tán, còn hệ số $5$ làm phương sai nhân với $5^2$: $s_y^2 = 5^2 \\cdot 8 = 200$.",
        "section": "toan",
        "id": "T2-M32"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Một hình trụ kín cao $10\\text{ cm}$, bán kính đáy $6\\text{ cm}$. Tăng bán kính thêm $3\\text{ cm}$ và giữ nguyên chiều cao. Diện tích toàn phần tăng thêm bao nhiêu lần $\\pi\\text{ cm}^2$?",
        "answer": 150,
        "displayAnswer": "150",
        "tol": 1e-06,
        "explanation": "$S_{\\text{tp}} = 2\\pi R(R+h)$. Tăng thêm $= 2[9(19) - 6(16)]\\pi = 150\\pi\\text{ cm}^2$.",
        "section": "toan",
        "id": "T2-M33"
      },
      {
        "moduleId": "t05",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Cho cấp số nhân $(u_n)$ có $u_1 = 2$ và công bội $q = -3$. Tính tổng $6$ số hạng đầu tiên $S_{6}$.",
        "options": [
          "364",
          "-362",
          "-364",
          "-366"
        ],
        "answer": 2,
        "explanation": "$S_{6} = u_1\\dfrac{q^{6} - 1}{q - 1} = (2)\\cdot\\dfrac{(-3)^{6} - 1}{-3 - 1} = -364$.",
        "section": "toan",
        "id": "T2-M34"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Tìm tập xác định của hàm số $y = 2\\sqrt{x} + \\log(5 - x)$.",
        "options": [
          "[0; 5)",
          "(0; 5)",
          "[0; +∞)",
          "(-∞; 5)"
        ],
        "answer": 0,
        "explanation": "Điều kiện xác định gồm $x \\ge 0$ (căn bậc hai) và $5 - x > 0 \\Leftrightarrow x < 5$ (lôgarit). Giao lại được $[0; 5)$.",
        "section": "toan",
        "id": "T2-M35"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Trong $Oxyz$, cho hai mặt phẳng $(P): x + y - 3 = 0$ và $(Q): y + z - 2 = 0$. Góc giữa $(P)$ và $(Q)$ bằng bao nhiêu độ?",
        "answer": 60,
        "displayAnswer": "60",
        "tol": 1e-06,
        "explanation": "$\\cos\\varphi = \\dfrac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{|\\vec{n}_P|\\,|\\vec{n}_Q|} = \\dfrac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow \\varphi = 60^\\circ$.",
        "section": "toan",
        "id": "T2-M36"
      },
      {
        "moduleId": "t03",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Biết $\\int_a^b f(x)\\,dx = 8$ và $\\int_a^b g(x)\\,dx = 3$. Giá trị của $\\int_a^b [4f(x) - 2g(x)]\\,dx$ bằng bao nhiêu?",
        "options": [
          "26",
          "-26",
          "38",
          "31"
        ],
        "answer": 0,
        "explanation": "Áp dụng tính chất tuyến tính: $4\\cdot 8 - 2\\cdot 3 = 32 - 6 = 26$.",
        "section": "toan",
        "id": "T2-M37"
      },
      {
        "moduleId": "t05",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Nếu $\\sin x + \\cos x = 1/3$ thì $\\sin 2x$ bằng bao nhiêu?",
        "options": [
          "8/9",
          "-8/9",
          "1/9",
          "-4/9"
        ],
        "answer": 1,
        "explanation": "Bình phương hai vế: $(\\sin x + \\cos x)^2 = 1 + \\sin 2x = \\left(1/3\\right)^2 = 1/9$. Do đó $\\sin 2x = 1/9 - 1 = -8/9$.",
        "section": "toan",
        "id": "T2-M38"
      },
      {
        "moduleId": "t06",
        "difficulty": 3,
        "type": "drag",
        "stem": "Giỏ A chứa $3$ bi trắng và $2$ bi đen; giỏ B chứa $1$ bi trắng và $4$ bi đen. Chọn ngẫu nhiên một giỏ rồi lấy $1$ bi, biết bi lấy ra là **bi trắng**. Kéo giá trị đúng vào hai ô trống:",
        "bank": [
          "3/4",
          "1/4",
          "3/5",
          "1/5"
        ],
        "blanks": [
          {
            "label": "(1) Xác suất bi lấy từ giỏ A:",
            "answer": "3/4"
          },
          {
            "label": "(2) Xác suất bi lấy từ giỏ B:",
            "answer": "1/4"
          }
        ],
        "explanation": "Theo Bayes: $P(W\\mid A) = 3/5$, $P(W\\mid B) = 1/5$. Do đó $P(A\\mid W) = \\dfrac{3/5}{3/5+1/5} = 3/4$ và $P(B\\mid W) = 1/4$.",
        "section": "toan",
        "id": "T2-M39"
      },
      {
        "moduleId": "t06",
        "difficulty": 2,
        "type": "number",
        "stem": "Trong một lưới ô vuông kích thước $6 \\times 6$, có tất cả bao nhiêu hình vuông (mọi kích thước từ $1\\times 1$ đến $6\\times 6$)?",
        "answer": 91,
        "displayAnswer": "91",
        "tol": 1e-06,
        "explanation": "Số hình vuông cạnh $k$ trong lưới $n\\times n$ là $(n-k+1)^2$. Tổng $= 1^2 + 2^2 + 3^2 + 4^2 + 5^2 + 6^2 = \\dfrac{6(6+1)(13)}{6} = 91$.",
        "section": "toan",
        "id": "T2-M40"
      },
      {
        "id": "T2-R01",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T2-P1",
        "type": "mcq",
        "stem": "Vì sao thời gian chiều mưa tăng gấp đôi dù quãng đường không đổi?",
        "options": [
          "Cầu dài hơn khi trời mưa",
          "Vận tốc thực tế sụt mạnh so với khung giờ thông thoáng",
          "Ứng dụng cố tình cộng thêm 20 phút",
          "Tuyến số 8 đổi sang lộ trình khác"
        ],
        "answer": 1,
        "explanation": "Đoạn [2]: quãng đường vẫn chính xác, chỉ có vận tốc thực tế giảm khi mưa lớn."
      },
      {
        "id": "T2-R02",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T2-P1",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “hiển thị kèm ……… thay vì một con số duy nhất”.",
        "answer": [
          "dải dao động"
        ],
        "explanation": "Đoạn [4]: “hiển thị kèm dải dao động thay vì một con số duy nhất.”"
      },
      {
        "id": "T2-R03",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T2-P1",
        "type": "mcq",
        "stem": "An và nhà vận hành cùng hướng tới mục tiêu nào?",
        "options": [
          "Xóa bỏ hoàn toàn ứng dụng bản đồ",
          "Làm dự báo thời gian phản ánh sát hơn điều kiện giao thông",
          "Giữ nguyên một con số cố định quanh năm",
          "Đóng cửa tuyến số 8 ngày mưa"
        ],
        "answer": 1,
        "explanation": "Cả nhà vận hành (đoạn [3]) và An (đoạn [4]) đều tìm cách cải thiện thông tin thời gian dự báo theo điều kiện thực."
      },
      {
        "id": "T2-R04",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T2-P1",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: nêu giới hạn với sự cố đột xuất? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "3",
          "đoạn 3",
          "[3]"
        ],
        "explanation": "Đoạn [3] chỉ ra số liệu lịch sử không đoán được tai nạn bất ngờ chắn làn."
      },
      {
        "id": "T2-R05",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T2-P1",
        "type": "mcq",
        "stem": "Hạn chế của biểu đồ trung bình các tuần mưa trước là gì?",
        "options": [
          "Không đo được quãng đường",
          "Không dự đoán được sự cố đơn lẻ bất ngờ",
          "Chỉ chạy được vào ban đêm",
          "Làm mất tên bến xe"
        ],
        "answer": 1,
        "explanation": "Đoạn [3]: “số liệu trung bình các tuần trước vẫn không đoán trước được sự cố đơn lẻ”."
      },
      {
        "id": "T2-R06",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T2-P1",
        "type": "drag",
        "stem": "Dựa vào văn bản “Những phút vắng trên bản đồ xe”, ghép mỗi đoạn văn với mô tả chức năng phù hợp nhất:",
        "bank": [
          "Ghi nhận chênh lệch thực tế",
          "Làm rõ giả định trung bình",
          "Nêu giới hạn với sự cố đột xuất",
          "Đề xuất hiển thị dải dao động"
        ],
        "blanks": [
          {
            "label": "(1) Đoạn [2]:",
            "answer": "Làm rõ giả định trung bình"
          },
          {
            "label": "(2) Đoạn [1]:",
            "answer": "Ghi nhận chênh lệch thực tế"
          }
        ],
        "explanation": "Đoạn [1]: Ghi nhận chênh lệch thực tế. Đoạn [2]: Làm rõ giả định trung bình. Đoạn [3]: Nêu giới hạn với sự cố đột xuất. Đoạn [4]: Đề xuất hiển thị dải dao động."
      },
      {
        "id": "T2-R07",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T2-P1",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “được lấy từ mức trung bình của khung giờ ………”.",
        "answer": [
          "thông thoáng"
        ],
        "explanation": "Đoạn [2]: “mức trung bình của khung giờ thông thoáng.”"
      },
      {
        "id": "T2-R08",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T2-P1",
        "type": "mcq",
        "stem": "Dữ liệu nào cần thêm để kiểm chứng trực tiếp nguyên nhân chuyến xe bị chậm?",
        "options": [
          "Màu áo mưa của hành khách",
          "Số lượng trạm dừng trên giấy",
          "Dữ liệu lưu lượng tức thời đối chiếu lịch sử",
          "Chiều cao của cây cầu"
        ],
        "answer": 2,
        "explanation": "Đoạn [4]: “Chỉ khi đối chiếu dữ liệu lưu lượng tức thời với lịch sử mới đánh giá đúng nguyên nhân chậm chuyến.”"
      },
      {
        "id": "T2-R09",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T2-P1",
        "type": "tf",
        "stem": "Đối chiếu hai nhận định sau với thông tin trực tiếp trong văn bản “Những phút vắng trên bản đồ xe”:",
        "statements": [
          {
            "text": "Ứng dụng đã ghi sai quãng đường qua cầu trên bản đồ.",
            "answer": false
          },
          {
            "text": "An đề xuất hiển thị kèm dải dao động thay vì một con số duy nhất.",
            "answer": true
          }
        ],
        "explanation": "a) Sai (đoạn [2]: quãng đường vẫn chính xác). b) Đúng (đoạn [4])."
      },
      {
        "id": "T2-R10",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T2-P1",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: làm rõ giả định trung bình? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "2",
          "đoạn 2",
          "[2]"
        ],
        "explanation": "Đoạn [2] giải thích con số ước lượng dựa trên mức trung bình khung giờ thông thoáng."
      },
      {
        "id": "T2-R11",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T2-P2",
        "type": "mcq",
        "stem": "Vì sao không thể dùng năm trên viên gạch làm năm xây ngôi nhà?",
        "options": [
          "Chữ khắc trên gạch luôn bị xóa mờ",
          "Gạch cũ có thể được tái sử dụng cho lần xây muộn hơn",
          "Gạch năm 1890 nhẹ hơn gạch mới",
          "Không ai còn nhớ kích thước viên gạch"
        ],
        "answer": 1,
        "explanation": "Đoạn [2]: gạch tốt thường được tái sử dụng qua nhiều đời nên mốc vật liệu khác mốc xây tường."
      },
      {
        "id": "T2-R12",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T2-P2",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “Niên hiệu giúp định một mốc cho ………, còn việc xây tường hiện tại là sự kiện khác”.",
        "answer": [
          "vật liệu"
        ],
        "explanation": "Đoạn [2]: “Niên hiệu giúp định một mốc cho vật liệu...”."
      },
      {
        "id": "T2-R13",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T2-P2",
        "type": "mcq",
        "stem": "Cách chú thích nào được nhóm bảo tồn thống nhất?",
        "options": [
          "Ghi riêng mốc vật liệu và giai đoạn dựng nhà",
          "Lấy năm sớm nhất cho mọi bộ phận",
          "Bỏ hết niên đại vì có lớp vữa mới",
          "Chọn năm in ảnh làm năm đúc gạch"
        ],
        "answer": 0,
        "explanation": "Đoạn [4]: ghi riêng mốc sản xuất gạch và giai đoạn dựng hoặc sửa nhà."
      },
      {
        "id": "T2-R14",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T2-P2",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: tách nhiều mốc thời gian? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "2",
          "đoạn 2",
          "[2]"
        ],
        "explanation": "Đoạn [2] phân tách mốc sản xuất vật liệu với sự kiện xây tường."
      },
      {
        "id": "T2-R15",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T2-P2",
        "type": "mcq",
        "stem": "Vì sao vẫn phải đối chiếu giữa sổ mua gỗ và tấm ảnh mờ?",
        "options": [
          "Ảnh không bao giờ chụp được cột gỗ",
          "Gỗ và gạch có cùng khối lượng riêng",
          "Có thể gỗ và ảnh thuộc hai lần xây dựng khác nhau",
          "Sổ mua gỗ không viết bằng số"
        ],
        "answer": 2,
        "explanation": "Đoạn [3]: không có ký hiệu trùng khớp chứng minh gỗ trong sổ đúng là phần cột trong ảnh."
      },
      {
        "id": "T2-R16",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T2-P2",
        "type": "drag",
        "stem": "Dựa vào văn bản “Gạch cũ trong ngôi nhà mới”, ghép mỗi đoạn văn với mô tả chức năng phù hợp nhất:",
        "bank": [
          "Đưa ra lời định niên đại ban đầu",
          "Tách nhiều mốc thời gian",
          "Nêu độ bất định của chứng từ phụ",
          "Đề xuất cách chú thích tách lớp"
        ],
        "blanks": [
          {
            "label": "(1) Đoạn [2]:",
            "answer": "Tách nhiều mốc thời gian"
          },
          {
            "label": "(2) Đoạn [1]:",
            "answer": "Đưa ra lời định niên đại ban đầu"
          }
        ],
        "explanation": "Đoạn [1]: Đưa ra lời định niên đại ban đầu. Đoạn [2]: Tách nhiều mốc thời gian. Đoạn [3]: Nêu độ bất định của chứng từ phụ. Đoạn [4]: Đề xuất cách chú thích tách lớp."
      },
      {
        "id": "T2-R17",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T2-P2",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “phân tích kỹ thuật ……… và đối chiếu hồ sơ đầy đủ”.",
        "answer": [
          "nối mộng"
        ],
        "explanation": "Đoạn [4]: “Chỉ khi phân tích kỹ thuật nối mộng và đối chiếu hồ sơ đầy đủ...”."
      },
      {
        "id": "T2-R18",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T2-P2",
        "type": "mcq",
        "stem": "Yếu tố nào giúp củng cố trực tiếp nhất việc chốt niên đại công trình?",
        "options": [
          "Ý kiến phỏng đoán của một khách tham quan",
          "Phân tích kỹ thuật nối mộng kết hợp hồ sơ đầy đủ",
          "Số lượng gạch bị vỡ trong vườn",
          "Màu sơn tường bên ngoài"
        ],
        "answer": 1,
        "explanation": "Đoạn [4] nêu rõ điều kiện để chốt niên đại công trình."
      },
      {
        "id": "T2-R19",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T2-P2",
        "type": "tf",
        "stem": "Đối chiếu hai nhận định sau với thông tin trực tiếp trong văn bản “Gạch cũ trong ngôi nhà mới”:",
        "statements": [
          {
            "text": "Việc sản xuất gạch và việc dùng gạch xây tường có thể diễn ra ở hai thời điểm khác nhau.",
            "answer": true
          },
          {
            "text": "Sổ mua gỗ năm 1920 tự nó chứng minh chắc chắn đó là gỗ trong tấm ảnh.",
            "answer": false
          }
        ],
        "explanation": "a) Đúng (đoạn [2]). b) Sai (đoạn [3]: chưa có ký hiệu trùng khớp)."
      },
      {
        "id": "T2-R20",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T2-P2",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: đưa ra lời định niên đại ban đầu? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "1",
          "đoạn 1",
          "[1]"
        ],
        "explanation": "Đoạn [1] ghi nhận vị khách kết luận vội theo niên hiệu trên viên gạch."
      },
      {
        "id": "T2-S01",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C1",
        "type": "number",
        "stem": "Nội suy giá trị $y$ tại $x = 27$.",
        "answer": 89,
        "displayAnswer": "89",
        "tol": 1e-06,
        "explanation": "Độ dốc $m = \\dfrac{62-8}{18-0} = 3$, tung độ gốc $n = 8$. Vậy $y(27) = 3\\cdot 27 + 8 = 89$."
      },
      {
        "id": "T2-S02",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C1",
        "type": "mcq",
        "stem": "Khi $x = 0$, giá trị nền của $y$ bằng bao nhiêu?",
        "options": [
          "8",
          "0",
          "3",
          "11"
        ],
        "answer": 0,
        "explanation": "Đọc trực tiếp tại cột $x = 0$ trong bảng chuẩn: $n = 8$."
      },
      {
        "id": "T2-S03",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C1",
        "type": "mcq",
        "stem": "Một mẫu mới cho số chỉ $y = 146$. Ước lượng $x$ của mẫu.",
        "options": [
          "47",
          "45",
          "46",
          "23"
        ],
        "answer": 2,
        "explanation": "Giải $3x + 8 = 146 \\Rightarrow x = \\dfrac{146 - 8}{3} = 46$."
      },
      {
        "id": "T2-S04",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C1",
        "type": "number",
        "stem": "Nếu $x$ tăng $1$ đơn vị thì chỉ số $y$ tăng bao nhiêu?",
        "answer": 3,
        "displayAnswer": "3",
        "tol": 1e-06,
        "explanation": "Mức tăng $y$ trên một đơn vị $x$ chính là hệ số góc $m = 3$."
      },
      {
        "id": "T2-S05",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T2-C1",
        "type": "mcq",
        "stem": "Nếu đọc ngay khi thiết bị chưa kịp cân bằng sau khi tăng mức đầu vào từ nhỏ lên lớn, số đọc sớm thường lệch thế nào?",
        "options": [
          "Luôn trùng mức cân bằng",
          "Thấp hơn mức sau cân bằng do độ trễ",
          "Cao hơn mức sau cân bằng",
          "Không phụ thuộc thời gian chờ"
        ],
        "answer": 1,
        "explanation": "Khi chuyển từ mức thấp lên mức cao, tín hiệu tăng dần theo thời gian nên đọc sớm cho giá trị thấp hơn mức cân bằng."
      },
      {
        "id": "T2-S06",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T2-C1",
        "type": "tf",
        "stem": "Xét phạm vi sử dụng hợp lệ của đường chuẩn:",
        "statements": [
          {
            "text": "Bốn chấm chuẩn đã chứng minh chắc chắn độ dốc vẫn bằng 3 với mọi $x > 54$.",
            "answer": false
          },
          {
            "text": "Dùng mô hình tuyến tính tại $x = 72$ là phép ngoại suy.",
            "answer": true
          }
        ],
        "explanation": "a) Sai: ngoài miền $[0; 54]$ mô hình có thể phi tuyến hoặc bão hòa. b) Đúng: $72 > 54$ nên nằm ngoài miền đo."
      },
      {
        "id": "T2-S07",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T2-C1",
        "type": "number",
        "stem": "Nếu số chỉ $y$ có thể lệch tối đa $3$ đơn vị (coi hệ số chuẩn chính xác), sai lệch tối đa quy ra $x$ là bao nhiêu?",
        "answer": 1.0,
        "displayAnswer": "1",
        "tol": 0.0001,
        "explanation": "$\\Delta x = \\dfrac{\\Delta y}{m} = \\dfrac{3}{3} = 1$."
      },
      {
        "id": "T2-S08",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C1",
        "type": "number",
        "stem": "Sau một lần hiệu chỉnh, mọi tín hiệu $y$ đều tăng thêm $3$ đơn vị ở cùng $x$. Hệ số $n$ mới bằng bao nhiêu?",
        "answer": 11,
        "displayAnswer": "11",
        "tol": 1e-06,
        "explanation": "Tịnh tiến cả đường thẳng lên $3$ đơn vị giữ nguyên $m$, còn $n_{\\text{mới}} = 8 + 3 = 11$."
      },
      {
        "id": "T2-S09",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C2",
        "type": "mcq",
        "stem": "Khoảng thời gian nào có tốc độ trung bình lớn nhất?",
        "options": [
          "0–2 phút",
          "2–4 phút",
          "4–6 phút",
          "6–8 phút"
        ],
        "answer": 2,
        "explanation": "Tốc độ từng khoảng (cm/phút): 0–2 phút: 9, 2–4 phút: 6, 4–6 phút: 13, 6–8 phút: 8. Lớn nhất là 4–6 phút."
      },
      {
        "id": "T2-S10",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C2",
        "type": "mcq",
        "stem": "Riêng khoảng từ phút $2$ đến phút $6$, quãng đường tăng thêm bao nhiêu cm?",
        "options": [
          "40",
          "39",
          "36",
          "38"
        ],
        "answer": 3,
        "explanation": "$56 - 18 = 38\\text{ cm}$."
      },
      {
        "id": "T2-S11",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C2",
        "type": "number",
        "stem": "Giả sử tăng tuyến tính giữa hai mốc đầu. Giá trị quãng đường ở chính giữa khoảng đầu là bao nhiêu cm?",
        "answer": 9.0,
        "displayAnswer": "9",
        "tol": 0.0001,
        "explanation": "Trung bình cộng hai mốc đầu: $\\dfrac{0+18}{2} = 9\\text{ cm}$."
      },
      {
        "id": "T2-S12",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C2",
        "type": "number",
        "stem": "Tốc độ trung bình trong khoảng cuối cùng bằng bao nhiêu cm/phút? (nhập phân số tối giản hoặc số thập phân)",
        "answer": 8.0,
        "displayAnswer": "8",
        "tol": 0.001,
        "explanation": "$v = \\dfrac{72-56}{8-6} = 8\\text{ cm/phút}$."
      },
      {
        "id": "T2-S13",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C2",
        "type": "mcq",
        "stem": "Nếu giữ nguyên tốc độ trung bình của khoảng cuối trong thêm $2$ phút, quãng đường tích lũy sẽ đạt bao nhiêu cm?",
        "options": [
          "88",
          "87",
          "89",
          "144"
        ],
        "answer": 0,
        "explanation": "Trong thêm $2$ phút tăng thêm $16\\text{ cm}$, đạt $72 + 16 = 88\\text{ cm}$."
      },
      {
        "id": "T2-S14",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T2-C2",
        "type": "tf",
        "stem": "Xét những điều có thể suy ra chắc chắn từ bảng mốc đo:",
        "statements": [
          {
            "text": "Tốc độ tức thời chắc chắn không đổi (hằng số) trong từng khoảng.",
            "answer": false
          },
          {
            "text": "Tổng mức tăng của cả bốn khoảng luôn bằng số đọc cuối cùng (tính từ mốc 0).",
            "answer": true
          }
        ],
        "explanation": "a) Sai: các mốc rời rạc không cho biết chuyển động bên trong khoảng. b) Đúng: tổng sai phân trượt $(d_1-d_0)+(d_2-d_1)+(d_3-d_2)+(d_4-d_3) = d_4 - 0$."
      },
      {
        "id": "T2-S15",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T2-C2",
        "type": "number",
        "stem": "Tỉ phần của tổng quãng đường được đi trong **hai khoảng đầu** bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.4166666666666667,
        "displayAnswer": "5/12",
        "tol": 0.001,
        "explanation": "$\\dfrac{30}{72} = 5/12$."
      },
      {
        "id": "T2-S16",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T2-C2",
        "type": "mcq",
        "stem": "Nếu bánh xe quay tại chỗ trên một đoạn trơn, bộ mã hóa chỉ đếm số vòng quay sẽ gặp lỗi gì?",
        "options": [
          "Đo chính xác vận tốc thực",
          "Cộng thêm quãng đường giả dù vật chưa tiến",
          "Tự nhận ra trượt từ số vòng",
          "Tự trừ phần quãng đường cũ"
        ],
        "answer": 1,
        "explanation": "Cảm biến đếm vòng không phân biệt được lăn thật hay trượt quay tại chỗ, nên sẽ cộng dồn quãng đường sai."
      },
      {
        "id": "T2-S17",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C3",
        "type": "number",
        "stem": "Chi phí tăng thêm cho mỗi đơn vị lợi ích tăng khi chuyển từ **N** sang **M** là bao nhiêu? (nhập phân số tối giản hoặc số thập phân)",
        "answer": 0.5,
        "displayAnswer": "1/2",
        "tol": 0.0001,
        "explanation": "$\\dfrac{\\Delta\\text{CP}}{\\Delta\\text{LI}} = \\dfrac{5-3}{18-14} = 1/2$."
      },
      {
        "id": "T2-S18",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C3",
        "type": "mcq",
        "stem": "Với ngân sách chi phí tối đa $5$, cấu hình nào cho lợi ích lớn nhất trong số hợp lệ?",
        "options": [
          "N",
          "M",
          "L",
          "K"
        ],
        "answer": 1,
        "explanation": "Các cấu hình có chi phí $\\le 5$ là: N (14), M (18), L (16). Cao nhất là **M**."
      },
      {
        "id": "T2-S19",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C3",
        "type": "mcq",
        "stem": "Cấu hình nào bị một cấu hình khác vượt trội về lợi ích tại đúng cùng mức chi phí?",
        "options": [
          "N",
          "M",
          "L",
          "K"
        ],
        "answer": 2,
        "explanation": "**L** (16, chi phí 5) bị **M** (18, cùng chi phí 5) trội hoàn toàn."
      },
      {
        "id": "T2-S20",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C3",
        "type": "number",
        "stem": "Nâng từ **M** lên **K**, lợi ích tăng thêm bao nhiêu đơn vị?",
        "answer": 5,
        "displayAnswer": "5",
        "tol": 1e-06,
        "explanation": "$23 - 18 = 5$ đơn vị."
      },
      {
        "id": "T2-S21",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C3",
        "type": "mcq",
        "stem": "Để đạt lợi ích ít nhất $19$, chi phí tối thiểu trong bảng bằng bao nhiêu?",
        "options": [
          "8",
          "16",
          "10",
          "6"
        ],
        "answer": 0,
        "explanation": "Chỉ cấu hình **K** đạt lợi ích $\\ge 19$, với chi phí $8$."
      },
      {
        "id": "T2-S22",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T2-C3",
        "type": "tf",
        "stem": "Đánh giá hai kết luận sau từ bảng:",
        "statements": [
          {
            "text": "Ở trần chi phí 8, cấu hình K cho lợi ích cao nhất.",
            "answer": true
          },
          {
            "text": "N có chi phí thấp nhất nên luôn cho lợi ích cao nhất ở mọi mức trần chi phí.",
            "answer": false
          }
        ],
        "explanation": "a) Đúng. b) Sai: khi trần chi phí tăng lên, các cấu hình khác như M hoặc K cho lợi ích cao hơn hẳn N."
      },
      {
        "id": "T2-S23",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C3",
        "type": "number",
        "stem": "Chạy **N** một lượt và **K** một lượt. Lợi ích trung bình mỗi lượt bằng bao nhiêu?",
        "answer": 18.5,
        "displayAnswer": "37/2",
        "tol": 0.0001,
        "explanation": "$\\dfrac{14 + 23}{2} = 37/2$."
      },
      {
        "id": "T2-S24",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T2-C3",
        "type": "mcq",
        "stem": "Để đánh giá công bằng hiệu quả tổng thể của các cấu hình trong thực tế, nguyên tắc nào quan trọng nhất?",
        "options": [
          "Chỉ giữ lại lượt cho kết quả cao nhất",
          "Thử nghiệm cùng điều kiện đầu vào và chỉ tiêu phản ánh toàn bộ phạm vi cần xử lý",
          "Tăng cỡ mẻ riêng cho cấu hình tốt",
          "So sánh theo độ dài tên mã"
        ],
        "answer": 1,
        "explanation": "Đánh giá khoa học đòi hỏi kiểm soát đầu vào đồng nhất (công bằng) và dùng chỉ tiêu bao quát đúng mục tiêu thực tế."
      },
      {
        "id": "T2-S25",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C4",
        "type": "mcq",
        "stem": "Khi **B tắt**, riêng biện pháp đổi lớp phủ (bật A) làm đáp ứng tăng bao nhiêu?",
        "options": [
          "8",
          "5",
          "6",
          "4"
        ],
        "answer": 2,
        "explanation": "$22 - 16 = 6$."
      },
      {
        "id": "T2-S26",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C4",
        "type": "number",
        "stem": "Nếu hai hiệu ứng riêng chỉ **cộng đơn thuần** với nhau (không tương tác), giá trị dự báo cho ô bật cả A lẫn B là bao nhiêu?",
        "answer": 29,
        "displayAnswer": "29",
        "tol": 1e-06,
        "explanation": "$\\Delta A = 22-16=6$, $\\Delta B = 23-16=7$. Dự báo $= 16 + 6 + 7 = 29$."
      },
      {
        "id": "T2-S27",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C4",
        "type": "number",
        "stem": "Khi **A đang bật**, hiệu ứng của việc bật B (thêm rãnh ngang) là bao nhiêu?",
        "answer": 9,
        "displayAnswer": "9",
        "tol": 1e-06,
        "explanation": "$31 - 22 = 9$."
      },
      {
        "id": "T2-S28",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T2-C4",
        "type": "mcq",
        "stem": "Phép kiểm chứng nào giúp tách riêng tác động thực của hai yếu tố khỏi sai lệch do cách thu gom/đo đạc?",
        "options": [
          "Tăng thời gian riêng cho ô tốt nhất",
          "Đo cả phần chính thu được lẫn phần tồn/thất thoát còn lại trong cùng quy trình",
          "Chỉ đọc lặp lại một ô nhiều lần",
          "Đổi thứ tự ghi chép trong bảng"
        ],
        "answer": 1,
        "explanation": "Đo đủ cả phần thu được lẫn phần còn lại giúp phân biệt tăng hiệu suất tạo ra hay chỉ giảm hao hụt lúc thu."
      },
      {
        "id": "T2-S29",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T2-C4",
        "type": "mcq",
        "stem": "Phần vượt (tương tác cộng hưởng) so với dự báo cộng đơn thuần ở ô bật cả hai bằng bao nhiêu?",
        "options": [
          "1",
          "3",
          "2",
          "4"
        ],
        "answer": 2,
        "explanation": "$31 - 29 = 2$."
      },
      {
        "id": "T2-S30",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T2-C4",
        "type": "number",
        "stem": "Nếu một nửa số lượt dùng (A bật, B tắt) và nửa còn lại dùng (A bật, B bật), giá trị đáp ứng trung bình dự báo là bao nhiêu?",
        "answer": 26.5,
        "displayAnswer": "53/2",
        "tol": 0.0001,
        "explanation": "$\\dfrac{22 + 31}{2} = 53/2$."
      },
      {
        "id": "T2-S31",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T2-C4",
        "type": "tf",
        "stem": "Xét hai cách diễn giải bảng $2\\times 2$ trên:",
        "statements": [
          {
            "text": "Chỉ hai ô trên đường chéo (cả hai tắt và cả hai bật) đã đủ tách riêng hiệu ứng của A và B.",
            "answer": false
          },
          {
            "text": "Mức tăng do bật A khác nhau giữa hai cột (khi B tắt và khi B bật).",
            "answer": true
          }
        ],
        "explanation": "a) Sai: thiếu hai ô trung gian không thể tách tác động riêng. b) Đúng: khi B tắt A tăng 6; khi B bật A tăng 8 ≠ 6."
      },
      {
        "id": "T2-S32",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T2-C4",
        "type": "mcq",
        "stem": "Tình huống nào làm suy yếu mạnh nhất việc quy chênh lệch kết quả cho đúng hai biện pháp A và B?",
        "options": [
          "Xáo ngẫu nhiên thứ tự chạy cấu hình",
          "Dùng cùng đơn vị đo cho mọi ô",
          "Đánh mã mẫu ẩn trước khi đọc số",
          "Một nhóm mẫu bị đặt lệch điều kiện môi trường (biến nhiễu)"
        ],
        "answer": 3,
        "explanation": "Ngẫu nhiên hóa, cùng đơn vị và làm mù giúp tăng độ tin cậy; riêng biến nhiễu môi trường làm sai lệch nhân quả."
      },
      {
        "id": "T2-S33",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 1,
        "caseId": "T2-C5",
        "type": "mcq",
        "stem": "Có bao nhiêu trường hợp lá có đốm thực sự bị máy **bỏ sót**?",
        "options": [
          "4",
          "6",
          "25",
          "35"
        ],
        "answer": 0,
        "explanation": "Bỏ sót (FN) là ô (lá có đốm, máy báo âm) $= 4$."
      },
      {
        "id": "T2-S34",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 1,
        "caseId": "T2-C5",
        "type": "number",
        "stem": "Trong các trường hợp **thực sự có mục tiêu**, tỉ lệ máy nhận ra (độ nhạy) là bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.8620689655172413,
        "displayAnswer": "25/29",
        "tol": 0.0001,
        "explanation": "$\\dfrac{25}{25+4} = 25/29$."
      },
      {
        "id": "T2-S35",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 2,
        "caseId": "T2-C5",
        "type": "tf",
        "stem": "Phân biệt hai loại sai lầm phân loại:",
        "statements": [
          {
            "text": "Bỏ sót (FN) phải được đếm ở cột máy báo dương.",
            "answer": false
          },
          {
            "text": "Máy báo dương ở hàng không có mục tiêu gọi là báo động giả (FP).",
            "answer": true
          }
        ],
        "explanation": "a) Sai: bỏ sót nằm ở cột máy báo âm. b) Đúng."
      },
      {
        "id": "T2-S36",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 2,
        "caseId": "T2-C5",
        "type": "number",
        "stem": "Trong số các trường hợp **máy báo dương**, tỉ lệ có mục tiêu thật (Precision) là bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.8064516129032258,
        "displayAnswer": "25/31",
        "tol": 0.0001,
        "explanation": "$\\dfrac{25}{25+6} = 25/31$."
      },
      {
        "id": "T2-S37",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 2,
        "caseId": "T2-C5",
        "type": "mcq",
        "stem": "Bộ mẫu kiểm thử chỉ chứa lá có đốm to. Trước khi dùng máy tìm lá có đốm nhỏ, cần kiểm tra điều gì trực tiếp nhất?",
        "options": [
          "Độ nhạy trên mẫu lá có đốm nhỏ",
          "Chiều dài tên giống cây",
          "Chỉ số lượng lá không đốm cũ",
          "Số dòng trong bảng cũ"
        ],
        "answer": 0,
        "explanation": "Khả năng phát hiện đốm nhỏ dễ giảm mạnh, cần đo lại độ nhạy (Recall) trực tiếp trên nhóm đốm nhỏ."
      },
      {
        "id": "T2-S38",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 1,
        "caseId": "T2-C5",
        "type": "mcq",
        "stem": "Cả bộ mẫu có bao nhiêu kết luận **đúng** (gồm cả dương đúng và âm đúng)?",
        "options": [
          "59",
          "63",
          "60",
          "31"
        ],
        "answer": 2,
        "explanation": "TP + TN $= 25 + 35 = 60$."
      },
      {
        "id": "T2-S39",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 2,
        "caseId": "T2-C5",
        "type": "number",
        "stem": "Chỉnh ngưỡng giúp nhận thêm $2$ trường hợp từng bị bỏ sót nhưng gây thêm $4$ báo động giả. Tổng số sai mới là bao nhiêu?",
        "answer": 12,
        "displayAnswer": "12",
        "tol": 1e-06,
        "explanation": "FN mới $= 2$, FP mới $= 10$. Tổng sai $= 2 + 10 = 12$ (tăng $2$ lỗi so với $10$)."
      },
      {
        "id": "T2-S40",
        "section": "khoa-hoc",
        "moduleId": "kh04",
        "difficulty": 1,
        "caseId": "T2-C5",
        "type": "number",
        "stem": "Chọn ngẫu nhiên $1$ trường hợp trong toàn mẫu. Xác suất nó thuộc nhóm **máy báo âm** bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.5571428571428572,
        "displayAnswer": "39/70",
        "tol": 0.0001,
        "explanation": "$\\dfrac{4+35}{70} = 39/70$."
      }
    ]
  },
  {
    "id": "tsa-03",
    "code": "TSA-03",
    "title": "Đề thi thật TSA-03 · Thực chiến về đích 90+",
    "subtitle": "Mẻ gốm bên cửa lò · Điểm ảnh trên ruộng · Kế toán vật chất",
    "desc": "Đề tổng hợp độ phân hóa chuẩn phòng thi thật với đầy đủ 5 dạng câu hỏi TSA.",
    "parts": [
      {
        "id": "math",
        "section": "toan",
        "label": "Tư duy Toán học",
        "minutes": 60,
        "count": 40,
        "points": 40
      },
      {
        "id": "reading",
        "section": "doc-hieu",
        "label": "Tư duy Đọc hiểu",
        "minutes": 30,
        "count": 20,
        "points": 20
      },
      {
        "id": "science",
        "section": "khoa-hoc",
        "label": "Tư duy Khoa học",
        "minutes": 60,
        "count": 40,
        "points": 40
      }
    ],
    "questions": [
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Hình lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông $12$, $16$ và chiều cao $8$. Tính diện tích toàn phần.",
        "options": [
          "384",
          "1152",
          "576",
          "288"
        ],
        "answer": 2,
        "explanation": "Cạnh huyền đáy: $c = \\sqrt{12^2+16^2} = 20$. Diện tích 2 đáy: $2 \\cdot \\frac{1}{2}(12\\cdot 16) = 192$. Diện tích xung quanh: $(12+16+20)\\cdot 8 = 384$. Tổng diện tích toàn phần $= 192 + 384 = 576$. Bẫy phổ biến là quên cộng 2 mặt đáy.",
        "section": "toan",
        "id": "T3-M01"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "number",
        "stem": "Đồ thị hàm số $y = x^3 - 12x^2 + 9x - 4$ có điểm uốn $I$. Tính tung độ của $I$.",
        "answer": -96,
        "displayAnswer": "-96",
        "tol": 1e-06,
        "explanation": "$y' = 3x^2 - 24x + 9$, $y'' = 6x - 24 = 0 \\Rightarrow x_I = 4$. Thay vào $y$ được $y_I = -96$.",
        "section": "toan",
        "id": "T3-M02"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Hình chóp có thể tích $256\\text{ cm}^3$. Cắt chóp bằng mặt phẳng song song đáy, cách đỉnh $\\dfrac{3}{4}$ chiều cao. Phần còn lại sát đáy có thể tích bao nhiêu $\\text{cm}^3$?",
        "options": [
          "108",
          "148",
          "64",
          "296"
        ],
        "answer": 1,
        "explanation": "Phần chóp nhỏ ở đỉnh đồng dạng tỉ lệ $k = \\frac{3}{4}$, nên có thể tích $V_{\\text{trên}} = 256\\cdot \\left(\\frac{3}{4}\\right)^3 = 108$. Thể tích phần còn lại sát đáy $= 256 - 108 = 148\\text{ cm}^3$.",
        "section": "toan",
        "id": "T3-M03"
      },
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Trong $Oxyz$, mặt phẳng qua $A(-2; 4; 3)$ nhận vectơ $(3; 2; -1)$ làm pháp tuyến. Viết phương trình dạng $3x + 2y - 1z = D$. Tìm $D$.",
        "options": [
          "1",
          "-3",
          "-1",
          "3"
        ],
        "answer": 2,
        "explanation": "Thay tọa độ $A$ vào vế trái: $D = (3)(-2) + (2)(4) + (-1)(3) = -1$.",
        "section": "toan",
        "id": "T3-M04"
      },
      {
        "moduleId": "t02",
        "difficulty": 2,
        "type": "number",
        "stem": "Cho $f'(x) = (x - 2)(x - 8)$. Đồ thị $f$ đi xuống giữa hai điểm cực trị. Độ giảm $f(2) - f(8)$ bằng bao nhiêu? (nhập phân số tối giản nếu có)",
        "answer": 36.0,
        "displayAnswer": "36",
        "tol": 0.001,
        "explanation": "$f(2) - f(8) = -\\int_{2}^{8} (x-2)(x-8)\\,dx = \\dfrac{(8-2)^3}{6} = \\dfrac{216}{6} = 36$.",
        "section": "toan",
        "id": "T3-M05"
      },
      {
        "moduleId": "t06",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Gieo hai xúc xắc cân đối, mỗi con có các mặt từ $1$ đến $12$. Biết tổng hai mặt bằng $13$, xác suất hai mặt hơn kém nhau đúng $5$ đơn vị là bao nhiêu?",
        "options": [
          "1/72",
          "1/4",
          "1/6",
          "1/12"
        ],
        "answer": 2,
        "explanation": "Không gian mẫu thu hẹp (tổng $= 13$) có $12$ cặp kết quả đồng khả năng. Các cặp thỏa $|a-b| = 5$ là: (4,9), (9,4) ($2$ cặp). Vậy xác suất $= \\dfrac{2}{12} = 1/6$.",
        "section": "toan",
        "id": "T3-M06"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "number",
        "stem": "Đường thẳng $y = 3x + 1$ cắt parabol $y = x^2 - 11x + 34$ tại hai điểm phân biệt. Tính độ dài hình chiếu của đoạn nối hai giao điểm lên trục $Ox$.",
        "answer": 8,
        "displayAnswer": "8",
        "tol": 1e-06,
        "explanation": "Hoành độ giao điểm thỏa $x^2 - 14x + 33 = 0 \\Rightarrow x = 3$ hoặc $x = 11$. Độ dài hình chiếu lên $Ox$ là $|11 - 3| = 8$.",
        "section": "toan",
        "id": "T3-M07"
      },
      {
        "moduleId": "t03",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Hai đồ thị $y = 12x$ và $y = x^2$ tạo thành một miền kín. Tính diện tích miền đó.",
        "options": [
          "576",
          "144",
          "288",
          "864"
        ],
        "answer": 2,
        "explanation": "Hoành độ giao điểm: $x^2 = 12x \\Rightarrow x = 0$ hoặc $x = 12$. Diện tích $S = \\int_0^{12} (12x - x^2)\\,dx = \\dfrac{12^3}{6} = 288$.",
        "section": "toan",
        "id": "T3-M08"
      },
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Tam giác $ABC$ có $AB = 14$, $AC = 21$, $BC = 25$. Phân giác trong từ $A$ gặp $BC$ tại $D$. Tính $BD$.",
        "options": [
          "15",
          "10",
          "31/3",
          "25/2"
        ],
        "answer": 1,
        "explanation": "Theo tính chất đường phân giác: $\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{14}{21} \\Rightarrow BD = BC \\cdot \\frac{AB}{AB+AC} = 25 \\cdot \\frac{14}{35} = 10$.",
        "section": "toan",
        "id": "T3-M09"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "tf",
        "stem": "Một mẫu dữ liệu được thống kê trong bảng tần số dưới đây. Xét tính Đúng/Sai của hai mệnh đề:",
        "table": {
          "headers": [
            "Giá trị",
            "8",
            "12",
            "15",
            "20"
          ],
          "rows": [
            [
              "Tần số",
              "4",
              "7",
              "11",
              "8"
            ]
          ]
        },
        "statements": [
          {
            "text": "Cỡ mẫu bằng 30 và khoảng biến thiên bằng 12.",
            "answer": true
          },
          {
            "text": "Mốt của mẫu dữ liệu bằng 8 (và trung bình bằng 157/10).",
            "answer": false
          }
        ],
        "explanation": "a) Đúng: cỡ mẫu $N = 4+7+11+8 = 30$, khoảng biến thiên $= 20 - 8 = 12$. b) Sai: mốt là giá trị có tần số lớn nhất (11), tức bằng **15** (không phải 8); trung bình đúng là $147/10$.",
        "section": "toan",
        "id": "T3-M10"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "number",
        "stem": "Một bản đồ tỉ lệ $1 : 2000$ thể hiện khu đất hình chữ nhật $10\\text{ cm} \\times 5\\text{ cm}$. Diện tích thực bằng bao nhiêu $\\text{m}^2$?",
        "answer": 20000,
        "displayAnswer": "20000",
        "tol": 1e-06,
        "explanation": "Chiều dài thực $= 10\\cdot 2000\\text{ cm} = 200\\text{ m}$; chiều rộng thực $= 5\\cdot 2000\\text{ cm} = 100\\text{ m}$. Diện tích $= 20000\\text{ m}^2$ (lưu ý phải nhân với $k^2$, không phải $k$).",
        "section": "toan",
        "id": "T3-M11"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Đi quãng đường $45\\text{ km}$ với tốc độ $30\\text{ km/h}$ rồi quay về theo đường cũ với tốc độ $45\\text{ km/h}$. Tốc độ trung bình cả chuyến bằng bao nhiêu $\\text{km/h}$?",
        "options": [
          "75/2",
          "36",
          "18",
          "75"
        ],
        "answer": 1,
        "explanation": "Tổng quãng đường $= 90\\text{ km}$, tổng thời gian $= \\frac{45}{30} + \\frac{45}{45}$. Do đó $v_{\\text{tb}} = \\dfrac{2\\cdot 30\\cdot 45}{30+45} = 36\\text{ km/h}$ (luôn nhỏ hơn trung bình cộng $75/2$).",
        "section": "toan",
        "id": "T3-M12"
      },
      {
        "moduleId": "t05",
        "difficulty": 1,
        "type": "number",
        "stem": "Cho dãy số $u_1 = 1$, $u_{n+1} = 5u_n + 2$. Tìm $u_4$.",
        "answer": 187,
        "displayAnswer": "187",
        "tol": 1e-06,
        "explanation": "Tính lần lượt: $u_1 = 1$, $u_2 = 7$, $u_3 = 37$, $u_4 = 187$.",
        "section": "toan",
        "id": "T3-M13"
      },
      {
        "moduleId": "t05",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Biết $3^u = 3^{9}$ và $3^v = 3^{4}$. Tính $\\log_{3}\\!\\left(\\dfrac{3^u \\cdot 3^{2v}}{3^{5}}\\right)$.",
        "options": [
          "8",
          "22",
          "14",
          "12"
        ],
        "answer": 3,
        "explanation": "Ta có $u = 9, v = 4$. Biểu thức $= u + 2v - 5 = 9 + 2\\cdot 4 - 5 = 12$.",
        "section": "toan",
        "id": "T3-M14"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Đồ thị $y = \\dfrac{5x + 2}{x - 4}$ có tâm đối xứng $I$. Tính tổng hai tọa độ của $I$.",
        "options": [
          "18",
          "9",
          "1",
          "11"
        ],
        "answer": 1,
        "explanation": "Tiệm cận đứng $x = 4$, tiệm cận ngang $y = 5$. Tâm đối xứng $I(4; 5)$ nên tổng hai tọa độ $= 4 + 5 = 9$.",
        "section": "toan",
        "id": "T3-M15"
      },
      {
        "moduleId": "t01",
        "difficulty": 2,
        "type": "number",
        "stem": "Tính số dư của $3^{35}$ khi chia cho $11$.",
        "answer": 1,
        "displayAnswer": "1",
        "tol": 1e-06,
        "explanation": "Theo định lý Fermat nhỏ, vì $11$ nguyên tố và $\\gcd(3,11)=1$, nên $3^{10} \\equiv 1 \\pmod{11}$. Rút gọn số mũ: $35 \\bmod 10 = 5$, suy ra $3^{35} \\equiv 3^{5} \\equiv 1 \\pmod{11}$.",
        "section": "toan",
        "id": "T3-M16"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Hai đèn nháy lần lượt sau mỗi $15$ giây và $20$ giây. Chúng cùng nháy lúc $t = 0$. Từ **sau** lúc $t = 0$ đến hết giây thứ $300$, có bao nhiêu lần cả hai cùng nháy?",
        "options": [
          "6",
          "5",
          "4",
          "20"
        ],
        "answer": 1,
        "explanation": "$\\operatorname{BCNN}(15, 20) = 60$ giây. Số bội dương không vượt quá $300$ là $\\lfloor 300/60 \\rfloor = 5$ lần.",
        "section": "toan",
        "id": "T3-M17"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "number",
        "stem": "Có bao nhiêu chuỗi độ dài $3$ lập từ bảng chữ cái gồm $7$ ký hiệu sao cho hai vị trí liên tiếp luôn khác nhau?",
        "answer": 252,
        "displayAnswer": "252",
        "tol": 1e-06,
        "explanation": "Vị trí 1 có $7$ cách chọn; mỗi vị trí tiếp theo khác ký tự liền trước nên có $6$ cách. Tổng $= 7 \\cdot 6^{2} = 252$.",
        "section": "toan",
        "id": "T3-M18"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Một tấm bìa hình thang có hai đáy dài $26\\text{ cm}$ và $14\\text{ cm}$, chiều cao $12\\text{ cm}$. Cắt song song hai đáy ở chính giữa chiều cao. Diện tích phần sát đáy dài bằng bao nhiêu $\\text{cm}^2$?",
        "answer": 138.0,
        "displayAnswer": "138",
        "tol": 0.001,
        "explanation": "Đường trung bình dài $\\frac{26+14}{2} = 20\\text{ cm}$, chiều cao phần dưới $= 6\\text{ cm}$. Diện tích $= \\frac{1}{2}(20+26)\\cdot 6 = 138\\text{ cm}^2$.",
        "section": "toan",
        "id": "T3-M19"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Trong mặt phẳng tọa độ, đường tròn tâm $I(-1; 2)$ đi qua $M(3; 5)$. Tính bình phương độ dài tiếp tuyến kẻ từ $P(5; 10)$ tới đường tròn.",
        "options": [
          "75",
          "76",
          "74",
          "77"
        ],
        "answer": 0,
        "explanation": "$R^2 = IM^2 = 25$; $PI^2 = 100$. Theo định lý Pitago: $PT^2 = PI^2 - R^2 = 100 - 25 = 75$.",
        "section": "toan",
        "id": "T3-M20"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "number",
        "stem": "Chọn ngẫu nhiên hai số phân biệt từ $1$ đến $13$. Xác suất để tổng hai số là số lẻ bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.5384615384615384,
        "displayAnswer": "7/13",
        "tol": 0.001,
        "explanation": "Từ $1$ đến $13$ có $7$ số lẻ và $6$ số chẵn. Tổng lẻ khi chọn $1$ lẻ và $1$ chẵn: $P = \\dfrac{7\\cdot 6}{C_{13}^2} = \\dfrac{42}{78} = 7/13$.",
        "section": "toan",
        "id": "T3-M21"
      },
      {
        "moduleId": "t03",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Một xe chuyển động với vận tốc có dấu $v(t) = 10(t - 3)\\text{ m/s}$. Trong khoảng thời gian từ $0$ đến $6$ giây, xe đi được tổng quãng đường bao nhiêu mét?",
        "options": [
          "0",
          "90",
          "45",
          "180"
        ],
        "answer": 1,
        "explanation": "$v(t)$ đổi dấu tại $t = 3\\text{ s}$. Tổng quãng đường $= \\int_0^{6} |10(t-3)|\\,dt = 90\\text{ m}$ (trong khi độ dời $\\int_0^{6} v(t)\\,dt$ chỉ bằng $0\\text{ m}$).",
        "section": "toan",
        "id": "T3-M22"
      },
      {
        "moduleId": "t06",
        "difficulty": 2,
        "type": "number",
        "stem": "Trên lưới tọa độ, chỉ được bước sang phải hoặc lên trên một đơn vị. Từ $(0,0)$ đến $(5,5)$, có bao nhiêu đường đi qua $(2,3)$?",
        "answer": 100,
        "displayAnswer": "100",
        "tol": 1e-06,
        "explanation": "Chặng 1 $(0,0)\\to(2,3)$: $C_{5}^{2} = 10$ đường. Chặng 2 $(2,3)\\to(5,5)$: $C_{5}^{3} = 10$ đường. Tổng $= 100$.",
        "section": "toan",
        "id": "T3-M23"
      },
      {
        "moduleId": "t01",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Số $3^{8} \\cdot 5^{9}$ có bao nhiêu ước dương là số chính phương?",
        "options": [
          "90",
          "28",
          "23",
          "25"
        ],
        "answer": 3,
        "explanation": "Ước chính phương phải có tất cả số mũ chẵn: số mũ của $3$ có $5$ cách ($0,2,\\dots,8$); số mũ của $5$ có $5$ cách ($0,2,\\dots,8$). Tổng: $25$ ước.",
        "section": "toan",
        "id": "T3-M24"
      },
      {
        "moduleId": "t03",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Tìm giá trị trung bình của hàm số $f(x) = 18x^2 + 4x + 7$ trên đoạn $[0; 2]$.",
        "options": [
          "35",
          "36",
          "34",
          "70"
        ],
        "answer": 0,
        "explanation": "$f_{\\text{tb}} = \\dfrac{1}{2}\\int_0^{2} (18x^2 + 4x + 7)\\,dx = 35$.",
        "section": "toan",
        "id": "T3-M25"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "number",
        "stem": "Một trò chơi cộng $30$ điểm khi rút được thẻ vàng, trừ $5$ điểm khi rút thẻ khác. Có $4$ thẻ vàng trong $10$ thẻ đồng khả năng. Điểm kỳ vọng cho một lượt bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 9.0,
        "displayAnswer": "9",
        "tol": 0.001,
        "explanation": "$E(X) = 30\\cdot\\frac{4}{10} + (-5)\\cdot\\frac{6}{10} = \\frac{90}{10} = 9$.",
        "section": "toan",
        "id": "T3-M26"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Trong đoạn $[0; 20]$, có bao nhiêu nghiệm nguyên của bất phương trình $(x - 7)(x - 16) \\le 0$?",
        "options": [
          "9",
          "10",
          "11",
          "12"
        ],
        "answer": 1,
        "explanation": "Tập nghiệm là $[7; 16]$. Giao với $[0; 20]$ là $[7; 16]$, có $16 - 7 + 1 = 10$ nghiệm nguyên.",
        "section": "toan",
        "id": "T3-M27"
      },
      {
        "moduleId": "t04",
        "difficulty": 1,
        "type": "number",
        "stem": "Một hình quạt có bán kính $6\\text{ cm}$ và góc ở tâm $90^\\circ$. Diện tích hình quạt bằng bao nhiêu lần $\\pi\\text{ cm}^2$? (nhập phân số tối giản)",
        "answer": 9.0,
        "displayAnswer": "9",
        "tol": 0.001,
        "explanation": "$S = \\dfrac{90}{360}\\pi R^2 = \\dfrac{90}{360}\\cdot 6^2\\pi = 9\\pi\\text{ cm}^2$.",
        "section": "toan",
        "id": "T3-M28"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Hình thang có hai đáy dài $8\\text{ cm}$ và $28\\text{ cm}$. Đường thẳng song song hai đáy nằm ở $\\dfrac{3}{4}$ chiều cao tính từ đáy nhỏ. Đoạn chắn giữa hai cạnh bên dài bao nhiêu $\\text{cm}$?",
        "answer": 23.0,
        "displayAnswer": "23",
        "tol": 0.001,
        "explanation": "$\\ell = 8 + \\dfrac{3}{4}(28 - 8) = 23\\text{ cm}$.",
        "section": "toan",
        "id": "T3-M29"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Kho bắt đầu với $90$ kiện hàng, mỗi ngày nhận thêm $3$ kiện và giao đi $8$ kiện. Sau bao nhiêu ngày trọn vẹn lượng hàng cuối ngày **lần đầu** nhỏ hơn $70$ kiện?",
        "options": [
          "6",
          "5",
          "4",
          "7"
        ],
        "answer": 1,
        "explanation": "Mỗi ngày kho giảm ròng $5$ kiện. Sau $5$ ngày lượng hàng là $90 - 5\\cdot 5 = 65 < 70$ (sau $4$ ngày là $70 \\ge 70$).",
        "section": "toan",
        "id": "T3-M30"
      },
      {
        "moduleId": "t01",
        "difficulty": 1,
        "type": "number",
        "stem": "Cần bớt đi ít nhất bao nhiêu đơn vị khỏi số $150$ để số còn lại là một số chính phương?",
        "answer": 6,
        "displayAnswer": "6",
        "tol": 1e-06,
        "explanation": "Số chính phương lớn nhất không vượt quá $150$ là $12^2 = 144$. Vậy cần bớt ít nhất $150 - 144 = 6$.",
        "section": "toan",
        "id": "T3-M31"
      },
      {
        "moduleId": "t06",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Một mẫu dữ liệu có phương sai bằng $15$. Mỗi giá trị $x$ được chuyển thành $4x - 9$. Phương sai của mẫu mới là bao nhiêu?",
        "options": [
          "60",
          "231",
          "240",
          "239"
        ],
        "answer": 2,
        "explanation": "Phép tịnh tiến $(-9)$ không làm thay đổi độ phân tán, còn hệ số $4$ làm phương sai nhân với $4^2$: $s_y^2 = 4^2 \\cdot 15 = 240$.",
        "section": "toan",
        "id": "T3-M32"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Một hình trụ kín cao $8\\text{ cm}$, bán kính đáy $5\\text{ cm}$. Tăng bán kính thêm $2\\text{ cm}$ và giữ nguyên chiều cao. Diện tích toàn phần tăng thêm bao nhiêu lần $\\pi\\text{ cm}^2$?",
        "answer": 80,
        "displayAnswer": "80",
        "tol": 1e-06,
        "explanation": "$S_{\\text{tp}} = 2\\pi R(R+h)$. Tăng thêm $= 2[7(15) - 5(13)]\\pi = 80\\pi\\text{ cm}^2$.",
        "section": "toan",
        "id": "T3-M33"
      },
      {
        "moduleId": "t05",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Cho cấp số nhân $(u_n)$ có $u_1 = 4$ và công bội $q = -2$. Tính tổng $7$ số hạng đầu tiên $S_{7}$.",
        "options": [
          "-172",
          "174",
          "172",
          "170"
        ],
        "answer": 2,
        "explanation": "$S_{7} = u_1\\dfrac{q^{7} - 1}{q - 1} = (4)\\cdot\\dfrac{(-2)^{7} - 1}{-2 - 1} = 172$.",
        "section": "toan",
        "id": "T3-M34"
      },
      {
        "moduleId": "t02",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Tìm tập xác định của hàm số $y = 2\\sqrt{x} + \\log(4 - x)$.",
        "options": [
          "(0; 4)",
          "[0; +∞)",
          "(-∞; 4)",
          "[0; 4)"
        ],
        "answer": 3,
        "explanation": "Điều kiện xác định gồm $x \\ge 0$ (căn bậc hai) và $4 - x > 0 \\Leftrightarrow x < 4$ (lôgarit). Giao lại được $[0; 4)$.",
        "section": "toan",
        "id": "T3-M35"
      },
      {
        "moduleId": "t04",
        "difficulty": 2,
        "type": "number",
        "stem": "Trong $Oxyz$, cho hai mặt phẳng $(P): x - y - 3 = 0$ và $(Q): x - z - 2 = 0$. Góc giữa $(P)$ và $(Q)$ bằng bao nhiêu độ?",
        "answer": 60,
        "displayAnswer": "60",
        "tol": 1e-06,
        "explanation": "$\\cos\\varphi = \\dfrac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{|\\vec{n}_P|\\,|\\vec{n}_Q|} = \\dfrac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow \\varphi = 60^\\circ$.",
        "section": "toan",
        "id": "T3-M36"
      },
      {
        "moduleId": "t03",
        "difficulty": 1,
        "type": "mcq",
        "stem": "Biết $\\int_a^b f(x)\\,dx = 12$ và $\\int_a^b g(x)\\,dx = 4$. Giá trị của $\\int_a^b [2f(x) - 3g(x)]\\,dx$ bằng bao nhiêu?",
        "options": [
          "-12",
          "36",
          "17",
          "12"
        ],
        "answer": 3,
        "explanation": "Áp dụng tính chất tuyến tính: $2\\cdot 12 - 3\\cdot 4 = 24 - 12 = 12$.",
        "section": "toan",
        "id": "T3-M37"
      },
      {
        "moduleId": "t05",
        "difficulty": 2,
        "type": "mcq",
        "stem": "Nếu $\\sin x + \\cos x = 2/3$ thì $\\sin 2x$ bằng bao nhiêu?",
        "options": [
          "5/9",
          "4/9",
          "-5/9",
          "-5/18"
        ],
        "answer": 2,
        "explanation": "Bình phương hai vế: $(\\sin x + \\cos x)^2 = 1 + \\sin 2x = \\left(2/3\\right)^2 = 4/9$. Do đó $\\sin 2x = 4/9 - 1 = -5/9$.",
        "section": "toan",
        "id": "T3-M38"
      },
      {
        "moduleId": "t06",
        "difficulty": 3,
        "type": "drag",
        "stem": "Giỏ A chứa $4$ bi trắng và $1$ bi đen; giỏ B chứa $2$ bi trắng và $3$ bi đen. Chọn ngẫu nhiên một giỏ rồi lấy $1$ bi, biết bi lấy ra là **bi trắng**. Kéo giá trị đúng vào hai ô trống:",
        "bank": [
          "2/3",
          "1/3",
          "4/5",
          "2/5"
        ],
        "blanks": [
          {
            "label": "(1) Xác suất bi lấy từ giỏ A:",
            "answer": "2/3"
          },
          {
            "label": "(2) Xác suất bi lấy từ giỏ B:",
            "answer": "1/3"
          }
        ],
        "explanation": "Theo Bayes: $P(W\\mid A) = 4/5$, $P(W\\mid B) = 2/5$. Do đó $P(A\\mid W) = \\dfrac{4/5}{4/5+2/5} = 2/3$ và $P(B\\mid W) = 1/3$.",
        "section": "toan",
        "id": "T3-M39"
      },
      {
        "moduleId": "t06",
        "difficulty": 2,
        "type": "number",
        "stem": "Trong một lưới ô vuông kích thước $4 \\times 4$, có tất cả bao nhiêu hình vuông (mọi kích thước từ $1\\times 1$ đến $4\\times 4$)?",
        "answer": 30,
        "displayAnswer": "30",
        "tol": 1e-06,
        "explanation": "Số hình vuông cạnh $k$ trong lưới $n\\times n$ là $(n-k+1)^2$. Tổng $= 1^2 + 2^2 + 3^2 + 4^2 = \\dfrac{4(4+1)(9)}{6} = 30$.",
        "section": "toan",
        "id": "T3-M40"
      },
      {
        "id": "T3-R01",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T3-P1",
        "type": "mcq",
        "stem": "Vì sao bà chủ lò đặt cùng một lô đất ở cả hai vị trí trong cùng mẻ nung?",
        "options": [
          "Để tiết kiệm nhiên liệu đốt",
          "Để tách ảnh hưởng vị trí khỏi chất lượng lô đất",
          "Để làm bát nhỏ hơn",
          "Để tăng tốc độ quay bàn gốm"
        ],
        "answer": 1,
        "explanation": "Đoạn [2]: cố định lô đất giúp loại bỏ giả thuyết lô đất loãng gây nứt."
      },
      {
        "id": "T3-R02",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T3-P1",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “chỉ ghi nhiệt độ ……… mà bỏ qua luồng gió lạnh lùa qua khe cửa”.",
        "answer": [
          "trần lò"
        ],
        "explanation": "Đoạn [3]: “camera nhiệt chỉ ghi nhiệt độ trần lò...”."
      },
      {
        "id": "T3-R03",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T3-P1",
        "type": "mcq",
        "stem": "Kết quả thử nghiệm ở đoạn [2] cho phép khẳng định điều gì?",
        "options": [
          "Lô đất thứ hai không phải nguyên nhân duy nhất tạo chênh lệch giữa hai vị trí",
          "Mọi bát gốm đều sẽ nứt ở giữa lò",
          "Camera nhiệt đã bị hỏng hoàn toàn",
          "Không cần theo dõi tốc độ hạ nhiệt"
        ],
        "answer": 0,
        "explanation": "Cùng một lô đất vẫn nứt nhiều ở cửa lò -> loại bỏ nghi ngờ ban đầu về riêng lô đất."
      },
      {
        "id": "T3-R04",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T3-P1",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: đề xuất phép đo bổ sung trực tiếp? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "4",
          "đoạn 4",
          "[4]"
        ],
        "explanation": "Đoạn [4] đề nghị gắn đầu dò ngay tại khe cửa đo tốc độ hạ nhiệt."
      },
      {
        "id": "T3-R05",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T3-P1",
        "type": "mcq",
        "stem": "Hạn chế của cách đặt camera nhiệt hiện tại là gì?",
        "options": [
          "Chỉ quay được ban ngày",
          "Bỏ sót luồng gió lạnh lùa qua khe cửa khi tắt lửa",
          "Không ghi được bằng đơn vị độ C",
          "Làm tăng tỉ lệ nứt men"
        ],
        "answer": 1,
        "explanation": "Đoạn [3]: camera bỏ qua luồng gió lạnh và độ giảm nhiệt đột ngột ở khe cửa."
      },
      {
        "id": "T3-R06",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T3-P1",
        "type": "drag",
        "stem": "Dựa vào văn bản “Mẻ gốm bên cửa lò”, ghép mỗi đoạn văn với mô tả chức năng phù hợp nhất:",
        "bank": [
          "Nêu hiện tượng và nghi vấn ban đầu",
          "Loại trừ biến nghi ngờ bằng đổi chỗ",
          "Chỉ ra điểm mù của cảm biến nhiệt",
          "Đề xuất phép đo bổ sung trực tiếp"
        ],
        "blanks": [
          {
            "label": "(1) Đoạn [2]:",
            "answer": "Loại trừ biến nghi ngờ bằng đổi chỗ"
          },
          {
            "label": "(2) Đoạn [1]:",
            "answer": "Nêu hiện tượng và nghi vấn ban đầu"
          }
        ],
        "explanation": "Đoạn [1]: Nêu hiện tượng và nghi vấn ban đầu. Đoạn [2]: Loại trừ biến nghi ngờ bằng đổi chỗ. Đoạn [3]: Chỉ ra điểm mù của cảm biến nhiệt. Đoạn [4]: Đề xuất phép đo bổ sung trực tiếp."
      },
      {
        "id": "T3-R07",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T3-P1",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “theo dõi ……… theo từng phút”.",
        "answer": [
          "tốc độ hạ nhiệt"
        ],
        "explanation": "Đoạn [4]: “theo dõi tốc độ hạ nhiệt theo từng phút.”"
      },
      {
        "id": "T3-R08",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T3-P1",
        "type": "mcq",
        "stem": "Thông tin nào trực tiếp nhất giúp kiểm chứng giả thuyết gió lạnh gây nứt men?",
        "options": [
          "Tên nhà cung cấp đất sét",
          "Số bát bán được tháng trước",
          "Nhiệt độ đo theo từng phút ngay sát khe cửa",
          "Màu sơn cánh cửa xưởng"
        ],
        "answer": 2,
        "explanation": "Đoạn [4]: đặt đầu dò ngay tại khe cửa theo dõi tốc độ hạ nhiệt."
      },
      {
        "id": "T3-R09",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 2,
        "passageId": "T3-P1",
        "type": "tf",
        "stem": "Đối chiếu hai nhận định sau với thông tin trực tiếp trong văn bản “Mẻ gốm bên cửa lò”:",
        "statements": [
          {
            "text": "Đặt cùng một lô đất ở hai vị trí vẫn cho tỉ lệ nứt dồn về cửa lò.",
            "answer": true
          },
          {
            "text": "Camera nhiệt trần lò đã ghi đầy đủ luồng gió lạnh ở khe cửa.",
            "answer": false
          }
        ],
        "explanation": "a) Đúng (đoạn [2]). b) Sai (đoạn [3])."
      },
      {
        "id": "T3-R10",
        "section": "doc-hieu",
        "moduleId": "dh01",
        "difficulty": 1,
        "passageId": "T3-P1",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: chỉ ra điểm mù của cảm biến nhiệt? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "3",
          "đoạn 3",
          "[3]"
        ],
        "explanation": "Đoạn [3] nêu điểm mù của camera nhiệt."
      },
      {
        "id": "T3-R11",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T3-P2",
        "type": "mcq",
        "stem": "Vì sao một thửa ruộng có góc bị úng nước vẫn có thể hiện màu xanh đậm trên ảnh?",
        "options": [
          "Vì nước úng luôn phản xạ màu xanh lục",
          "Vì mỗi điểm ảnh gộp ánh sáng trung bình trên ô đất rộng",
          "Vì ảnh vệ tinh tự xóa vùng xấu",
          "Vì cây lúa không chịu ảnh hưởng nước úng"
        ],
        "answer": 1,
        "explanation": "Đoạn [2]: điểm ảnh là trung bình của ô đất lớn nên góc úng nhỏ có thể bị lấp."
      },
      {
        "id": "T3-R12",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T3-P2",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “khoanh vùng nghi vấn lớn với bước ……… tại các ô mẫu”.",
        "answer": [
          "khảo sát thực địa"
        ],
        "explanation": "Đoạn [4]: “bước khảo sát thực địa tại các ô mẫu...”."
      },
      {
        "id": "T3-R13",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T3-P2",
        "type": "mcq",
        "stem": "Tác giả khuyên nên sử dụng ảnh vệ tinh theo vai trò nào?",
        "options": [
          "Thay thế hoàn toàn việc thăm đồng",
          "Công cụ khoanh vùng sơ bộ kết hợp kiểm tra thực địa",
          "Chỉ dùng để trang trí báo cáo",
          "Chụp một lần duy nhất cho cả năm"
        ],
        "answer": 1,
        "explanation": "Đoạn [4]: kết hợp ảnh vệ tinh để khoanh vùng nghi vấn lớn với khảo sát thực địa."
      },
      {
        "id": "T3-R14",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T3-P2",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: cảnh báo nhiễu do mây và ánh sáng? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "3",
          "đoạn 3",
          "[3]"
        ],
        "explanation": "Đoạn [3] nêu mây mỏng, sương sáng làm đổi sắc độ giữa hai ngày chụp."
      },
      {
        "id": "T3-R15",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T3-P2",
        "type": "mcq",
        "stem": "Sai lầm dễ mắc nhất khi so hai ảnh vệ tinh ở hai ngày khác nhau là gì?",
        "options": [
          "Nhầm nhiễu mây/sương thành biến động sức khỏe cây",
          "Đếm thiếu số hàng lúa",
          "Ghi sai tên huyện",
          "Không zoom đủ nhỏ"
        ],
        "answer": 0,
        "explanation": "Đoạn [3]: dễ nhầm biến động ánh sáng thành biến động sức khỏe cây trồng."
      },
      {
        "id": "T3-R16",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T3-P2",
        "type": "drag",
        "stem": "Dựa vào văn bản “Một điểm ảnh trên ruộng”, ghép mỗi đoạn văn với mô tả chức năng phù hợp nhất:",
        "bank": [
          "Mô tả cách hiểu giản lược từ ảnh màu",
          "Giải thích hiệu ứng gộp trung bình điểm ảnh",
          "Cảnh báo nhiễu do mây và ánh sáng",
          "Kết hợp ảnh vệ tinh với khảo sát mẫu"
        ],
        "blanks": [
          {
            "label": "(1) Đoạn [2]:",
            "answer": "Giải thích hiệu ứng gộp trung bình điểm ảnh"
          },
          {
            "label": "(2) Đoạn [1]:",
            "answer": "Mô tả cách hiểu giản lược từ ảnh màu"
          }
        ],
        "explanation": "Đoạn [1]: Mô tả cách hiểu giản lược từ ảnh màu. Đoạn [2]: Giải thích hiệu ứng gộp trung bình điểm ảnh. Đoạn [3]: Cảnh báo nhiễu do mây và ánh sáng. Đoạn [4]: Kết hợp ảnh vệ tinh với khảo sát mẫu."
      },
      {
        "id": "T3-R17",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T3-P2",
        "type": "text",
        "stem": "Chép nguyên văn cụm từ còn thiếu: “dễ nhầm ……… thành biến động sức khỏe cây trồng”.",
        "answer": [
          "biến động ánh sáng"
        ],
        "explanation": "Đoạn [3]: “dễ nhầm biến động ánh sáng thành biến động sức khỏe cây trồng.”"
      },
      {
        "id": "T3-R18",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T3-P2",
        "type": "mcq",
        "stem": "Thông tin nào giúp xác nhận trực tiếp tình trạng của vùng nghi ngờ sau khi xem ảnh?",
        "options": [
          "Kích thước màn hình máy tính",
          "Khảo sát rễ và mực nước tại ô mẫu thực địa",
          "Số lượt chia sẻ ảnh trên mạng",
          "Độ phân giải loa thông báo"
        ],
        "answer": 1,
        "explanation": "Đoạn [4]: khảo sát thực địa xác nhận tình trạng rễ và mực nước."
      },
      {
        "id": "T3-R19",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 2,
        "passageId": "T3-P2",
        "type": "tf",
        "stem": "Đối chiếu hai nhận định sau với thông tin trực tiếp trong văn bản “Một điểm ảnh trên ruộng”:",
        "statements": [
          {
            "text": "Một điểm ảnh vệ tinh luôn chỉ đại diện cho đúng một cây lúa riêng lẻ.",
            "answer": false
          },
          {
            "text": "Lớp mây mỏng có thể làm thay đổi sắc độ giữa hai ngày chụp.",
            "answer": true
          }
        ],
        "explanation": "a) Sai (đoạn [2]: gộp ô đất rộng hàng chục m²). b) Đúng (đoạn [3])."
      },
      {
        "id": "T3-R20",
        "section": "doc-hieu",
        "moduleId": "dh02",
        "difficulty": 1,
        "passageId": "T3-P2",
        "type": "text",
        "stem": "Đoạn nào thực hiện nhiệm vụ: giải thích hiệu ứng gộp trung bình điểm ảnh? (Ghi số đoạn: 1, 2, 3 hoặc 4)",
        "answer": [
          "2",
          "đoạn 2",
          "[2]"
        ],
        "explanation": "Đoạn [2] giải thích sự gộp ánh sáng phản xạ trên ô đất rộng."
      },
      {
        "id": "T3-S01",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C1",
        "type": "number",
        "stem": "Nội suy giá trị $y$ tại $x = 12$.",
        "answer": 66,
        "displayAnswer": "66",
        "tol": 1e-06,
        "explanation": "Độ dốc $m = \\dfrac{46-6}{8-0} = 5$, tung độ gốc $n = 6$. Vậy $y(12) = 5\\cdot 12 + 6 = 66$."
      },
      {
        "id": "T3-S02",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C1",
        "type": "mcq",
        "stem": "Khi $x = 0$, giá trị nền của $y$ bằng bao nhiêu?",
        "options": [
          "0",
          "5",
          "6",
          "11"
        ],
        "answer": 2,
        "explanation": "Đọc trực tiếp tại cột $x = 0$ trong bảng chuẩn: $n = 6$."
      },
      {
        "id": "T3-S03",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C1",
        "type": "mcq",
        "stem": "Một mẫu mới cho số chỉ $y = 96$. Ước lượng $x$ của mẫu.",
        "options": [
          "19",
          "18",
          "17",
          "9"
        ],
        "answer": 1,
        "explanation": "Giải $5x + 6 = 96 \\Rightarrow x = \\dfrac{96 - 6}{5} = 18$."
      },
      {
        "id": "T3-S04",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C1",
        "type": "number",
        "stem": "Nếu $x$ tăng $1$ đơn vị thì chỉ số $y$ tăng bao nhiêu?",
        "answer": 5,
        "displayAnswer": "5",
        "tol": 1e-06,
        "explanation": "Mức tăng $y$ trên một đơn vị $x$ chính là hệ số góc $m = 5$."
      },
      {
        "id": "T3-S05",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T3-C1",
        "type": "mcq",
        "stem": "Nếu đọc ngay khi thiết bị chưa kịp cân bằng sau khi tăng mức đầu vào từ nhỏ lên lớn, số đọc sớm thường lệch thế nào?",
        "options": [
          "Luôn trùng mức cân bằng",
          "Thấp hơn mức sau cân bằng do độ trễ",
          "Cao hơn mức sau cân bằng",
          "Không phụ thuộc thời gian chờ"
        ],
        "answer": 1,
        "explanation": "Khi chuyển từ mức thấp lên mức cao, tín hiệu tăng dần theo thời gian nên đọc sớm cho giá trị thấp hơn mức cân bằng."
      },
      {
        "id": "T3-S06",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T3-C1",
        "type": "tf",
        "stem": "Xét phạm vi sử dụng hợp lệ của đường chuẩn:",
        "statements": [
          {
            "text": "Bốn chấm chuẩn đã chứng minh chắc chắn độ dốc vẫn bằng 5 với mọi $x > 24$.",
            "answer": false
          },
          {
            "text": "Dùng mô hình tuyến tính tại $x = 32$ là phép ngoại suy.",
            "answer": true
          }
        ],
        "explanation": "a) Sai: ngoài miền $[0; 24]$ mô hình có thể phi tuyến hoặc bão hòa. b) Đúng: $32 > 24$ nên nằm ngoài miền đo."
      },
      {
        "id": "T3-S07",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T3-C1",
        "type": "number",
        "stem": "Nếu số chỉ $y$ có thể lệch tối đa $5$ đơn vị (coi hệ số chuẩn chính xác), sai lệch tối đa quy ra $x$ là bao nhiêu?",
        "answer": 1.0,
        "displayAnswer": "1",
        "tol": 0.0001,
        "explanation": "$\\Delta x = \\dfrac{\\Delta y}{m} = \\dfrac{5}{5} = 1$."
      },
      {
        "id": "T3-S08",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C1",
        "type": "number",
        "stem": "Sau một lần hiệu chỉnh, mọi tín hiệu $y$ đều tăng thêm $5$ đơn vị ở cùng $x$. Hệ số $n$ mới bằng bao nhiêu?",
        "answer": 11,
        "displayAnswer": "11",
        "tol": 1e-06,
        "explanation": "Tịnh tiến cả đường thẳng lên $5$ đơn vị giữ nguyên $m$, còn $n_{\\text{mới}} = 6 + 5 = 11$."
      },
      {
        "id": "T3-S09",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C2",
        "type": "mcq",
        "stem": "Khoảng thời gian nào có tốc độ trung bình lớn nhất?",
        "options": [
          "0–3 phút",
          "3–6 phút",
          "6–9 phút",
          "9–12 phút"
        ],
        "answer": 2,
        "explanation": "Tốc độ từng khoảng (cm/phút): 0–3 phút: 4, 3–6 phút: 8, 6–9 phút: 10, 9–12 phút: 6. Lớn nhất là 6–9 phút."
      },
      {
        "id": "T3-S10",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C2",
        "type": "mcq",
        "stem": "Riêng khoảng từ phút $3$ đến phút $9$, quãng đường tăng thêm bao nhiêu cm?",
        "options": [
          "56",
          "54",
          "55",
          "52"
        ],
        "answer": 1,
        "explanation": "$66 - 12 = 54\\text{ cm}$."
      },
      {
        "id": "T3-S11",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C2",
        "type": "number",
        "stem": "Giả sử tăng tuyến tính giữa hai mốc đầu. Giá trị quãng đường ở chính giữa khoảng đầu là bao nhiêu cm?",
        "answer": 6.0,
        "displayAnswer": "6",
        "tol": 0.0001,
        "explanation": "Trung bình cộng hai mốc đầu: $\\dfrac{0+12}{2} = 6\\text{ cm}$."
      },
      {
        "id": "T3-S12",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C2",
        "type": "number",
        "stem": "Tốc độ trung bình trong khoảng cuối cùng bằng bao nhiêu cm/phút? (nhập phân số tối giản hoặc số thập phân)",
        "answer": 6.0,
        "displayAnswer": "6",
        "tol": 0.001,
        "explanation": "$v = \\dfrac{84-66}{12-9} = 6\\text{ cm/phút}$."
      },
      {
        "id": "T3-S13",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C2",
        "type": "mcq",
        "stem": "Nếu giữ nguyên tốc độ trung bình của khoảng cuối trong thêm $3$ phút, quãng đường tích lũy sẽ đạt bao nhiêu cm?",
        "options": [
          "101",
          "103",
          "168",
          "102"
        ],
        "answer": 3,
        "explanation": "Trong thêm $3$ phút tăng thêm $18\\text{ cm}$, đạt $84 + 18 = 102\\text{ cm}$."
      },
      {
        "id": "T3-S14",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T3-C2",
        "type": "tf",
        "stem": "Xét những điều có thể suy ra chắc chắn từ bảng mốc đo:",
        "statements": [
          {
            "text": "Tốc độ tức thời chắc chắn không đổi (hằng số) trong từng khoảng.",
            "answer": false
          },
          {
            "text": "Tổng mức tăng của cả bốn khoảng luôn bằng số đọc cuối cùng (tính từ mốc 0).",
            "answer": true
          }
        ],
        "explanation": "a) Sai: các mốc rời rạc không cho biết chuyển động bên trong khoảng. b) Đúng: tổng sai phân trượt $(d_1-d_0)+(d_2-d_1)+(d_3-d_2)+(d_4-d_3) = d_4 - 0$."
      },
      {
        "id": "T3-S15",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 2,
        "caseId": "T3-C2",
        "type": "number",
        "stem": "Tỉ phần của tổng quãng đường được đi trong **hai khoảng đầu** bằng bao nhiêu? (nhập phân số tối giản)",
        "answer": 0.42857142857142855,
        "displayAnswer": "3/7",
        "tol": 0.001,
        "explanation": "$\\dfrac{36}{84} = 3/7$."
      },
      {
        "id": "T3-S16",
        "section": "khoa-hoc",
        "moduleId": "kh01",
        "difficulty": 1,
        "caseId": "T3-C2",
        "type": "mcq",
        "stem": "Nếu bánh xe quay tại chỗ trên một đoạn trơn, bộ mã hóa chỉ đếm số vòng quay sẽ gặp lỗi gì?",
        "options": [
          "Đo chính xác vận tốc thực",
          "Cộng thêm quãng đường giả dù vật chưa tiến",
          "Tự nhận ra trượt từ số vòng",
          "Tự trừ phần quãng đường cũ"
        ],
        "answer": 1,
        "explanation": "Cảm biến đếm vòng không phân biệt được lăn thật hay trượt quay tại chỗ, nên sẽ cộng dồn quãng đường sai."
      },
      {
        "id": "T3-S17",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C3",
        "type": "number",
        "stem": "Chi phí tăng thêm cho mỗi đơn vị lợi ích tăng khi chuyển từ **A** sang **B** là bao nhiêu? (nhập phân số tối giản hoặc số thập phân)",
        "answer": 0.3333333333333333,
        "displayAnswer": "1/3",
        "tol": 0.0001,
        "explanation": "$\\dfrac{\\Delta\\text{CP}}{\\Delta\\text{LI}} = \\dfrac{9-5}{84-72} = 1/3$."
      },
      {
        "id": "T3-S18",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C3",
        "type": "mcq",
        "stem": "Với ngân sách chi phí tối đa $9$, cấu hình nào cho lợi ích lớn nhất trong số hợp lệ?",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answer": 1,
        "explanation": "Các cấu hình có chi phí $\\le 9$ là: A (72), B (84), C (80). Cao nhất là **B**."
      },
      {
        "id": "T3-S19",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C3",
        "type": "mcq",
        "stem": "Cấu hình nào bị một cấu hình khác vượt trội về lợi ích tại đúng cùng mức chi phí?",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answer": 2,
        "explanation": "**C** (80, chi phí 9) bị **B** (84, cùng chi phí 9) trội hoàn toàn."
      },
      {
        "id": "T3-S20",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C3",
        "type": "number",
        "stem": "Nâng từ **B** lên **D**, lợi ích tăng thêm bao nhiêu đơn vị?",
        "answer": 8,
        "displayAnswer": "8",
        "tol": 1e-06,
        "explanation": "$92 - 84 = 8$ đơn vị."
      },
      {
        "id": "T3-S21",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C3",
        "type": "mcq",
        "stem": "Để đạt lợi ích ít nhất $85$, chi phí tối thiểu trong bảng bằng bao nhiêu?",
        "options": [
          "13",
          "26",
          "15",
          "11"
        ],
        "answer": 0,
        "explanation": "Chỉ cấu hình **D** đạt lợi ích $\\ge 85$, với chi phí $13$."
      },
      {
        "id": "T3-S22",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T3-C3",
        "type": "tf",
        "stem": "Đánh giá hai kết luận sau từ bảng:",
        "statements": [
          {
            "text": "Ở trần chi phí 13, cấu hình D cho lợi ích cao nhất.",
            "answer": true
          },
          {
            "text": "A có chi phí thấp nhất nên luôn cho lợi ích cao nhất ở mọi mức trần chi phí.",
            "answer": false
          }
        ],
        "explanation": "a) Đúng. b) Sai: khi trần chi phí tăng lên, các cấu hình khác như B hoặc D cho lợi ích cao hơn hẳn A."
      },
      {
        "id": "T3-S23",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C3",
        "type": "number",
        "stem": "Chạy **A** một lượt và **D** một lượt. Lợi ích trung bình mỗi lượt bằng bao nhiêu?",
        "answer": 82.0,
        "displayAnswer": "82",
        "tol": 0.0001,
        "explanation": "$\\dfrac{72 + 92}{2} = 82$."
      },
      {
        "id": "T3-S24",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T3-C3",
        "type": "mcq",
        "stem": "Để đánh giá công bằng hiệu quả tổng thể của các cấu hình trong thực tế, nguyên tắc nào quan trọng nhất?",
        "options": [
          "Chỉ giữ lại lượt cho kết quả cao nhất",
          "Thử nghiệm cùng điều kiện đầu vào và chỉ tiêu phản ánh toàn bộ phạm vi cần xử lý",
          "Tăng cỡ mẻ riêng cho cấu hình tốt",
          "So sánh theo độ dài tên mã"
        ],
        "answer": 1,
        "explanation": "Đánh giá khoa học đòi hỏi kiểm soát đầu vào đồng nhất (công bằng) và dùng chỉ tiêu bao quát đúng mục tiêu thực tế."
      },
      {
        "id": "T3-S25",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C4",
        "type": "mcq",
        "stem": "Khi **B tắt**, riêng biện pháp tăng quạt gió (bật A) làm đáp ứng tăng bao nhiêu?",
        "options": [
          "7",
          "5",
          "4",
          "3"
        ],
        "answer": 1,
        "explanation": "$19 - 14 = 5$."
      },
      {
        "id": "T3-S26",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C4",
        "type": "number",
        "stem": "Nếu hai hiệu ứng riêng chỉ **cộng đơn thuần** với nhau (không tương tác), giá trị dự báo cho ô bật cả A lẫn B là bao nhiêu?",
        "answer": 25,
        "displayAnswer": "25",
        "tol": 1e-06,
        "explanation": "$\\Delta A = 19-14=5$, $\\Delta B = 20-14=6$. Dự báo $= 14 + 5 + 6 = 25$."
      },
      {
        "id": "T3-S27",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C4",
        "type": "number",
        "stem": "Khi **A đang bật**, hiệu ứng của việc bật B (đảo lớp mỏng) là bao nhiêu?",
        "answer": 11,
        "displayAnswer": "11",
        "tol": 1e-06,
        "explanation": "$30 - 19 = 11$."
      },
      {
        "id": "T3-S28",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T3-C4",
        "type": "mcq",
        "stem": "Phép kiểm chứng nào giúp tách riêng tác động thực của hai yếu tố khỏi sai lệch do cách thu gom/đo đạc?",
        "options": [
          "Tăng thời gian riêng cho ô tốt nhất",
          "Đo cả phần chính thu được lẫn phần tồn/thất thoát còn lại trong cùng quy trình",
          "Chỉ đọc lặp lại một ô nhiều lần",
          "Đổi thứ tự ghi chép trong bảng"
        ],
        "answer": 1,
        "explanation": "Đo đủ cả phần thu được lẫn phần còn lại giúp phân biệt tăng hiệu suất tạo ra hay chỉ giảm hao hụt lúc thu."
      },
      {
        "id": "T3-S29",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T3-C4",
        "type": "mcq",
        "stem": "Phần vượt (tương tác cộng hưởng) so với dự báo cộng đơn thuần ở ô bật cả hai bằng bao nhiêu?",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "answer": 1,
        "explanation": "$30 - 25 = 5$."
      },
      {
        "id": "T3-S30",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 1,
        "caseId": "T3-C4",
        "type": "number",
        "stem": "Nếu một nửa số lượt dùng (A bật, B tắt) và nửa còn lại dùng (A bật, B bật), giá trị đáp ứng trung bình dự báo là bao nhiêu?",
        "answer": 24.5,
        "displayAnswer": "49/2",
        "tol": 0.0001,
        "explanation": "$\\dfrac{19 + 30}{2} = 49/2$."
      },
      {
        "id": "T3-S31",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T3-C4",
        "type": "tf",
        "stem": "Xét hai cách diễn giải bảng $2\\times 2$ trên:",
        "statements": [
          {
            "text": "Chỉ hai ô trên đường chéo (cả hai tắt và cả hai bật) đã đủ tách riêng hiệu ứng của A và B.",
            "answer": false
          },
          {
            "text": "Mức tăng do bật A khác nhau giữa hai cột (khi B tắt và khi B bật).",
            "answer": true
          }
        ],
        "explanation": "a) Sai: thiếu hai ô trung gian không thể tách tác động riêng. b) Đúng: khi B tắt A tăng 5; khi B bật A tăng 10 ≠ 5."
      },
      {
        "id": "T3-S32",
        "section": "khoa-hoc",
        "moduleId": "kh03",
        "difficulty": 2,
        "caseId": "T3-C4",
        "type": "mcq",
        "stem": "Tình huống nào làm suy yếu mạnh nhất việc quy chênh lệch kết quả cho đúng hai biện pháp A và B?",
        "options": [
          "Xáo ngẫu nhiên thứ tự chạy cấu hình",
          "Dùng cùng đơn vị đo cho mọi ô",
          "Đánh mã mẫu ẩn trước khi đọc số",
          "Một nhóm mẫu bị đặt lệch điều kiện môi trường (biến nhiễu)"
        ],
        "answer": 3,
        "explanation": "Ngẫu nhiên hóa, cùng đơn vị và làm mù giúp tăng độ tin cậy; riêng biến nhiễu môi trường làm sai lệch nhân quả."
      },
      {
        "id": "T3-S33",
        "section": "khoa-hoc",
        "moduleId": "kh02",
        "difficulty": 1,
        "caseId": "T3-C5",
        "type": "number",
        "stem": "Phần chưa giải trình của thức ăn khô là bao nhiêu kg?",
        "answer": 5,
        "displayAnswer": "5",
        "tol": 1e-06,
        "explanation": "$64 + 36 - 30 - 65 = 5\\text{ kg}$."
      },
      {
        "id": "T3-S34",
        "section": "khoa-hoc",
        "moduleId": "kh02",
        "difficulty": 1,
        "caseId": "T3-C5",
        "type": "mcq",
        "stem": "Nếu coi không thất thoát và chỉ dùng các dòng đã ghi, tồn cuối dự báo bằng bao nhiêu kg?",
        "options": [
          "72",
          "73",
          "140",
          "70"
        ],
        "answer": 3,
        "explanation": "$64 + 36 - 30 = 70\\text{ kg}$."
      },
      {
        "id": "T3-S35",
        "section": "khoa-hoc",
        "moduleId": "kh02",
        "difficulty": 1,
        "caseId": "T3-C5",
        "type": "number",
        "stem": "Phần chưa giải trình chiếm tỉ phần bao nhiêu trong tổng lượng sẵn có (đầu kỳ + vào)? (nhập phân số tối giản)",
        "answer": 0.05,
        "displayAnswer": "1/20",
        "tol": 0.0001,
        "explanation": "$\\dfrac{5}{64+36} = \\dfrac{5}{100} = 1/20$."
      },
      {
        "id": "T3-S36",
        "section": "khoa-hoc",
        "moduleId": "kh02",
        "difficulty": 1,
        "caseId": "T3-C5",
        "type": "mcq",
        "stem": "Cân khay vụn bị lẫn cả khối lượng vỏ khay. Bước nào sửa trực tiếp sai lệch này?",
        "options": [
          "Trừ đúng khối lượng khay rỗng (trừ bì)",
          "Trừ tổng lượng nhập",
          "Cộng thêm số ca vận hành",
          "Nhân kết quả với số ca"
        ],
        "answer": 0,
        "explanation": "Khối lượng vật chất thực = tổng cân − khối lượng khay rỗng."
      },
      {
        "id": "T3-S37",
        "section": "khoa-hoc",
        "moduleId": "kh02",
        "difficulty": 1,
        "caseId": "T3-C5",
        "type": "mcq",
        "stem": "Phát hiện một phiếu xuất $3\\text{ kg}$ bị bỏ sót chưa nhập sổ. Sau khi bổ sung, phần chưa giải trình còn bao nhiêu kg?",
        "options": [
          "0",
          "4",
          "2",
          "3"
        ],
        "answer": 2,
        "explanation": "$5 - 3 = 2\\text{ kg}$."
      },
      {
        "id": "T3-S38",
        "section": "khoa-hoc",
        "moduleId": "kh02",
        "difficulty": 2,
        "caseId": "T3-C5",
        "type": "number",
        "stem": "Nếu tồn đầu và tồn cuối mỗi số có thể sai tối đa $\\pm 1\\text{ kg}$ (hai dòng vào/ra chính xác), phần chưa giải trình thực **lớn nhất** có thể bằng bao nhiêu kg?",
        "answer": 7,
        "displayAnswer": "7",
        "tol": 1e-06,
        "explanation": "Cực đại khi đầu kỳ $= 65$ và cuối kỳ $= 64$: $(65) + 36 - 30 - (64) = 7\\text{ kg}$."
      },
      {
        "id": "T3-S39",
        "section": "khoa-hoc",
        "moduleId": "kh02",
        "difficulty": 2,
        "caseId": "T3-C5",
        "type": "tf",
        "stem": "Đánh giá hai nhận định về con số chênh lệch:",
        "statements": [
          {
            "text": "Mọi phần chưa giải trình đều chứng minh chắc chắn đã có thất thoát vật lý.",
            "answer": false
          },
          {
            "text": "Sai số kiểm kê cuối kỳ có thể tạo ra chênh lệch dù dòng ra đã ghi đủ.",
            "answer": true
          }
        ],
        "explanation": "a) Sai: có thể do sót chứng từ hoặc sai số cân. b) Đúng."
      },
      {
        "id": "T3-S40",
        "section": "khoa-hoc",
        "moduleId": "kh02",
        "difficulty": 1,
        "caseId": "T3-C5",
        "type": "number",
        "stem": "Kỳ sau bắt đầu ở $65\\text{ kg}$, dự kiến xuất $30\\text{ kg}$ và không thất thoát. Muốn kết thúc ở mức $64\\text{ kg}$ thì cần nhập bao nhiêu kg?",
        "answer": 29,
        "displayAnswer": "29",
        "tol": 1e-06,
        "explanation": "Nhập $= 64 - 65 + 30 = 29\\text{ kg}$."
      }
    ]
  }
];

export const BONUS_DRILLS = [
  {
    "section": "khoa-hoc",
    "moduleId": "kh02",
    "difficulty": 1,
    "caseId": "DR-MIX",
    "type": "number",
    "stem": "Nguồn II đóng góp tổng năng lượng bao nhiêu kJ?",
    "answer": 170,
    "displayAnswer": "170",
    "tol": 1e-06,
    "explanation": "$10\\text{ kg} \\times 17\\text{ kJ/kg} = 170\\text{ kJ}$.",
    "id": "DR-01"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh02",
    "difficulty": 2,
    "caseId": "DR-MIX",
    "type": "number",
    "stem": "Sau khi trộn đều toàn bộ hai nguồn trong bảng, năng lượng riêng của hỗn hợp là bao nhiêu kJ/kg? (nhập phân số tối giản)",
    "answer": 12.875,
    "displayAnswer": "103/8",
    "tol": 0.0001,
    "explanation": "$\\dfrac{6\\cdot 6 + 10\\cdot 17}{6+10} = \\dfrac{206}{16} = \\dfrac{103}{8} = 12{,}875\\text{ kJ/kg}$.",
    "id": "DR-02"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh02",
    "difficulty": 2,
    "caseId": "DR-MIX",
    "type": "number",
    "stem": "Để hỗn hợp đạt đúng trung điểm của $6$ và $17$ ($11{,}5\\text{ kJ/kg}$) chỉ bằng cách thêm từ nguồn ít hơn (nguồn I), cần thêm bao nhiêu kg nguồn I?",
    "answer": 4,
    "displayAnswer": "4",
    "tol": 1e-06,
    "explanation": "Đúng trung điểm khi khối lượng hai nguồn bằng nhau: $10 - 6 = 4\\text{ kg}$.",
    "id": "DR-03"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh02",
    "difficulty": 1,
    "caseId": "DR-MIX",
    "type": "mcq",
    "stem": "Nước ẩm thấm vào viên nén nhưng không sinh năng lượng cháy. Năng lượng riêng trên $1\\text{ kg}$ viên ẩm sẽ thay đổi thế nào?",
    "options": [
      "Giữ nguyên",
      "Giảm đi",
      "Tăng lên",
      "Bằng hai lần trước đó"
    ],
    "answer": 1,
    "explanation": "Tử số (tổng năng lượng) giữ nguyên, mẫu số (tổng khối lượng) tăng do nước ẩm nên tỉ số giảm.",
    "id": "DR-04"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh04",
    "difficulty": 1,
    "caseId": "DR-MOD",
    "type": "number",
    "stem": "Sai lệch của mô hình **Q** tại $x = 3$ bằng bao nhiêu?",
    "answer": 23,
    "displayAnswer": "23",
    "tol": 1e-06,
    "explanation": "$Q(3) = 5 + 4\\cdot 9 = 41$. Sai lệch $= |18 - 41| = 23$.",
    "id": "DR-05"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh04",
    "difficulty": 1,
    "caseId": "DR-MOD",
    "type": "mcq",
    "stem": "Mô hình **L** dự báo bao nhiêu tại $x = 3$ và mô hình nào ưu tiên hơn ở mốc này?",
    "options": [
      "17 — ưu tiên L",
      "17 — ưu tiên Q",
      "41 — ưu tiên Q",
      "18 — hai mô hình như nhau"
    ],
    "answer": 0,
    "explanation": "$L(3) = 5 + 4\\cdot 3 = 17$ (sai lệch $1$ << $23$ của Q) nên ưu tiên L.",
    "id": "DR-06"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh04",
    "difficulty": 2,
    "caseId": "DR-MOD",
    "type": "mcq",
    "stem": "Nếu chỉ thử thêm một mốc trong $\\{0, 1, 2, 5\\}$ để hai mô hình tách xa nhau nhất, nên chọn mức nào?",
    "options": [
      "0",
      "1",
      "2",
      "5"
    ],
    "answer": 3,
    "explanation": "$|Q(x)-L(x)| = 4x(x-1)$. Tại $x=0,1$: $0$; $x=2$: $8$; $x=5$: $80$ (tách xa nhất!).",
    "id": "DR-07"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh04",
    "difficulty": 2,
    "caseId": "DR-MOD",
    "type": "tf",
    "stem": "Đánh giá giá trị phân biệt của hai mô hình L và Q:",
    "statements": [
      {
        "text": "Tại $x = 1$, hai mô hình cho cùng giá trị dự báo là 9.",
        "answer": true
      },
      {
        "text": "Vì cùng khớp tại $x=0$ và $x=1$ nên hai mô hình trùng nhau tại mọi $x$.",
        "answer": false
      }
    ],
    "explanation": "a) Đúng ($L(1)=Q(1)=9$). b) Sai: từ $x>1$ trở đi chúng tách nhau mạnh.",
    "id": "DR-08"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh02",
    "difficulty": 1,
    "caseId": "DR-PAIR",
    "type": "number",
    "stem": "Độ lệch trung bình có dấu $\\bar{d}$ của đầu dò B so với đầu dò A bằng bao nhiêu?",
    "answer": 2.0,
    "displayAnswer": "2",
    "tol": 1e-06,
    "explanation": "Các độ lệch: $-2, +2, +5, +3$. Trung bình $= (-2+2+5+3)/4 = 2$.",
    "id": "DR-09"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh02",
    "difficulty": 1,
    "caseId": "DR-PAIR",
    "type": "number",
    "stem": "Độ lệch tuyệt đối trung bình (MAE) của bốn cặp bằng bao nhiêu?",
    "answer": 3.0,
    "displayAnswer": "3",
    "tol": 1e-06,
    "explanation": "$(|-2|+|2|+|5|+|3|)/4 = 12/4 = 3$.",
    "id": "DR-10"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh02",
    "difficulty": 1,
    "caseId": "DR-PAIR",
    "type": "number",
    "stem": "Dùng độ lệch trung bình để quy gần đúng B về A: số đọc $B = 41$ được hiệu chỉnh thành bao nhiêu?",
    "answer": 39,
    "displayAnswer": "39",
    "tol": 1e-06,
    "explanation": "$A_{\\text{ước}} = B - \\bar{d} = 41 - 2 = 39$.",
    "id": "DR-11"
  },
  {
    "section": "khoa-hoc",
    "moduleId": "kh02",
    "difficulty": 2,
    "caseId": "DR-PAIR",
    "type": "mcq",
    "stem": "Nếu B luôn đặt gần nguồn sáng hơn A, việc đổi chỗ hai đầu dò nhằm mục đích gì?",
    "options": [
      "Tách ảnh hưởng vị trí khỏi ảnh hưởng riêng của thiết bị",
      "Loại bỏ nhu cầu đo đồng thời",
      "Biến A thành thiết bị chuẩn tuyệt đối",
      "Tăng số nguồn sáng"
    ],
    "answer": 0,
    "explanation": "Đổi chỗ (đảo vị trí) giúp loại biến nhiễu khoảng cách tới nguồn sáng.",
    "id": "DR-12"
  },
  {
    "section": "toan",
    "moduleId": "t01",
    "difficulty": 1,
    "type": "number",
    "stem": "Tìm số nguyên dương nhỏ nhất chia cho $3$ dư $2$ và chia cho $5$ dư $1$.",
    "answer": 11,
    "displayAnswer": "11",
    "tol": 1e-06,
    "explanation": "Các số chia $5$ dư $1$ là $1, 6, 11, 16, \\dots$. Số nhỏ nhất chia $3$ dư $2$ trong dãy này là $11$ ($11 = 3\\cdot 3 + 2$).",
    "id": "DR-13"
  },
  {
    "section": "toan",
    "moduleId": "t01",
    "difficulty": 2,
    "type": "mcq",
    "stem": "Số dư khi lấy $2025^{2025!}$ chia cho $4$ bằng bao nhiêu?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": 1,
    "explanation": "Vì $2025 \\equiv 1 \\pmod 4$ nên $2025^k \\equiv 1^k = 1 \\pmod 4$ với mọi số mũ nguyên dương $k$.",
    "id": "DR-14"
  },
  {
    "section": "toan",
    "moduleId": "t01",
    "difficulty": 2,
    "type": "number",
    "stem": "Tính số mũ của thừa số nguyên tố $5$ trong phân tích $2025!$ (công thức Legendre).",
    "answer": 505,
    "displayAnswer": "505",
    "tol": 1e-06,
    "explanation": "$\\lfloor 2025/5\\rfloor + \\lfloor 2025/25\\rfloor + \\lfloor 2025/125\\rfloor + \\lfloor 2025/625\\rfloor = 405 + 81 + 16 + 3 = 505$.",
    "id": "DR-15"
  },
  {
    "section": "toan",
    "moduleId": "t02",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Hàm số nào dưới đây là hàm số chẵn trên $\\mathbb{R}$?",
    "options": [
      "$y = \\cos x$",
      "$y = 2^x$",
      "$y = x + 4$",
      "$y = x^3$"
    ],
    "answer": 0,
    "explanation": "$\\cos(-x) = \\cos x$ với mọi $x\\in\\mathbb{R}$. Ba hàm còn lại đều không thỏa $f(-x)=f(x)$.",
    "id": "DR-16"
  },
  {
    "section": "toan",
    "moduleId": "t02",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Tìm tham số $m$ để hàm số $f(x) = \\dfrac{x^2-4x+3}{x-1}$ (khi $x\\ne 1$) và $f(1) = 2m - 1$ liên tục tại $x = 1$.",
    "options": [
      "$m = 0$",
      "$m = 1/2$",
      "$m = -1$",
      "$m = -1/2$"
    ],
    "answer": 3,
    "explanation": "$\\lim_{x\\to 1}\\dfrac{(x-1)(x-3)}{x-1} = 1-3 = -2$. Liên tục khi $2m - 1 = -2 \\Rightarrow m = -\\dfrac{1}{2}$.",
    "id": "DR-17"
  },
  {
    "section": "toan",
    "moduleId": "t02",
    "difficulty": 1,
    "type": "number",
    "stem": "Hệ số góc tiếp tuyến của đồ thị $y = \\dfrac{x-1}{x+1}$ tại giao điểm với trục tung là bao nhiêu?",
    "answer": 2,
    "displayAnswer": "2",
    "tol": 1e-06,
    "explanation": "$y' = \\dfrac{2}{(x+1)^2}$. Giao trục tung tại $x=0 \\Rightarrow y'(0) = 2$.",
    "id": "DR-18"
  },
  {
    "section": "toan",
    "moduleId": "t03",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Họ nguyên hàm của $f(x) = \\dfrac{1}{x} + \\sin x$ trên khoảng không chứa $0$ là:",
    "options": [
      "$\\ln x - \\cos x + C$",
      "$-\\frac{1}{x^2} - \\cos x + C$",
      "$\\ln|x| + \\cos x + C$",
      "$\\ln|x| - \\cos x + C$"
    ],
    "answer": 3,
    "explanation": "$\\int \\frac{1}{x}\\,dx = \\ln|x|$ (nhớ trị tuyệt đối!) và $\\int \\sin x\\,dx = -\\cos x$.",
    "id": "DR-19"
  },
  {
    "section": "toan",
    "moduleId": "t03",
    "difficulty": 2,
    "type": "mcq",
    "stem": "Biết $F(x)$ là nguyên hàm của $f(x)$ thỏa $F(-1) = 2$ và $F(3) = \\frac{11}{2}$. Tính $I = \\int_3^{-1} [2f(x) - x]\\,dx$.",
    "options": [
      "$3$",
      "$11$",
      "$19/2$",
      "$-3$"
    ],
    "answer": 3,
    "explanation": "Đảo cận: $I = -\\int_{-1}^{3}[2f(x)-x]\\,dx = -\\left[2(F(3)-F(-1)) - \\left(\\frac{x^2}{2}\\right)_{-1}^3\\right] = -(2\\cdot\\frac{7}{2} - 4) = -(7-4) = -3$.",
    "id": "DR-20"
  },
  {
    "section": "toan",
    "moduleId": "t03",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Cho $\\int_0^2 g(x)f'(x)\\,dx = 2$ và $\\int_0^2 g'(x)f(x)\\,dx = 3$. Tính $\\int_0^2 [g(x)f(x)]'\\,dx$.",
    "options": [
      "$1$",
      "$6$",
      "$5$",
      "$-1$"
    ],
    "answer": 2,
    "explanation": "Theo đạo hàm tích: $(gf)' = g'f + gf'$. Suy ra $\\int_0^2 (gf)'\\,dx = 3 + 2 = 5$.",
    "id": "DR-21"
  },
  {
    "section": "toan",
    "moduleId": "t04",
    "difficulty": 1,
    "type": "number",
    "stem": "Thể tích khối hộp chữ nhật có ba kích thước $3, 4, 5$ bằng bao nhiêu?",
    "answer": 60,
    "displayAnswer": "60",
    "tol": 1e-06,
    "explanation": "$V = 3 \\times 4 \\times 5 = 60$.",
    "id": "DR-22"
  },
  {
    "section": "toan",
    "moduleId": "t04",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Trong $Oxyz$, mặt cầu $(S): x^2+y^2+z^2+2x-2z-7=0$ có **đường kính** bằng bao nhiêu?",
    "options": [
      "$3$",
      "$\\sqrt{15}$",
      "$\\sqrt{7}$",
      "$6$"
    ],
    "answer": 3,
    "explanation": "Tâm $I(-1;0;1)$, $R = \\sqrt{(-1)^2+0^2+1^2 - (-7)} = \\sqrt{9} = 3$. Đường kính $d = 2R = 6$ (tránh bẫy chọn $3$!).",
    "id": "DR-23"
  },
  {
    "section": "toan",
    "moduleId": "t04",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Trong $Oxyz$, cho $\\vec{a} = (2;-1;4)$ và $\\vec{b} = \\vec{i} - 3\\vec{k}$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng:",
    "options": [
      "$-10$",
      "$-11$",
      "$5$",
      "$-13$"
    ],
    "answer": 0,
    "explanation": "$\\vec{b} = (1;0;-3) \\Rightarrow \\vec{a}\\cdot\\vec{b} = 2(1) + (-1)(0) + 4(-3) = -10$.",
    "id": "DR-24"
  },
  {
    "section": "toan",
    "moduleId": "t05",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Số lượng vi khuẩn tuân theo $S(t) = S(0)\\cdot 2^t$. Sau $3$ phút có $625$ nghìn con. Số vi khuẩn ban đầu $S(0)$ là bao nhiêu con?",
    "options": [
      "$78\\,125$",
      "$78\\,215$",
      "$87\\,215$",
      "$62\\,500$"
    ],
    "answer": 0,
    "explanation": "$625\\,000 = S(0)\\cdot 2^3 = 8\\,S(0) \\Rightarrow S(0) = 625\\,000 / 8 = 78\\,125$ con.",
    "id": "DR-25"
  },
  {
    "section": "toan",
    "moduleId": "t05",
    "difficulty": 2,
    "type": "number",
    "stem": "Cho $8^x, 4^4, 2$ theo thứ tự lập thành cấp số nhân; và $\\log_2 45, \\log_2 y, \\log_2 x$ lập thành cấp số cộng ($x,y>0$). Tìm $y$.",
    "answer": 15,
    "displayAnswer": "15",
    "tol": 1e-06,
    "explanation": "CSN: $8^x \\cdot 2 = (4^4)^2 \\Rightarrow 2^{3x+1} = 2^{16} \\Rightarrow x = 5$. CSC: $2\\log_2 y = \\log_2(45\\cdot 5) = \\log_2 225 \\Rightarrow y = 15$.",
    "id": "DR-26"
  },
  {
    "section": "toan",
    "moduleId": "t05",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Nghiệm của phương trình $\\sin 2x = 1$ là:",
    "options": [
      "$x = \\frac{1}{2} + k2\\pi$",
      "$x = \\frac{1}{2} + k\\pi$",
      "$x = \\frac{\\pi}{4} + k\\pi$",
      "$x = k\\pi$"
    ],
    "answer": 2,
    "explanation": "$2x = \\frac{\\pi}{2} + k2\\pi \\Rightarrow x = \\frac{\\pi}{4} + k\\pi\\; (k\\in\\mathbb{Z})$.",
    "id": "DR-27"
  },
  {
    "section": "toan",
    "moduleId": "t06",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Số cách xếp $4$ bạn $A, B, C, D$ vào $4$ ghế theo hàng ngang là:",
    "options": [
      "$4$",
      "$8$",
      "$16$",
      "$24$"
    ],
    "answer": 3,
    "explanation": "Số hoán vị $4! = 4\\cdot 3\\cdot 2\\cdot 1 = 24$.",
    "id": "DR-28"
  },
  {
    "section": "toan",
    "moduleId": "t06",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Một tổ gồm $5$ nữ và $7$ nam. Chọn ngẫu nhiên $2$ bạn. Xác suất để có cả nam lẫn nữ là:",
    "options": [
      "$1/6$",
      "$35/66$",
      "$1/3$",
      "$3/55$"
    ],
    "answer": 1,
    "explanation": "$P = \\dfrac{5\\cdot 7}{C_{12}^2} = \\dfrac{35}{66}$.",
    "id": "DR-29"
  },
  {
    "section": "toan",
    "moduleId": "t06",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Một nhóm $10$ học sinh (có An và Bình) xếp ngẫu nhiên thành hàng ngang. Xác suất để An và Bình đứng cạnh nhau là:",
    "options": [
      "$1/4$",
      "$1/5$",
      "$2/5$",
      "$1/10$"
    ],
    "answer": 1,
    "explanation": "Buộc cặp (An, Bình): $2!\\cdot 9!$ cách. Chia cho $10!$ được $\\dfrac{2}{10} = \\dfrac{1}{5}$.",
    "id": "DR-30"
  },
  {
    "section": "toan",
    "moduleId": "t06",
    "difficulty": 2,
    "type": "mcq",
    "stem": "Cho đa giác đều $16$ đỉnh. Chọn ngẫu nhiên $3$ đỉnh làm tam giác. Xác suất thu được **tam giác vuông** là:",
    "options": [
      "$3/14$",
      "$6/7$",
      "$1/5$",
      "$2/3$"
    ],
    "answer": 2,
    "explanation": "Có $8$ đường kính. Mỗi đường kính nối với $14$ đỉnh còn lại tạo $14$ tam giác vuông (mỗi tam giác vuông nội tiếp có đúng 1 đường kính nên không trùng). Số tam giác vuông $= 8\\cdot 14 = 112$. Tổng $C_{16}^3 = 560$. Vậy $P = \\dfrac{112}{560} = \\dfrac{1}{5}$.",
    "id": "DR-31"
  },
  {
    "section": "toan",
    "moduleId": "t06",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Có bao nhiêu số tự nhiên có $3$ chữ số dạng $\\overline{abc}$ với $a,b,c\\in\\{0,1,2,3,4,5,6\\}$ thỏa $a < b < c$?",
    "options": [
      "$30$",
      "$20$",
      "$40$",
      "$120$"
    ],
    "answer": 1,
    "explanation": "Vì $a \\ge 1$ nên $a, b, c$ phải được chọn từ $\\{1,2,3,4,5,6\\}$. Mỗi bộ $3$ số phân biệt sắp xếp duy nhất thành $a < b < c$, có $C_6^3 = 20$ số.",
    "id": "DR-32"
  },
  {
    "section": "toan",
    "moduleId": "t01",
    "difficulty": 1,
    "type": "number",
    "stem": "Từ các chữ số $\\{2,3,4,5,6\\}$, có thể lập được bao nhiêu số tự nhiên **bé hơn 500** (không yêu cầu khác nhau)?",
    "answer": 105,
    "displayAnswer": "105",
    "tol": 1e-06,
    "explanation": "1 chữ số: $5$. 2 chữ số: $5\\cdot 5 = 25$. 3 chữ số bé hơn $500$ ($a\\in\\{2,3,4\\}$): $3\\cdot 5\\cdot 5 = 75$. Tổng $= 5 + 25 + 75 = 105$.",
    "id": "DR-33"
  },
  {
    "section": "toan",
    "moduleId": "t01",
    "difficulty": 2,
    "type": "number",
    "stem": "Có bao nhiêu ước dương của $405$ mà **không có chữ số nào là số nguyên tố** ($2, 3, 5, 7$)?",
    "answer": 3,
    "displayAnswer": "3",
    "tol": 1e-06,
    "explanation": "Các ước dương của $405$ là [1, 3, 5, 9, 15, 27, 45, 81, 135, 405]. Loại mọi số có chữ số $2,3,5,7$, còn lại: [1, 9, 81] $\\Rightarrow$ có $3$ ước.",
    "id": "DR-34"
  },
  {
    "section": "toan",
    "moduleId": "t04",
    "difficulty": 1,
    "type": "mcq",
    "stem": "Cho tam giác $ABC$ có $AB = 2$, $AC = 4$, $BC = 3$. Giá trị $\\cos C$ bằng:",
    "options": [
      "$7/8$",
      "$-3/16$",
      "$11/16$",
      "$-1/4$"
    ],
    "answer": 0,
    "explanation": "$\\cos C = \\dfrac{AC^2 + BC^2 - AB^2}{2\\cdot AC\\cdot BC} = \\dfrac{16 + 9 - 4}{24} = \\dfrac{21}{24} = \\dfrac{7}{8}$.",
    "id": "DR-35"
  },
  {
    "section": "toan",
    "moduleId": "t05",
    "difficulty": 3,
    "type": "mcq",
    "stem": "Xét dãy số ghép nhóm: $1,\\; 1, 3,\\; 1, 3, 5,\\; 1, 3, 5, 7, \\dots$ Số hạng thứ $2026$ của dãy bằng bao nhiêu?",
    "options": [
      "15",
      "17",
      "19",
      "23"
    ],
    "answer": 2,
    "explanation": "Tổng số hạng của $63$ nhóm đầu $= \\frac{63\\cdot 64}{2} = 2016$. Vậy số hạng thứ $2026$ là phần tử thứ $10$ của nhóm thứ $64$: $2\\cdot 10 - 1 = 19$.",
    "id": "DR-36"
  }
];

export const ALL_QUESTIONS = [
  ...MOCK_EXAMS.flatMap((e) => e.questions),
  ...BONUS_DRILLS,
];

export function getExamById(id) {
  return MOCK_EXAMS.find((e) => e.id === id) || null;
}

export function getQuestionById(id) {
  return ALL_QUESTIONS.find((q) => q.id === id) || null;
}

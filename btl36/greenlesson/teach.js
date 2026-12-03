/* GreenLesson — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.rc2 = {
    goals: [
      "Phân biệt kinh tế tuyến tính với kinh tế tuần hoàn và giải thích vì sao vòng vật liệu kín lại giảm khai thác.",
      "Áp dụng thứ tự ưu tiên 3R: giảm thiểu, tái sử dụng, tái chế.",
      "Tính tỉ lệ nguyên liệu tái chế và nguyên liệu mới từ tỉ lệ thu gom và tỉ lệ tái chế."
    ],
    hook: "Một nhà máy dùng 100 tấn nhựa mỗi ngày. Nếu thu gom được 60 phần trăm và trong số đó tái chế được 70 phần trăm, chỉ 42 tấn quay lại sản xuất; 58 tấn vẫn phải khai thác mới và cuối vòng đời thành rác. Chỉ cần nâng tỉ lệ tái chế trong phần thu gom lên 90 phần trăm, nguyên liệu mới giảm còn 46 tấn. Vòng vật liệu càng kín, áp lực lên tài nguyên càng nhỏ.",
    sections: [
      {
        kicker: "TUYẾN TÍNH",
        title: "Khai thác, sản xuất, dùng một lần rồi thải bỏ",
        paragraphs: [
          "Kinh tế tuyến tính coi tài nguyên là vô hạn: khai thác nguyên liệu, sản xuất, tiêu dùng rồi thải bỏ. Mỗi vòng như vậy tạo ra hai áp lực cùng lúc: đầu vào phải khai thác mới và đầu ra phải chôn lấp hoặc đốt. Khi dân số và tiêu dùng tăng, cả hai đầu đều vượt sức chịu của môi trường.",
          "Sản phẩm dùng một lần làm vòng đời rất ngắn, nên tốc độ khai thác phải cao để bù. Bao bì nhựa, cốc giấy, ống hút là ví dụ điển hình. Ngay cả khi được thu gom, phần lớn vẫn mất giá trị vì lẫn tạp chất hoặc không có thị trường tái chế.",
          "Mô phỏng bên dưới vẽ vòng vật liệu khép kín: khai thác, sản xuất, tiêu dùng, thu gom, tái chế rồi quay lại sản xuất. Kéo tỉ lệ thu gom và tỉ lệ tái chế để thấy phần nguyên liệu mới phải khai thác thay đổi thế nào."
        ],
        flow: {
          kind: "recycle",
          title: "Vòng đời vật liệu từ khai thác tới tái chế",
          story: "Năm chặng nối thành vòng: khai thác nguyên liệu, sản xuất, tiêu dùng, thu gom và tái chế. Tỉ lệ thu gom quyết định bao nhiêu vật liệu quay về; tỉ lệ tái chế trong phần thu gom quyết định bao nhiêu thực sự thành nguyên liệu dùng lại. Phần còn lại phải khai thác mới và cuối cùng thành rác.",
          ask: "Đặt thu gom 60% và tái chế 70%: nguyên liệu tái chế chỉ 42%. Nâng thu gom lên 100% nhưng giữ tái chế 70%: được 70%. Nâng tái chế lên 90% với thu gom 60%: được 54%. Hãy thử cả ba tổ hợp và so sánh."
        },
        checks: [
          {
            q: "Mục tiêu chính của kinh tế tuần hoàn là:",
            options: ["Tăng tốc độ khai thác tài nguyên", "Giữ vật liệu trong sử dụng càng lâu càng tốt", "Thay mọi sản phẩm bằng nhựa", "Đốt toàn bộ rác để lấy điện"],
            answer: 1,
            explain: "Kinh tế tuần hoàn giữ giá trị vật liệu qua nhiều vòng, giảm cả khai thác đầu vào và chất thải đầu ra."
          },
          {
            q: "Mô hình tuyến tính gây áp lực ở hai đầu nào?",
            options: ["Đầu vào khai thác và đầu ra chất thải", "Chỉ đầu vào khai thác", "Chỉ đầu ra chất thải", "Không gây áp lực nếu tái chế"],
            answer: 0,
            explain: "Mỗi sản phẩm tuyến tính cần nguyên liệu mới ở đầu vào và tạo rác ở đầu ra."
          }
        ]
      },
      {
        kicker: "THỨ TỰ 3R",
        title: "Giảm thiểu trước, tái sử dụng sau, tái chế cuối",
        paragraphs: [
          "Ba chữ R xếp theo thứ tự hiệu quả giảm dần. Reduce là giảm lượng vật liệu và năng lượng ngay từ thiết kế: bớt bao bì, làm sản phẩm bền, sửa được. Reuse là dùng lại sản phẩm cho chức năng cũ hoặc chức năng mới mà không phá hủy vật liệu. Recycle là nghiền, nấu chảy hoặc xử lý để lấy nguyên liệu, thường tốn năng lượng và làm giảm chất lượng.",
          "Tái chế không phải lời giải duy nhất. Một chai thủy tinh rửa và dùng lại 20 lần tiết kiệm hơn nấu chảy 20 lần. Một chiếc áo sửa được sẽ tránh toàn bộ năng lượng và nước của một chiếc áo mới. Vì vậy thiết kế cho tuổi thọ dài đứng trước thiết kế cho tái chế.",
          "Thứ tự này cũng giải thích vì sao túi vải dùng một lần rồi bỏ không tốt hơn túi nhựa. Lợi ích của túi vải chỉ xuất hiện sau nhiều chục lần sử dụng. Cần nhìn cả vòng đời, không chỉ nhìn vật liệu."
        ],
        checks: [
          {
            q: "Theo thứ tự 3R, hành động nào được ưu tiên nhất?",
            options: ["Tái chế vỏ chai", "Giảm lượng bao bì ngay từ thiết kế", "Tái sử dụng chai nhiều lần", "Đốt rác phát điện"],
            answer: 1,
            explain: "Reduce đứng đầu vì tránh phát sinh vật liệu và năng lượng ngay từ đầu."
          },
          {
            q: "Rửa và dùng lại một chai thủy tinh 20 lần thuộc nhóm nào?",
            options: ["Reduce", "Reuse", "Recycle", "Dispose"],
            answer: 1,
            explain: "Sản phẩm được dùng lại nguyên trạng, không phá hủy vật liệu, nên là Reuse."
          }
        ]
      },
      {
        kicker: "CÂN BẰNG",
        title: "Tỉ lệ tái chế thật bằng thu gom nhân tỉ lệ xử lý thành công",
        paragraphs: [
          "Gọi C là tỉ lệ thu gom trên tổng vật liệu sau tiêu dùng, R là tỉ lệ trong phần thu gom thực sự được tái chế thành nguyên liệu dùng lại. Khi đó tỉ lệ nguyên liệu tái chế trên tổng là C × R. Ví dụ thu gom 60 phần trăm và tái chế 70 phần trăm trong phần thu gom cho 42 phần trăm.",
          "Phần còn lại 58 phần trăm phải khai thác mới để giữ sản xuất ổn định, và cũng chính là phần thất thoát ra bãi chôn hoặc lò đốt. Trong trạng thái ổn định, đầu vào mới bằng đầu ra chất thải. Đây là hệ quả trực tiếp của bảo toàn khối lượng, không phải một giả định kinh tế.",
          "Điểm dễ nhầm là đồng nhất thu gom với tái chế. Thu gom 100 phần trăm nhưng nhà máy chỉ xử lý được 40 phần trăm thì tỉ lệ tái chế thật vẫn là 40 phần trăm. Báo cáo cần ghi rõ mẫu số: trên tổng phát sinh hay trên phần đã thu gom."
        ],
        formula: "Tỉ lệ tái chế = C × R   ·   Nguyên liệu mới = 100% − C × R",
        table: {
          head: ["Thu gom C", "Tái chế trong phần gom R", "Tái chế thật", "Nguyên liệu mới"],
          rows: [
            ["60%", "70%", "42%", "58%"],
            ["100%", "70%", "70%", "30%"],
            ["60%", "90%", "54%", "46%"],
            ["80%", "50%", "40%", "60%"]
          ],
          caption: "Tăng thu gom mà không tăng năng lực tái chế chỉ dồn thêm vật liệu vào kho chờ hoặc bãi rác."
        },
        example: {
          title: "Nhà máy 100 tấn nhựa mỗi ngày",
          steps: [
            { label: "1", text: "Thu gom 60% của 100 tấn được 60 tấn vật liệu sau tiêu dùng." },
            { label: "2", text: "Trong 60 tấn đó, 70% được tái chế: 60 × 0,7 = 42 tấn nguyên liệu." },
            { label: "3", text: "Nguyên liệu mới phải khai thác: 100 − 42 = 58 tấn mỗi ngày." },
            { label: "4", text: "Nếu nâng tái chế trong phần gom lên 90%: 60 × 0,9 = 54 tấn tái chế, nguyên liệu mới còn 46 tấn." }
          ],
          result: "42 tấn tái chế và 58 tấn mới ở kịch bản đầu; nâng chất lượng tái chế giúp giảm 12 tấn khai thác mỗi ngày."
        },
        pitfall: {
          title: "Thu gom 100% không có nghĩa tái chế 100%",
          text: "Vật liệu thu gom còn phải phân loại, làm sạch và tìm nhà máy tiếp nhận. Tỉ lệ tái chế thật luôn nhỏ hơn hoặc bằng tỉ lệ thu gom. Khi đọc báo cáo, phải xem mẫu số là tổng phát sinh hay phần đã thu gom, nếu không rất dễ phóng đại thành tích."
        },
        checks: [
          {
            q: "Thu gom 80%, tái chế 50% trong phần thu gom. Tỉ lệ nguyên liệu tái chế thật là:",
            options: ["30%", "40%", "50%", "80%"],
            answer: 1,
            explain: "0,8 × 0,5 = 0,4, tức 40%."
          },
          {
            q: "Với tỉ lệ tái chế thật 40%, nguyên liệu mới phải khai thác chiếm:",
            options: ["40%", "50%", "60%", "100%"],
            answer: 2,
            explain: "Trong trạng thái ổn định, phần không tái chế phải bù bằng nguyên liệu mới: 100 − 40 = 60%."
          },
          {
            q: "Thu gom 100% nhưng không có nhà máy tái chế. Nguyên liệu mới cần là:",
            options: ["0%", "50%", "100%", "Không xác định"],
            answer: 2,
            explain: "Không có tái chế thì không có nguyên liệu quay lại; toàn bộ đầu vào vẫn phải khai thác mới."
          }
        ]
      },
      {
        kicker: "CHẤT LƯỢNG",
        title: "Tái chế vòng kín cần vật liệu sạch và thiết kế dễ tháo",
        paragraphs: [
          "Mỗi lần tái chế, chuỗi polymer hoặc sợi có thể ngắn lại, chất lượng giảm. Tái chế xuống cấp là biến chai nhựa thành sợi thảm rồi cuối cùng thành rác. Tái chế vòng kín giữ chất lượng đủ để làm lại sản phẩm cũ, nhưng đòi hỏi vật liệu đồng nhất và sạch.",
          "Tạp chất là kẻ thù lớn nhất. Một hộp nhựa còn dầu mỡ làm hỏng cả lô tái chế; nhãn giấy và keo dán làm giảm chất lượng hạt nhựa. Người tiêu dùng tráng rửa và tháo nhãn giúp ích trực tiếp, còn nhà sản xuất cần thiết kế bao bì một vật liệu, dễ tháo rời.",
          "Thị trường quyết định vòng có kín hay không. Nếu giá nguyên liệu tái chế cao hơn nguyên liệu mới, doanh nghiệp khó duy trì. Chính sách trách nhiệm mở rộng của nhà sản xuất, tiêu chuẩn vật liệu tái chế và hợp đồng bao tiêu giúp ổn định đầu ra."
        ],
        pitfall: {
          title: "Tái chế không xóa được thiết kế kém",
          text: "Một sản phẩm ghép năm loại vật liệu dính chặt khó tháo sẽ khó tái chế dù người dùng rất chăm phân loại. Ưu tiên thiết kế một vật liệu, ít phụ gia, dễ tháo pin và nhãn. Tái chế là chặng cuối, không phải giấy miễn trừ cho thiết kế dùng một lần."
        },
        checks: [
          {
            q: "Tái chế xuống cấp (downcycling) nghĩa là:",
            options: ["Vật liệu được tái chế mãi mà không giảm chất lượng", "Mỗi vòng tái chế làm chất lượng vật liệu giảm", "Không cần phân loại vật liệu", "Tái chế chỉ áp dụng cho kim loại"],
            answer: 1,
            explain: "Downcycling là chất lượng giảm dần qua các vòng, nên sản phẩm cuối thường là hàng giá trị thấp."
          },
          {
            q: "Hộp nhựa còn dầu mỡ khi cho vào tái chế gây ra:",
            options: ["Tăng chất lượng hạt nhựa", "Làm hỏng hoặc giảm chất lượng lô tái chế", "Không ảnh hưởng", "Tự phân hủy thành phân bón"],
            answer: 1,
            explain: "Tạp chất hữu cơ làm bẩn vật liệu và có thể hỏng cả lô, nên cần tráng rửa trước khi thu gom."
          }
        ]
      }
    ],
    wrap: [
      "Tuyến tính gây áp lực ở cả đầu vào khai thác và đầu ra chất thải; tuần hoàn giữ vật liệu trong sử dụng.",
      "Thứ tự 3R: giảm thiểu trước, tái sử dụng sau, tái chế cuối.",
      "Tỉ lệ tái chế thật = thu gom × tái chế trong phần thu gom; phần còn lại phải khai thác mới.",
      "Tái chế vòng kín cần vật liệu sạch, thiết kế dễ tháo và thị trường đầu ra ổn định."
    ],
    bridge: "Bài sau mở rộng từ một sản phẩm sang cả nền kinh tế: kiểm kê khí nhà kính tính phát thải trên toàn vòng đời, nơi mỗi chặng khai thác, sản xuất và vận chuyển đều để lại dấu carbon."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

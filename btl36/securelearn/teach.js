/* SecureLearn — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.at3 = {
    goals: [
      "Mô tả chu trình ứng phó sự cố sáu bước và mục tiêu của từng bước.",
      "Tính thời gian gián đoạn và chi phí từ thời gian phát hiện, ngăn chặn, khôi phục.",
      "Đề xuất cải tiến quy trình sau sự cố dựa trên bài học và diễn tập."
    ],
    hook: "Một máy chủ bị mã hóa dữ liệu lúc 2 giờ sáng. Đội vận hành chỉ phát hiện sau 6 giờ, mất 4 giờ để cô lập và 8 giờ để khôi phục. Tổng cộng 18 giờ gián đoạn, với suất thiệt hại 50 triệu đồng mỗi giờ là 900 triệu đồng. Nếu phát hiện trong 30 phút nhờ cảnh báo tập trung, thiệt hại giảm đi nhiều lần dù cùng một sự cố.",
    sections: [
      {
        kicker: "VÒNG PHẢN ỨNG",
        title: "Sự cố an ninh được xử lý theo chu trình sáu bước",
        paragraphs: [
          "Chu trình phổ biến gồm chuẩn bị, phát hiện, ngăn chặn, xử lý, khôi phục và bài học. Chuẩn bị là xây dựng chính sách, phân vai, sao lưu, công cụ giám sát và kịch bản diễn tập trước khi có sự cố. Phát hiện là nhận ra dấu hiệu bất thường từ log, cảnh báo và báo cáo người dùng.",
          "Ngăn chặn nhằm chặn lan rộng: cô lập máy nhiễm, khóa tài khoản bị chiếm, chặn địa chỉ độc hại. Xử lý loại bỏ nguyên nhân gốc như mã độc, tài khoản trái phép hoặc lỗ hổng đã bị lợi dụng. Khôi phục đưa hệ thống về trạng thái hoạt động an toàn từ bản sao lưu đã kiểm tra. Bài học là rà soát toàn bộ quá trình và cập nhật kịch bản.",
          "Mô phỏng bên dưới cho các chấm chạy quanh sáu bước. Kéo thời gian phát hiện, ngăn chặn và khôi phục để thấy tổng gián đoạn và chi phí thay đổi. Chu trình lặp lại sau mỗi sự cố, nên cải tiến ở bước bài học sẽ tác động tới lần ứng phó sau."
        ],
        flow: {
          kind: "incident",
          title: "Chu trình ứng phó sự cố sáu bước",
          story: "Sự cố đi qua chuẩn bị, phát hiện, ngăn chặn, xử lý, khôi phục rồi bài học. Thời gian ở ba bước giữa quyết định hệ thống gián đoạn bao lâu và thiệt hại bao nhiêu. Sau bài học, quy trình quay về bước chuẩn bị với kịch bản tốt hơn.",
          ask: "Mặc định 6 giờ phát hiện, 4 giờ ngăn chặn, 8 giờ khôi phục: tổng 18 giờ, chi phí 900 triệu đồng. Tăng phát hiện lên 12 giờ, ngăn chặn 10 giờ, khôi phục 20 giờ: tổng 42 giờ, chi phí 2.100 triệu đồng. Hãy thử và so sánh mức đóng góp của từng bước."
        },
        formula: "T_gián đoạn = t_phát hiện + t_ngăn chặn + t_khôi phục   ·   Chi phí = T_gián đoạn × 50 triệu/giờ",
        checks: [
          {
            q: "Khi phát hiện một máy đang bị mã hóa lan rộng, ưu tiên trước mắt là:",
            options: ["Xóa ngay toàn bộ log để dọn dẹp", "Cô lập máy và chặn đường lây lan", "Khởi động lại tất cả máy chủ", "Công bố chi tiết lỗ hổng lên mạng"],
            answer: 1,
            explain: "Ngăn chặn giới hạn thiệt hại trước; log cần được giữ lại để điều tra."
          },
          {
            q: "Vì sao phải giữ bằng chứng trong quá trình ứng phó?",
            options: ["Để tăng thời gian gián đoạn", "Để điều tra nguyên nhân và phục vụ trách nhiệm pháp lý", "Để mã độc chạy tiếp", "Để giảm chi phí khôi phục"],
            answer: 1,
            explain: "Bằng chứng giúp xác định nguyên nhân gốc, đánh giá phạm vi và đáp ứng yêu cầu pháp lý."
          }
        ]
      },
      {
        kicker: "PHÁT HIỆN",
        title: "Thời gian phát hiện càng dài, kẻ tấn công càng có nhiều thời gian",
        paragraphs: [
          "Thời gian phát hiện trung bình MTTD đo từ lúc sự cố bắt đầu đến lúc đội vận hành nhận ra. Thời gian kẻ tấn công tồn tại trong hệ thống trước khi bị loại bỏ gọi là dwell time. Hai chỉ số này thường lớn hơn thời gian khôi phục và là mục tiêu cải tiến chính.",
          "Phát hiện tốt cần log tập trung, đồng hồ thống nhất, cảnh báo theo hành vi và quy trình phân loại để giảm báo động giả. Một cảnh báo đúng nhưng bị chôn trong hàng nghìn cảnh báo nhiễu thì không có giá trị. Đội trực cần biết cảnh báo nào đủ nghiêm trọng để kích hoạt ứng phó.",
          "Ngăn chặn không chỉ là rút dây mạng. Có thể phân đoạn mạng, chặn tài khoản, thu hồi phiên, cô lập ổ đĩa hoặc chuyển sang hệ thống dự phòng. Mỗi biện pháp có tác động vận hành, nên cần cân nhắc giữa giảm lây lan và duy trì dịch vụ thiết yếu."
        ],
        checks: [
          {
            q: "MTTD là gì?",
            options: ["Thời gian trung bình để khôi phục hệ thống", "Thời gian trung bình từ khi sự cố xảy ra đến khi được phát hiện", "Số lượng cảnh báo mỗi ngày", "Thời gian sao lưu dữ liệu"],
            answer: 1,
            explain: "MTTD là mean time to detect, thời gian phát hiện trung bình."
          },
          {
            q: "Biện pháp nào thuộc bước ngăn chặn?",
            options: ["Cô lập máy nhiễm khỏi mạng", "Xóa bản sao lưu cuối cùng", "Tắt toàn bộ hệ thống giám sát", "Bỏ qua cảnh báo để tránh nhiễu"],
            answer: 0,
            explain: "Cô lập máy nhiễm là ngăn chặn lan rộng, chưa phải xử lý nguyên nhân gốc."
          }
        ]
      },
      {
        kicker: "CHI PHÍ",
        title: "Chi phí gián đoạn bằng thời gian nhân suất thiệt hại",
        paragraphs: [
          "Nếu một giờ gián đoạn gây thiệt hại trung bình 50 triệu đồng, chi phí do sự cố xấp xỉ thời gian gián đoạn nhân 50 triệu. Cách tính này bỏ qua thiệt hại uy tín và chi phí pháp lý, nhưng đủ để so sánh các kịch bản ứng phó. Giảm một giờ phát hiện có giá trị bằng giảm một giờ khôi phục nếu suất thiệt hại như nhau.",
          "Ví dụ mặc định 18 giờ tương ứng 900 triệu đồng. Nếu khôi phục chậm thêm 6 giờ, chi phí tăng 300 triệu. Nếu giảm thời gian phát hiện từ 6 giờ xuống 1 giờ, tiết kiệm 250 triệu mà không cần thay đổi công nghệ khôi phục.",
          "Độ sẵn sàng trong 30 ngày tính trên 720 giờ. Gián đoạn 18 giờ cho độ sẵn sàng 702/720, tức 97,5 phần trăm. Mất 72 giờ tương ứng 90 phần trăm. Với dịch vụ thiết yếu, mục tiêu thường tính bằng phút, nên từng bước trong chu trình đều cần đo riêng."
        ],
        formula: "Chi phí = (t_phát hiện + t_ngăn chặn + t_khôi phục) × 50   ·   Sẵn sàng = (720 − T) / 720",
        table: {
          head: ["Tổng gián đoạn", "Chi phí (50 triệu/giờ)", "Sẵn sàng 30 ngày"],
          rows: [
            ["6 giờ", "300 triệu", "99,17%"],
            ["18 giờ", "900 triệu", "97,50%"],
            ["42 giờ", "2.100 triệu", "94,17%"],
            ["72 giờ", "3.600 triệu", "90,00%"]
          ],
          caption: "Cùng một suất thiệt hại, mỗi giờ gián đoạn đều quy ra tiền và mức sẵn sàng."
        },
        example: {
          title: "Sự cố 18 giờ từ ba khoảng thời gian",
          steps: [
            { label: "1", text: "Phát hiện: 6 giờ." },
            { label: "2", text: "Ngăn chặn: 4 giờ; khôi phục: 8 giờ." },
            { label: "3", text: "Tổng gián đoạn: 6 + 4 + 8 = 18 giờ." },
            { label: "4", text: "Chi phí: 18 × 50 = 900 triệu đồng; sẵn sàng: (720 − 18)/720 = 97,5%." }
          ],
          result: "Giảm thời gian phát hiện là cách giảm chi phí nhanh nhất khi sự cố đã xảy ra."
        },
        checks: [
          {
            q: "Gián đoạn 18 giờ, suất thiệt hại 50 triệu/giờ. Chi phí là:",
            options: ["90 triệu", "450 triệu", "900 triệu", "1.800 triệu"],
            answer: 2,
            explain: "18 × 50 = 900 triệu đồng."
          },
          {
            q: "Gián đoạn 12 giờ, suất thiệt hại 50 triệu/giờ. Chi phí là:",
            options: ["300 triệu", "600 triệu", "900 triệu", "1.200 triệu"],
            answer: 1,
            explain: "12 × 50 = 600 triệu đồng."
          },
          {
            q: "Gián đoạn 24 giờ trong tháng 30 ngày. Độ sẵn sàng xấp xỉ:",
            options: ["90,00%", "95,00%", "96,67%", "99,00%"],
            answer: 2,
            explain: "(720 − 24)/720 = 696/720 ≈ 96,67%."
          }
        ]
      },
      {
        kicker: "BÀI HỌC",
        title: "Diễn tập và rà soát không đổ lỗi cải thiện lần ứng phó sau",
        paragraphs: [
          "Sau khi khôi phục, đội cần họp rà soát không đổ lỗi: sự cố bắt đầu thế nào, cảnh báo nào bị bỏ sót, quyết định nào chậm, bản sao lưu có dùng được không. Mục tiêu là sửa quy trình và công cụ, không phải tìm người chịu trách nhiệm. Biên bản cần có hành động, người phụ trách và hạn hoàn thành.",
          "Diễn tập bàn giấy và diễn tập kỹ thuật giúp kiểm tra kịch bản trước sự cố thật. Cần thử cả tình huống xấu: mất một vùng dữ liệu, khóa tài khoản quản trị, hoặc kênh liên lạc chính bị nhiễm. Kết quả diễn tập phải quay lại cập nhật kịch bản và phân công trực.",
          "Hai chỉ số quan trọng là RTO, thời gian tối đa được phép gián đoạn để khôi phục, và RPO, lượng dữ liệu tối đa có thể mất tính theo thời gian. Ví dụ RPO 15 phút nghĩa là bản sao lưu gần nhất không được cũ hơn 15 phút. RTO và RPO do yêu cầu kinh doanh quyết định, không do công cụ quyết định."
        ],
        pitfall: {
          title: "Đừng xóa dấu vết để khôi phục nhanh",
          text: "Cài lại máy ngay có thể giúp dịch vụ chạy lại nhưng xóa mất bằng chứng về đường lây và tài khoản bị chiếm. Hãy cô lập, thu thập bản sao log và ảnh đĩa cần thiết trước khi xóa hoặc cài lại. Khôi phục nhanh mà không hiểu nguyên nhân gốc dễ dẫn tới tái nhiễm."
        },
        checks: [
          {
            q: "RTO là gì?",
            options: ["Thời gian tối đa được phép gián đoạn để khôi phục", "Lượng dữ liệu tối đa có thể mất", "Số cảnh báo mỗi giờ", "Thời gian lưu log"],
            answer: 0,
            explain: "RTO là recovery time objective, mục tiêu thời gian khôi phục."
          },
          {
            q: "Mục tiêu chính của họp rà soát sau sự cố là:",
            options: ["Tìm người để kỷ luật", "Cải tiến quy trình và công cụ", "Xóa toàn bộ log", "Giấu sự cố với khách hàng"],
            answer: 1,
            explain: "Rà soát không đổ lỗi tập trung vào nguyên nhân hệ thống và hành động khắc phục."
          }
        ]
      }
    ],
    wrap: [
      "Chu trình sáu bước: chuẩn bị, phát hiện, ngăn chặn, xử lý, khôi phục, bài học.",
      "MTTD và dwell time càng dài thì thiệt hại và phạm vi ảnh hưởng càng lớn.",
      "Chi phí gián đoạn = tổng thời gian × suất thiệt hại mỗi giờ; độ sẵn sàng tính trên 720 giờ.",
      "Giữ bằng chứng, cô lập trước khi xóa, và cập nhật kịch bản sau mỗi lần diễn tập."
    ],
    bridge: "Bài sau mở rộng từ ứng phó sự cố sang quản trị rủi ro: nhận diện tài sản, đánh giá khả năng xảy ra và mức tác động để chọn biện pháp phòng ngừa."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

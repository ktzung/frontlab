/* FinanceFlow — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.tt1 = {
    goals: [
      "Giải thích vai trò trung gian của ngân hàng trong việc nối người gửi tiền với người vay.",
      "Tính dự trữ, khoản cho vay, số nhân tiền và tổng tiền gửi từ tiền gửi ban đầu và tỉ lệ dự trữ.",
      "Nhận diện rủi ro thanh khoản và tác động của chính sách dự trữ lên lượng tiền."
    ],
    hook: "Một khách gửi 1.000 triệu đồng vào ngân hàng. Với tỉ lệ dự trữ 10 phần trăm, ngân hàng giữ 100 triệu và cho vay 900 triệu. Khoản vay được chi tiêu rồi quay lại hệ thống dưới dạng tiền gửi mới, tạo thêm khoản cho vay. Trong mô hình đơn giản, tổng tiền gửi tối đa là 10.000 triệu, gấp mười lần khoản gửi ban đầu. Chỉ một tỉ lệ dự trữ nhỏ cũng tạo ra chênh lệch rất lớn.",
    sections: [
      {
        kicker: "TRUNG GIAN",
        title: "Ngân hàng biến khoản gửi nhỏ, ngắn hạn thành khoản vay lớn, dài hạn",
        paragraphs: [
          "Người gửi tiền thường muốn rút bất cứ lúc nào với số tiền nhỏ. Người vay lại cần khoản lớn trong thời gian dài để mua nhà, mở xưởng hoặc đầu tư. Ngân hàng đứng giữa, gom nhiều khoản gửi nhỏ và chuyển thành các khoản vay lớn. Chức năng này gọi là chuyển đổi kỳ hạn.",
          "Ngân hàng còn giảm chi phí thông tin: thay vì từng người tự thẩm định người vay, ngân hàng xây dựng quy trình tín dụng, theo dõi khoản vay và phân tán rủi ro trên nhiều khách hàng. Hệ thống thanh toán, tiết kiệm và quản lý tài khoản cũng là dịch vụ trung gian quan trọng.",
          "Mô phỏng bên dưới cho các chấm tiền chạy từ người gửi qua ngân hàng, người vay, doanh nghiệp và thu nhập rồi quay lại người gửi. Kéo tiền gửi ban đầu và tỉ lệ dự trữ để thấy dự trữ, khoản cho vay và tổng tiền gửi thay đổi. Đây là mô hình đơn giản, giả định khoản vay quay lại ngân hàng và không có tiền mặt rò rỉ."
        ],
        flow: {
          kind: "banking",
          title: "Dòng tiền qua ngân hàng trung gian",
          story: "Tiền gửi vào ngân hàng, một phần được giữ làm dự trữ và phần còn lại cho vay. Người vay chi tiêu, doanh nghiệp nhận doanh thu, người lao động nhận thu nhập rồi gửi lại. Mỗi vòng tạo thêm tiền gửi nhưng bị chặn dần bởi phần dự trữ giữ lại.",
          ask: "Mặc định 1.000 triệu và dự trữ 10%: giữ 100 triệu, cho vay 900 triệu, số nhân 10 lần, tổng tiền gửi tối đa 10.000 triệu. Nâng dự trữ lên 20%: giữ 200 triệu, cho vay 800 triệu, số nhân 5 lần, tổng còn 5.000 triệu. Hãy so sánh hai kịch bản."
        },
        formula: "Dự trữ = D × r   ·   Cho vay = D × (1 − r)   ·   Tổng tiền gửi = D / r",
        checks: [
          {
            q: "Chức năng chuyển đổi kỳ hạn của ngân hàng là:",
            options: ["Biến khoản gửi ngắn hạn thành khoản vay dài hạn", "Đổi ngoại tệ sang vàng", "In tiền giấy", "Miễn lãi cho mọi khoản vay"],
            answer: 0,
            explain: "Ngân hàng gom khoản gửi nhỏ, ngắn hạn để tài trợ khoản vay lớn, dài hạn."
          },
          {
            q: "Vai trò nào sau đây là trung gian của ngân hàng?",
            options: ["Thẩm định và theo dõi người vay thay cho người gửi", "Quyết định mọi mức giá hàng hóa", "Thay mặt chính phủ thu thuế", "Bảo đảm mọi khoản đầu tư đều có lãi"],
            answer: 0,
            explain: "Ngân hàng giảm chi phí thông tin bằng cách thẩm định, giám sát và phân tán rủi ro."
          }
        ]
      },
      {
        kicker: "DỰ TRỮ",
        title: "Số nhân tiền bằng nghịch đảo tỉ lệ dự trữ",
        paragraphs: [
          "Khi ngân hàng giữ lại tỉ lệ r trên tiền gửi làm dự trữ, phần còn lại có thể cho vay. Khoản vay được chi tiêu và quay lại hệ thống ngân hàng dưới dạng tiền gửi mới. Quá trình lặp lại thành chuỗi: D, D(1−r), D(1−r)², ... Tổng của chuỗi này là D/r, với r là tỉ lệ dự trữ dạng thập phân.",
          "Số nhân tiền lý thuyết là 1/r. Với r bằng 10 phần trăm, số nhân là 10. Với r bằng 20 phần trăm, số nhân là 5. Tỉ lệ dự trữ càng cao, mỗi khoản gửi tạo ra càng ít khoản vay mới, nên tổng tiền trong hệ thống càng nhỏ. Khoản tín dụng tạo thêm bằng tổng tiền gửi trừ khoản gửi ban đầu.",
          "Công thức này là mô hình đơn giản. Thực tế người dân giữ tiền mặt, ngân hàng giữ thêm dự trữ vượt mức và nhiều khoản vay không quay lại ngay. Vì vậy số nhân thực tế thường nhỏ hơn 1/r. Không dùng công thức này để dự báo chính xác lượng tiền trong nền kinh tế."
        ],
        formula: "Số nhân m = 1/r   ·   Tổng tiền gửi = D/r   ·   Tín dụng tạo thêm = D/r − D",
        table: {
          head: ["Tỉ lệ dự trữ r", "Số nhân 1/r", "Tổng tiền gửi từ 1.000 triệu", "Tín dụng tạo thêm"],
          rows: [
            ["5%", "20 lần", "20.000 triệu", "19.000 triệu"],
            ["10%", "10 lần", "10.000 triệu", "9.000 triệu"],
            ["20%", "5 lần", "5.000 triệu", "4.000 triệu"],
            ["25%", "4 lần", "4.000 triệu", "3.000 triệu"]
          ],
          caption: "Cùng một khoản gửi ban đầu, tỉ lệ dự trữ tăng gấp đôi làm số nhân và tổng tiền gửi giảm một nửa."
        },
        example: {
          title: "Từ 1.000 triệu với dự trữ 10%",
          steps: [
            { label: "1", text: "Ngân hàng giữ 1.000 × 0,10 = 100 triệu làm dự trữ." },
            { label: "2", text: "Cho vay 1.000 − 100 = 900 triệu." },
            { label: "3", text: "Khoản 900 triệu quay lại thành tiền gửi mới; giữ 10% là 90 triệu, cho vay 810 triệu." },
            { label: "4", text: "Chuỗi hội tụ: tổng tiền gửi = 1.000 / 0,10 = 10.000 triệu; tín dụng tạo thêm 9.000 triệu." }
          ],
          result: "Số nhân 10 lần không phải tiền được in thêm, mà là kết quả của nhiều vòng tiền gửi và cho vay."
        },
        checks: [
          {
            q: "Tỉ lệ dự trữ 10%. Số nhân tiền lý thuyết là:",
            options: ["1,1 lần", "5 lần", "10 lần", "90 lần"],
            answer: 2,
            explain: "m = 1/0,10 = 10 lần."
          },
          {
            q: "Tiền gửi ban đầu 500 triệu, dự trữ 20%. Dự trữ và khoản cho vay lần đầu là:",
            options: ["100 triệu và 400 triệu", "50 triệu và 450 triệu", "200 triệu và 300 triệu", "400 triệu và 100 triệu"],
            answer: 0,
            explain: "Dự trữ 500 × 0,20 = 100 triệu; cho vay 500 − 100 = 400 triệu."
          },
          {
            q: "Tiền gửi ban đầu 1.000 triệu, dự trữ 5%. Tổng tiền gửi tối đa theo mô hình là:",
            options: ["5.000 triệu", "10.000 triệu", "20.000 triệu", "50.000 triệu"],
            answer: 2,
            explain: "Tổng = 1.000 / 0,05 = 20.000 triệu."
          }
        ]
      },
      {
        kicker: "RỦI RO",
        title: "Kỳ hạn lệch và dự trữ mỏng tạo rủi ro thanh khoản",
        paragraphs: [
          "Ngân hàng dùng khoản gửi có thể rút ngắn hạn để tài trợ khoản vay dài hạn. Nếu nhiều người gửi rút tiền cùng lúc, ngân hàng không thể thu hồi khoản vay ngay để trả. Đây là rủi ro thanh khoản, khác với mất khả năng thanh toán khi tài sản thực sự nhỏ hơn nợ.",
          "Một tin đồn cũng có thể gây rút tiền hàng loạt, kể cả khi ngân hàng còn tốt. Bảo hiểm tiền gửi và vai trò người cho vay cuối cùng của ngân hàng trung ương giúp giảm hoảng loạn. Giám sát vốn, chất lượng tài sản và thanh khoản nhằm bảo đảm ngân hàng chịu được cú sốc ngắn hạn.",
          "Dự trữ bắt buộc là một lớp đệm nhưng không đủ cho mọi tình huống. Ngân hàng còn cần tài sản thanh khoản chất lượng cao, hạn mức vay liên ngân hàng và kế hoạch ứng phó khủng hoảng. Đánh đổi cơ bản là giữ nhiều đệm thì an toàn hơn nhưng lợi nhuận thấp hơn."
        ],
        checks: [
          {
            q: "Rủi ro thanh khoản xảy ra khi:",
            options: ["Ngân hàng có quá nhiều tiền mặt", "Nhiều người rút tiền nhưng tài sản khó bán nhanh", "Lãi suất bằng không", "Không có người vay"],
            answer: 1,
            explain: "Thiếu tiền mặt sẵn có để đáp ứng rút tiền, dù tài sản dài hạn vẫn có giá trị."
          },
          {
            q: "Bảo hiểm tiền gửi giúp gì?",
            options: ["Tăng lãi suất cho vay", "Giảm động cơ rút tiền hàng loạt", "Xóa nợ xấu của ngân hàng", "Cho phép in tiền không giới hạn"],
            answer: 1,
            explain: "Người gửi tin khoản tiền được bảo vệ nên ít hoảng loạn hơn khi có tin đồn."
          }
        ]
      },
      {
        kicker: "CHÍNH SÁCH",
        title: "Ngân hàng trung ương điều chỉnh dự trữ để tác động lượng tiền",
        paragraphs: [
          "Khi muốn thắt chặt, ngân hàng trung ương có thể tăng tỉ lệ dự trữ bắt buộc, bán chứng khoán hoặc nâng lãi suất điều hành. Tăng dự trữ làm giảm số nhân tiền và khả năng cho vay của hệ thống. Khi muốn nới lỏng, làm ngược lại để tăng khả năng cung ứng tín dụng.",
          "Chính sách dự trữ tác động mạnh nhưng thô. Thay đổi một điểm phần trăm có thể ảnh hưởng toàn bộ hệ thống, nên nhiều ngân hàng trung ương hiện dùng lãi suất và nghiệp vụ thị trường mở làm công cụ chính. Dự trữ bắt buộc vẫn hữu ích như một chuẩn an toàn.",
          "Nới lỏng không đồng nghĩa tín dụng tự động tăng. Nếu doanh nghiệp không muốn vay hoặc ngân hàng e ngại rủi ro, tiền có thể nằm lại. Vì vậy cần đọc cả điều kiện thanh khoản, nhu cầu vay và chất lượng tài sản, không chỉ nhìn một công cụ."
        ],
        checks: [
          {
            q: "Ngân hàng trung ương tăng tỉ lệ dự trữ bắt buộc sẽ:",
            options: ["Tăng số nhân tiền", "Giảm số nhân tiền và khả năng cho vay", "Không ảnh hưởng lượng tiền", "Buộc mọi ngân hàng cho vay toàn bộ tiền gửi"],
            answer: 1,
            explain: "r tăng làm 1/r giảm, mỗi khoản gửi tạo ra ít tiền hơn."
          },
          {
            q: "Số nhân tiền thực tế thường nhỏ hơn 1/r vì:",
            options: ["Người dân giữ tiền mặt và ngân hàng giữ dự trữ vượt mức", "Chính phủ cấm cho vay", "Lãi suất luôn bằng không", "Tiền gửi không bao giờ quay lại ngân hàng"],
            answer: 0,
            explain: "Tiền mặt rò rỉ và dự trữ vượt mức làm giảm chuỗi tạo tiền so với mô hình lý thuyết."
          }
        ]
      }
    ],
    wrap: [
      "Ngân hàng gom khoản gửi nhỏ, ngắn hạn và tài trợ khoản vay lớn, dài hạn.",
      "Dự trữ = D × r; cho vay = D × (1 − r); số nhân = 1/r; tổng tiền gửi = D/r.",
      "Kỳ hạn lệch tạo rủi ro thanh khoản; bảo hiểm tiền gửi và dự trữ giúp giảm hoảng loạn.",
      "Tăng dự trữ hoặc lãi suất điều hành làm giảm khả năng tạo tiền; số nhân thực tế nhỏ hơn lý thuyết."
    ],
    bridge: "Bài sau đi sâu vào hai rủi ro chính của ngân hàng: lãi suất thay đổi làm giá trị tài sản biến động và thanh khoản thiếu hụt khi dòng tiền rút ra nhanh."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

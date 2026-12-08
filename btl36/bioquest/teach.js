/* BioQuest — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.td3 = {
    goals: [
      "Tính năng lượng còn lại qua từng bậc dinh dưỡng khi biết hiệu suất chuyển hóa.",
      "Giải thích vì sao tháp năng lượng luôn thu nhỏ lên đỉnh còn tháp số lượng có thể ngược.",
      "Phân biệt dòng năng lượng một chiều với chu trình vật chất tuần hoàn."
    ],
    hook: "Một hecta rừng đồng hóa được 1.000 kcal năng lượng mỗi năm. Chỉ khoảng 10 phần trăm sang được động vật ăn cỏ, rồi 10 phần trăm của phần đó sang động vật ăn thịt. Đến bậc thứ ba chỉ còn 10 kcal, tức 1 phần trăm ban đầu. Vì vậy chuỗi thức ăn thường ngắn và số cá thể ở đỉnh rất ít, dù năng lượng mặt trời chiếu xuống không thiếu.",
    sections: [
      {
        kicker: "DÒNG NĂNG LƯỢNG",
        title: "Năng lượng đi một chiều và giảm qua mỗi bậc dinh dưỡng",
        paragraphs: [
          "Sinh vật sản xuất nhận năng lượng ánh sáng và biến thành năng lượng hóa học qua quang hợp. Tổng lượng đồng hóa được gọi là sản lượng sơ cấp thô GPP. Một phần bị dùng cho hô hấp, phần còn lại thành sinh khối gọi là sản lượng sơ cấp tinh NPP. Động vật ăn cỏ chỉ nhận được phần nằm trong mô thực vật mà chúng ăn được và tiêu hóa được.",
          "Hiệu suất sinh thái là tỉ lệ năng lượng chuyển được sang bậc kế tiếp. Giá trị thường gặp khoảng 10 phần trăm ở hệ trên cạn, có thể cao hơn ở hệ nước. Phần lớn năng lượng còn lại mất dưới dạng nhiệt trong hô hấp, một phần nằm trong chất thải và phần không ăn được. Năng lượng đã mất không quay lại bậc trước.",
          "Mô phỏng bên dưới cho các chấm năng lượng chạy qua sinh vật sản xuất, bậc tiêu thụ 2, bậc tiêu thụ 3 rồi tới sinh vật phân giải. Kéo sản lượng thực vật và hiệu suất chuyển hóa để thấy năng lượng ở các bậc thay đổi. Chú ý phần thất thoát luôn chiếm phần lớn."
        ],
        flow: {
          kind: "trophic",
          title: "Dòng năng lượng qua bốn bậc dinh dưỡng",
          story: "Năng lượng đi từ thực vật sang động vật ăn cỏ, rồi động vật ăn thịt. Ở mỗi lần truyền, phần lớn năng lượng thành nhiệt và không quay lại. Sinh vật phân giải trả vật chất về đất, nhưng không hoàn lại năng lượng đã mất.",
          ask: "Đặt GPP = 1.000 kcal và e = 10%: bậc 2 còn 100 kcal, bậc 3 còn 10 kcal, thất thoát 99%. Tăng e lên 20%: bậc 3 còn 40 kcal, thất thoát 96%. Tăng GPP lên 3.000 kcal thì mọi số đọc tăng ba lần. Hãy kiểm tra bằng các thanh kéo."
        },
        formula: "E_bậc n = GPP × e^(n−1)   ·   Thất thoát = 100% − e^(n−1)",
        checks: [
          {
            q: "GPP = 10.000 kcal, hiệu suất mỗi bậc 10%. Năng lượng tới bậc tiêu thụ 3 là:",
            options: ["1.000 kcal", "100 kcal", "10 kcal", "10.000 kcal"],
            answer: 1,
            explain: "Qua hai lần truyền: 10.000 × 0,1 × 0,1 = 100 kcal."
          },
          {
            q: "Phần lớn năng lượng bị mất giữa hai bậc dinh dưỡng dưới dạng nào?",
            options: ["Ánh sáng phát ra", "Nhiệt từ hô hấp", "Âm thanh", "Điện năng"],
            answer: 1,
            explain: "Hô hấp oxy hóa chất hữu cơ và giải phóng phần lớn năng lượng dưới dạng nhiệt."
          }
        ]
      },
      {
        kicker: "THÁP SINH THÁI",
        title: "Tháp năng lượng luôn thu nhỏ, tháp số lượng có thể lộn ngược",
        paragraphs: [
          "Tháp năng lượng xếp các bậc dinh dưỡng theo lượng năng lượng đi qua mỗi bậc trong một khoảng thời gian. Vì hiệu suất luôn nhỏ hơn 100 phần trăm, mỗi tầng trên luôn thấp hơn tầng dưới. Đây là quy luật chắc chắn nhất trong ba loại tháp sinh thái.",
          "Tháp sinh khối có thể ngược ở hệ nước: sinh khối thực vật phù du tại một thời điểm nhỏ hơn sinh khối động vật phù du, vì thực vật phù du sinh sản rất nhanh và bị ăn liên tục. Tháp số lượng càng dễ ngược: một cây lớn có thể nuôi hàng nghìn con sâu. Vì vậy không được suy ra tháp năng lượng từ tháp số lượng.",
          "Đơn vị của tháp năng lượng là năng lượng trên diện tích trên thời gian, ví dụ kcal trên mét vuông trên năm. Nếu chỉ đo sinh khối tại một thời điểm, kết quả phụ thuộc mùa và tốc độ sinh sản, không phản ánh dòng năng lượng thật."
        ],
        formula: "Bậc 2 = GPP × e   ·   Bậc 3 = GPP × e²   ·   Bậc 4 = GPP × e³",
        table: {
          head: ["Bậc dinh dưỡng", "Với e = 10%", "Với e = 20%"],
          rows: [
            ["Sản xuất", "1.000 kcal", "1.000 kcal"],
            ["Tiêu thụ bậc 2", "100 kcal", "200 kcal"],
            ["Tiêu thụ bậc 3", "10 kcal", "40 kcal"],
            ["Tiêu thụ bậc 4", "1 kcal", "8 kcal"]
          ],
          caption: "Cùng một GPP, hiệu suất 20% giữ lại năng lượng nhiều gấp đôi ở mỗi bậc so với 10%."
        },
        example: {
          title: "Một chuỗi ba bậc từ 1.000 kcal",
          steps: [
            { label: "1", text: "Thực vật đồng hóa GPP = 1.000 kcal." },
            { label: "2", text: "Động vật ăn cỏ nhận 1.000 × 0,1 = 100 kcal." },
            { label: "3", text: "Động vật ăn thịt nhận 100 × 0,1 = 10 kcal." },
            { label: "4", text: "Năng lượng thất thoát so với ban đầu: 1.000 − 10 = 990 kcal, tức 99%." }
          ],
          result: "Chỉ 1% năng lượng ban đầu tới bậc 3; muốn có nhiều sinh khối ở đỉnh phải có nền sản xuất rất lớn."
        },
        checks: [
          {
            q: "Điều nào luôn đúng với tháp năng lượng?",
            options: ["Tầng trên có thể cao hơn tầng dưới", "Mỗi tầng trên nhỏ hơn tầng dưới", "Các tầng luôn bằng nhau", "Tháp năng lượng giống hệt tháp số lượng"],
            answer: 1,
            explain: "Hiệu suất chuyển hóa nhỏ hơn 100% nên năng lượng giảm dần lên trên."
          },
          {
            q: "Vì sao tháp số lượng có thể lộn ngược?",
            options: ["Vì năng lượng tăng lên trên", "Vì một cây lớn nuôi được nhiều sinh vật nhỏ", "Vì sinh vật phân giải tạo năng lượng", "Vì tháp số lượng không có đơn vị"],
            answer: 1,
            explain: "Số lượng cá thể không tỉ lệ với năng lượng; một cây lớn có thể là nguồn cho rất nhiều sâu."
          }
        ]
      },
      {
        kicker: "CHU TRÌNH VẬT CHẤT",
        title: "Vật chất tuần hoàn, năng lượng không tuần hoàn",
        paragraphs: [
          "Nguyên tử cacbon, nitơ, photpho được tái sử dụng qua nhiều vòng. Thực vật hấp thu khoáng và cacbon đioxit, động vật ăn thực vật, sinh vật phân giải phá vỡ xác và chất thải rồi trả nguyên tố về đất, nước và không khí. Vòng vật chất có thể kín nếu không có thất thoát ra ngoài hệ.",
          "Năng lượng thì khác. Năng lượng vào hệ dưới dạng ánh sáng và ra khỏi hệ dưới dạng nhiệt. Không có cơ chế nào thu lại nhiệt ở nhiệt độ thấp để quang hợp tiếp. Vì vậy hệ sinh thái cần nguồn năng lượng liên tục từ mặt trời, còn vật chất chỉ cần được luân chuyển.",
          "Sinh vật phân giải là mắt nối quan trọng. Nếu không có chúng, xác hữu cơ tích tụ và khoáng bị giữ trong mô chết, thực vật thiếu đầu vào. Con người can thiệp bằng cách lấy đi sinh khối, đốt nhiên liệu hóa thạch hoặc bón phân, đều làm thay đổi tốc độ của chu trình."
        ],
        checks: [
          {
            q: "Thành phần nào giúp vật chất quay lại môi trường?",
            options: ["Sinh vật phân giải", "Động vật ăn thịt bậc cao", "Ánh sáng mặt trời", "Hô hấp của thực vật"],
            answer: 0,
            explain: "Phân giải khoáng hóa xác và chất thải, đưa nguyên tố về dạng thực vật dùng lại được."
          },
          {
            q: "Năng lượng trong hệ sinh thái có đặc điểm nào?",
            options: ["Tuần hoàn kín như cacbon", "Đi một chiều và mất dần dưới dạng nhiệt", "Tăng lên qua mỗi bậc", "Dự trữ vĩnh viễn trong đất"],
            answer: 1,
            explain: "Năng lượng vào từ mặt trời, qua các bậc rồi thoát ra dưới dạng nhiệt, không tái sử dụng."
          },
          {
            q: "Nếu sinh vật phân giải giảm mạnh, điều gì dễ xảy ra?",
            options: ["Khoáng bị giữ trong xác, thực vật thiếu dinh dưỡng", "Năng lượng tự quay về mặt trời", "Tháp năng lượng lộn ngược", "Quang hợp tăng vô hạn"],
            answer: 0,
            explain: "Thiếu phân giải thì vật chất không được khoáng hóa kịp, vòng dinh dưỡng bị tắc."
          }
        ]
      },
      {
        kicker: "ỨNG DỤNG",
        title: "Ăn ở bậc thấp tiết kiệm năng lượng hơn cho chuỗi dài",
        paragraphs: [
          "Mỗi bậc tiêu thụ chỉ giữ lại khoảng 10 phần trăm năng lượng. Vì vậy để tạo ra một kilocalo thịt bò cần nhiều kilocalo thức ăn chăn nuôi hơn so với việc ăn trực tiếp ngũ cốc. Đây là lý do cấu trúc khẩu phần ảnh hưởng lớn tới diện tích đất và nước cần cho sản xuất lương thực.",
          "Hiệu quả không chỉ nằm ở bậc dinh dưỡng mà còn ở loại thức ăn. Chăn nuôi trên đồng cỏ không cạnh tranh trực tiếp với cây lương thực, còn chăn nuôi bằng ngũ cốc thì có. Nuôi cá và nhuyễn thể có hiệu suất chuyển hóa khác nhau tùy loài và thức ăn, nên không thể áp một con số 10 phần trăm cho mọi hệ.",
          "Trong nông nghiệp, thất thoát năng lượng còn thể hiện ở phân bón, tưới tiêu và vận chuyển. Bón thừa đạm không chỉ tốn năng lượng sản xuất phân mà còn gây phú dưỡng nguồn nước. Đọc đúng dòng năng lượng giúp chọn giải pháp giảm tổn thất thay vì chỉ tăng sản lượng."
        ],
        example: {
          title: "So sánh hai khẩu phần từ 100 kg ngũ cốc",
          steps: [
            { label: "1", text: "Ăn trực tiếp: 100 kg ngũ cốc cung cấp gần 100% năng lượng cho người." },
            { label: "2", text: "Nuôi gia súc với hiệu suất 10%: 100 kg thức ăn cho khoảng 10 kg năng lượng thịt." },
            { label: "3", text: "Nếu hiệu suất 20%, lượng năng lượng thịt tăng gấp đôi nhưng vẫn thấp hơn ăn trực tiếp." },
            { label: "4", text: "Kết luận: chuỗi càng nhiều bậc, phần năng lượng tới người càng nhỏ." }
          ],
          result: "Bậc dinh dưỡng càng thấp, hiệu quả sử dụng năng lượng cho người càng cao."
        },
        pitfall: {
          title: "Đừng áp con số 10% cho mọi hệ",
          text: "Hiệu suất sinh thái thay đổi theo loài, nhiệt độ, thức ăn và cách đo. Hệ nước có thể đạt 15 đến 20 phần trăm. Dùng 10% như quy tắc kinh nghiệm để ước lượng, không dùng như hằng số chính xác cho mọi bài toán."
        },
        checks: [
          {
            q: "Vì sao ăn trực tiếp ngũ cốc thường hiệu quả năng lượng hơn ăn thịt?",
            options: ["Vì ngũ cốc có nhiều nước hơn", "Vì bỏ qua các bậc chuyển hóa mất năng lượng", "Vì thịt không chứa năng lượng", "Vì động vật không hô hấp"],
            answer: 1,
            explain: "Chuỗi càng ngắn thì càng ít lần mất năng lượng dưới dạng nhiệt."
          },
          {
            q: "Bón thừa đạm gây hệ quả nào liên quan dòng vật chất?",
            options: ["Giảm phú dưỡng nguồn nước", "Tăng rò rỉ nitơ và phú dưỡng", "Làm nitơ biến mất khỏi chu trình", "Tăng hiệu suất sinh thái lên 100%"],
            answer: 1,
            explain: "Nitơ dư không được cây hấp thu hết sẽ rửa trôi và gây phú dưỡng."
          }
        ]
      }
    ],
    wrap: [
      "Năng lượng giảm qua mỗi bậc theo hiệu suất e; thất thoát chủ yếu là nhiệt hô hấp.",
      "Tháp năng lượng luôn thu nhỏ lên đỉnh; tháp số lượng và sinh khối có thể ngược.",
      "Vật chất tuần hoàn nhờ sinh vật phân giải; năng lượng đi một chiều và cần mặt trời bổ sung.",
      "Chuỗi dinh dưỡng càng ngắn, hiệu quả cung cấp năng lượng cho người càng cao."
    ],
    bridge: "Bài sau chuyển từ dòng năng lượng ở hệ sinh thái sang dòng thông tin trong tế bào: ADN được sao chép, phiên mã và dịch mã theo nguyên tắc bổ sung."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

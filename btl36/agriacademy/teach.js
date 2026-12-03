/* AgriAcademy — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.mv3 = {
    goals: [
      "Tính nhu cầu nước của cây theo ETc = Kc × ETo và đổi milimét sang mét khối trên hecta.",
      "Lập được thời gian tưới từ thể tích nước và lưu lượng bơm.",
      "Đọc độ ẩm đất theo ngưỡng tưới để tránh tưới thiếu hoặc tưới thừa."
    ],
    hook: "Một hecta rau cần khoảng 5 mm nước mỗi ngày. Nghe rất ít, nhưng 5 mm trên một hecta là 50 mét khối, tức 50.000 lít. Với máy bơm 20 mét khối mỗi giờ, phải chạy hai tiếng rưỡi mới đủ. Nếu tưới theo cảm tính, người trồng dễ tưới thừa gấp đôi, vừa tốn nước vừa rửa trôi phân bón.",
    sections: [
      {
        kicker: "NHU CẦU NƯỚC",
        title: "Cây mất nước qua thoát hơi, nhu cầu tính bằng milimét mỗi ngày",
        paragraphs: [
          "Nước bốc hơi từ mặt đất và thoát qua lá gọi chung là bốc thoát hơi nước. Nhu cầu khí quyển đo bằng ETo, đơn vị milimét mỗi ngày, phản ánh nắng, gió và độ ẩm không khí. Cây trồng không dùng hết nước như mặt đất trống, nên nhân thêm hệ số cây trồng Kc: ETc = Kc × ETo.",
          "Hệ số Kc thay đổi theo giai đoạn: cây con nhỏ dùng ít nước, thời kỳ ra hoa và nuôi quả dùng nhiều nhất. Với rau ăn lá, Kc thường gần 1; với cây đã trưởng thành, Kc có thể vượt 1 vì tán lá lớn thoát hơi mạnh. Bảng hệ số do cơ quan nông nghiệp công bố theo từng loại cây và vùng khí hậu.",
          "Mô phỏng bên dưới cho nước đi từ nguồn tới vùng rễ, lên lá thoát hơi rồi thành mưa quay lại nguồn. Kéo ETo và Kc để thấy nhu cầu nước thay đổi; kéo lưu lượng bơm để thấy thời gian tưới rút ngắn hoặc kéo dài."
        ],
        flow: {
          kind: "irrigate",
          title: "Vòng nước từ nguồn tới rễ và lá",
          story: "Nước tưới đi từ nguồn qua vùng rễ, được cây hút lên lá và thoát hơi vào không khí. Nhu cầu hằng ngày là ETc = Kc × ETo. Thể tích trên một hecta suy ra từ độ dày nước; thời gian tưới suy ra từ thể tích và lưu lượng bơm.",
          ask: "Giữ Kc = 1, tăng ETo từ 3 lên 8 mm/ngày: thể tích nước tăng gần ba lần, thời gian tưới cũng tăng gần ba lần. Tăng lưu lượng bơm gấp đôi thì thời gian giảm một nửa nhưng lượng nước không đổi. Hãy kiểm tra bằng số đọc."
        },
        formula: "ETc = Kc × ETo",
        checks: [
          {
            q: "ETo = 6 mm/ngày, Kc = 1,1. Nhu cầu nước của cây là:",
            options: ["5,45 mm/ngày", "6,6 mm/ngày", "7,1 mm/ngày", "0,18 mm/ngày"],
            answer: 1,
            explain: "ETc = Kc × ETo = 1,1 × 6 = 6,6 mm/ngày."
          },
          {
            q: "Vì sao phải nhân thêm hệ số cây trồng Kc?",
            options: ["Vì mặt đất trống và cây dùng nước khác nhau", "Vì máy bơm có hiệu suất thấp", "Vì nước mưa không tính vào ETo", "Vì đất luôn giữ toàn bộ nước"],
            answer: 0,
            explain: "ETo mô tả nhu cầu của mặt đất trống. Kc chuyển nhu cầu đó sang một loại cây cụ thể ở từng giai đoạn sinh trưởng."
          }
        ]
      },
      {
        kicker: "TÍNH LƯỢNG",
        title: "Một milimét nước trên một hecta là mười mét khối",
        paragraphs: [
          "Một hecta là 10.000 mét vuông. Lớp nước dày 1 mm trên diện tích đó có thể tích 10.000 × 0,001 = 10 mét khối. Vì vậy quy tắc rất tiện: cứ 1 mm nước cần 10 mét khối mỗi hecta. ETc 6,6 mm tương ứng 66 mét khối, tức 66.000 lít.",
          "Muốn biết mỗi cây nhận bao nhiêu, chia tổng lượng cho số cây. Với mật độ 4 cây mỗi mét vuông, một hecta có 40.000 cây. ETc 6,6 mm cho 66.000 lít, mỗi cây khoảng 1,65 lít. Con số này dùng để chọn đầu tưới nhỏ giọt có lưu lượng phù hợp.",
          "Cần phân biệt lượng nước cây cần với lượng nước phải bơm. Nếu hiệu suất hệ thống chỉ 85 phần trăm, phải bơm nhiều hơn để bù thất thoát bay hơi và rò rỉ. Tưới nhỏ giọt thường đạt 90 phần trăm, tưới tràn có thể chỉ 60 phần trăm."
        ],
        formula: "V (m³/ha) = 10 × ETc   ·   V mỗi cây = 10.000 × ETc / số cây/ha",
        table: {
          head: ["ETo (mm)", "Kc", "ETc (mm)", "Nước (m³/ha)", "Lít mỗi cây"],
          rows: [
            ["3", "1,0", "3,0", "30", "0,75"],
            ["5", "1,0", "5,0", "50", "1,25"],
            ["6", "1,1", "6,6", "66", "1,65"],
            ["8", "1,0", "8,0", "80", "2,00"]
          ],
          caption: "Với mật độ 4 cây/m², lượng nước mỗi cây bằng ETc chia 4. Tăng ETo hoặc Kc đều làm tăng lượng nước."
        },
        example: {
          title: "Một hecta rau cần 6,6 mm mỗi ngày",
          steps: [
            { label: "1", text: "ETc = 6,6 mm. Đổi sang thể tích: 10 × 6,6 = 66 m³/ha." },
            { label: "2", text: "Đổi sang lít: 66 m³ = 66.000 L." },
            { label: "3", text: "Với 40.000 cây/ha: 66.000 / 40.000 = 1,65 L mỗi cây." },
            { label: "4", text: "Nếu hiệu suất 85%, lượng cần bơm là 66 / 0,85 ≈ 77,6 m³, tức khoảng 78.000 L." }
          ],
          result: "Cần 66 m³ nước sạch mỗi hecta mỗi ngày; thực tế phải bơm khoảng 78 m³ do thất thoát."
        },
        checks: [
          {
            q: "Lớp nước 1 mm trên một hecta tương ứng bao nhiêu mét khối?",
            options: ["1 m³", "10 m³", "100 m³", "1.000 m³"],
            answer: 1,
            explain: "1 ha = 10.000 m²; 10.000 × 0,001 m = 10 m³."
          },
          {
            q: "ETc = 6,6 mm trên một hecta. Thể tích nước là:",
            options: ["6,6 m³", "66 m³", "660 m³", "6.600 m³"],
            answer: 1,
            explain: "Nhân 10: 6,6 × 10 = 66 m³."
          },
          {
            q: "Với 40.000 cây/ha và ETc = 8 mm, mỗi cây nhận khoảng:",
            options: ["0,5 L", "1,0 L", "2,0 L", "8,0 L"],
            answer: 2,
            explain: "8 mm cho 80 m³ = 80.000 L; chia 40.000 cây được 2 L mỗi cây."
          }
        ]
      },
      {
        kicker: "LỊCH TƯỚI",
        title: "Thời gian tưới bằng thể tích chia lưu lượng bơm",
        paragraphs: [
          "Máy bơm có lưu lượng Q tính bằng mét khối mỗi giờ. Thời gian cần chạy là t = V/Q. Với 66 m³ và bơm 20 m³/h, thời gian là 3,3 giờ. Nếu chia thành ba lần tưới trong ngày, mỗi lần khoảng 1,1 giờ, vừa giữ ẩm vừa tránh úng cục bộ.",
          "Cần đối chiếu với công suất thực của hệ thống. Đường ống dài, đầu tưới bị tắc hoặc áp suất thấp làm lưu lượng thực nhỏ hơn ghi trên bơm. Nên đo bằng đồng hồ nước tại đầu hệ thống thay vì tin tuyệt đối vào thông số danh định.",
          "Tưới vào sáng sớm hoặc chiều mát giảm bay hơi. Tưới sát đêm có thể giữ lá ẩm lâu, tạo điều kiện cho nấm bệnh. Với nhà màng, kết hợp tưới nhỏ giọt và thông gió giúp kiểm soát độ ẩm không khí tốt hơn."
        ],
        formula: "t (giờ) = V (m³) / Q (m³/giờ)",
        pitfall: {
          title: "Đừng quên hiệu suất tưới",
          text: "Thể tích tính từ ETc là lượng nước cây thực sự dùng. Nước bơm lên còn thất thoát do bay hơi, chảy tràn và rò rỉ. Hệ thống nhỏ giọt tốt đạt 90 phần trăm, tưới tràn chỉ khoảng 60 phần trăm. Bỏ qua hiệu suất sẽ tưới thiếu ngay từ đầu."
        },
        checks: [
          {
            q: "Cần 50 m³ nước, bơm 20 m³/h. Thời gian tưới là:",
            options: ["1,5 giờ", "2,5 giờ", "4,0 giờ", "10 giờ"],
            answer: 1,
            explain: "t = V/Q = 50/20 = 2,5 giờ."
          },
          {
            q: "Tăng lưu lượng bơm gấp đôi, giữ nguyên lượng nước cần:",
            options: ["Thời gian tưới giảm một nửa", "Thời gian tưới tăng gấp đôi", "Lượng nước cần tăng gấp đôi", "Không thay đổi gì"],
            answer: 0,
            explain: "t = V/Q; V không đổi, Q gấp đôi nên t giảm còn một nửa."
          }
        ]
      },
      {
        kicker: "ĐỘ ẨM ĐẤT",
        title: "Tưới khi độ ẩm chạm ngưỡng, không tưới theo lịch cố định",
        paragraphs: [
          "Đất giữ nước ở hai mốc quan trọng: sức chứa đồng ruộng là lượng nước đất giữ sau khi thoát tự do, và điểm héo là mức cây không hút được nước. Khoảng giữa hai mốc là nước hữu dụng. Không nên để đất xuống sát điểm héo rồi mới tưới vì cây đã chịu hạn.",
          "Quy tắc phổ biến là cho phép mất đi một nửa nước hữu dụng rồi tưới lại. Ví dụ đất có sức chứa 30 phần trăm và điểm héo 12 phần trăm, nước hữu dụng là 18 phần trăm; ngưỡng tưới là 12 + 9 = 21 phần trăm. Đọc ẩm kế dưới 21 phần trăm thì bắt đầu tưới.",
          "Tưới thừa còn tệ hơn tưới thiếu ở nhiều vùng: nước kéo theo đạm và kali xuống tầng sâu, rễ thiếu oxy, cây dễ bệnh. Tưới đúng ngưỡng giữ nước trong vùng rễ, tiết kiệm nước và phân bón."
        ],
        example: {
          title: "Tính ngưỡng tưới cho đất thịt nhẹ",
          steps: [
            { label: "1", text: "Độ ẩm ở sức chứa đồng ruộng: 30%." },
            { label: "2", text: "Độ ẩm ở điểm héo: 12%." },
            { label: "3", text: "Nước hữu dụng: 30 − 12 = 18%." },
            { label: "4", text: "Cho phép mất 50% nước hữu dụng: ngưỡng tưới = 12 + 0,5 × 18 = 21%." }
          ],
          result: "Khi ẩm kế dưới 21%, bắt đầu tưới; tưới về gần 30% nhưng không gây úng."
        },
        checks: [
          {
            q: "Sức chứa đồng ruộng 28%, điểm héo 10%, cho phép mất 50% nước hữu dụng. Ngưỡng tưới là:",
            options: ["10%", "14%", "19%", "28%"],
            answer: 2,
            explain: "Nước hữu dụng 18%; mất 9% thì còn 19%, nên tưới khi độ ẩm xuống 19%."
          },
          {
            q: "Tưới thừa nước thường gây hậu quả nào?",
            options: ["Rửa trôi dinh dưỡng và thiếu oxy cho rễ", "Tăng nhanh độ phì nhiêu", "Giảm sâu bệnh hoàn toàn", "Không ảnh hưởng vì đất tự thoát"],
            answer: 0,
            explain: "Nước thừa kéo dinh dưỡng xuống sâu và lấp khoảng khí trong đất, rễ không hô hấp được."
          }
        ]
      }
    ],
    wrap: [
      "Nhu cầu nước ETc = Kc × ETo, đơn vị mm/ngày.",
      "1 mm trên 1 ha bằng 10 m³; 66 mm bằng 66 m³, tức 66.000 L.",
      "Thời gian tưới t = V/Q; phải bù thêm hiệu suất hệ thống, thường 60–90%.",
      "Tưới theo ngưỡng độ ẩm: cho phép mất khoảng một nửa nước hữu dụng rồi tưới lại."
    ],
    bridge: "Bài sau chuyển từ nước sang sâu bệnh: cùng một kỹ năng đọc số đo và so ngưỡng, nhưng đối tượng là triệu chứng trên lá và mật độ sâu tại ngưỡng kinh tế."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

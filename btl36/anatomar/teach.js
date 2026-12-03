/* AnatomAR — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.th1 = {
    goals: [
      "Mô tả được một chu kỳ tim gồm pha giãn và pha co, cùng vai trò của các van.",
      "Tính cung lượng tim theo CO = nhịp tim × thể tích tống máu và đọc được ý nghĩa của con số.",
      "Phân biệt tuần hoàn phổi với tuần hoàn cơ thể và giải thích vì sao máu chảy chậm nhất ở mao mạch."
    ],
    hook: "Mỗi phút tim đập khoảng 70 lần, mỗi lần tống chừng 70 mL máu. Nhân hai con số được gần 5 lít, đúng bằng toàn bộ lượng máu trong cơ thể người lớn. Khi chạy nhanh, tim có thể đập 150 lần mỗi phút và tống nhiều máu hơn mỗi nhịp, đưa cung lượng lên gấp ba lần. Chỉ hai đại lượng đơn giản đã mô tả được năng suất của cả hệ tuần hoàn.",
    sections: [
      {
        kicker: "CHU KỲ TIM",
        title: "Một chu kỳ gồm pha giãn nạp máu và pha co tống máu",
        paragraphs: [
          "Tim có bốn buồng: hai tâm nhĩ phía trên và hai tâm thất phía dưới. Máu tĩnh mạch về tâm nhĩ phải, xuống tâm thất phải rồi lên phổi. Máu giàu oxy từ phổi về tâm nhĩ trái, xuống tâm thất trái rồi vào động mạch chủ đi nuôi cơ thể.",
          "Trong pha giãn, van nhĩ thất mở, máu chảy từ nhĩ xuống thất. Trong pha co, van nhĩ thất đóng lại để máu không quay về nhĩ, van bán nguyệt mở cho máu vào động mạch. Tiếng tim thứ nhất do van nhĩ thất đóng, tiếng thứ hai do van bán nguyệt đóng. Đóng van tạo tiếng, không phải cơ tim co tạo tiếng.",
          "Mô phỏng bên dưới cho các tế bào máu chạy vòng: từ tim lên phổi, về tim rồi xuống cơ thể. Nhịp tim và thể tích tống máu mỗi nhịp quyết định tốc độ dòng chảy và ba số đọc bên phải. Kéo hai thanh để so sánh trạng thái nghỉ và vận động."
        ],
        flow: {
          kind: "blood",
          title: "Một vòng tuần hoàn qua phổi và cơ thể",
          story: "Máu đi tuần hoàn phổi rồi tuần hoàn cơ thể. Nhịp tim tính bằng lần mỗi phút, thể tích tống máu tính bằng mililít mỗi nhịp. Cung lượng tim là tích của hai đại lượng; thời gian một vòng suy ra từ cung lượng và lượng máu khoảng 5 lít.",
          ask: "Đặt 70 nhịp/phút và 70 mL, rồi nâng lên 120 nhịp/phút và 90 mL. Cung lượng tăng hơn hai lần nhưng thời gian một vòng giảm còn chưa tới một nửa. Con số nào thay đổi mạnh hơn theo nhịp tim?"
        },
        checks: [
          {
            q: "Trong pha co tâm thất, van nhĩ thất đóng lại nhằm mục đích gì?",
            options: ["Cho máu từ nhĩ xuống thất", "Ngăn máu quay ngược từ thất lên nhĩ", "Mở đường máu vào động mạch chủ", "Giảm nhịp tim"],
            answer: 1,
            explain: "Khi thất co, áp lực trong thất tăng. Van nhĩ thất đóng để máu chỉ đi ra động mạch, không quay về nhĩ."
          },
          {
            q: "Tiếng tim thứ nhất chủ yếu do đâu?",
            options: ["Cơ tim co lại", "Van nhĩ thất đóng", "Van bán nguyệt đóng", "Máu chảy vào động mạch chủ"],
            answer: 1,
            explain: "Tiếng thứ nhất do van nhĩ thất đóng ở đầu pha co thất; tiếng thứ hai do van bán nguyệt đóng ở cuối pha tống máu."
          }
        ]
      },
      {
        kicker: "CUNG LƯỢNG",
        title: "Cung lượng tim bằng nhịp tim nhân thể tích tống máu",
        paragraphs: [
          "Thể tích tống máu (stroke volume, SV) là lượng máu mỗi tâm thất tống ra trong một nhịp, khoảng 70 mL khi nghỉ. Cung lượng tim (cardiac output, CO) là lượng máu bơm ra trong một phút: CO = HR × SV, với HR là nhịp tim. Đơn vị thường dùng là lít mỗi phút.",
          "Khi nghỉ, 70 lần/phút nhân 70 mL cho 4.900 mL/phút, tức 4,9 L/phút. Khi vận động mạnh, nhịp tim có thể lên 150–180 và thể tích tống máu tăng nhờ cơ tim co mạnh hơn, đưa cung lượng lên 15–20 L/phút ở người trẻ khỏe. Vận động viên có tim hiệu quả hơn nên cung lượng cao mà nhịp nghỉ lại thấp.",
          "Cần phân biệt cung lượng tim với phân suất tống máu. Phân suất tống máu là tỉ lệ SV trên thể tích cuối tâm trương, bình thường khoảng 55–70 phần trăm; nó đo hiệu quả của một lần co, không đo lượng máu mỗi phút."
        ],
        formula: "CO = HR × SV   ·   EF = SV / EDV",
        table: {
          head: ["Trạng thái", "HR (lần/phút)", "SV (mL)", "CO (L/phút)"],
          rows: [
            ["Nghỉ", "60", "70", "4,2"],
            ["Nghỉ bình thường", "70", "70", "4,9"],
            ["Đi bộ nhanh", "100", "80", "8,0"],
            ["Chạy mạnh", "140", "90", "12,6"],
            ["Vận động viên khi gắng sức", "160", "120", "19,2"]
          ],
          caption: "Cung lượng tăng chủ yếu nhờ nhịp tim lúc đầu; khi gắng sức kéo dài, thể tích tống máu cũng tăng đáng kể."
        },
        example: {
          title: "Từ nghỉ đến chạy nhanh",
          steps: [
            { label: "1", text: "Khi nghỉ: HR = 70 lần/phút, SV = 70 mL. CO = 70 × 70 = 4.900 mL/phút = 4,9 L/phút." },
            { label: "2", text: "Khi chạy: HR = 140 lần/phút, SV = 90 mL. CO = 140 × 90 = 12.600 mL/phút = 12,6 L/phút." },
            { label: "3", text: "Tỉ lệ tăng: 12,6 / 4,9 ≈ 2,6 lần. Nhịp tim chỉ tăng 2 lần, phần còn lại nhờ thể tích tống máu tăng." },
            { label: "4", text: "Thời gian một vòng tuần hoàn khi nghỉ: 5 L / 4,9 L/phút × 60 ≈ 61 giây; khi chạy còn khoảng 24 giây." }
          ],
          result: "CO tăng từ 4,9 lên 12,6 L/phút; một vòng tuần hoàn rút từ khoảng 61 giây xuống 24 giây."
        },
        checks: [
          {
            q: "Một người có nhịp tim 70 lần/phút và thể tích tống máu 70 mL. Cung lượng tim là:",
            options: ["1,4 L/phút", "4,9 L/phút", "7,0 L/phút", "49 L/phút"],
            answer: 1,
            explain: "CO = 70 × 70 = 4.900 mL/phút = 4,9 L/phút."
          },
          {
            q: "Nhịp tim tăng từ 70 lên 120 lần/phút, thể tích tống máu tăng từ 70 lên 90 mL. Cung lượng tim xấp xỉ:",
            options: ["6,3 L/phút", "8,4 L/phút", "10,8 L/phút", "12,0 L/phút"],
            answer: 2,
            explain: "120 × 90 = 10.800 mL/phút = 10,8 L/phút."
          },
          {
            q: "Thể tích cuối tâm trương 120 mL, thể tích tống máu 72 mL. Phân suất tống máu là:",
            options: ["40%", "50%", "60%", "72%"],
            answer: 2,
            explain: "EF = 72/120 = 0,6 = 60%. Phân suất tống máu đo hiệu quả co bóp, khác với cung lượng tim."
          }
        ]
      },
      {
        kicker: "HAI VÒNG",
        title: "Tuần hoàn phổi áp lực thấp, tuần hoàn cơ thể áp lực cao",
        paragraphs: [
          "Tuần hoàn phổi đi từ tâm thất phải qua động mạch phổi tới phổi, trao đổi khí rồi về tâm nhĩ trái. Quãng đường ngắn và mạng mao mạch phổi rộng nên áp lực chỉ khoảng 25/10 mmHg. Động mạch phổi là động mạch duy nhất chở máu nghèo oxy trong cơ thể.",
          "Tuần hoàn cơ thể đi từ tâm thất trái qua động mạch chủ tới các cơ quan rồi về tâm nhĩ phải qua tĩnh mạch chủ. Áp lực cao hơn nhiều, khoảng 120/80 mmHg, đủ để đẩy máu tới não và bàn chân. Thất trái có thành cơ dày hơn thất phải chính vì phải tạo áp lực lớn hơn.",
          "Hai vòng nối tiếp nhau, nên cung lượng của hai bên gần bằng nhau ở người khỏe mạnh. Nếu thất trái suy, máu ứ lại ở phổi; nếu thất phải suy, máu ứ ở tĩnh mạch ngoại vi. Hiểu hai vòng giúp giải thích vì sao khó thở và phù chân thường đi cùng bệnh tim."
        ],
        table: {
          head: ["Đặc điểm", "Tuần hoàn phổi", "Tuần hoàn cơ thể"],
          rows: [
            ["Điểm xuất phát", "Thất phải", "Thất trái"],
            ["Áp lực điển hình", "25/10 mmHg", "120/80 mmHg"],
            ["Chức năng chính", "Trao đổi khí", "Cấp chất và thu chất thải"],
            ["Máu trong động mạch", "Nghèo oxy", "Giàu oxy"]
          ],
          caption: "Động mạch không đồng nghĩa với máu giàu oxy: động mạch phổi chở máu nghèo oxy lên phổi."
        },
        pitfall: {
          title: "Đừng nhầm động mạch với máu giàu oxy",
          text: "Quy tắc phổ biến là động mạch chở máu giàu oxy, tĩnh mạch chở máu nghèo oxy. Ngoại lệ quan trọng là động mạch phổi và tĩnh mạch phổi. Cách nhớ chắc chắn: động mạch là mạch đưa máu ra khỏi tim, tĩnh mạch đưa máu về tim; độ giàu oxy phải xét theo từng mạch cụ thể."
        },
        checks: [
          {
            q: "Động mạch phổi chở loại máu nào?",
            options: ["Máu giàu oxy từ phổi về tim", "Máu nghèo oxy từ tim lên phổi", "Máu giàu oxy từ tim đi nuôi cơ thể", "Máu nghèo oxy từ cơ thể về tim"],
            answer: 1,
            explain: "Động mạch phổi đưa máu nghèo oxy từ thất phải lên phổi để trao đổi khí. Đây là ngoại lệ của quy tắc động mạch chở máu giàu oxy."
          },
          {
            q: "Vì sao thành thất trái dày hơn thành thất phải?",
            options: ["Vì chứa nhiều máu hơn", "Vì phải tạo áp lực lớn hơn để đẩy máu đi khắp cơ thể", "Vì nhận máu trực tiếp từ phổi", "Vì có nhiều van hơn"],
            answer: 1,
            explain: "Tuần hoàn cơ thể có sức cản lớn hơn nhiều so với tuần hoàn phổi, nên thất trái phải co mạnh hơn để tạo áp lực cần thiết."
          }
        ]
      },
      {
        kicker: "TỐC ĐỘ MÁU",
        title: "Mao mạch chảy chậm nhất vì tổng tiết diện lớn nhất",
        paragraphs: [
          "Lưu lượng qua mọi tiết diện của một hệ ống kín là như nhau: Q = v × A, với v là tốc độ trung bình và A là tổng tiết diện. Động mạch chủ có tiết diện nhỏ nên máu chảy nhanh, khoảng 30 cm/s. Khi phân nhánh thành hàng tỉ mao mạch, tổng tiết diện tăng lên hàng nghìn lần, nên tốc độ giảm xuống cỡ 0,02 cm/s.",
          "Tốc độ chậm ở mao mạch là điều kiện để trao đổi chất: máu có nhiều thời gian thấm qua thành mỏng để nhường oxy và nhận khí carbonic. Nếu mao mạch chảy nhanh như động mạch chủ, trao đổi sẽ không kịp. Đây là ví dụ đẹp của nguyên lý bảo toàn lưu lượng trong sinh học.",
          "Tĩnh mạch có tổng tiết diện lớn hơn động mạch nhưng nhỏ hơn mao mạch, nên tốc độ tăng trở lại. Van trong tĩnh mạch chân cùng cơ bắp ép giúp máu về tim. Khi van hỏng, máu ứ gây giãn tĩnh mạch."
        ],
        formula: "Q = v · A   ⇒   v = Q / A",
        example: {
          title: "So sánh động mạch chủ và mao mạch",
          steps: [
            { label: "1", text: "Lưu lượng Q = 5 L/phút = 5.000 cm³/phút." },
            { label: "2", text: "Động mạch chủ có tiết diện khoảng 3 cm²: v = 5.000/3 ≈ 1.670 cm/phút ≈ 28 cm/s." },
            { label: "3", text: "Tổng tiết diện mao mạch khoảng 5.000 cm²: v = 5.000/5.000 = 1 cm/phút ≈ 0,017 cm/s." },
            { label: "4", text: "Tốc độ giảm hơn 1.000 lần dù lưu lượng không đổi, vì tổng tiết diện tăng hơn 1.000 lần." }
          ],
          result: "Cùng lưu lượng 5 L/phút, máu ở mao mạch chậm hơn động mạch chủ hàng nghìn lần."
        },
        checks: [
          {
            q: "Máu chảy chậm nhất ở mao mạch chủ yếu vì:",
            options: ["Mao mạch có thành dày nhất", "Tổng tiết diện mao mạch rất lớn", "Mao mạch xa tim nhất", "Máu ở mao mạch đặc hơn"],
            answer: 1,
            explain: "Q = v·A. Lưu lượng không đổi nhưng tổng tiết diện mao mạch lớn nhất, nên tốc độ nhỏ nhất."
          },
          {
            q: "Lưu lượng 5 L/phút qua vùng có tổng tiết diện 2.500 cm². Tốc độ trung bình là:",
            options: ["0,5 cm/phút", "2 cm/phút", "5 cm/phút", "12,5 cm/phút"],
            answer: 1,
            explain: "5.000 cm³/phút chia 2.500 cm² bằng 2 cm/phút."
          }
        ]
      }
    ],
    wrap: [
      "Chu kỳ tim gồm pha giãn nạp máu và pha co tống máu; van nhĩ thất và van bán nguyệt giữ máu đi một chiều.",
      "Cung lượng tim CO = HR × SV; nghỉ khoảng 5 L/phút, gắng sức có thể 15–20 L/phút.",
      "Tuần hoàn phổi áp lực thấp, tuần hoàn cơ thể áp lực cao; động mạch phổi chở máu nghèo oxy.",
      "Theo Q = v·A, mao mạch có tổng tiết diện lớn nhất nên máu chảy chậm nhất, thuận cho trao đổi chất."
    ],
    bridge: "Bài sau đi sâu vào mạch máu và huyết áp: cùng lưu lượng ấy nhưng khi mạch xơ cứng hoặc hẹp, áp lực và công của tim thay đổi thế nào."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

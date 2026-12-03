/* CircuitPro — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.dl1 = {
    goals: [
      "Phát biểu và dùng được hai hệ thức I = U/R và P = U·I trong bài toán mạch đơn giản.",
      "Đọc đồ thị U–I để so sánh điện trở: đường càng dốc thì điện trở càng nhỏ.",
      "Giải thích được vì sao êlectron trôi rất chậm mà bóng đèn vẫn sáng gần như tức thì."
    ],
    hook: "Cùng một bóng đèn 6 V – 3 W. Mắc vào pin 6 V thì sáng bình thường; mắc vào pin 3 V thì tối hẳn, nhưng công suất không giảm một nửa mà chỉ còn khoảng một phần tư. Chỉ đổi hiệu điện thế mà dòng điện, công suất và độ sáng cùng đổi. Ba đại lượng ấy ràng buộc nhau bằng hai công thức rất ngắn.",
    sections: [
      {
        kicker: "ĐẠI LƯỢNG",
        title: "Cường độ dòng điện đo điện tích đi qua mỗi giây",
        paragraphs: [
          "Khi nối một dây dẫn vào hai cực của pin, các êlectron tự do trong dây chuyển động có hướng. Lượng điện tích đi qua một tiết diện dây trong một giây gọi là cường độ dòng điện: I = Q/t. Một ampe là một culông mỗi giây, viết tắt 1 A = 1 C/s.",
          "Quy ước từ thời Franklin chọn chiều dòng điện là chiều chuyển động của điện tích dương, tức ngược chiều êlectron. Quy ước này không sai về mặt tính toán: mọi công thức vẫn đúng nếu ta giữ nhất quán. Trong mô phỏng dưới đây, chấm xanh là êlectron chạy ngược chiều mũi tên dòng điện quy ước.",
          "Kéo thanh Hiệu điện thế và Điện trở. Dòng êlectron chạy nhanh lên khi U tăng hoặc R giảm; độ sáng của đèn phản ánh công suất tiêu tán, không phản ánh tốc độ êlectron."
        ],
        flow: {
          kind: "current",
          title: "Dòng êlectron trong một mạch kín",
          story: "Mạch gồm pin, bóng đèn và dây dẫn. Pin tạo hiệu điện thế U, bóng đèn có điện trở R. Cường độ dòng điện là I = U/R; công suất đèn tiêu tán là P = U·I. Hai thanh kéo bên phải thay đổi U và R, các số đọc cập nhật ngay.",
          ask: "Tăng U từ 6 V lên 12 V khi giữ R: dòng tăng 2 lần nhưng công suất tăng 4 lần. Đổi R xuống một nửa: dòng tăng 2 lần, công suất cũng tăng 2 lần. Hãy kiểm tra bằng số đọc trước khi đọc phần công thức."
        },
        checks: [
          {
            q: "Một dòng điện 2 A chạy qua dây. Trong 3 giây, điện tích đi qua tiết diện dây là bao nhiêu?",
            options: ["6 C", "2/3 C", "1,5 C", "6 A"],
            answer: 0,
            explain: "Q = I·t = 2 A × 3 s = 6 C."
          },
          {
            q: "Trong dây kim loại, chiều dòng điện quy ước được chọn thế nào?",
            options: ["Cùng chiều chuyển động của êlectron", "Ngược chiều chuyển động của êlectron", "Vuông góc với dây", "Luôn từ cực âm sang cực dương trong mọi trường hợp"],
            answer: 1,
            explain: "Dòng quy ước theo chiều điện tích dương, ngược chiều êlectron. Trong mạch ngoài, dòng quy ước đi từ cực dương sang cực âm."
          }
        ]
      },
      {
        kicker: "ĐỊNH LUẬT",
        title: "Ohm: dòng tỉ lệ với hiệu điện thế, nghịch với điện trở",
        paragraphs: [
          "Với một vật dẫn kim loại ở nhiệt độ không đổi, cường độ dòng điện tỉ lệ thuận với hiệu điện thế giữa hai đầu vật dẫn: I = U/R. Hằng số R là điện trở, đơn vị ôm (Ω). Một ôm là điện trở cho dòng 1 A chạy qua khi đặt vào hai đầu hiệu điện thế 1 V.",
          "Viết U = I·R cho thấy hai cách nhìn cùng một quan hệ: giữ R cố định, tăng U thì I tăng theo; giữ U cố định, tăng R thì I giảm. Đồ thị I theo U là đường thẳng qua gốc, có độ dốc 1/R. Đường càng dốc ứng với điện trở càng nhỏ.",
          "Định luật Ohm không đúng cho mọi linh kiện. Dây tóc bóng đèn nóng lên làm điện trở tăng, điốt chỉ cho dòng theo một chiều, nên đồ thị U–I của chúng cong. Với bóng đèn, con số 12 Ω thường là điện trở tại chế độ làm việc bình thường, không phải hằng số ở mọi nhiệt độ."
        ],
        figure: {
          type: "plot",
          xMin: 0, xMax: 12, yMin: 0, yMax: 2.4,
          curves: [
            { type: "linear", params: { m: 0.2, b: 0 }, label: "R = 5 Ω", labelAt: 10.5 },
            { type: "linear", params: { m: 0.1, b: 0 }, label: "R = 10 Ω", labelAt: 11.2, color: "var(--a2)" }
          ],
          points: [
            { x: 6, y: 1.2, label: "1,2 A", labelDy: -10 },
            { x: 6, y: 0.6, color: "var(--a2)", label: "0,6 A", labelDy: 18 }
          ],
          vlines: [{ x: 6, label: "U = 6 V" }],
          legend: [
            { color: "var(--a)", label: "Điện trở 5 Ω" },
            { color: "var(--a2)", label: "Điện trở 10 Ω" }
          ],
          caption: "Tại cùng hiệu điện thế 6 V, điện trở 5 Ω nhận dòng 1,2 A còn điện trở 10 Ω chỉ nhận 0,6 A. Đường của điện trở nhỏ dốc hơn.",
          alt: "Hai đường thẳng I theo U: đường dốc hơn ứng với điện trở 5 ôm và đường thoải hơn ứng với 10 ôm"
        },
        formula: "I = U / R   ⇔   U = I·R",
        table: {
          head: ["U (V)", "R (Ω)", "I = U/R (A)", "P = U·I (W)"],
          rows: [
            ["6", "12", "0,5", "3"],
            ["6", "6", "1", "6"],
            ["12", "12", "1", "12"],
            ["12", "6", "2", "24"],
            ["220", "807", "≈ 0,27", "≈ 60"]
          ],
          caption: "Cùng một hệ thức, nhưng khi U và R thay đổi thì dòng và công suất thay đổi theo hai tốc độ khác nhau."
        },
        checks: [
          {
            q: "Đặt hiệu điện thế 12 V vào hai đầu điện trở 6 Ω. Cường độ dòng điện là:",
            options: ["0,5 A", "2 A", "6 A", "72 A"],
            answer: 1,
            explain: "I = U/R = 12/6 = 2 A."
          },
          {
            q: "Trên đồ thị I theo U, đường của điện trở 10 Ω có độ dốc bằng bao nhiêu?",
            options: ["10 A/V", "0,1 A/V", "1 A/V", "Không xác định vì đồ thị cong"],
            answer: 1,
            explain: "I = (1/R)·U nên độ dốc là 1/R = 1/10 = 0,1 A/V. Với điện trở tuyến tính, đồ thị là đường thẳng."
          }
        ]
      },
      {
        kicker: "CÔNG SUẤT",
        title: "Công suất cho biết mỗi giây tiêu thụ bao nhiêu năng lượng",
        paragraphs: [
          "Công suất điện là tốc độ chuyển hóa điện năng: P = U·I, đơn vị oát (W). Với một điện trở, thay I = U/R vào ta được hai dạng tiện dụng: P = I²·R và P = U²/R. Ba dạng này tương đương, chọn dạng nào thuận với dữ kiện bài toán.",
          "Công thức P = U²/R giải thích hiện tượng ở đầu bài: giữ R không đổi, giảm U từ 6 V xuống 3 V thì công suất còn (3/6)² = 1/4. Với bóng đèn thật, điện trở giảm khi nguội nên công suất thực không đúng chính xác một phần tư, nhưng xu hướng giảm mạnh vẫn đúng."
        ],
        example: {
          title: "Bóng đèn 6 V – 3 W mắc vào nguồn 6 V",
          steps: [
            { label: "1", text: "Đề cho công suất định mức 3 W tại hiệu điện thế 6 V. Dòng định mức: I = P/U = 3/6 = 0,5 A." },
            { label: "2", text: "Điện trở tại chế độ làm việc: R = U/I = 6/0,5 = 12 Ω. Có thể tính nhanh R = U²/P = 36/3 = 12 Ω." },
            { label: "3", text: "Nếu mắc vào nguồn 3 V và tạm coi R = 12 Ω không đổi: I = 3/12 = 0,25 A, P = 3 × 0,25 = 0,75 W." },
            { label: "4", text: "0,75 W bằng đúng 1/4 công suất định mức. Đèn tối hơn nhiều dù hiệu điện thế chỉ giảm một nửa." }
          ],
          result: "I = 0,5 A; R = 12 Ω; tại 3 V: I = 0,25 A và P = 0,75 W."
        },
        pitfall: {
          title: "Đừng nhân đôi hiệu điện thế rồi tưởng công suất gấp đôi",
          text: "Khi điện trở không đổi, P tỉ lệ với U²: U gấp đôi thì P gấp bốn. Ngược lại, nếu giữ công suất, tăng U sẽ cho phép giảm I. Với bóng đèn dây tóc, R tăng theo nhiệt độ nên công suất thực nhỏ hơn giá trị tính bằng R nguội."
        },
        checks: [
          {
            q: "Giữ điện trở không đổi, tăng hiệu điện thế lên gấp đôi. Công suất tiêu tán thay đổi thế nào?",
            options: ["Không đổi", "Gấp đôi", "Gấp bốn", "Giảm một nửa"],
            answer: 2,
            explain: "P = U²/R nên U tăng 2 lần thì P tăng 4 lần."
          },
          {
            q: "Bóng đèn ghi 6 V – 3 W. Cường độ dòng điện định mức là:",
            options: ["0,5 A", "2 A", "3 A", "18 A"],
            answer: 0,
            explain: "I = P/U = 3/6 = 0,5 A."
          },
          {
            q: "Một điện trở 1/4 W đang tiêu tán 0,5 W. Điều gì xảy ra?",
            options: ["Không sao vì điện trở có dung sai", "Điện trở nóng quá mức và có thể hỏng", "Công suất tự giảm về 0,25 W", "Điện trở tăng lên bù trừ"],
            answer: 1,
            explain: "Công suất tiêu tán vượt định mức sẽ làm điện trở quá nhiệt. Cần chọn định mức lớn hơn, thường gấp đôi để an toàn."
          }
        ]
      },
      {
        kicker: "BẪY THƯỜNG GẶP",
        title: "Êlectron trôi rất chậm, nhưng đèn sáng gần như tức thì",
        paragraphs: [
          "Trong dây đồng ở dòng vài ampe, tốc độ trôi có hướng của êlectron chỉ cỡ 0,1 mm/s, chậm hơn con kiến. Vậy tại sao bật công tắc là đèn sáng ngay? Vì khi đóng mạch, điện trường lan truyền dọc dây với tốc độ gần tốc độ ánh sáng, đẩy các êlectron trên toàn mạch gần như đồng thời. Êlectron không cần đi hết chiều dài dây để đèn sáng; chúng chỉ cần dịch chuyển tại chỗ.",
          "Một bẫy đo đạc hay gặp: vôn kế phải mắc song song với linh kiện cần đo, ampe kế phải mắc nối tiếp vào nhánh. Mắc ampe kế song song với nguồn tạo đường gần như đoản mạch vì điện trở của nó rất nhỏ, có thể làm nổ cầu chì hoặc hỏng đồng hồ.",
          "Cuối cùng, đừng áp định luật Ohm máy móc cho mọi thứ. Điốt, bóng đèn dây tóc, transistor đều có quan hệ U–I phi tuyến. Định luật Ohm là mô hình tốt cho vật dẫn kim loại ở nhiệt độ ổn định, và là công cụ ước lượng hữu ích trong nhiều trường hợp khác."
        ],
        checks: [
          {
            q: "Bóng đèn sáng gần như ngay khi bật công tắc chủ yếu vì:",
            options: ["Êlectron chạy với tốc độ ánh sáng trong dây", "Điện trường lan truyền rất nhanh, đẩy êlectron trên toàn mạch gần như đồng thời", "Không có êlectron trong dây trước khi bật", "Điện trở của dây bằng 0 tuyệt đối"],
            answer: 1,
            explain: "Tốc độ trôi của êlectron rất nhỏ, nhưng điện trường thiết lập gần như tức thì trên mạch kín."
          },
          {
            q: "Muốn đo dòng điện qua một bóng đèn, ampe kế phải mắc thế nào?",
            options: ["Song song với bóng đèn", "Nối tiếp với bóng đèn", "Song song với nguồn", "Không cần mắc, chỉ cần áp dụng công thức"],
            answer: 1,
            explain: "Ampe kế có điện trở nhỏ, mắc nối tiếp để toàn bộ dòng cần đo đi qua nó. Vôn kế mới mắc song song."
          }
        ]
      }
    ],
    wrap: [
      "Cường độ dòng điện I = Q/t đo lượng điện tích đi qua mỗi giây; chiều quy ước ngược chiều êlectron.",
      "Với vật dẫn tuyến tính, I = U/R. Công suất P = U·I = I²·R = U²/R; giữ R cố định thì P tỉ lệ với U².",
      "Êlectron trôi chậm, nhưng điện trường lan truyền nhanh nên mạch phản ứng gần như tức thì."
    ],
    bridge: "Bài sau giữ nguyên hai đại lượng U và I nhưng đặt nhiều linh kiện cạnh nhau: nối tiếp thì dòng chung, song song thì hiệu điện thế chung. Hai quy tắc ấy là nền của mọi mạch điện."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

/* PhysicsSim — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.cd3 = {
    goals: [
      "Tính tốc độ dài, tốc độ góc và chu kỳ của chuyển động tròn đều.",
      "Xác định hướng và độ lớn gia tốc hướng tâm, từ đó tính lực hướng tâm.",
      "Giải thích được vì sao tốc độ không đổi mà vẫn có gia tốc, và vì sao lực ly tâm không có trong hệ quán tính."
    ],
    hook: "Một ô tô vào cua với tốc độ 50 km/h. Đồng hồ tốc độ không đổi, nhưng hành khách vẫn bị đẩy về một bên và lốp xe phải bám đường mạnh hơn. Nếu cua gấp hơn hoặc chạy nhanh hơn, xe có thể trượt. Chuyển động tròn đều là ví dụ rõ nhất cho việc tốc độ không đổi mà vận tốc vẫn đổi, nên vẫn có gia tốc và vẫn cần lực.",
    sections: [
      {
        kicker: "TỐC ĐỘ DÀI",
        title: "Một vòng dài 2πr, thời gian một vòng là chu kỳ T",
        paragraphs: [
          "Chất điểm chuyển động tròn đều đi hết một vòng quỹ đạo dài 2πr trong thời gian T gọi là chu kỳ. Tốc độ dài là quãng đường chia thời gian: v = 2πr/T. Tốc độ này không đổi về độ lớn, chỉ đổi hướng liên tục.",
          "Tốc độ góc ω đo góc quét mỗi giây: ω = 2π/T, đơn vị rad/s. Liên hệ giữa hai tốc độ là v = ωr. Tần số f = 1/T cho số vòng mỗi giây, đơn vị hertz. Một vòng là 2π rad, nên sau thời gian t chất điểm quét được góc θ = ωt.",
          "Mô phỏng bên dưới vẽ một vật chạy trên đường tròn bán kính r. Đổi r và T: tốc độ dài thay đổi theo cả hai, còn tốc độ góc chỉ phụ thuộc chu kỳ. Chú ý rằng bán kính vẽ trên hình là cố định để dễ nhìn; các số đọc mới là giá trị vật lý."
        ],
        flow: {
          kind: "orbit",
          title: "Chất điểm chạy đều trên đường tròn",
          story: "Một chất điểm chạy một vòng hết chu kỳ T trên quỹ đạo bán kính r. Các số đọc tính tốc độ dài, tốc độ góc, gia tốc hướng tâm và tần số. Kéo hai thanh để xem đại lượng nào phụ thuộc bán kính, đại lượng nào chỉ phụ thuộc chu kỳ.",
          ask: "Giữ T = 2 s, tăng r từ 1 m lên 3 m: tốc độ dài tăng 3 lần nhưng chu kỳ và tốc độ góc không đổi. Giữ r = 1,5 m, tăng T từ 1 s lên 3 s: tốc độ dài và tốc độ góc cùng giảm 3 lần. Hãy kiểm tra bằng số đọc."
        },
        checks: [
          {
            q: "Một vật chuyển động tròn đều bán kính 1,5 m với chu kỳ 2 s. Tốc độ dài xấp xỉ:",
            options: ["2,36 m/s", "4,71 m/s", "9,42 m/s", "18,85 m/s"],
            answer: 1,
            explain: "v = 2πr/T = 2π×1,5/2 ≈ 4,71 m/s."
          },
          {
            q: "Giữ nguyên bán kính, tăng chu kỳ lên gấp đôi. Tốc độ dài và tốc độ góc thay đổi thế nào?",
            options: ["Cả hai tăng gấp đôi", "Cả hai giảm một nửa", "Tốc độ dài giảm một nửa, tốc độ góc không đổi", "Tốc độ dài không đổi, tốc độ góc giảm một nửa"],
            answer: 1,
            explain: "v = 2πr/T và ω = 2π/T đều tỉ lệ nghịch với T, nên T gấp đôi thì cả hai giảm còn một nửa."
          }
        ]
      },
      {
        kicker: "GIA TỐC",
        title: "Gia tốc hướng tâm vuông góc với vận tốc",
        paragraphs: [
          "Vận tốc là đại lượng có hướng. Trên quỹ đạo tròn, độ lớn vận tốc không đổi nhưng hướng luôn quay, nên có gia tốc. Gia tốc này luôn hướng vào tâm quỹ đạo và vuông góc với vận tốc tại mỗi điểm, gọi là gia tốc hướng tâm.",
          "Độ lớn gia tốc hướng tâm: a = v²/r = ω²r = 4π²r/T². Vì vuông góc với vận tốc, gia tốc chỉ đổi hướng chuyển động chứ không làm thay đổi tốc độ. Nếu có thêm thành phần gia tốc dọc theo vận tốc, chuyển động sẽ không còn đều.",
          "Đồ thị dưới đây vẽ tốc độ dài theo chu kỳ khi bán kính cố định 1,5 m. Đường cong dạng hyperbol: chu kỳ càng lớn, tốc độ càng nhỏ, nhưng không bao giờ bằng 0. Tăng gấp đôi chu kỳ thì tốc độ giảm còn một nửa."
        ],
        figure: {
          type: "plot",
          xMin: 1, xMax: 6, yMin: 0, yMax: 10,
          curves: [
            { type: "rational", params: { a: 9.4248, b: 0 }, from: 1, to: 6, label: "r = 1,5 m", labelAt: 5.2 }
          ],
          points: [
            { x: 2, y: 4.71, label: "T = 2 s: 4,71 m/s", labelDy: -12 }
          ],
          vlines: [{ x: 2, label: "T = 2 s" }],
          caption: "Tốc độ dài v = 2πr/T với r = 1,5 m. Chu kỳ tăng thì tốc độ giảm theo đường hyperbol.",
          alt: "Đồ thị tốc độ dài theo chu kỳ, đường cong giảm dần từ khoảng 9,4 mét trên giây xuống khoảng 1,6 mét trên giây"
        },
        formula: "a = v² / r = ω²·r = 4π²·r / T²",
        checks: [
          {
            q: "Trong chuyển động tròn đều, vectơ gia tốc hướng thế nào?",
            options: ["Cùng hướng vận tốc", "Ngược hướng vận tốc", "Vuông góc với vận tốc, hướng vào tâm", "Hướng ra xa tâm"],
            answer: 2,
            explain: "Gia tốc hướng tâm vuông góc với vận tốc và luôn hướng vào tâm quỹ đạo, chỉ đổi hướng chuyển động."
          },
          {
            q: "Một vật chuyển động tròn đều với v = 10 m/s trên quỹ đạo bán kính 20 m. Gia tốc hướng tâm là:",
            options: ["0,5 m/s²", "2 m/s²", "5 m/s²", "200 m/s²"],
            answer: 2,
            explain: "a = v²/r = 100/20 = 5 m/s²."
          }
        ]
      },
      {
        kicker: "LỰC HƯỚNG TÂM",
        title: "Lực hướng tâm là hợp lực, không phải loại lực mới",
        paragraphs: [
          "Theo định luật hai Newton, gia tốc hướng tâm cần một hợp lực cùng hướng: F = m·a = m·v²/r. Lực này không phải một loại lực riêng. Tùy tình huống, nó có thể là lực căng dây, lực hấp dẫn, lực ma sát hoặc phản lực của đường ray.",
          "Ô tô vào cua trên đường phẳng: lực hướng tâm là ma sát nghỉ giữa lốp và mặt đường. Muốn không trượt, ma sát nghỉ cực đại phải đủ lớn: m·v²/r ≤ μ·m·g, rút gọn v² ≤ μ·g·r. Vì vế phải không phụ thuộc khối lượng, xe nặng hay nhẹ đều có giới hạn tốc độ như nhau nếu cùng bộ lốp.",
          "Vệ tinh bay quanh Trái Đất có lực hướng tâm là lực hấp dẫn. Trạm không gian ở độ cao khoảng 400 km có chu kỳ gần 90 phút, tốc độ gần 7,9 km/s và gia tốc hướng tâm xấp xỉ 9 m/s², gần bằng gia tốc trọng trường. Phi hành gia ở trạng thái rơi tự do cùng trạm nên cảm thấy không trọng lượng."
        ],
        formula: "F = m·v² / r   ·   điều kiện bám đường: v² ≤ μ·g·r",
        table: {
          head: ["Tình huống", "Lực hướng tâm", "Ghi chú"],
          rows: [
            ["Xe vào cua", "Ma sát nghỉ của lốp", "Cua gấp cần giảm tốc"],
            ["Vệ tinh", "Lực hấp dẫn", "Rơi tự do quanh Trái Đất"],
            ["Vật buộc dây quay", "Lực căng dây", "Dây đứt thì vật bay thẳng"],
            ["Electron trong từ trường", "Lực Lorentz", "Quỹ đạo tròn nếu v vuông góc B"]
          ],
          caption: "Cùng một công thức F = m·v²/r nhưng nguồn lực khác nhau tùy bài toán."
        },
        example: {
          title: "Ô tô 1.000 kg vào cua bán kính 50 m",
          steps: [
            { label: "1", text: "Đổi tốc độ: 72 km/h = 20 m/s." },
            { label: "2", text: "Gia tốc hướng tâm: a = v²/r = 400/50 = 8 m/s²." },
            { label: "3", text: "Lực hướng tâm cần: F = m·a = 1.000 × 8 = 8.000 N." },
            { label: "4", text: "Hệ số ma sát tối thiểu: μ ≥ v²/(g·r) = 400/(9,8×50) ≈ 0,82. Mặt đường ướt thường có μ thấp hơn, nên phải giảm tốc." }
          ],
          result: "Cần lực 8.000 N và hệ số ma sát ít nhất 0,82; đường trơn thì xe trượt nếu giữ tốc độ này."
        },
        checks: [
          {
            q: "Xe 1.000 kg chạy 20 m/s vào cua bán kính 50 m. Lực hướng tâm cần thiết là:",
            options: ["400 N", "2.500 N", "8.000 N", "20.000 N"],
            answer: 2,
            explain: "a = 20²/50 = 8 m/s²; F = 1.000 × 8 = 8.000 N."
          },
          {
            q: "Giữ nguyên bán kính, tăng tốc độ lên gấp đôi. Lực hướng tâm cần thiết thay đổi thế nào?",
            options: ["Không đổi", "Gấp đôi", "Gấp bốn", "Giảm một nửa"],
            answer: 2,
            explain: "F = m·v²/r nên v gấp đôi thì F gấp bốn."
          },
          {
            q: "Vệ tinh quay quanh Trái Đất có lực hướng tâm là:",
            options: ["Lực căng của dây", "Lực hấp dẫn của Trái Đất", "Lực ly tâm", "Phản lực của không khí"],
            answer: 1,
            explain: "Lực hấp dẫn đóng vai trò lực hướng tâm, giữ vệ tinh trên quỹ đạo."
          }
        ]
      },
      {
        kicker: "BẪY THƯỜNG GẶP",
        title: "Tốc độ không đổi nhưng vận tốc vẫn đổi",
        paragraphs: [
          "Nhiều bạn thấy tốc độ ghi trên đồng hồ không đổi nên kết luận gia tốc bằng 0. Sai. Gia tốc là tốc độ thay đổi của vận tốc, mà vận tốc có hướng. Trên quỹ đạo tròn, hướng vận tốc quay liên tục, nên vận tốc thay đổi và có gia tốc hướng tâm.",
          "Lực ly tâm không tồn tại trong hệ quy chiếu quán tính gắn với mặt đất. Cảm giác bị đẩy ra ngoài khi xe cua là do quán tính: cơ thể muốn tiếp tục đi thẳng trong khi xe đổi hướng. Trong hệ quy chiếu gắn với xe, người ta thêm lực quán tính ly tâm để viết phương trình, nhưng đó là lực biểu kiến.",
          "Một lỗi tính toán hay gặp là dùng đường kính thay cho bán kính trong 2πr, hoặc quên đổi km/h sang m/s. Cũng cần phân biệt chu kỳ T tính bằng giây với tần số f tính bằng hertz: f = 1/T, không phải f = T."
        ],
        checks: [
          {
            q: "Một vật chuyển động tròn đều. Phát biểu nào đúng?",
            options: ["Gia tốc bằng 0 vì tốc độ không đổi", "Gia tốc khác 0 và hướng vào tâm", "Gia tốc cùng hướng vận tốc", "Vận tốc không đổi vì quỹ đạo khép kín"],
            answer: 1,
            explain: "Tốc độ không đổi nhưng hướng vận tốc đổi liên tục, nên có gia tốc hướng tâm khác 0."
          },
          {
            q: "Trong hệ quy chiếu gắn với mặt đất, lực làm xe vào cua là:",
            options: ["Lực ly tâm đẩy xe ra ngoài", "Ma sát nghỉ của lốp hướng vào tâm cua", "Trọng lực của xe", "Lực quán tính"],
            answer: 1,
            explain: "Ma sát nghỉ giữa lốp và mặt đường đóng vai trò lực hướng tâm. Lực ly tâm chỉ là lực biểu kiến trong hệ quy chiếu quay."
          }
        ]
      }
    ],
    wrap: [
      "Chuyển động tròn đều: v = 2πr/T, ω = 2π/T, liên hệ v = ωr.",
      "Gia tốc hướng tâm a = v²/r = ω²r, luôn vuông góc vận tốc và hướng vào tâm.",
      "Lực hướng tâm F = m·v²/r là hợp lực, nguồn gốc tùy bài toán: ma sát, căng dây, hấp dẫn, Lorentz.",
      "Tốc độ không đổi vẫn có gia tốc; lực ly tâm không có trong hệ quán tính."
    ],
    bridge: "Bài sau chuyển từ chuyển động tròn sang dao động điều hòa: hình chiếu của chuyển động tròn đều lên một đường kính chính là dao động hình sin mà con lắc lò xo thực hiện."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

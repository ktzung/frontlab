/* ChemStudio — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.dd2 = {
    goals: [
      "Đọc được thang pH và tính pH của dung dịch axit mạnh hoặc bazơ mạnh loãng.",
      "Dùng quan hệ mol H+ = mol OH− để xác định điểm trung hòa khi trộn axit với bazơ.",
      "Tính pH sau khi trộn khi một chất còn dư, kể cả trường hợp thể tích hai dung dịch khác nhau."
    ],
    hook: "Một lít axit clohiđric 0,1 M trộn với một lít natri hiđroxit 0,1 M cho dung dịch gần trung tính, pH khoảng 7. Nhưng nếu chỉ lấy nửa lít axit, bazơ dư 0,05 mol và pH vọt lên khoảng 12,5. Chỉ đổi thể tích một bên mà dung dịch nhảy từ trung tính sang kiềm mạnh. Vì vậy pha hóa chất phải tính theo số mol, không theo thể tích nhìn thấy.",
    sections: [
      {
        kicker: "THANG pH",
        title: "pH đo nồng độ ion hiđro theo thang lôgarit",
        paragraphs: [
          "pH được định nghĩa là âm lôgarit thập phân của nồng độ ion H+: pH = −log[H+]. Dung dịch có [H+] = 10⁻³ M thì pH = 3. Mỗi đơn vị pH ứng với nồng độ H+ thay đổi 10 lần, nên thang pH rất dốc: pH 3 chua hơn pH 4 mười lần.",
          "Nước tinh khiết ở 25 độ C có [H+] = 10⁻⁷ M nên pH = 7. Dung dịch axit mạnh như HCl phân li hoàn toàn, nồng độ H+ bằng nồng độ axit. Dung dịch bazơ mạnh như NaOH phân li cho OH−; dùng tích số ion của nước [H+]·[OH−] = 10⁻¹⁴ để đổi sang pH.",
          "Mô phỏng bên dưới cho các ion chuyển động trong cốc dung dịch. Màu chấm phản ánh chất còn dư: đỏ khi axit dư, xanh khi bazơ dư, màu nhấn của site khi vừa đủ. Các số đọc tính theo số mol, không theo màu sắc."
        ],
        flow: {
          kind: "ions",
          title: "Ion trong dung dịch và phản ứng trung hòa",
          story: "Một cốc chứa dung dịch sau khi trộn axit mạnh với bazơ mạnh. Axit có nồng độ Ca và thể tích Va; bazơ có nồng độ Cb trong đúng 1 lít. Số mol H+ là Ca·Va, số mol OH− là Cb. Chất nào dư quyết định pH.",
          ask: "Đặt Ca = 0,10 M, Va = 1,0 L, Cb = 0,10 M: vừa đủ, pH 7,00. Giảm Va xuống 0,5 L: OH− dư 0,05 mol, pH khoảng 12,52. Tăng Ca lên 0,20 M với Va = 0,5 L: lại vừa đủ vì 0,10 mol bằng 0,10 mol. Hãy thử ba tổ hợp này."
        },
        formula: "pH = −log[H+]   ·   [H+]·[OH−] = 10⁻¹⁴ ở 25 °C",
        table: {
          head: ["[H+] (M)", "[OH−] (M)", "pH", "Tính chất"],
          rows: [
            ["10⁻¹", "10⁻¹³", "1", "Axit mạnh"],
            ["10⁻³", "10⁻¹¹", "3", "Axit vừa"],
            ["10⁻⁷", "10⁻⁷", "7", "Trung tính"],
            ["10⁻¹¹", "10⁻³", "11", "Bazơ vừa"],
            ["10⁻¹³", "10⁻¹", "13", "Bazơ mạnh"]
          ],
          caption: "pH giảm 1 đơn vị thì nồng độ H+ tăng 10 lần; thang pH là thang lôgarit, không tuyến tính."
        },
        checks: [
          {
            q: "Dung dịch có [H+] = 0,01 M. pH bằng:",
            options: ["1", "2", "10", "12"],
            answer: 1,
            explain: "pH = −log(0,01) = 2."
          },
          {
            q: "Dung dịch có pH = 3. Nồng độ H+ là:",
            options: ["3 M", "10⁻³ M", "10³ M", "0,3 M"],
            answer: 1,
            explain: "pH = 3 nghĩa là −log[H+] = 3, nên [H+] = 10⁻³ M."
          }
        ]
      },
      {
        kicker: "TRUNG HÒA",
        title: "Một mol H+ phản ứng vừa đủ với một mol OH−",
        paragraphs: [
          "Phản ứng trung hòa giữa axit và bazơ: H+ + OH− → H2O. Với axit mạnh và bazơ mạnh, cứ một mol H+ cần đúng một mol OH−. Số mol mỗi bên bằng nồng độ nhân thể tích: n = C × V, với V tính bằng lít.",
          "Điểm tương đương là lúc số mol H+ bằng số mol OH−. Với HCl và NaOH cùng nồng độ, điểm tương đương đạt khi thể tích hai bên bằng nhau. Nếu nồng độ khác nhau, thể tích cần cũng khác: 0,1 M HCl cần 1 lít để trung hòa 0,5 lít NaOH 0,2 M vì 0,1 mol bằng 0,1 mol.",
          "Trong thực tế cần chú ý axit hoặc bazơ yếu. Với axit yếu, một phần H+ còn nằm trong phân tử chưa phân li, nên pH cao hơn so với axit mạnh cùng nồng độ. Điểm tương đương của axit yếu với bazơ mạnh không phải pH 7 mà thường cao hơn do muối thủy phân."
        ],
        formula: "n = C·V   ·   Trung hòa khi n(H+) = n(OH−)",
        checks: [
          {
            q: "Cần bao nhiêu mol H+ để trung hòa 0,05 mol OH−?",
            options: ["0,025 mol", "0,05 mol", "0,1 mol", "1 mol"],
            answer: 1,
            explain: "Tỉ lệ phản ứng 1:1 nên cần đúng 0,05 mol H+."
          },
          {
            q: "0,5 lít dung dịch HCl 0,1 M chứa bao nhiêu mol H+?",
            options: ["0,005 mol", "0,05 mol", "0,5 mol", "5 mol"],
            answer: 1,
            explain: "n = C·V = 0,1 × 0,5 = 0,05 mol."
          }
        ]
      },
      {
        kicker: "TÍNH pH",
        title: "Sau khi trộn, chia số mol dư cho tổng thể tích",
        paragraphs: [
          "Khi trộn, phản ứng xảy ra gần như hoàn toàn. Trước hết tính số mol H+ và OH−. Nếu bằng nhau, dung dịch trung tính và pH = 7 (với axit mạnh và bazơ mạnh). Nếu H+ dư, nồng độ H+ sau trộn là số mol dư chia tổng thể tích; nếu OH− dư, tính nồng độ OH− rồi đổi sang pH qua pOH = 14 − pH.",
          "Ví dụ: 1 lít NaOH 0,1 M có 0,1 mol OH−; 0,5 lít HCl 0,1 M có 0,05 mol H+. OH− dư 0,05 mol. Tổng thể tích 1,5 lít nên [OH−] = 0,0333 M. pOH = −log(0,0333) ≈ 1,48; pH = 14 − 1,48 = 12,52.",
          "Thể tích đóng vai trò quan trọng. Cùng 0,05 mol OH− dư nhưng nếu tổng thể tích 10 lít thì nồng độ giảm 10 lần, pH giảm khoảng 1 đơn vị. Vì vậy phải cộng đúng tổng thể tích sau khi trộn, không dùng thể tích của riêng dung dịch dư."
        ],
        formula: "Nếu H+ dư: pH = −log(n_dư / V_tổng)   ·   Nếu OH− dư: pH = 14 + log(n_dư / V_tổng)",
        example: {
          title: "Trộn 0,5 lít HCl 0,1 M với 1 lít NaOH 0,1 M",
          steps: [
            { label: "1", text: "Số mol H+: 0,1 × 0,5 = 0,05 mol." },
            { label: "2", text: "Số mol OH−: 0,1 × 1,0 = 0,10 mol." },
            { label: "3", text: "OH− dư: 0,10 − 0,05 = 0,05 mol. Tổng thể tích: 0,5 + 1,0 = 1,5 L." },
            { label: "4", text: "[OH−] = 0,05/1,5 = 0,0333 M; pOH ≈ 1,48; pH = 14 − 1,48 = 12,52." }
          ],
          result: "Dung dịch có pH 12,52, kiềm mạnh dù axit và bazơ có cùng nồng độ ban đầu."
        },
        pitfall: {
          title: "Không lấy thể tích một bên làm mẫu số",
          text: "Sau khi trộn, chất dư nằm trong tổng thể tích của cả hai dung dịch. Dùng thể tích ban đầu của bên dư sẽ cho nồng độ sai và pH lệch có thể hơn 0,5 đơn vị. Với dung dịch rất loãng, còn phải kể đến H+ do nước tự phân li, nhưng trong bài tập phổ thông thường bỏ qua khi nồng độ lớn hơn 10⁻⁶ M."
        },
        checks: [
          {
            q: "Trộn 1 lít HCl 0,1 M với 1 lít NaOH 0,1 M. Dung dịch sau trộn có pH:",
            options: ["1", "7", "12,5", "14"],
            answer: 1,
            explain: "Số mol H+ và OH− bằng nhau (0,1 mol mỗi bên) nên trung hòa hoàn toàn, pH = 7."
          },
          {
            q: "Sau khi trộn, OH− dư 0,02 mol trong tổng thể tích 2 lít. pH gần nhất với:",
            options: ["2,00", "7,00", "12,00", "13,70"],
            answer: 2,
            explain: "[OH−] = 0,01 M; pOH = 2; pH = 14 − 2 = 12."
          },
          {
            q: "Cùng lượng OH− dư nhưng tổng thể tích lớn gấp 10 lần thì pH:",
            options: ["Tăng 1 đơn vị", "Giảm khoảng 1 đơn vị", "Không đổi", "Giảm 10 đơn vị"],
            answer: 1,
            explain: "Nồng độ OH− giảm 10 lần làm pOH tăng 1, do đó pH giảm khoảng 1 đơn vị."
          }
        ]
      },
      {
        kicker: "BẪY THƯỜNG GẶP",
        title: "Pha loãng mười lần chỉ đổi pH một đơn vị",
        paragraphs: [
          "Vì thang pH là lôgarit, pha loãng dung dịch axit mạnh mười lần làm nồng độ H+ giảm mười lần, pH tăng đúng một đơn vị, miễn là nồng độ vẫn lớn hơn khoảng 10⁻⁶ M. Từ pH 2 pha loãng mười lần được pH 3, không phải pH 20. Ngược lại, cô đặc mười lần làm pH giảm một đơn vị.",
          "Khi tiến gần nước tinh khiết, quy tắc đơn giản không còn đúng. Axit cực loãng không thể cho pH lớn hơn 7; nước tự phân li đóng vai trò chủ đạo. Tương tự, bazơ cực loãng không cho pH nhỏ hơn 7. Đây là lý do các bài toán pha loãng rất mạnh cần xét cân bằng nước.",
          "Một bẫy khác là so sánh axit mạnh với axit yếu cùng nồng độ. Axit yếu phân li không hoàn toàn nên [H+] nhỏ hơn, pH cao hơn. Không thể dùng công thức pH = −log(C_axit) cho axit yếu nếu chưa biết hằng số phân li."
        ],
        checks: [
          {
            q: "Pha loãng dung dịch HCl có pH = 2 đi 10 lần (bỏ qua nước tự phân li), pH mới là:",
            options: ["1", "3", "12", "20"],
            answer: 1,
            explain: "Nồng độ H+ giảm 10 lần nên pH tăng 1 đơn vị: từ 2 lên 3."
          },
          {
            q: "Hai dung dịch HCl và CH3COOH cùng nồng độ 0,1 M. So sánh pH:",
            options: ["HCl có pH thấp hơn", "CH3COOH có pH thấp hơn", "Hai dung dịch cùng pH", "Không so sánh được"],
            answer: 0,
            explain: "HCl phân li hoàn toàn cho nhiều H+ hơn; CH3COOH phân li một phần nên pH cao hơn."
          }
        ]
      }
    ],
    wrap: [
      "pH = −log[H+]; mỗi đơn vị pH ứng với nồng độ H+ thay đổi 10 lần.",
      "Trung hòa H+ + OH− → H2O theo tỉ lệ 1:1; so sánh số mol, không so thể tích.",
      "Sau khi trộn, chia số mol dư cho tổng thể tích rồi đổi qua pH hoặc pOH.",
      "Pha loãng axit mạnh mười lần làm pH tăng một đơn vị; axit yếu có pH cao hơn axit mạnh cùng nồng độ."
    ],
    bridge: "Bài sau chuyển từ trung hòa sang trao đổi ion và kết tủa: cùng công cụ số mol, nhưng tiêu chí quyết định là tích số tan và thứ tự kết tủa."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

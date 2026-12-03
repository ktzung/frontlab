/* NetWiz — bài học sâu gắn vào window.BTL_DATA theo id bài */
(function () {
  "use strict";
  const T = {};

  T.dv1 = {
    goals: [
      "Phân biệt hub, switch, router và firewall theo tầng hoạt động và phạm vi xử lý.",
      "Mô tả được đường đi của một gói tin từ máy khách qua switch, router, firewall tới máy chủ.",
      "Tính trễ truyền, trễ lan truyền và trễ khứ hồi từ kích thước gói, tốc độ đường truyền và khoảng cách."
    ],
    hook: "Một phòng máy 30 sinh viên cùng mở một trang web. Nếu cả 30 máy nối vào một hub, mỗi lần ai đó gửi dữ liệu thì cả phòng cùng nhận tín hiệu và phải chờ nhau. Thay bằng switch, mỗi máy chỉ nhận đúng khung của mình và có thể gửi đồng thời. Thêm router thì các phòng khác nhau mới nói chuyện được với nhau. Bốn thiết bị tưởng giống nhau nhưng làm việc ở bốn tầng khác nhau.",
    sections: [
      {
        kicker: "THIẾT BỊ",
        title: "Hub lặp tín hiệu, switch học địa chỉ, router chọn đường",
        paragraphs: [
          "Hub là thiết bị tầng vật lý. Nó nhận tín hiệu ở một cổng rồi lặp nguyên vẹn ra mọi cổng còn lại. Vì tất cả các cổng chia sẻ một miền xung đột, hai máy gửi cùng lúc sẽ va chạm và phải gửi lại. Hub không đọc địa chỉ, không có bảng biết máy nào ở cổng nào.",
          "Switch làm việc ở tầng liên kết dữ liệu. Khi một khung đi vào, switch ghi địa chỉ MAC nguồn vào bảng chuyển mạch kèm cổng đến. Nếu đã biết MAC đích nằm ở cổng nào, nó chỉ chuyển khung ra đúng cổng đó; nếu chưa biết, nó tạm phát ra tất cả các cổng. Mỗi cổng switch là một miền xung đột riêng, nên các máy có thể truyền đồng thời theo cặp.",
          "Router làm việc ở tầng mạng. Nó nhận gói IP, giảm trường TTL, tra bảng định tuyến rồi chuyển gói sang chặng kế tiếp. Router tách miền quảng bá: một khung quảng bá của mạng này không tràn sang mạng khác. Firewall thường đặt ở biên, đọc thông tin tầng 3 và tầng 4 để quyết định cho qua hay chặn theo luật."
        ],
        flow: {
          kind: "packet",
          title: "Một gói tin đi vòng qua bốn thiết bị",
          story: "Sơ đồ có máy khách, switch, máy chủ và router nối thành vòng. Mỗi chấm là một gói tin. Kích thước gói L, tốc độ đường truyền R và khoảng cách d quyết định ba con số trễ bên phải. Kéo ba thanh để so sánh.",
          ask: "Tăng R từ 10 Mbps lên 100 Mbps: trễ truyền giảm 10 lần nhưng trễ lan truyền không đổi. Tăng d lên gấp ba: trễ khứ hồi tăng gần gấp ba. Hãy thử trước khi đọc phần độ trễ."
        },
        table: {
          head: ["Thiết bị", "Tầng", "Đơn vị xử lý", "Phạm vi"],
          rows: [
            ["Hub", "1 — vật lý", "Bit", "Một miền xung đột"],
            ["Switch", "2 — liên kết", "Khung (MAC)", "Mỗi cổng một miền xung đột"],
            ["Router", "3 — mạng", "Gói (IP)", "Tách miền quảng bá"],
            ["Firewall", "3–4", "Gói và phiên", "Lọc theo luật ở biên"]
          ],
          caption: "Càng lên tầng cao, thiết bị càng đọc nhiều thông tin và càng can thiệp sâu vào đường đi của dữ liệu."
        },
        checks: [
          {
            q: "Một hub nhận khung từ cổng 1. Hub xử lý khung này thế nào?",
            options: ["Chỉ gửi ra cổng đã học được MAC đích", "Lặp tín hiệu ra mọi cổng còn lại", "Giảm TTL rồi chuyển tiếp", "Chặn nếu khung không hợp lệ"],
            answer: 1,
            explain: "Hub không đọc địa chỉ. Nó lặp tín hiệu ra tất cả các cổng khác, nên mọi máy trong cùng miền xung đột đều nhận được."
          },
          {
            q: "Switch học địa chỉ MAC trong bảng chuyển mạch từ đâu?",
            options: ["Địa chỉ MAC đích của khung đến", "Địa chỉ MAC nguồn của khung đến", "Địa chỉ IP trong gói", "Bảng định tuyến của router"],
            answer: 1,
            explain: "Switch ghi MAC nguồn kèm cổng nhận. Khi cần gửi tới MAC đó, nó tra bảng để biết đẩy ra cổng nào."
          }
        ]
      },
      {
        kicker: "ĐƯỜNG ĐI",
        title: "Mỗi chặng bóc header của tầng tương ứng rồi đóng gói lại",
        paragraphs: [
          "Máy khách muốn gửi tới một địa chỉ ngoài mạng của mình. Nó so địa chỉ đích với mặt nạ và thấy đích không cùng mạng, nên gửi khung cho cổng mặc định thay vì gửi trực tiếp. Địa chỉ IP đích vẫn là máy chủ; chỉ địa chỉ MAC đích của khung là router.",
          "Router nhận khung, bóc header liên kết, đọc gói IP, giảm TTL một đơn vị. Nếu TTL về 0, router hủy gói và gửi thông báo hết thời gian. Nếu còn, router tra bảng định tuyến, chọn cổng ra, đóng gói lại với header liên kết mới rồi chuyển tiếp. Quá trình này lặp lại ở từng chặng.",
          "Firewall trên đường đi có thể cho qua, chặn hoặc ghi log tùy luật. Tường lửa có trạng thái nhớ phiên đã thiết lập, nên gói trả về của một kết nối do máy trong mạng khởi tạo được cho qua mà không cần mở thêm luật vào."
        ],
        example: {
          title: "Máy 192.168.1.10/24 gửi tới 203.0.113.20",
          steps: [
            { label: "1", text: "So 192.168.1.10 với 203.0.113.20 qua mặt nạ /24: khác mạng. Máy khách chọn cổng mặc định 192.168.1.1." },
            { label: "2", text: "Máy khách hỏi ARP địa chỉ MAC của 192.168.1.1, đóng gói IP đích 203.0.113.20 vào khung có MAC đích là router." },
            { label: "3", text: "Router bóc khung, giảm TTL, tra bảng định tuyến và chuyển gói ra cổng hướng Internet với header liên kết mới." },
            { label: "4", text: "Firewall biên kiểm tra luật cho phép dịch vụ đích. Gói hợp lệ đi tiếp; gói trả về thuộc phiên đã mở nên được cho qua." }
          ],
          result: "Địa chỉ IP đích không đổi suốt đường đi; MAC đích đổi ở từng chặng; TTL giảm mỗi router."
        },
        checks: [
          {
            q: "Router làm gì với trường TTL của gói IP?",
            options: ["Giữ nguyên", "Tăng thêm 1", "Giảm 1, về 0 thì hủy gói", "Đặt lại theo bảng định tuyến"],
            answer: 2,
            explain: "TTL giảm mỗi chặng để gói không quay vòng mãi. Khi về 0, router hủy gói và thường gửi thông báo ICMP."
          },
          {
            q: "Khi gửi tới một địa chỉ ngoài mạng, máy khách đặt địa chỉ MAC đích của khung là gì?",
            options: ["MAC của máy chủ đích", "MAC của cổng mặc định", "MAC quảng bá ff:ff:ff:ff:ff:ff", "Không cần MAC"],
            answer: 1,
            explain: "Ở chặng đầu, khung chỉ đi tới router. IP đích vẫn là máy chủ nhưng MAC đích là cổng mặc định."
          }
        ]
      },
      {
        kicker: "ĐỘ TRỄ",
        title: "Trễ truyền theo kích thước gói, trễ lan truyền theo khoảng cách",
        paragraphs: [
          "Trễ truyền là thời gian đẩy toàn bộ bit của gói lên đường truyền: L/R, với L là số bit và R là tốc độ tính bằng bit/giây. Gói 1500 byte tức 12.000 bit; trên đường 100 Mbps mất 120 µs. Trễ này phụ thuộc kích thước gói và tốc độ đường truyền, không phụ thuộc khoảng cách.",
          "Trễ lan truyền là thời gian tín hiệu đi hết chiều dài vật lý: d/v, với v khoảng 2×10^8 m/s trong cáp quang, tức 200 km mỗi mili giây. Đoạn 1000 km mất khoảng 5 ms. Trễ này phụ thuộc khoảng cách, không phụ thuộc kích thước gói hay tốc độ đường truyền.",
          "Trễ khứ hồi bằng hai lần tổng trễ truyền và trễ lan truyền, cộng thêm trễ xếp hàng và trễ xử lý ở thiết bị. Trong bài tập đơn giản, ta bỏ qua hai thành phần sau. Đường truyền nhanh hơn không làm tín hiệu tới sớm hơn về mặt khoảng cách; nó chỉ rút ngắn thời gian đẩy bit lên đường."
        ],
        formula: "T_truyền = L / R   ·   T_lan = d / v   ·   RTT ≈ 2·(T_truyền + T_lan)",
        table: {
          head: ["L (byte)", "R (Mbps)", "d (km)", "Trễ truyền", "Trễ lan", "Khứ hồi"],
          rows: [
            ["1500", "100", "100", "120 µs", "0,5 ms", "≈ 1,2 ms"],
            ["1500", "10", "100", "1,2 ms", "0,5 ms", "≈ 3,4 ms"],
            ["500", "100", "1000", "40 µs", "5 ms", "≈ 10,1 ms"],
            ["1500", "100", "3000", "120 µs", "15 ms", "≈ 30,2 ms"]
          ],
          caption: "Đổi tốc độ đường truyền tác động mạnh khi gói lớn hoặc đường chậm; đổi khoảng cách tác động đều lên mọi gói."
        },
        example: {
          title: "Gói 1500 byte, đường 100 Mbps, khoảng cách 1000 km",
          steps: [
            { label: "1", text: "Đổi kích thước: L = 1500 × 8 = 12.000 bit." },
            { label: "2", text: "Trễ truyền: 12.000 / 100.000.000 = 120 µs = 0,12 ms." },
            { label: "3", text: "Trễ lan: 1.000.000 m / 200.000.000 m/s = 5 ms." },
            { label: "4", text: "Khứ hồi: 2 × (0,12 + 5) = 10,24 ms, chưa tính xếp hàng và xử lý." }
          ],
          result: "Trễ truyền 0,12 ms; trễ lan 5 ms; khứ hồi xấp xỉ 10,2 ms. Trễ lan chiếm phần lớn."
        },
        pitfall: {
          title: "Băng thông lớn không đồng nghĩa trễ nhỏ",
          text: "Nâng tốc độ đường truyền từ 10 Mbps lên 100 Mbps giảm trễ truyền 10 lần nhưng không đổi trễ lan truyền. Một kết nối vệ tinh có băng thông cao vẫn có trễ khứ hồi hàng trăm mili giây vì quãng đường dài. Khi đánh giá trải nghiệm, phải xem cả băng thông, trễ và mất gói."
        },
        checks: [
          {
            q: "Gói 1500 byte truyền trên đường 100 Mbps. Trễ truyền là bao nhiêu?",
            options: ["12 µs", "120 µs", "1,2 ms", "12 ms"],
            answer: 1,
            explain: "L = 12.000 bit; 12.000 / 100.000.000 = 0,00012 s = 120 µs."
          },
          {
            q: "Trễ lan truyền trên 1000 km cáp quang (v = 2×10^8 m/s) xấp xỉ:",
            options: ["0,5 ms", "5 ms", "50 ms", "500 ms"],
            answer: 1,
            explain: "10^6 m / (2×10^8 m/s) = 5×10^-3 s = 5 ms."
          },
          {
            q: "Tăng tốc độ đường truyền từ 10 Mbps lên 100 Mbps sẽ:",
            options: ["Giảm cả trễ truyền và trễ lan 10 lần", "Giảm trễ truyền, giữ nguyên trễ lan", "Giảm trễ lan, giữ nguyên trễ truyền", "Không ảnh hưởng tới trễ"],
            answer: 1,
            explain: "Trễ truyền tỉ lệ nghịch với R; trễ lan chỉ phụ thuộc khoảng cách và tốc độ lan truyền của tín hiệu."
          }
        ]
      },
      {
        kicker: "AN TOÀN",
        title: "Firewall lọc theo luật, DMZ đặt dịch vụ công khai ra ngoài mạng trong",
        paragraphs: [
          "Firewall không phải một bức tường chặn tất cả. Nó là danh sách luật có thứ tự: gói khớp luật đầu tiên thì được cho qua, chặn hoặc ghi log. Luật tốt bắt đầu bằng chính sách mặc định rõ ràng, thường là chặn toàn bộ rồi mở dần những dịch vụ cần thiết.",
          "Tường lửa có trạng thái theo dõi các phiên. Khi máy trong mạng mở kết nối ra ngoài, gói trả về của đúng phiên đó được cho qua tự động. Cách này tránh phải mở một luật cho mọi cổng nguồn tạm thời, đồng thời vẫn chặn kết nối lạ từ ngoài vào.",
          "Dịch vụ công khai như web hay thư điện tử nên đặt trong vùng DMZ, tách khỏi mạng nội bộ. Nếu máy chủ web bị chiếm, kẻ tấn công vẫn bị firewall giữa DMZ và mạng trong chặn lại. Một sai lầm phổ biến là mở thẳng cổng quản trị của máy chủ ra Internet hoặc dùng chung mật khẩu cho thiết bị mạng."
        ],
        pitfall: {
          title: "Đừng coi NAT là tường lửa",
          text: "NAT che địa chỉ nội bộ và vô tình chặn nhiều kết nối vào, nhưng nó không thay thế firewall. NAT không kiểm tra nội dung, không lọc theo ứng dụng và không ghi log đủ. Một mạng chỉ có NAT vẫn có thể bị tấn công từ bên trong hoặc qua cổng được chuyển tiếp."
        },
        checks: [
          {
            q: "Mục đích chính của DMZ là gì?",
            options: ["Tăng tốc độ mạng nội bộ", "Đặt dịch vụ công khai tách khỏi mạng trong", "Thay thế hoàn toàn firewall", "Che giấu địa chỉ IP của máy chủ"],
            answer: 1,
            explain: "DMZ tạo vùng đệm: dịch vụ vẫn truy cập được từ ngoài nhưng nếu bị chiếm, mạng nội bộ vẫn được bảo vệ bởi lớp lọc tiếp theo."
          },
          {
            q: "Vì sao firewall có trạng thái cho phép gói trả về của một kết nối do máy trong khởi tạo?",
            options: ["Vì mọi gói trả về đều an toàn", "Vì nó nhớ phiên đã thiết lập và coi gói trả về thuộc phiên đó", "Vì NAT đã đổi địa chỉ", "Vì cổng 80 luôn được mở"],
            answer: 1,
            explain: "Bảng trạng thái ghi phiên đang hoạt động. Gói trả về khớp phiên nên được cho qua, còn kết nối lạ từ ngoài vẫn bị chặn."
          }
        ]
      }
    ],
    wrap: [
      "Hub lặp tín hiệu ở tầng 1; switch học MAC và chuyển khung ở tầng 2; router chọn đường và giảm TTL ở tầng 3; firewall lọc theo luật ở biên.",
      "IP đích giữ nguyên suốt đường đi, MAC đích đổi ở từng chặng, TTL giảm mỗi router.",
      "Trễ truyền bằng L/R, trễ lan bằng d/v; băng thông lớn không làm giảm trễ lan.",
      "Dịch vụ công khai đặt trong DMZ; firewall có trạng thái nhớ phiên thay vì mở rộng mọi cổng."
    ],
    bridge: "Bài sau mở rộng cùng bộ thiết bị này sang Wi-Fi, VLAN và DMZ: cùng một chuyển mạch nhưng chia thành nhiều mạng ảo, mỗi mạng có luật riêng."
  };

  const D = window.BTL_DATA;
  if (!D) return;
  (D.modules || []).forEach((m) => (m.lessons || []).forEach((l) => {
    if (T[l.id]) l.teach = T[l.id];
  }));
})();

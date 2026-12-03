# Pattern: ánh xạ dữ liệu, dòng thời gian và bố cục lực

## Danh tính

- Mã: `data-map-timeline-force`
- Nhóm: data visualization, chart layout, timeline, force simulation
- Nguồn tham chiếu: `delaunay-triangulation-scenery`, `animated-periodic-table`, `force-directed-graph`, `3d-timeline-concept`, `remix-data-visualizations`
- Trạng thái: `SOURCE_VERIFIED` cho nguyên lý; `PROPOSED` cho bản áp dụng

## Vấn đề

Cùng một tập dữ liệu có thể được nhìn theo ba cách: theo giá trị (bảng tuần hoàn, vòng màu), theo thời gian (dòng thời gian), theo quan hệ (đồ thị lực). Mỗi cách cần một phép ánh xạ khác nhau từ dữ liệu sang vị trí, màu và chuyển động.

## Nguyên lý

### Ánh xạ phân loại

- Bảng tuần hoàn: mỗi nguyên tố có toạ độ lưới theo nhóm và chu kỳ; màu theo nhóm; trạng thái vật lý (rắn/lỏng/khí) quyết định hình thức mô phỏng bên trong ô.
- Dữ liệu tải từ JSON bên ngoài, không hard-code 118 nguyên tố trong mã.
- Vòng màu: hue theo góc, chroma theo bán kính, value theo tầng.

### Dòng thời gian

- Mỗi mục có ngày, tháng, chủ đề. Vị trí xếp theo tuần (7 cột) và tháng (trục z), tạo lưới ba chiều.
- Thẻ là phần tử HTML đặt trong CSS3DRenderer, nên chữ vẫn sắc và có thể chọn.
- Thứ tự thời gian là thứ tự duyệt dữ liệu; không cần vật lý.

### Bố cục lực

- `forceSimulation` với ba lực: liên kết (lò xo), đẩy (many-body), kéo về tâm.
- Mỗi tick, vị trí node cập nhật; cạnh nối lấy toạ độ hai đầu.
- Đây là bố cục tự động cho dữ liệu quan hệ, không phải mô phỏng vật lý chính xác.

## Cài đặt đề xuất cho BTL36

- Hàm `mapGrid(items, cols)`, `mapTimeline(items)`, `forceLayout(nodes, links, steps)` trả về toạ độ thuần.
- Vẽ bằng SVG hiện có; không thêm D3 vào runtime trừ khi thật cần. Với 20–40 node, tự viết vòng lặp lực là đủ.
- Mọi nhãn phải có `aria-label`; màu không phải kênh thông tin duy nhất, cần hình dạng hoặc nhãn kèm.

## Đầu vào và đầu ra

- Đầu vào: mảng bản ghi có trường phân loại, thời gian hoặc quan hệ.
- Đầu ra: toạ độ, màu, kích thước, thứ tự; không phụ thuộc thư viện.

## Giới hạn

- Bố cục lực có thể dao động; cần số bước cố định hoặc làm nguội để ổn định.
- Dòng thời gian 3D khó đọc trên màn hẹp; cần bản 2D dự phòng.
- Bảng tuần hoàn đầy đủ rất nặng trên mobile; nên lọc theo nhóm hoặc chương.

## Ứng dụng dạy học

- Hóa: bảng tuần hoàn, xu hướng tuần hoàn.
- Lịch sử, văn học: dòng thời gian sự kiện, quan hệ nhân vật.
- Mạng máy tính: đồ thị tuyến, quan hệ peering.
- Khoa học dữ liệu: phân cụm, đồ thị tri thức.

## Bằng chứng nguồn

| Repo | Commit | Tệp và dòng | Nội dung |
|---|---|---|---|
| delaunay-triangulation-scenery | c5b6d49 | `main.js:57–95` | Sinh điểm, Delaunay, tô màu tam giác |
| animated-periodic-table | 4a12249 | `main.js:56–160`, `:198` | Ô nguyên tố, trạng thái, tải JSON |
| force-directed-graph | bf072d7 | `src/App.js:9–37`, `:40–64` | d3-force, tick cập nhật node và cạnh |
| 3d-timeline-concept | 3eade98 | `main.js:57–100` | Thẻ ngày, CSS3DObject, xếp theo tuần/tháng |
| remix-data-visualizations | 1b57c8f | toàn repo | Kiến trúc dashboard nhiều biểu đồ, dữ liệu tách khỏi giao diện |

Giấy phép: MIT cho cả năm repo.

## Kiểm thử đề xuất

- Không có toạ độ NaN sau khi chạy bố cục lực.
- Nhãn không chồng lên nhau ở 390 px (kiểm tra hộp bao).
- Dữ liệu sai định dạng phải bị bỏ qua, không làm vỡ cả trang.

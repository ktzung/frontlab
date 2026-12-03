# Pattern: xoắn ốc tham số và ánh xạ vòng tròn

## Danh tính

- Mã: `procedural-helix-radial`
- Nhóm: parametric geometry, instancing, data mapping
- Nguồn tham chiếu: `dna-structure-animation-3d`, `3d-munsell-color-system`, `delaunay-triangulation-scenery`
- Trạng thái: `SOURCE_VERIFIED` cho nguyên lý; `PROPOSED` cho bản áp dụng vào BTL36

## Vấn đề

Nhiều bài cần dựng một cấu trúc lặp có quy luật: chuỗi xoắn kép, vòng màu, bảng tuần hoàn xếp theo nhóm, lưới tam giác địa hình. Dựng thủ công từng phần tử thì dài, khó đổi tham số và dễ sai khoảng cách.

## Nguyên lý

### Xoắn kép

- Một tham số `a` chạy 0–360 độ.
- Toạ độ trên đường tròn bán kính `r`: `x = r·sin(a)`, `z = r·cos(a)`.
- Chiều cao tuyến tính theo `a`: `y = k·(a − 180)`.
- Sợi thứ hai lệch pha `120°`. Các thanh nối đặt mỗi 36°, mỗi thanh nội suy 100 điểm giữa hai sợi.
- Nhiễu nhỏ quanh mỗi điểm tạo cảm giác phân tử, không ảnh hưởng cấu trúc.

### Vòng màu phân tầng

- Chia vòng tròn thành 40 cung; mỗi tầng giá trị (value) là một mặt phẳng z.
- Bán kính ngoài tăng theo chroma; mỗi ô là một cung được extrude với độ dày cố định.
- Màu lấy từ `HSL(hue, chroma, value)` — xấp xỉ hệ Munsell, đủ để dạy quan hệ ba chiều của màu.

### Lưới tam giác

- Sinh điểm ngẫu nhiên có hạt giống, dựng tam giác bằng Delaunay.
- Mỗi tam giác nhận màu từ bảng màu theo độ cao hoặc theo lớp cảnh.
- Đây là cách dựng địa hình thấp công suất mà vẫn hữu cơ.

## Cài đặt đề xuất cho BTL36

- Hàm thuần trong engine: `helixPoints({ turns, radius, rise, phase, rungs, jitter, seed })` trả về mảng điểm và thanh nối; renderer SVG chiếu trực giao hoặc phối cảnh nhẹ.
- Hàm `radialCells({ layers, slices, inner, step, hue })` trả về các cung; dùng cho vòng màu, bảng tuần hoàn tròn, đồng hồ 24 giờ.
- Mọi tham số đi qua `p` của khối teach để một bài có thể đổi bán kính, số vòng, số thanh nối.

## Đầu vào và đầu ra

- Đầu vào: số vòng, bán kính, bước cao, pha, số thanh nối, hạt giống nhiễu.
- Đầu ra: danh sách điểm/đoạn/cung thuần dữ liệu, không phụ thuộc Three.js.

## Hiệu năng và giới hạn

- Với SVG, nên giữ dưới 400 phần tử; xoắn 360 điểm × 2 sợi là quá nhiều, cần giảm còn 60–90 điểm mỗi sợi và nội suy.
- Bản gốc dùng hàng trăm nghìn điểm trong Three.js; BTL36 ưu tiên độ rõ của cấu trúc hơn mật độ hạt.
- Munsell trong repo là xấp xỉ HSL, không phải bảng tra Munsell chuẩn; khi dạy màu phải ghi rõ.

## Ứng dụng dạy học

- Sinh học: cấu trúc DNA, protein, vỏ virus.
- Hóa: bảng tuần hoàn, orbital, cấu trúc tinh thể.
- Toán: đường xoắn ốc, tọa độ trụ, ánh xạ tham số.
- Thiết kế: vòng màu, phân cấp thị giác, bố cục radar.

## Bằng chứng nguồn

| Repo | Commit | Tệp và dòng | Nội dung |
|---|---|---|---|
| dna-structure-animation-3d | 6acd2ae | `main.js:7`, `:59`, `:66`, `:71`, `:83`, `:84`, `:87` | Lệch pha 120°, bán kính 100, nội suy thanh nối, cao tuyến tính, thanh mỗi 36° |
| 3d-munsell-color-system | 1538a55 | `main.js:4`, `:8`, `:73`, `:75`, `:102`, `:104`, `:114` | 40 cung, extrude, HSL, xếp tầng theo value |
| delaunay-triangulation-scenery | c5b6d49 | `main.js:65`, `:67`, `:70` | Delaunay từ điểm, duyệt tam giác, tô màu theo bảng |

Giấy phép: MIT cho cả ba repo.

## Kiểm thử đề xuất

- Kiểm tra số điểm, số thanh nối, không có NaN khi bán kính hoặc số vòng bằng 0.
- Kiểm tra ảnh chụp ở 390 px và 1440 px, không tràn ngang.
- So sánh ảnh giữa hai lần chạy cùng hạt giống: phải giống nhau.

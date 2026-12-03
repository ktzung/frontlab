# Bằng chứng mã nguồn: hình học tham số và dữ liệu

Ngày đọc: 2026-12-03.

## dna-structure-animation-3d — 6acd2aed1538a48296ae4d3973a2244f2d5579f3

- `main.js:7`: `PHASE_SHIFT = 120`.
- `main.js:59`: bán kính 100; `:83–84`: `y = 1.5*(a−180)`, sợi hai lệch 120°.
- `main.js:66–75`: thanh nối nội suy 100 điểm giữa hai sợi.
- `main.js:87`: thanh nối mỗi 36°.

## 3d-munsell-color-system — 1538a5511ad2015eb16435dc1f494cb22c326043

- `main.js:4`, `:8`: 40 cung, cấu hình extrude.
- `main.js:73–75`: `ExtrudeBufferGeometry`, `setHSL(hue, chroma, value)`.
- `main.js:102–115`: duyệt tầng value, bán kính theo chroma, z theo value.

## delaunay-triangulation-scenery — c5b6d492d75112c7866b17faa0b47b0a36e91129

- `main.js:65`: `d3.Delaunay.from(points)`.
- `main.js:67–70`: duyệt `delaunay.triangles` theo bước 3, lấy ba đỉnh.
- Kết luận: lưới tam giác từ điểm ngẫu nhiên có hạt giống, tô màu theo bảng.

## animated-periodic-table — 4a122495afcd6bbd4b2912f63dfda541ae3f90d8

- `main.js:56–160`: mỗi nguyên tố là một nhóm SVG, hình thức theo pha rắn/lỏng/khí.
- `main.js:198`: dữ liệu tải từ JSON ngoài.

## force-directed-graph — bf072d7149d6e9c2bfedd0a30a901bb7000b00b4

- `src/App.js:9–37`: `forceSimulation` với `forceLink`, `forceManyBody`, `forceCenter`.
- `src/App.js:40–64`: mỗi tick cập nhật node và cạnh qua spring.

## 3d-timeline-concept — 3eade981b227aafeefb3fede7889bc41e9388b9e

- `main.js:57–100`: thẻ ngày; `:83–86`: `CSS3DObject`, xếp 7 cột, trục z theo tháng.

## remix-data-visualizations — 1b57c8fa40ad64fe0f39fe37b758619e5c5a744b

- Toàn repo: nhiều route/biểu đồ dùng chung dữ liệu, tách lớp dữ liệu khỏi giao diện.

Tất cả repo trên: MIT. Không có tệp nào được sao chép vào BTL36.

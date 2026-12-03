# Pattern: dòng hạt chạy theo đường

## Danh tính

- Mã: `flow-path-particles`
- Nhóm: particle systems, path animation, data-driven motion
- Nguồn tham chiếu: `jet-engine-threejs`, `van-allen-belts-auroras`, `dna-structure-animation-3d`
- Trạng thái: nguyên lý `SOURCE_VERIFIED`; bản cài đặt trong BTL36 là `PROPOSED` (viết độc lập, không sao chép mã)

## Vấn đề

Cần cho người học thấy một dòng chảy có hướng: êlectron trong dây, gió trong tua-bin, gói tin trên tuyến, máu trong mạch. Hình tĩnh không thể hiện được tốc độ, mật độ và chiều; một hệ vật lý đầy đủ thì quá nặng và không cần thiết.

## Nguyên lý

1. Mô tả đường đi bằng một tham số độ dài cung `s` trên đa tuyến hoặc đường cong.
2. Mỗi hạt giữ các thuộc tính tĩnh: độ lệch pha `offset`, bán kính lệch, kích thước, độ mờ. Chúng được sinh một lần bằng bộ sinh số có hạt giống.
3. Mỗi khung hình chỉ cập nhật vị trí theo `s = offset + time × speed` (hoặc trừ đi nếu chạy ngược chiều), rồi lấy điểm trên đường.
4. Tốc độ, mật độ, màu và độ mờ là ánh xạ từ dữ liệu, không phải mô phỏng va chạm.

Bản GPU của Jet Engine lưu `config = (r, ang, offset)` cho từng hạt, tính vị trí trong vertex shader bằng `mod(offset + time*3, 1)` và lấy bán kính từ texture đường đi. Bản SVG của Van Allen dùng GSAP MotionPath gắn hạt vào các path có sẵn. Cả hai đều không giải phương trình chuyển động cho từng hạt.

## Cài đặt trong BTL36

- Registry `FLOW` tại `btl36/assets/studio.js:753`, khối giao diện `teachFlow` tại `:796`, bộ chạy `bindFlows` tại `:815`.
- Đường đi là đa tuyến khép kín `loop`; độ dài các đoạn được cộng dồn để ánh xạ `s → (x, y)`.
- 30 hạt SVG, kích thước 2,1–3,4 px, độ mờ 0,5–0,95, sinh bằng LCG hạt giống cố định để lần chạy lại giống nhau.
- Tốc độ `v = 22 + 95·√I` px/s, trong đó `I = U/R`; thanh kéo U và R cập nhật số đọc ngay.
- Điều khiển: tạm dừng/tiếp tục, đặt lại, thang thời gian 0,5× / 1× / 2×. Tôn trọng `prefers-reduced-motion`: mặc định đứng yên và có nút chạy.
- Màu lấy từ biến CSS (`var(--a)`, `var(--warn)`), nên tự đổi theo giao diện tối.

## Đầu vào và đầu ra

- Đầu vào: `kind`, `p.U`, `p.R`; thao tác thanh kéo và nút.
- Đầu ra: vị trí hạt, độ sáng đèn, bốn số đọc (I, P, nhiệt 1 phút, tốc độ trôi minh họa).
- Không có đầu ra mạng, không lưu trữ, không phụ thuộc thư viện ngoài.

## Hiệu năng

- 30 phần tử SVG cập nhật hai thuộc tính mỗi khung hình; nhẹ hơn nhiều so với 10.000–20.000 điểm GPU của bản gốc.
- Vòng lặp tự dừng khi phần tử rời DOM (`box.isConnected`), tránh rò rỉ khi chuyển bài.
- `dt` bị chặn ở 0,05 s để tab quay lại không nhảy cóc.

## Giới hạn

- Chỉ 2D, đường gấp khúc; chưa có đường cong Bezier mượt.
- Không có va chạm, nhiễu rối hay trường vận tốc; đây là minh họa dòng, không phải bộ giải vật lý.
- Tốc độ trôi êlectron là tỉ lệ minh họa (0,1 mm/s mỗi ampe), không phải mô phỏng định lượng theo vật liệu.
- Mật độ hạt cố định; muốn đổi phải thêm tham số.

## Ứng dụng dạy học

- Vật lý: dòng điện, dòng nhiệt, dòng chất lỏng; nối số đọc với công thức.
- Mạng máy tính: gói tin đi qua tuyến, hàng đợi ở router (đổi màu theo trễ).
- Sinh học: tuần hoàn, dẫn truyền thần kinh.
- Kinh tế: dòng tiền trong sơ đồ quy trình.

## Bằng chứng nguồn

| Repo | Commit | Tệp và dòng | Nội dung |
|---|---|---|---|
| jet-engine-threejs | b860191 | `src/main.js:10`, `:153`, `:229`, `:236`, `:281`, `:293` | Uniform thời gian, 10.000 hạt khí, `mod(offset+time*3,1)`, ánh xạ trục, thuộc tính tĩnh |
| jet-engine-threejs | b860191 | `src/main.js:299`, `:332`, `:335`, `:410`, `:422` | 20.000 hạt khí vào, cùng nguyên lý, khoảng trục khác |
| van-allen-belts-auroras | 94fcad5 | `main.js:1`, `:7`, `:12`, `:18`, `:33` | GSAP MotionPath, xáo trộn path, gắn hạt vào path SVG |
| dna-structure-animation-3d | 6acd2ae | `main.js:59`, `:83`, `:84` | Điểm xoắn ốc tham số làm nguồn hạt |

Giấy phép cả ba repo: MIT. Không có tệp mã nào được sao chép vào BTL36.

## Kiểm thử

- QA CircuitPro desktop 12/12, mobile 12/12: hạt chuyển động, tạm dừng đứng hình, đổi U/R đúng số, đặt lại đúng, thang thời gian đúng, không tràn ngang.
- Kiểm tra giao diện tối: hạt giữ màu cam, nền chuyển tối, không tràn.
- Smoke 36/36 site không lỗi runtime; CalculusLab vẫn chạy world cũ.

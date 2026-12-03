# Pattern: chuyển động quỹ đạo, phân cấp và vật lý

## Danh tính

- Mã: `orbital-hierarchy-physics`
- Nhóm: hierarchical animation, transform rigging, physics simulation
- Nguồn tham chiếu: `animated-solar-system-with-react-three-fiber`, `rubiks-cube-threejs`, `r3f-cannon-dominos`
- Trạng thái: `SOURCE_VERIFIED` cho nguyên lý; `PROPOSED` cho bản áp dụng

## Vấn đề

Ba kiểu chuyển động hay gặp trong bài giảng: hành tinh quay quanh mặt trời, một lớp của khối Rubik xoay, chuỗi domino đổ. Mỗi kiểu cần một cách tổ chức khác nhau; dùng sai cách sẽ khó điều khiển và khó giải thích.

## Nguyên lý

### Quỹ đạo tham số

- Mỗi hành tinh có bán kính quỹ đạo `xRadius`, `zRadius`, tốc độ `speed`, pha ban đầu `offset`.
- Mỗi khung hình: `t = elapsed·speed + offset`; `x = xRadius·sin(t)`, `z = zRadius·cos(t)`.
- Tự quay quanh trục: cộng dồn `rotationSpeed` mỗi khung hình để tách chuyển động quỹ đạo khỏi tự quay.
- Không cần lực hấp dẫn; quỹ đạo là hình học, đủ để dạy chu kỳ và pha.

### Xoay theo lớp

- Mỗi khối nhỏ có vị trí rời rạc. Khi xoay một mặt, chọn các khối có toạ độ theo trục bằng giá trị của mặt đó, gom vào một group tạm.
- Xoay group một góc 90°, sau đó gỡ từng khối khỏi group và ghi lại orientation thế giới (world quaternion) để không mất hướng.
- Đây là ví dụ sạch của phép biến đổi phân cấp: con giữ vị trí tương đối, cha xoay, rồi làm phẳng lại cây.

### Vật lý

- Mặt sàn là plane cố định; mỗi quân domino là box khối lượng 1; quả bóng là sphere.
- Thư viện `@react-three/cannon` đồng bộ mô phỏng với mesh mỗi khung hình.
- Bài học chỉ cần ba tham số: khối lượng, kích thước, vận tốc ban đầu; không cần tự viết bộ giải.

## Cài đặt đề xuất cho BTL36

- Với SVG 2D, quỹ đạo dùng đúng công thức sin/cos; thêm slider chu kỳ và pha, hiển thị vết mờ của hành tinh để thấy chu kỳ.
- Với khối Rubik, dựng 27 khối bằng CSS 3D hoặc SVG isometric; xoay lớp bằng phép quay quanh trục, cập nhật nhãn màu sau mỗi 90°.
- Với domino, không cần engine vật lý thật: dùng chuỗi trạng thái rời rạc (đứng → nghiêng → đổ) với thời điểm kích hoạt truyền dần; đủ để dạy truyền năng lượng và trễ.
- Nếu cần vật lý thật, dùng engine hiện có của lab thay vì thêm thư viện mới.

## Đầu vào và đầu ra

- Quỹ đạo: bán kính, tốc độ, pha, thời gian; đầu ra vị trí và góc tự quay.
- Lớp: mặt xoay, chiều, thời lượng; đầu ra ma trận/biến đổi của từng khối.
- Vật lý: khối lượng, kích thước, vận tốc; đầu ra vị trí và góc theo thời gian.

## Giới hạn

- Quỹ đạo sin/cos là ellipse đồng tâm, không phải quỹ đạo Kepler; không dùng để dạy định luật Kepler định lượng.
- Xoay Rubik cần xử lý orientation cẩn thận; nếu chỉ cộng góc sẽ trôi sai sau vài lần xoay.
- Vật lý realtime có thể lệch giữa các thiết bị; bài học nên nêu rõ đây là mô phỏng tham khảo.

## Ứng dụng dạy học

- Vật lý thiên văn: chu kỳ, pha, vận tốc góc.
- Hình học không gian: phép quay, hệ trục, ma trận.
- Cơ học: va chạm, truyền động lượng, ma sát.
- Khoa học máy tính: cây biến đổi, cảnh phân cấp.

## Bằng chứng nguồn

| Repo | Commit | Tệp và dòng | Nội dung |
|---|---|---|---|
| animated-solar-system-with-react-three-fiber | 67518d1 | `src/App.js:71–78` | `t = elapsed*speed + offset`, `x = xRadius·sin(t)`, `z = zRadius·cos(t)`, tự quay |
| rubiks-cube-threejs | 9137013 | `main.js:93–132` | Lọc khối theo trục, xoay group, ghi world quaternion, làm phẳng lại |
| r3f-cannon-dominos | 781e680 | `src/App.js:33`, `:62–67`, `:100–102`, `:125–128` | Physics, box khối lượng 1, sphere, plane sàn |

Giấy phép: MIT cho cả ba repo.

## Kiểm thử đề xuất

- Quỹ đạo: sau một chu kỳ, vị trí trở về sai khác dưới 0,1 px.
- Lớp: sau 4 lần xoay cùng mặt, màu trở về ban đầu.
- Domino: tổng số quân đổ không vượt số quân; không có quân nào đứng dậy sau khi đổ.

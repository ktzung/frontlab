# Bằng chứng mã nguồn: dòng hạt và chuyển động

Ngày đọc: 2026-12-03. Bản clone nông (`--depth 1`) tại `/tmp/dilums-research`, không đưa vào repo.

## jet-engine-threejs — b8601913ee2d524bac3d21758a9ca3c77818bfa5

- `src/main.js:10–12`: `uniforms = { time: { value: 0 } }` là trạng thái duy nhất được cập nhật mỗi khung hình.
- `src/main.js:152–296`: `createGasParticles`, 10.000 điểm; thuộc tính tĩnh `config = (r, ang, offset)` tại `:281`; `THREE.Points` tại `:293`.
- Vertex shader `:229`: `alpha = mod(offset + time*3., 1.)`; `:231` lấy bán kính từ texture đường đi; `:236` ánh xạ trục từ 14 đến 50.
- `src/main.js:298–424`: bản khí vào, 20.000 điểm, cùng nguyên lý, khoảng trục −40 đến 45.
- `src/main.js:569–583`: đường đi ghép từ `CubicBezierCurve3` và `LineCurve3`.
- Kết luận: chuyển động là hàm của thời gian và thuộc tính tĩnh, không phải tích phân lực.

## van-allen-belts-auroras — 94fcad576ddf633c79a06d52a03cc0c4ddf50638

- `main.js:1`: đăng ký `MotionPathPlugin`.
- `main.js:7–18`: mảng hạt và xáo trộn ánh xạ sang `#particle-path-N`.
- `main.js:33`, `:75`, `:127`: `motionPath` gắn phần tử vào path SVG, có `autoRotate`.
- Kết luận: SVG + GSAP đủ cho dòng hạt quy mô nhỏ, không cần WebGL.

## animated-solar-system-with-react-three-fiber — 67518d1f5c1fe52ba3cdf5596969fea9bc9912be

- `src/App.js:71–78`: `t = clock.getElapsedTime()*speed + offset`; `x = xRadius*sin(t)`; `z = zRadius*cos(t)`; cộng dồn `rotationSpeed`.
- Kết luận: quỹ đạo ellipse tham số, tách tự quay khỏi quỹ đạo.

## rubiks-cube-threejs — 9137013dafcb93130b62543742df619f354474d2

- `main.js:93–132`: chọn khối theo `position[axis] === value`, gom vào group, xoay group, ghi `getWorldQuaternion` rồi gắn lại.
- Kết luận: xoay lớp bằng cây tạm + làm phẳng orientation.

## r3f-cannon-dominos — 781e6800188836c905de5bcf65d0572bc2af6a26

- `src/App.js:33`: `<Physics>`; `:62–67`: `useBox` khối lượng 1; `:100–102`: `useSphere`; `:125–128`: `usePlane` sàn.
- Kết luận: vật lý dùng thư viện, tham số tối thiểu.

## Bản cài đặt trong BTL36

- `btl36/assets/studio.js:753` registry `FLOW`; `:796` `teachFlow`; `:815` `bindFlows`.
- Đường đa tuyến khép kín, cộng dồn độ dài; hạt SVG cập nhật `cx/cy`; tốc độ `22 + 95√I`.
- Không sao chép mã; chỉ vận dụng nguyên lý "thuộc tính tĩnh + thời gian".

# Englink – cấu trúc site

```
index.html          Trang chủ Englink (khung ngoài, không đổi)
edu/                Khung "Chương trình học": dashboard + danh sách unit, chỉ liên kết sang từng bài
introduction/       Bài Introduction   ┐ mỗi thư mục là một bài hoàn chỉnh:
unit-3/             Unit 3 · On screen ┘ index.html + style.css + app.js + ảnh (+ audio sau này) để chung một chỗ
unit-1-nhap/        Bản nháp cũ của Unit 1 (chưa nối vào khung)
```

**Sửa một bài:** chỉ thay đúng thư mục bài đó rồi commit. Các bài khác và trang chủ không bị đụng tới.

**Thêm audio:** bỏ file mp3 vào thư mục bài, gọi bằng tên file (ví dụ `src="audio-1-07.mp3"`).

**Thêm bài mới (ví dụ Unit 4):**
1. Tạo thư mục `unit-4/` (copy từ `unit-3/` làm mẫu).
2. Trong `edu/index.html`, tìm `var FOLD=` và thêm `"unit-4":"../unit-4/"`.

Chạy thử trên máy cần server (vd. `python -m http.server`), mở thẳng file bằng double-click sẽ không đủ. Trên GitHub Pages thì chạy bình thường.

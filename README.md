# App sinh hoạt dưới cờ

Bốn phần thi: đuổi hình bắt chữ, trắc nghiệm qua mã QR, karaoke chấm điểm và thông điệp gửi cộng đồng.

- `giaovien.html`: trang giáo viên điều khiển, mở trên máy chiếu.
- `index.html`: trang học sinh, mở bằng cách quét mã QR.
- `lib/noidung.js`: từ khóa phần 1, câu hỏi phần 2, danh sách bài hát phần 3.
- `lib/de.js`: bộ câu hỏi phần 2 đã mã hoá, mở bằng đường link riêng của giáo viên.
- `lib/canh.js`: các cảnh hoạt hình của phần 1.
- `lib/cauhinh.js`: máy chủ chuyển tin cho phần trắc nghiệm.

App là trang web tĩnh, không cần cài đặt. Học sinh chỉ quét mã được khi app chạy trên địa chỉ `https://`.

Thư viện và tài nguyên dùng kèm: MQTT.js (MIT), qrcode-generator (MIT), phông Be Vietnam Pro (OFL).

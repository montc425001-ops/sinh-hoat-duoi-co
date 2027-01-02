// Máy chủ chuyển tin công cộng (MQTT qua WebSocket). Máy giáo viên nối tới tất cả,
// điện thoại học sinh tự thử lần lượt. Có thể thay bằng máy chủ riêng của trường.
window.MAY_CHU = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://mqtt.eclipseprojects.io:443/mqtt',
  'wss://broker.hivemq.com:8884/mqtt'
];

// Các đội chơi: dùng cho bảng điểm phần 1, ô chọn lớp phần 2 và bảng điểm karaoke
window.CAC_DOI = ['12A1', '12A2', '12A3', '12A4', '12A5', '11A1', '11A2', '10A1', '10A2'];

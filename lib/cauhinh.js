// Máy chủ chuyển tin công cộng (MQTT qua WebSocket). Máy giáo viên nối tới tất cả,
// điện thoại học sinh tự thử lần lượt. Có thể thay bằng máy chủ riêng của trường.
window.MAY_CHU = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://mqtt.eclipseprojects.io:443/mqtt',
  'wss://broker.hivemq.com:8884/mqtt'
];

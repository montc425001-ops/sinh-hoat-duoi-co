// ===== NỘI DUNG CÓ THỂ SỬA =====
{
const chu = (t, x, y, s, f = '#fff') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="900" fill="${f}" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif">${t}</text>`;
const nguoi = (x, y, c) => `<circle cx="${x}" cy="${y}" r="2.3" fill="#f0b58a"/><path d="M${x - 3.4} ${y + 8}q0-5.4 3.4-5.4t3.4 5.4z" fill="${c}"/>`;
// Các hình vẽ riêng (khung 32 x 32)
window.HINH_VE = {
  dongtien: `<circle cx="16" cy="17" r="14" fill="#b86e00"/><circle cx="16" cy="15.5" r="14" fill="#ffc42e"/><circle cx="16" cy="15.5" r="11" fill="none" stroke="#e08a00" stroke-width="1.4"/>${chu('đ', 16, 22, 18, '#a35c00')}`,
  maiton: `<path d="M4 17h24v13H4z" fill="#f3e3c8"/><path d="M13 21h6v9h-6z" fill="#8a4b2a"/><path d="M7 3h18l6 15H1z" fill="#2f7fc1"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${8.5 + i * 3} 3L${3.5 + i * 5} 18" stroke="#9fd0f5" stroke-width="1.3"/>`).join('')}<path d="M1 18h30v1.6H1z" fill="#1d5788"/>`,
  tamgiac: `<path d="M16 4L30 28H2z" fill="#e0202b" stroke="#a30f18" stroke-width="2" stroke-linejoin="round"/>`,
  quata: `<path d="M12 9a4 4 0 1 1 8 0" fill="none" stroke="#39424e" stroke-width="3"/><path d="M8 9h16l5 20H3z" fill="#39424e"/><path d="M8 9h4L8 29H3z" fill="#566273"/>${chu('100 kg', 16.5, 23, 6)}`,
  taphai: `<path d="M15 10H8V5L0 13l8 8v-5h7z" fill="#b9bec6"/><path d="M17 10h7V5l8 8-8 8v-5h-7z" fill="#e0202b"/>${chu('TẢ', 7, 30, 7, '#6b7280')}${chu('?', 25, 30, 8, '#e0202b')}`,
  hoinghi: `${nguoi(9, 5, '#e0202b')}${nguoi(16, 4, '#1b5fc1')}${nguoi(23, 5, '#0d8050')}<ellipse cx="16" cy="18" rx="14" ry="6" fill="#7a431f"/><ellipse cx="16" cy="16.6" rx="14" ry="5.6" fill="#b8733d"/><path d="M8 15l4-.6.6 2-4 .6zM19.500 14.400l4 .6-.6 2-4-.6z" fill="#fff"/>${nguoi(6, 20, '#d97706')}${nguoi(16, 22, '#7c3aed')}${nguoi(26, 20, '#0891b2')}`
};
// Phần 1. h: hình (tên biểu tượng), c: phụ đề gợi ý, dấu … là chỗ của tiếng cần đoán
window.TU_KHOA = [
  { t: 'Cộng đồng', h: [['plus'], ['@dongtien']], c: ['Dấu … trong phép tính', 'Tiền Việt Nam: một nghìn …'], q: 'Từ nào chỉ một nhóm người cùng sống, cùng gắn bó và chia sẻ với nhau, như lớp học, trường học hay thôn xóm?', y: 'Mỗi chúng ta đều là một phần của cộng đồng: gia đình, lớp, trường, quê hương.' },
  { t: 'Tình nguyện', h: [['people-hugging'], ['folded-hands']], c: ['… bạn thắm thiết', 'Chắp tay cầu …'], q: 'Từ nào chỉ việc tự mình sẵn lòng giúp người khác mà không đòi hỏi trả công?', y: 'Một giờ tình nguyện của em có thể đổi lấy niềm vui của rất nhiều người.' },
  { t: 'Nhân ái', h: [['multiply'], ['confounded-face', 'pinching-hand']], c: ['Dấu … trong phép tính', 'Bị véo đau, kêu lên “…!”'], q: 'Từ nào chỉ lòng yêu thương con người, biết cảm thông và giúp đỡ người gặp khó khăn?', y: 'Thương người như thể thương thân.' },
  { t: 'Đoàn kết', h: [['locomotive', 'railway-car'], ['knot']], c: ['… tàu hỏa', 'Hai sợi dây được thắt, … lại với nhau'], q: 'Sức mạnh nào được nhắc đến trong câu “Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao”?', y: 'Đoàn kết biến sức của mỗi người thành sức mạnh của tập thể.' },
  { t: 'Hữu nghị', h: [['@taphai'], ['@hoinghi']], c: ['Trái là tả, phải là …', 'Cuộc họp lớn: hội …'], q: 'Từ nào chỉ tình cảm bạn bè thân thiện giữa các dân tộc, các quốc gia?', y: 'Tình hữu nghị giúp các dân tộc hiểu nhau và cùng gìn giữ hòa bình.' },
  { t: 'Tôn trọng', h: [['@maiton'], ['@quata']], c: ['Mái nhà lợp …', '… lượng 100 kg'], q: 'Từ nào chỉ thái độ coi trọng danh dự, ý kiến và sự khác biệt của người khác?', y: 'Biết lắng nghe, không ngắt lời, không chê bai chính là tôn trọng.' },
  { t: 'Trung thực', h: [['moon-cake', 'red-paper-lantern'], ['broccoli', 'meat-on-bone', 'carrot']], c: ['Tết … thu', 'Rau, thịt, củ quả gọi là … phẩm'], q: 'Đức tính nào giúp ta luôn nói đúng sự thật, không gian dối trong học tập và thi cử?', y: 'Trung thực làm nên niềm tin giữa người với người.' },
  { t: 'Tự tin', h: [['selfie'], ['newspaper']], c: ['Ảnh … chụp', 'Đọc báo để biết … tức'], q: 'Từ nào chỉ việc tin vào khả năng của mình, mạnh dạn nói và làm trước mọi người?', y: 'Tự tin giơ tay hôm nay để vững vàng bước ra cuộc sống ngày mai.' },
  { t: 'Kỷ luật', h: [['sauropod'], ['scroll', 'balance-scale']], c: ['Khủng long sống ở … Jura', 'Hiến pháp và pháp …'], q: 'Từ nào chỉ việc tự giác chấp hành nội quy, quy định chung của tập thể?', y: 'Có kỷ luật, tập thể mới có nền nếp và đi được đường dài.' },
  { t: 'Trách nhiệm', h: [['angry-face', 'backhand-index-pointing-up'], ['teacher']], c: ['… mắng', 'Thầy cô phụ trách lớp: giáo viên chủ …'], q: 'Từ nào chỉ việc làm tròn phần việc của mình và dám nhận lỗi khi làm sai?', y: 'Giữ trường lớp sạch đẹp là trách nhiệm của từng học sinh.' },
  { t: 'Trí tuệ', h: [['brain'], ['herb', 'teacup-without-handle']], c: ['Bộ não giúp ta có … nhớ', 'Danh y dùng thuốc Nam: … Tĩnh'], q: 'Từ nào chỉ khả năng hiểu biết, suy nghĩ và sáng tạo của con người?', y: 'Học tập bồi đắp trí tuệ để góp sức xây dựng đất nước.' },
  { t: 'Yêu nước', h: [['red-heart'], ['droplet']], c: ['Trái tim nói lời …', 'Giọt …'], q: 'Truyền thống quý báu nào của dân tộc ta được thể hiện qua việc giữ gìn và dựng xây Tổ quốc?', y: 'Học tốt, sống đẹp, biết ơn cha ông cũng là yêu nước.' },
  { t: 'Cảnh giác', h: [['national-park'], ['@tamgiac']], c: ['Phong … thiên nhiên', 'Hình tam …'], q: 'Ta cần có thái độ gì trước tin giả, lừa đảo qua mạng và lời rủ rê của người lạ?', y: 'Cảnh giác để bảo vệ mình và bảo vệ cả cộng đồng.' }
];
// Phần 2: câu hỏi trắc nghiệm, chờ giáo viên gửi. d là đáp án đúng, tính từ 0.
// Mẫu: { q: 'Câu hỏi?', o: ['A', 'B', 'C', 'D'], d: 1 }
window.CAU_HOI = [];
// Phần 3: video bài hát, chờ giáo viên gửi. Đặt tệp vào thư mục video/ hoặc dùng mã YouTube.
// Mẫu: { ten: 'Tên bài', tep: 'video/ten-bai.mp4' } hoặc { ten: 'Tên bài', yt: 'mã 11 ký tự' }
window.BAI_HAT = [];
}

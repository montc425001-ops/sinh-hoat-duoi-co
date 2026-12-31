// ===== NỘI DUNG CÓ THỂ SỬA =====
{
// Phần 1. h: tên hai cảnh trong lib/canh.js, c: câu gợi ý của từng cảnh, dấu … là chỗ điền tiếng cần đoán
window.TU_KHOA = [
  { t: 'Cộng đồng', h: ['cong', 'dong'], c: ['Dấu …', 'Cánh …'], q: 'Từ nào chỉ một nhóm người cùng sống, cùng gắn bó và chia sẻ với nhau, như lớp học, trường học hay thôn xóm?', y: 'Mỗi chúng ta đều là một phần của cộng đồng: gia đình, lớp, trường, quê hương.' },
  { t: 'Tình nguyện', h: ['tinh', 'nguyen'], c: ['… bạn', 'Cầu …'], q: 'Từ nào chỉ việc tự mình sẵn lòng giúp người khác mà không đòi hỏi trả công?', y: 'Một giờ tình nguyện của em có thể đổi lấy niềm vui của rất nhiều người.' },
  { t: 'Nhân ái', h: ['nhan', 'ai'], c: ['… bánh bao', '“…! Đau quá!”'], q: 'Từ nào chỉ lòng yêu thương con người, biết cảm thông và giúp đỡ người gặp khó khăn?', y: 'Thương người như thể thương thân.' },
  { t: 'Đoàn kết', h: ['doan', 'ket'], c: ['… tàu', '… bạn'], q: 'Sức mạnh nào được nhắc đến trong câu “Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao”?', y: 'Đoàn kết biến sức của mỗi người thành sức mạnh của tập thể.' },
  { t: 'Hữu nghị', h: ['huu', 'nghi'], c: ['Bằng …', 'Hội …'], q: 'Từ nào chỉ tình cảm bạn bè thân thiện giữa các dân tộc, các quốc gia?', y: 'Tình hữu nghị giúp các dân tộc hiểu nhau và cùng gìn giữ hòa bình.' },
  { t: 'Tôn trọng', h: ['ton', 'trong'], c: ['… Ngộ Không', '… tài bóng đá'], q: 'Từ nào chỉ thái độ coi trọng danh dự, ý kiến và sự khác biệt của người khác?', y: 'Biết lắng nghe, không ngắt lời, không chê bai chính là tôn trọng.' },
  { t: 'Trung thực', h: ['trung', 'thuc'], c: ['Tết … thu', '… đơn món ăn'], q: 'Đức tính nào giúp ta luôn nói đúng sự thật, không gian dối trong học tập và thi cử?', y: 'Trung thực làm nên niềm tin giữa người với người.' },
  { t: 'Tự tin', h: ['tu', 'tin'], c: ['Cửa … động', '… nhắn'], q: 'Từ nào chỉ việc tin vào khả năng của mình, mạnh dạn nói và làm trước mọi người?', y: 'Tự tin giơ tay hôm nay để vững vàng bước ra cuộc sống ngày mai.' },
  { t: 'Kỷ luật', h: ['ky', 'luat'], c: ['Phá … lục', '… giao thông'], q: 'Từ nào chỉ việc tự giác chấp hành nội quy, quy định chung của tập thể?', y: 'Có kỷ luật, tập thể mới có nền nếp và đi được đường dài.' },
  { t: 'Trách nhiệm', h: ['trach', 'nhiem'], c: ['… mắng', '… vụ'], q: 'Từ nào chỉ việc làm tròn phần việc của mình và dám nhận lỗi khi làm sai?', y: 'Giữ trường lớp sạch đẹp là trách nhiệm của từng học sinh.' },
  { t: 'Trí tuệ', h: ['tri', 'tue'], c: ['… não', 'Trí … nhân tạo'], q: 'Từ nào chỉ khả năng hiểu biết, suy nghĩ và sáng tạo của con người?', y: 'Học tập bồi đắp trí tuệ để góp sức xây dựng đất nước.' },
  { t: 'Yêu nước', h: ['yeu', 'nuoc'], c: ['Con … mẹ', 'Ly …'], q: 'Truyền thống quý báu nào của dân tộc ta được thể hiện qua việc giữ gìn và dựng xây Tổ quốc?', y: 'Học tốt, sống đẹp, biết ơn cha ông cũng là yêu nước.' },
  { t: 'Cảnh giác', h: ['canh', 'giac'], c: ['… sát', 'Tam …'], q: 'Ta cần có thái độ gì trước tin giả, lừa đảo qua mạng và lời rủ rê của người lạ?', y: 'Cảnh giác để bảo vệ mình và bảo vệ cả cộng đồng.' }
];
// Phần 2: câu hỏi trắc nghiệm, chờ giáo viên gửi. d là đáp án đúng, tính từ 0.
// Mẫu: { q: 'Câu hỏi?', o: ['A', 'B', 'C', 'D'], d: 1 }
window.CAU_HOI = [];
// Phần 3: video bài hát, chờ giáo viên gửi. Đặt tệp vào thư mục video/ hoặc dùng mã YouTube.
// Mẫu: { ten: 'Tên bài', tep: 'video/ten-bai.mp4' } hoặc { ten: 'Tên bài', yt: 'mã 11 ký tự' }
window.BAI_HAT = [];
}

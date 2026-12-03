import { ModeLocaleBundle } from "../types";

export const vi: ModeLocaleBundle = {
  lang: "vi",
  dock: {
    ariaLabel: "Các chế độ kiểm tra phản xạ",
    classic: "Cổ điển (5 lượt)",
    f1: "Đèn xuất phát F1",
    audio: "Phản xạ âm thanh",
    choice: "Chọn 4 phím & Stroop",
    challenge: "Thách đấu bạn bè",
    reflex: "Phản xạ Go/No-Go",
  },
  ui: {
    discoverTitle: "Thêm nhiều cách đo tốc độ phản xạ",
    discoverSubtitle: "Đổi giác quan, thử thách quyết định hoặc gửi kèo ngay cho bạn bè — không cần đăng nhập.",
    soundOn: "Bật âm thanh",
    soundOff: "Tắt âm thanh",
    autoNext: "Tự qua lượt",
    autoNextOn: "Đang bật tự qua lượt",
    autoNextCountdown: "Tự động chuyển sang lượt tiếp theo…",
    median: "Trung vị",
    range: "Độ dao động",
    copyImage: "Sao chép ảnh",
    imageCopied: "Đã sao chép ảnh kết quả vào bộ nhớ tạm!",
    imageCopyFallback: "Trình duyệt chưa hỗ trợ chép ảnh — đã tải xuống file PNG.",
    copyEmoji: "Chép báo cáo Emoji",
    emojiCopied: "Đã sao chép báo cáo Emoji!",
    challengeWithScore: "Dùng ngay điểm này để thách đấu bạn bè",
    challengeDesc: "Không cần chơi lại — tạo ngay liên kết thách đấu từ 5 lượt bạn vừa hoàn thành.",
    challengeNicknameLabel: "Tên hiển thị của bạn",
    challengeNicknamePlaceholder: "Người chơi",
    challengeNicknameError: "Nhập 1–20 ký tự bình thường, không chứa ký tự điều khiển.",
    challengeCreateCopy: "Tạo & chép link thách đấu",
    challengeLinkCopied: "Đã sao chép link thách đấu! Gửi cho bạn bè ngay.",
    challengeOpenLink: "Xem trang thách đấu",
    challengeUnavailable: "Cần hoàn thành cả 5 lượt dưới 5.000 ms để tạo link thách đấu.",
    pbGap: "Chỉ còn cách kỷ lục cá nhân của bạn {delta} ms!",
    newPb: "Kỷ lục cá nhân mới!",
    estRefreshRate: "Màn hình ~{hz}Hz ({frameMs} ms/khung)",
    smartNextLabel: "Gợi ý bước tiếp theo",
    smartNextReasons: {
      early_control: {
        title: "Vừa bấm sớm? Thử khả năng kiểm soát với bài Chọn 4 phím & Stroop.",
        cta: "Thử Chọn & Stroop",
      },
      pb_challenge: {
        title: "Phong độ cực đỉnh! Lên vạch xuất phát F1 thử tắt 5 đèn đỏ ngay.",
        cta: "Thử đèn xuất phát F1",
      },
      high_spread: {
        title: "Khoảng cách giữa các lượt hơi lớn? Xem mẹo giữ nhịp ổn định hơn.",
        cta: "Xem mẹo cải thiện",
      },
      try_f1: {
        title: "Muốn thử cảm giác xuất phát đường đua? Phản xạ ngay khi 5 đèn đỏ tắt.",
        cta: "Chơi đèn F1",
      },
      try_audio: {
        title: "Thính giác thường nhanh hơn thị giác — kiểm tra xem tai bạn nhanh hơn mắt bao nhiêu.",
        cta: "Thử phản xạ âm thanh",
      },
      try_choice: {
        title: "Bấm đơn giản quá dễ? Thử chọn 4 đáp án hoặc nhiễu màu Stroop.",
        cta: "Chơi Chọn & Stroop",
      },
      try_visual: {
        title: "Hoàn thành bài đo thị giác 5 lượt ở trang chủ để mở khóa so sánh Âm thanh vs Thị giác.",
        cta: "Làm bài đo thị giác",
      },
    },
    shareCardHint: "Đo trên trình duyệt · Nên so sánh trên cùng thiết bị",
    homeLinkLabel: "Quay lại bài kiểm tra phản xạ 5 lượt",
  },
  tools: {
    "/f1-reaction-time-test": {
      slug: "/f1-reaction-time-test",
      navLabel: "Đèn xuất phát F1",
      shortSummary: "Chờ 5 cột đèn đỏ sáng lần lượt rồi phản xạ ngay khoảnh khắc tất cả tắt.",
      metaTitle: "Kiểm tra phản xạ F1 — Mô phỏng tắt đèn xuất phát",
      metaDescription: "Đo phản xạ xuất phát F1: chờ 5 đèn đỏ sáng lần lượt, bấm ngay khi đèn tắt, bắt lỗi xuất phát sớm và quy đổi quãng đường ở 300 km/h.",
      h1: "Kiểm tra phản xạ F1: Tắt đèn xuất phát",
      lead: "Theo dõi năm cột đèn đỏ bật sáng, giữ bình tĩnh qua khoảng dừng ngẫu nhiên và phản xạ đúng mili-giây đèn tắt.",
      interactive: {
        modeSingle: "Xuất phát 1 lần",
        modeSeries: "Chuỗi 5 lần",
        idleTitle: "Sẵn sàng trên vạch xuất phát",
        idleDesc: "Nhấn chuột, chạm màn hình hoặc bấm Space để bật chuỗi 5 đèn đỏ.",
        waitingTitle: "Giữ nguyên… chờ đèn tắt",
        waitingDesc: "Không bấm trước khi cả năm cột đèn tắt hết.",
        goTitle: "ĐÈN TẮT — XUẤT PHÁT!",
        goDesc: "Bấm ngay!",
        earlyTitle: "XUẤT PHÁT SỚM (Jump Start)!",
        earlyDesc: "Bạn đã bấm trước khi đèn tắt. Bấm chuột hoặc Space để thử lại.",
        interruptedTitle: "Đã hủy lượt xuất phát",
        interruptedDesc: "Cửa sổ bị mất tiêu điểm. Hãy bắt đầu lại cho kết quả chuẩn.",
        startButton: "Bắt đầu quy trình đèn",
        playAgainButton: "Đua lại",
        roundLabel: "Lượt",
        bestLabel: "Nhanh nhất",
        averageLabel: "Trung bình",
        medianLabel: "Trung vị",
        jumpStartsLabel: "Lỗi xuất phát sớm",
        distanceLabel: "Quãng đường ở 300 km/h",
      },
      sections: [
        {
          title: "Quy trình đèn xuất phát F1 hoạt động thế nào?",
          paragraphs: [
            "Trong thể thức xuất phát đứng Công thức 1, năm cặp đèn đỏ sáng dần từng cột sau mỗi 1 giây. Khi cả năm cột đã sáng, trọng tài giữ đèn trong một khoảng thời gian ngẫu nhiên rồi tắt đồng loạt.",
            "Mô phỏng này giữ nguyên nhịp đó: 5 đèn sáng lần lượt rồi chờ ngẫu nhiên 0,2–3,0 giây trước khi tắt toàn bộ. Mọi thao tác trước lúc đèn tắt đều bị tính là xuất phát sớm.",
          ],
          bullets: [
            "Chế độ 1 lần giúp thử pha xuất phát kịch tính nhất.",
            "Chuỗi 5 lần tính trung bình 5 lượt hợp lệ để đánh giá độ ổn định.",
            "Âm thanh đếm từng đèn đỏ bật lên, còn lúc tắt đèn giữ im lặng để đo phản xạ thị giác thuần.",
          ],
        },
        {
          title: "Vì sao điểm trên trình duyệt khác dữ liệu xe đua thật?",
          paragraphs: [
            "Tay đua F1 thả lẫy ly hợp trên vô-lăng và cảm biến đường đua không chịu độ trễ làm tươi màn hình. Hãy luôn so sánh các lần thử trên cùng màn hình và chuột/phím.",
          ],
        },
        {
          title: "200 ms ở tốc độ 300 km/h dài bao nhiêu?",
          paragraphs: [
            "Ở 300 km/h (83,3 m/s), chỉ trong 200 ms chiếc xe đã lao đi 16,7 mét. Đó là lý do tốc độ ổn định mà không phạm quy quan trọng đến vậy.",
          ],
        },
      ],
      sources: [
        {
          title: "FIA: Formula 1 World Championship Sporting Regulations",
          url: "https://www.fia.com/regulation/category/110",
        },
        {
          title: "Woods et al. (2015): Factors influencing the latency of simple reaction time",
          url: "https://pubmed.ncbi.nlm.nih.gov/25859198/",
        },
        {
          title: "MDN: Performance.now()",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Performance/now",
        },
      ],
      faqs: [
        {
          q: "Mức điểm nào được coi là tốt ở bài kiểm tra F1 này?",
          a: "Nếu không đoán mò, đa số người dùng máy tính đạt khoảng 200–280 ms. Xuất phát đều dưới 210 ms mà không phạm quy là rất nhanh.",
        },
        {
          q: "Vì sao thời gian chờ sau đèn thứ 5 luôn khác nhau?",
          a: "Để tránh bấm theo nhịp quen, khoảng giữ sau khi đủ 5 đèn thay đổi ngẫu nhiên từ 200 ms đến 3.000 ms.",
        },
        {
          q: "Màn hình 120Hz hay 144Hz có giúp nhanh hơn không?",
          a: "Có giảm vài mili-giây độ trễ hiển thị so với màn hình 60Hz, dù tốc độ polling của chuột/phím cũng ảnh hưởng.",
        },
        {
          q: "Nên chọn xuất phát 1 lần hay chuỗi 5 lần?",
          a: "Chọn 1 lần để thử vận may nhanh, chọn chuỗi 5 lần để đánh giá sự ổn định thực tế.",
        },
      ],
    },
    "/audio-reaction-time-test": {
      slug: "/audio-reaction-time-test",
      navLabel: "Phản xạ âm thanh",
      shortSummary: "Nhắm mắt lắng nghe tiếng bíp 1000 Hz và so sánh trực tiếp với tốc độ thị giác.",
      metaTitle: "Kiểm tra phản xạ âm thanh — So sánh tai vs mắt",
      metaDescription: "Bài kiểm tra phản xạ thính giác 5 lượt miễn phí. Phản xạ ngay khi nghe tiếng bíp và so sánh chênh lệch mili-giây với lịch sử thị giác của bạn.",
      h1: "Kiểm tra phản xạ âm thanh",
      lead: "Bạn có thể nhắm mắt lại và bấm ngay khoảnh khắc nghe thấy âm báo 1000 Hz.",
      interactive: {
        testSound: "Thử âm thanh",
        soundReadyHint: "Chỉnh âm lượng vừa nghe trước khi bắt đầu.",
        closeEyesHint: "Mẹo: đặt ngón tay lên phím Space và nhắm mắt để tập trung hoàn toàn vào âm thanh.",
        idleTitle: "Sẵn sàng lắng nghe",
        idleDesc: "5 lượt · Phản xạ ngay khi nghe tiếng bíp 1000 Hz.",
        waitingTitle: "Đang lắng nghe… giữ yên",
        waitingDesc: "Đợi âm thanh vang lên, đừng bấm sớm.",
        goTitle: "CÓ TIẾNG!",
        goDesc: "Bấm ngay!",
        earlyTitle: "Bấm quá sớm!",
        earlyDesc: "Bạn đã bấm trước khi phát tiếng. Nhấn chuột hoặc Space để thử lại lượt này.",
        interruptedTitle: "Đã tạm dừng",
        interruptedDesc: "Tab mất tiêu điểm. Nhấn chuột hoặc Space để đo lại lượt này.",
        startButton: "Bắt đầu đo âm thanh",
        playAgainButton: "Đo lại",
        roundLabel: "Lượt",
        bestLabel: "Nhanh nhất",
        averageLabel: "Trung bình âm thanh",
        medianLabel: "Trung vị",
        audioVsVisualTitle: "So sánh Âm thanh vs Thị giác",
        audioFasterText: "Phản xạ âm thanh trung bình của bạn nhanh hơn bài thị giác gần nhất ({visual} ms) là {delta} ms.",
        audioSlowerText: "Phản xạ âm thanh trung bình của bạn chậm hơn bài thị giác gần nhất ({visual} ms) là {delta} ms.",
        audioEqualText: "Phản xạ âm thanh trung bình của bạn bằng đúng bài thị giác gần nhất ({visual} ms).",
        noVisualBaselineText: "Hãy làm bài đo thị giác 5 lượt ở trang chủ để mở khóa bảng so sánh Âm thanh vs Thị giác.",
        takeVisualTestCta: "Làm bài đo thị giác",
      },
      sections: [
        {
          title: "Vì sao phản xạ âm thanh thường nhanh hơn thị giác?",
          paragraphs: [
            "Các nghiên cứu nhận thức cho thấy phản xạ thính giác đơn giản thường nhanh hơn thị giác 20–50 ms do quá trình chuyển đổi cơ học ở ốc tai nhanh hơn chuỗi phản ứng quang hóa ở võng mạc.",
            "Khi dùng tai nghe có dây, âm thanh cũng không chịu độ trễ làm tươi hình ảnh của màn hình.",
          ],
        },
        {
          title: "Mẹo đo thính giác chính xác",
          paragraphs: [
            "Bấm nút Thử âm thanh trước để đánh thức mạch âm thanh hệ thống và chọn mức âm lượng dễ chịu.",
          ],
          bullets: [
            "Nhắm mắt giúp loại bỏ xao nhãng thị giác trong lúc chờ.",
            "Ưu tiên loa máy hoặc tai nghe có dây thay vì Bluetooth.",
            "Xem bảng so sánh bên dưới để biết tai bạn nhanh hơn mắt bao nhiêu ms.",
          ],
        },
        {
          title: "Lưu ý độ trễ Bluetooth",
          paragraphs: [
            "Tai nghe không dây thường đệm gói âm thanh thêm 40–150 ms. Nếu điểm âm thanh chậm hơn thị giác, hãy thử chuyển sang tai nghe dây hoặc loa ngoài.",
          ],
        },
      ],
      sources: [
        {
          title: "Woods et al. (2015): Factors influencing the latency of simple reaction time",
          url: "https://pubmed.ncbi.nlm.nih.gov/25859198/",
        },
        {
          title: "MDN: Web Audio API",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API",
        },
        {
          title: "MDN: Performance.now()",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Performance/now",
        },
      ],
      faqs: [
        {
          q: "Phản xạ âm thanh thường nhanh hơn thị giác bao nhiêu?",
          a: "Trên thiết bị có dây độ trễ thấp, âm thanh thường nhanh hơn khoảng 20–50 ms.",
        },
        {
          q: "Tại sao kết quả âm thanh của tôi lại chậm hơn thị giác?",
          a: "Tai nghe Bluetooth hoặc bộ xử lý âm thanh không dây thường cộng thêm 50–200 ms độ trễ đệm.",
        },
        {
          q: "Có cần làm bài thị giác trước không?",
          a: "Không bắt buộc, nhưng nếu đã có lịch sử bài 5 lượt ở trang chủ trên cùng trình duyệt, trang này sẽ tự động tính chênh lệch cho bạn.",
        },
        {
          q: "Âm thanh được bấm giờ thế nào?",
          a: "Web Audio API phát âm 1000 Hz tức thì và performance.now() ghi nhận thời điểm bắt đầu phát.",
        },
      ],
    },
    "/choice-reaction-time-test": {
      slug: "/choice-reaction-time-test",
      navLabel: "Chọn & Stroop",
      shortSummary: "Đo phản xạ chọn 4 phím (Định luật Hick) và chế độ nhiễu màu chữ Stroop.",
      metaTitle: "Kiểm tra phản xạ lựa chọn & Stroop — Tốc độ 4 phím",
      metaDescription: "Đo phản xạ chọn 4 đáp án và hiệu ứng nhiễu Stroop trong 10 lượt. Hỗ trợ chuột, cảm ứng, phím 1–4, WASD và phím mũi tên.",
      h1: "Kiểm tra phản xạ lựa chọn & Stroop",
      lead: "Chọn nhanh đúng màu trong bốn ô — hoặc chuyển sang chế độ Stroop và phớt lờ nghĩa của chữ.",
      interactive: {
        standardLabel: "Chọn 4 ô (Định luật Hick)",
        stroopLabel: "Nhiễu màu Stroop",
        standardHint: "Nhấn ô màu phát sáng hoặc dùng phím 1–4 / Mũi tên / WASD.",
        stroopHint: "Chọn theo MÀU MỰC CỦA CHỮ, không chọn theo nghĩa từ!",
        idleTitle: "Bài đo quyết định 10 lượt",
        idleDesc: "Cân bằng giữa tốc độ ra quyết định và độ chính xác.",
        waitingTitle: "Chờ tín hiệu xuất hiện…",
        waitingDesc: "Giữ tay sẵn sàng trên phím 1–4 hoặc các ô màu.",
        goTitle: "Chọn ngay!",
        goDesc: "Chọn đúng màu tương ứng.",
        earlyTitle: "Bấm sớm",
        earlyDesc: "Bạn đã bấm trước khi tín hiệu xuất hiện.",
        wrongTitle: "Chọn sai",
        timeoutTitle: "Hết giờ",
        interruptedTitle: "Lượt bị gián đoạn",
        interruptedDesc: "Mất tiêu điểm giữa chừng. Hãy bắt đầu lại đủ 10 lượt.",
        startButton: "Bắt đầu 10 lượt",
        playAgainButton: "Chơi lại",
        roundLabel: "Lượt",
        bestLabel: "Nhanh nhất",
        averageLabel: "Trung bình đúng",
        medianLabel: "Trung vị",
        accuracyLabel: "Độ chính xác",
        earlyLabel: "Bấm sớm",
        wrongLabel: "Sai",
        congruentLabel: "Trùng khớp",
        incongruentLabel: "Xung đột",
        interferenceLabel: "Độ nhiễu Stroop",
        colorNames: {
          red: "ĐỎ",
          blue: "XANH DƯƠNG",
          green: "XANH LÁ",
          amber: "VÀNG",
        },
      },
      sections: [
        {
          title: "Phản xạ đơn giản vs lựa chọn (Định luật Hick)",
          paragraphs: [
            "Bài kiểm tra đơn giản chỉ có một tín hiệu và một nút bấm. Với 4 lựa chọn, não phải nhận diện tín hiệu nào xuất hiện rồi chọn đúng phím tương ứng.",
            "Theo định luật Hick (1952), thời gian ra quyết định tăng theo logarit của số lựa chọn, thường chậm hơn 100–250 ms so với bấm đơn giản.",
          ],
        },
        {
          title: "Chế độ nhiễu màu chữ Stroop kiểm tra điều gì?",
          paragraphs: [
            "Khi chữ “ĐỎ” được tô bằng mực XANH DƯƠNG, não phải kìm chế phản xạ đọc chữ tự động để chọn màu mực thực tế.",
            "Chênh lệch giữa lượt trùng khớp và lượt xung đột phản ánh chi phí nhiễu nhận thức bằng mili-giây.",
          ],
        },
        {
          title: "Luôn đọc độ chính xác cùng tốc độ",
          paragraphs: [
            "Chỉ các lượt trả lời đúng mới được tính vào thời gian trung bình. Hãy xem cả tỷ lệ chính xác lẫn tốc độ ms.",
          ],
        },
      ],
      sources: [
        {
          title: "Hick (1952): On the rate of gain of information",
          url: "https://doi.org/10.1080/17470215208416600",
        },
        {
          title: "Stroop (1935): Studies of interference in serial verbal reactions",
          url: "https://doi.org/10.1037/h0054651",
        },
        {
          title: "MDN: Performance.now()",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Performance/now",
        },
      ],
      faqs: [
        {
          q: "Vì sao phản xạ 4 lựa chọn chậm hơn bài đo ở trang chủ?",
          a: "Theo định luật Hick, việc nhận diện và chọn 1 trong 4 đáp án cộng thêm khoảng 100–250 ms xử lý so với 1 nút duy nhất.",
        },
        {
          q: "Có thể dùng những phím nào?",
          a: "Cả hai chế độ đều hỗ trợ phím 1–4 và chạm/click; chế độ 4 ô hỗ trợ thêm phím mũi tên và WASD.",
        },
        {
          q: "Độ nhiễu Stroop nghĩa là gì?",
          a: "Là chênh lệch thời gian trung bình giữa lượt chữ-màu xung đột và lượt trùng khớp.",
        },
        {
          q: "Người khó phân biệt màu sắc có dùng được không?",
          a: "Có. Mỗi ô đều có biểu tượng hình học riêng, số 1–4 và nhãn tên màu rõ ràng.",
        },
      ],
    },
  },
};

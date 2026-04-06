export const grammarReferenceSections = [
  {
    id: "transitive-intransitive",
    title: "Cặp Tự Động Từ - Tha Động Từ",
    badge: "16 cặp hay gặp",
    intro:
      "Phần này giúp phân biệt hai nhóm động từ rất dễ nhầm ở N4. Tự động từ tập trung vào sự thay đổi tự xảy ra ở sự vật hoặc trạng thái; tha động từ nhấn vào người hay tác nhân chủ động làm cho sự thay đổi đó xảy ra.",
    highlights: [
      "Tự động từ thường đi với trợ từ が vì chủ thể là vật hoặc trạng thái tự thay đổi.",
      "Tha động từ thường đi với trợ từ を vì có người tác động trực tiếp lên đối tượng.",
      "Khi luyện câu, hãy học theo cặp để nhớ luôn cả hai hướng: trạng thái tự đổi và hành động gây ra sự thay đổi.",
      "Nếu bạn thấy câu tập trung vào kết quả đang xảy ra với đồ vật, khả năng cao đó là tự động từ.",
    ],
    cards: [
      {
        title: "Tự động từ là gì?",
        body:
          "Tự động từ diễn tả sự vật hoặc trạng thái tự thay đổi mà không nhấn mạnh người làm ra hành động đó. Câu thường trả lời cho câu hỏi 'Cái gì đã thay đổi?' thay vì 'Ai đã làm điều đó?'.",
        examples: [
          "ドアが開きます: Cửa mở.",
          "電気が消えました: Đèn đã tắt.",
        ],
      },
      {
        title: "Tha động từ là gì?",
        body:
          "Tha động từ diễn tả có người hoặc tác nhân chủ động tác động vào đối tượng. Câu thường trả lời cho câu hỏi 'Ai làm cái gì với vật gì?'.",
        examples: [
          "ドアを開けます: Mở cửa.",
          "電気を消しました: Tôi đã tắt đèn.",
        ],
      },
      {
        title: "Mẹo nhớ nhanh",
        body:
          "Khi học một động từ chỉ sự thay đổi như mở, đóng, tắt, rơi, hỏng, hãy luôn viết hai câu song song: một câu với が để diễn tả trạng thái, một câu với を để diễn tả hành động tác động.",
        examples: [
          "窓が閉まりました / 窓を閉めました",
          "荷物が落ちました / 荷物を落としました",
        ],
      },
    ],
    tables: [
      {
        title: "Bảng cặp động từ nên thuộc theo cặp",
        columns: ["Tự động từ", "Tha động từ", "Ý chính", "Ví dụ nhanh"],
        rows: [
          ["開く（あく）", "開ける（あける）", "mở / mở cái gì", "ドアが開く / ドアを開ける"],
          ["閉まる（しまる）", "閉める（しめる）", "đóng / đóng cái gì", "店が閉まる / 店を閉める"],
          ["つく", "つける", "bật lên / bật cái gì", "電気がつく / 電気をつける"],
          ["消える（きえる）", "消す（けす）", "tắt đi / tắt cái gì", "電気が消える / 電気を消す"],
          ["壊れる（こわれる）", "壊す（こわす）", "bị hỏng / làm hỏng", "時計が壊れる / 時計を壊す"],
          ["落ちる（おちる）", "落とす（おとす）", "rơi / làm rơi", "かぎが落ちる / かぎを落とす"],
          ["始まる（はじまる）", "始める（はじめる）", "bắt đầu / bắt đầu cái gì", "授業が始まる / 授業を始める"],
          ["止まる（とまる）", "止める（とめる）", "dừng lại / dừng cái gì", "車が止まる / 車を止める"],
          ["並ぶ（ならぶ）", "並べる（ならべる）", "xếp hàng / xếp cái gì", "人が並ぶ / いすを並べる"],
          ["なくなる", "なくす", "bị mất / làm mất", "財布がなくなる / 財布をなくす"],
          ["集まる（あつまる）", "集める（あつめる）", "tụ lại / thu thập", "人が集まる / 切手を集める"],
          ["変わる（かわる）", "変える（かえる）", "thay đổi / thay cái gì", "予定が変わる / 予定を変える"],
          ["見つかる（みつかる）", "見つける（みつける）", "được tìm thấy / tìm thấy", "かぎが見つかる / かぎを見つける"],
          ["入る（はいる）", "入れる（いれる）", "vào / cho vào", "水が入る / 水を入れる"],
          ["出る（でる）", "出す（だす）", "đi ra / lấy ra", "バスが出る / ごみを出す"],
          ["生まれる（うまれる）", "生む（うむ）", "được sinh ra / sinh ra", "赤ちゃんが生まれる / 子どもを生む"],
        ],
        note:
          "Khi học từ vựng mới, hãy viết ngay cả hai câu mẫu để tránh nhớ rời rạc. Cách học theo cặp hiệu quả hơn nhiều so với học từng từ đơn lẻ.",
      },
    ],
  },
  {
    id: "verb-conjugation",
    title: "Bảng Chia Động Từ N4",
    badge: "12 thể cần nhớ",
    intro:
      "Đây là phần tổng hợp các bảng chia hay dùng ở nửa sau của chương trình N4. Bạn không cần thuộc cả bảng trong một lần, nhưng nên hiểu từng thể dùng để làm gì và nhận diện nhanh động từ thuộc nhóm 1, nhóm 2 hay nhóm 3.",
    highlights: [
      "Nhóm 1 thường đổi âm hàng う sang các hàng khác nhau tùy thể chia.",
      "Nhóm 2 thường bỏ る rồi gắn đuôi mới.",
      "Nhóm 3 là する và 来る, cần học riêng vì chia bất quy tắc.",
      "Học bằng cách chọn một động từ mẫu cho mỗi nhóm và luyện lặp lại theo bảng.",
    ],
    cards: [
      {
        title: "Nhóm 1",
        body:
          "Động từ nhóm 1 thường có đuôi thuộc hàng う và khi chia sẽ đổi âm đuôi. Đây là nhóm đông nhất nên bạn nên luyện với 2 đến 3 ví dụ mẫu như 書く, 話す, 飲む.",
        examples: ["書く → 書きます / 書いて / 書かない", "飲む → 飲みます / 飲んで / 飲まない"],
      },
      {
        title: "Nhóm 2",
        body:
          "Động từ nhóm 2 thường có dạng 〜える hoặc 〜いる và khi chia cơ bản chỉ cần bỏ る rồi thêm đuôi mới. Tuy nhiên vẫn có một số ngoại lệ trông giống nhóm 2 nhưng thực ra là nhóm 1.",
        examples: ["食べる → 食べます / 食べて / 食べない", "見る → 見ます / 見て / 見ない"],
      },
      {
        title: "Nhóm 3",
        body:
          "Nhóm 3 chỉ có する và 来る cùng các từ ghép với する. Vì đặc biệt nên hãy học như công thức cố định, đừng cố suy ra từ nhóm 1 hoặc 2.",
        examples: ["する → します / して / しない", "来る → 来ます / 来て / 来ない"],
      },
    ],
    tables: [
      {
        title: "Nhận diện nhanh 3 nhóm động từ",
        columns: ["Nhóm", "Cách nhận ra", "Ví dụ"],
        rows: [
          ["Nhóm 1", "Đuôi hàng う, chia bằng đổi âm đuôi", "書く・話す・飲む・待つ"],
          ["Nhóm 2", "Thường là 〜る, chia bằng bỏ る", "食べる・見る・起きる"],
          ["Nhóm 3", "Bất quy tắc", "する・来る・勉強する"],
        ],
      },
      {
        title: "Bảng chia trọng tâm với 3 động từ mẫu",
        columns: ["Thể", "Nhóm 1: 書く", "Nhóm 2: 食べる", "Nhóm 3: する / 来る", "Dùng khi nào"],
        rows: [
          ["Từ điển", "書く", "食べる", "する / 来る", "dạng gốc, bổ nghĩa, mẫu ngữ pháp"],
          ["Lịch sự", "書きます", "食べます", "します / 来ます", "hội thoại thông thường"],
          ["Thể て", "書いて", "食べて", "して / 来て", "nối câu, nhờ vả, hành động tiếp diễn"],
          ["Thể た", "書いた", "食べた", "した / 来た", "quá khứ, Vたら, Vたあとで"],
          ["Thể ない", "書かない", "食べない", "しない / 来ない", "phủ định thể thường"],
          ["Khả năng", "書ける", "食べられる", "できる / 来られる", "có thể làm"],
          ["Ý chí", "書こう", "食べよう", "しよう / 来よう", "dự định, rủ rê, quyết tâm"],
          ["Mệnh lệnh", "書け", "食べろ", "しろ / 来い", "ra lệnh mạnh, biển báo"],
          ["Cấm đoán", "書くな", "食べるな", "するな / 来るな", "bảo đừng làm"],
          ["Bị động", "書かれる", "食べられる", "される / 来られる", "bị / được làm gì"],
          ["Sai khiến", "書かせる", "食べさせる", "させる / 来させる", "bắt / cho phép làm"],
          ["Sai khiến bị động", "書かせられる", "食べさせられる", "させられる / 来させられる", "bị bắt làm"],
          ["Điều kiện ば", "書けば", "食べれば", "すれば / 来れば", "nếu..., trong so sánh điều kiện"],
        ],
        note:
          "Nếu mới học, hãy ưu tiên 7 thể đầu tiên trước. Các thể bị động, sai khiến và sai khiến bị động nên học sau khi đã quen với động từ mẫu của từng nhóm.",
      },
    ],
  },
  {
    id: "condition-compare",
    title: "So Sánh 4 Mẫu Điều Kiện",
    badge: "と・たら・ば・なら",
    intro:
      "Bốn mẫu điều kiện rất dễ nhầm vì đều có thể dịch là 'nếu'. Điểm khác nhau nằm ở sắc thái, mức độ tự nhiên của vế sau và việc người nói đang dựa vào giả định, trình tự hay thông tin người nghe vừa nêu ra.",
    highlights: [
      "と thường dùng cho kết quả tự nhiên, máy móc, thói quen hoặc điều tất yếu.",
      "たら linh hoạt nhất, dùng được cho nhiều tình huống hội thoại hằng ngày.",
      "ば mạnh về quan hệ logic hoặc lời khuyên chung.",
      "なら bám vào thông tin vừa được nêu ra rồi đưa nhận xét hoặc đề xuất.",
    ],
    cards: [
      {
        title: "〜と",
        body:
          "Phù hợp khi vế sau là kết quả tự nhiên, quy luật, thao tác máy móc hoặc sự việc gần như chắc chắn sẽ xảy ra ngay sau vế trước. Không hợp với mệnh lệnh hay ý chí cá nhân mạnh ở nhiều ngữ cảnh.",
        examples: [
          "このボタンを押すと、ドアが開きます。",
          "春になると、花が咲きます。",
        ],
      },
      {
        title: "〜たら",
        body:
          "Mẫu linh hoạt nhất. Có thể dùng cho điều kiện, trình tự thời gian, hoặc phát hiện sau khi làm xong một việc. Trong hội thoại đời thường, nếu phân vân, bạn thường có thể ưu tiên たら trước.",
        examples: [
          "駅に着いたら、電話してください。",
          "家に帰ったら、だれもいませんでした。",
        ],
      },
      {
        title: "〜ば",
        body:
          "Phù hợp với điều kiện logic, lời khuyên, khả năng và giả định mang tính suy luận. Dùng rất tốt khi muốn nói 'nếu có A thì sẽ có B' theo quan hệ hợp lý hơn là kể trình tự.",
        examples: [
          "時間があれば、図書館へ行きます。",
          "安ければ、このかばんを買いたいです。",
        ],
      },
      {
        title: "〜なら",
        body:
          "Dùng khi người nói dựa vào thông tin vừa được nhắc tới và phản hồi lại bằng lời khuyên, đánh giá hay lựa chọn. Vì vậy なら rất hợp khi tư vấn hoặc gợi ý cho người nghe.",
        examples: [
          "日本語を勉強したいなら、この本がいいです。",
          "日曜日なら、私も行けます。",
        ],
      },
    ],
    tables: [
      {
        title: "So sánh nhanh để chọn mẫu",
        columns: ["Mẫu", "Điểm mạnh", "Khi nên dùng", "Chỗ dễ nhầm"],
        rows: [
          ["〜と", "kết quả tự nhiên, quy luật", "máy móc, chỉ dẫn, thói quen", "không hợp với ý chí mạnh trong nhiều câu"],
          ["〜たら", "linh hoạt, nói tự nhiên", "điều kiện, trình tự, phát hiện", "dễ lạm dụng nhưng lại rất hữu ích trong giao tiếp"],
          ["〜ば", "logic, lời khuyên, giả định", "nếu có điều kiện A thì B", "vế sau có ý chí mạnh cần cẩn thận"],
          ["〜なら", "bám vào chủ đề vừa nêu", "đưa lời khuyên, lựa chọn, nhận xét", "không phải luôn thay được cho たら"],
        ],
        note:
          "Khi làm bài hoặc nói chuyện, đừng dịch máy móc cả bốn mẫu thành 'nếu'. Hãy tự hỏi: mình đang nói quy luật, trình tự, điều kiện logic hay lời khuyên theo chủ đề?",
      },
    ],
  },
  {
    id: "honorific-humble",
    title: "Kính Ngữ, Khiêm Nhường Và Cách Nói Lịch Sự",
    badge: "Tổng hợp nhanh",
    intro:
      "Ngoài ngữ pháp theo từng bài, người học N4 rất dễ rối ở phần kính ngữ và khiêm nhường. Phần này gom lại những mẫu đủ dùng nhất để bạn tra nhanh khi gặp tình huống dịch vụ, công việc, email hoặc phỏng vấn.",
    highlights: [
      "尊敬語 tôn người trên hoặc khách hàng bằng cách nâng hành động của họ lên.",
      "謙譲語 hạ hành động của bản thân hoặc phe mình xuống để giữ lịch sự.",
      "丁寧語 là lớp lịch sự cơ bản với ます・です, dùng được trong hầu hết tình huống thông thường.",
      "Khi nói với người ngoài về gia đình hoặc công ty của mình, thường dùng cách diễn đạt khiêm nhường hơn.",
    ],
    cards: [
      {
        title: "Kính ngữ",
        body:
          "Dùng khi nói về hành động của người trên, khách hàng, giáo viên, trưởng phòng, người cần được tôn trọng. Mục tiêu là nâng người đó lên, không phải nâng bản thân mình.",
        examples: [
          "社長は何を召し上がりますか。",
          "先生はもうお帰りになりました。",
        ],
      },
      {
        title: "Khiêm nhường ngữ",
        body:
          "Dùng khi nói về hành động của bản thân hoặc phe mình trước người ngoài. Mục tiêu là hạ mình xuống để thể hiện sự khiêm tốn và lịch sự.",
        examples: [
          "わたしがご案内します。",
          "資料を拝見しました。",
        ],
      },
      {
        title: "Khi nào chỉ cần ます / です?",
        body:
          "Không phải câu nào cũng cần kính ngữ hoặc khiêm nhường ngữ. Nếu bạn đang nói chuyện lịch sự thông thường với bạn mới quen, giáo viên hay nhân viên cửa hàng, nhiều lúc ます / です đã đủ tự nhiên.",
        examples: [
          "あした行きます。",
          "少し考えてみます。",
        ],
      },
    ],
    tables: [
      {
        title: "Một số động từ đặc biệt nên nhớ",
        columns: ["Động từ thường", "Kính ngữ", "Khiêm nhường ngữ", "Ghi nhớ nhanh"],
        rows: [
          ["行きます・来ます・います", "いらっしゃいます", "参ります", "đi / đến / có mặt"],
          ["言います", "おっしゃいます", "申します", "nói, xưng tên"],
          ["見ます", "ご覧になります", "拝見します", "xem, nhìn"],
          ["食べます・飲みます", "召し上がります", "いただきます", "ăn / uống"],
          ["します", "なさいます", "いたします", "làm"],
          ["知っています", "ご存じです", "存じています", "biết"],
          ["くれます", "くださいます", "—", "cho tôi / phe tôi"],
          ["もらいます", "—", "いただきます", "nhận từ người trên"],
        ],
      },
      {
        title: "Mẫu tạo nhanh hay dùng",
        columns: ["Loại", "Mẫu", "Khi nào dùng", "Ví dụ"],
        rows: [
          ["Kính ngữ", "お + Vます + になります", "nói về hành động của người trên", "お待ちになります"],
          ["Khiêm nhường", "お + Vます + します", "nói mình sẽ làm giúp", "お持ちします"],
          ["Yêu cầu lịch sự", "Vていただけませんか", "nhờ giúp rất lịch sự", "見ていただけませんか"],
          ["Yêu cầu lịch sự", "Vてくださいますか", "nhờ người trên / khách làm giúp", "書いてくださいますか"],
        ],
        note:
          "Không phải mọi động từ đều ghép tự do với mẫu お + Vます. Những động từ đặc biệt như いらっしゃる, 召し上がる, なさる nên học riêng như cụm cố định.",
      },
    ],
  },
  {
    id: "plain-form-map",
    title: "Bản Đồ Thể Thường Của Động Từ, Tính Từ, Danh Từ",
    badge: "Tra cực nhanh",
    intro:
      "Rất nhiều ngữ pháp N4 dùng thể thường làm nền. Nếu không vững phần này, bạn sẽ thấy các mẫu như そうです, ようです, んです, かどうか, と言っていました rất dễ rối. Phần dưới đây gom lại cách đổi từ dạng lịch sự sang thể thường để bạn tra nhanh khi cần.",
    highlights: [
      "Động từ có 4 mốc nên thuộc trước: từ điển, ない, た và て.",
      "Tính từ đuôi い bỏ です là ra thể thường hiện tại khẳng định.",
      "Na-adjective và danh từ chuyển bằng だ / ではない / だった / ではなかった.",
      "Khi gặp mẫu '普通形', hãy xác định trước từ loại rồi mới chia.",
    ],
    tables: [
      {
        title: "Đổi từ dạng lịch sự sang thể thường",
        columns: ["Từ loại", "Lịch sự hiện tại", "Thường hiện tại", "Thường phủ định", "Thường quá khứ", "Thường quá khứ phủ định"],
        rows: [
          ["Động từ", "行きます", "行く", "行かない", "行った", "行かなかった"],
          ["Aい", "高いです", "高い", "高くない", "高かった", "高くなかった"],
          ["Aな", "静かです", "静かだ", "静かではない", "静かだった", "静かではなかった"],
          ["Danh từ", "学生です", "学生だ", "学生ではない", "学生だった", "学生ではなかった"],
        ],
        note:
          "Khi học một mẫu ngữ pháp mới có chữ '普通形', bạn nên thử tự chia ít nhất một động từ, một い-adjective, một な-adjective và một danh từ để quen phản xạ.",
      },
    ],
    cards: [
      {
        title: "Lỗi hay gặp",
        body:
          "Người học mới rất hay giữ nguyên です / ます rồi gắn trực tiếp vào mẫu cần thể thường. Ví dụ với かどうか, そうです hay んです, bạn cần đổi về đúng thể thường trước rồi mới gắn mẫu.",
        examples: [
          "○ 雨が降るかどうか分かりません",
          "△ 雨が降りますかどうか分かりません",
        ],
      },
      {
        title: "Mẹo học nhanh",
        body:
          "Mỗi lần học ngữ pháp mới, hãy tự hỏi: mẫu này cần thể gì ở phía trước? Nếu là thể thường, hãy đổi thử 4 loại từ cơ bản trước. Cách đó giúp bạn không học ngữ pháp như công thức rời rạc.",
        examples: [
          "静かです → 静かだ",
          "元気です → 元気ではない",
        ],
      },
    ],
  },
  {
    id: "give-receive",
    title: "Cho - Nhận Hành Động Và Đồ Vật",
    badge: "Rất dễ nhầm",
    intro:
      "Nhóm あげる / くれる / もらう và các mẫu tôn kính tương ứng là phần người học rất hay đảo chiều. Cốt lõi là phải xác định thật rõ ai là người nhận lợi ích và câu đang nhìn từ góc của ai.",
    highlights: [
      "あげる: nhìn từ phía người cho đi.",
      "くれる: nhìn từ phía người nhận là tôi hoặc phe của tôi.",
      "もらう: nhìn từ phía người nhận lợi ích.",
      "Khi vào ngữ cảnh lịch sự, いただく và くださる thay thế cho もらう và くれる.",
    ],
    cards: [
      {
        title: "Cách nhớ hướng nhìn",
        body:
          "Đừng học ba động từ này bằng nghĩa tiếng Việt đơn lẻ. Hãy luôn vẽ một mũi tên lợi ích từ ai sang ai. Khi xác định được hướng lợi ích, bạn sẽ chọn đúng mẫu nhanh hơn rất nhiều.",
        examples: [
          "私が友だちに本をあげました。",
          "友だちが私に本をくれました。",
          "私は友だちに本をもらいました。",
        ],
      },
      {
        title: "Khi gắn với Vて",
        body:
          "Khi dùng với Vて, ý nghĩa chuyển từ 'cho / nhận đồ vật' sang 'cho / nhận hành động'. Lúc này điều quan trọng không chỉ là ai cho ai, mà còn là ai được hưởng lợi từ hành động đó.",
        examples: [
          "先生が宿題を見てくださいました。",
          "友だちに荷物を持ってもらいました。",
        ],
      },
    ],
    tables: [
      {
        title: "So sánh nhanh 6 mẫu cho - nhận",
        columns: ["Mẫu", "Góc nhìn", "Ý chính", "Ví dụ ngắn"],
        rows: [
          ["Nに あげます", "người cho", "cho ai cái gì", "妹にお金をあげます"],
          ["Nが くれます", "người nhận là tôi / phe tôi", "ai cho tôi cái gì", "友だちが本をくれます"],
          ["Nに もらいます", "người nhận", "nhận từ ai", "先生に辞書をもらいました"],
          ["Nに Vてあげます", "người cho lợi ích", "làm giúp ai", "友だちに教えてあげます"],
          ["Nに Vてくれます", "tôi / phe tôi nhận lợi ích", "ai làm giúp tôi", "母が料理を作ってくれました"],
          ["Nに Vてもらいます", "người nhận lợi ích", "được ai làm giúp", "友だちに送ってもらいました"],
        ],
        note:
          "Nếu người hưởng lợi là tôi hoặc phe tôi, hãy nghĩ ngay tới くれる hoặc もらう tùy góc nhìn của câu. Đó là chìa khóa quan trọng nhất để tránh nhầm.",
      },
      {
        title: "Bản lịch sự trong công việc và với người trên",
        columns: ["Thường", "Lịch sự hơn", "Khi nào dùng"],
        rows: [
          ["もらいます", "いただきます", "nhận từ người trên, khách hàng, giáo viên"],
          ["くれます", "くださいます", "người trên / khách làm gì cho tôi hoặc phe tôi"],
          ["Vてもらいます", "Vていただきます", "được ai đó làm giúp một cách lịch sự"],
          ["Vてくれます", "Vてくださいます", "ai đó làm giúp tôi với sắc thái lịch sự"],
        ],
      },
    ],
  },
  {
    id: "state-result-compare",
    title: "Phân Biệt Vている, Vてある, Vておく",
    badge: "Một cụm rất hay nhầm",
    intro:
      "Ba mẫu này đều liên quan đến trạng thái hoặc hành động liên tiếp nên rất dễ lẫn. Tuy nhiên mỗi mẫu có trọng tâm khác nhau: đang diễn ra hoặc trạng thái, trạng thái có chủ đích đã được tạo ra, và hành động làm sẵn / chuẩn bị trước.",
    highlights: [
      "Vている: đang làm / trạng thái đang tồn tại.",
      "Vてある: trạng thái hiện tại do ai đó đã làm có mục đích.",
      "Vておく: làm sẵn để chuẩn bị hoặc cứ để nguyên như thế.",
      "Hãy luôn hỏi: người nói đang muốn nhấn vào diễn biến, kết quả có chủ đích hay sự chuẩn bị?",
    ],
    cards: [
      {
        title: "Vている",
        body:
          "Ngoài nghĩa đang làm, mẫu này còn dùng cho trạng thái kéo dài sau một thay đổi, nhất là với tự động từ như 開く, 閉まる, 結婚する, 住む.",
        examples: [
          "今、本を読んでいます。",
          "窓が開いています。",
        ],
      },
      {
        title: "Vてある",
        body:
          "Nhấn vào trạng thái kết quả đang tồn tại và ngầm hiểu trước đó có ai đó đã làm như vậy với một mục đích nào đó. Chủ ngữ thường là đồ vật, trạng thái hiện ra trước mắt người nói.",
        examples: [
          "机の上に資料が置いてあります。",
          "名前が書いてあります。",
        ],
      },
      {
        title: "Vておく",
        body:
          "Dùng khi làm sẵn trước để chuẩn bị cho bước sau, hoặc trong một số ngữ cảnh là cứ để nguyên như vậy. Đây là mẫu rất hay đi cùng lịch học, chuyến đi, kỳ thi, cuộc họp.",
        examples: [
          "会議の前にコピーしておきます。",
          "そのままにしておいてください。",
        ],
      },
    ],
    tables: [
      {
        title: "So sánh nhanh 3 mẫu",
        columns: ["Mẫu", "Trọng tâm", "Câu hỏi nên tự hỏi", "Ví dụ"],
        rows: [
          ["Vている", "diễn biến hoặc trạng thái đang tồn tại", "Bây giờ đang xảy ra hay đang ở trạng thái nào?", "雨が降っています"],
          ["Vてある", "kết quả do ai đó làm sẵn có chủ đích", "Trạng thái này có phải do ai chuẩn bị ra không?", "ドアが閉めてあります"],
          ["Vておく", "làm trước / để nguyên cho tiện", "Tôi có đang chuẩn bị cho việc sau không?", "メモしておきます"],
        ],
        note:
          "Khi tự học, hãy cố dùng cùng một động từ để so sánh ba mẫu. Ví dụ: 書いています / 書いてあります / 書いておきます. Cách đó sẽ giúp bạn cảm nhận khác biệt rõ hơn.",
      },
    ],
  },
  {
    id: "guess-and-hearsay",
    title: "Phân Biệt そう, よう, みたい, らしい",
    badge: "Suy đoán và truyền đạt",
    intro:
      "Nhóm này rất dễ nhầm vì tiếng Việt thường đều dịch chung là 'có vẻ', 'hình như', 'nghe nói'. Muốn dùng đúng, bạn phải nhìn xem mình đang dựa vào mắt thấy, dấu hiệu tổng hợp, thông tin nghe được hay ấn tượng kiểu mẫu.",
    highlights: [
      "〜そうです có hai họ lớn: nhìn thấy đoán ra và nghe nói.",
      "〜ようです thường trang trọng hơn, dựa trên nhiều dấu hiệu tổng hợp.",
      "〜みたいです thân mật hơn ようです và còn dùng để nói giống như.",
      "〜らしいです thường là nghe nói hoặc mang sắc thái 'đúng chất, đúng là'.",
    ],
    tables: [
      {
        title: "So sánh nhanh 4 mẫu",
        columns: ["Mẫu", "Nguồn thông tin", "Sắc thái", "Ví dụ"],
        rows: [
          ["Vます / Aそうです", "mắt thấy trực tiếp", "trông có vẻ", "このケーキはおいしそうです"],
          ["普通形そうです", "nghe từ nguồn khác", "nghe nói là", "天気予報では雨だそうです"],
          ["普通形ようです", "tổng hợp nhiều dấu hiệu", "có vẻ như", "誰もいないようです"],
          ["普通形みたいです", "tổng hợp dấu hiệu, thân mật", "hình như", "外は寒いみたいです"],
          ["普通形らしいです", "nghe nói / đúng chất", "nghe đâu là / rất ra dáng", "彼は来月結婚するらしいです"],
        ],
        note:
          "Nếu đang nói chuyện với bạn thân, みたいです thường nghe tự nhiên hơn. Nếu viết hoặc nói trang trọng, ようです an toàn hơn.",
      },
    ],
    cards: [
      {
        title: "Một lỗi hay gặp",
        body:
          "Nhiều bạn dùng mọi mẫu theo cùng một nghĩa 'có vẻ'. Điều này khiến câu nghe không tự nhiên. Ví dụ, khi bạn chỉ mới nhìn món ăn, 〜そうです hợp hơn ようです hay らしいです.",
        examples: [
          "Nhìn bánh rồi nói: おいしそうです",
          "Nghe bạn kể rồi nói: おいしいらしいです",
        ],
      },
    ],
  },
];

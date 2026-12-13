// Bài 21–30. Nội dung tự biên soạn theo trình tự ngữ pháp sơ cấp (tham chiếu Minna no Nihongo).

L({
  n: 21, t: '間[ま]に合[あ]う と 思[おも]います', vt: 'Nêu ý kiến & trích lời',
  goal: 'nói suy nghĩ của mình, truyền đạt lời người khác, xác nhận nhẹ nhàng.',
  scene: 'Họp tiến độ: trưởng phòng hỏi ý kiến Nguyễn về deadline.',
  v: `
思[おも]います|nghĩ|tư
言[い]います|nói|ngôn
足[た]ります|đủ|túc
勝[か]ちます|thắng|thắng
負[ま]けます|thua|phụ
役[やく]に 立[た]ちます|có ích|dịch lập
間[ま]に合[あ]います|kịp|gian hợp
意見[いけん]|ý kiến|ý kiến
話[はなし]|câu chuyện|thoại
首相[しゅしょう]|thủ tướng|thủ tướng
試合[しあい]|trận đấu|thí hợp
問題[もんだい]|vấn đề|vấn đề
仕様[しよう]|đặc tả (spec)|sĩ dạng
〜に ついて|về ~|
きっと|chắc chắn|
たぶん|có lẽ|
もちろん|đương nhiên|
しかたが ありません|đành chịu thôi|`,
  g: [
    ['(thể thông thường) と 思[おも]います', 'Tôi nghĩ là ~', 'Nêu ý kiến, phỏng đoán. Với な-adj/N thêm だ: 大丈夫だと思います.', [
      '金曜日[きんようび] までに 間[ま]に合[あ]う と 思[おも]います。|Tôi nghĩ là sẽ kịp trước thứ Sáu.',
      'この 設計[せっけい] は ちょっと 複雑[ふくざつ] だ と 思[おも]います。|Tôi nghĩ thiết kế này hơi phức tạp.',
    ]],
    ['N に ついて どう 思[おも]います か', 'Anh nghĩ thế nào về N?', 'Hỏi ý kiến.', [
      '新[あたら]しい 仕様[しよう] に ついて どう 思[おも]います か。|Anh nghĩ thế nào về spec mới?',
      'いい と 思[おも]います が、 テスト の 時間[じかん] が 足[た]りない と 思[おも]います。|Tôi nghĩ là tốt, nhưng không đủ thời gian test.',
    ]],
    ['「câu」／(thể thông thường) と 言[い]います', 'Nói rằng ~', 'Trích dẫn trực tiếp「」hoặc gián tiếp.', [
      '日本人[にほんじん] は 帰[かえ]る とき 「お先[さき]に 失礼[しつれい]します」 と 言[い]います。|Người Nhật khi về thì nói "Tôi xin phép về trước".',
      '部長[ぶちょう] は 明日[あした] 会議[かいぎ] が ある と 言[い]いました。|Trưởng phòng nói mai có họp.',
    ]],
    ['(thể thông thường) でしょう？', '~ phải không? (xác nhận nhẹ)', 'Lên giọng cuối câu; dùng khi nghĩ người nghe cũng biết.', [
      '明日[あした] の 会議[かいぎ] に 出[で]る でしょう？|Mai anh dự họp chứ nhỉ?',
      'この 機能[きのう] は 便利[べんり] でしょう？|Chức năng này tiện đúng không?',
    ]],
  ],
  d: [
    '田中|グエンさん、 ログイン 機能[きのう] は 金曜日[きんようび] までに 終[お]わります か。|Anh Nguyễn, chức năng đăng nhập có xong trước thứ Sáu không?',
    'グエン|はい、 間[ま]に合[あ]う と 思[おも]います。 でも、 テスト の 時間[じかん] が 少[すこ]し 足[た]りない と 思[おも]います。|Vâng, tôi nghĩ là kịp. Nhưng tôi nghĩ thời gian test hơi thiếu.',
    '田中|そう です か。 佐藤[さとう]さん は どう 思[おも]います か。|Vậy à. Chị Sato nghĩ sao?',
    '佐藤|わたし も そう 思[おも]います。 お客様[きゃくさま] も 急[いそ]がない と 言[い]って いました。|Tôi cũng nghĩ vậy. Khách hàng cũng nói là không gấp.',
    '田中|じゃ、 リリース は 来週[らいしゅう] の 水曜日[すいようび] に しましょう。|Vậy release vào thứ Tư tuần sau nhé.',
  ],
});

L({
  n: 22, t: 'これ は わたし が 作[つく]った アプリ です', vt: 'Mệnh đề bổ nghĩa cho danh từ',
  goal: 'miêu tả người/vật bằng cả một câu (người đang..., cái mà tôi đã...).',
  scene: 'Nguyễn giới thiệu team cho thành viên mới.',
  v: `
着[き]ます|mặc (áo)|trước
はきます|mặc (quần), đi (giày)|
かぶります|đội (mũ)|
かけます|đeo (kính)|
生[う]まれます|sinh ra|sinh
担当[たんとう]します|phụ trách|đảm đương
コート|áo khoác|
眼鏡[めがね]|kính|nhãn kính
帽子[ぼうし]|mũ|mạo tử
約束[やくそく]|lời hẹn|ước thúc
用事[ようじ]|việc bận|dụng sự
場所[ばしょ]|địa điểm|trường sở
機能[きのう]|chức năng|cơ năng
画面[がめん]|màn hình|họa diện
チーム|team|
リーダー|trưởng nhóm|`,
  g: [
    ['(thể thông thường) + N', 'N mà ~', 'Đặt cả câu (thể thông thường) trước danh từ để miêu tả nó.', [
      'これ は わたし が 作[つく]った 画面[がめん] です。|Đây là màn hình mà tôi đã làm.',
      '眼鏡[めがね] を かけて いる 人[ひと] が リーダー の 佐藤[さとう]さん です。|Người đeo kính là trưởng nhóm, chị Sato.',
    ]],
    ['Chủ ngữ trong mệnh đề: が', 'Chủ ngữ của mệnh đề bổ nghĩa dùng が', 'Không dùng は trong mệnh đề bổ nghĩa.', [
      '鈴木[すずき]さん が 担当[たんとう]して いる 機能[きのう] は 決済[けっさい] です。|Chức năng anh Suzuki phụ trách là thanh toán.',
      'グエンさん が 生[う]まれた 町[まち] は どこ です か。|Thành phố nơi anh Nguyễn sinh ra là ở đâu?',
    ]],
    ['V る 時間[じかん]／約束[やくそく]／用事[ようじ]', 'Thời gian / hẹn / việc để V', '', [
      '朝[あさ] ご飯[はん] を 食[た]べる 時間[じかん] が ありません。|Tôi không có thời gian ăn sáng.',
      '今晩[こんばん] 友達[ともだち] と 会[あ]う 約束[やくそく] が あります。|Tối nay tôi có hẹn gặp bạn.',
    ]],
  ],
  d: [
    'グエン|鈴木[すずき]さん、 チーム の 人[ひと] を 紹介[しょうかい]します。|Anh Suzuki, tôi giới thiệu người trong team.',
    'グエン|窓[まど] の 近[ちか]く に 座[すわ]って いる 人[ひと] が リーダー の 佐藤[さとう]さん です。|Người ngồi gần cửa sổ là trưởng nhóm, chị Sato.',
    '鈴木|あの 眼鏡[めがね] を かけて いる 人[ひと] は？|Còn người đeo kính kia?',
    'グエン|テスト を 担当[たんとう]して いる 木村[きむら]さん です。 これ は 先月[せんげつ] わたし たち が 作[つく]った アプリ です。|Là anh Kimura phụ trách test. Đây là app chúng tôi làm tháng trước.',
    '鈴木|すごい です ね。 早[はや]く みなさん と 一緒[いっしょ]に 仕事[しごと] が したい です。|Giỏi quá. Tôi muốn sớm được làm việc cùng mọi người.',
  ],
});

L({
  n: 23, t: 'ボタン を 押[お]す と、 画面[がめん] が 変[か]わります', vt: 'Khi... / Hễ... thì...',
  goal: 'nói "khi nào làm gì", giải thích kết quả tự nhiên của một thao tác.',
  scene: 'Nguyễn giải thích cách dùng hệ thống cho người dùng mới.',
  v: `
聞[き]きます|hỏi|văn
回[まわ]します|vặn, xoay|hồi
引[ひ]きます|kéo|dẫn
変[か]えます|thay đổi (cái gì)|biến
変[か]わります|(cái gì) thay đổi|biến
触[さわ]ります|chạm|xúc
出[で]ます|ra, xuất hiện|xuất
動[うご]きます|chạy, hoạt động|động
渡[わた]ります|băng qua|độ
気[き]を つけます|chú ý|khí
表示[ひょうじ]されます|được hiển thị|biểu thị
音[おと]|âm thanh|âm
信号[しんごう]|đèn tín hiệu|tín hiệu
角[かど]|góc phố|giác
交差点[こうさてん]|ngã tư|giao sai điểm
〜とき|khi ~|
〜と|hễ ~ thì|`,
  g: [
    ['V る／V ない／adj／N の とき、 〜', 'Khi ~', 'Diễn tả thời điểm. Với N dùng の: 休みの とき.', [
      '分[わ]からない とき、 すぐ 聞[き]いて ください。|Khi không hiểu, hãy hỏi ngay.',
      '休[やす]み の とき、 何[なに] を します か。|Lúc nghỉ anh làm gì?',
    ]],
    ['V る とき vs V た とき', 'Trước / sau hành động', 'V る とき: lúc sắp/đang làm; V た とき: sau khi đã làm.', [
      '会社[かいしゃ] を 出[で]る とき、 「お先[さき]に 失礼[しつれい]します」 と 言[い]います。|Khi rời công ty, nói "Tôi xin phép về trước".',
      '日本[にほん] に 着[つ]いた とき、 家族[かぞく] に 電話[でんわ]しました。|Khi đến Nhật, tôi đã gọi cho gia đình.',
    ]],
    ['V る と、 〜', 'Hễ V thì (tất yếu) ~', 'Kết quả tự nhiên, máy móc, chỉ đường. Vế sau không dùng mong muốn/nhờ vả.', [
      'この ボタン を 押[お]す と、 画面[がめん] が 変[か]わります。|Ấn nút này thì màn hình sẽ đổi.',
      'まっすぐ 行[い]く と、 右[みぎ] に 駅[えき] が あります。|Đi thẳng thì bên phải có nhà ga.',
    ]],
  ],
  d: [
    '鈴木|グエンさん、 データ を 保存[ほぞん]する とき、 どう します か。|Anh Nguyễn, khi lưu dữ liệu thì làm thế nào?',
    'グエン|右[みぎ] の 上[うえ] の 「保存[ほぞん]」 を 押[お]す と、 保存[ほぞん]されます。|Ấn "Lưu" ở góc trên bên phải là được lưu.',
    '鈴木|エラー が 出[で]た とき は？|Khi có lỗi thì sao?',
    'グエン|赤[あか]い メッセージ が 表示[ひょうじ]されます。 分[わ]からない とき は、 いつでも 聞[き]いて ください。|Sẽ hiện thông báo màu đỏ. Khi không hiểu, cứ hỏi tôi bất cứ lúc nào.',
  ],
});

L({
  n: 24, t: '佐藤[さとう]さん が 教[おし]えて くれました', vt: 'Cho & nhận hành động',
  goal: 'nói ai đã làm gì cho mình, mình làm gì cho ai — để cảm ơn đúng cách.',
  scene: 'Nguyễn kể về tuần đầu tiên được mọi người giúp đỡ.',
  v: `
くれます|(ai đó) cho tôi|
連[つ]れて 行[い]きます|dẫn (ai) đi|liên hành
連[つ]れて 来[き]ます|dẫn (ai) đến|liên lai
送[おく]ります|tiễn; gửi|tống
紹介[しょうかい]します|giới thiệu|thiệu giới
案内[あんない]します|hướng dẫn, dẫn đường|án nội
説明[せつめい]します|giải thích|thuyết minh
貸[か]します|cho mượn|thải
祖母[そぼ]|bà (tôi)|tổ mẫu
準備[じゅんび]|chuẩn bị|chuẩn bị
意味[いみ]|ý nghĩa|ý vị
引[ひ]っ越[こ]し|chuyển nhà|dẫn việt
全部[ぜんぶ]|toàn bộ|toàn bộ
自分[じぶん]で|tự mình|tự phân
ほかに|ngoài ra|`,
  g: [
    ['N(người) は わたし に N を くれます', '(ai đó) cho tôi N', 'くれます dùng khi người nhận là tôi (hoặc người nhà tôi).', [
      '佐藤[さとう]さん は わたし に 日本[にほん] の お菓子[かし] を くれました。|Chị Sato cho tôi bánh kẹo Nhật.',
      '部長[ぶちょう] が この 本[ほん] を くれました。|Trưởng phòng cho tôi cuốn sách này.',
    ]],
    ['V て あげます／もらいます／くれます', 'Làm V cho ai / được ai làm V cho / ai làm V cho tôi', 'Thể hiện lòng biết ơn. Không nói 〜てあげます trực tiếp với cấp trên (nghe như ban ơn).', [
      'わたし は 鈴木[すずき]さん に 駅[えき] まで の 道[みち] を 教[おし]えて あげました。|Tôi đã chỉ đường ra ga cho anh Suzuki.',
      'わたし は 佐藤[さとう]さん に コード を 説明[せつめい]して もらいました。|Tôi được chị Sato giải thích code cho.',
    ]],
    ['N が V', 'Nhấn mạnh người làm (が)', 'Khi hỏi/trả lời "ai đã làm", người làm đi với が.', [
      'だれ が 手伝[てつだ]って くれました か。|Ai đã giúp anh vậy?',
      '田中[たなか]部長[ぶちょう] が 手伝[てつだ]って くれました。|Trưởng phòng Tanaka đã giúp tôi.',
    ]],
  ],
  d: [
    '鈴木|グエンさん、 日本[にほん] に 来[き]た とき、 大変[たいへん] でした か。|Anh Nguyễn, lúc mới đến Nhật anh có vất vả không?',
    'グエン|いいえ。 みなさん が いろいろ 手伝[てつだ]って くれました。|Không ạ. Mọi người đã giúp tôi rất nhiều.',
    'グエン|佐藤[さとう]さん が 会社[かいしゃ] の 中[なか] を 案内[あんない]して くれました。 田中[たなか]部長[ぶちょう] に 寮[りょう] まで 送[おく]って もらいました。|Chị Sato dẫn tôi đi xem công ty. Tôi được trưởng phòng Tanaka đưa về tận ký túc xá.',
    '鈴木|いい チーム です ね。|Team tốt quá nhỉ.',
    'グエン|はい。 今度[こんど] は わたし が 鈴木[すずき]さん を 手伝[てつだ]います よ。|Vâng. Lần này tôi sẽ giúp anh Suzuki.',
  ],
});

L({
  n: 25, t: '分[わ]からなかったら、 聞[き]いて ください', vt: 'Nếu... / Cho dù...',
  goal: 'nói điều kiện "nếu", "sau khi", "dù có... cũng...".',
  scene: 'Trưởng phòng giao việc mới, Nguyễn hỏi các tình huống.',
  v: `
考[かんが]えます|suy nghĩ|khảo
着[つ]きます|đến nơi|trước
留学[りゅうがく]します|du học|lưu học
取[と]ります|lấy; có tuổi|thủ
田舎[いなか]|quê|điền xá
大使館[たいしかん]|đại sứ quán|đại sứ quán
転勤[てんきん]|chuyển công tác|chuyển cần
お金[かね]持[も]ち|người giàu|kim trì
意味[いみ]|ý nghĩa|ý vị
もし|nếu|
いくら|dù bao nhiêu|
〜たら|nếu ~ / sau khi ~|
〜ても|dù ~|
連絡[れんらく]します|liên lạc|liên lạc
報告[ほうこく]します|báo cáo|báo cáo
相談[そうだん]します|xin ý kiến|tương đàm`,
  g: [
    ['(thể た) ら、 〜', 'Nếu ~ thì ~', 'Giả định. Dùng được với mọi vế sau (nhờ vả, ý chí...). Phủ định: 〜なかったら.', [
      '分[わ]からなかったら、 いつでも 聞[き]いて ください。|Nếu không hiểu thì cứ hỏi bất cứ lúc nào.',
      'もし 問題[もんだい] が あったら、 すぐ 報告[ほうこく]して ください。|Nếu có vấn đề gì thì báo cáo ngay.',
    ]],
    ['V たら、 〜 (chắc chắn xảy ra)', 'Sau khi V thì ~', 'Khi V chắc chắn xảy ra trong tương lai.', [
      'テスト が 終[お]わったら、 連絡[れんらく]します。|Test xong tôi sẽ liên lạc.',
      '会社[かいしゃ] に 着[つ]いたら、 メール を チェックします。|Đến công ty là tôi kiểm tra email.',
    ]],
    ['(thể て) も、 〜', 'Dù ~ cũng ~', 'い-adj: 〜くても; な-adj/N: 〜でも.', [
      '忙[いそが]しくて も、 毎日[まいにち] 三十分[さんじゅっぷん] 日本語[にほんご] を 勉強[べんきょう]します。|Dù bận, mỗi ngày tôi vẫn học tiếng Nhật 30 phút.',
      'いくら 考[かんが]えて も、 原因[げんいん] が 分[わ]かりません。|Dù nghĩ bao nhiêu cũng không hiểu nguyên nhân.',
    ]],
  ],
  d: [
    '田中|グエンさん、 来月[らいげつ] から 新[あたら]しい プロジェクト を お願[ねが]いします。|Anh Nguyễn, từ tháng sau nhờ anh làm dự án mới.',
    'グエン|はい。 もし 仕様[しよう] が 分[わ]からなかったら、 だれ に 聞[き]いたら いい です か。|Vâng. Nếu không hiểu spec thì tôi nên hỏi ai ạ?',
    '田中|佐藤[さとう]さん に 聞[き]いて ください。 佐藤[さとう]さん が いなかったら、 わたし に 聞[き]いて ください。|Hãy hỏi chị Sato. Nếu chị Sato không có thì hỏi tôi.',
    'グエン|分[わ]かりました。 難[むずか]しくて も、 頑張[がんば]ります。|Tôi hiểu rồi. Dù khó tôi cũng sẽ cố gắng.',
    '田中|期待[きたい]して います よ。|Tôi kỳ vọng ở anh đấy.',
  ],
});

L({
  n: 26, t: 'どう した ん です か', vt: 'Giải thích tình huống & nhờ lịch sự',
  goal: 'hỏi/giải thích lý do, xin lời khuyên, nhờ vả lịch sự với cấp trên.',
  scene: 'Nguyễn gặp sự cố môi trường dev, nhờ chị Sato.',
  v: `
見[み]ます、 診[み]ます|xem; khám (bệnh)|kiến, chẩn
探[さが]します|tìm|thám
遅[おく]れます|trễ, muộn|trì
間[ま]に合[あ]います|kịp|gian hợp
やります|làm (thân mật)|
参加[さんか]します|tham gia|tham gia
申[もう]し込[こ]みます|đăng ký|thân nhập
都合[つごう]が いい|tiện, phù hợp|đô hợp
気分[きぶん]が 悪[わる]い|thấy không khỏe|khí phân
環境[かんきょう]|môi trường|hoàn cảnh
設定[せってい]|cài đặt|thiết định
エラー|lỗi|
ごみ|rác|
〜んです|(giải thích, hỏi lý do)|
〜ていただけませんか|có thể ~ giúp tôi được không ạ|
どうしたら いいですか|nên làm thế nào|`,
  g: [
    ['(thể thông thường) ん です', 'Giải thích / hỏi lý do', 'Nói khi muốn giải thích hoặc hỏi về tình huống trước mắt. な-adj/N: 〜なんです.', [
      'どう した ん です か。 …… 環境[かんきょう] が 動[うご]かない ん です。|Có chuyện gì vậy? — Môi trường không chạy ạ.',
      'どうして 遅[おく]れた ん です か。 …… 電車[でんしゃ] が 止[と]まった ん です。|Sao anh đến muộn vậy? — Tàu điện bị dừng ạ.',
    ]],
    ['〜んですが、 〜', 'Mở đầu câu nhờ/hỏi', 'Trình bày tình huống trước khi nhờ — rất tự nhiên trong công ty.', [
      'テスト 環境[かんきょう] に 入[はい]れない ん です が、 見[み]て いただけませんか。|Tôi không vào được môi trường test, chị xem giúp được không ạ?',
      '日本語[にほんご] で メール を 書[か]きたい ん です が、 チェック して いただけませんか。|Tôi muốn viết email bằng tiếng Nhật, anh kiểm tra giúp được không ạ?',
    ]],
    ['V て いただけませんか', 'Có thể V giúp tôi được không ạ?', 'Lịch sự hơn 〜てください; dùng với cấp trên, khách hàng.', [
      'もう 少[すこ]し ゆっくり 話[はな]して いただけませんか。|Anh có thể nói chậm hơn một chút được không ạ?',
      'この 資料[しりょう] を 確認[かくにん]して いただけませんか。|Anh có thể kiểm tra tài liệu này giúp được không ạ?',
    ]],
    ['Từ để hỏi + V たら いい です か', 'Nên V thế nào / ở đâu / ai...?', 'Xin lời khuyên.', [
      'この エラー は どう したら いい です か。|Lỗi này nên xử lý thế nào ạ?',
      'ごみ は どこ に 捨[す]てたら いい です か。|Rác nên vứt ở đâu ạ?',
    ]],
  ],
  d: [
    '佐藤|グエンさん、 どう した ん です か。|Anh Nguyễn, có chuyện gì vậy?',
    'グエン|開発[かいはつ] 環境[かんきょう] が 動[うご]かない ん です。 朝[あさ] から ずっと エラー が 出[で]て いる ん です。|Môi trường dev không chạy ạ. Từ sáng cứ báo lỗi suốt.',
    '佐藤|昨日[きのう] 設定[せってい] を 変[か]えた ん です よ。 メール、 見[み]ません でした か。|Hôm qua đã đổi cấu hình đấy. Anh không xem email à?',
    'グエン|あ、 すみません。 どう したら いい です か。|À, xin lỗi. Tôi nên làm thế nào ạ?',
    '佐藤|この ファイル を 新[あたら]しい の に 変[か]えて ください。|Anh thay file này bằng file mới nhé.',
    'グエン|すみません が、 一緒[いっしょ]に 見[み]て いただけませんか。|Xin lỗi, chị có thể xem cùng tôi được không ạ?',
  ],
});

L({
  n: 27, t: '日本語[にほんご] で 説明[せつめい] できます', vt: 'Thể khả năng',
  goal: 'nói mình có thể / không thể làm gì; nói "chỉ có".',
  scene: 'Đánh giá năng lực cuối quý với trưởng phòng.',
  v: `
飼[か]います|nuôi|tự
走[はし]ります|chạy|tẩu
見[み]えます|nhìn thấy (tự nhiên)|kiến
聞[き]こえます|nghe thấy (tự nhiên)|văn
できます|được làm xong; có thể|
開[ひら]きます|mở (lớp, sự kiện)|khai
発表[はっぴょう]します|thuyết trình|phát biểu
読[よ]めます|đọc được|độc
書[か]けます|viết được|thư
話[はな]せます|nói được|thoại
説明[せつめい]できます|giải thích được|thuyết minh
はっきり|rõ ràng|
ほとんど|hầu hết|
〜しか 〜ない|chỉ ~ thôi|
〜は (đối chiếu)|còn ~ thì|`,
  g: [
    ['Thể khả năng', 'Có thể V', 'Nhóm I: âm trước ます đổi sang hàng え (書きます→書けます). Nhóm II: bỏ ます + られます. Nhóm III: できます, 来[こ]られます. Đối tượng thường đi với が.', [
      'ひらがな と カタカナ が 読[よ]めます。|Tôi đọc được hiragana và katakana.',
      'まだ 敬語[けいご] が 上手[じょうず] に 話[はな]せません。|Tôi chưa nói kính ngữ giỏi được.',
    ]],
    ['見[み]えます／聞[き]こえます', 'Nhìn thấy / nghe thấy (tự nhiên)', 'Khác với 見られます/聞けます (có cơ hội xem/nghe).', [
      '会議室[かいぎしつ] から 富士山[ふじさん] が 見[み]えます。|Từ phòng họp nhìn thấy núi Phú Sĩ.',
      'すみません、 声[こえ] が よく 聞[き]こえません。|Xin lỗi, tôi không nghe rõ tiếng.',
    ]],
    ['〜 しか V ない', 'Chỉ ~ (thôi, ít hơn mong đợi)', 'しか luôn đi với phủ định.', [
      '漢字[かんじ] は まだ 百[ひゃく] しか 書[か]けません。|Kanji tôi mới viết được có 100 chữ.',
      '今日[きょう] は 三時間[さんじかん] しか 寝[ね]ません でした。|Hôm nay tôi chỉ ngủ có 3 tiếng.',
    ]],
    ['N は (đối chiếu)', 'Còn N thì ~', 'は dùng để so sánh, đối chiếu hai thứ.', [
      '読[よ]む の は できます が、 話[はな]す の は まだ 難[むずか]しい です。|Đọc thì được, còn nói thì vẫn khó.',
      '英語[えいご] は 話[はな]せます が、 中国語[ちゅうごくご] は 話[はな]せません。|Tiếng Anh thì tôi nói được, còn tiếng Trung thì không.',
    ]],
  ],
  d: [
    '田中|グエンさん、 日本語[にほんご] は どう です か。|Anh Nguyễn, tiếng Nhật thế nào rồi?',
    'グエン|簡単[かんたん]な 会話[かいわ] は できます。 でも、 会議[かいぎ] の 話[はなし] は 半分[はんぶん] しか 分[わ]かりません。|Hội thoại đơn giản thì tôi làm được. Nhưng chuyện trong cuộc họp thì tôi chỉ hiểu được một nửa.',
    '田中|メール は 書[か]けます か。|Email thì viết được không?',
    'グエン|はい、 短[みじか]い メール は 書[か]けます。 来月[らいげつ] は 日本語[にほんご] で 発表[はっぴょう] できる よう に 頑張[がんば]ります。|Vâng, email ngắn thì viết được ạ. Tháng sau tôi sẽ cố gắng để có thể thuyết trình bằng tiếng Nhật.',
    '田中|楽[たの]しみ に して います。|Tôi rất mong chờ đấy.',
  ],
});

L({
  n: 28, t: '音楽[おんがく] を 聞[き]きながら 勉強[べんきょう]します', vt: 'Vừa... vừa... & liệt kê lý do',
  goal: 'nói làm hai việc cùng lúc, thói quen, liệt kê nhiều lý do.',
  scene: 'Trưa ở căng tin, nói chuyện về cách học và cách làm việc.',
  v: `
売[う]れます|bán chạy|mại
踊[おど]ります|nhảy múa|dũng
噛[か]みます|nhai|
選[えら]びます|chọn|tuyển
通[かよ]います|đi đi về về (đều đặn)|thông
メモします|ghi chú|
真面目[まじめ]な|nghiêm túc, chăm chỉ|chân diện mục
熱心[ねっしん]な|nhiệt tình|nhiệt tâm
優[やさ]しい|hiền, dịu dàng|ưu
偉[えら]い|giỏi giang, đáng nể|vĩ
ちょうど いい|vừa vặn, vừa đủ|
習慣[しゅうかん]|thói quen|tập quán
経験[けいけん]|kinh nghiệm|kinh nghiệm
給料[きゅうりょう]|lương|cấp liệu
番組[ばんぐみ]|chương trình (TV)|phiên tổ
それで|vì thế, do đó|
〜し、 〜し|vừa ~, lại ~ (nêu lý do)|`,
  g: [
    ['V1(ます-bỏ ます) ながら V2', 'Vừa V1 vừa V2', 'Hai hành động cùng một chủ thể, V2 là hành động chính.', [
      '音楽[おんがく] を 聞[き]きながら コード を 書[か]きます。|Tôi vừa nghe nhạc vừa viết code.',
      'メモ を 取[と]りながら 会議[かいぎ] を 聞[き]いて ください。|Hãy vừa ghi chú vừa nghe họp.',
    ]],
    ['V て います (thói quen)', 'Thường xuyên V (thói quen)', '', [
      '毎朝[まいあさ] 電車[でんしゃ] の 中[なか] で 日本語[にほんご] の ポッドキャスト を 聞[き]いて います。|Mỗi sáng tôi nghe podcast tiếng Nhật trên tàu.',
      '週[しゅう] に 二回[にかい] ジム に 通[かよ]って います。|Tôi đi gym 2 lần một tuần.',
    ]],
    ['(thể thông thường) し、 (thể thông thường) し、 〜', 'Vừa ~ lại vừa ~ (nên)', 'Liệt kê nhiều lý do/đặc điểm. な-adj/N: 〜だし.', [
      'この 会社[かいしゃ] は 給料[きゅうりょう] も いい し、 みんな 親切[しんせつ] だ し、 働[はたら]きやすい です。|Công ty này lương tốt, mọi người lại tử tế, nên rất dễ làm việc.',
      '時間[じかん] も ない し、 疲[つか]れた し、 今日[きょう] は 早[はや]く 寝[ね]ます。|Không có thời gian, lại mệt nữa, nên hôm nay tôi ngủ sớm.',
    ]],
    ['それで、 〜', 'Vì thế ~', 'Nối kết quả với lý do vừa nói.', [
      '日本語[にほんご] が 好[す]き です。 それで、 毎日[まいにち] 勉強[べんきょう]して います。|Tôi thích tiếng Nhật. Vì thế ngày nào tôi cũng học.',
    ]],
  ],
  d: [
    '鈴木|グエンさん は いつ 日本語[にほんご] を 勉強[べんきょう]して います か。|Anh Nguyễn học tiếng Nhật vào lúc nào?',
    'グエン|朝[あさ] は 電車[でんしゃ] で ポッドキャスト を 聞[き]いて います。 夜[よる] は 教科書[きょうかしょ] で 勉強[べんきょう]して います。|Sáng thì nghe podcast trên tàu. Tối thì học bằng giáo trình.',
    '鈴木|偉[えら]い です ね。 どうして そんな に 頑張[がんば]る ん です か。|Đáng nể quá. Sao anh cố gắng đến vậy?',
    'グエン|会議[かいぎ] も 日本語[にほんご] だ し、 お客様[きゃくさま] とも 話[はな]したい し……。 それで、 N3 を 目指[めざ]して います。|Họp thì bằng tiếng Nhật, tôi lại muốn nói chuyện với khách hàng nữa... Vì thế tôi đang nhắm tới N3.',
  ],
});

L({
  n: 29, t: 'サーバー が 止[と]まって います', vt: 'Trạng thái & lỡ làm',
  goal: 'mô tả trạng thái (hỏng, mở, bật...), báo sự cố, nói lỡ làm gì.',
  scene: 'Sự cố: server dừng, Nguyễn báo cáo.',
  v: `
開[あ]きます|(cửa) mở|khai
閉[し]まります|(cửa) đóng|bế
つきます|(đèn) bật|
消[き]えます|(đèn) tắt; biến mất|tiêu
壊[こわ]れます|hỏng|hoại
割[わ]れます|vỡ|cát
落[お]ちます|rơi; (server) sập|lạc
止[と]まります|dừng|chỉ
外[はず]れます|tuột ra|ngoại
汚[よご]れます|bẩn|ô
間違[まちが]えます|nhầm|gian vi
落[お]とします|đánh rơi|lạc
忘[わす]れ物[もの]|đồ để quên|vong vật
〜て しまいました|lỡ ~ mất rồi|
さっき|lúc nãy|
今朝[けさ]|sáng nay|kim triều`,
  g: [
    ['N が V て います (trạng thái)', 'N đang ở trạng thái ~', 'Với tự động từ (開く, 壊れる, 止まる...): trạng thái là kết quả của sự thay đổi.', [
      'サーバー が 止[と]まって います。|Server đang dừng.',
      '会議室[かいぎしつ] の 電気[でんき] が ついて います。|Đèn phòng họp đang bật.',
    ]],
    ['N は V て います', 'N (đã biết) đang ở trạng thái ~', 'Khi N là chủ đề của câu.', [
      'その パソコン は 壊[こわ]れて います から、 使[つか]わないで ください。|Máy tính đó đang hỏng nên đừng dùng.',
      '三階[さんがい] の トイレ は 今[いま] 使[つか]えません。 ドア が 壊[こわ]れて います。|Nhà vệ sinh tầng 3 giờ không dùng được. Cửa bị hỏng.',
    ]],
    ['V て しまいました', 'Lỡ V mất rồi / đã V xong hết', 'Tiếc nuối khi làm sai, hoặc làm xong hoàn toàn.', [
      '本番[ほんばん] の データ を 消[け]して しまいました。|Tôi lỡ xóa mất dữ liệu production rồi.',
      '電車[でんしゃ] に 傘[かさ] を 忘[わす]れて しまいました。|Tôi để quên ô trên tàu mất rồi.',
    ]],
    ['V て しまいます', 'Sẽ làm xong (hết)', 'Ý định làm cho xong.', [
      '今日[きょう] 中[じゅう] に この タスク を やって しまいます。|Trong hôm nay tôi sẽ làm xong task này.',
    ]],
  ],
  d: [
    'グエン|部長[ぶちょう]、 すみません。 テスト サーバー が 止[と]まって います。|Trưởng phòng, xin lỗi ạ. Server test đang bị dừng.',
    '田中|いつ から です か。|Từ lúc nào?',
    'グエン|十時[じゅうじ] ごろ から です。 わたし が 設定[せってい] を 間違[まちが]えて しまいました。|Từ khoảng 10 giờ ạ. Tôi đã lỡ cấu hình sai.',
    '田中|そう です か。 お客様[きゃくさま] の 環境[かんきょう] は 大丈夫[だいじょうぶ] です か。|Vậy à. Môi trường của khách hàng có ổn không?',
    'グエン|はい、 本番[ほんばん] は 動[うご]いて います。 三十分[さんじゅっぷん] で 直[なお]して しまいます。|Vâng, production vẫn chạy ạ. Tôi sẽ sửa xong trong 30 phút.',
  ],
});

L({
  n: 30, t: '資料[しりょう] を 準備[じゅんび]して おきます', vt: 'Đã được làm sẵn & chuẩn bị trước',
  goal: 'nói đồ vật đã được để/sắp xếp sẵn, làm trước để chuẩn bị.',
  scene: 'Chuẩn bị phòng họp trước khi khách đến.',
  v: `
貼[は]ります|dán|thiếp
掛[か]けます|treo|quải
飾[かざ]ります|trang trí|sức
並[なら]べます|xếp hàng, bày|tịnh
植[う]えます|trồng|thực
戻[もど]します|để lại chỗ cũ|lệ
片付[かたづ]けます|dọn dẹp|phiến phó
しまいます|cất đi|
決[き]めます|quyết định|quyết
予習[よしゅう]します|chuẩn bị bài trước|dự tập
復習[ふくしゅう]します|ôn bài|phục tập
そのままに します|để nguyên như vậy|
ポスター|áp phích|
予定表[よていひょう]|bảng kế hoạch|dự định biểu
プロジェクター|máy chiếu|
まだ|vẫn còn|`,
  g: [
    ['N が V て あります', 'N đã được (ai đó) V sẵn', 'Với tha động từ: trạng thái do ai đó cố ý tạo ra.', [
      '会議室[かいぎしつ] に プロジェクター が 準備[じゅんび]して あります。|Máy chiếu đã được chuẩn bị sẵn trong phòng họp.',
      'ホワイトボード に 今日[きょう] の 予定[よてい] が 書[か]いて あります。|Lịch hôm nay đã được viết lên bảng trắng.',
    ]],
    ['V て あります vs V て います', 'Cố ý vs tự nhiên', '窓が開いています: cửa sổ đang mở (chỉ trạng thái). 窓が開けてあります: ai đó đã mở cửa sổ (có mục đích).', [
      'ドア が 開[あ]いて います。|Cửa đang mở.',
      'ドア が 開[あ]けて あります。|Cửa đã được mở sẵn.',
    ]],
    ['V て おきます', 'V trước, làm sẵn (để chuẩn bị)', 'Cũng dùng với nghĩa "để nguyên như vậy".', [
      '会議[かいぎ] の 前[まえ]に 資料[しりょう] を 印刷[いんさつ]して おきます。|Trước cuộc họp tôi sẽ in sẵn tài liệu.',
      '使[つか]った 後[あと]、 そのまま に して おいて ください。|Dùng xong cứ để nguyên đó.',
    ]],
    ['まだ V て います', 'Vẫn còn đang V', '', [
      'まだ 雨[あめ] が 降[ふ]って います。|Trời vẫn còn mưa.',
      '部長[ぶちょう] は まだ 会議[かいぎ] を して います。|Trưởng phòng vẫn còn đang họp.',
    ]],
  ],
  d: [
    '佐藤|グエンさん、 明日[あした] の 打[う]ち合[あ]わせ の 準備[じゅんび] は もう できて います か。|Anh Nguyễn, chuẩn bị cho buổi họp mai xong chưa?',
    'グエン|はい。 資料[しりょう] は 印刷[いんさつ]して あります。 会議室[かいぎしつ] も 予約[よやく]して あります。|Rồi ạ. Tài liệu đã in sẵn. Phòng họp cũng đã đặt.',
    '佐藤|デモ の 環境[かんきょう] は？|Còn môi trường demo?',
    'グエン|今日[きょう] の 夜[よる]、 確認[かくにん]して おきます。|Tối nay tôi sẽ kiểm tra trước ạ.',
    '佐藤|ありがとう。 お客様[きゃくさま] の 名刺[めいし] も 用意[ようい]して おいて ください ね。|Cảm ơn nhé. Anh chuẩn bị sẵn cả danh thiếp nữa nhé.',
  ],
});

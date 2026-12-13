// Bài 31–40. Nội dung tự biên soạn theo trình tự ngữ pháp sơ cấp (tham chiếu Minna no Nihongo).

L({
  n: 31, t: 'N3 を 受[う]けよう と 思[おも]って います', vt: 'Dự định & kế hoạch',
  goal: 'nói dự định của mình, kế hoạch đã lên lịch, việc chưa làm.',
  scene: 'Buổi 1-on-1 với trưởng phòng về mục tiêu năm.',
  v: `
続[つづ]けます|tiếp tục|tục
見[み]つけます|tìm thấy|kiến
受[う]けます|dự (thi); nhận|thụ
入学[にゅうがく]します|nhập học|nhập học
卒業[そつぎょう]します|tốt nghiệp|tốt nghiệp
転職[てんしょく]します|chuyển việc|chuyển chức
資格[しかく]|chứng chỉ|tư cách
試験[しけん]|kỳ thi|thí nghiệm
目標[もくひょう]|mục tiêu|mục tiêu
将来[しょうらい]|tương lai|tương lai
予定[よてい]|dự định, lịch|dự định
つもり|ý định|
まだ|vẫn chưa|
ずっと|suốt, mãi|
〜よう と 思[おも]って います|đang định ~|`,
  g: [
    ['Thể ý chí (意向形[いこうけい])', 'Cách chia: "nào cùng ~ / định ~"', 'Nhóm I: âm trước ます đổi sang hàng お + う (書きます→書こう, 行きます→行こう). Nhóm II: bỏ ます + よう. Nhóm III: しよう, 来[こ]よう. Nói thân mật = 〜ましょう.', [
      '休[やす]もう。 …… うん、 ちょっと 休[やす]もう。|Nghỉ nào. — Ừ, nghỉ chút đi.',
      '一緒[いっしょ]に 帰[かえ]ろう。|Cùng về nào.',
    ]],
    ['V(ý chí) と 思[おも]って います', 'Tôi đang định V', 'Ý định đã nghĩ từ trước và vẫn đang giữ.', [
      '七月[しちがつ] に N3 を 受[う]けよう と 思[おも]って います。|Tôi đang định thi N3 vào tháng 7.',
      '来年[らいねん] 家族[かぞく] を 日本[にほん] に 呼[よ]ぼう と 思[おも]って います。|Năm sau tôi định đón gia đình sang Nhật.',
    ]],
    ['V る／V ない つもり です', 'Có ý định (không) V', 'Ý định chắc chắn hơn 〜ようと思っています.', [
      '毎日[まいにち] 勉強[べんきょう]を 続[つづ]ける つもり です。|Tôi có ý định tiếp tục học mỗi ngày.',
      '今年[ことし] は 国[くに] へ 帰[かえ]らない つもり です。|Năm nay tôi không định về nước.',
    ]],
    ['V る／N の 予定[よてい] です', 'Theo kế hoạch thì ~', 'Lịch đã được quyết định (không chỉ ý muốn cá nhân).', [
      'リリース は 来月[らいげつ] 十日[とおか] の 予定[よてい] です。|Theo kế hoạch release vào ngày 10 tháng sau.',
      '部長[ぶちょう] は 三時[さんじ] に 戻[もど]る 予定[よてい] です。|Trưởng phòng dự kiến về lúc 3 giờ.',
    ]],
    ['まだ V て いません', 'Vẫn chưa V', '', [
      'まだ 申[もう]し込[こ]んで いません。|Tôi vẫn chưa đăng ký.',
      'その メール は まだ 読[よ]んで いません。|Email đó tôi vẫn chưa đọc.',
    ]],
  ],
  d: [
    '田中|グエンさん、 今年[ことし] の 目標[もくひょう] は 何[なん] です か。|Anh Nguyễn, mục tiêu năm nay của anh là gì?',
    'グエン|七月[しちがつ] に JLPT の N3 を 受[う]けよう と 思[おも]って います。|Tôi đang định thi JLPT N3 vào tháng 7.',
    '田中|いい です ね。 もう 申[もう]し込[こ]みました か。|Hay đấy. Đăng ký chưa?',
    'グエン|いいえ、 まだ 申[もう]し込[こ]んで いません。 三月[さんがつ] に 申[もう]し込[こ]む つもり です。|Chưa ạ. Tôi định đăng ký vào tháng 3.',
    '田中|合格[ごうかく]したら、 お客様[きゃくさま] との 会議[かいぎ] も お願[ねが]いします よ。|Nếu đỗ thì nhờ anh họp với khách luôn nhé.',
  ],
});

L({
  n: 32, t: '休[やす]んだ ほう が いい です よ', vt: 'Lời khuyên & phỏng đoán',
  goal: 'khuyên ai đó, nói dự đoán "chắc là / có lẽ / không chừng".',
  scene: 'Nguyễn ho nhiều, đồng nghiệp khuyên.',
  v: `
運動[うんどう]します|vận động|vận động
成功[せいこう]します|thành công|thành công
失敗[しっぱい]します|thất bại|thất bại
合格[ごうかく]します|đỗ (thi)|hợp cách
晴[は]れます|trời nắng|tình
曇[くも]ります|trời âm u|đàm
止[や]みます|(mưa) tạnh|chỉ
続[つづ]きます|tiếp diễn|tục
風邪[かぜ]を ひきます|bị cảm|phong tà
無理[むり]を します|cố quá sức|vô lý
咳[せき]|ho|khái
台風[たいふう]|bão|đài phong
天気予報[てんきよほう]|dự báo thời tiết|thiên khí dự báo
きっと|chắc chắn|
たぶん|có lẽ|
もしかしたら|không chừng, biết đâu|`,
  g: [
    ['V た／V ない ほう が いい です', 'Nên / không nên V', 'Lời khuyên. Với V khẳng định dùng thể た.', [
      '今日[きょう] は 早[はや]く 帰[かえ]った ほう が いい です よ。|Hôm nay anh nên về sớm đi.',
      'パスワード は 同[おな]じ もの を 使[つか]わない ほう が いい です。|Không nên dùng cùng một mật khẩu.',
    ]],
    ['(thể thông thường) でしょう', 'Chắc là ~', 'Phỏng đoán khá chắc chắn. な-adj/N: bỏ だ.', [
      '明日[あした] は 雨[あめ] が 降[ふ]る でしょう。|Mai chắc trời mưa.',
      'この 修正[しゅうせい] なら、 たぶん 問題[もんだい] ない でしょう。|Sửa thế này thì có lẽ không có vấn đề gì.',
    ]],
    ['(thể thông thường) かも しれません', 'Có thể ~, không chừng ~', 'Khả năng thấp hơn でしょう. な-adj/N: bỏ だ.', [
      'もしかしたら 締[し]め切[き]り に 間[ま]に合[あ]わない かも しれません。|Không chừng sẽ không kịp hạn chót.',
      '原因[げんいん] は ネットワーク かも しれません。|Nguyên nhân có thể là do mạng.',
    ]],
  ],
  d: [
    '佐藤|グエンさん、 咳[せき] が ひどい です ね。|Anh Nguyễn, ho nhiều quá nhỉ.',
    'グエン|昨日[きのう] から ちょっと 熱[ねつ] も ある ん です。|Từ hôm qua tôi cũng hơi sốt.',
    '佐藤|インフルエンザ かも しれません よ。 病院[びょういん] へ 行[い]った ほう が いい です。|Có khi là cúm đấy. Anh nên đi bệnh viện.',
    'グエン|でも、 今日[きょう] は レビュー が ある し……。|Nhưng hôm nay có review...',
    '佐藤|無理[むり]しない ほう が いい です よ。 レビュー は わたし が 部長[ぶちょう] に 話[はな]して おきます。|Đừng cố quá thì hơn. Chuyện review để tôi nói với trưởng phòng.',
  ],
});

L({
  n: 33, t: 'これ は どういう 意味[いみ] です か', vt: 'Mệnh lệnh, biển báo & truyền lời',
  goal: 'hiểu biển báo, hỏi nghĩa, truyền lời nhắn cho người khác.',
  scene: 'Nguyễn nghe điện thoại thay trưởng phòng.',
  v: `
逃[に]げます|chạy trốn|đào
騒[さわ]ぎます|làm ồn|tao
諦[あきら]めます|bỏ cuộc|đế
投[な]げます|ném|đầu
守[まも]ります|tuân thủ, bảo vệ|thủ
伝[つた]えます|truyền đạt|truyền
注意[ちゅうい]します|chú ý|chú ý
外[はず]します|rời (chỗ ngồi)|ngoại
立入禁止[たちいりきんし]|cấm vào|lập nhập cấm chỉ
禁煙[きんえん]|cấm hút thuốc|cấm yên
使用中[しようちゅう]|đang sử dụng|sử dụng trung
規則[きそく]|quy tắc|quy tắc
伝言[でんごん]|lời nhắn|truyền ngôn
折[お]り返[かえ]し|gọi lại|chiết phản
〜と いう 意味[いみ]|nghĩa là ~|ý vị`,
  g: [
    ['Thể mệnh lệnh & cấm đoán', 'V(mệnh lệnh)! / V る な!', 'Mệnh lệnh: nhóm I hàng え (急げ), nhóm II bỏ ます+ろ (見ろ), しろ, 来[こ]い. Cấm: V る + な. Dùng trong biển báo, thể thao, khẩn cấp — không dùng với đồng nghiệp.', [
      '急[いそ]げ！|Nhanh lên!',
      '諦[あきら]める な！|Đừng bỏ cuộc!',
    ]],
    ['X は Y と いう 意味[いみ] です', 'X có nghĩa là Y', 'Hỏi: X は どういう 意味[いみ] です か.', [
      '「立入禁止[たちいりきんし]」 は 入[はい]って は いけない と いう 意味[いみ] です。|"立入禁止" nghĩa là không được vào.',
      '「ASAP」 は 「できる だけ 早[はや]く」 と いう 意味[いみ] です。|"ASAP" nghĩa là "càng sớm càng tốt".',
    ]],
    ['〜 と 書[か]いて あります／と 読[よ]みます', 'Có ghi là ~ / Đọc là ~', '', [
      'あの 紙[かみ] に 「使用中[しようちゅう]」 と 書[か]いて あります。|Tờ giấy kia ghi là "Đang sử dụng".',
      'この 漢字[かんじ] は 「しんちょく」 と 読[よ]みます。|Chữ Hán này đọc là "shinchoku".',
    ]],
    ['(người) に 〜 と 伝[つた]えて いただけませんか', 'Nhắn với (ai) rằng ~ giúp tôi được không', 'Nhận/để lại lời nhắn. Truyền lời: 〜と 言[い]って いました.', [
      '田中[たなか]さん に 会議[かいぎ] が 三時[さんじ] に 変[か]わった と 伝[つた]えて いただけませんか。|Nhắn anh Tanaka là cuộc họp đổi sang 3 giờ giúp tôi được không?',
      '山本[やまもと]さん が 折[お]り返[かえ]し 電話[でんわ] が 欲[ほ]しい と 言[い]って いました。|Anh Yamamoto nói muốn anh gọi lại.',
    ]],
  ],
  d: [
    'グエン|はい、 サクラシステム で ございます。|Vâng, Sakura System xin nghe ạ.',
    '山本|ABC商事[しょうじ] の 山本[やまもと] です が、 田中[たなか]部長[ぶちょう] は いらっしゃいます か。|Tôi là Yamamoto bên ABC, trưởng phòng Tanaka có ở đó không ạ?',
    'グエン|すみません、 田中[たなか] は 今[いま] 席[せき] を 外[はず]して おります。|Xin lỗi, anh Tanaka hiện không có ở chỗ ạ.',
    '山本|では、 明日[あした] の 打[う]ち合[あ]わせ は 二時[にじ] から に なった と 伝[つた]えて いただけませんか。|Vậy anh nhắn giúp là buổi họp mai đổi thành từ 2 giờ được không?',
    'グエン|かしこまりました。 明日[あした] の 打[う]ち合[あ]わせ は 二時[にじ] から です ね。 申[もう]し伝[つた]えます。|Vâng ạ. Buổi họp mai từ 2 giờ nhỉ. Tôi sẽ nhắn lại.',
  ],
});

L({
  n: 34, t: '言[い]われた とおりに やります', vt: 'Làm theo, sau khi & cách thức',
  goal: 'làm theo hướng dẫn, nói thứ tự "sau khi", cách làm một việc.',
  scene: 'Chị Sato hướng dẫn quy trình deploy.',
  v: `
磨[みが]きます|đánh (răng), mài|ma
組[く]み立[た]てます|lắp ráp|tổ lập
折[お]ります|gập, bẻ|chiết
気[き]が つきます|nhận ra|khí
付[つ]けます|cho thêm, gắn vào|phó
手順[てじゅん]|quy trình, các bước|thủ thuận
説明書[せつめいしょ]|sách hướng dẫn|thuyết minh thư
図[ず]|hình vẽ|đồ
線[せん]|đường kẻ|tuyến
矢印[やじるし]|mũi tên|thỉ ấn
デプロイ|deploy|
バックアップ|backup|
〜とおりに|theo đúng như ~|
〜あとで|sau khi ~|`,
  g: [
    ['V た／N の とおりに、 V', 'Làm V theo đúng như ~', '', [
      '説明書[せつめいしょ] の とおりに 設定[せってい]して ください。|Hãy cài đặt theo đúng sách hướng dẫn.',
      'わたし が やった とおりに、 やって みて ください。|Hãy thử làm theo đúng như tôi đã làm.',
    ]],
    ['V た／N の あとで、 〜', 'Sau khi ~ thì ~', 'Nhấn mạnh thứ tự (giống 〜てから nhưng có thể có khoảng cách thời gian).', [
      'バックアップ を とった あとで、 デプロイします。|Sau khi backup thì mới deploy.',
      '会議[かいぎ] の あとで、 議事録[ぎじろく] を 送[おく]ります。|Sau cuộc họp tôi sẽ gửi biên bản.',
    ]],
    ['V1 て／V1 ないで V2', 'Làm V2 trong tình trạng (có/không) V1', 'Diễn tả cách thức, tình trạng đi kèm.', [
      '傘[かさ] を 持[も]たないで 出[で]かけました。|Tôi đã ra ngoài mà không mang ô.',
      'メモ を 見[み]ないで 発表[はっぴょう]しました。|Tôi đã thuyết trình mà không nhìn ghi chú.',
    ]],
    ['V1 ないで、 V2', 'Không V1 mà V2 (thay vào đó)', '', [
      '日曜日[にちようび] は 出[で]かけないで、 家[うち] で 勉強[べんきょう]しました。|Chủ nhật tôi không ra ngoài mà ở nhà học.',
    ]],
  ],
  d: [
    '佐藤|グエンさん、 今日[きょう] は 一人[ひとり]で デプロイ して みて ください。|Anh Nguyễn, hôm nay anh thử tự deploy một mình nhé.',
    'グエン|はい。 手順書[てじゅんしょ] の とおりに やれば いい です か。|Vâng. Tôi làm theo đúng tài liệu quy trình là được ạ?',
    '佐藤|そう です。 必[かなら]ず バックアップ を とった あとで、 始[はじ]めて ください ね。|Đúng vậy. Nhất định phải backup xong rồi mới bắt đầu nhé.',
    'グエン|分[わ]かりました。 確認[かくにん]しないで 進[すす]めない よう に します。|Tôi hiểu rồi. Tôi sẽ không làm tiếp khi chưa kiểm tra.',
    '佐藤|終[お]わった あとで、 チャット で 報告[ほうこく]して ください。|Xong rồi thì báo cáo qua chat nhé.',
  ],
});

L({
  n: 35, t: 'どう すれば いい です か', vt: 'Điều kiện ば & なら',
  goal: 'nói điều kiện "nếu... thì", hỏi cách giải quyết, đưa gợi ý.',
  scene: 'Nguyễn hỏi chị Sato cách học tiếng Nhật hiệu quả.',
  v: `
咲[さ]きます|(hoa) nở|tiếu
変[か]わります|thay đổi|biến
困[こま]ります|gặp khó khăn|khốn
付[つ]けます|ghi (dấu)|phó
拾[ひろ]います|nhặt|thập
かかります|(điện thoại) gọi đến|
楽[らく]な|thoải mái, nhàn|lạc
正[ただ]しい|đúng|chính
珍[めずら]しい|hiếm|trân
方[ほう]|phía; cách|phương
上達[じょうたつ]します|tiến bộ|thượng đạt
効果的[こうかてき]な|hiệu quả|hiệu quả đích
アプリ|app|
〜ば〜ほど|càng ~ càng ~|
〜なら|nếu (là) ~ thì|`,
  g: [
    ['Thể điều kiện ば', 'Nếu ~ thì ~', 'V nhóm I: âm trước ます đổi sang hàng え + ば (行けば). Nhóm II: bỏ ます + れば. Nhóm III: すれば, 来[く]れば. い-adj: 〜ければ. な-adj/N: 〜なら. Phủ định: 〜なければ.', [
      'ボタン を 押[お]せば、 動[うご]きます。|Nếu ấn nút thì nó chạy.',
      '時間[じかん] が なければ、 明日[あした] で いい です よ。|Nếu không có thời gian thì mai cũng được.',
    ]],
    ['Từ để hỏi + V ば いい です か', 'Nên V thế nào thì được?', 'Xin hướng dẫn, lời khuyên.', [
      '日本語[にほんご] が 上手[じょうず] に なりたい ん です が、 どう すれば いい です か。|Tôi muốn giỏi tiếng Nhật, nên làm thế nào ạ?',
      'だれ に 聞[き]けば いい です か。|Nên hỏi ai thì được ạ?',
    ]],
    ['N なら、 〜', 'Nếu là N thì ~', 'Đưa thông tin/gợi ý dựa trên chủ đề người kia vừa nói.', [
      '日本語[にほんご] の アプリ なら、 これ が いい です よ。|Nếu là app tiếng Nhật thì cái này tốt đấy.',
      'パソコン を 買[か]う なら、 秋葉原[あきはばら] が 安[やす]い です。|Nếu mua máy tính thì Akihabara rẻ.',
    ]],
    ['〜 ば 〜 ほど', 'Càng ~ càng ~', 'Lặp lại cùng một từ.', [
      '練習[れんしゅう]すれば する ほど、 上手[じょうず] に なります。|Càng luyện tập càng giỏi.',
      'コード は 短[みじか]ければ 短[みじか]い ほど いい です。|Code càng ngắn càng tốt.',
    ]],
  ],
  d: [
    'グエン|佐藤[さとう]さん、 聞[き]く 力[ちから] を 上[あ]げたい ん です が、 どう すれば いい です か。|Chị Sato, tôi muốn nâng khả năng nghe, nên làm thế nào ạ?',
    '佐藤|毎日[まいにち] 少[すこ]し ずつ 聞[き]けば、 だんだん 分[わ]かる よう に なります よ。|Nếu mỗi ngày nghe một chút thì dần dần sẽ hiểu được.',
    'グエン|何[なに] を 聞[き]けば いい です か。|Nên nghe gì ạ?',
    '佐藤|ニュース なら、 NHK の 「やさしい ことば」 の ニュース が いい と 思[おも]います。|Nếu là tin tức thì tôi nghĩ tin tức "từ ngữ dễ" của NHK là được.',
    'グエン|なるほど。 聞[き]けば 聞[き]く ほど 慣[な]れます ね。|Ra vậy. Càng nghe càng quen nhỉ.',
  ],
});

L({
  n: 36, t: '話[はな]せる よう に なりました', vt: 'Để... / Trở nên có thể... / Cố gắng...',
  goal: 'nói mục đích, sự tiến bộ, và thói quen mình đang cố giữ.',
  scene: 'Ba tháng sau, trưởng phòng nhận xét về sự tiến bộ.',
  v: `
届[とど]きます|(đồ) được gửi đến|giới
慣[な]れます|quen|quán
太[ふと]ります|béo lên|thái
痩[や]せます|gầy đi|sấu
貯[た]めます|tiết kiệm (tiền)|trữ
遅刻[ちこく]します|đi muộn|trì khắc
早退[そうたい]します|về sớm|tảo thoái
必[かなら]ず|nhất định|tất
絶対[ぜったい]に|tuyệt đối|tuyệt đối
できるだけ|cố hết mức có thể|
健康[けんこう]|sức khỏe|kiện khang
敬語[けいご]|kính ngữ|kính ngữ
ほとんど|hầu như|
〜ように|để ~|`,
  g: [
    ['V る(khả năng)／V ない ように、 〜', 'Để (có thể / không) ~', 'Mục đích với động từ không ý chí (thể khả năng, 分かる, 見える...) hoặc phủ định.', [
      'お客様[きゃくさま] に 分[わ]かる ように、 図[ず] を 使[つか]って 説明[せつめい]します。|Tôi dùng hình vẽ giải thích để khách hàng hiểu.',
      '忘[わす]れない ように、 メモ して おきます。|Tôi ghi chú lại để không quên.',
    ]],
    ['V る ように なります', 'Trở nên có thể V (dần dần)', 'Thay đổi về khả năng hoặc thói quen. Phủ định: 〜なく なりました.', [
      '日本語[にほんご] で 電話[でんわ] が できる ように なりました。|Tôi đã có thể gọi điện bằng tiếng Nhật.',
      '毎朝[まいあさ] 早[はや]く 起[お]きる ように なりました。|Tôi đã quen dậy sớm mỗi sáng.',
    ]],
    ['V る／V ない ように します', 'Cố gắng (không) V (thành thói quen)', 'Nhờ vả lịch sự: 〜ように して ください.', [
      '毎日[まいにち] 必[かなら]ず 単語[たんご] を 復習[ふくしゅう]する ように して います。|Tôi luôn cố gắng ôn từ vựng mỗi ngày.',
      '会議[かいぎ] に 遅[おく]れない ように して ください。|Hãy cố đừng đến họp muộn.',
    ]],
  ],
  d: [
    '田中|グエンさん、 最近[さいきん] 日本語[にほんご] で 報告[ほうこく] できる よう に なりました ね。|Anh Nguyễn, dạo này anh đã báo cáo được bằng tiếng Nhật rồi nhỉ.',
    'グエン|ありがとう ございます。 毎日[まいにち] 三十分[さんじゅっぷん] 話[はな]す 練習[れんしゅう] を する よう に して います。|Cảm ơn anh. Tôi cố gắng mỗi ngày luyện nói 30 phút.',
    '田中|お客様[きゃくさま] との 会議[かいぎ] でも 話[はな]せる よう に、 敬語[けいご] も 練習[れんしゅう]しましょう。|Để nói được cả trong họp với khách, hãy luyện cả kính ngữ nhé.',
    'グエン|はい。 間違[まちが]えない よう に、 頑張[がんば]ります。|Vâng. Tôi sẽ cố gắng để không nói sai.',
  ],
});

L({
  n: 37, t: '部長[ぶちょう] に 褒[ほ]められました', vt: 'Thể bị động',
  goal: 'nói mình được/bị ai làm gì; nói về sản phẩm, sự kiện ở thể bị động.',
  scene: 'Sau buổi demo thành công.',
  v: `
褒[ほ]めます|khen|bao
叱[しか]ります|mắng|sất
誘[さそ]います|mời, rủ|dụ
頼[たの]みます|nhờ|lại
注意[ちゅうい]します|nhắc nhở|chú ý
踏[ふ]みます|giẫm|đạp
壊[こわ]します|làm hỏng|hoại
開発[かいはつ]します|phát triển|khai phát
発明[はつめい]します|phát minh|phát minh
翻訳[ほんやく]します|dịch|phiên dịch
輸出[ゆしゅつ]します|xuất khẩu|thâu xuất
世界中[せかいじゅう]|khắp thế giới|thế giới trung
〜に よって|bởi ~ (tác giả, người phát minh)|`,
  g: [
    ['Thể bị động', 'Bị / được ~', 'Nhóm I: âm trước ます đổi sang hàng あ + れます (書かれます, 言われます). Nhóm II: bỏ ます + られます. Nhóm III: されます, 来[こ]られます.', [
      '褒[ほ]めます → 褒[ほ]められます、 叱[しか]ります → 叱[しか]られます|khen → được khen, mắng → bị mắng',
      '頼[たの]みます → 頼[たの]まれます、 します → されます|nhờ → được nhờ, làm → được làm',
    ]],
    ['N1(tôi) は N2 に V(bị động)', 'Tôi bị/được N2 V', '', [
      'わたし は 部長[ぶちょう] に 褒[ほ]められました。|Tôi được trưởng phòng khen.',
      'わたし は お客様[きゃくさま] に 急[きゅう]な 修正[しゅうせい] を 頼[たの]まれました。|Tôi bị khách hàng nhờ sửa gấp.',
    ]],
    ['N1 は N2 に N3 を V(bị động)', 'N1 bị N2 V (đồ của N1)', 'Thường mang nghĩa phiền toái.', [
      '電車[でんしゃ] で 足[あし] を 踏[ふ]まれました。|Tôi bị giẫm vào chân trên tàu.',
      '弟[おとうと] に パソコン を 壊[こわ]されました。|Tôi bị em trai làm hỏng máy tính.',
    ]],
    ['N(vật/sự kiện) が／は V(bị động)', 'N được V (không quan trọng ai làm)', 'Dùng trong tin tức, giới thiệu sản phẩm. Người sáng tạo: 〜に よって.', [
      'この アプリ は 世界中[せかいじゅう] で 使[つか]われて います。|App này được dùng khắp thế giới.',
      'Python は グイド・ヴァンロッサム に よって 作[つく]られました。|Python được tạo ra bởi Guido van Rossum.',
    ]],
  ],
  d: [
    '鈴木|グエンさん、 今日[きょう] の デモ、 どう でした か。|Anh Nguyễn, buổi demo hôm nay thế nào?',
    'グエン|お客様[きゃくさま] に 「分[わ]かりやすい」 と 言[い]われました。|Tôi được khách hàng nói là "dễ hiểu".',
    '鈴木|すごい！|Giỏi quá!',
    'グエン|それに、 部長[ぶちょう] に も 褒[ほ]められました。 でも、 次[つぎ]の 機能[きのう] も 来週[らいしゅう] までに 頼[たの]まれました……。|Hơn nữa tôi còn được trưởng phòng khen. Nhưng cũng bị nhờ làm chức năng tiếp theo trước tuần sau...',
    '鈴木|ははは、 期待[きたい]されて います ね。|Hahaha, anh được kỳ vọng đấy.',
  ],
});

L({
  n: 38, t: 'コード を 書[か]く の が 好[す]き です', vt: 'Danh từ hóa động từ với の',
  goal: 'nói thích/giỏi làm gì, quên làm gì, nhấn mạnh điều quan trọng.',
  scene: 'Nói chuyện sở thích với đồng nghiệp mới.',
  v: `
育[そだ]てます|nuôi dạy, trồng|dục
運[はこ]びます|vận chuyển|vận
亡[な]くなります|mất (qua đời)|vong
入院[にゅういん]します|nhập viện|nhập viện
退院[たいいん]します|ra viện|thoái viện
電源[でんげん]を 入[い]れます|bật nguồn|điện nguyên
電源[でんげん]を 切[き]ります|tắt nguồn|điện nguyên
掛[か]けます|khóa (cửa)|quải
気持[きも]ちが いい|dễ chịu|khí trì
気持[きも]ちが 悪[わる]い|khó chịu|khí trì
大[おお]きな|to lớn|đại
小[ちい]さな|nhỏ bé|tiểu
〜の は 〜です|việc ~ là ~|
〜の を 忘[わす]れました|quên làm ~|vong`,
  g: [
    ['V る の は adj です', 'Việc V thì (adj)', 'の biến động từ thành danh từ.', [
      '毎朝[まいあさ] 早[はや]く 起[お]きる の は 大変[たいへん] です。|Việc dậy sớm mỗi sáng thật vất vả.',
      '日本語[にほんご] で 冗談[じょうだん] を 言[い]う の は 難[むずか]しい です。|Nói đùa bằng tiếng Nhật thật khó.',
    ]],
    ['V る の が 好[す]き／上手[じょうず]／早[はや]い です', 'Thích / giỏi / nhanh (làm) V', '', [
      'わたし は コード を 書[か]く の が 好[す]き です。|Tôi thích viết code.',
      '佐藤[さとう]さん は 説明[せつめい]する の が 上手[じょうず] です。|Chị Sato giải thích giỏi.',
    ]],
    ['V る の を 忘[わす]れました／知[し]って います か', 'Quên V / Có biết việc ~ không', '', [
      'ログアウト する の を 忘[わす]れました。|Tôi quên đăng xuất.',
      '佐藤[さとう]さん が 来月[らいげつ] 結婚[けっこん]する の を 知[し]って います か。|Anh có biết chị Sato tháng sau kết hôn không?',
    ]],
    ['V た の は N です', 'Cái/lúc/nơi mà ~ là N (nhấn mạnh)', 'Đưa thông tin quan trọng nhất ra cuối câu.', [
      '初[はじ]めて 日本[にほん] に 来[き]た の は 去年[きょねん] の 四月[しがつ] です。|Lần đầu tôi đến Nhật là tháng 4 năm ngoái.',
      'この バグ を 見[み]つけた の は 鈴木[すずき]さん です。|Người tìm ra con bug này là anh Suzuki.',
    ]],
  ],
  d: [
    '鈴木|グエンさん は 休[やす]み の 日[ひ] に 何[なに] を する の が 好[す]き です か。|Anh Nguyễn ngày nghỉ thích làm gì?',
    'グエン|料理[りょうり] を 作[つく]る の が 好[す]き です。 ベトナム の フォー を 作[つく]る の が 得意[とくい] です よ。|Tôi thích nấu ăn. Tôi giỏi nấu phở Việt Nam lắm đấy.',
    '鈴木|へえ、 食[た]べて みたい です。|Ồ, tôi muốn ăn thử.',
    'グエン|じゃ、 今度[こんど] 持[も]って きます。 あ、 今日[きょう] の 日報[にっぽう] を 出[だ]す の を 忘[わす]れて いました！|Vậy lần sau tôi mang đến. À, tôi quên nộp báo cáo ngày hôm nay!',
  ],
});

L({
  n: 39, t: '遅[おく]れて、 すみません', vt: 'Nguyên nhân & lý do',
  goal: 'xin lỗi kèm lý do, nói cảm xúc vì chuyện gì, nêu lý do lịch sự.',
  scene: 'Nguyễn đến muộn vì tàu chậm.',
  v: `
答[こた]えます|trả lời|đáp
倒[たお]れます|đổ, ngã|đảo
焼[や]けます|cháy; nướng|thiêu
通[とお]ります|đi qua|thông
死[し]にます|chết|tử
びっくりします|giật mình|
がっかりします|thất vọng|
安心[あんしん]します|yên tâm|an tâm
遅刻[ちこく]します|đi muộn|trì khắc
地震[じしん]|động đất|địa chấn
事故[じこ]|tai nạn|sự cố
遅延[ちえん]|chậm trễ (tàu)|trì diên
恥[は]ずかしい|xấu hổ|sỉ
寂[さび]しい|buồn, cô đơn|tịch
〜ので|vì ~ (lịch sự)|`,
  g: [
    ['V て／V なくて／adj くて／な-adj で、 〜', 'Vì ~ nên (cảm xúc, tình trạng)', 'Vế sau thường là cảm xúc hoặc trạng thái không có ý chí.', [
      'ニュース を 聞[き]いて、 びっくりしました。|Nghe tin, tôi giật mình.',
      '家族[かぞく] に 会[あ]えなくて、 寂[さび]しい です。|Không gặp được gia đình nên tôi buồn.',
    ]],
    ['N で、 〜', 'Vì N (sự cố, thiên tai...)', '', [
      '事故[じこ] で 電車[でんしゃ] が 止[と]まりました。|Tàu dừng vì tai nạn.',
      '台風[たいふう] で 会議[かいぎ] が 中止[ちゅうし] に なりました。|Cuộc họp bị hủy vì bão.',
    ]],
    ['(thể thông thường) ので、 〜', 'Vì ~ nên ~ (lịch sự, khách quan)', 'Lịch sự hơn から; hay dùng khi xin phép. な-adj/N: 〜なので.', [
      '電車[でんしゃ] が 遅[おく]れた ので、 遅刻[ちこく]しました。 申[もう]し訳[わけ]ありません。|Vì tàu chậm nên tôi đến muộn. Tôi thành thật xin lỗi.',
      '用事[ようじ] が ある ので、 お先[さき]に 失礼[しつれい]します。|Vì có việc nên tôi xin phép về trước.',
    ]],
  ],
  d: [
    'グエン|おはよう ございます。 遅[おく]れて、 申[もう]し訳[わけ]ありません。|Chào buổi sáng. Tôi xin lỗi vì đến muộn.',
    '田中|どう した ん です か。|Có chuyện gì vậy?',
    'グエン|人身事故[じんしんじこ] で 電車[でんしゃ] が 止[と]まって しまった ので……。 遅延[ちえん] 証明書[しょうめいしょ] を もらって きました。|Tàu bị dừng do tai nạn... Tôi đã lấy giấy chứng nhận tàu chậm.',
    '田中|そう です か。 大変[たいへん] でした ね。 連絡[れんらく] が なくて、 ちょっと 心配[しんぱい]しました よ。|Vậy à. Vất vả nhỉ. Không thấy anh liên lạc nên tôi hơi lo đấy.',
    'グエン|すみません。 次[つぎ] から は 必[かなら]ず チャット で 連絡[れんらく]します。|Xin lỗi anh. Lần sau tôi nhất định sẽ báo qua chat.',
  ],
});

L({
  n: 40, t: '動[うご]く か どう か 確認[かくにん]して みます', vt: 'Câu hỏi lồng & làm thử',
  goal: 'nói "không biết có... hay không", "xem thử".',
  scene: 'Kiểm tra bản sửa lỗi trước khi release.',
  v: `
数[かぞ]えます|đếm|số
測[はか]ります|đo|trắc
確[たし]かめます|xác minh|xác
合[あ]います|vừa, khớp|hợp
出発[しゅっぱつ]します|xuất phát|xuất phát
到着[とうちゃく]します|đến nơi|đáo trước
動作[どうさ]|hoạt động, vận hành|động tác
結果[けっか]|kết quả|kết quả
重[おも]さ|độ nặng|trọng
長[なが]さ|độ dài|trường
大[おお]きさ|độ lớn|đại
〜か どうか|có ~ hay không|
〜て みます|thử ~|`,
  g: [
    ['Từ để hỏi + (thể thông thường) か、 〜', 'Lồng câu hỏi có từ để hỏi', 'な-adj/N: bỏ だ.', [
      '原因[げんいん] が 何[なん] か、 まだ 分[わ]かりません。|Vẫn chưa biết nguyên nhân là gì.',
      '会議[かいぎ] が 何時[なんじ] に 終[お]わる か、 教[おし]えて ください。|Hãy cho tôi biết cuộc họp kết thúc lúc mấy giờ.',
    ]],
    ['(thể thông thường) か どう か、 〜', 'Có ~ hay không', 'Lồng câu hỏi có/không.', [
      '修正[しゅうせい] が 正[ただ]しい か どう か、 確認[かくにん]して ください。|Hãy kiểm tra xem bản sửa có đúng hay không.',
      '明日[あした] 来[こ]られる か どう か、 まだ 分[わ]かりません。|Mai tôi chưa biết có đến được hay không.',
    ]],
    ['V て みます', 'Thử V', '', [
      'もう 一度[いちど] 再起動[さいきどう]して みます。|Tôi thử khởi động lại một lần nữa.',
      'この ラーメン、 食[た]べて みて ください。|Anh ăn thử ramen này đi.',
    ]],
    ['い-adj (bỏ い) さ', 'Biến tính từ thành danh từ (độ ~)', '高い→高さ, 長い→長さ, 大切な→大切さ.', [
      'この 箱[はこ] の 重[おも]さ は どのくらい です か。|Hộp này nặng khoảng bao nhiêu?',
      '日本[にほん] に 来[き]て、 家族[かぞく] の 大切[たいせつ]さ が 分[わ]かりました。|Sang Nhật tôi mới hiểu sự quý giá của gia đình.',
    ]],
  ],
  d: [
    '佐藤|グエンさん、 昨日[きのう] の バグ は 直[なお]りました か。|Anh Nguyễn, bug hôm qua sửa xong chưa?',
    'グエン|修正[しゅうせい]は しました が、 ちゃんと 動[うご]く か どう か、 まだ 確認[かくにん]して いません。|Tôi đã sửa nhưng chưa kiểm tra xem có chạy đúng hay không.',
    '佐藤|じゃ、 テスト 環境[かんきょう] で 試[ため]して みて ください。|Vậy anh thử trên môi trường test đi.',
    'グエン|はい。 どの データ で テスト すれば いい か、 教[おし]えて いただけませんか。|Vâng. Chị chỉ giúp tôi nên test bằng dữ liệu nào được không ạ?',
    '佐藤|先週[せんしゅう] の お客様[きゃくさま] の データ を 使[つか]って みて ください。|Thử dùng dữ liệu khách hàng tuần trước xem.',
  ],
});

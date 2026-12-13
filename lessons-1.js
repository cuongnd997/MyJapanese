// Bài 1–10. Nội dung tự biên soạn theo trình tự ngữ pháp sơ cấp (tham chiếu Minna no Nihongo).
// Quy ước: các từ trong câu cách nhau 1 dấu cách (trợ từ tách riêng); kanji ghi cách đọc: 会社[かいしゃ].

L({
  n: 1, t: 'はじめまして', vt: 'Chào hỏi & tự giới thiệu',
  goal: 'nói tên, quốc tịch, nghề nghiệp và công ty của mình.',
  scene: 'Ngày đầu đi làm, Nguyễn chào trưởng phòng Tanaka.',
  v: `
私[わたし]|tôi|tư
あなた|bạn, anh, chị (ít dùng trực tiếp)|
あの人[ひと]|người kia|nhân
〜さん|anh/chị ~ (gọi người khác)|
〜人[じん]|người nước ~|nhân
会社員[かいしゃいん]|nhân viên công ty|hội xã viên
社員[しゃいん]|nhân viên (của công ty ~)|xã viên
エンジニア|kỹ sư|
学生[がくせい]|sinh viên|học sinh
先生[せんせい]|giáo viên|tiên sinh
医者[いしゃ]|bác sĩ|y giả
部長[ぶちょう]|trưởng phòng|bộ trưởng
だれ|ai|
何歳[なんさい]|mấy tuổi|hà tuế
はい|vâng, có|
いいえ|không|
ベトナム|Việt Nam|
日本[にほん]|Nhật Bản|nhật bản
はじめまして|rất vui được gặp (lần đầu)|
どうぞ よろしく お願[ねが]いします|rất mong được giúp đỡ|`,
  g: [
    ['N1 は N2 です', 'N1 là N2', 'は (đọc là "wa") đánh dấu chủ đề của câu. です làm câu trở nên lịch sự.', [
      'わたし は グエン です。|Tôi là Nguyễn.',
      '田中[たなか]さん は 部長[ぶちょう] です。|Anh Tanaka là trưởng phòng.',
    ]],
    ['N1 は N2 じゃ ありません', 'N1 không phải là N2', 'Phủ định của です. Khi viết trang trọng dùng では ありません.', [
      'わたし は 学生[がくせい] じゃ ありません。|Tôi không phải là sinh viên.',
      '鈴木[すずき]さん は 医者[いしゃ] じゃ ありません。|Anh Suzuki không phải là bác sĩ.',
    ]],
    ['〜 か', 'Câu hỏi có/không', 'Thêm か vào cuối câu để hỏi; không cần dấu "?". Trả lời bằng はい hoặc いいえ.', [
      'グエンさん は エンジニア です か。|Anh Nguyễn là kỹ sư phải không?',
      'はい、 エンジニア です。|Vâng, tôi là kỹ sư.',
    ]],
    ['N も', 'N cũng ~', 'も thay cho は khi muốn nói "cũng giống như vậy".', [
      '佐藤[さとう]さん も エンジニア です。|Chị Sato cũng là kỹ sư.',
      'わたし も ベトナム人[じん] です。|Tôi cũng là người Việt Nam.',
    ]],
    ['N1 の N2', 'N2 thuộc N1', 'の nối hai danh từ; ở đây N1 là tổ chức mà N2 thuộc về.', [
      'わたし は サクラシステム の 社員[しゃいん] です。|Tôi là nhân viên của Sakura System.',
      'あの人[ひと] は だれ です か。|Người kia là ai vậy?',
    ]],
  ],
  d: [
    '田中|はじめまして。 田中[たなか] です。|Rất vui được gặp. Tôi là Tanaka.',
    'グエン|はじめまして。 グエン です。 ベトナム から 来[き]ました。|Rất vui được gặp anh. Tôi là Nguyễn, đến từ Việt Nam.',
    '田中|グエンさん は エンジニア です か。|Anh Nguyễn là kỹ sư à?',
    'グエン|はい、 エンジニア です。 どうぞ よろしく お願[ねが]いします。|Vâng, tôi là kỹ sư. Rất mong được anh giúp đỡ.',
    '田中|こちら こそ、 よろしく お願[ねが]いします。|Tôi cũng vậy, rất mong được làm việc cùng anh.',
  ],
});

L({
  n: 2, t: 'これ は 何[なん] です か', vt: 'Đồ vật quanh mình',
  goal: 'hỏi và nói đồ vật này/đó/kia là gì, của ai.',
  scene: 'Nguyễn mang quà từ Việt Nam tặng chị Sato.',
  v: `
これ|cái này (gần tôi)|
それ|cái đó (gần bạn)|
あれ|cái kia (xa cả hai)|
この 〜|~ này|
その 〜|~ đó|
あの 〜|~ kia|
本[ほん]|sách|bản
辞書[じしょ]|từ điển|từ thư
名刺[めいし]|danh thiếp|danh thích
ノート|vở|
パソコン|máy tính|
傘[かさ]|ô, dù|tản
かばん|cặp, túi|
鍵[かぎ]|chìa khóa|
お菓子[かし]|bánh kẹo|quả tử
コーヒー|cà phê|
何[なん]|cái gì|hà
そう|đúng vậy|
違[ちが]います|không phải, sai rồi|vi
あのう|à... (mở lời ngập ngừng)|
どうも ありがとう ございます|cảm ơn rất nhiều|`,
  g: [
    ['これ／それ／あれ は N です', 'Cái này/đó/kia là N', 'これ: vật gần người nói; それ: gần người nghe; あれ: xa cả hai người.', [
      'これ は 名刺[めいし] です。|Đây là danh thiếp.',
      'それ は わたし の パソコン です。|Đó là máy tính của tôi.',
    ]],
    ['この／その／あの N', 'N này/đó/kia', 'Khác với これ・それ・あれ, nhóm này luôn đứng trước danh từ.', [
      'この 傘[かさ] は 佐藤[さとう]さん の です。|Cái ô này là của chị Sato.',
      'あの かばん は だれ の です か。|Cái cặp kia là của ai?',
    ]],
    ['そう です／違[ちが]います', 'Đúng vậy / Không phải', 'Cách trả lời nhanh cho câu hỏi "N です か".', [
      'はい、 そう です。|Vâng, đúng vậy.',
      'いいえ、 違[ちが]います。 わたし の じゃ ありません。|Không, không phải. Không phải của tôi.',
    ]],
    ['S1 か、 S2 か', 'S1 hay S2?', 'Câu hỏi lựa chọn. Trả lời bằng chính lựa chọn, không dùng はい／いいえ.', [
      'これ は ペン です か、 鉛筆[えんぴつ] です か。|Đây là bút bi hay bút chì?',
      'それ は コーヒー です か、 お茶[ちゃ] です か。|Đó là cà phê hay trà?',
    ]],
    ['N1 の N2 (nội dung / sở hữu)', 'N2 về N1 / N2 của N1', 'の còn chỉ nội dung (sách về ~) và sở hữu (của ai).', [
      'これ は コンピューター の 本[ほん] です。|Đây là sách về máy tính.',
      'この 鍵[かぎ] は 会議室[かいぎしつ] の 鍵[かぎ] です。|Chìa khóa này là chìa khóa phòng họp.',
    ]],
  ],
  d: [
    'グエン|あのう、 これ、 ベトナム の コーヒー です。 どうぞ。|À... đây là cà phê Việt Nam. Chị nhận nhé.',
    '佐藤|わあ、 どうも ありがとう ございます。|Ồ, cảm ơn anh nhiều.',
    '佐藤|それ は 何[なん] です か。|Còn cái đó là gì vậy?',
    'グエン|これ です か。 ベトナム の お菓子[かし] です。|Cái này ạ? Là bánh kẹo Việt Nam.',
    '佐藤|そう です か。 チーム の みんな の です か。|Vậy à. Là cho cả team à?',
    'グエン|はい、 そう です。|Vâng, đúng vậy.',
  ],
});

L({
  n: 3, t: 'ここ は 会議室[かいぎしつ] です', vt: 'Địa điểm & giá cả',
  goal: 'hỏi đường trong văn phòng, hỏi giá đồ.',
  scene: 'Khách hàng Yamamoto đến công ty và hỏi Nguyễn.',
  v: `
ここ|chỗ này|
そこ|chỗ đó|
あそこ|chỗ kia|
どこ|ở đâu|
こちら|phía này (lịch sự của ここ)|
そちら|phía đó (lịch sự)|
あちら|phía kia (lịch sự)|
どちら|phía nào, ở đâu (lịch sự)|
会議室[かいぎしつ]|phòng họp|hội nghị thất
事務所[じむしょ]|văn phòng|sự vụ sở
受付[うけつけ]|quầy lễ tân|thụ phó
食堂[しょくどう]|nhà ăn|thực đường
トイレ|nhà vệ sinh|
エレベーター|thang máy|
〜階[かい]|tầng ~|giai
国[くに]|đất nước|quốc
会社[かいしゃ]|công ty|hội xã
いくら|bao nhiêu tiền|
〜円[えん]|~ yên|viên
百[ひゃく]|một trăm|bách
千[せん]|một nghìn|thiên`,
  g: [
    ['ここ／そこ／あそこ は N です', 'Chỗ này/đó/kia là N', 'Dùng để giới thiệu địa điểm.', [
      'ここ は 会議室[かいぎしつ] です。|Đây là phòng họp.',
      'あそこ は 食堂[しょくどう] です。|Chỗ kia là nhà ăn.',
    ]],
    ['N は (địa điểm) です', 'N ở (địa điểm)', 'Hỏi vị trí: N は どこ です か.', [
      'トイレ は あそこ です。|Nhà vệ sinh ở đằng kia.',
      '部長[ぶちょう] は 会議室[かいぎしつ] です。|Trưởng phòng đang ở phòng họp.',
    ]],
    ['どちら', 'ở đâu / công ty nào / nước nào (lịch sự)', 'こちら・そちら・あちら・どちら là dạng lịch sự của ここ・そこ・あそこ・どこ — dùng với khách hàng, cấp trên.', [
      'エレベーター は どちら です か。|Thang máy ở phía nào ạ?',
      '会社[かいしゃ] は どちら です か。|Anh làm ở công ty nào ạ?',
    ]],
    ['N1 の N2 (xuất xứ)', 'N2 của (sản xuất tại) N1', 'Hỏi: どこ の N です か.', [
      'これ は 日本[にほん] の パソコン です。|Đây là máy tính của Nhật.',
      'その コーヒー は どこ の です か。|Cà phê đó là của nước nào?',
    ]],
    ['いくら です か', 'Bao nhiêu tiền?', 'Số đếm + 円. Lưu ý: 三百 đọc là さんびゃく.', [
      'この お弁当[べんとう] は いくら です か。|Hộp cơm này bao nhiêu tiền?',
      '五百[ごひゃく]円[えん] です。|500 yên.',
    ]],
  ],
  d: [
    '山本|すみません。 会議室[かいぎしつ] は どこ です か。|Xin lỗi, phòng họp ở đâu ạ?',
    'グエン|会議室[かいぎしつ] は 五階[ごかい] です。|Phòng họp ở tầng 5 ạ.',
    '山本|エレベーター は どちら です か。|Thang máy ở phía nào ạ?',
    'グエン|あちら です。 どうぞ こちら へ。|Ở phía kia ạ. Mời anh đi lối này.',
    '山本|どうも ありがとう ございます。|Cảm ơn anh nhiều.',
  ],
});

L({
  n: 4, t: '今[いま] 何時[なんじ] です か', vt: 'Thời gian & động từ ます',
  goal: 'nói giờ giấc, lịch làm việc, việc đã làm / chưa làm.',
  scene: 'Chị Sato hỏi Nguyễn về lịch họp và thói quen buổi sáng.',
  v: `
起[お]きます|thức dậy|khởi
寝[ね]ます|ngủ|tẩm
働[はたら]きます|làm việc|động
休[やす]みます|nghỉ|hưu
勉強[べんきょう]します|học|miễn cưỡng
始[はじ]まります|(cái gì đó) bắt đầu|thủy
終[お]わります|kết thúc|chung
今[いま]|bây giờ|kim
〜時[じ]|~ giờ|thời
〜分[ふん]|~ phút|phân
半[はん]|rưỡi|bán
午前[ごぜん]|buổi sáng (AM)|ngọ tiền
午後[ごご]|buổi chiều (PM)|ngọ hậu
毎朝[まいあさ]|mỗi sáng|mỗi triều
毎日[まいにち]|mỗi ngày|mỗi nhật
昨日[きのう]|hôm qua|tạc nhật
明日[あした]|ngày mai|minh nhật
会議[かいぎ]|cuộc họp|hội nghị
〜から|từ ~|
〜まで|đến ~|`,
  g: [
    ['今[いま] 〜時[じ] 〜分[ふん] です', 'Bây giờ là ~ giờ ~ phút', 'Lưu ý đọc: 4時 よじ, 7時 しちじ, 9時 くじ; 1分 いっぷん, 3分 さんぷん, 10分 じゅっぷん.', [
      '今[いま] 九時[くじ] 半[はん] です。|Bây giờ là 9 giờ rưỡi.',
      '今[いま] 何時[なんじ] です か。|Bây giờ là mấy giờ?',
    ]],
    ['V ます／ません／ました／ませんでした', 'Bốn thể lịch sự của động từ', 'ます: hiện tại/tương lai; ません: không; ました: đã; ませんでした: đã không.', [
      '昨日[きのう] 十一時[じゅういちじ] に 寝[ね]ました。|Hôm qua tôi ngủ lúc 11 giờ.',
      '土曜日[どようび] は 働[はたら]きません。|Thứ Bảy tôi không làm việc.',
    ]],
    ['N(thời điểm) に V', 'Làm V vào lúc N', 'Dùng に với giờ, ngày, tháng cụ thể. Không dùng に với 今日, 明日, 毎日, 今...', [
      '会議[かいぎ] は 十時[じゅうじ] に 始[はじ]まります。|Cuộc họp bắt đầu lúc 10 giờ.',
      '毎朝[まいあさ] 六時[ろくじ] に 起[お]きます。|Mỗi sáng tôi dậy lúc 6 giờ.',
    ]],
    ['N1 から N2 まで', 'Từ N1 đến N2', 'Dùng cho cả thời gian và địa điểm.', [
      '仕事[しごと] は 九時[くじ] から 六時[ろくじ] まで です。|Công việc từ 9 giờ đến 6 giờ.',
      '月曜日[げつようび] から 金曜日[きんようび] まで 働[はたら]きます。|Tôi làm việc từ thứ Hai đến thứ Sáu.',
    ]],
    ['〜 ね', '~ nhỉ / ~ nhé', 'Đặt cuối câu khi muốn người nghe đồng tình hoặc xác nhận lại.', [
      '会議[かいぎ] は 三時[さんじ] から です ね。|Cuộc họp từ 3 giờ nhỉ.',
      '毎日[まいにち] 勉強[べんきょう]します ね。|Ngày nào anh cũng học nhỉ.',
    ]],
  ],
  d: [
    '佐藤|グエンさん、 明日[あした] の 会議[かいぎ] は 何時[なんじ] から です か。|Anh Nguyễn, cuộc họp ngày mai bắt đầu từ mấy giờ?',
    'グエン|十時[じゅうじ] から 十一時[じゅういちじ] まで です。|Từ 10 giờ đến 11 giờ ạ.',
    '佐藤|十時[じゅうじ] から です ね。 グエンさん は 毎朝[まいあさ] 何時[なんじ] に 起[お]きます か。|Từ 10 giờ nhỉ. Anh Nguyễn mỗi sáng dậy lúc mấy giờ?',
    'グエン|六時[ろくじ] に 起[お]きます。 毎朝[まいあさ] 一時間[いちじかん] 日本語[にほんご] を 勉強[べんきょう]します。|Tôi dậy lúc 6 giờ. Mỗi sáng tôi học tiếng Nhật 1 tiếng.',
    '佐藤|すごい です ね。|Giỏi quá nhỉ.',
  ],
});

L({
  n: 5, t: '大阪[おおさか] へ 行[い]きます', vt: 'Đi lại & di chuyển',
  goal: 'nói đi đâu, khi nào, bằng phương tiện gì, với ai.',
  scene: 'Trưởng phòng thông báo chuyến công tác Osaka.',
  v: `
行[い]きます|đi|hành
来[き]ます|đến|lai
帰[かえ]ります|về|quy
駅[えき]|nhà ga|dịch
空港[くうこう]|sân bay|không cảng
電車[でんしゃ]|tàu điện|điện xa
地下鉄[ちかてつ]|tàu điện ngầm|địa hạ thiết
新幹線[しんかんせん]|tàu cao tốc Shinkansen|tân cán tuyến
バス|xe buýt|
タクシー|taxi|
歩[ある]いて|đi bộ|bộ
友達[ともだち]|bạn bè|hữu đạt
家族[かぞく]|gia đình|gia tộc
一人[ひとり]で|một mình|nhất nhân
先週[せんしゅう]|tuần trước|tiên chu
来週[らいしゅう]|tuần sau|lai chu
来年[らいねん]|năm sau|lai niên
出張[しゅっちょう]|đi công tác|xuất trương
いつ|khi nào|`,
  g: [
    ['N(nơi) へ 行[い]きます／来[き]ます／帰[かえ]ります', 'Đi/đến/về N', 'へ đọc là "e", chỉ hướng di chuyển (có thể thay bằng に).', [
      '来週[らいしゅう] 大阪[おおさか] へ 行[い]きます。|Tuần sau tôi đi Osaka.',
      '来年[らいねん] ベトナム へ 帰[かえ]ります。|Năm sau tôi về Việt Nam.',
    ]],
    ['どこ (へ) も 行[い]きません', 'Không đi đâu cả', 'Từ để hỏi + も + phủ định = phủ định hoàn toàn (không đâu, không gì...).', [
      '日曜日[にちようび] どこ も 行[い]きませんでした。|Chủ nhật tôi không đi đâu cả.',
      '昨日[きのう] 何[なに] も 食[た]べませんでした。|Hôm qua tôi không ăn gì cả.',
    ]],
    ['N(phương tiện) で 行[い]きます', 'Đi bằng N', '"Đi bộ" là 歩[ある]いて, không dùng で.', [
      '会社[かいしゃ] へ 地下鉄[ちかてつ] で 来[き]ます。|Tôi đến công ty bằng tàu điện ngầm.',
      '駅[えき] から 歩[ある]いて 行[い]きます。|Từ ga tôi đi bộ.',
    ]],
    ['N(người) と V', 'Làm V cùng với N', 'Làm một mình: 一人[ひとり]で.', [
      '友達[ともだち] と 京都[きょうと] へ 行[い]きました。|Tôi đã đi Kyoto cùng bạn.',
      '一人[ひとり]で 日本[にほん] へ 来[き]ました。|Tôi đã đến Nhật một mình.',
    ]],
    ['いつ', 'Khi nào', 'Hỏi thời điểm; không đi kèm に.', [
      'いつ 日本[にほん] へ 来[き]ました か。|Anh đến Nhật khi nào?',
      '先月[せんげつ] 来[き]ました。|Tôi đến vào tháng trước.',
    ]],
    ['〜 よ', '~ đấy / ~ nhé (báo thông tin mới)', 'Đặt cuối câu khi cho người nghe biết điều họ chưa biết.', [
      '明日[あした] は 休[やす]み です よ。|Mai là ngày nghỉ đấy.',
      'この 電車[でんしゃ] は 空港[くうこう] へ 行[い]きます よ。|Tàu này đi sân bay đấy.',
    ]],
  ],
  d: [
    '田中|グエンさん、 来週[らいしゅう] 大阪[おおさか] へ 出張[しゅっちょう] です。|Anh Nguyễn, tuần sau chúng ta đi công tác Osaka.',
    'グエン|お客様[きゃくさま] の 会社[かいしゃ] です か。 何[なに] で 行[い]きます か。|Đến công ty khách hàng ạ? Mình đi bằng gì ạ?',
    '田中|新幹線[しんかんせん] で 行[い]きます。 佐藤[さとう]さん と 三人[さんにん] で 行[い]きます。|Đi bằng Shinkansen. Ba người, cùng với chị Sato.',
    'グエン|いつ 東京[とうきょう] へ 帰[かえ]ります か。|Khi nào mình về lại Tokyo ạ?',
    '田中|金曜日[きんようび] に 帰[かえ]ります よ。|Thứ Sáu về nhé.',
  ],
});

L({
  n: 6, t: '一緒[いっしょ]に 食[た]べませんか', vt: 'Hành động & rủ rê',
  goal: 'nói mình làm gì, ở đâu; rủ đồng nghiệp đi ăn.',
  scene: 'Giờ nghỉ trưa, chị Sato rủ Nguyễn đi ăn.',
  v: `
食[た]べます|ăn|thực
飲[の]みます|uống|ẩm
見[み]ます|xem, nhìn|kiến
聞[き]きます|nghe|văn
読[よ]みます|đọc|độc
書[か]きます|viết|thư
買[か]います|mua|mãi
撮[と]ります|chụp (ảnh)|toát
会[あ]います|gặp|hội
します|làm|
ご飯[はん]|cơm, bữa ăn|phạn
昼[ひる]ご飯[はん]|bữa trưa|trú phạn
お茶[ちゃ]|trà|trà
メール|email|
資料[しりょう]|tài liệu|tư liệu
写真[しゃしん]|ảnh|tả chân
週末[しゅうまつ]|cuối tuần|chu mạt
一緒[いっしょ]に|cùng nhau|nhất tự
いいです ね|hay đấy, được đấy|
分[わ]かりました|tôi hiểu rồi|phân`,
  g: [
    ['N を V', 'Làm V (tác động lên N)', 'を (đọc "o") đánh dấu tân ngữ của động từ.', [
      '毎朝[まいあさ] メール を 読[よ]みます。|Mỗi sáng tôi đọc email.',
      '昨日[きのう] 資料[しりょう] を 書[か]きました。|Hôm qua tôi đã viết tài liệu.',
    ]],
    ['N を します', 'Làm / chơi N', 'する đi với nhiều danh từ: thể thao, trò chơi, cuộc họp...', [
      '週末[しゅうまつ] サッカー を します。|Cuối tuần tôi chơi bóng đá.',
      '午後[ごご] 会議[かいぎ] を します。|Buổi chiều chúng ta họp.',
    ]],
    ['何[なに] を します か', 'Làm gì?', 'Hỏi về hoạt động.', [
      '日曜日[にちようび] 何[なに] を します か。|Chủ nhật anh làm gì?',
      '家[うち] で 映画[えいが] を 見[み]ます。|Tôi xem phim ở nhà.',
    ]],
    ['N(nơi) で V', 'Làm V tại N', 'で chỉ nơi hành động diễn ra (khác へ/に chỉ hướng đi tới).', [
      '食堂[しょくどう] で 昼[ひる]ご飯[はん] を 食[た]べます。|Tôi ăn trưa ở nhà ăn.',
      'コンビニ で お茶[ちゃ] を 買[か]いました。|Tôi đã mua trà ở cửa hàng tiện lợi.',
    ]],
    ['V ませんか', 'Cùng V không?', 'Lời mời lịch sự, tôn trọng ý người nghe.', [
      '一緒[いっしょ]に 昼[ひる]ご飯[はん] を 食[た]べませんか。|Cùng ăn trưa không?',
      '週末[しゅうまつ] 一緒[いっしょ]に 映画[えいが] を 見[み]ませんか。|Cuối tuần cùng đi xem phim không?',
    ]],
    ['V ましょう', 'Cùng V nào', 'Đề xuất hoặc đồng ý một lời mời.', [
      'じゃ、 十二時[じゅうにじ] に 行[い]きましょう。|Vậy 12 giờ mình đi nhé.',
      'ちょっと 休[やす]みましょう。|Nghỉ một chút nào.',
    ]],
  ],
  d: [
    '佐藤|グエンさん、 一緒[いっしょ]に 昼[ひる]ご飯[はん] を 食[た]べませんか。|Anh Nguyễn, cùng ăn trưa không?',
    'グエン|いいです ね。 どこ で 食[た]べます か。|Hay đấy. Mình ăn ở đâu ạ?',
    '佐藤|駅[えき] の 前[まえ] の ラーメン屋[や] で 食[た]べましょう。|Ăn ở quán ramen trước ga nhé.',
    'グエン|はい。 じゃ、 十二時[じゅうにじ] に 行[い]きましょう。|Vâng. Vậy 12 giờ mình đi nhé.',
    '佐藤|分[わ]かりました。|Ok.',
  ],
});

L({
  n: 7, t: 'もう 送[おく]りました か', vt: 'Công cụ, cho & nhận',
  goal: 'nói làm bằng gì, cho/nhận/mượn đồ, hỏi "đã làm chưa".',
  scene: 'Chị Sato kiểm tra việc gửi email cho khách.',
  v: `
切[き]ります|cắt|thiết
送[おく]ります|gửi|tống
あげます|cho, tặng|
もらいます|nhận|
貸[か]します|cho mượn|thải
借[か]ります|mượn|tá
教[おし]えます|dạy, chỉ cho|giáo
習[なら]います|học (từ ai đó)|tập
電話[でんわ]を かけます|gọi điện thoại|điện thoại
作[つく]ります|làm, tạo ra|tác
はし|đũa|
はさみ|kéo|
紙[かみ]|giấy|chỉ
プレゼント|quà|
お土産[みやげ]|quà đi xa về|thổ sản
〜語[ご]|tiếng ~|ngữ
英語[えいご]|tiếng Anh|anh ngữ
もう|đã ~ rồi|
まだ|chưa|
これから|từ bây giờ, sắp tới|`,
  g: [
    ['N(công cụ) で V', 'Làm V bằng N', 'で còn chỉ công cụ, phương tiện, ngôn ngữ.', [
      'はし で ご飯[はん] を 食[た]べます。|Ăn cơm bằng đũa.',
      'パソコン で 資料[しりょう] を 作[つく]ります。|Làm tài liệu bằng máy tính.',
    ]],
    ['「từ」 は 〜語[ご] で 何[なん] です か', '"Từ" trong tiếng ~ nói thế nào?', 'Câu hỏi cực kỳ hữu ích khi không biết từ.', [
      '「bug」 は 日本語[にほんご] で 何[なん] です か。|"Bug" tiếng Nhật là gì?',
      '「不具合[ふぐあい]」 です。|Là "fuguai".',
    ]],
    ['N(người) に あげます／貸[か]します／教[おし]えます', 'Cho / cho mượn / dạy N', 'に chỉ người nhận.', [
      '佐藤[さとう]さん に お土産[みやげ] を あげました。|Tôi đã tặng chị Sato quà.',
      '鈴木[すずき]さん に 傘[かさ] を 貸[か]しました。|Tôi đã cho anh Suzuki mượn ô.',
    ]],
    ['N(người) に／から もらいます／借[か]ります／習[なら]います', 'Nhận / mượn / học từ N', 'に hoặc から chỉ người cho.', [
      '部長[ぶちょう] に 資料[しりょう] を もらいました。|Tôi đã nhận tài liệu từ trưởng phòng.',
      '先生[せんせい] に 日本語[にほんご] を 習[なら]います。|Tôi học tiếng Nhật với giáo viên.',
    ]],
    ['もう V ました', 'Đã V rồi', 'Trả lời: はい、もう V ました ／ いいえ、まだ です.', [
      'もう 昼[ひる]ご飯[はん] を 食[た]べました か。|Anh đã ăn trưa chưa?',
      'いいえ、 まだ です。 これから 食[た]べます。|Chưa ạ. Bây giờ tôi đi ăn.',
    ]],
  ],
  d: [
    '佐藤|グエンさん、 もう 山本[やまもと]さん に メール を 送[おく]りました か。|Anh Nguyễn, anh đã gửi email cho anh Yamamoto chưa?',
    'グエン|いいえ、 まだ です。 すみません、 「estimate」 は 日本語[にほんご] で 何[なん] です か。|Chưa ạ. Xin lỗi, "estimate" tiếng Nhật là gì ạ?',
    '佐藤|「見積[みつ]もり」 です。|Là "mitsumori".',
    'グエン|あ、 分[わ]かりました。 これから 送[おく]ります。|À, tôi hiểu rồi. Tôi gửi ngay đây.',
    '佐藤|お願[ねが]いします。|Nhờ anh nhé.',
  ],
});

L({
  n: 8, t: '仕事[しごと] は どう です か', vt: 'Tính từ: miêu tả & nhận xét',
  goal: 'miêu tả người, đồ vật, công việc; nói cảm nhận.',
  scene: 'Trưởng phòng hỏi thăm Nguyễn sau 1 tháng làm việc.',
  v: `
大[おお]きい|to, lớn|đại
小[ちい]さい|nhỏ|tiểu
新[あたら]しい|mới|tân
古[ふる]い|cũ|cổ
いい|tốt|
悪[わる]い|xấu, kém|ác
高[たか]い|cao; đắt|cao
安[やす]い|rẻ|an
難[むずか]しい|khó|nan
易[やさ]しい|dễ|dị
忙[いそが]しい|bận|mang
面白[おもしろ]い|thú vị|diện bạch
楽[たの]しい|vui|lạc
寒[さむ]い|lạnh (thời tiết)|hàn
元気[げんき]な|khỏe|nguyên khí
静[しず]かな|yên tĩnh|tĩnh
便利[べんり]な|tiện lợi|tiện lợi
親切[しんせつ]な|tốt bụng, tử tế|thân thiết
有名[ゆうめい]な|nổi tiếng|hữu danh
とても|rất|
あまり|(không) ~ lắm|
どんな|~ như thế nào|`,
  g: [
    ['N は い-adj です／な-adj です', 'N thì (tính từ)', 'Tính từ đuôi い giữ nguyên い; tính từ な bỏ な khi đứng trước です.', [
      'この 仕事[しごと] は 面白[おもしろ]い です。|Công việc này thú vị.',
      'この アプリ は 便利[べんり] です。|Ứng dụng này tiện lợi.',
    ]],
    ['〜くない です／〜じゃ ありません', 'Không (tính từ)', 'い-adj: bỏ い thêm くないです (đặc biệt: いい → よくないです). な-adj: じゃ ありません.', [
      '日本語[にほんご] は あまり 難[むずか]しくない です。|Tiếng Nhật không khó lắm.',
      'この 部屋[へや] は 静[しず]か じゃ ありません。|Phòng này không yên tĩnh.',
    ]],
    ['い-adj／な-adj + N', 'N (có tính chất) ~', 'Tính từ đứng trước danh từ; tính từ な giữ な.', [
      '田中[たなか]さん は 親切[しんせつ]な 人[ひと] です。|Anh Tanaka là người tốt bụng.',
      'これ は 新[あたら]しい パソコン です。|Đây là máy tính mới.',
    ]],
    ['N は どう です か／どんな N です か', 'N thế nào? / N như thế nào?', 'どう hỏi cảm nhận; どんな + N hỏi tính chất.', [
      '日本[にほん] の 生活[せいかつ] は どう です か。|Cuộc sống ở Nhật thế nào?',
      'サクラシステム は どんな 会社[かいしゃ] です か。|Sakura System là công ty như thế nào?',
    ]],
    ['S1 が、 S2', 'S1 nhưng S2', 'が nối hai vế trái ngược nhau.', [
      '仕事[しごと] は 忙[いそが]しい です が、 楽[たの]しい です。|Công việc bận nhưng vui.',
      'この レストラン は 高[たか]い です が、 おいしい です。|Nhà hàng này đắt nhưng ngon.',
    ]],
  ],
  d: [
    '田中|グエンさん、 日本[にほん] の 生活[せいかつ] は どう です か。|Anh Nguyễn, cuộc sống ở Nhật thế nào?',
    'グエン|とても 楽[たの]しい です。 でも、 冬[ふゆ] は 寒[さむ]い です ね。|Rất vui ạ. Nhưng mùa đông lạnh nhỉ.',
    '田中|仕事[しごと] は どう です か。|Còn công việc thì sao?',
    'グエン|忙[いそが]しい です が、 面白[おもしろ]い です。 チーム の みなさん は とても 親切[しんせつ] です。|Bận nhưng thú vị ạ. Mọi người trong team rất tốt bụng.',
    '田中|それ は よかった です。|Vậy thì tốt quá.',
  ],
});

L({
  n: 9, t: '日本語[にほんご] が 分[わ]かります', vt: 'Sở thích, khả năng & lý do',
  goal: 'nói thích/ghét, giỏi/kém, hiểu bao nhiêu, và nêu lý do.',
  scene: 'Giờ giải lao, anh Suzuki hỏi chuyện Nguyễn.',
  v: `
好[す]きな|thích|hảo
嫌[きら]いな|ghét, không thích|hiềm
上手[じょうず]な|giỏi|thượng thủ
下手[へた]な|kém|hạ thủ
分[わ]かります|hiểu|phân
あります|có (đồ vật)|
料理[りょうり]|món ăn, nấu ăn|liệu lý
音楽[おんがく]|âm nhạc|âm nhạc
スポーツ|thể thao|
漢字[かんじ]|chữ Hán|hán tự
時間[じかん]|thời gian|thời gian
約束[やくそく]|hẹn, lời hứa|ước thúc
用事[ようじ]|việc bận|dụng sự
よく|rõ, tốt; thường|
だいたい|đại khái, phần lớn|
たくさん|nhiều|
少[すこ]し|một chút|thiểu
全然[ぜんぜん]|hoàn toàn (không)|toàn nhiên
どうして|tại sao|
〜から|vì ~|`,
  g: [
    ['N が 好[す]き／嫌[きら]い／上手[じょうず]／下手[へた] です', 'Thích / ghét / giỏi / kém N', 'Đối tượng của cảm xúc, khả năng dùng が (không dùng を).', [
      'わたし は 日本[にほん] の 料理[りょうり] が 好[す]き です。|Tôi thích món ăn Nhật.',
      '佐藤[さとう]さん は 英語[えいご] が 上手[じょうず] です。|Chị Sato giỏi tiếng Anh.',
    ]],
    ['N が 分[わ]かります／あります', 'Hiểu N / Có N', '分かります và あります cũng đi với が.', [
      '漢字[かんじ] が 少[すこ]し 分[わ]かります。|Tôi hiểu một chút chữ Hán.',
      '今日[きょう] は 時間[じかん] が あります か。|Hôm nay anh có thời gian không?',
    ]],
    ['よく／だいたい／少[すこ]し／あまり／全然[ぜんぜん]', 'Mức độ', 'あまり và 全然 đi với phủ định.', [
      '日本語[にほんご] が だいたい 分[わ]かります。|Tôi hiểu tiếng Nhật đại khái.',
      'カタカナ が 全然[ぜんぜん] 分[わ]かりません。|Tôi hoàn toàn không hiểu katakana.',
    ]],
    ['S1 から、 S2', 'Vì S1 nên S2', 'から đứng sau vế lý do.', [
      '用事[ようじ] が あります から、 先[さき]に 帰[かえ]ります。|Vì có việc bận nên tôi về trước.',
      '会議[かいぎ] が あります から、 今日[きょう] は 忙[いそが]しい です。|Vì có cuộc họp nên hôm nay bận.',
    ]],
    ['どうして 〜 か', 'Tại sao ~?', 'Trả lời bằng 〜から.', [
      'どうして 日本語[にほんご] を 勉強[べんきょう]します か。|Tại sao anh học tiếng Nhật?',
      '日本[にほん] の 会社[かいしゃ] で 働[はたら]きます から。|Vì tôi làm việc ở công ty Nhật.',
    ]],
  ],
  d: [
    '鈴木|グエンさん は 日本[にほん] の 料理[りょうり] が 好[す]き です か。|Anh Nguyễn có thích món Nhật không?',
    'グエン|はい、 大好[だいす]き です。 でも、 納豆[なっとう] は ちょっと……。|Có, rất thích. Nhưng natto thì hơi...',
    '鈴木|ははは。 日本語[にほんご] が 上手[じょうず] です ね。|Hahaha. Anh giỏi tiếng Nhật nhỉ.',
    'グエン|いいえ、 まだ まだ です。 漢字[かんじ] が あまり 分[わ]かりません。|Không đâu, còn kém lắm. Tôi chưa hiểu chữ Hán lắm.',
    '鈴木|どうして 日本語[にほんご] を 勉強[べんきょう]します か。|Tại sao anh học tiếng Nhật?',
    'グエン|みなさん と 日本語[にほんご] で 話[はな]します から。|Vì tôi muốn nói chuyện với mọi người bằng tiếng Nhật.',
  ],
});

L({
  n: 10, t: '机[つくえ] の 上[うえ] に あります', vt: 'Tồn tại & vị trí',
  goal: 'nói ở đâu có gì/có ai, tìm đồ trong văn phòng.',
  scene: 'Nguyễn tìm tài liệu và chìa khóa phòng họp.',
  v: `
あります|có, ở (đồ vật, cây cối)|
います|có, ở (người, động vật)|
上[うえ]|trên|thượng
下[した]|dưới|hạ
前[まえ]|trước|tiền
後[うし]ろ|sau|hậu
右[みぎ]|bên phải|hữu
左[ひだり]|bên trái|tả
中[なか]|trong|trung
外[そと]|ngoài|ngoại
隣[となり]|bên cạnh (sát)|lân
近[ちか]く|gần|cận
間[あいだ]|giữa|gian
机[つくえ]|bàn làm việc|cơ
引[ひ]き出[だ]し|ngăn kéo|dẫn xuất
棚[たな]|giá, kệ|bằng
箱[はこ]|hộp|tương
コピー機[き]|máy photocopy|cơ
いろいろな|nhiều loại|
〜や 〜 など|~ và ~ v.v.|`,
  g: [
    ['(nơi) に N が あります／います', 'Ở (nơi) có N', 'あります cho đồ vật; います cho người, động vật.', [
      '会議室[かいぎしつ] に プロジェクター が あります。|Trong phòng họp có máy chiếu.',
      '受付[うけつけ] に お客様[きゃくさま] が います。|Ở lễ tân có khách.',
    ]],
    ['N は (nơi) に あります／います', 'N ở (nơi)', 'Khi chủ đề là N đã biết, hỏi vị trí của nó.', [
      '資料[しりょう] は 机[つくえ] の 上[うえ] に あります。|Tài liệu ở trên bàn.',
      '田中[たなか]部長[ぶちょう] は 会議室[かいぎしつ] に います。|Trưởng phòng Tanaka ở phòng họp.',
    ]],
    ['N1 の 上[うえ]／中[なか]／隣[となり]…', 'Trên / trong / bên cạnh N1', 'Danh từ vị trí đi sau の.', [
      '鍵[かぎ] は 引[ひ]き出[だ]し の 中[なか] に あります。|Chìa khóa ở trong ngăn kéo.',
      'コピー機[き] は 会議室[かいぎしつ] の 隣[となり] に あります。|Máy photocopy ở cạnh phòng họp.',
    ]],
    ['N1 や N2 (など)', 'N1, N2 (v.v.)', 'Liệt kê một vài ví dụ, không đầy đủ (khác と là liệt kê đủ).', [
      '棚[たな] に 本[ほん] や 書類[しょるい] が あります。|Trên kệ có sách, giấy tờ...',
      'かばん の 中[なか] に パソコン や ノート など が あります。|Trong cặp có máy tính, vở v.v.',
    ]],
    ['何[なに] が ありますか／だれ が いますか', 'Có cái gì? / Có ai?', 'Từ để hỏi làm chủ ngữ luôn đi với が.', [
      '箱[はこ] の 中[なか] に 何[なに] が あります か。|Trong hộp có gì?',
      '事務所[じむしょ] に だれ が います か。|Trong văn phòng có ai?',
    ]],
  ],
  d: [
    'グエン|佐藤[さとう]さん、 すみません。 仕様書[しようしょ] は どこ に あります か。|Chị Sato, xin lỗi. Tài liệu spec ở đâu ạ?',
    '佐藤|わたし の 机[つくえ] の 上[うえ] に あります よ。|Ở trên bàn của tôi đấy.',
    'グエン|会議室[かいぎしつ] の 鍵[かぎ] も そこ に あります か。|Chìa khóa phòng họp cũng ở đó ạ?',
    '佐藤|いいえ、 鍵[かぎ] は 受付[うけつけ] に あります。|Không, chìa khóa ở lễ tân.',
    'グエン|分[わ]かりました。 ありがとう ございます。|Tôi hiểu rồi. Cảm ơn chị.',
  ],
});

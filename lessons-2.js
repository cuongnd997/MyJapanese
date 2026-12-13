// Bài 11–20. Nội dung tự biên soạn theo trình tự ngữ pháp sơ cấp (tham chiếu Minna no Nihongo).

L({
  n: 11, t: '三[みっ]つ ください', vt: 'Số đếm & lượng',
  goal: 'đếm đồ vật, người; nói số lần, thời gian mất bao lâu.',
  scene: 'Nguyễn chuẩn bị đồ cho buổi họp với khách.',
  v: `
一[ひと]つ|một cái|nhất
二[ふた]つ|hai cái|nhị
三[みっ]つ|ba cái|tam
四[よっ]つ|bốn cái|tứ
五[いつ]つ|năm cái|ngũ
いくつ|mấy cái|
一人[ひとり]|một người|nhất nhân
二人[ふたり]|hai người|nhị nhân
〜人[にん]|~ người (từ 3)|nhân
〜枚[まい]|~ tờ, ~ tấm (vật mỏng)|mai
〜台[だい]|~ chiếc (máy móc)|đài
〜回[かい]|~ lần|hồi
〜時間[じかん]|~ tiếng (khoảng thời gian)|thời gian
〜日[にち]|~ ngày|nhật
〜週間[しゅうかん]|~ tuần|chu gian
〜か月[げつ]|~ tháng|nguyệt
〜年[ねん]|~ năm|niên
かかります|mất, tốn (thời gian, tiền)|
だけ|chỉ|
ぐらい|khoảng|`,
  g: [
    ['Số lượng + V', 'V (số lượng) cái', 'Số đếm đứng ngay trước động từ, không cần trợ từ.', [
      '資料[しりょう] を 十枚[じゅうまい] コピーします。|Tôi photo 10 tờ tài liệu.',
      'お茶[ちゃ] を 三[みっ]つ ください。|Cho tôi 3 cốc trà.',
    ]],
    ['何人[なんにん]／いくつ／何枚[なんまい]', 'Hỏi số lượng', 'Từ để hỏi + đơn vị đếm.', [
      '会議[かいぎ] に 何人[なんにん] 来[き]ます か。|Có bao nhiêu người đến họp?',
      '五人[ごにん] 来[き]ます。|5 người đến.',
    ]],
    ['(khoảng thời gian) に 〜回[かい]', '~ lần trong (khoảng thời gian)', 'Nói tần suất.', [
      '一週間[いっしゅうかん] に 二回[にかい] 日本語[にほんご] の レッスン を 受[う]けます。|Một tuần tôi học tiếng Nhật 2 buổi.',
      '一日[いちにち] に 三回[さんかい] メール を チェックします。|Một ngày tôi kiểm tra email 3 lần.',
    ]],
    ['(thời gian／tiền) かかります', 'Mất (thời gian/tiền)', 'Hỏi: どのくらい かかります か.', [
      '家[うち] から 会社[かいしゃ] まで 四十分[よんじゅっぷん] かかります。|Từ nhà đến công ty mất 40 phút.',
      'この 修正[しゅうせい] は どのくらい かかります か。|Sửa cái này mất khoảng bao lâu?',
    ]],
    ['Số lượng + だけ', 'Chỉ (số lượng)', 'Nhấn mạnh "chỉ có chừng đó".', [
      'テスト は 一[ひと]つ だけ 失敗[しっぱい]しました。|Chỉ có 1 test bị lỗi.',
      '休[やす]み は 一日[いちにち] だけ です。|Nghỉ chỉ 1 ngày thôi.',
    ]],
  ],
  d: [
    '田中|グエンさん、 明日[あした] の 会議[かいぎ] は お客様[きゃくさま] が 四人[よにん] 来[き]ます。|Anh Nguyễn, cuộc họp mai có 4 khách đến.',
    'グエン|分[わ]かりました。 資料[しりょう] を 何部[なんぶ] コピーします か。|Tôi hiểu rồi. Tôi photo tài liệu mấy bộ ạ?',
    '田中|七部[ななぶ] お願[ねが]いします。|Nhờ anh 7 bộ.',
    'グエン|はい。 デモ は どのくらい かかります か。|Vâng. Phần demo mất khoảng bao lâu ạ?',
    '田中|十五分[じゅうごふん] ぐらい です。|Khoảng 15 phút.',
  ],
});

L({
  n: 12, t: 'どちら が 速[はや]い です か', vt: 'Quá khứ của tính từ & so sánh',
  goal: 'nói về chuyện đã qua (vui/mệt...), so sánh hai hay nhiều thứ.',
  scene: 'Sau chuyến công tác Osaka, chị Sato hỏi chuyện.',
  v: `
速[はや]い|nhanh|tốc
遅[おそ]い|chậm, muộn|trì
多[おお]い|nhiều|đa
少[すく]ない|ít|thiểu
暖[あたた]かい|ấm|noãn
涼[すず]しい|mát|lương
甘[あま]い|ngọt|cam
辛[から]い|cay|tân
簡単[かんたん]な|đơn giản|giản đơn
大変[たいへん]な|vất vả|đại biến
天気[てんき]|thời tiết|thiên khí
旅行[りょこう]|du lịch|lữ hành
季節[きせつ]|mùa|quý tiết
〜より|hơn ~|
どちら|cái nào (giữa hai)|
一番[いちばん]|nhất|nhất phiên
ずっと|hơn nhiều|
初[はじ]めて|lần đầu|sơ`,
  g: [
    ['N／な-adj でした・い-adj かった です', 'Quá khứ của danh từ / tính từ', 'い-adj: bỏ い + かったです (いい → よかったです). N/な-adj: でした.', [
      '出張[しゅっちょう] は 大変[たいへん] でした。|Chuyến công tác vất vả.',
      '大阪[おおさか] の たこ焼[や]き は おいしかった です。|Takoyaki ở Osaka ngon.',
    ]],
    ['Phủ định quá khứ: 〜くなかった です／〜じゃ ありませんでした', 'Đã không ~', '', [
      '昨日[きのう] は あまり 寒[さむ]くなかった です。|Hôm qua không lạnh lắm.',
      'テスト は 簡単[かんたん] じゃ ありませんでした。|Bài test không đơn giản.',
    ]],
    ['N1 は N2 より adj です', 'N1 (adj) hơn N2', '', [
      '新幹線[しんかんせん] は 飛行機[ひこうき] より 便利[べんり] です。|Shinkansen tiện hơn máy bay.',
      '東京[とうきょう] は ハノイ より 寒[さむ]い です。|Tokyo lạnh hơn Hà Nội.',
    ]],
    ['N1 と N2 と どちら が adj です か', 'N1 và N2, cái nào (adj) hơn?', 'Trả lời: N1 の ほう が adj です.', [
      'Python と Java と どちら が 好[す]き です か。|Python và Java, anh thích cái nào hơn?',
      'Python の ほう が 好[す]き です。|Tôi thích Python hơn.',
    ]],
    ['N1 の 中[なか] で 何[なに]／どこ／だれ が 一番[いちばん] adj です か', 'Trong N1, cái gì/ở đâu/ai (adj) nhất?', '', [
      '日本[にほん] の 季節[きせつ] の 中[なか] で いつ が 一番[いちばん] 好[す]き です か。|Trong các mùa ở Nhật, anh thích mùa nào nhất?',
      'チーム の 中[なか] で だれ が 一番[いちばん] 速[はや]い です か。|Trong team ai nhanh nhất?',
    ]],
  ],
  d: [
    '佐藤|大阪[おおさか] の 出張[しゅっちょう] は どう でした か。|Chuyến công tác Osaka thế nào?',
    'グエン|忙[いそが]しかった です が、 楽[たの]しかった です。|Bận nhưng vui ạ.',
    '佐藤|大阪[おおさか] と 東京[とうきょう] と どちら が 好[す]き です か。|Osaka và Tokyo, anh thích nơi nào hơn?',
    'グエン|食[た]べ物[もの] は 大阪[おおさか] の ほう が おいしい です。 でも、 東京[とうきょう] の ほう が 便利[べんり] です ね。|Đồ ăn thì Osaka ngon hơn. Nhưng Tokyo tiện hơn nhỉ.',
    '佐藤|そう です ね。|Đúng vậy nhỉ.',
  ],
});

L({
  n: 13, t: '新[あたら]しい パソコン が 欲[ほ]しい です', vt: 'Mong muốn & mục đích',
  goal: 'nói muốn có gì, muốn làm gì, đi đâu để làm gì.',
  scene: 'Cuối tuần, Nguyễn và anh Suzuki bàn kế hoạch.',
  v: `
欲[ほ]しい|muốn có|dục
〜たい|muốn (làm) ~|
遊[あそ]びます|chơi|du
泳[およ]ぎます|bơi|vịnh
迎[むか]えます|đón|nghênh
疲[つか]れます|mệt|bì
結婚[けっこん]します|kết hôn|kết hôn
買[か]い物[もの]します|mua sắm|mãi vật
散歩[さんぽ]します|đi dạo|tản bộ
食事[しょくじ]します|dùng bữa|thực sự
美術館[びじゅつかん]|bảo tàng mỹ thuật|mỹ thuật quán
川[かわ]|sông|xuyên
海[うみ]|biển|hải
お花見[はなみ]|ngắm hoa anh đào|hoa kiến
どこか|đâu đó|
何[なに]か|cái gì đó|hà
おなかが すきました|đói bụng rồi|
のどが かわきました|khát nước rồi|`,
  g: [
    ['N が 欲[ほ]しい です', 'Muốn có N', 'Dùng cho bản thân; không dùng để hỏi trực tiếp cấp trên.', [
      '新[あたら]しい ノートパソコン が 欲[ほ]しい です。|Tôi muốn có laptop mới.',
      '今[いま] 何[なに] が 一番[いちばん] 欲[ほ]しい です か。|Bây giờ anh muốn có gì nhất?',
    ]],
    ['V(ます-bỏ ます) たい です', 'Muốn làm V', 'Bỏ ます thêm たい; chia như tính từ い (たくない, たかった).', [
      '日本語[にほんご] で お客様[きゃくさま] と 話[はな]したい です。|Tôi muốn nói chuyện với khách bằng tiếng Nhật.',
      '今日[きょう] は 疲[つか]れました から、 何[なに] も したくない です。|Hôm nay mệt nên tôi chẳng muốn làm gì.',
    ]],
    ['(nơi) へ V(ます-bỏ ます)／N に 行[い]きます', 'Đi (đến nơi) để làm V', 'に chỉ mục đích của việc đi/đến/về.', [
      'コンビニ へ 飲[の]み物[もの] を 買[か]い に 行[い]きます。|Tôi đi cửa hàng tiện lợi mua đồ uống.',
      '週末[しゅうまつ] 上野[うえの] へ お花見[はなみ] に 行[い]きます。|Cuối tuần tôi đi Ueno ngắm hoa.',
    ]],
    ['どこか／何[なに]か', 'Đâu đó / cái gì đó', 'Khác với どこも／何も (phủ định). へ／を có thể lược bỏ.', [
      '冬休[ふゆやす]み は どこか 行[い]きます か。|Kỳ nghỉ đông anh có đi đâu không?',
      'のど が かわきました から、 何[なに]か 飲[の]みたい です。|Khát nước rồi, tôi muốn uống gì đó.',
    ]],
  ],
  d: [
    '鈴木|グエンさん、 週末[しゅうまつ] どこか 行[い]きます か。|Anh Nguyễn, cuối tuần anh có đi đâu không?',
    'グエン|秋葉原[あきはばら] へ パソコン の 部品[ぶひん] を 買[か]い に 行[い]きたい です。|Tôi muốn đi Akihabara mua linh kiện máy tính.',
    '鈴木|いい です ね。 わたし も 新[あたら]しい キーボード が 欲[ほ]しい です。|Hay đấy. Tôi cũng muốn có bàn phím mới.',
    'グエン|じゃ、 一緒[いっしょ]に 行[い]きませんか。|Vậy cùng đi không?',
    '鈴木|ぜひ。 昼[ひる] は 何[なに]か おいしい もの を 食[た]べましょう。|Nhất định rồi. Trưa mình ăn món gì ngon nhé.',
  ],
});

L({
  n: 14, t: 'ちょっと 待[ま]って ください', vt: 'Thể て: nhờ vả & đang làm',
  goal: 'nhờ người khác làm gì, nói việc đang làm, đề nghị giúp.',
  scene: 'Nguyễn nhờ chị Sato giải thích một lỗi trong code.',
  v: `
待[ま]ちます|chờ|đãi
急[いそ]ぎます|vội|cấp
手伝[てつだ]います|giúp|thủ truyền
話[はな]します|nói chuyện|thoại
見[み]せます|cho xem|kiến
開[あ]けます|mở|khai
閉[し]めます|đóng|bế
つけます|bật (đèn, máy)|
消[け]します|tắt; xóa|tiêu
始[はじ]めます|bắt đầu (cái gì)|thủy
説明[せつめい]します|giải thích|thuyết minh
確認[かくにん]します|xác nhận, kiểm tra|xác nhận
コピーします|photo, copy|
画面[がめん]|màn hình|họa diện
エラー|lỗi (error)|
ゆっくり|chậm rãi|
もう 一度[いちど]|thêm một lần nữa|nhất độ
すぐ|ngay|
〜ましょうか|để tôi ~ nhé?|`,
  g: [
    ['Nhóm động từ & thể て', 'Cách chia thể て', 'Nhóm I: きます→いて, ぎます→いで, います・ちます・ります→って, みます・びます・にます→んで, します→して (ngoại lệ: 行きます→行って). Nhóm II: bỏ ます + て. Nhóm III: します→して, 来ます→来て.', [
      '書[か]きます → 書[か]いて、 待[ま]ちます → 待[ま]って、 読[よ]みます → 読[よ]んで|viết, chờ, đọc',
      '見[み]ます → 見[み]て、 します → して、 来[き]ます → 来[き]て|xem, làm, đến',
    ]],
    ['V て ください', 'Hãy V / Làm ơn V', 'Nhờ vả hoặc chỉ dẫn lịch sự.', [
      'すみません、 もう 一度[いちど] 説明[せつめい]して ください。|Xin lỗi, anh giải thích lại một lần nữa giúp tôi.',
      'ゆっくり 話[はな]して ください。|Xin hãy nói chậm.',
    ]],
    ['V て います (đang)', 'Đang V', 'Hành động đang diễn ra.', [
      '今[いま] テスト を して います。|Bây giờ tôi đang test.',
      '部長[ぶちょう] は 今[いま] 電話[でんわ] で 話[はな]して います。|Trưởng phòng đang nói chuyện điện thoại.',
    ]],
    ['V ましょうか', 'Để tôi V nhé?', 'Đề nghị giúp đỡ người khác.', [
      '手伝[てつだ]いましょうか。|Để tôi giúp nhé?',
      '窓[まど] を 閉[し]めましょうか。|Để tôi đóng cửa sổ nhé?',
    ]],
  ],
  d: [
    'グエン|佐藤[さとう]さん、 今[いま] ちょっと いい です か。|Chị Sato, bây giờ chị rảnh một chút không ạ?',
    '佐藤|はい。 どう しました か。|Được. Có chuyện gì vậy?',
    'グエン|この エラー が 分[わ]かりません。 ちょっと 見[み]て ください。|Tôi không hiểu lỗi này. Chị xem giúp tôi một chút.',
    '佐藤|ああ、 設定[せってい] の ファイル が 古[ふる]い です ね。 直[なお]しましょうか。|À, file cấu hình cũ rồi. Để tôi sửa nhé?',
    'グエン|いいえ、 自分[じぶん] で やります。 ゆっくり 説明[せつめい]して ください。|Không ạ, để tôi tự làm. Chị giải thích chậm giúp tôi nhé.',
  ],
});

L({
  n: 15, t: '写真[しゃしん] を 撮[と]って も いい です か', vt: 'Xin phép, cấm đoán & trạng thái',
  goal: 'xin phép, nói điều cấm, nói về nơi ở, công việc, người mình biết.',
  scene: 'Nguyễn tham quan phòng server cùng anh Suzuki.',
  v: `
置[お]きます|đặt, để|trí
作[つく]ります|làm, chế tạo|tác
売[う]ります|bán|mại
知[し]ります|biết|tri
住[す]みます|sống, cư trú|trú
研究[けんきゅう]します|nghiên cứu|nghiên cứu
入[はい]ります|vào|nhập
使[つか]います|sử dụng|sử
資料[しりょう]|tài liệu|tư liệu
製品[せいひん]|sản phẩm|chế phẩm
ソフト|phần mềm|
サーバー|máy chủ|
専門[せんもん]|chuyên môn|chuyên môn
独身[どくしん]|độc thân|độc thân
〜て も いい です か|~ có được không?|
〜て は いけません|không được ~|
知[し]って います|biết|tri`,
  g: [
    ['V て も いい です か', 'Tôi V có được không?', 'Xin phép. Đồng ý: ええ、いいですよ / どうぞ. Từ chối nhẹ: すみません、ちょっと…', [
      'この 資料[しりょう] を 使[つか]って も いい です か。|Tôi dùng tài liệu này được không?',
      '明日[あした] 休[やす]んで も いい です か。|Ngày mai tôi nghỉ được không ạ?',
    ]],
    ['V て は いけません', 'Không được V', 'Diễn tả điều cấm (quy định).', [
      'サーバールーム で 飲[の]み物[もの] を 飲[の]んで は いけません。|Không được uống đồ uống trong phòng server.',
      'パスワード を メール で 送[おく]って は いけません。|Không được gửi mật khẩu qua email.',
    ]],
    ['V て います (trạng thái kéo dài)', 'Đang (sống, làm nghề, biết...)', 'Trạng thái là kết quả của một hành động: 住んでいます, 結婚しています, 知っています.', [
      'わたし は 横浜[よこはま] に 住[す]んで います。|Tôi sống ở Yokohama.',
      'この 会社[かいしゃ] は 会計[かいけい] ソフト を 作[つく]って います。|Công ty này làm phần mềm kế toán.',
    ]],
    ['知[し]って います／知[し]りません', 'Biết / không biết', 'Phủ định là 知りません (không dùng 知っていません).', [
      '山本[やまもと]さん の 電話[でんわ] 番号[ばんごう] を 知[し]って います か。|Anh có biết số điện thoại anh Yamamoto không?',
      'いいえ、 知[し]りません。|Không, tôi không biết.',
    ]],
  ],
  d: [
    '鈴木|ここ が サーバールーム です。|Đây là phòng server.',
    'グエン|写真[しゃしん] を 撮[と]って も いい です か。|Tôi chụp ảnh được không?',
    '鈴木|すみません、 ここ で 写真[しゃしん] を 撮[と]って は いけません。|Xin lỗi, ở đây không được chụp ảnh.',
    'グエン|分[わ]かりました。 この サーバー は 何[なに] を して います か。|Tôi hiểu rồi. Server này đang làm gì vậy?',
    '鈴木|お客様[きゃくさま] の データ を 管理[かんり]して います。|Nó đang quản lý dữ liệu của khách hàng.',
  ],
});

L({
  n: 16, t: 'ログイン して から、 ボタン を 押[お]します', vt: 'Nối hành động & miêu tả',
  goal: 'mô tả các bước thao tác, miêu tả người/vật bằng nhiều tính từ.',
  scene: 'Nguyễn hướng dẫn khách cách dùng hệ thống mới.',
  v: `
乗[の]ります|lên (xe, tàu)|thừa
降[お]ります|xuống (xe, tàu)|giáng
乗[の]り換[か]えます|đổi tàu|thừa hoán
浴[あ]びます|tắm (vòi sen)|dục
入[い]れます|cho vào; nhập|nhập
出[だ]します|lấy ra; nộp|xuất
押[お]します|ấn|áp
選[えら]びます|chọn|tuyển
入力[にゅうりょく]します|nhập liệu|nhập lực
ログインします|đăng nhập|
保存[ほぞん]します|lưu|bảo tồn
ボタン|nút|
パスワード|mật khẩu|
若[わか]い|trẻ|nhược
長[なが]い|dài|trường
短[みじか]い|ngắn|đoản
明[あか]るい|sáng; vui vẻ|minh
頭[あたま]が いい|thông minh|đầu
どうやって|làm thế nào|
まず|trước tiên|
次[つぎ]に|tiếp theo|thứ`,
  g: [
    ['V1 て、 V2 て、 V3', 'V1, rồi V2, rồi V3', 'Nối các hành động theo thứ tự thời gian.', [
      '朝[あさ] シャワー を 浴[あ]びて、 ご飯[はん] を 食[た]べて、 会社[かいしゃ] へ 行[い]きます。|Sáng tôi tắm, ăn cơm rồi đi làm.',
      '名前[なまえ] を 入力[にゅうりょく]して、 保存[ほぞん] ボタン を 押[お]します。|Nhập tên rồi ấn nút lưu.',
    ]],
    ['い-adj (bỏ い) くて／な-adj・N で', 'Nối tính từ / danh từ', 'Dùng để nối hai đặc điểm.', [
      'この システム は 速[はや]くて、 便利[べんり] です。|Hệ thống này nhanh và tiện.',
      '佐藤[さとう]さん は 明[あか]るくて、 親切[しんせつ]な 人[ひと] です。|Chị Sato là người vui vẻ và tốt bụng.',
    ]],
    ['V1 て から、 V2', 'Sau khi V1 thì V2', 'Nhấn mạnh thứ tự: làm V1 xong mới V2.', [
      'ログイン して から、 メニュー を 選[えら]んで ください。|Sau khi đăng nhập, hãy chọn menu.',
      'テスト が 終[お]わって から、 リリースします。|Test xong rồi mới release.',
    ]],
    ['N1 は N2 が adj', 'N1 thì (phần) N2 (adj)', 'Miêu tả một đặc điểm của N1.', [
      'この ノートパソコン は 画面[がめん] が 大[おお]きい です。|Chiếc laptop này màn hình to.',
      '鈴木[すずき]さん は 頭[あたま] が いい です。|Anh Suzuki thông minh.',
    ]],
    ['どうやって', 'Làm thế nào?', 'Hỏi cách thức, đường đi.', [
      'パスワード は どうやって 変[か]えます か。|Đổi mật khẩu thế nào?',
      '駅[えき] から どうやって 来[き]ます か。|Từ ga đến đây thế nào?',
    ]],
  ],
  d: [
    '山本|新[あたら]しい システム は どうやって 使[つか]います か。|Hệ thống mới dùng thế nào ạ?',
    'グエン|まず、 ID と パスワード を 入力[にゅうりょく]して、 ログイン します。|Trước tiên, nhập ID và mật khẩu rồi đăng nhập.',
    'グエン|ログイン して から、 左[ひだり] の メニュー で 「報告書[ほうこくしょ]」 を 選[えら]んで ください。|Sau khi đăng nhập, hãy chọn "Báo cáo" ở menu bên trái.',
    '山本|はい。 それから？|Vâng. Sau đó thì sao?',
    'グエン|内容[ないよう] を 書[か]いて、 「保存[ほぞん]」 を 押[お]します。 簡単[かんたん]で、 速[はや]い です よ。|Viết nội dung rồi ấn "Lưu". Đơn giản và nhanh lắm ạ.',
  ],
});

L({
  n: 17, t: '心配[しんぱい]しないで ください', vt: 'Thể ない: đừng, phải, không cần',
  goal: 'bảo ai đừng làm gì, nói việc bắt buộc và việc không cần làm.',
  scene: 'Nguyễn bị cảm, trưởng phòng dặn dò.',
  v: `
覚[おぼ]えます|nhớ, thuộc|giác
忘[わす]れます|quên|vong
なくします|làm mất|
払[はら]います|trả tiền|phất
返[かえ]します|trả lại|phản
出[で]かけます|ra ngoài|xuất
脱[ぬ]ぎます|cởi (giày, áo)|thoát
心配[しんぱい]します|lo lắng|tâm phối
残業[ざんぎょう]します|làm thêm giờ|tàn nghiệp
出張[しゅっちょう]します|đi công tác|xuất trương
提出[ていしゅつ]します|nộp|đề xuất
薬[くすり]|thuốc|dược
熱[ねつ]|sốt|nhiệt
病気[びょうき]|bệnh|bệnh khí
大切[たいせつ]な|quan trọng|đại thiết
大丈夫[だいじょうぶ]な|không sao, ổn|đại trượng phu
〜までに|trước (thời hạn) ~|
だから|vì vậy|`,
  g: [
    ['Thể ない', 'Cách chia thể ない', 'Nhóm I: đổi âm cuối trước ます sang hàng あ + ない (書きます→書かない; い→わ: 買います→買わない). Nhóm II: bỏ ます + ない. Nhóm III: しない, 来[こ]ない.', [
      '書[か]きます → 書[か]かない、 待[ま]ちます → 待[ま]たない|viết → không viết, chờ → không chờ',
      '食[た]べます → 食[た]べない、 します → しない、 来[き]ます → 来[こ]ない|ăn, làm, đến (thể ない)',
    ]],
    ['V ない で ください', 'Đừng V', 'Yêu cầu, khuyên lịch sự.', [
      '心配[しんぱい]しない で ください。|Đừng lo.',
      '本番[ほんばん] の データ を 消[け]さない で ください。|Đừng xóa dữ liệu production.',
    ]],
    ['V ない → V なければ なりません', 'Phải V', 'Bắt buộc phải làm. Nói thân mật: 〜なきゃ.', [
      '金曜日[きんようび] までに 報告書[ほうこくしょ] を 提出[ていしゅつ]しなければ なりません。|Tôi phải nộp báo cáo trước thứ Sáu.',
      '毎日[まいにち] 薬[くすり] を 飲[の]まなければ なりません。|Phải uống thuốc mỗi ngày.',
    ]],
    ['V ない → V なくて も いい です', 'Không cần V cũng được', 'Không bắt buộc.', [
      '明日[あした] は 来[こ]なくて も いい です。|Mai anh không cần đến cũng được.',
      'この 資料[しりょう] は 印刷[いんさつ]しなくて も いい です。|Tài liệu này không cần in.',
    ]],
    ['N(tân ngữ) は V', 'Đưa tân ngữ lên làm chủ đề', 'Thay を bằng は để nhấn mạnh/đối chiếu.', [
      'レポート は 明日[あした] 出[だ]します。|Báo cáo thì mai tôi nộp.',
      'お弁当[べんとう] は ここ で 食[た]べないで ください。|Cơm hộp thì đừng ăn ở đây.',
    ]],
  ],
  d: [
    'グエン|部長[ぶちょう]、 すみません。 熱[ねつ] が あります から、 今日[きょう] は 早[はや]く 帰[かえ]りたい です。|Trưởng phòng, xin lỗi. Tôi bị sốt nên hôm nay muốn về sớm.',
    '田中|大丈夫[だいじょうぶ] です か。 無理[むり]しない で ください。|Anh ổn chứ? Đừng cố quá nhé.',
    'グエン|でも、 明日[あした] までに 仕様書[しようしょ] を 出[だ]さなければ なりません。|Nhưng tôi phải nộp spec trước ngày mai.',
    '田中|仕様書[しようしょ] は 来週[らいしゅう] で いい です。 明日[あした] は 来[こ]なくて も いい です よ。|Spec thì tuần sau cũng được. Mai anh không cần đến đâu.',
    'グエン|ありがとう ございます。 お先[さき]に 失礼[しつれい]します。|Cảm ơn anh. Tôi xin phép về trước.',
  ],
});

L({
  n: 18, t: '日本語[にほんご] を 話[はな]す こと が できます', vt: 'Thể từ điển: khả năng & sở thích',
  goal: 'nói mình có thể làm gì, sở thích, làm gì trước khi làm gì.',
  scene: 'Buổi phỏng vấn nội bộ chuyển sang dự án mới.',
  v: `
できます|có thể, làm được|
弾[ひ]きます|chơi (đàn)|đàn
歌[うた]います|hát|ca
集[あつ]めます|sưu tầm, thu thập|tập
捨[す]てます|vứt|xả
換[か]えます|đổi|hoán
運転[うんてん]します|lái xe|vận chuyển
予約[よやく]します|đặt trước|dự ước
趣味[しゅみ]|sở thích|thú vị
ピアノ|piano|
プログラミング|lập trình|
ゲーム|game|
〜メートル|~ mét|
現金[げんきん]|tiền mặt|hiện kim
寝[ね]る 前[まえ]に|trước khi ngủ|tẩm tiền
なかなか|mãi mà (không) ~|
ぜひ|nhất định|
本当[ほんとう]に|thật sự|bản đương`,
  g: [
    ['Thể từ điển', 'Dạng nguyên mẫu của động từ', 'Nhóm I: âm trước ます đổi sang hàng う (書きます→書く, 買います→買う). Nhóm II: bỏ ます + る. Nhóm III: する, 来[く]る.', [
      '話[はな]します → 話[はな]す、 待[ま]ちます → 待[ま]つ|nói, chờ',
      '見[み]ます → 見[み]る、 します → する、 来[き]ます → 来[く]る|xem, làm, đến',
    ]],
    ['N／V る こと が できます', 'Có thể (làm) N/V', '', [
      'わたし は Java と Python が できます。|Tôi biết Java và Python.',
      'このカード で 現金[げんきん] を 払[はら]う こと が できます か。|Có thể trả bằng thẻ này không?',
    ]],
    ['趣味[しゅみ] は V る こと です', 'Sở thích của tôi là V', 'Biến động từ thành danh từ bằng こと.', [
      'わたし の 趣味[しゅみ] は ゲーム を 作[つく]る こと です。|Sở thích của tôi là làm game.',
      '佐藤[さとう]さん の 趣味[しゅみ] は 写真[しゃしん] を 撮[と]る こと です。|Sở thích của chị Sato là chụp ảnh.',
    ]],
    ['V る／N の／(thời gian) 前[まえ]に、 〜', 'Trước khi V / trước N / ~ trước', 'Động từ trước 前に luôn ở thể từ điển.', [
      '寝[ね]る 前[まえ]に、 単語[たんご] を 十[じゅっ]個[こ] 覚[おぼ]えます。|Trước khi ngủ tôi thuộc 10 từ.',
      '会議[かいぎ] の 前[まえ]に、 資料[しりょう] を 読[よ]んで ください。|Hãy đọc tài liệu trước cuộc họp.',
    ]],
  ],
  d: [
    '田中|グエンさん は どんな 言語[げんご] が できます か。|Anh Nguyễn biết những ngôn ngữ (lập trình) nào?',
    'グエン|Java と TypeScript が できます。 日本語[にほんご] は まだ 少[すこ]し だけ です。|Tôi biết Java và TypeScript. Tiếng Nhật thì mới một chút thôi ạ.',
    '田中|趣味[しゅみ] は 何[なん] です か。|Sở thích của anh là gì?',
    'グエン|アプリ を 作[つく]る こと です。 毎晩[まいばん] 寝[ね]る 前[まえ]に 少[すこ]し 作[つく]って います。|Là làm app ạ. Tối nào trước khi ngủ tôi cũng làm một chút.',
    '田中|すごい です ね。 ぜひ 新[あたら]しい プロジェクト に 入[はい]って ください。|Giỏi quá. Nhất định anh hãy vào dự án mới nhé.',
  ],
});

L({
  n: 19, t: '富士山[ふじさん] に 登[のぼ]った こと が あります か', vt: 'Thể た: kinh nghiệm & thay đổi',
  goal: 'kể kinh nghiệm, liệt kê hoạt động, nói về sự thay đổi.',
  scene: 'Nhậu sau giờ làm (飲み会), mọi người kể chuyện.',
  v: `
登[のぼ]ります|leo (núi)|đăng
泊[と]まります|trọ lại|bạc
掃除[そうじ]します|dọn dẹp|tảo trừ
洗濯[せんたく]します|giặt|tẩy trạc
練習[れんしゅう]します|luyện tập|luyện tập
なります|trở nên|
眠[ねむ]い|buồn ngủ|miên
強[つよ]い|mạnh|cường
弱[よわ]い|yếu|nhược
調子[ちょうし]が いい|tình trạng tốt|điều tử
ゴルフ|golf|
相撲[すもう]|vật sumo|tương phác
飲[の]み会[かい]|tiệc nhậu|ẩm hội
一度[いちど]も|chưa một lần nào|nhất độ
だんだん|dần dần|
もうすぐ|sắp sửa|
おかげさまで|nhờ trời / nhờ anh chị|`,
  g: [
    ['Thể た', 'Cách chia thể た', 'Giống hệt thể て, chỉ đổi て→た, で→だ (書いて→書いた, 読んで→読んだ).', [
      '行[い]きます → 行[い]った、 飲[の]みます → 飲[の]んだ|đi, uống (thể た)',
      '食[た]べます → 食[た]べた、 します → した、 来[き]ます → 来[き]た|ăn, làm, đến (thể た)',
    ]],
    ['V た こと が あります', 'Đã từng V', 'Nói về kinh nghiệm.', [
      '富士山[ふじさん] に 登[のぼ]った こと が あります。|Tôi đã từng leo núi Phú Sĩ.',
      'お客様[きゃくさま] の 前[まえ] で 日本語[にほんご] で 発表[はっぴょう]した こと が ありません。|Tôi chưa từng thuyết trình bằng tiếng Nhật trước khách hàng.',
    ]],
    ['V1 たり、 V2 たり します', 'Lúc thì V1, lúc thì V2 (v.v.)', 'Liệt kê vài hành động tiêu biểu.', [
      '週末[しゅうまつ] は 掃除[そうじ]したり、 日本語[にほんご] を 勉強[べんきょう]したり します。|Cuối tuần tôi dọn dẹp, học tiếng Nhật...',
      '飲[の]み会[かい] で 歌[うた]ったり、 話[はな]したり しました。|Ở tiệc chúng tôi hát hò, nói chuyện...',
    ]],
    ['い-adj (bỏ い) く／な-adj・N に なります', 'Trở nên ~', 'Diễn tả sự thay đổi.', [
      'だんだん 寒[さむ]く なりました ね。|Trời dần lạnh lên rồi nhỉ.',
      '日本語[にほんご] が 上手[じょうず] に なりました ね。|Tiếng Nhật của anh giỏi lên rồi nhỉ.',
    ]],
  ],
  d: [
    '鈴木|グエンさん は 富士山[ふじさん] に 登[のぼ]った こと が あります か。|Anh Nguyễn đã từng leo núi Phú Sĩ chưa?',
    'グエン|いいえ、 一度[いちど]も ありません。 でも、 登[のぼ]りたい です。|Chưa lần nào cả. Nhưng tôi muốn leo.',
    '佐藤|夏[なつ] に みんな で 行[い]きませんか。|Mùa hè cả nhóm cùng đi không?',
    'グエン|いい です ね。 それまでに 走[はし]ったり、 歩[ある]いたり して、 強[つよ]く なります。|Hay quá. Từ giờ đến đó tôi sẽ chạy bộ, đi bộ để khỏe lên.',
    '鈴木|グエンさん、 日本語[にほんご] も 上手[じょうず] に なりました ね。|Anh Nguyễn, tiếng Nhật cũng giỏi lên rồi nhỉ.',
    'グエン|おかげさまで。 ありがとう ございます。|Nhờ mọi người cả. Cảm ơn anh.',
  ],
});

L({
  n: 20, t: '明日[あした] 暇[ひま]？', vt: 'Thể thông thường (nói chuyện thân mật)',
  goal: 'nói chuyện thân mật với đồng nghiệp cùng tuổi, bạn bè.',
  scene: 'Nguyễn và anh Suzuki (cùng tuổi) nói chuyện thân mật.',
  v: `
要[い]ります|cần|yếu
調[しら]べます|tra cứu, điều tra|điều
直[なお]します|sửa|trực
修理[しゅうり]します|sửa chữa (đồ)|tu lý
暇[ひま]な|rảnh|hạ
僕[ぼく]|tôi (nam, thân mật)|bộc
君[きみ]|cậu, bạn (thân mật)|quân
うん|ừ|
ううん|không (thân mật)|
〜けど|~ nhưng (thân mật)|
ことば|từ ngữ|
バグ|bug|
締[し]め切[き]り|hạn chót|đế thiết
たぶん|có lẽ|
じゃ、 また|vậy hẹn gặp lại|`,
  g: [
    ['Thể lịch sự ↔ thể thông thường', 'Cách nói với bạn bè, người thân', 'V: 行きます→行く, 行きません→行かない, 行きました→行った, 行きませんでした→行かなかった. い-adj: bỏ です. な-adj/N: です→だ (thường lược bỏ khi hỏi).', [
      '明日[あした] 会社[かいしゃ] に 行[い]く？|Mai cậu đi làm không?',
      'うん、 行[い]く。 でも、 午後[ごご] は 休[やす]む。|Ừ, đi. Nhưng chiều nghỉ.',
    ]],
    ['Câu hỏi thân mật', 'Bỏ か, lên giọng cuối câu', 'Với な-adj/N: bỏ だ (暇？ chứ không nói 暇だ？).', [
      '昨日[きのう] の 飲[の]み会[かい]、 楽[たの]しかった？|Tiệc hôm qua vui không?',
      '今[いま]、 暇[ひま]？|Giờ rảnh không?',
    ]],
    ['〜けど', '~ nhưng (thân mật)', 'Dạng thân mật của が.', [
      'バグ を 直[なお]した けど、 まだ テスト して ない。|Sửa bug rồi nhưng chưa test.',
      'ちょっと 聞[き]きたい ん だ けど、 いい？|Tớ muốn hỏi một chút, được không?',
    ]],
    ['Khi nào dùng thể thông thường?', 'Với ai thì nói thân mật', 'Bạn bè, đồng nghiệp cùng tuổi đã thân, gia đình. Với cấp trên, khách hàng, người mới gặp: luôn dùng です／ます.', [
      '(đồng nghiệp thân) これ、 使[つか]って も いい？|(thân mật) Tớ dùng cái này được không?',
      '(cấp trên) これ を 使[つか]って も いい です か。|(lịch sự) Tôi dùng cái này được không ạ?',
    ]],
  ],
  d: [
    '鈴木|グエン、 今[いま] 暇[ひま]？|Nguyễn, giờ rảnh không?',
    'グエン|うん、 どう した？|Ừ, sao thế?',
    '鈴木|この バグ、 原因[げんいん] が 分[わ]からない ん だ けど……。|Con bug này tớ không hiểu nguyên nhân...',
    'グエン|ちょっと 見[み]せて。 あ、 ここ の 変数[へんすう]、 名前[なまえ] が 違[ちが]う よ。|Cho tớ xem. À, biến ở đây sai tên rồi.',
    '鈴木|本当[ほんとう]だ！ ありがとう。 助[たす]かった。|Thật này! Cảm ơn nhé. Đỡ quá.',
  ],
});

// Bài 41–50. Nội dung tự biên soạn theo trình tự ngữ pháp sơ cấp (tham chiếu Minna no Nihongo).

L({
  n: 41, t: '部長[ぶちょう] に 推薦状[すいせんじょう] を 書[か]いて いただきました', vt: 'Cho & nhận (kính ngữ)',
  goal: 'nói cho/nhận với người trên, người dưới; nhờ cấp trên rất lịch sự.',
  scene: 'Nguyễn kể chuyện được giúp đỡ khi xin gia hạn visa.',
  v: `
いただきます|nhận (từ người trên)|
くださいます|(người trên) cho tôi|
やります|cho (người dưới, động vật, cây)|
上[あ]げます|nâng lên|thượng
下[さ]げます|hạ xuống|hạ
親切[しんせつ]に します|đối xử tử tế|thân thiết
推薦状[すいせんじょう]|thư giới thiệu|thôi tiến trạng
在留[ざいりゅう]カード|thẻ cư trú|tại lưu
更新[こうしん]します|gia hạn, cập nhật|canh tân
手続[てつづ]き|thủ tục|thủ tục
書類[しょるい]|giấy tờ|thư loại
お祝[いわ]い|quà mừng|chúc
ご主人[しゅじん]|chồng (người khác)|chủ nhân
〜て くださいませんか|có thể ~ cho tôi không ạ|`,
  g: [
    ['いただきます／くださいます／やります', 'Nhận từ người trên / người trên cho / cho người dưới', 'Thay cho もらいます／くれます／あげます khi có quan hệ trên-dưới.', [
      'わたし は 部長[ぶちょう] に お土産[みやげ] を いただきました。|Tôi nhận quà từ trưởng phòng.',
      '部長[ぶちょう] が わたし に 本[ほん] を くださいました。|Trưởng phòng đã cho tôi sách.',
    ]],
    ['V て いただきます／くださいます／やります', 'Được người trên V cho / Người trên V cho tôi / V cho người dưới', 'Thể hiện biết ơn với người trên.', [
      'わたし は 部長[ぶちょう] に 推薦状[すいせんじょう] を 書[か]いて いただきました。|Tôi được trưởng phòng viết thư giới thiệu cho.',
      '佐藤[さとう]さん が 書類[しょるい] を チェック して くださいました。|Chị Sato đã kiểm tra giấy tờ giúp tôi.',
    ]],
    ['V て くださいませんか', 'Có thể V cho tôi được không ạ?', 'Rất lịch sự, tương đương 〜ていただけませんか.', [
      'すみません、 もう 一度[いちど] 説明[せつめい]して くださいませんか。|Xin lỗi, anh có thể giải thích lại một lần nữa không ạ?',
      'この 書類[しょるい] に はんこ を 押[お]して くださいませんか。|Anh có thể đóng dấu vào giấy này giúp tôi không ạ?',
    ]],
  ],
  d: [
    '鈴木|グエンさん、 ビザ の 更新[こうしん] は 大丈夫[だいじょうぶ] でした か。|Anh Nguyễn, gia hạn visa ổn chứ?',
    'グエン|はい。 田中[たなか]部長[ぶちょう] に 推薦状[すいせんじょう] を 書[か]いて いただきました。|Vâng. Tôi được trưởng phòng Tanaka viết thư giới thiệu cho.',
    'グエン|それに、 人事[じんじ] の 方[かた] が 書類[しょるい] の 書[か]き方[かた] を 教[おし]えて くださいました。|Hơn nữa, người bên nhân sự còn chỉ tôi cách điền giấy tờ.',
    '鈴木|よかった です ね。|Tốt quá nhỉ.',
    'グエン|はい。 部長[ぶちょう] に 何[なに]か お礼[れい] を したい ん です が……。|Vâng. Tôi muốn cảm ơn trưởng phòng bằng gì đó...',
  ],
});

L({
  n: 42, t: '合格[ごうかく]する ため に 勉強[べんきょう]して います', vt: 'Mục đích & công dụng',
  goal: 'nói mục đích (để...), công dụng (dùng để...), chi phí/thời gian cần.',
  scene: 'Giới thiệu công cụ mới cho team.',
  v: `
包[つつ]みます|gói|bao
沸[わ]かします|đun sôi|phí
混[ま]ぜます|trộn|hỗn
計算[けいさん]します|tính toán|kế toán
管理[かんり]します|quản lý|quản lý
自動化[じどうか]します|tự động hóa|tự động hóa
役[やく]に 立[た]ちます|có ích|dịch lập
道具[どうぐ]|dụng cụ|đạo cụ
ツール|công cụ (tool)|
作業[さぎょう]|công việc, thao tác|tác nghiệp
費用[ひよう]|chi phí|phí dụng
平和[へいわ]|hòa bình|hòa bình
〜ため に|để ~ / vì ~|
〜のに|để (dùng cho) ~|`,
  g: [
    ['V る／N の ため に、 〜', 'Để / vì (mục đích) ~', 'Động từ có ý chí. Khác 〜ように (dùng với động từ không ý chí).', [
      'N3 に 合格[ごうかく]する ため に、 毎日[まいにち] 三時間[さんじかん] 勉強[べんきょう]して います。|Để đỗ N3, mỗi ngày tôi học 3 tiếng.',
      '家族[かぞく] の ため に、 一生懸命[いっしょうけんめい] 働[はたら]きます。|Tôi làm việc chăm chỉ vì gia đình.',
    ]],
    ['V る の に／N に 使[つか]います・役[やく]に 立[た]ちます', 'Dùng để V / có ích cho N', '', [
      'この ツール は テスト を 自動化[じどうか]する の に 使[つか]います。|Công cụ này dùng để tự động hóa test.',
      'この アプリ は 漢字[かんじ] の 勉強[べんきょう] に 役[やく]に 立[た]ちます。|App này có ích cho việc học kanji.',
    ]],
    ['V る の に／N に (thời gian/tiền) かかります', 'Để V thì mất ~', '', [
      'この システム を 作[つく]る の に 半年[はんとし] かかりました。|Làm hệ thống này mất nửa năm.',
      '引[ひ]っ越[こ]し に 十万円[じゅうまんえん] ぐらい かかります。|Chuyển nhà tốn khoảng 100 nghìn yên.',
    ]],
  ],
  d: [
    '佐藤|みなさん、 これ は 新[あたら]しい テスト ツール です。|Mọi người, đây là công cụ test mới.',
    '鈴木|何[なに] に 使[つか]う ん です か。|Dùng vào việc gì vậy?',
    '佐藤|画面[がめん] の テスト を 自動化[じどうか]する の に 使[つか]います。 今[いま] は 一回[いっかい] の テスト に 二時間[にじかん] かかります が、 これ を 使[つか]えば 十分[じゅっぷん] です。|Dùng để tự động hóa test màn hình. Hiện giờ một lần test mất 2 tiếng, nhưng dùng cái này chỉ mất 10 phút.',
    'グエン|すごい です ね。 使[つか]い方[かた] を 覚[おぼ]える ため に、 マニュアル を 読[よ]んで おきます。|Giỏi quá. Để nhớ cách dùng, tôi sẽ đọc hướng dẫn trước.',
  ],
});

L({
  n: 43, t: '雨[あめ] が 降[ふ]りそう です', vt: 'Trông có vẻ... & đi rồi về',
  goal: 'nói "trông có vẻ / sắp..." dựa vào những gì nhìn thấy; "đi làm gì rồi quay lại".',
  scene: 'Chiều tối ở văn phòng, trời chuyển mưa.',
  v: `
増[ふ]えます|tăng|tăng
減[へ]ります|giảm|giảm
上[あ]がります|tăng lên|thượng
下[さ]がります|giảm xuống|hạ
切[き]れます|đứt; hết hạn|thiết
とれます|tuột ra|
落[お]ちます|rơi|lạc
なくなります|hết, mất|
丈夫[じょうぶ]な|bền, chắc|trượng phu
変[へん]な|lạ|biến
幸[しあわ]せな|hạnh phúc|hạnh
うまい|ngon, giỏi|
まずい|dở|
売[う]り上[あ]げ|doanh thu|mại thượng
〜そうです|trông có vẻ ~|
〜て 来[き]ます|đi ~ rồi quay lại|lai`,
  g: [
    ['V(ます-bỏ ます) そう です', 'Có vẻ sắp V', 'Dự đoán dựa vào quan sát trực tiếp.', [
      '雨[あめ] が 降[ふ]りそう です ね。|Trông có vẻ sắp mưa nhỉ.',
      'この ままだと、 締[し]め切[き]り に 遅[おく]れそう です。|Cứ thế này thì có vẻ sẽ trễ hạn.',
    ]],
    ['い-adj (bỏ い)／な-adj そう です', 'Trông có vẻ (adj)', 'いい→よさそう, ない→なさそう. Không dùng với tính từ nhìn là biết (đẹp, đỏ...).', [
      'その ケーキ、 おいしそう です ね。|Cái bánh đó trông ngon nhỉ.',
      '部長[ぶちょう] は 今日[きょう] 忙[いそが]しそう です。|Hôm nay trưởng phòng trông có vẻ bận.',
    ]],
    ['V て 来[き]ます', 'Đi V rồi quay lại', '', [
      'ちょっと コンビニ で 傘[かさ] を 買[か]って 来[き]ます。|Tôi đi mua ô ở cửa hàng tiện lợi rồi quay lại.',
      '資料[しりょう] を 取[と]って 来[き]ます。|Tôi đi lấy tài liệu rồi quay lại.',
    ]],
  ],
  d: [
    '佐藤|あ、 空[そら] が 暗[くら]い です ね。 雨[あめ] が 降[ふ]りそう です。|Ơ, trời tối quá. Có vẻ sắp mưa.',
    'グエン|しまった、 傘[かさ] を 持[も]って 来[き]ません でした。|Chết, tôi không mang ô.',
    '佐藤|下[した] の コンビニ で 買[か]って 来[き]たら？|Hay anh xuống cửa hàng tiện lợi dưới tòa nhà mua?',
    'グエン|そう します。 ちょっと 行[い]って 来[き]ます。 佐藤[さとう]さん、 何[なに]か 要[い]ります か。|Tôi làm vậy. Tôi đi một chút rồi về. Chị Sato có cần gì không?',
    '佐藤|じゃ、 温[あたた]かい お茶[ちゃ] を お願[ねが]いします。 寒[さむ]そう です から。|Vậy nhờ anh mua trà nóng. Trông có vẻ lạnh.',
  ],
});

L({
  n: 44, t: '飲[の]みすぎました', vt: 'Quá..., dễ/khó..., làm cho...',
  goal: 'nói "quá mức", "dễ/khó làm", và đưa ra lựa chọn/quyết định.',
  scene: 'Sáng hôm sau tiệc tất niên (忘年会).',
  v: `
泣[な]きます|khóc|khấp
笑[わら]います|cười|tiếu
眠[ねむ]ります|ngủ|miên
乾[かわ]きます|khô|can
濡[ぬ]れます|ướt|nhu
滑[すべ]ります|trượt|hoạt
起[お]きます|(sự cố) xảy ra|khởi
調節[ちょうせつ]します|điều chỉnh|điều tiết
安全[あんぜん]な|an toàn|an toàn
危険[きけん]な|nguy hiểm|nguy hiểm
濃[こ]い|đậm|nùng
薄[うす]い|nhạt, mỏng|bạc
忘年会[ぼうねんかい]|tiệc tất niên|vong niên hội
二日酔[ふつかよ]い|say xỉn hôm sau|nhị nhật túy
〜すぎます|quá ~|
〜やすい／〜にくい|dễ ~ / khó ~|`,
  g: [
    ['V(ます-bỏ ます)／adj (bỏ い, な) すぎます', 'Quá ~', 'Mức độ vượt quá, thường mang nghĩa không tốt.', [
      '昨日[きのう] の 忘年会[ぼうねんかい] で 飲[の]みすぎました。|Hôm qua ở tiệc tất niên tôi uống quá nhiều.',
      'この 関数[かんすう] は 長[なが]すぎます。 分[わ]けましょう。|Hàm này dài quá. Tách ra đi.',
    ]],
    ['V(ます-bỏ ます) やすい／にくい です', 'Dễ V / khó V', 'Chia như tính từ い.', [
      'この 画面[がめん] は 使[つか]いやすい です。|Màn hình này dễ dùng.',
      'この コード は 読[よ]みにくい です から、 コメント を 書[か]いて ください。|Code này khó đọc nên hãy viết comment.',
    ]],
    ['い-adj (bỏ い) く／な-adj に／N に します', 'Làm cho (cái gì) trở nên ~', 'Chủ động thay đổi (khác 〜くなります là tự thay đổi).', [
      '文字[もじ] を もう 少[すこ]し 大[おお]きく して ください。|Hãy làm chữ to hơn một chút.',
      '部屋[へや] を きれい に しましょう。|Dọn phòng cho sạch nào.',
    ]],
    ['N に します', 'Chọn / quyết định N', '', [
      '飲[の]み物[もの] は コーヒー に します。|Đồ uống thì tôi chọn cà phê.',
      '会議[かいぎ] は 金曜日[きんようび] に しましょう。|Chọn họp vào thứ Sáu nhé.',
    ]],
  ],
  d: [
    '鈴木|グエンさん、 おはよう ございます。 顔色[かおいろ] が 悪[わる]い です ね。|Anh Nguyễn, chào buổi sáng. Sắc mặt anh kém quá.',
    'グエン|昨日[きのう] の 忘年会[ぼうねんかい] で ちょっと 飲[の]みすぎました。|Hôm qua ở tiệc tất niên tôi uống hơi quá.',
    '鈴木|日本[にほん] の お酒[さけ] は 飲[の]みやすい です から ね。|Rượu Nhật dễ uống mà.',
    'グエン|はい……。 今日[きょう] の お昼[ひる] は 軽[かる]い もの に します。|Vâng... Trưa nay tôi chọn món gì nhẹ thôi.',
    '鈴木|お水[みず] を たくさん 飲[の]んだ ほう が いい です よ。|Anh nên uống nhiều nước đấy.',
  ],
});

L({
  n: 45, t: 'エラー が 出[で]た 場合[ばあい] は、 連絡[れんらく]して ください', vt: 'Trường hợp & ...vậy mà',
  goal: 'nói hướng dẫn cho từng trường hợp; than phiền "vậy mà...".',
  scene: 'Viết hướng dẫn xử lý sự cố cho khách.',
  v: `
信[しん]じます|tin|tín
キャンセルします|hủy|
知[し]らせます|thông báo|tri
保証書[ほしょうしょ]|giấy bảo hành|bảo chứng thư
領収書[りょうしゅうしょ]|hóa đơn|lĩnh thu thư
故障[こしょう]|hỏng hóc|cố chướng
停電[ていでん]|mất điện|đình điện
緊急[きんきゅう]|khẩn cấp|khẩn cấp
対応[たいおう]|xử lý, đối ứng|đối ứng
担当者[たんとうしゃ]|người phụ trách|đảm đương giả
〜場合[ばあい]は|trong trường hợp ~|trường hợp
〜のに|vậy mà ~|`,
  g: [
    ['V る／V ない／V た／adj／N の 場合[ばあい] は、 〜', 'Trong trường hợp ~ thì ~', 'Hay dùng trong hướng dẫn, quy định.', [
      'ログイン できない 場合[ばあい] は、 パスワード を リセット して ください。|Trường hợp không đăng nhập được, hãy reset mật khẩu.',
      '緊急[きんきゅう] の 場合[ばあい] は、 この 番号[ばんごう] に 電話[でんわ]して ください。|Trường hợp khẩn cấp, hãy gọi số này.',
    ]],
    ['(thể thông thường) のに、 〜', '~ vậy mà ~', 'Kết quả trái với mong đợi; thường kèm bất mãn, tiếc nuối. な-adj/N: 〜なのに.', [
      '昨日[きのう] 修正[しゅうせい]した のに、 また 同[おな]じ エラー が 出[で]ました。|Hôm qua đã sửa rồi vậy mà lại ra lỗi y như vậy.',
      '約束[やくそく]した のに、 彼[かれ] は 来[き]ませんでした。|Đã hẹn rồi vậy mà anh ấy không đến.',
    ]],
  ],
  d: [
    '山本|グエンさん、 また エラー が 出[で]ました。 先週[せんしゅう] 直[なお]して もらった のに……。|Anh Nguyễn, lại có lỗi rồi. Tuần trước đã nhờ sửa rồi vậy mà...',
    'グエン|大変[たいへん] 申[もう]し訳[わけ]ございません。 すぐ 原因[げんいん] を 調査[ちょうさ]します。|Tôi vô cùng xin lỗi. Tôi sẽ điều tra nguyên nhân ngay.',
    'グエン|また 同[おな]じ エラー が 出[で]た 場合[ばあい] は、 画面[がめん] の 写真[しゃしん] を 撮[と]って 送[おく]って いただけませんか。|Trường hợp lại ra lỗi như vậy, anh có thể chụp ảnh màn hình gửi giúp tôi được không ạ?',
    '山本|分[わ]かりました。 急[いそ]ぎ の 場合[ばあい] は どう すれば いい です か。|Tôi hiểu rồi. Trường hợp gấp thì làm thế nào?',
    'グエン|お急[いそ]ぎ の 場合[ばあい] は、 わたし の 携帯[けいたい] に お電話[でんわ] ください。|Trường hợp gấp, xin hãy gọi vào điện thoại di động của tôi.',
  ],
});

L({
  n: 46, t: '今[いま] 確認[かくにん]して いる ところ です', vt: 'Đúng lúc... / Vừa mới... / Chắc chắn là...',
  goal: 'báo cáo trạng thái công việc chính xác (sắp / đang / vừa xong); nói điều chắc chắn theo logic.',
  scene: 'Trưởng phòng hỏi tiến độ trong ngày.',
  v: `
渡[わた]します|đưa, trao|độ
帰[かえ]って 来[き]ます|trở về|quy lai
出[で]ます|(xe) xuất phát|xuất
届[とど]きます|được gửi đến|giới
入学[にゅうがく]します|nhập học|nhập học
焼[や]きます|nướng|thiêu
留守[るす]|vắng nhà|lưu thủ
宅配便[たくはいびん]|chuyển phát tận nhà|trạch phối tiện
原因[げんいん]|nguyên nhân|nguyên nhân
ちょうど|vừa đúng|
たった今[いま]|vừa mới đây|kim
〜ところです|đúng lúc ~|
〜たばかりです|vừa mới ~|
〜はずです|chắc chắn là ~|`,
  g: [
    ['V る／V て いる／V た ところ です', 'Sắp V / đang V / vừa V xong', 'Nhấn mạnh thời điểm của hành động — rất hay dùng khi báo tiến độ.', [
      'これから テスト を 始[はじ]める ところ です。|Tôi sắp bắt đầu test.',
      '今[いま] 原因[げんいん] を 調[しら]べて いる ところ です。|Tôi đang điều tra nguyên nhân.',
    ]],
    ['V た ところ です', 'Vừa mới V xong (ngay lúc này)', '', [
      'たった今[いま] 修正[しゅうせい] が 終[お]わった ところ です。|Tôi vừa sửa xong ngay lúc này.',
      '会議[かいぎ] が ちょうど 終[お]わった ところ です。|Cuộc họp vừa đúng lúc kết thúc.',
    ]],
    ['V た ばかり です', 'Mới V (cảm giác chưa lâu)', 'Khoảng thời gian có thể dài, theo cảm nhận người nói.', [
      'まだ 日本[にほん] に 来[き]た ばかり です から、 よく 分[わ]かりません。|Tôi mới đến Nhật nên chưa hiểu lắm.',
      'この パソコン は 先月[せんげつ] 買[か]った ばかり なのに、 もう 壊[こわ]れました。|Máy tính này mới mua tháng trước vậy mà đã hỏng.',
    ]],
    ['(thể thông thường) はず です', 'Chắc chắn là ~ (theo lý)', 'Kết luận dựa trên căn cứ. な-adj: 〜なはず, N: 〜のはず.', [
      '昨日[きのう] 送[おく]りました から、 今日[きょう] 届[とど]く はず です。|Hôm qua đã gửi nên hôm nay chắc chắn sẽ đến.',
      '佐藤[さとう]さん は 中国語[ちゅうごくご] が 分[わ]かる はず です。 北京[ぺきん] に 住[す]んで いました から。|Chị Sato chắc chắn hiểu tiếng Trung, vì đã sống ở Bắc Kinh.',
    ]],
  ],
  d: [
    '田中|グエンさん、 例[れい] の 不具合[ふぐあい] は どう です か。|Anh Nguyễn, cái bug đó thế nào rồi?',
    'グエン|今[いま] 原因[げんいん] を 調[しら]べて いる ところ です。 ログ を 確認[かくにん]した ところ、 データベース の 問題[もんだい] の よう です。|Tôi đang điều tra nguyên nhân. Kiểm tra log thì có vẻ là vấn đề cơ sở dữ liệu.',
    '田中|そう です か。 修正[しゅうせい] は 今日[きょう] 中[じゅう] に 終[お]わります か。|Vậy à. Sửa có xong trong hôm nay không?',
    'グエン|はい、 原因[げんいん] が 分[わ]かれば、 一時間[いちじかん] で 終[お]わる はず です。|Vâng, nếu biết nguyên nhân thì chắc chắn 1 tiếng là xong.',
    '田中|分[わ]かりました。 終[お]わったら 報告[ほうこく]して ください。|Tôi hiểu rồi. Xong thì báo cáo nhé.',
  ],
});

L({
  n: 47, t: '来週[らいしゅう] 新[あたら]しい 人[ひと] が 来[く]る そう です', vt: 'Nghe nói... / Có vẻ như...',
  goal: 'truyền đạt tin nghe được, nói phỏng đoán dựa vào tình hình; mùi/vị/âm thanh.',
  scene: 'Đồng nghiệp bàn tán tin mới trong công ty.',
  v: `
集[あつ]まります|tập trung|tập
別[わか]れます|chia tay|biệt
長生[ながい]きします|sống lâu|trường sinh
音[おと]が します|có tiếng, nghe thấy âm thanh|âm
声[こえ]|giọng nói|thanh
音[おと]|âm thanh|âm
におい|mùi|
味[あじ]|vị|vị
人事[じんじ]|nhân sự|nhân sự
異動[いどう]|điều chuyển (bộ phận)|dị động
噂[うわさ]|tin đồn|
〜に よると|theo ~|
〜そうです|nghe nói ~|
〜ようです|có vẻ như ~|`,
  g: [
    ['(thể thông thường) そう です', 'Nghe nói ~', 'Truyền đạt thông tin từ nguồn khác. Nguồn: 〜に よると.', [
      '人事[じんじ] の 話[はなし] に よると、 来週[らいしゅう] 新[あたら]しい エンジニア が 入[はい]る そう です。|Theo bên nhân sự, nghe nói tuần sau có kỹ sư mới vào.',
      '天気予報[てんきよほう] に よると、 明日[あした] は 雪[ゆき] が 降[ふ]る そう です。|Theo dự báo, nghe nói mai có tuyết.',
    ]],
    ['(thể thông thường) よう です', 'Có vẻ như ~ (phán đoán từ tình hình)', 'な-adj: 〜なようです; N: 〜のようです.', [
      '会議室[かいぎしつ] に だれ も いない よう です。|Có vẻ như trong phòng họp không có ai.',
      '部長[ぶちょう] は 風邪[かぜ] の よう です。|Có vẻ như trưởng phòng bị cảm.',
    ]],
    ['音[おと]／声[こえ]／におい／味[あじ] が します', 'Nghe thấy tiếng / ngửi thấy mùi / có vị', '', [
      '隣[となり] の 部屋[へや] から 変[へん]な 音[おと] が します。|Từ phòng bên có tiếng lạ.',
      'この お茶[ちゃ] は 花[はな] の におい が します。|Trà này có mùi hoa.',
    ]],
  ],
  d: [
    '鈴木|グエンさん、 聞[き]きました か。 佐藤[さとう]さん、 来月[らいげつ] から 大阪[おおさか] 支社[ししゃ] に 異動[いどう] する そう です よ。|Anh Nguyễn nghe chưa? Nghe nói chị Sato từ tháng sau chuyển sang chi nhánh Osaka đấy.',
    'グエン|えっ、 本当[ほんとう] です か。 寂[さび]しく なります ね。|Hả, thật ạ? Sẽ buồn lắm nhỉ.',
    '鈴木|部長[ぶちょう] の 話[はなし] に よると、 新[あたら]しい プロジェクト の リーダー に なる そう です。|Theo lời trưởng phòng, nghe nói chị ấy sẽ làm trưởng dự án mới.',
    'グエン|佐藤[さとう]さん、 最近[さいきん] 忙[いそが]しそう でした が、 その 準備[じゅんび] だった よう です ね。|Dạo này chị Sato trông có vẻ bận, có vẻ là đang chuẩn bị chuyện đó nhỉ.',
  ],
});

L({
  n: 48, t: '休[やす]ませて いただけませんか', vt: 'Thể sai khiến',
  goal: 'nói "bắt / cho phép ai làm gì"; xin phép rất lịch sự với cấp trên.',
  scene: 'Nguyễn xin nghỉ phép để về Việt Nam dự đám cưới em gái.',
  v: `
降[お]ろします|hạ xuống, cho xuống|giáng
届[とど]けます|giao đến|giới
世話[せわ]を します|chăm sóc|thế thoại
録音[ろくおん]します|ghi âm|lục âm
嫌[いや]な|không thích|hiềm
有給休暇[ゆうきゅうきゅうか]|nghỉ phép có lương|hữu cấp hưu hạ
結婚式[けっこんしき]|đám cưới|kết hôn thức
妹[いもうと]|em gái (tôi)|muội
自由[じゆう]に|tự do|tự do
〜させます|bắt / cho phép ~|
〜させて いただけませんか|cho phép tôi ~ được không ạ|`,
  g: [
    ['Thể sai khiến', 'Bắt / cho phép (ai) V', 'Nhóm I: âm trước ます đổi sang hàng あ + せます (行かせます). Nhóm II: bỏ ます + させます. Nhóm III: させます, 来[こ]させます.', [
      '行[い]きます → 行[い]かせます、 読[よ]みます → 読[よ]ませます|đi → bắt/cho đi, đọc → bắt/cho đọc',
      '食[た]べます → 食[た]べさせます、 します → させます|ăn → bắt/cho ăn, làm → bắt/cho làm',
    ]],
    ['N(người) を／に V(sai khiến)', 'Bắt / cho (ai) V', 'Tự động từ: người đi với を; tha động từ: người đi với に.', [
      '部長[ぶちょう] は 新人[しんじん] に 議事録[ぎじろく] を 書[か]かせます。|Trưởng phòng bắt nhân viên mới viết biên bản họp.',
      '子[こ]ども に 好[す]きな こと を させたい です。|Tôi muốn cho con làm điều nó thích.',
    ]],
    ['V(sai khiến) て いただけませんか', 'Cho phép tôi V được không ạ?', 'Xin phép rất lịch sự — dùng với cấp trên, khách hàng.', [
      '来月[らいげつ] 一週間[いっしゅうかん] 休[やす]ませて いただけませんか。|Tháng sau anh cho phép tôi nghỉ một tuần được không ạ?',
      'この 件[けん] は 少[すこ]し 考[かんが]えさせて いただけませんか。|Về việc này, cho phép tôi suy nghĩ thêm một chút được không ạ?',
    ]],
  ],
  d: [
    'グエン|部長[ぶちょう]、 今[いま] お時間[じかん] よろしい でしょう か。|Trưởng phòng, bây giờ anh có thời gian không ạ?',
    '田中|はい、 どうぞ。|Được, anh nói đi.',
    'グエン|実[じつ]は 来月[らいげつ]、 ベトナム で 妹[いもうと] の 結婚式[けっこんしき] が ある ん です。 五日間[いつかかん] 休[やす]ませて いただけませんか。|Thực ra tháng sau có đám cưới em gái tôi ở Việt Nam. Anh cho phép tôi nghỉ 5 ngày được không ạ?',
    '田中|おめでとう ございます。 もちろん いい です よ。 仕事[しごと] の 引[ひ]き継[つ]ぎ だけ お願[ねが]いします。|Chúc mừng anh. Tất nhiên là được. Chỉ nhờ anh bàn giao công việc thôi.',
    'グエン|ありがとう ございます。 鈴木[すずき]さん に 説明[せつめい]して おきます。|Cảm ơn anh. Tôi sẽ giải thích trước cho anh Suzuki.',
  ],
});

L({
  n: 49, t: '部長[ぶちょう] は いらっしゃいます か', vt: 'Tôn kính ngữ (尊敬語)',
  goal: 'nói về hành động của cấp trên, khách hàng một cách tôn trọng.',
  scene: 'Khách hàng đến văn phòng; Nguyễn tiếp đón.',
  v: `
いらっしゃいます|(tôn kính) đi / đến / ở|
召[め]し上[あ]がります|(tôn kính) ăn / uống|triệu thượng
おっしゃいます|(tôn kính) nói|
なさいます|(tôn kính) làm|
ご覧[らん]に なります|(tôn kính) xem|lãm
ご存[ぞん]じです|(tôn kính) biết|tồn
お休[やす]みに なります|(tôn kính) nghỉ, ngủ|hưu
お掛[か]けください|xin mời ngồi|quải
お待[ま]ちください|xin vui lòng chờ|đãi
社長[しゃちょう]|giám đốc|xã trưởng
お客様[きゃくさま]|khách hàng|khách dạng
尊敬語[そんけいご]|tôn kính ngữ|tôn kính ngữ`,
  g: [
    ['Động từ tôn kính đặc biệt', 'Từ thay thế khi nói về người trên', '行く/来る/いる → いらっしゃる; 食べる/飲む → 召し上がる; 言う → おっしゃる; する → なさる; 見る → ご覧になる; 知っている → ご存じだ.', [
      '田中[たなか]部長[ぶちょう] は 会議室[かいぎしつ] に いらっしゃいます。|Trưởng phòng Tanaka đang ở phòng họp.',
      '山本[やまもと]様[さま] は コーヒー を 召[め]し上[あ]がります か。|Anh Yamamoto có dùng cà phê không ạ?',
    ]],
    ['お V(ます-bỏ ます) に なります', 'Dạng tôn kính chung', 'Dùng cho hầu hết động từ không có dạng đặc biệt. Danh động từ: ご + N + に なります.', [
      '社長[しゃちょう] は もう お帰[かえ]り に なりました。|Giám đốc đã về rồi ạ.',
      'この 資料[しりょう] を お読[よ]み に なりました か。|Anh đã đọc tài liệu này chưa ạ?',
    ]],
    ['V(bị động) — dạng tôn kính', 'Tôn kính bằng thể bị động', 'Nhẹ hơn お〜になります, rất hay dùng trong công ty.', [
      '部長[ぶちょう] は 何時[なんじ] に 戻[もど]られます か。|Trưởng phòng mấy giờ quay lại ạ?',
      '山本[やまもと]さん は 来週[らいしゅう] 出張[しゅっちょう] される そう です。|Nghe nói anh Yamamoto tuần sau đi công tác.',
    ]],
    ['お V(ます-bỏ ます) ください', 'Xin mời ~ (rất lịch sự)', 'Dùng khi mời khách.', [
      'どうぞ、 こちら に お掛[か]け ください。|Xin mời anh ngồi đây.',
      '少々[しょうしょう] お待[ま]ち ください。|Xin vui lòng đợi một chút.',
    ]],
  ],
  d: [
    'グエン|いらっしゃいませ。 山本[やまもと]様[さま] で いらっしゃいます ね。|Xin chào quý khách. Anh là anh Yamamoto phải không ạ?',
    '山本|はい。 田中[たなか]部長[ぶちょう] は いらっしゃいます か。|Vâng. Trưởng phòng Tanaka có ở đây không ạ?',
    'グエン|はい、 会議室[かいぎしつ] で お待[ま]ち です。 どうぞ こちら へ。|Có ạ, anh ấy đang chờ ở phòng họp. Mời anh đi lối này.',
    'グエン|お飲[の]み物[もの] は 何[なに] を 召[め]し上[あ]がります か。|Anh dùng đồ uống gì ạ?',
    '山本|じゃ、 お茶[ちゃ] を お願[ねが]いします。|Vậy cho tôi trà.',
  ],
});

L({
  n: 50, t: 'わたし が ご案内[あんない]します', vt: 'Khiêm nhường ngữ (謙譲語)',
  goal: 'nói về hành động của mình (và công ty mình) một cách khiêm nhường với khách hàng.',
  scene: 'Nguyễn tự giới thiệu và thuyết trình trước khách hàng.',
  v: `
参[まい]ります|(khiêm nhường) đi / đến|tham
おります|(khiêm nhường) ở, có|
いただきます|(khiêm nhường) ăn / uống / nhận|
申[もう]します|(khiêm nhường) nói, tên là|thân
いたします|(khiêm nhường) làm|
拝見[はいけん]します|(khiêm nhường) xem|bái kiến
存[ぞん]じて おります|(khiêm nhường) biết|tồn
伺[うかが]います|(khiêm nhường) hỏi; đến thăm|tý
お目[め]に かかります|(khiêm nhường) gặp|mục
弊社[へいしゃ]|công ty chúng tôi|tệ xã
御社[おんしゃ]|quý công ty (khi nói)|ngự xã
謙譲語[けんじょうご]|khiêm nhường ngữ|khiêm nhượng ngữ`,
  g: [
    ['Động từ khiêm nhường đặc biệt', 'Hạ mình khi nói về hành động của mình', '行く/来る → 参る; いる → おる; 言う → 申す; する → いたす; 見る → 拝見する; 食べる/もらう → いただく; 聞く/訪ねる → 伺う; 会う → お目にかかる.', [
      'サクラシステム の グエン と 申[もう]します。|Tôi tên là Nguyễn, của công ty Sakura System.',
      '明日[あした] 十時[じゅうじ] に 御社[おんしゃ] へ 伺[うかが]います。|10 giờ sáng mai tôi sẽ đến thăm quý công ty.',
    ]],
    ['お V(ます-bỏ ます) します／ご N します', 'Dạng khiêm nhường chung', 'Dùng khi mình làm gì đó cho người trên/khách.', [
      'わたし が 会議室[かいぎしつ] まで ご案内[あんない]します。|Tôi xin dẫn anh đến phòng họp.',
      '資料[しりょう] は 後[あと]で メール で お送[おく]りします。|Tài liệu tôi xin gửi qua email sau ạ.',
    ]],
    ['でございます／〜ております', 'Cách nói rất trang trọng', 'です → でございます; 〜ています → 〜ております.', [
      'お手洗[てあら]い は あちら で ございます。|Nhà vệ sinh ở phía kia ạ.',
      'いつも お世話[せわ]に なって おります。|Cảm ơn quý vị luôn giúp đỡ chúng tôi. (câu mở đầu email/điện thoại)',
    ]],
  ],
  d: [
    'グエン|いつも お世話[せわ]に なって おります。 サクラシステム の グエン と 申[もう]します。|Cảm ơn quý vị luôn giúp đỡ. Tôi là Nguyễn, công ty Sakura System.',
    '山本|ABC商事[しょうじ] の 山本[やまもと] です。 よろしく お願[ねが]いします。|Tôi là Yamamoto bên ABC. Rất mong được giúp đỡ.',
    'グエン|本日[ほんじつ] は 新[あたら]しい システム に ついて ご説明[せつめい] いたします。 まず、 画面[がめん] を ご覧[らん] ください。|Hôm nay tôi xin trình bày về hệ thống mới. Trước tiên, xin mời anh xem màn hình.',
    '山本|分[わ]かりやすい です ね。 資料[しりょう] を いただけます か。|Dễ hiểu quá. Tôi có thể nhận tài liệu được không?',
    'グエン|はい、 本日[ほんじつ] 中[ちゅう] に メール で お送[おく]り いたします。 以上[いじょう] で ございます。|Vâng, trong hôm nay tôi xin gửi qua email. Phần trình bày của tôi đến đây là hết ạ.',
  ],
});

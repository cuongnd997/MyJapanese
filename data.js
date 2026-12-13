// Dữ liệu học — bạn có thể tự sửa/thêm trực tiếp trong file này.

// Kana: mỗi hàng = [chữ hiragana cách nhau bởi dấu cách, romaji tương ứng]
// Katakana được tự sinh từ hiragana.
window.KANA = {
  basic: [
    ['あ い う え お', 'a i u e o'],
    ['か き く け こ', 'ka ki ku ke ko'],
    ['さ し す せ そ', 'sa shi su se so'],
    ['た ち つ て と', 'ta chi tsu te to'],
    ['な に ぬ ね の', 'na ni nu ne no'],
    ['は ひ ふ へ ほ', 'ha hi fu he ho'],
    ['ま み む め も', 'ma mi mu me mo'],
    ['や ゆ よ', 'ya yu yo'],
    ['ら り る れ ろ', 'ra ri ru re ro'],
    ['わ を ん', 'wa wo n'],
  ],
  daku: [
    ['が ぎ ぐ げ ご', 'ga gi gu ge go'],
    ['ざ じ ず ぜ ぞ', 'za ji zu ze zo'],
    ['だ ぢ づ で ど', 'da ji zu de do'],
    ['ば び ぶ べ ぼ', 'ba bi bu be bo'],
    ['ぱ ぴ ぷ ぺ ぽ', 'pa pi pu pe po'],
  ],
  yoon: [
    ['きゃ きゅ きょ', 'kya kyu kyo'],
    ['しゃ しゅ しょ', 'sha shu sho'],
    ['ちゃ ちゅ ちょ', 'cha chu cho'],
    ['にゃ にゅ にょ', 'nya nyu nyo'],
    ['ひゃ ひゅ ひょ', 'hya hyu hyo'],
    ['みゃ みゅ みょ', 'mya myu myo'],
    ['りゃ りゅ りょ', 'rya ryu ryo'],
    ['ぎゃ ぎゅ ぎょ', 'gya gyu gyo'],
    ['じゃ じゅ じょ', 'ja ju jo'],
    ['びゃ びゅ びょ', 'bya byu byo'],
    ['ぴゃ ぴゅ ぴょ', 'pya pyu pyo'],
  ],
};

// Cách gõ romaji khác vẫn được tính đúng
window.KANA_ALT = {
  shi: ['si'], chi: ['ti'], tsu: ['tu'], fu: ['hu'], ji: ['zi', 'di'], zu: ['du'],
  wo: ['o'], n: ['nn'], sha: ['sya'], shu: ['syu'], sho: ['syo'],
  cha: ['tya', 'cya'], chu: ['tyu', 'cyu'], cho: ['tyo', 'cyo'],
  ja: ['zya', 'jya'], ju: ['zyu', 'jyu'], jo: ['zyo', 'jyo'],
};

// Từ vựng N5: [từ, cách đọc, nghĩa tiếng Việt, âm Hán Việt]
window.VOCAB_N5 = [
  ['一', 'いち', 'một', 'nhất'],
  ['二', 'に', 'hai', 'nhị'],
  ['三', 'さん', 'ba', 'tam'],
  ['四', 'よん / し', 'bốn', 'tứ'],
  ['五', 'ご', 'năm', 'ngũ'],
  ['六', 'ろく', 'sáu', 'lục'],
  ['七', 'なな / しち', 'bảy', 'thất'],
  ['八', 'はち', 'tám', 'bát'],
  ['九', 'きゅう / く', 'chín', 'cửu'],
  ['十', 'じゅう', 'mười', 'thập'],
  ['百', 'ひゃく', 'một trăm', 'bách'],
  ['千', 'せん', 'một nghìn', 'thiên'],
  ['万', 'まん', 'mười nghìn', 'vạn'],
  ['円', 'えん', 'yên (tiền Nhật)', 'viên'],
  ['今', 'いま', 'bây giờ', 'kim'],
  ['今日', 'きょう', 'hôm nay', 'kim nhật'],
  ['明日', 'あした', 'ngày mai', 'minh nhật'],
  ['昨日', 'きのう', 'hôm qua', 'tạc nhật'],
  ['毎日', 'まいにち', 'mỗi ngày', 'mỗi nhật'],
  ['時間', 'じかん', 'thời gian; tiếng (giờ)', 'thời gian'],
  ['午前', 'ごぜん', 'buổi sáng (AM)', 'ngọ tiền'],
  ['午後', 'ごご', 'buổi chiều (PM)', 'ngọ hậu'],
  ['先週', 'せんしゅう', 'tuần trước', 'tiên chu'],
  ['来週', 'らいしゅう', 'tuần sau', 'lai chu'],
  ['月曜日', 'げつようび', 'thứ Hai', 'nguyệt diệu nhật'],
  ['金曜日', 'きんようび', 'thứ Sáu', 'kim diệu nhật'],
  ['私', 'わたし', 'tôi', 'tư'],
  ['人', 'ひと', 'người', 'nhân'],
  ['学生', 'がくせい', 'sinh viên, học sinh', 'học sinh'],
  ['先生', 'せんせい', 'giáo viên', 'tiên sinh'],
  ['会社員', 'かいしゃいん', 'nhân viên công ty', 'hội xã viên'],
  ['友達', 'ともだち', 'bạn bè', 'hữu đạt'],
  ['家族', 'かぞく', 'gia đình', 'gia tộc'],
  ['名前', 'なまえ', 'tên', 'danh tiền'],
  ['会社', 'かいしゃ', 'công ty', 'hội xã'],
  ['学校', 'がっこう', 'trường học', 'học hiệu'],
  ['家', 'いえ', 'nhà', 'gia'],
  ['駅', 'えき', 'nhà ga', 'dịch'],
  ['銀行', 'ぎんこう', 'ngân hàng', 'ngân hàng'],
  ['病院', 'びょういん', 'bệnh viện', 'bệnh viện'],
  ['国', 'くに', 'đất nước', 'quốc'],
  ['日本', 'にほん', 'Nhật Bản', 'nhật bản'],
  ['日本語', 'にほんご', 'tiếng Nhật', 'nhật bản ngữ'],
  ['水', 'みず', 'nước', 'thủy'],
  ['電話', 'でんわ', 'điện thoại', 'điện thoại'],
  ['電車', 'でんしゃ', 'tàu điện', 'điện xa'],
  ['車', 'くるま', 'ô tô', 'xa'],
  ['本', 'ほん', 'sách', 'bản'],
  ['仕事', 'しごと', 'công việc', 'sĩ sự'],
  ['質問', 'しつもん', 'câu hỏi', 'chất vấn'],
  ['問題', 'もんだい', 'vấn đề; câu hỏi (bài thi)', 'vấn đề'],
  ['意味', 'いみ', 'ý nghĩa', 'ý vị'],
  ['天気', 'てんき', 'thời tiết', 'thiên khí'],
  ['行きます', 'いきます', 'đi', 'hành'],
  ['来ます', 'きます', 'đến', 'lai'],
  ['帰ります', 'かえります', 'về (nhà, nước)', 'quy'],
  ['食べます', 'たべます', 'ăn', 'thực'],
  ['飲みます', 'のみます', 'uống', 'ẩm'],
  ['見ます', 'みます', 'xem, nhìn', 'kiến'],
  ['聞きます', 'ききます', 'nghe; hỏi', 'văn'],
  ['話します', 'はなします', 'nói chuyện', 'thoại'],
  ['読みます', 'よみます', 'đọc', 'độc'],
  ['書きます', 'かきます', 'viết', 'thư'],
  ['買います', 'かいます', 'mua', 'mãi'],
  ['休みます', 'やすみます', 'nghỉ', 'hưu'],
  ['働きます', 'はたらきます', 'làm việc', 'động'],
  ['起きます', 'おきます', 'thức dậy', 'khởi'],
  ['寝ます', 'ねます', 'ngủ', 'tẩm'],
  ['始めます', 'はじめます', 'bắt đầu', 'thủy'],
  ['終わります', 'おわります', 'kết thúc', 'chung'],
  ['待ちます', 'まちます', 'chờ', 'đãi'],
  ['使います', 'つかいます', 'sử dụng', 'sử'],
  ['作ります', 'つくります', 'làm, tạo ra', 'tác'],
  ['送ります', 'おくります', 'gửi', 'tống'],
  ['分かります', 'わかります', 'hiểu', 'phân'],
  ['勉強します', 'べんきょうします', 'học', 'miễn cưỡng (!)'],
  ['大きい', 'おおきい', 'to, lớn', 'đại'],
  ['小さい', 'ちいさい', 'nhỏ', 'tiểu'],
  ['新しい', 'あたらしい', 'mới', 'tân'],
  ['古い', 'ふるい', 'cũ', 'cổ'],
  ['高い', 'たかい', 'cao; đắt', 'cao'],
  ['安い', 'やすい', 'rẻ', 'an'],
  ['忙しい', 'いそがしい', 'bận', 'mang'],
  ['難しい', 'むずかしい', 'khó', 'nan'],
  ['簡単', 'かんたん', 'đơn giản, dễ', 'giản đơn'],
  ['大丈夫', 'だいじょうぶ', 'ổn, không sao', 'đại trượng phu'],
  ['元気', 'げんき', 'khỏe', 'nguyên khí'],
  ['大切', 'たいせつ', 'quan trọng, quý', 'đại thiết'],
  ['便利', 'べんり', 'tiện lợi', 'tiện lợi'],
];

// Từ vựng IT / công việc: cùng cấu trúc
window.VOCAB_IT = [
  ['会議', 'かいぎ', 'cuộc họp', 'hội nghị'],
  ['会議室', 'かいぎしつ', 'phòng họp', 'hội nghị thất'],
  ['事務所', 'じむしょ', 'văn phòng', 'sự vụ sở'],
  ['社長', 'しゃちょう', 'giám đốc', 'xã trưởng'],
  ['部長', 'ぶちょう', 'trưởng phòng/bộ phận', 'bộ trưởng'],
  ['上司', 'じょうし', 'cấp trên', 'thượng ti'],
  ['同僚', 'どうりょう', 'đồng nghiệp', 'đồng liêu'],
  ['お客様', 'おきゃくさま', 'khách hàng (kính ngữ)', 'khách dạng'],
  ['資料', 'しりょう', 'tài liệu', 'tư liệu'],
  ['予定', 'よてい', 'dự định, lịch', 'dự định'],
  ['締め切り', 'しめきり', 'hạn chót (deadline)', 'đế thiết'],
  ['進捗', 'しんちょく', 'tiến độ', ''],
  ['要件', 'ようけん', 'yêu cầu (requirement)', 'yếu kiện'],
  ['仕様', 'しよう', 'đặc tả (spec)', 'sĩ dạng'],
  ['仕様書', 'しようしょ', 'tài liệu đặc tả', 'sĩ dạng thư'],
  ['設計', 'せっけい', 'thiết kế', 'thiết kế'],
  ['開発', 'かいはつ', 'phát triển (development)', 'khai phát'],
  ['実装', 'じっそう', 'triển khai code (implement)', 'thực trang'],
  ['テスト', 'てすと', 'kiểm thử (test)', ''],
  ['不具合', 'ふぐあい', 'lỗi, bug', 'bất cụ hợp'],
  ['修正', 'しゅうせい', 'sửa (fix)', 'tu chính'],
  ['対応', 'たいおう', 'xử lý, đối ứng', 'đối ứng'],
  ['確認', 'かくにん', 'xác nhận, kiểm tra', 'xác nhận'],
  ['連絡', 'れんらく', 'liên lạc', 'liên lạc'],
  ['相談', 'そうだん', 'bàn bạc, xin ý kiến', 'tương đàm'],
  ['報告', 'ほうこく', 'báo cáo', 'báo cáo'],
  ['説明', 'せつめい', 'giải thích', 'thuyết minh'],
  ['環境', 'かんきょう', 'môi trường (dev/staging…)', 'hoàn cảnh'],
  ['本番', 'ほんばん', 'production (môi trường thật)', 'bản phiên'],
  ['障害', 'しょうがい', 'sự cố (incident)', 'chướng hại'],
  ['原因', 'げんいん', 'nguyên nhân', 'nguyên nhân'],
  ['調査', 'ちょうさ', 'điều tra', 'điều tra'],
  ['見積もり', 'みつもり', 'ước lượng, báo giá (estimate)', 'kiến tích'],
  ['納品', 'のうひん', 'bàn giao sản phẩm', 'nạp phẩm'],
  ['画面', 'がめん', 'màn hình', 'họa diện'],
  ['共有', 'きょうゆう', 'chia sẻ', 'cộng hữu'],
  ['レビュー', 'れびゅー', 'review', ''],
  ['リリース', 'りりーす', 'release', ''],
  ['タスク', 'たすく', 'task', ''],
  ['サーバー', 'さーばー', 'server', ''],
  ['データベース', 'でーたべーす', 'database', ''],
  ['スケジュール', 'すけじゅーる', 'lịch trình', ''],
];

// Câu giao tiếp ở công ty: luyện chiều Việt → Nhật (nói ra được)
window.PHRASES = [
  { jp: 'おはようございます。', kana: '', vi: 'Chào buổi sáng (lần gặp đầu tiên trong ngày ở công ty).' },
  { jp: 'お疲れ様です。', kana: 'おつかれさまです。', vi: 'Câu chào "quốc dân" ở công ty: chào / cảm ơn vì đã vất vả.', note: 'Dùng khi gặp đồng nghiệp, mở đầu chat/email nội bộ.' },
  { jp: 'お先に失礼します。', kana: 'おさきにしつれいします。', vi: 'Tôi xin phép về trước.', note: 'Người ở lại thường đáp: お疲れ様でした。' },
  { jp: 'お疲れ様でした。', kana: 'おつかれさまでした。', vi: 'Cảm ơn anh/chị đã vất vả (cuối ngày, cuối buổi họp).' },
  { jp: 'はじめまして。ベトナムから来ました〇〇です。', kana: 'はじめまして。べとなむからきました〇〇です。', vi: 'Rất vui được gặp. Tôi là 〇〇, đến từ Việt Nam.' },
  { jp: 'よろしくお願いします。', kana: 'よろしくおねがいします。', vi: 'Rất mong được giúp đỡ / Nhờ anh chị.', note: 'Câu "vạn năng": cuối lời giới thiệu, khi nhờ việc, cuối email.' },
  { jp: '日本語はまだ勉強中です。', kana: 'にほんごはまだべんきょうちゅうです。', vi: 'Tiếng Nhật của tôi vẫn đang học.' },
  { jp: 'すみません、もう一度お願いします。', kana: 'すみません、もういちどおねがいします。', vi: 'Xin lỗi, anh/chị nói lại một lần nữa được không?' },
  { jp: 'ゆっくり話していただけますか。', kana: 'ゆっくりはなしていただけますか。', vi: 'Anh/chị có thể nói chậm hơn được không ạ?' },
  { jp: '〇〇はどういう意味ですか。', kana: '〇〇はどういういみですか。', vi: '〇〇 nghĩa là gì ạ?' },
  { jp: '質問してもいいですか。', kana: 'しつもんしてもいいですか。', vi: 'Tôi hỏi một chút được không?' },
  { jp: '少々お待ちください。', kana: 'しょうしょうおまちください。', vi: 'Xin vui lòng chờ một chút.' },
  { jp: '承知しました。', kana: 'しょうちしました。', vi: 'Tôi đã hiểu / Vâng ạ (lịch sự, với cấp trên & khách hàng).' },
  { jp: '了解です。', kana: 'りょうかいです。', vi: 'Ok, hiểu rồi (thân mật, với đồng nghiệp).', note: 'Tránh dùng với cấp trên/khách hàng — dùng 承知しました。' },
  { jp: '確認します。', kana: 'かくにんします。', vi: 'Tôi sẽ kiểm tra / xác nhận.' },
  { jp: '確認させていただけますか。', kana: 'かくにんさせていただけますか。', vi: 'Cho phép tôi xác nhận lại được không ạ?' },
  { jp: '今、お時間よろしいでしょうか。', kana: 'いま、おじかんよろしいでしょうか。', vi: 'Bây giờ anh/chị có chút thời gian không ạ?' },
  { jp: 'ご相談したいことがあります。', kana: 'ごそうだんしたいことがあります。', vi: 'Tôi có việc muốn xin ý kiến anh/chị.' },
  { jp: '進捗を報告します。', kana: 'しんちょくをほうこくします。', vi: 'Tôi xin báo cáo tiến độ.' },
  { jp: '予定通り進んでいます。', kana: 'よていどおりすすんでいます。', vi: 'Công việc đang tiến triển đúng kế hoạch.' },
  { jp: '少し遅れています。', kana: 'すこしおくれています。', vi: 'Đang hơi chậm (so với kế hoạch).' },
  { jp: '〇〇が終わりました。', kana: '〇〇がおわりました。', vi: 'Tôi đã làm xong 〇〇.' },
  { jp: '不具合を見つけました。', kana: 'ふぐあいをみつけました。', vi: 'Tôi đã phát hiện ra một bug.' },
  { jp: '原因を調査中です。', kana: 'げんいんをちょうさちゅうです。', vi: 'Tôi đang điều tra nguyên nhân.' },
  { jp: '修正しました。', kana: 'しゅうせいしました。', vi: 'Tôi đã sửa xong.' },
  { jp: 'レビューをお願いします。', kana: 'れびゅーをおねがいします。', vi: 'Nhờ anh/chị review giúp.' },
  { jp: '本番環境にリリースしました。', kana: 'ほんばんかんきょうにりりーすしました。', vi: 'Tôi đã release lên môi trường production.' },
  { jp: 'いつまでですか。', kana: '', vi: 'Hạn chót là khi nào ạ?' },
  { jp: '明日までに対応します。', kana: 'あしたまでにたいおうします。', vi: 'Tôi sẽ xử lý trước ngày mai.' },
  { jp: 'ちょっと分かりません。', kana: 'ちょっとわかりません。', vi: 'Tôi chưa hiểu lắm.' },
  { jp: '会議を始めます。', kana: 'かいぎをはじめます。', vi: 'Chúng ta bắt đầu cuộc họp.' },
  { jp: '画面を共有します。', kana: 'がめんをきょうゆうします。', vi: 'Tôi xin chia sẻ màn hình.' },
  { jp: '聞こえますか。', kana: 'きこえますか。', vi: 'Mọi người có nghe thấy không ạ?' },
  { jp: '以上です。', kana: 'いじょうです。', vi: 'Tôi xin hết (kết thúc phần trình bày).' },
  { jp: 'ありがとうございます。助かりました。', kana: 'ありがとうございます。たすかりました。', vi: 'Cảm ơn anh/chị, anh/chị giúp tôi nhiều lắm.' },
  { jp: '申し訳ございません。', kana: 'もうしわけございません。', vi: 'Tôi thành thật xin lỗi (trang trọng).' },
  { jp: '遅れてすみません。', kana: 'おくれてすみません。', vi: 'Xin lỗi vì tôi đến muộn / trả lời muộn.' },
  { jp: '体調が悪いので、今日は休ませていただきます。', kana: 'たいちょうがわるいので、きょうはやすませていただきます。', vi: 'Tôi không khỏe nên xin phép nghỉ hôm nay.' },
  { jp: '失礼します。', kana: 'しつれいします。', vi: 'Xin phép (khi vào/ra phòng, khi kết thúc cuộc gọi).' },
];

// Mã băm mật khẩu đăng nhập (không lưu mật khẩu thật). Tạo mã mới: xem README → "Đăng nhập".
window.APP_PASS_HASH = '472c9ca41f35ddbb641354641f080a8fdeab3ca93be476ff846397d94a970e86';

// ============ KẾ HOẠCH 20 TUẦN: 0 → trình độ N3 (30/4/2027) → JLPT N3 (4/7/2027) ============
window.PLAN = {
  start: '2026-12-14',        // Thứ Hai, tuần 1
  skillDate: '2027-04-30',    // mốc đạt trình độ N3
  examDate: '2027-07-04',     // JLPT kỳ 1/2027 (dự kiến Chủ nhật đầu tháng 7 — kiểm tra jlpt.jp)
  weekdayMin: 240,            // 4 giờ: 6:00–7:00 + 19:00–22:00
  weekendMin: 360,            // 6 giờ
};

// Bài học (tab Bài học) cần học trong mỗi tuần
window.WEEK_LESSONS = {
  1: [1], 2: [2, 3, 4], 3: [5, 6, 7, 8], 4: [9, 10, 11, 12], 5: [13, 14, 15, 16], 6: [17, 18, 19, 20], 7: [21, 22, 23, 24, 25],
  8: [], 9: [26, 27, 28], 10: [29, 30, 31, 32, 33], 11: [34, 35, 36, 37, 38], 12: [39, 40, 41, 42, 43], 13: [44, 45, 46, 47, 48], 14: [49, 50],
};
// Khai báo bài học (dùng trong lessons-*.js)
window.LESSONS = [];
window.L = (o) => window.LESSONS.push(o);
// Câu luyện thêm cho phần Luyện tập (không hiện ở phần Ngữ pháp): X(số bài, `câu|nghĩa` mỗi dòng)
window.XTRA = {};
window.X = (n, s) => { window.XTRA[n] = s.trim().split('\n').map((x) => x.trim()).filter(Boolean); };

// Lịch học mặc định (sửa được trong Cài đặt). days: daily | weekday | weekend | sun
window.DEFAULT_BLOCKS = [
  // Ngày thường: rảnh 6:00–7:00 sáng và 19:00–22:00 tối (4 giờ)
  { time: '06:00', min: 60, days: 'weekday', label: 'Ôn thẻ SRS (Anki/app) + kanji — trước khi xem điện thoại' },
  { time: '19:00', min: 30, days: 'weekday', label: 'Khởi động: nghe + shadowing hội thoại' },
  { time: '19:30', min: 105, days: 'weekday', label: 'Giáo trình + ngữ pháp: bài mới (2 Pomodoro 50 phút, nghỉ 5 phút giữa)' },
  { time: '21:15', min: 30, days: 'weekday', label: 'Bài tập: luyện các dạng còn yếu + ôn câu sai' },
  { time: '21:45', min: 15, days: 'weekday', label: 'Tổng kết ngày + viết 3 câu nhật ký tiếng Nhật' },
  // Cuối tuần: rảnh cả ngày — 6 giờ, chia khối, nghỉ dài giữa các khối để không bị quá tải
  { time: '07:30', min: 45, days: 'weekend', label: 'Ôn thẻ SRS + kanji' },
  { time: '09:00', min: 120, days: 'weekend', label: 'Giáo trình: bài mới + ôn cả tuần' },
  { time: '14:00', min: 60, days: 'weekend', label: 'Luyện nói (italki) hoặc tập nói một mình' },
  { time: '15:30', min: 90, days: 'weekend', label: 'Bài tập / đề thi thử + nghe hiểu' },
  { time: '20:00', min: 45, days: 'weekend', label: 'Đọc/xem nội dung tiếng Nhật thoải mái' },
  { time: '21:00', min: 15, days: 'sun', label: 'Tổng kết tuần (tab Động lực)' },
];

// Việc nhỏ mỗi ngày ở công ty — luyện giao tiếp thật
window.DAILY_EXTRA = [
  { id: 'talk', t: 'Nói thật ít nhất 2 câu tiếng Nhật với đồng nghiệp Nhật' },
  { id: 'words', t: 'Ghi 1–3 từ mới nghe được ở công ty vào "Thẻ của tôi"' },
];
// "Ngày tối thiểu" khi mệt/bận: vẫn giữ chuỗi
window.MIN_DAY = [
  { id: 'min_srs', t: 'Ôn hết thẻ đến hạn (≈ 20 phút)' },
  { id: 'min_listen', t: 'Nghe 15 phút (podcast/video tiếng Nhật)' },
];

// Kế hoạch từng tuần. vocab/kanji = mục tiêu tích luỹ cuối tuần
window.PHASES = [
  { id: 'A', name: 'A · Nền móng', weeks: [0, 2], color: '#8e6bbf' },
  { id: 'B', name: 'B · Trình độ N5', weeks: [3, 8], color: '#2d7dd2' },
  { id: 'C', name: 'C · Trình độ N4', weeks: [9, 14], color: '#2e9e6b' },
  { id: 'D', name: 'D · Trình độ N3', weeks: [15, 20], color: '#d9822b' },
  { id: 'E', name: 'E · Luyện đề, thi JLPT N3', weeks: [21, 29], color: '#c0392b' },
];
window.WEEKS = {
  0: { title: 'Khởi động (12–13/12)', vocab: 0, kanji: 0, tasks: [
    'Viết "Lý do của tôi" và 3 kế hoạch Nếu–Thì (tab Động lực)',
    'Tải lịch nhắc học (.ics) vào Google Calendar / lịch iPhone (tab Cài đặt)',
    'Cài Anki trên điện thoại + máy tính; mua/tải Minna no Nihongo I (bản tiếng Việt)',
    'Nói với 1 đồng nghiệp/sếp người Nhật: "N3を目指しています" (tôi đang nhắm tới N3)',
  ] },
  1: { title: 'Hiragana + chào hỏi', vocab: 50, kanji: 0, tasks: [
    'Hiragana cơ bản + biến âm: luyện ở tab Kana đến khi đúng ≥ 95%',
    'Cài bàn phím tiếng Nhật và gõ thử tên mình bằng katakana',
    'Thuộc 10 câu đầu trong bộ "Câu giao tiếp công ty"',
    'Minna I bài 1 (hoặc Irodori Starter bài 1)',
  ] },
  2: { title: 'Katakana + tự giới thiệu', vocab: 150, kanji: 0, tasks: [
    'Katakana trọn bộ (đúng ≥ 95%) — từ IT đa số viết bằng katakana',
    'Minna I bài 2–4',
    'Nói đoạn tự giới thiệu 30 giây (自己紹介) với 1 đồng nghiệp Nhật',
    'Đặt buổi học nói đầu tiên trên italki',
  ] },
  3: { title: 'N5 · bài 5–8', vocab: 280, kanji: 20, tasks: ['Minna I bài 5–8', '20 kanji N5 đầu tiên, học kèm âm Hán Việt', 'italki 1 buổi', 'Bỏ hẳn romaji: chỉ đọc bằng kana'] },
  4: { title: 'N5 · bài 9–12', vocab: 420, kanji: 40, tasks: ['Minna I bài 9–12', '40 kanji', 'italki 2 buổi', 'Mỗi ngày nghe Comprehensible Japanese 15 phút'] },
  5: { title: 'N5 · bài 13–16', vocab: 560, kanji: 60, tasks: ['Minna I bài 13–16', '60 kanji', 'italki 2 buổi', 'Viết 3 câu nhật ký tiếng Nhật mỗi tối'] },
  6: { title: 'N5 · bài 17–20', vocab: 700, kanji: 80, tasks: ['Minna I bài 17–20 (thể ない, thể từ điển)', '80 kanji', 'italki 2 buổi'] },
  7: { title: 'N5 · bài 21–25', vocab: 830, kanji: 100, tasks: ['Minna I bài 21–25 (thể thường, câu điều kiện たら)', '100 kanji N5', 'italki 2 buổi'] },
  8: { title: 'Kiểm tra N5 (trước Tết)', vocab: 900, kanji: 110, tasks: ['Ôn Minna I + làm 1 đề thi thử N5 đủ 3 phần — đạt ≥ 70%', 'Báo cáo tiến độ công việc 1 lần bằng tiếng Nhật ở công ty', 'Lên kế hoạch "ngày tối thiểu" cho kỳ nghỉ Tết'] },
  9: { title: 'Tuần Tết · giữ nhịp nhẹ', vocab: 1000, kanji: 130, tasks: ['Giữ chuỗi: ít nhất "ngày tối thiểu" mỗi ngày trong Tết', 'Minna II bài 26–28', 'Chúc Tết đồng nghiệp Nhật bằng tiếng Nhật'] },
  10: { title: 'N4 · bài 29–33', vocab: 1200, kanji: 160, tasks: ['Minna II bài 29–33', '160 kanji', 'italki 2 buổi'] },
  11: { title: 'N4 · bài 34–38', vocab: 1400, kanji: 195, tasks: ['Minna II bài 34–38', '195 kanji', 'italki 2 buổi', 'Viết 日報 (báo cáo ngày) ngắn 3 lần/tuần'] },
  12: { title: 'N4 · bài 39–43', vocab: 1600, kanji: 230, tasks: ['Minna II bài 39–43', '230 kanji', 'italki 2 buổi — luyện kính ngữ ở công ty'] },
  13: { title: 'N4 · bài 44–48', vocab: 1800, kanji: 265, tasks: ['Minna II bài 44–48', '265 kanji', 'Bắt đầu đọc NHK News Web Easy 1 bài/ngày', 'Theo dõi thông báo đăng ký JLPT tháng 7 tại Việt Nam'] },
  14: { title: 'Kiểm tra N4', vocab: 2000, kanji: 300, tasks: ['Minna II bài 49–50 (kính ngữ)', 'Đề thi thử N4 đủ 3 phần — đạt ≥ 70%', 'ĐĂNG KÝ JLPT N3 kỳ 7/2027 (kiểm tra hạn trên jlpt.jp / đơn vị tổ chức ở VN)', 'Mua Soumatome N3 (ngữ pháp, từ vựng, kanji) + Shin Kanzen Master N3 Đọc hiểu & Nghe hiểu'] },
  15: { title: 'N3 · Soumatome tuần 1', vocab: 2300, kanji: 350, tasks: ['Soumatome N3 tuần 1: ngữ pháp + từ vựng + kanji', 'Shin Kanzen Đọc hiểu chương 1', 'italki 2 buổi'] },
  16: { title: 'N3 · Soumatome tuần 2', vocab: 2600, kanji: 410, tasks: ['Soumatome N3 tuần 2', 'Shin Kanzen Nghe hiểu chương 1', 'Tự báo cáo tiến độ bằng tiếng Nhật trong daily meeting'] },
  17: { title: 'N3 · Soumatome tuần 3', vocab: 2900, kanji: 470, tasks: ['Soumatome N3 tuần 3', 'Đọc NHK Easy mỗi ngày', 'italki 2 buổi'] },
  18: { title: 'N3 · Soumatome tuần 4', vocab: 3200, kanji: 530, tasks: ['Soumatome N3 tuần 4', 'Đề thi thử N3 #1 (chẩn đoán, chấm theo từng phần)', 'Ghi lại 3 điểm yếu nhất vào tổng kết tuần'] },
  19: { title: 'N3 · Soumatome tuần 5', vocab: 3450, kanji: 590, tasks: ['Soumatome N3 tuần 5', 'Shin Kanzen: tập trung vào điểm yếu', 'italki: tập họp / báo cáo / xin ý kiến'] },
  20: { title: 'Về đích trình độ N3', vocab: 3700, kanji: 650, tasks: ['Soumatome N3 tuần 6', 'Đề thi thử N3 #2 — mỗi phần ≥ 50%, tổng ≥ 60%', 'Tổng kết 20 tuần + tự thưởng mốc lớn 🎉'] },
};
// Giai đoạn E (tuần 21 → thi): việc lặp lại mỗi tuần
window.PHASE_E_TASKS = [
  '1 đề thi thử N3 đủ 3 phần, bấm giờ như thi thật',
  'Học lại toàn bộ câu sai trong đề + ôn điểm yếu',
  'Shin Kanzen Master N3 (đọc hiểu / nghe hiểu) 3 buổi',
  'italki 2 buổi — mục tiêu: nói chuyện 15 phút không cần tiếng Anh',
  '(Tuỳ chọn) NAT-TEST 3Q để thi thử thật — kiểm tra lịch và cấp độ trên nat-test.com',
];

// Bộ công cụ tâm lý — dựa trên các nghiên cứu về thói quen & trì hoãn
window.PSYCH = [
  { t: 'Kế hoạch Nếu–Thì', d: 'Gắn việc học vào thời điểm cụ thể: "Nếu [lúc/nơi], thì tôi [hành động]". Đây là một trong những kỹ thuật được nghiên cứu nhiều nhất giúp biến ý định thành hành động.' },
  { t: 'Quy tắc 5 phút', d: 'Không muốn học? Chỉ cam kết 5 phút. Phần khó nhất là bắt đầu; phần lớn sẽ học tiếp sau 5 phút.' },
  { t: 'Không bỏ 2 ngày liên tiếp', d: 'Lỡ 1 ngày là bình thường. Lỡ 2 ngày là bắt đầu một thói quen mới. Hôm sau ngày lỡ, ít nhất làm "ngày tối thiểu".' },
  { t: 'Ngày tối thiểu', d: 'Mệt hay bận: chỉ ôn thẻ đến hạn + nghe 15 phút. Vẫn giữ chuỗi, vẫn tính là thắng.' },
  { t: 'Thiết kế môi trường', d: 'Giờ học: điện thoại để phòng khác hoặc bật chế độ Tập trung, chặn mạng xã hội. Bàn học chỉ để sách tiếng Nhật.' },
  { t: 'Gắn với niềm vui', d: 'Chỉ uống món đồ uống yêu thích / nghe playlist yêu thích khi đang học. Não sẽ gắn việc học với điều dễ chịu.' },
  { t: 'Tha thứ cho bản thân', d: 'Tự trách sau khi lỡ học làm tăng trì hoãn. Hãy nói: "Ok, lỡ rồi. Bước nhỏ tiếp theo là gì?" và quay lại ngay.' },
  { t: 'Cam kết công khai', d: 'Nói với đồng nghiệp Nhật mục tiêu N3. Họ sẽ hỏi thăm, và bạn có thêm cơ hội luyện nói.' },
  { t: 'Bản sắc', d: 'Đừng nghĩ "tôi đang cố học". Hãy nghĩ "tôi là người học tiếng Nhật mỗi ngày". Mỗi lần học là một lá phiếu cho bản sắc đó.' },
  { t: 'Nghỉ đúng cách', d: 'Sau mỗi Pomodoro nghỉ 5–10 phút, đứng dậy, không lướt điện thoại. Ngủ đủ: trí nhớ được củng cố khi ngủ.' },
];

// Bản cũ (để tự cập nhật cho người chưa sửa)
window.OLD_IFTHEN = [
  'Nếu 6:30 sáng thức dậy, thì tôi mở app ôn thẻ TRƯỚC khi mở mạng xã hội.',
  'Nếu tôi lên xe đi làm / ăn trưa, thì tôi bật podcast tiếng Nhật.',
  'Nếu 20:00 tối, thì tôi ngồi vào bàn, bật Chế độ tập trung và học giáo trình.',
];
window.DEFAULT_IFTHEN = [
  'Nếu đồng hồ báo thức 6:00 kêu, thì tôi rửa mặt rồi mở app ôn thẻ TRƯỚC khi mở mạng xã hội.',
  'Nếu tôi đi đường / nghỉ trưa, thì tôi bật 🎧 Nghe thụ động trong app (không bắt buộc, thời gian nghe vẫn được tính).',
  'Nếu 19:00 tối, thì tôi ngồi vào bàn, mở app và bấm ▶ Học tiếp — không quyết định gì thêm.',
  'Nếu tôi muốn lướt điện thoại, thì tôi ôn 10 thẻ trước đã.',
];

window.RESOURCES = [
  {
    group: 'Kana & phát âm',
    items: [
      ['Tofugu – Learn Hiragana', 'https://www.tofugu.com/japanese/learn-hiragana/', 'Học hiragana bằng hình ảnh gợi nhớ, ~1 tuần là thuộc.'],
      ['Tofugu – Learn Katakana', 'https://www.tofugu.com/japanese/learn-katakana/', 'Tương tự cho katakana.'],
    ],
  },
  {
    group: 'Giáo trình chính (chọn 1)',
    items: [
      ['Irodori (Japan Foundation)', 'https://www.irodori.jpf.go.jp/', 'Miễn phí, tập trung giao tiếp đời sống/công việc thực tế. Rất hợp mục tiêu "nói được nhanh".'],
      ['Minna no Nihongo (bản tiếng Việt)', '', 'Giáo trình chuẩn ở Việt Nam, nhiều trung tâm và video bài giảng tiếng Việt đi kèm.'],
      ['Genki I & II', '', 'Giải thích ngữ pháp rõ ràng (tiếng Anh), nhiều hội thoại tự nhiên.'],
      ['Soumatome N3 (日本語総まとめ)', '', 'Bộ sách luyện thi chia theo 6 tuần: ngữ pháp, từ vựng, kanji, đọc, nghe. Dùng cho giai đoạn D.'],
      ['Shin Kanzen Master N3 (新完全マスター)', '', 'Sâu hơn Soumatome, đặc biệt là đọc hiểu và nghe hiểu. Dùng cho giai đoạn D–E.'],
    ],
  },
  {
    group: 'Ngữ pháp',
    items: [
      ['Bunpro', 'https://bunpro.jp/', 'Học & ôn ngữ pháp bằng SRS, theo cấp JLPT.'],
      ['Tae Kim\'s Guide', 'https://guidetojapanese.org/learn/', 'Sách ngữ pháp miễn phí, giải thích theo logic tiếng Nhật.'],
      ['Japanese Ammo with Misa (YouTube)', 'https://www.youtube.com/results?search_query=Japanese+Ammo+with+Misa', 'Video giải thích ngữ pháp rất kỹ.'],
    ],
  },
  {
    group: 'Từ vựng, kanji, từ điển',
    items: [
      ['Anki', 'https://apps.ankiweb.net/', 'App SRS phổ biến nhất; dùng khi đã hết thẻ trong app này.'],
      ['WaniKani', 'https://www.wanikani.com/', 'Học kanji theo bộ thủ + gợi nhớ (trả phí, 3 cấp đầu miễn phí).'],
      ['Mazii', 'https://mazii.net/', 'Từ điển Nhật–Việt, có âm Hán Việt.'],
      ['Jisho', 'https://jisho.org/', 'Từ điển Nhật–Anh mạnh nhất.'],
    ],
  },
  {
    group: 'Nghe & đọc',
    items: [
      ['Comprehensible Japanese', 'https://cijapanese.com/', 'Video tiếng Nhật dễ hiểu theo cấp độ, có cấp Complete Beginner.'],
      ['Nihongo con Teppei', 'https://www.youtube.com/results?search_query=Nihongo+con+Teppei+for+beginners', 'Podcast ngắn cho người mới, nghe khi đi làm.'],
      ['NHK News Web Easy', 'https://www3.nhk.or.jp/news/easy/', 'Tin tức tiếng Nhật đơn giản, có furigana (từ N4 trở lên).'],
    ],
  },
  {
    group: 'Luyện nói',
    items: [
      ['italki', 'https://www.italki.com/', 'Học 1–1 với giáo viên người Nhật, giá linh hoạt.'],
      ['HelloTalk', 'https://www.hellotalk.com/', 'Trao đổi ngôn ngữ với người Nhật.'],
    ],
  },
  {
    group: 'Thi chứng chỉ',
    items: [
      ['JLPT (trang chính thức)', 'https://www.jlpt.jp/', 'Thi 2 lần/năm (tháng 7 & 12). Kiểm tra lịch đăng ký tại Việt Nam trên trang này.'],
      ['NAT-TEST', 'https://www.nat-test.com/', 'Thi nhiều đợt/năm, cấu trúc giống JLPT — dùng làm mốc kiểm tra giữa kỳ.'],
    ],
  },
];

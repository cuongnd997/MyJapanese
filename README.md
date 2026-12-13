# Nihongo cấp tốc

App học tiếng Nhật cá nhân: 0 → trình độ N3 (30/4/2027) → thi JLPT N3 (4/7/2027).
Web tĩnh (HTML/CSS/JS thuần), không cần build. Cài được lên điện thoại như app (PWA), chạy được khi không có mạng.

## Chạy trên máy

Mở `index.html` bằng trình duyệt, hoặc chạy `python3 -m http.server` rồi vào http://localhost:8000 (cần chạy qua server thì PWA/offline mới hoạt động).

## Đưa lên GitHub Pages

1. Tạo repo mới trên GitHub: https://github.com/new, đặt tên ví dụ `japanese`, chọn **Public** (GitHub Pages miễn phí yêu cầu repo public). Không tick thêm README.
2. Đẩy code lên:
   ```bash
   cd ~/japanese
   git remote add origin https://github.com/<tên-github>/japanese.git
   git push -u origin main
   ```
   Lần đầu push, Git sẽ hỏi đăng nhập: username là tên GitHub, password là một **Personal Access Token** có quyền `repo`. Cách khác: cài GitHub CLI `brew install gh` rồi chạy `gh auth login`.
3. Trên GitHub: repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
4. Sau khoảng 1 phút, app có ở `https://<tên-github>.github.io/japanese/`.

Cập nhật sau này: sửa code → `git commit -am "..."` → `git push`.

## Đăng nhập (1 lần / thiết bị)

Trang công khai nên app có màn hình đăng nhập: dán một **GitHub token** (Classic, quyền `gist`). App gọi `api.github.com/user` để kiểm tra token thuộc tài khoản trong `APP_OWNERS` (data.js). Đúng thì lưu trạng thái đăng nhập trên thiết bị và bật luôn đồng bộ Gist bằng chính token đó. Máy đã kết nối đồng bộ từ trước sẽ tự đăng nhập. Đăng xuất ở Cài đặt → Tài khoản (xoá token khỏi máy đó).

Lưu ý: đây là chốt chặn ở phía trình duyệt. Nó ngăn người lạ dùng app và chạm vào dữ liệu học của bạn, nhưng mã nguồn và nội dung bài học vẫn xem được trong repo công khai. Muốn ẩn hẳn thì cần repo private (GitHub Pages cho repo private cần gói trả phí) hoặc host có xác thực phía máy chủ (VD: Cloudflare Pages + Cloudflare Access).

## Dùng trên điện thoại

Trên màn hình nhỏ (≤ 640px), app tự chuyển sang giao diện điện thoại: thanh tab ở đáy (Hôm nay · Bài học · Thẻ · Kế hoạch · Thêm), nút và đáp án to, bảng từ vựng xếp dọc, thanh ①②③④ của bài học dính ở đầu màn hình. Nên cài ra màn hình chính (iPhone: Safari → Chia sẻ → Thêm vào MH chính; Android: Chrome → ⋮ → Cài đặt ứng dụng) để mở toàn màn hình và học được khi mất mạng.

## Đồng bộ điện thoại ↔ máy tính

Tab **Cài đặt → Đồng bộ**: tạo một GitHub token chỉ có quyền `gist`, dán vào app trên từng thiết bị. Tiến độ được lưu trong một Gist **bí mật** của bạn. Token chỉ nằm trong trình duyệt của thiết bị đó.

Code trong repo public **không chứa dữ liệu học hay token nào**: dữ liệu nằm trong trình duyệt và trong Gist bí mật.

## Nhắc nhở

- **Chắc chắn nhất:** Cài đặt → *Tải file lịch (.ics)* → nhập vào Google Calendar / lịch iPhone. Điện thoại báo đúng giờ kể cả khi không mở app.
- Thông báo trên trình duyệt: chỉ hoạt động khi app đang mở (hoặc đã cài lên màn hình chính và đang chạy).

## Bài học (tab "Bài học")

50 bài theo **trình tự ngữ pháp của Minna no Nihongo** (bài 1–25 ≈ N5, 26–50 ≈ N4). Từ vựng, giải thích, câu ví dụ và hội thoại là nội dung **tự biên soạn** (bối cảnh công ty IT), không sao chép từ giáo trình gốc — có thể học song song với sách Minna để có thêm bài tập và audio gốc.

Mỗi bài: Từ vựng (có Hán Việt, phát âm) → Ngữ pháp (giải thích + ví dụ có furigana) → Hội thoại (nghe, shadowing, đóng vai) → Luyện tập.

Phần **④ Luyện tập** có 18 dạng bài, tự sinh từ dữ liệu bài học, mỗi lần làm là một bộ câu mới:
- Từ vựng: từ → nghĩa, nghĩa → từ, cách đọc kanji (phương án nhiễu kiểu JLPT: sai trường âm, âm đục, っ), nghe → nghĩa, gõ từ (romaji hoặc kana), ghép cặp.
- Ngữ pháp: hiểu mẫu ngữ pháp, điền trợ từ, điền từ, chọn câu đúng, sắp xếp câu, chia thể động từ / tính từ (chọn hoặc gõ; chỉ hỏi các thể đã học đến bài đó).
- Đọc · Nghe · Nói: đọc câu → nghĩa, nghe câu → nghĩa, nghe rồi sắp xếp, hội thoại chọn câu đáp, nói Việt → Nhật (nhận giọng nói).
- Kiểm tra tổng hợp (~21 câu, ≥ 80% là hoàn thành bài), Ôn tích lũy bài 1 → n, Ôn câu sai (câu sai được lưu lại; làm đúng thì tự xoá).

Mỗi bài có thêm 6 câu luyện riêng trong `practice.js`. Các câu này không hiện ở phần Ngữ pháp, để kiểm tra khả năng vận dụng. Mở một bài là từ vựng của bài đó tự vào bộ thẻ SRS "Từ vựng theo bài".

Nội dung bài nằm trong `lessons-1.js` … `lessons-5.js`. Quy ước: các từ trong câu cách nhau 1 dấu cách (trợ từ tách riêng), kanji ghi cách đọc dạng `会社[かいしゃ]`.

## Dẫn dắt học (trang chủ)

- **▶ Học tiếp:** app tự chọn việc nên làm ngay. Thứ tự: thẻ đến hạn → Kana (tuần 1–2) → ôn câu sai (tối đa 1 lần/ngày) → bước tiếp theo của bài đang học (① Từ vựng → ② Ngữ pháp → ③ Hội thoại → 8 dạng luyện chính đến ≥ 80% → Kiểm tra tổng hợp) → thẻ mới → ôn tích lũy.
- **Lịch học hôm nay / Kế hoạch tuần:** mỗi khối có nút đi thẳng tới đúng nội dung của bài đang học (shadowing, luyện nghe, đóng vai, kiểm tra…). App dựa vào nội dung khối, nên khối bạn tự sửa trong Cài đặt cũng có liên kết.
- Cuối mỗi phần, mỗi bài luyện và mỗi phiên ôn thẻ đều có nút sang bước tiếp theo.
- **🎧 Nghe thụ động:** app đọc từ vựng và câu của bài đang học (cùng một ít của 2 bài trước), mỗi câu 2 lần, kèm nghĩa trên màn hình. Thời gian nghe được tính vào thời gian học. Trên điện thoại cần để màn hình sáng; app tự xin giữ màn hình sáng nếu trình duyệt hỗ trợ.

## Sửa nội dung

- Bài học: `lessons-*.js`; câu luyện thêm: `practice.js`
- Từ vựng, câu giao tiếp, kế hoạch tuần, tài liệu: `data.js`
- Logic app: `app.js`. Giao diện: `styles.css`
- Khi sửa file, tăng `CACHE` trong `sw.js` (VD: `nihongo-v4`) để điện thoại tải bản mới.

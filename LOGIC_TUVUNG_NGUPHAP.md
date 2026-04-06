# Logic website N4: Từ vựng và Ngữ pháp

## 1. Mục tiêu tổng thể

Website được dựng theo hướng mở trực tiếp bằng `index.html` mà không cần cài server hay framework.  
Mục tiêu trước mắt là hoàn chỉnh phần `Từ vựng & Ngữ pháp`, nhưng vẫn để sẵn khung `Kanji` để bạn mở rộng cùng một phong cách học.

## 2. Cấu trúc chính của website

- `Từ vựng & Ngữ pháp`: phần đã hoàn chỉnh với 15 bài.
- `Kanji`: phần chờ triển khai tiếp, đã có sẵn khung dữ liệu để mở rộng sau.

## 3. Logic điều hướng

- Thanh trên cùng có 2 mục: `Từ vựng & Ngữ pháp` và `Kanji`.
- Khi vào `Từ vựng & Ngữ pháp`, cột trái hiển thị 15 bài học.
- Khi chọn một bài, phần nội dung bên phải tự đổi theo bài đó.
- Mỗi bài có 4 tab:
  - `Học từ vựng`
  - `Ôn tập`
  - `Học ngữ pháp`
  - `Tổng hợp mở rộng`

## 4. Logic dữ liệu bài học

- Mỗi bài gồm:
  - `id`, `title`, `theme`, `summary`
  - `sections`: 2 phần từ vựng như `1.1`, `1.2`
  - `grammar`: các mẫu ngữ pháp trọng tâm
- Mỗi phần từ vựng có:
  - tiêu đề phần
  - mô tả trọng tâm
  - danh sách từ vựng đầy đủ được trích xuất từ tất cả file `TuVung*.pdf`
- Mỗi từ vựng có:
  - từ tiếng Nhật
  - cách đọc
  - nghĩa tiếng Việt
  - ví dụ tiếng Nhật
  - nghĩa ví dụ tiếng Việt

## 5. Logic phần Học từ vựng

- Giao diện chia theo từng phần `1.1`, `1.2`.
- Mỗi từ có nút `Nghe từ` dùng Web Speech API để đọc tiếng Nhật.
- Nếu trình duyệt có voice tiếng Nhật, website ưu tiên dùng voice đó.
- Nếu không có voice Nhật, website vẫn cố đọc bằng thiết lập gần nhất của trình duyệt.
- Mỗi card từ vựng hiển thị:
  - mặt chữ
  - cách đọc
  - nghĩa
  - ví dụ

## 6. Logic phần Flashcard

- Flashcard lấy toàn bộ từ trong bài hiện tại.
- Mỗi thẻ có 2 mặt:
  - mặt trước: từ + cách đọc
  - mặt sau: nghĩa + ví dụ + phần bài tương ứng
- Người dùng có thể:
  - `Lật thẻ`
  - chọn `Biết`
  - chọn `Chưa biết`
  - `Ôn lại từ chưa biết`
  - `Làm lại toàn bộ flashcard`
  - `Reset tiến độ bài này`

### Cách lưu trạng thái flashcard

- Mỗi từ có một `uid` riêng.
- Trạng thái được lưu trong `localStorage` với 2 nhãn:
  - `known`
  - `unknown`
- Khi người dùng mở lại trang, tiến độ cũ vẫn còn.

### Cách tính tiến độ flashcard

- `Biết`: số từ đã gắn `known`
- `Chưa biết`: số từ đã gắn `unknown`
- `Chưa ôn`: số từ chưa chạm tới
- `% hoàn thành`: dựa trên số từ đã gắn trạng thái trong bài

## 7. Logic phần trắc nghiệm 4 đáp án

- Mỗi bài tự sinh một bộ câu hỏi ngẫu nhiên.
- Câu hỏi dùng từ trong bài hiện tại.
- 1 đáp án đúng là nghĩa của từ đang hỏi.
- 3 đáp án sai được lấy ngẫu nhiên từ nghĩa của các từ khác trong toàn bộ dữ liệu.
- Sau khi chọn đáp án:
  - hệ thống tô màu đúng / sai
  - hiển thị giải thích nhanh
  - cho chuyển sang câu tiếp theo
- Khi hết bài:
  - hiển thị điểm hiện tại
  - lưu `bestScore` và `lastScore` vào `localStorage`

## 8. Logic phần Học ngữ pháp

- Mỗi bài có các mẫu ngữ pháp trọng tâm.
- Mỗi mẫu gồm:
  - mẫu ngữ pháp
  - ý nghĩa
  - cấu trúc
  - lưu ý dùng
  - chú ý dễ nhầm
  - ví dụ Nhật
  - nghĩa Việt

### Cách trình bày ngữ pháp

- Mỗi mẫu ngữ pháp nằm trên một card riêng.
- Mục tiêu là đọc nhanh, dễ ôn trước khi làm quiz hoặc học từ vựng.
- Nội dung ưu tiên thực dụng, bám theo chủ đề từng bài.

### Mục Tổng hợp mở rộng

- Là tab riêng, tách khỏi ngữ pháp 15 bài.
- Dùng để gom các nội dung tra cứu dài và có tính hệ thống như:
  - cặp `tự động từ - tha động từ`
  - bảng chia động từ
  - so sánh các mẫu điều kiện
  - kính ngữ / khiêm nhường ngữ / lịch sự
- Cách trình bày ưu tiên:
  - giải thích chi tiết
  - mẹo nhớ nhanh
  - ví dụ ngắn
  - bảng tổng hợp để tra cứu lại

## 9. Logic phần Kanji để làm sau

Hiện tại phần Kanji chưa có dữ liệu tương tác, nhưng khung logic đã có sẵn:

- có menu riêng
- có danh sách tài nguyên Kanji
- có thể tái sử dụng lại toàn bộ cơ chế:
  - sidebar chọn bài
  - card học
  - speech
  - flashcard
  - multiple choice
  - progress

## 10. Logic file trong thư mục

- `index.html`: khung website
- `styles.css`: giao diện
- `data.mjs`: dữ liệu 15 bài đã được sinh lại từ tất cả PDF từ vựng
- `grammar-data.mjs`: dữ liệu ngữ pháp có cấu trúc theo 15 bài, tách riêng để không bị mất khi sinh lại `data.mjs`
- `grammar-reference.mjs`: dữ liệu cho tab tổng hợp mở rộng, gồm bảng và phần giải thích chi tiết
- `app.mjs`: logic điều hướng, render, flashcard, quiz, speech, localStorage
- `LOGIC_TUVUNG_NGUPHAP.md`: tài liệu mô tả logic
- `scripts/generate_study_data.py`: script tự động đọc PDF và tái tạo `data.mjs`

## 11. Cách mở và dùng

1. Mở file `index.html` bằng trình duyệt.
2. Chọn bài ở cột trái.
3. Chuyển qua 4 tab để học:
   - Học từ vựng
   - Ôn tập
   - Học ngữ pháp
   - Tổng hợp mở rộng

## 12. Hướng mở rộng tiếp theo

- Thêm phần Kanji theo cùng cấu trúc 15 bài.
- Tăng số lượng từ trong mỗi phần bằng cách bám sát hơn nội dung PDF gốc.
- Thêm bộ lọc:
  - chỉ xem từ đã biết
  - chỉ xem từ chưa biết
  - tìm kiếm nhanh theo nghĩa hoặc cách đọc
- Thêm quiz cho ngữ pháp:
  - điền mẫu đúng
  - chọn cấu trúc đúng
  - ghép ví dụ với nghĩa

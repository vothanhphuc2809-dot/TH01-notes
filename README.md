📒 TH01 — GIAO DIỆN ỨNG DỤNG GHI CHÚ ĐA MÀN HÌNH


📌 1. GIỚI THIỆU

Xây dựng ứng dụng ghi chú đa màn hình bằng React Native.

Ứng dụng cho phép người dùng:

Nhập nội dung ghi chú.
Hiển thị danh sách ghi chú.
Lựa chọn ghi chú để xem nội dung chi tiết.
Sử dụng biểu mẫu để tạo ghi chú mới.

Bài thực hành tập trung vào việc tổ chức các component có khả năng tái sử dụng, xây dựng giao diện thân thiện và triển khai điều hướng giữa các màn hình.

🎯 2. MỤC TIÊU
Làm quen với việc xây dựng giao diện ứng dụng bằng React Native.
Tổ chức và sử dụng các component tái sử dụng.
Xây dựng ứng dụng có nhiều màn hình.
Thực hiện điều hướng giữa các màn hình.
Quản lý và hiển thị danh sách ghi chú.
Thiết kế bố cục phù hợp với kích thước màn hình thiết bị di động.


📋 3. YÊU CẦU BÀI THỰC HÀNH

Ứng dụng cần đáp ứng các yêu cầu sau:

Có tối thiểu 3 màn hình.
Cho phép người dùng nhập nội dung ghi chú.
Hiển thị danh sách các ghi chú đã nhập.
Cho phép chọn một ghi chú để xem thông tin chi tiết.
Có các component tái sử dụng.
Giao diện được bố trí phù hợp với màn hình điện thoại.
Dữ liệu được cập nhật khi người dùng thêm ghi chú mới.


📱 4. CHỨC NĂNG CỦA ỨNG DỤNG
4.1. Màn hình danh sách ghi chú (Note List Screen)
Hiển thị danh sách các ghi chú.
Mỗi ghi chú hiển thị tiêu đề và nội dung tóm tắt.
Cho phép người dùng chọn một ghi chú.
Có nút thêm ghi chú mới.
Hiển thị thông báo khi danh sách chưa có ghi chú.
4.2. Màn hình chi tiết ghi chú (Note Detail Screen)
Hiển thị tiêu đề ghi chú.
Hiển thị đầy đủ nội dung ghi chú.
Nhận dữ liệu từ ghi chú được chọn ở màn hình danh sách.
Có chức năng quay lại màn hình danh sách.
4.3. Màn hình thêm ghi chú (Add Note Screen)
Cung cấp biểu mẫu nhập tiêu đề.
Cung cấp ô nhập nội dung ghi chú.
Có nút lưu ghi chú.
Kiểm tra dữ liệu nhập trước khi lưu.
Sau khi lưu, ghi chú mới được cập nhật vào danh sách.


🛠️ 5. CÔNG NGHỆ SỬ DỤNG
Công nghệ	Mục đích
React Native	Xây dựng giao diện ứng dụng di động
JavaScript	Xử lý logic chương trình
React Components	Xây dựng component tái sử dụng
React Navigation	Điều hướng giữa các màn hình
React Hooks	Quản lý trạng thái ứng dụng
Expo	Hỗ trợ phát triển và chạy ứng dụng
Lưu ý: Danh sách công nghệ cần được điều chỉnh theo đúng các thư viện thực tế được sử dụng trong dự án.


📂 6. CẤU TRÚC THƯ MỤC DỰ ÁN
text
TH01/
│
├── assets/
│   └── images/
│       ├── note-list.png
│       ├── note-detail.png
│       └── add-note.png
│
├── src/
│   │
│   ├── components/
│   │   ├── NoteItem.js
│   │   └── CustomButton.js
│   │
│   ├── screens/
│   │   ├── NoteListScreen.js
│   │   ├── NoteDetailScreen.js
│   │   └── AddNoteScreen.js
│   │
│   └── navigation/
│       └── AppNavigator.js
│
├── App.js
├── package.json
└── README.md


🧩 7. COMPONENT TÁI SỬ DỤNG

Ứng dụng được tổ chức thành các component riêng biệt nhằm hạn chế việc lặp lại mã nguồn, dễ dàng bảo trì và mở rộng.

Component	Chức năng
NoteItem	Hiển thị thông tin một ghi chú trong danh sách
CustomButton	Nút bấm dùng chung trong ứng dụng
AppNavigator	Quản lý điều hướng giữa các màn hình

Lợi ích:

Giảm trùng lặp mã nguồn.
Dễ dàng quản lý và chỉnh sửa.
Tăng khả năng tái sử dụng.
Thuận tiện mở rộng ứng dụng.


🚀 8. HƯỚNG DẪN CÀI ĐẶT VÀ CHẠY ỨNG DỤNG
Bước 1: Clone repository
bash
git clone <GITHUB_REPOSITORY_URL>

Bước 2: Di chuyển vào thư mục dự án
bash
cd TH01

Bước 3: Cài đặt thư viện
bash
npm install

Bước 4: Cài đặt thư viện điều hướng

Nếu dự án sử dụng React Navigation và chưa cài đặt:

bash
npm install @react-navigation/native

npm install @react-navigation/native-stack

npx expo install react-native-screens react-native-safe-area-context

Bước 5: Khởi chạy ứng dụng
bash
npx expo start


Sau khi khởi chạy:

Sử dụng Expo Go trên điện thoại để quét mã QR.
Hoặc chạy ứng dụng trên trình giả lập Android/iOS.


✅ 9. KẾT QUẢ THỰC HIỆN

Ứng dụng sau khi hoàn thành cần có tối thiểu 3 màn hình chính:

STT	Màn hình	Chức năng
1	Note List Screen	Hiển thị danh sách ghi chú
2	Note Detail Screen	Hiển thị nội dung chi tiết
3	Add Note Screen	Nhập và lưu ghi chú mới

Các màn hình có thể điều hướng qua lại. Dữ liệu ghi chú được nhập, truyền và hiển thị đúng theo yêu cầu bài thực hành.

🖼️ 10. HÌNH ẢNH MINH CHỨNG

Các ảnh chụp màn hình ứng dụng được lưu trong thư mục assets/images/.

10.1. Màn hình danh sách ghi chú

!Màn hình danh sách ghi chú

10.2. Màn hình chi tiết ghi chú

!Màn hình chi tiết ghi chú

10.3. Màn hình thêm ghi chú

!Màn hình thêm ghi chú

🔗 11. LINK GITHUB VÀ MÃ QR

GitHub Repository:

Truy cập mã nguồn dự án TH01

Mã QR truy cập GitHub

!QR Code GitHub

Quét mã QR để truy cập repository và xem mã nguồn dự án.

🎓 12. KẾT LUẬN

Thông qua bài thực hành TH01, sinh viên có cơ hội làm quen với việc xây dựng ứng dụng đa màn hình bằng React Native.

Bài thực hành giúp củng cố các kiến thức:

Xây dựng và tái sử dụng component.
Điều hướng giữa các màn hình bằng React Navigation.
Nhập, quản lý và hiển thị dữ liệu ghi chú.
Truyền dữ liệu giữa các màn hình.
Thiết kế giao diện phù hợp với thiết bị di động.
📌 THÔNG TIN BÀI THỰC HÀNH
Nội dung	Thông tin
Tên bài	TH01 – Giao diện ứng dụng ghi chú đa màn hình
Công nghệ	React Native
Ngôn ngữ	JavaScript
Nền tảng	Android / iOS
Trạng thái	Hoàn thành sau khi đáp ứng đầy đủ yêu cầu

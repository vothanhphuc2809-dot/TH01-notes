📒 TH01 — GIAO DIỆN ỨNG DỤNG GHI CHÚ ĐA MÀN HÌNH


📌 1. GIỚI THIỆU

Xây dựng ứng dụng ghi chú đa màn hình bằng React Native.

Ứng dụng cho phép người dùng:

Nhập nội dung ghi chú.
Hiển thị danh sách ghi chú.
Lựa chọn ghi chú để xem nội dung chi tiết.
Sử dụng biểu mẫu để tạo ghi chú mới.

Bài thực hành tập trung vào việc tổ chức các component có khả năng tái sử dụng, xây dựng giao diện thân thiện và triển khai điều hướng giữa các màn hình.


1.1 Link expo: https://snack.expo.dev/@thanhphuc79/th01-notes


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

<img width="305" height="483" alt="image" src="https://github.com/user-attachments/assets/18f96a07-c65a-4c3a-9e11-f14d7f2a4951" />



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

<img width="403" height="373" alt="image" src="https://github.com/user-attachments/assets/3ea0fa7f-9fab-49dc-9552-b66310335a53" />


✅ 9. KẾT QUẢ THỰC HIỆN

Ứng dụng sau khi hoàn thành cần có tối thiểu 3 màn hình chính:

STT	Màn hình	Chức năng
1	Note List Screen	Hiển thị danh sách ghi chú
2	Note Detail Screen	Hiển thị nội dung chi tiết
3	Add Note Screen	Nhập và lưu ghi chú mới

Các màn hình có thể điều hướng qua lại. Dữ liệu ghi chú được nhập, truyền và hiển thị đúng theo yêu cầu bài thực hành.

🖼️ 10. HÌNH ẢNH MINH CHỨNG

10.1. Màn hình danh sách ghi chú

<img width="1597" height="768" alt="image" src="https://github.com/user-attachments/assets/66bfc569-b991-463f-ba67-9ac451c481ff" />


10.2. Màn hình chi tiết ghi chú

<img width="1598" height="768" alt="image" src="https://github.com/user-attachments/assets/1c089061-ea23-4843-8559-43f47d860258" />


10.3. Màn hình thêm ghi chú

<img width="1600" height="778" alt="image" src="https://github.com/user-attachments/assets/553ffaa9-cb03-4d7b-b8db-355dbac6ee9c" />

10.4.Màn hình chỉnh sửa và xóa

<img width="1586" height="820" alt="image" src="https://github.com/user-attachments/assets/de47e3e0-8ba2-4dac-abe3-739e1e98d0dc" />

 Giao diện trên điện thoại:

<img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/4307d47f-4689-43b4-9ae1-e81bd80c95b5" />

<img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/7d275ea6-fc17-45e5-84de-427a316f47e9" />


🎓 10. KẾT LUẬN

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

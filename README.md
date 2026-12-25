TH01 — GIAO DIỆN ỨNG DỤNG GHI CHÚ ĐA MÀN HÌNH
1. Giới thiệu

Xây dựng giao diện ứng dụng ghi chú đa màn hình bằng React Native. Ứng dụng cho phép người dùng nhập, hiển thị danh sách ghi chú, lựa chọn ghi chú để xem nội dung chi tiết và sử dụng biểu mẫu để tạo ghi chú mới.

Bài thực hành tập trung vào việc tổ chức các component có khả năng tái sử dụng, xây dựng giao diện thân thiện và triển khai điều hướng giữa các màn hình.

2. Mục tiêu
Làm quen với việc xây dựng giao diện ứng dụng bằng React Native.
Tổ chức và sử dụng các component tái sử dụng.
Xây dựng ứng dụng có nhiều màn hình.
Thực hiện điều hướng giữa các màn hình.
Quản lý và hiển thị danh sách ghi chú.
Thiết kế bố cục phù hợp với kích thước màn hình thiết bị di động.
3. Yêu cầu bài thực hành

Ứng dụng cần đáp ứng các yêu cầu sau:

Có tối thiểu 3 màn hình.
Cho phép nhập nội dung ghi chú.
Hiển thị danh sách các ghi chú đã nhập.
Cho phép chọn một ghi chú để xem thông tin chi tiết.
Có các component tái sử dụng.
Giao diện được bố trí phù hợp với màn hình điện thoại.
4. Chức năng của ứng dụng
4.1. Màn hình danh sách ghi chú (Note List Screen)
Hiển thị danh sách các ghi chú.
Mỗi ghi chú hiển thị tiêu đề và nội dung tóm tắt.
Cho phép người dùng chọn một ghi chú.
Có nút thêm ghi chú mới.
4.2. Màn hình chi tiết ghi chú (Note Detail Screen)
Hiển thị tiêu đề ghi chú.
Hiển thị đầy đủ nội dung ghi chú.
Nhận dữ liệu từ ghi chú được chọn ở màn hình danh sách.
Có chức năng quay lại màn hình danh sách.
4.3. Màn hình thêm ghi chú (Add Note Screen)
Cung cấp biểu mẫu nhập tiêu đề.
Cung cấp ô nhập nội dung ghi chú.
Có nút lưu ghi chú.
Sau khi lưu, ghi chú mới được cập nhật vào danh sách.
5. Công nghệ sử dụng
Công nghệ	Mục đích
React Native	Xây dựng giao diện ứng dụng
JavaScript	Xử lý logic chương trình
React Components	Xây dựng component tái sử dụng
React Navigation	Điều hướng giữa các màn hình
React Hooks	Quản lý trạng thái ứng dụng
Expo	Hỗ trợ phát triển và chạy ứng dụng

Lưu ý: Điều chỉnh danh sách công nghệ theo đúng những gì dự án thực tế sử dụng.

6. Cấu trúc thư mục dự kiến
text
TH01/
├── assets/
│   └── images/
├── src/
│   ├── components/
│   │   ├── NoteItem.js
│   │   └── CustomButton.js
│   ├── screens/
│   │   ├── NoteListScreen.js
│   │   ├── NoteDetailScreen.js
│   │   └── AddNoteScreen.js
│   └── navigation/
│       └── AppNavigator.js
├── App.js
├── package.json
└── README.md

7. Component tái sử dụng

Ứng dụng tổ chức các component nhằm tránh lặp lại mã nguồn và dễ dàng bảo trì.

Component	Chức năng
NoteItem	Hiển thị thông tin một ghi chú
CustomButton	Nút bấm dùng chung trong ứng dụng
AppNavigator	Quản lý điều hướng giữa các màn hình
8. Hướng dẫn cài đặt và chạy ứng dụng
Bước 1: Clone repository
bash
git clone <GITHUB_REPOSITORY_URL>

Bước 2: Di chuyển vào thư mục dự án
bash
cd TH01

Bước 3: Cài đặt thư viện
bash
npm install

Bước 4: Cài đặt thư viện điều hướng (nếu dự án sử dụng React Navigation)
bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context

Bước 5: Khởi chạy ứng dụng
bash
npx expo start


Sử dụng ứng dụng Expo Go trên điện thoại hoặc trình giả lập Android/iOS để chạy ứng dụng.

9. Kết quả thực hiện

Ứng dụng sau khi hoàn thành cần có tối thiểu 3 màn hình:

Màn hình danh sách ghi chú.
Màn hình chi tiết ghi chú.
Màn hình thêm ghi chú.

Các màn hình có thể điều hướng qua lại, dữ liệu ghi chú được nhập và hiển thị theo yêu cầu bài thực hành.

10. Hình ảnh minh chứng

Thêm ảnh chụp màn hình hoặc video quá trình chạy ứng dụng vào thư mục assets/images/.

Ví dụ:

text
assets/
└── images/
    ├── note-list.png
    ├── note-detail.png
    └── add-note.png


Chèn ảnh minh chứng vào README:

Màn hình danh sách ghi chú

!Màn hình danh sách ghi chú

Màn hình chi tiết ghi chú

!Màn hình chi tiết ghi chú

Màn hình thêm ghi chú

!Màn hình thêm ghi chú

11. Link GitHub

Repository: [Dán liên kết GitHub của dự án tại đây]

12. Kết luận

Thông qua bài thực hành TH01, sinh viên có cơ hội làm quen với việc xây dựng ứng dụng đa màn hình bằng React Native.

Bài thực hành giúp củng cố kiến thức về:

Xây dựng và tái sử dụng component.
Điều hướng giữa các màn hình.
Nhập, quản lý và hiển thị dữ liệu ghi chú.
Thiết kế giao diện phù hợp với thiết bị di động.

Bài thực hành: TH01 – Giao diện ứng dụng ghi chú đa màn hình.

Công nghệ: React Native.

Trạng thái: Hoàn thành sau khi đáp ứng đầy đủ các yêu cầu và bổ sung sản phẩm minh chứng.

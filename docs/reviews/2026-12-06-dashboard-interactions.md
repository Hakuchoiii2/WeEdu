# Kiểm tra bản sửa Dashboard và điều hướng — 06/12/2026

## Giỏ hàng và header/Profile
- Khách bấm thêm hoặc mua: mở Login trước khi thay đổi giỏ; không có toast thành công.
- Đăng nhập xong quay lại khóa đang xem; thao tác lại để thêm. Khóa đã có trong giỏ không bị nhân đôi.
- Header dùng chung: Trang chủ, Khám phá (Catalog), Khóa học của tôi (chỉ thành viên).
- Giữ Explore.jsx. Bỏ nút Khóa học của tôi trùng ở Profile. Các header cũ dùng cùng thành phần.
- Giỏ hàng mới mặc định rỗng; không xóa giỏ đã lưu.

## Dashboard
- Thẻ khóa học, tiếp tục và lịch sử mở đúng khóa/bài/mốc. Nhớ bài gần nhất cho từng khóa.
- Tab điểm A/B, chi tiết bài tập và giáo trình/barem mở được; trạng thái chưa công bố được giữ rõ ràng.
- Ghi chú dùng chung với Lesson: lọc theo khóa, tìm có/không dấu, thêm, sửa, xác nhận xóa và xem lại đúng thời điểm.
- Xuất Markdown đã tải được. Trang In/Lưu PDF tạo HTML có escape nội dung; công cụ trình duyệt chặn mở Blob tab nên chưa xác nhận được thao tác in thực tế.
- Thông báo có chi tiết, đánh dấu đã đọc, đọc tất cả, xác nhận xóa và mở rộng danh sách.
- Notes, notifications, history và progress lưu theo danh tính cục bộ ổn định. Mỗi lần cập nhật đọc kho mới nhất; sự kiện storage đồng bộ tab.
- Đăng xuất áp dụng sang các tab; thay theme không khôi phục phiên cũ. Đổi tài khoản đóng bản nháp và đặt lại trạng thái màn hình.
- Nếu ghi chú đang sửa đã bị xóa ở tab khác, giữ bản nháp và báo lỗi rõ ràng.

## Light/dark
Cùng thành phần chức năng, chỉ thay màu. Đã thao tác bảng điểm bằng chuột/bàn phím, tìm ghi chú, mở editor và chuyển bài. Ảnh minh họa ở thư mục workspace review-weedu/new-requirements: dashboard-fixed-light.jpg, dashboard-fixed-dark.jpg, note-editor-dark.jpg.

## Xác minh
- npm test: 30/30 đạt.
- npm run build: thành công.
- git diff --check: đạt.
- Console trình duyệt: không có lỗi ở các tab kiểm thử cuối.
- Kiểm tra thực tế: note tạo/sửa ở Dashboard mở AI tại 08:30; note từ React xuất hiện trên Dashboard; note tạo tab A không bị tua bài tab B ghi đè; đổi tài khoản không mang theo bản nháp; phát lại cuối bài bắt đầu từ 00:00.

Dự án vẫn là prototype frontend; đăng nhập và dữ liệu học tập dùng localStorage, chưa kết nối xác thực hay dữ liệu máy chủ.

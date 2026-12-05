# Kiểm tra prototype light/dark — 06/12/2026

Đối chiếu hai chế độ trong project hiện tại, dùng dữ liệu kiểm thử cục bộ.

| Luồng | Kết quả ở light và dark |
| --- | --- |
| Khách mở trang thành viên qua nút hoặc URL | Mở Login, không lộ màn hình thành viên, đăng nhập xong quay lại đúng trang |
| Browser Back và đăng xuất | Đóng modal/đích đăng nhập đã bỏ, trở về trang công khai |
| Yêu thích | Chặn khách; phân biệt từng khóa; giữ trạng thái sau reload và đổi theme |
| Catalog và tìm kiếm | Cùng 30 khóa; tìm Python trả 1 khóa ở cả hai theme, giữ truy vấn khi đổi theme |
| Giỏ hàng | Chọn/xóa có xác nhận/tính tổng; card trống có CTA; thanh toán vô hiệu khi chưa chọn khóa |
| Checkout | Chặn thông tin thiếu, email/điện thoại/thẻ/hạn/CVV sai; sửa ô nào gỡ lỗi ô đó |
| Phương thức thanh toán | Giữ lựa chọn và giá trị khi đổi theme; đổi sang ví không yêu cầu thẻ, vẫn giữ lỗi liên hệ |
| Quiz | Không chọn sẵn; sai đỏ/✕, đúng xanh/✓; giữ lựa chọn khi đổi theme |
| Lesson | Ghi chú mới và tab tài liệu đang mở giữ nguyên khi đổi theme |
| Hồ sơ | Lưu tên cập nhật header; giữ sau reload và đổi theme |
| Ngày và lịch | UTC+7, cùng ngày 06/12/2026; chuyển tháng/đổi theme không mất tháng đang xem |
| Thời hạn | Chỉ hiện bản ghi chưa qua hạn; chấm lịch dựa trên ba bản ghi tháng 11; không tạo lịch giả |
| URL cũ | AddedDark và các biến thể Dashboard/Cart/Checkout dùng cùng màn hình chức năng |

Các màn Cart, Checkout, Profile, Confirmation, Dashboard và Lesson dùng chung component chức năng, với bảng màu dark riêng. Home/Member giữ thiết kế riêng; đã đối chiếu các action và đồng bộ ngày của Member. Đây là đồng bộ hành vi, không phải cam kết hai theme giống nhau từng pixel.

## Xác minh

- `npm test`: 16/16 ca đạt.
- `npm run build`: thành công.
- `git diff --check`: không có lỗi whitespace.
- 26 tình huống trình duyệt được kiểm tra, kèm ảnh tại `../review-weedu/after/` (tính từ thư mục WeEdu).
- Phiên tải mới: không ghi nhận lỗi console khi đi qua Dashboard/Lesson/Cart/Checkout/Profile và đổi theme.

Đăng nhập, thanh toán và dữ liệu học tập vẫn là prototype frontend; không bổ sung backend hay giao dịch thực.

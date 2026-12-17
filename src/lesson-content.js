export const lessons = {
  'react:optimistic': {
    question: 'Hàm nào trong React 19 cho phép hiển thị giá trị dự kiến trước khi Server Action hoàn tất?',
    options: ['useTransition()', 'useOptimistic()', 'useDeferredValue()'],
    answer: 'B',
    explanation: 'useOptimistic() cập nhật giá trị dự kiến.'
  },
  'react:server': {
    summary: 'Server Component có thể đọc dữ liệu trực tiếp trên máy chủ và trả về giao diện đã dựng.',
    example: 'export default async function Courses() {\n  const courses = await db.course.findMany()\n  return <CourseList items={courses} />\n}',
    question: 'Thành phần nào cần chạy ở phía trình duyệt?',
    options: ['Nút có sự kiện onClick', 'Truy vấn cơ sở dữ liệu', 'Đọc biến môi trường bí mật'],
    answer: 'A',
    explanation: 'Sự kiện onClick cần một Client Component.',
    task: 'Tách nút yêu thích khỏi phần tải danh sách khóa học.',
    faq: 'Có cần chuyển toàn bộ trang sang Client Component?',
    tip: 'Không. Chỉ đặt “use client” ở phần cần tương tác với trình duyệt.'
  },
  'react:actions': {
    summary: 'Server Action nhận dữ liệu từ biểu mẫu và cập nhật dữ liệu trên máy chủ.',
    example: 'async function renameCourse(formData) {\n  "use server"\n  const title = formData.get("title")\n  await saveValidatedTitle(title)\n}',
    question: 'Cần kiểm tra quyền cập nhật dữ liệu ở đâu?',
    options: ['Trong CSS', 'Chỉ trên biểu mẫu', 'Trong hàm xử lý phía máy chủ'],
    answer: 'C',
    explanation: 'Máy chủ cần xác thực người dùng và kiểm tra quyền trước khi ghi dữ liệu.',
    task: 'Hiển thị trạng thái chờ khi lưu tiêu đề và báo lỗi nếu tiêu đề trống.',
    faq: 'Làm sao tránh gửi biểu mẫu hai lần?',
    tip: 'Dùng trạng thái pending để khóa nút gửi, đồng thời xử lý yêu cầu lặp ở máy chủ.'
  },
  'ai:intro': {
    summary: 'Mô hình phân loại văn bản học từ các câu đã gắn nhãn và dự đoán nhãn của câu mới.',
    example: 'texts = ["Bài học dễ hiểu", "Âm thanh quá nhỏ"]\nlabels = ["tích cực", "tiêu cực"]\nmodel.fit(texts, labels)\nmodel.predict(["Bài giảng rất rõ ràng"])',
    question: 'Tập nào dùng để đánh giá cuối cùng trên dữ liệu mới?',
    options: ['Tập huấn luyện', 'Tập kiểm thử độc lập', 'Các câu đã học thuộc'],
    answer: 'B',
    explanation: 'Giữ riêng tập kiểm thử giúp đánh giá khả năng dự đoán trên câu chưa gặp.',
    task: 'Gắn nhãn cho năm nhận xét và giữ lại một câu để kiểm thử.',
    faq: 'Vì sao cần loại câu trùng giữa hai tập?',
    tip: 'Câu trùng có thể làm kết quả kiểm thử cao hơn khả năng dự đoán thực tế.'
  },
  'ai:gradient': {
    summary: 'Hàm mất mát đo sai số của dự đoán. Gradient cho biết hướng tăng nhanh nhất của hàm tại điểm hiện tại.',
    example: 'weight = 4.0\ntarget = 2.0\nloss = (weight - target) ** 2\ngradient = 2 * (weight - target)\nweight -= 0.1 * gradient',
    question: 'Gradient Descent cập nhật trọng số theo hướng nào?',
    options: ['Ngược hướng gradient', 'Cùng hướng gradient', 'Luôn tăng trọng số'],
    answer: 'A',
    explanation: 'Trừ gradient với bước đủ nhỏ có thể làm giảm sai số.',
    task: 'Thay hệ số 0,1 bằng 0,5 rồi so sánh sai số sau một bước.',
    faq: 'Vì sao sai số có thể tăng sau khi cập nhật?',
    tip: 'Bước học quá lớn có thể khiến trọng số vượt qua vùng cực tiểu.'
  },
  'ai:optimizer': {
    summary: 'Adam dùng trung bình động của gradient và bình phương gradient để điều chỉnh bước cập nhật từng tham số.',
    example: 'optimizer = Adam(model.parameters(), lr=0.001)\noptimizer.zero_grad()\nloss = criterion(model(inputs), labels)\nloss.backward()\noptimizer.step()',
    question: 'Tham số nào đặt tốc độ học trong ví dụ?',
    options: ['labels', 'inputs', 'lr'],
    answer: 'C',
    explanation: 'lr đặt tốc độ học cơ sở cho Adam.',
    task: 'So sánh đường loss với lr bằng 0,001 và 0,0001 trên cùng dữ liệu.',
    faq: 'Adam có tự chọn tốc độ học cơ sở không?',
    tip: 'Adam điều chỉnh bước cho từng tham số nhưng vẫn phụ thuộc vào tốc độ học cơ sở.'
  },
  'cloud:intro': {
    summary: 'Một ứng dụng đám mây thường kết hợp tài nguyên tính toán, mạng và dịch vụ lưu trữ.',
    example: 'Trình duyệt → Bộ cân bằng tải\n              ├─ Máy chủ A\n              └─ Máy chủ B\n\nKho đối tượng → Video bài giảng',
    question: 'Dịch vụ nào phù hợp để lưu nhiều tệp video?',
    options: ['Bộ cân bằng tải', 'Kho lưu trữ đối tượng', 'Bộ phân giải DNS'],
    answer: 'B',
    explanation: 'Kho đối tượng lưu tệp và cho phép truy xuất theo khóa.',
    task: 'Vẽ đường đi của yêu cầu xem một video từ trình duyệt tới kho lưu trữ.',
    faq: 'Điều gì xảy ra khi một máy chủ dừng?',
    tip: 'Bộ cân bằng tải có thể chuyển yêu cầu sang máy chủ còn hoạt động sau khi kiểm tra tình trạng.'
  },
  'cloud:docker': {
    summary: 'Image đóng gói ứng dụng cùng các thành phần cần thiết. Container là một phiên bản được tạo từ image.',
    example: 'docker build -t weedu:v1 .\ndocker run --name web -d -p 8080:80 weedu:v1\ndocker ps\ndocker logs web',
    question: 'Lệnh nào tạo và chạy container từ image?',
    options: ['docker run', 'docker logs', 'docker ps'],
    answer: 'A',
    explanation: 'docker run tạo container mới từ image và khởi động nó.',
    task: 'Đọc ánh xạ cổng 8080:80 và xác định cổng được mở trên máy chủ.',
    faq: 'Hai container có thể dùng cùng một image không?',
    tip: 'Có. Mỗi container có tiến trình và lớp ghi riêng.'
  },
  'cloud:rollback': {
    summary: 'Deployment quản lý các phiên bản ứng dụng. Khi cập nhật lỗi, hãy kiểm tra trạng thái Pod và lịch sử triển khai.',
    example: 'kubectl get pods\nkubectl rollout status deployment/web\nkubectl rollout history deployment/web\nkubectl rollout undo deployment/web',
    question: 'Lệnh nào hoàn tác một lần triển khai?',
    options: ['kubectl get pods', 'kubectl rollout status', 'kubectl rollout undo'],
    answer: 'C',
    explanation: 'rollout undo khôi phục cấu hình Pod của phiên bản trước.',
    task: 'Xác định phiên bản hoạt động ổn định và kiểm tra trạng thái sau khi hoàn tác.',
    faq: 'Hoàn tác Deployment có khôi phục dữ liệu không?',
    tip: 'Không. Cần có kế hoạch khôi phục riêng cho dữ liệu và thay đổi cơ sở dữ liệu.'
  }
}

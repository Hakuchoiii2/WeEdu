import {additionalCourses,subjects} from './subjects.js'
export const courses=[
 ['Lập trình Python cơ bản',299000,'LẬP TRÌNH PYTHON','Cú pháp, vòng lặp và hàm trong Python.','d9003',490000],
 ['Web Fullstack JavaScript',599000,'FRONTEND & BACKEND','Xây dựng ứng dụng web từ giao diện đến máy chủ.','e3e43',999000],
 ['Khoa học dữ liệu & Trí tuệ nhân tạo',649000,'DATA & AI','Khám phá dữ liệu và thực hành xây dựng mô hình.','4dfbe',1080000],
 ['Cấu trúc dữ liệu & Giải thuật',399000,'KHOA HỌC MÁY TÍNH','Phân tích thuật toán và lựa chọn cấu trúc dữ liệu.','305c2',699000],
 ['C++ nâng cao & tối ưu hệ thống',449000,'LẬP TRÌNH HỆ THỐNG','Quản lý bộ nhớ và tối ưu hiệu năng ứng dụng.','bab95',750000],
 ['Di động React Native & Flutter',520000,'MOBILE','Thiết kế và xây dựng ứng dụng đa nền tảng.','ffa47',850000],
 ['Java Spring Boot & Microservices',560000,'BACKEND','Phát triển dịch vụ web với Java.','58bb8',950000],
 ['Lập trình hướng đối tượng',350000,'CƠ SỞ NGÀNH','Mô hình hóa bài toán với lớp và đối tượng.','463f0',600000],
 ...additionalCourses,
 ['Fullstack Web Development',499000,'LẬP TRÌNH FRONTEND','Xây dựng ứng dụng với Next.js 15, TypeScript và Tailwind CSS.','e3e43',899000,
  {recommended:true,cover:'lagoon',teacher:'ThS. Lê Quang Huy',lessons:36,hours:24,rating:4.9,reviews:1420,level:'Trung cấp'}],
 ['Prompt Engineering',599000,'TRÍ TUỆ NHÂN TẠO','Thiết kế prompt và tích hợp API của mô hình ngôn ngữ vào ứng dụng.','4dfbe',999000,
  {recommended:true,cover:'berry',teacher:'TS. Nguyễn Thanh Tuấn',lessons:28,hours:18,rating:4.9,reviews:850,level:'Trung cấp'}],
 ['Design System',449000,'Thiết kế','Xây dựng hệ thống thiết kế cho doanh nghiệp với design token.',undefined,799000,
  {recommended:true,cover:'orbit',teacher:'Trần Thu Hà',lessons:42,hours:30,rating:4.8,reviews:620,level:'Nâng cao'}],
 ['Git & GitHub',299000,'KỸ NĂNG CÔNG NGHỆ','Quản lý mã nguồn và làm việc nhóm theo quy trình Agile/Scrum.','bab95',299000,
  {recommended:true,cover:'solar',teacher:'Đỗ Minh Anh',lessons:18,hours:10,rating:4.9,reviews:3420,level:'Cơ bản'}]
]
export const groups=['Công nghệ',...Object.keys(subjects)]
const teachers=['Nguyễn Văn A','Trần Minh Châu','Phạm Thanh Hà','Đặng Thu An','Trần Thu Hà','Lê Ngọc Anh']
const covers=['lagoon','orbit','solar','berry','cobalt','peach','iris','mint']
export const levels=['Cơ bản','Trung cấp','Nâng cao']
export const entries=courses.map(([name,price,tag,desc,image,list,metadata],i)=>{
 const group=subjects[tag]?tag:groups[0], g=groups.indexOf(group)
 return {id:i,name,price,list,tag,desc,image,group,teacher:teachers[g],rating:i===0?4.8:[4.9,4.8,4.7,4.9][i%4],reviews:i===0?120:142+i*17,cover:covers[(i+g)%covers.length],hours:i===0?12:16+i%10*2,lessons:i===0?45:24+i%9*3,level:levels[[0,1,1,0,2,1,2,0][i%8]],...metadata}
})

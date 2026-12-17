import {additionalCourses} from './subjects'
import React,{useContext,useEffect,useRef} from 'react'
import {State} from './controls'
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
export const cover=name=>'/assets/'+(courses.find(c=>c[0]===name)?.[4]||(/python/i.test(name)?'d9003':/SQL/i.test(name)?'4dfbe':'e3e43'))+'.png'
export function CartIcon(){const {items,member}=useContext(State);return <button data-action="cart" className="cart-icon" aria-label={member?'Giỏ hàng, '+items.length+' khóa học':'Giỏ hàng'}><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h3l2.4 12h11.8L22 7H6"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>{member&&items.length>0&&<small>{items.length}</small>}</button>}
export function AuthDialog({close,width,children,loginNotice}){
 const ref=useRef(null)
 useEffect(()=>{const el=ref.current,previous=document.body.style.overflow;el.showModal();document.body.style.overflow='hidden';return()=>{el.close();document.body.style.overflow=previous}},[])
 const noticeRef=useRef(null)
 useEffect(()=>{
  if(!loginNotice)return
  const note=noticeRef.current
  note.showPopover()
  const timer=setTimeout(()=>note.hidePopover(),3000)
  return ()=>{clearTimeout(timer);note.hidePopover()}
 },[loginNotice])
 return <dialog ref={ref} className="auth-dialog" role="dialog" aria-label="Tài khoản WeEdu" style={{width}} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current)close()}}><section>{children}</section>{loginNotice&&<p ref={noticeRef} popover="manual" role="status" className="cart-login-note">{loginNotice}</p>}</dialog>
}

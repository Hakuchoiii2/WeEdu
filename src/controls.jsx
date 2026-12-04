import {PasswordField} from './Account'
import {totals,priceLines} from './Pricing'
import {courses} from './Shop'
import React,{createContext,useContext} from 'react'
export const State=createContext({})
export const money=n=>n.toLocaleString('vi-VN')+'đ'
export function defaultCart(){return courses.slice(0,3)}
export function FieldControl({field,label,hint}){
 const {profile,page}=useContext(State)
 if(field==="password"||field==="confirm")return <PasswordField {...{field,label,hint}}/>
 const type=({terms:'checkbox',password:'password',confirm:'password',email:'email',newsletter:'email',phone:'tel'})[field]||'text'
 return <input className="live-input" name={field} aria-label={label} type={type} defaultChecked={field==='terms'} placeholder={hint} defaultValue={page==='Profile'?(profile[field]||hint):undefined}/>
}
const courseMeta={
 'Lập trình Python cơ bản':['Nguyễn Minh Tuấn','24 bài học','6 giờ 30 phút'],
 'Web Fullstack JavaScript':['Trần Quốc Bảo','42 bài học','12 giờ 15 phút'],
 'Khoa học dữ liệu & Trí tuệ nhân tạo':['Lê Hoàng Nam','36 bài học','10 giờ 45 phút'],
 'Cấu trúc dữ liệu & Giải thuật':['Phạm Thu Hà','28 bài học','7 giờ 45 phút'],
 'C++ nâng cao & tối ưu hệ thống':['Đặng Quang Huy','32 bài học','9 giờ 15 phút'],
 'Di động React Native & Flutter':['Vũ Thanh Thảo','38 bài học','11 giờ 00 phút'],
 'Java Spring Boot & Microservices':['Hoàng Đức Anh','40 bài học','11 giờ 30 phút'],
 'Lập trình hướng đối tượng':['Bùi Khánh Linh','22 bài học','5 giờ 45 phút'],
}
export function OrderRows({children}){
 const {items,selected,page}=useContext(State)
 const list=page==='Cart'?items:items.filter(i=>!selected||selected.includes(i[0]))
 return list.length?list.map(([name,price,category,description])=>{const [instructor,lessons,duration]=courseMeta[name]||['Giảng viên WeEdu','24 bài học','6 giờ 30 phút'];return <div style={{display:'contents'}} key={name} data-item={name}>{children({name,...priceLines([[name,price]])[0],formattedPrice:money(price),category,description,instructor,lessons,duration,selected:!selected||selected.includes(name)})}</div>}):<p>Giỏ hàng trống</p>
}
export function LiveText({slot}){
 const {items,selected,coupon,profile}=useContext(State), active=items.filter(i=>!selected||selected.includes(i[0])), n=active.length, bill=totals(active,coupon), total=money(bill.due)
 const accountName=profile.name||profile.email?.split('@')[0]||'Học viên'
 return ({count:items.length,'cart-caption':items.length+' khóa học trong giỏ','order-title':'Đơn hàng ('+n+' khóa học)',added:'Đã thêm vào giỏ hàng thành công! ('+items.length+')',original:money(bill.list),saving:'−'+money(bill.saving),total,'pay-label':'Thanh toán '+total,'account-email':profile.email||'user123@gmail.com','account-name':accountName,'account-initial':accountName.charAt(0).toUpperCase()})[slot]
}

import {entries} from './catalog'
import {PasswordField} from './Account'
import {totals,priceLines} from './Pricing'
import React,{createContext,useContext,useId} from 'react'
export const State=createContext({})
export const money=n=>n.toLocaleString('vi-VN')+'đ'
export function defaultCart(){return []}
export function AuthFeedback(){
 const {authErrors,authNotice}=useContext(State)
 const alert=React.useRef(null)
 React.useEffect(()=>{
  alert.current?.scrollIntoView({block:'nearest'})
 },[authErrors])
 if(!Object.keys(authErrors).length)return authNotice?<p role="status" className="auth-notice">{authNotice}</p>:null
 return <div ref={alert} role="alert" className="auth-errors">
  {Object.entries(authErrors).map(([name,message])=><p id={'auth-error-'+name} key={name}>{message}</p>)}
 </div>
}
export function useAuthField(name){
 const {authErrors,clearAuthError}=useContext(State)
 const invalid=!!authErrors[name]
 return {'aria-invalid':invalid,'aria-describedby':invalid?'auth-error-'+name:undefined,onInput:()=>{if(invalid||authErrors.social||(name==='password'&&authErrors.confirm))clearAuthError(name)}}
}
export function FieldControl({field,label,hint,drafts}){
 const {profile,page,paymentErrors={},setPaymentErrors}=useContext(State)
 const authProps=useAuthField(field)
 const error=page==='Checkout'?paymentErrors[field]:undefined, errorId=useId()
 if(field==="password"||field==="confirm")return <PasswordField {...{field,label,hint}}/>
 const type=({terms:'checkbox',password:'password',confirm:'password',email:'email',newsletter:'email',phone:'tel'})[field]||'text'
 if(field==='birthday'){
  const now=new Date()
  const today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
  return <input type="date" className="live-input" name={field} aria-label={label}
   autoComplete="bday" max={today} defaultValue={profile.birthday||''}
   onClick={event=>event.currentTarget.showPicker?.()}/>
 }
 const fromProfile=['name','phone','email'].includes(field)&&['Profile','Checkout'].includes(page)
 const defaultValue=drafts?.current[field]??(fromProfile?profile[field]||'':undefined)
 function handleInput(e){
  if(drafts)drafts.current[field]=e.target.value
  authProps.onInput()
  if(error)setPaymentErrors(previous=>{
   const next={...previous}
   delete next[field]
   return next
  })
 }
 return <>
  <input className={error?'live-input is-invalid':'live-input'} name={field} aria-label={label}
   aria-invalid={!!error||authProps['aria-invalid']} aria-describedby={error?errorId:authProps['aria-describedby']}
   type={type} inputMode={['card','cvv'].includes(field)?'numeric':undefined}
   defaultChecked={field==='terms'} placeholder={hint} defaultValue={defaultValue} onInput={handleInput}/>
  {error&&<span id={errorId} className="field-error" role="alert">{error}</span>}
 </>
}
export function OrderRows({children}){
 const {items,selected,page,checkoutItems}=useContext(State)
 const list=page==='Cart'?items:checkoutItems
 return list.length?list.map(([name,price,category,description])=>{const course=entries.find(c=>c.name===name)
 const instructor=course?.teacher||'Giảng viên WeEdu'
 const lessons=course?course.lessons+' bài học':'—'
 const duration=course?course.hours+' giờ':'—'
 return <div style={{display:'contents'}} key={name} data-item={name}>{children({name,...priceLines([[name,price]])[0],formattedPrice:money(price),category,description,instructor,lessons,duration,selected:!selected||selected.includes(name)})}</div>}):<section className="cart-empty" aria-label="Giỏ hàng trống"><span className="cart-empty-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 3h2l3 12h10l3-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg></span><h2>Giỏ hàng của bạn đang trống</h2><p>Khám phá khóa học phù hợp và bắt đầu hành trình học tập của bạn.</p><button type="button" data-action="catalog">Khám phá khóa học →</button></section>
}
export function CartSelectionButton(){
 const {items,selected,setSelected}=useContext(State)
 if(!items.length)return null
 const allSelected=items.every(([name])=>selected.includes(name))
 return (
  <button type="button" className="cart-selection" onClick={()=>setSelected(allSelected?[]:items.map(([name])=>name))}>
   {allSelected?'Bỏ chọn tất cả':'Chọn tất cả'}
  </button>
 )
}

export function CartCheckoutButton(){
 const {checkoutItems}=useContext(State),disabled=!checkoutItems.length
 return <button type="button" data-action="checkout" className="checkout-button" disabled={disabled} aria-disabled={disabled}>{disabled?'Chọn khóa học để thanh toán':<LiveText slot="pay-label"/>}</button>
}
export function CheckoutPayButton(){
 const {checkoutItems}=useContext(State),disabled=!checkoutItems.length
 return <button type="button" data-action="pay" className="checkout-button" disabled={disabled} aria-disabled={disabled}>{disabled?'Chọn khóa học để thanh toán':<LiveText slot="pay-label"/>}</button>
}
export function LiveText({slot}){
 const {items,checkoutItems,coupon,profile}=useContext(State), n=checkoutItems.length, bill=totals(checkoutItems,coupon), total=money(bill.due)
 const accountName=profile.name||profile.email?.split('@')[0]||'Học viên'
 return ({count:items.length,'cart-caption':items.length+' khóa học trong giỏ','order-title':'Đơn hàng ('+n+' khóa học)',added:'Đã thêm vào giỏ hàng thành công! ('+items.length+')',original:money(bill.list),saving:'−'+money(bill.saving),total,'pay-label':'Thanh toán '+total,'account-email':profile.email||'user123@gmail.com','account-name':accountName,'account-initial':accountName.charAt(0).toUpperCase()})[slot]
}

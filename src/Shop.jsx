import {courses} from './catalog'
export {courses}
import React,{useContext,useEffect,useRef} from 'react'
import {State} from './controls'
export const cover=name=>'/assets/'+(courses.find(c=>c[0]===name)?.[4]||(/python/i.test(name)?'d9003':/SQL/i.test(name)?'4dfbe':'e3e43'))+'.png'
export function CartIcon(){const {items,member}=useContext(State);return <button data-action="cart" className="cart-icon" aria-label={member?'Giỏ hàng, '+items.length+' khóa học':'Giỏ hàng'}><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h3l2.4 12h11.8L22 7H6"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>{member&&items.length>0&&<small>{items.length}</small>}</button>}
export function AuthDialog({close,width,children}){
 const ref=useRef(null)
 useEffect(()=>{const el=ref.current,previous=document.body.style.overflow;el.showModal();document.body.style.overflow='hidden';return()=>{el.close();document.body.style.overflow=previous}},[])
 return <dialog ref={ref} className="auth-dialog" role="dialog" aria-label="Tài khoản WeEdu" style={{width}} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current)close()}}><section>{children}</section></dialog>
}

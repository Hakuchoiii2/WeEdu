import React,{useContext,useState} from 'react'
import {State,money} from './controls'
import {courses} from './Shop'

export function priceLines(items){
 return items.map(([name,price])=>{
  const list=Math.max(price,courses.find(c=>c[0]===name)?.[5]??price)
  return {name,price,list,saving:list-price}
 })
}
export function totals(items,coupon){
 const lines=priceLines(items)
 const subtotal=lines.reduce((n,row)=>n+row.price,0)
 const saving=lines.reduce((n,row)=>n+row.saving,0)
 const voucher=0
 return {lines,saving,list:subtotal+saving,voucher,due:subtotal}
}
export function Breakdown(){
 const {items,selected,page}=useContext(State)
 const active=items.filter(i=>!selected||selected.includes(i[0]))
 const bill=totals(active,false)
 return <div className="bill">{page!=='Checkout'&&bill.lines.map(row=><section key={row.name}><b>{row.name}</b><span>Giá gốc <strong>{money(row.list)}</strong></span><span>Giảm giá <strong>−{money(row.saving)}</strong></span><span>Sau giảm <strong>{money(row.price)}</strong></span></section>)}<div className="bill-sum"><span>Tổng giá gốc <b>{money(bill.list)}</b></span><span>Tổng tiền giảm <b className="bill-saving">−{money(bill.saving)}</b></span></div></div>
}

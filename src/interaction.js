const memberPages = new Set(['Member','Dashboard','Profile','Cart','Added','Checkout','Confirmation','Lesson','Tour1','Tour2','Tour3'])

export function requiresMember(route) {
  return memberPages.has(route.split('?')[0].replace(/Dark/g,'').replace(/Part\d+/g,''))
}

export function canonicalRoute(route) {
  const name=route.split('?')[0].replace(/Dark/g,'').replace(/Part\d+/g,'')
  return name==='Added'?'Cart':name
}

export function checkoutItemsFor(route, catalog, cart, selected) {
  const [page, query] = route.split('?')
  if (page === 'Checkout' || page === 'Confirmation') {
    const id = new URLSearchParams(query).get('course')
    if (id !== null) {
      const course = /^\d+$/.test(id) && catalog[Number(id)]
      return course ? [course] : []
    }
  }
  return cart.filter(([name]) => selected.includes(name))
}

export function paymentErrorsForMethodChange(errors,current,next) {
  if(current===next||next==='card')return errors
  return Object.fromEntries(Object.entries(errors).filter(([field])=>['name','phone','email'].includes(field)))
}

export function toggleFavorite(favorites, course) {
  return favorites.includes(course) ? favorites.filter(item => item !== course) : [...favorites, course]
}

export function vietnamDate(now = new Date()) {
  const date = new Date(now.getTime() + 7 * 3600000)
  const year = date.getUTCFullYear(), month = date.getUTCMonth(), day = date.getUTCDate()
  return {year,month,day,key:`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`}
}

export function monthCells(year, month) {
  const offset = (new Date(Date.UTC(year,month,1)).getUTCDay()+6)%7
  const days = new Date(Date.UTC(year,month+1,0)).getUTCDate()
  return [...Array(offset).fill(null),...Array.from({length:days},(_,index)=>index+1)]
}

export function upcomingDeadlines(deadlines, now = new Date()) {
  const today=vietnamDate(now).key
  return deadlines.filter(item=>item.dueDate?item.dueDate>=today:new Date(item.dueAt).getTime()>=now.getTime()).sort((a,b)=>new Date(a.dueAt||a.dueDate)-new Date(b.dueAt||b.dueDate))
}

export function gradeQuiz(choice,answer='B') {
  return choice ? choice === answer ? 'correct' : 'wrong' : null
}

function validCard(value) {
  const digits=value.replace(/[ -]/g,'')
  if(!/^\d{13,19}$/.test(digits)||/^0+$/.test(digits))return false
  let total=0, double=false
  for(let index=digits.length-1;index>=0;index--){
    let digit=Number(digits[index])
    if(double){digit*=2;if(digit>9)digit-=9}
    total+=digit;double=!double
  }
  return total%10===0
}

export function validatePayment(values, {card=true,now=new Date()} = {}) {
  const errors={}, value=key=>String(values[key]??'').trim()
  for(const key of ['name','phone','email',...(card?['card','holder','expiry','cvv']:[])]){
    if(!value(key))errors[key]='Vui lòng điền thông tin này.'
  }
  if(value('phone')&&!/^(?:0\d{9}|\+84\d{9})$/.test(value('phone').replace(/[ ()-]/g,'')))errors.phone='Nhập số điện thoại Việt Nam hợp lệ.'
  if(value('email')){
    const [local,domain,...extra]=value('email').split('@')
    const labels=domain?.split('.')||[]
    const validLocal=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)
    const validDomain=labels.length>1&&labels.every(label=>label.length<=63&&/^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(label))
    if(!validLocal||!validDomain||extra.length)errors.email='Nhập địa chỉ email hợp lệ.'
  }
  if(card){
    if(value('card')&&!validCard(value('card')))errors.card='Số thẻ phải gồm 13–19 chữ số hợp lệ.'
    if(value('cvv')&&!/^\d{3,4}$/.test(value('cvv')))errors.cvv='CVV phải gồm 3 hoặc 4 chữ số.'
    if(value('expiry')){
      const match=value('expiry').match(/^(0[1-9]|1[0-2])\s*\/\s*(\d{2}|\d{4})$/)
      const today=vietnamDate(now)
      const year=match?Number(match[2])+(match[2].length===2?2000:0):0
      if(!match||year*12+Number(match[1])-1<today.year*12+today.month)errors.expiry='Nhập MM/YY hợp lệ và chưa hết hạn.'
    }
  }
  return errors
}

export function authErrorsFor(mode, values) {
  const errors = {}
  if (mode === 'Register' && !values.name) errors.name = 'Vui lòng nhập họ và tên.'
  if (!values.email || !values.validEmail) errors.email = 'Vui lòng nhập email hợp lệ.'
  if (mode !== 'Recover' && !values.password) errors.password = 'Vui lòng nhập mật khẩu.'
  if (mode === 'Register') {
    if (values.password && values.password.length < 8) errors.password = 'Mật khẩu cần ít nhất 8 ký tự.'
    if (!values.confirm) errors.confirm = 'Vui lòng xác nhận mật khẩu.'
    else if (values.password !== values.confirm) errors.confirm = 'Mật khẩu xác nhận không khớp.'
    if (!values.terms) errors.terms = 'Vui lòng đồng ý với điều khoản sử dụng.'
  }
  return errors
}

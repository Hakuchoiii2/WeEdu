import {LearningDialog} from './LearningWidgets'
import {Academy,courseFromRoute} from './Academy'
import {pages,InfoPage} from './InfoPage'
import {defaults} from './CatalogFilters'
import {courses,AuthDialog} from './Shop'
import React,{startTransition,Suspense,lazy,useState,useEffect,useMemo} from 'react'
import {createRoot} from 'react-dom/client'
import {State,defaultCart} from './controls'
import {initialNotes,initialNotifications,resolveCartRequest,resolveLesson,recordVisit} from './dashboard-model'
import {learnerKey} from './learner-storage'
import {useLearnerStore} from './useLearnerStore'
import {authErrorsFor,requiresMember,canonicalRoute,checkoutItemsFor,paymentErrorsForMethodChange,toggleFavorite,validatePayment} from './interaction'
import '@fontsource-variable/inter'
import '@fontsource-variable/plus-jakarta-sans'
import './design.css'
import './app.css'
import './prototype.css'
import './dashboard.css'
import './refinements.css'
const modules=import.meta.glob('./screens/*.jsx')
const screens=Object.fromEntries(Object.entries(modules).map(([path,loader])=>[path.split('/').pop().split('.')[0],lazy(loader)]))
const routes={home:'Home',catalog:'Catalog',explore:'Explore',dashboard:'Dashboard',detail:'Detail',preview:'Preview',lesson:'Lesson',account:'Profile',profile:'Profile',cart:'Cart',checkout:'Checkout',login:'Login',register:'Register',recover:'Recover',close:'Home',buy:'Checkout',orders:'Profile?tab=orders',settings:'Profile?tab=settings'}
const warmed=new Set()
const defaultPreferences={showUnread:true,showResume:true}
const emptyHistory=[],emptyProgress={}
const sharedScreens=new Set(['Dashboard','Lesson','Cart','Checkout','Profile','Confirmation','Tour1','Tour2','Tour3'])
function warm(name){
 const path='./screens/'+name+'.jsx'
 if(!modules[path]||warmed.has(path))return
 warmed.add(path)
 modules[path]().catch(()=>warmed.delete(path))
}
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function pinAccount(profile){
 const birthday=profile.birthday?.replace(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/,(_,d,m,y)=>y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0'))
 return {...profile,birthday,accountId:profile.accountId||profile.email?.trim().toLowerCase()||'demo-member'}
}
function currentProfile(){
 const id=sessionStorage.getItem('learnerId')
 return pinAccount(id?read(learnerKey(id,'profile'),{accountId:id}):read('profile',{}))
}
function App(){
 const [route,setRoute]=useState(location.hash.slice(1)||'Home'),[dark,theme]=useState(read('dark',false)),[member,login]=useState(()=>read('member',false)||sessionStorage.member==='true'),[items,cart]=useState(()=>read('cart',defaultCart())),[selected,setSelected]=useState(()=>read('cart',defaultCart()).map(i=>i[0])),[profile,save]=useState(currentProfile),[coupon,discount]=useState(false),[msg,notice]=useState(''),[cartToast,setCartToast]=useState(0),[toastPaused,setToastPaused]=useState(false),[confirmRemove,setConfirmRemove]=useState(null),[width,setWidth]=useState(()=>document.getElementById('root').clientWidth)
 const learnerIdentity=member?(profile.accountId||profile.email||'demo-member'):'guest'
 const [confirmationId,setConfirmationId]=useLearnerStore(learnerIdentity,'confirmationId',null)
 const profileTab=route===routes.orders?'orders':route===routes.settings?'settings':'profile'
 const [preferences,setPreferences]=useLearnerStore(learnerIdentity,'preferences',defaultPreferences)
 const [studyNotes,setStudyNotes]=useLearnerStore(learnerIdentity,'notes',initialNotes),[studyNotifications,setStudyNotifications]=useLearnerStore(learnerIdentity,'notifications',initialNotifications),[learningHistory,setLearningHistory]=useLearnerStore(learnerIdentity,'history',emptyHistory),[learningProgress,setLearningProgress]=useLearnerStore(learnerIdentity,'progress',emptyProgress)
 const lessonContext=useMemo(()=>resolveLesson(route),[route])
 useEffect(()=>{const hash=event=>{if((location.hash==='#Detail'||location.hash.startsWith('#course/'))&&!history.state?.weeduPrevious)history.replaceState({...history.state,weeduPrevious:event.oldURL},'');startTransition(()=>{const next=location.hash.slice(1)||'Home';setRoute(next);setModal(['Login','Register','Recover'].includes(next)?next:null);setLoginTarget(null);setLoginNotice('')});scrollTo(0,0)};
  addEventListener('hashchange',hash)
  return()=>removeEventListener('hashchange',hash)
 },[])
 // The vertical scrollbar can appear after a lazy screen loads without a window resize.
 useEffect(()=>{
  const root=document.getElementById('root')
  const observer=new ResizeObserver(()=>setWidth(root.clientWidth))
  observer.observe(root)
  return()=>observer.disconnect()
 },[])
 useEffect(()=>{localStorage.setItem('dark',JSON.stringify(dark))},[dark])
 useEffect(()=>{localStorage.setItem('cart',JSON.stringify(items))},[items])
 useEffect(()=>{
  if(!member)return
  const serialized=JSON.stringify(profile)
  localStorage.setItem(learnerKey(profile.accountId,'profile'),serialized)
  if(!sessionStorage.learnerId)localStorage.setItem('profile',serialized)
 },[member,profile])
 useEffect(()=>{
  const sync=event=>{
   const sessionId=sessionStorage.getItem('learnerId')
   if(sessionId){
    if(event.key===learnerKey(sessionId,'profile'))save(currentProfile())
    return
   }
   if(!['member','profile',null].includes(event.key))return
   const authenticated=read('member',false)
   save(currentProfile())
   login(authenticated)
   if(!authenticated){setModal(null);setLoginTarget(null);setLoginNotice('');setRoute('Home');location.hash='Home'}
  }
  addEventListener('storage',sync)
  return()=>removeEventListener('storage',sync)
 },[])
 useEffect(()=>{if(msg){const t=setTimeout(()=>notice(''),3200);return()=>clearTimeout(t)}},[msg])
 const blocked=!member&&requiresMember(route)
 const [loginTarget,setLoginTarget]=useState(blocked?route:null),[loginNotice,setLoginNotice]=useState(blocked?'Đăng nhập để tiếp tục sử dụng tính năng này.':'')
 const [favorites,setFavorites]=useState(()=>{const saved=read('favorites',[]);return Array.isArray(saved)?saved.filter(item=>typeof item==='string'&&item!=='default'):[]})
 const [paymentErrors,setPaymentErrors]=useState({}),[paymentMethod,setPaymentMethod]=useState('card')
 const [authErrors,setAuthErrors]=useState({})
 const clearAuthError=name=>setAuthErrors(previous=>{
  if(previous.social)return {}
  if(!previous[name]&&!(name==='password'&&previous.confirm))return previous
  const next={...previous}
  if(name==='password')delete next.confirm
  delete next[name]
  return next
 })
 const closeModal=()=>{setModal(null);setLoginTarget(null);setLoginNotice('');if(blocked){setRoute('Home');location.hash='Home'}}
 const [modal,setModal]=useState(blocked?'Login':['Login','Register','Recover'].includes(route)?route:null)
 useEffect(()=>{setAuthErrors({})},[modal])
 const requestLogin=(target,message)=>{setLoginTarget(target);setLoginNotice(message);setModal('Login')}
 useEffect(()=>{if(blocked)requestLogin(route,'Đăng nhập để tiếp tục sử dụng tính năng này.')},[route,member])
 useEffect(()=>{localStorage.setItem('favorites',JSON.stringify(favorites))},[favorites])
 const checkoutItems=checkoutItemsFor(route,courses,items,selected)
 const normalizedRoute=canonicalRoute(route)
 const resolved=blocked?'Home':route==='Added'?'Cart':sharedScreens.has(normalizedRoute)?normalizedRoute:route
 const course=courseFromRoute(resolved)
 const academy=!!course||['Explore','Catalog','Search'].includes(resolved)
 const page=course?resolved:resolved==='Home'&&member?'Member':(screens[resolved]||Object.hasOwn(pages,resolved))&&!['Login','Register','Recover'].includes(resolved)?resolved:'Home',auth=!!modal,go=(p,authenticated=member)=>{if(['Login','Register','Recover'].includes(p)){startTransition(()=>setModal(p));return}if(!authenticated&&requiresMember(p)){requestLogin(p,p==='Cart'?'Đăng nhập để truy cập giỏ hàng của bạn.':'Đăng nhập để tiếp tục sử dụng tính năng này.');return}setModal(null);setRoute(p);location.hash=p},view=p=>React.createElement(screens[p+(dark&&!sharedScreens.has(p)?'Dark':'')]||screens[p]),home=['Home','Member'].includes(page)
 useEffect(()=>{setPaymentErrors({});setPaymentMethod('card')},[page])
 useEffect(()=>{if(member&&page==='Lesson')setLearningHistory(previous=>recordVisit(previous,lessonContext))},[member,page,lessonContext,learnerIdentity,setLearningHistory])
 const field=n=>document.querySelector((auth?'[role=dialog] ':'')+'input[name="'+n+'"]')
 const value=n=>field(n)?.value.trim()||''

 function prefetch(event){
  const action=event.target.closest('[data-action]')?.dataset.action
  if(action==='theme'&&!sharedScreens.has(page))warm(page+(dark?'':'Dark'))
  else if(routes[action])warm((action==='home'&&member?'Member':routes[action])+(dark?'Dark':''))
 }
 const [confirmLogout,setConfirmLogout]=useState(false)
 useEffect(()=>{setConfirmLogout(false)},[learnerIdentity])
 function logout(){
  setConfirmLogout(false)
  if(!sessionStorage.learnerId)localStorage.removeItem('member')
  sessionStorage.removeItem('member')
  sessionStorage.removeItem('learnerId')
  login(false)
  go('Home')
 }
 function action(e){
 const el=e.target.closest('[data-action]');if(!el||e.target.matches('input'))return
 const a=el.dataset.action
 if(a==='close'){closeModal();return}
 if(el.getAttribute('aria-disabled')==='true')return
 if(a==='explore'){setCategory('Tất cả danh mục');window.scrollTo(0,0)}
 if(routes[a])return go(routes[a])
 switch(a){
 case 'theme':startTransition(()=>{theme(!dark);setSwitched(true)});break
 case 'show-password':{const input=el.parentElement.querySelector('input');if(input)input.type=input.type==='password'?'text':'password';break}
 case 'submit-auth':{
  const errors=authErrorsFor(modal,{
   name:value('name'),email:value('email'),validEmail:field('email').checkValidity(),
   password:value('password'),confirm:value('confirm'),terms:field('terms')?.checked
  })
  setLoginNotice('')
  setAuthErrors(errors)
  const first=Object.keys(errors)[0]
  if(first){field(first)?.focus();return}
  if(modal==='Recover'){
   setLoginNotice('Đã ghi nhận yêu cầu trong bản mô phỏng.')
   return go('Login')
  }
  const accountId=value('email').toLowerCase()
  const saved=read(learnerKey(accountId,'profile'),profile.accountId===accountId?profile:{})
  const nextProfile=pinAccount({...saved,accountId,email:saved.email||value('email'),name:value('name')||saved.name})
  if(field('remember')?.checked){
   sessionStorage.removeItem('learnerId')
   localStorage.setItem('profile',JSON.stringify(nextProfile))
   sessionStorage.removeItem('member')
   localStorage.setItem('member','true')
  }else{
   sessionStorage.setItem('learnerId',accountId)
   sessionStorage.setItem('member','true')
   localStorage.removeItem('member')
  }
  save(nextProfile)
  login(true)
  go(loginTarget||(modal==='Register'?'Tour1':'Member'),true);setLoginTarget(null);setLoginNotice('');break
 }
 case 'logout':setConfirmLogout(true);break
 case 'next-tour':go(page==='Tour1'?'Tour2':page==='Tour2'?'Tour3':'Profile');break
 case 'remove':{const name=el.closest('[data-item]')?.dataset.item;if(name)setConfirmRemove(name);break}
 case 'toggle-select':{const name=el.closest('[data-item]')?.dataset.item;if(name)setSelected(s=>s.includes(name)?s.filter(x=>x!==name):[...s,name]);break}
 case 'buy-course':{
  const id=courses.findIndex(([name])=>name===el.dataset.course)
  if(id<0)return notice('Không tìm thấy khóa học.')
  go('Checkout?course='+id)
  break
 }
 case 'add-suggested':case 'add-course':{const selectedCourse=courses.find(c=>c[0]===el.dataset.course)||courses[0];const result=resolveCartRequest(member,items,selectedCourse);if(result.requiresLogin){setCartToast(0);setToastPaused(false);requestLogin(resolved,'Đăng nhập để thêm khóa học vào giỏ hàng.');break}cart(result.items);setSelected(previous=>previous.includes(selectedCourse[0])?previous:[...previous,selectedCourse[0]]);if(!result.added){setCartToast(0);notice('Khóa học đã có trong giỏ hàng.')}else{setToastPaused(false);setCartToast(t=>t+1)}break}
 case 'checkout':if(!items.some(i=>selected.includes(i[0])))return notice('Vui lòng chọn ít nhất 1 khóa học để thanh toán.');go('Checkout');break
 case 'coupon':discount(value('coupon').toUpperCase()==='HOCVUI');notice(value('coupon').toUpperCase()==='HOCVUI'?'Đã áp dụng mã HOCVUI':'Mã giảm giá chưa hợp lệ');break
 case 'pay':{if(!checkoutItems.length)return notice('Vui lòng chọn ít nhất 1 khóa học để thanh toán.');const values=Object.fromEntries(['name','phone','email','card','holder','expiry','cvv'].map(n=>[n,value(n)]));const errors=validatePayment(values,{card:paymentMethod==='card'});setPaymentErrors(errors);if(Object.keys(errors).length){field(Object.keys(errors)[0])?.focus();return notice('Vui lòng kiểm tra các thông tin được đánh dấu.')}
  setConfirmationId('EN-'+Date.now())
  go(route.replace(/^Checkout/, 'Confirmation'));break}
 case 'method':{const next=el.dataset.method||'card';setPaymentErrors(errors=>paymentErrorsForMethodChange(errors,paymentMethod,next));setPaymentMethod(next);break}
 case 'methods':{const sec=document.querySelector('[data-name="Phương thức thanh toán"]');if(sec)sec.scrollIntoView({behavior:'smooth',block:'center'});else notice('Phương thức thanh toán được chọn trực tiếp ở bước Thanh toán.');break}
 case 'avatar':{const colors=['#014421','#047857','#0f766e','#1d4ed8'];const next=colors[(colors.indexOf(profile.avatarColor)+1)%colors.length];save({...profile,avatarColor:next});notice('Đã đổi màu ảnh đại diện');break}
 case 'new-note':go('Lesson');notice('Mở bài học để thêm ghi chú mới');break
 case 'save-profile':
  if(!field('birthday').reportValidity())return
  save({...profile,...Object.fromEntries(['name','email','phone','birthday'].map(n=>[n,value(n)]))});notice('Đã lưu thay đổi');break
 case 'reset-profile':for(const n of ['name','email','phone','birthday'])field(n).value=profile[n]||'';break
 case 'filter-category':{const groups={'Frontend':[2],'Backend & Cơ sở dữ liệu':[1,7],'Data & AI':[3],'Di động (Mobile)':[6],'Cơ sở ngành UIT':[4,5,8]};document.querySelectorAll('[data-name^="CARD "]').forEach(x=>x.hidden=!!groups[el.textContent.trim()]&&!groups[el.textContent.trim()].includes(Number(x.dataset.name.match(/\d+/)[0])));break}
 case 'subscribe':notice(value('newsletter')?'Đã ghi nhận đăng ký':'Vui lòng nhập email');break
 case 'favorite':{if(!member){requestLogin(resolved,'Đăng nhập để lưu khóa học yêu thích của bạn.');break}const target=el.dataset.course||course?.name;if(!target)break;const next=toggleFavorite(favorites,target);setFavorites(next);notice(next.includes(target)?'Đã lưu khóa học yêu thích':'Đã bỏ khỏi danh sách yêu thích');break}
 case 'social':setAuthErrors({social:'Đăng nhập qua '+el.getAttribute('aria-label')+' chưa khả dụng. Vui lòng dùng email.'});break
 }
 }
 const [switched,setSwitched]=useState(false)
 useEffect(()=>{if(switched){const timer=setTimeout(()=>setSwitched(false),320);return ()=>clearTimeout(timer)}},[dark,switched])
 useEffect(()=>{setCartToast(0);setToastPaused(false)},[page])
 useEffect(()=>{if(cartToast&&!toastPaused){const t=setTimeout(()=>{setCartToast(0);setToastPaused(false)},5000);return()=>clearTimeout(t)}},[cartToast,toastPaused])
 useEffect(()=>{if(!confirmRemove)return;const onKey=e=>{if(e.key==='Escape')setConfirmRemove(null)};addEventListener('keydown',onKey);return()=>removeEventListener('keydown',onKey)},[confirmRemove])
 const [filters,setFilters]=useState(defaults)
 const [searchTerm,setSearchTerm]=useState('')
 const [category,setCategory]=useState('Tất cả danh mục')
 const h=HEIGHTS[page+(dark?'Dark':'')]||1800
 function keys(e){if(e.key==='Enter'&&e.target.name==='search'){setSearchTerm(e.target.value.trim());go('Search')}else if(e.key==='Enter'&&e.target.closest('[role=button]'))e.target.closest('[role=button]').click();else if(e.key==='Enter'&&auth&&e.target.matches('input'))document.querySelector('[role=dialog] [data-action=submit-auth]')?.click()}
 return <State.Provider value={{page,dark,authErrors,authNotice:modal==='Login'?loginNotice:'',clearAuthError,confirmationId,profileTab,preferences,setPreferences,items,checkoutItems,selected,setSelected,profile,coupon,discount,member,category,setCategory,filters,setFilters,favorites,paymentErrors,setPaymentErrors,paymentMethod,studyNotes,setStudyNotes,studyNotifications,setStudyNotifications,learningHistory,learningProgress,setLearningProgress,lessonContext}}><main data-switched={switched} onPointerOver={prefetch} onFocus={prefetch} data-theme={dark?"dark":"light"} onClick={action} onKeyDown={keys}><Suspense fallback={<p>Đang tải WeEdu…</p>}><div style={{width:1920,zoom:width/1920,background:dark?'#0b1310':'#f8faf8'}}>{page==='Member'&&view('MemberHeader')}{page==='Home'&&dark&&view('HomeHeader')}<div className={sharedScreens.has(page)?"scene shared-screen":"scene"} key={page+':'+learnerIdentity} style={{height:(academy||Object.hasOwn(pages,page)||['Home','Member','Cart','Added','Checkout','Explore'].includes(page)||sharedScreens.has(page))?'auto':h}}>{(academy||Object.hasOwn(pages,page))?<>{view(member?"MemberHeader":dark?"HomeHeader":"CatalogPart2")}{academy?<Academy key={page} page={page} course={course} query={searchTerm}/>:<InfoPage page={page}/>}{view("Footer")}</>:view(page)}</div>{home&&view('Footer')}</div>{auth&&<AuthDialog close={closeModal} width={{Login:460,Register:480,Recover:440}[modal]}>{view(modal)}</AuthDialog>}</Suspense>{cartToast>0&&<div key={cartToast} className={`cart-toast${toastPaused?' is-paused':''}`} role="status" aria-live="polite" data-name="Toast - Đã thêm vào giỏ hàng"><div className="bg-[#047857] flex items-center justify-center rounded-[14px] shrink-0 size-[28px]"><img alt="" className="size-[16px]" src="/assets/1892d.svg" /></div><p className="font-['Inter:Medium'] font-medium text-[#0f172a] text-[16px] whitespace-nowrap">Đã thêm vào giỏ hàng thành công! ({items.length})</p><button type="button" className="cart-toast-close" aria-label="Đóng thông báo" onMouseEnter={()=>setToastPaused(true)} onMouseLeave={()=>setToastPaused(false)} onClick={e=>{e.stopPropagation();setCartToast(0);setToastPaused(false)}}><img alt="" className="size-[20px]" src="/assets/fc9fc.svg" /></button></div>}{confirmRemove&&<div className="confirm-backdrop" role="dialog" aria-modal="true" aria-label="Xác nhận xóa khóa học" onClick={()=>setConfirmRemove(null)}><div className="confirm-modal" onClick={e=>e.stopPropagation()}><div className="confirm-head"><div className="confirm-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg></div><div><p className="confirm-title">Xóa khóa học?</p><p className="confirm-desc">Bạn có thật sự muốn xóa khóa học <strong style={{color:'#0f172a'}}>{confirmRemove}</strong> khỏi giỏ hàng không?</p></div></div><div className="confirm-actions"><button type="button" className="confirm-cancel" onClick={()=>setConfirmRemove(null)}>Hủy</button><button type="button" className="confirm-delete" onClick={()=>{cart(items.filter(i=>i[0]!==confirmRemove));setSelected(s=>s.filter(x=>x!==confirmRemove));setConfirmRemove(null)}}>Xóa</button></div></div></div>}
 {member&&confirmLogout&&<LearningDialog title="Đăng xuất?" close={()=>setConfirmLogout(false)}>
  <p>Bạn có chắc muốn đăng xuất khỏi WeEdu không?</p>
  <div className="learning-dialog-actions logout-actions">
   <button type="button" onClick={()=>setConfirmLogout(false)}>Hủy</button>
   <button type="button" className="learning-danger" onClick={logout}>Đăng xuất</button>
  </div>
 </LearningDialog>}
 {msg&&<output>{msg}</output>}</main></State.Provider>
}
const HEIGHTS={"Home":2402.75,"HomeDark":2265.75,"Member":1715,"MemberDark":1739,"Login":500.5,"LoginDark":498.5,"Register":717.5,"RegisterDark":715.5,"Recover":390,"RecoverDark":387.25,"CatalogPart1":1670.25,"CatalogPart2":137,"CatalogPart3":137,"CatalogPart4":432.25,"Catalog":2203.5,"CatalogDarkPart1":1670.25,"CatalogDarkPart2":137,"CatalogDarkPart3":432.25,"CatalogDark":2203.5,"CatalogHoverPart1":1503.125,"CatalogHoverPart2":137,"CatalogHoverPart3":136,"CatalogHoverPart4":432.25,"CatalogHover":2204,"CatalogHoverDarkPart1":1772.4138053562638,"CatalogHoverDarkPart2":136,"CatalogHoverDarkPart3":432.25,"CatalogHoverDarkPart4":137,"CatalogHoverDark":2204,"Detail":1974.5,"DetailDark":1974.5,"PreviewPart1":1534.5,"PreviewPart2":137,"PreviewPart3":137,"PreviewPart4":432.25,"Preview":1974.75,"PreviewDarkPart1Part1":1310.5,"PreviewDarkPart1Part2":1461,"PreviewDarkPart1Part3":432.25,"PreviewDarkPart1":1621,"PreviewDarkPart2":137,"PreviewDark":1974.75,"DashboardPart1":1802,"DashboardPart2":137,"DashboardPart3":432.25,"Dashboard":2380.25,"DashboardDarkPart1":1804,"DashboardDarkPart2":137,"DashboardDarkPart3":432.25,"DashboardDark":2324,"Lesson":1641,"LessonDark":1642,"ExplorePart1":3077.5,"ExplorePart2":137,"ExplorePart3":2508.39990234375,"ExplorePart4":432.25,"Explore":3077.64990234375,"ExploreDark":2556,"SearchPart1":33,"SearchPart2":86,"SearchPart3":1657,"SearchPart4":432.25,"SearchPart5":137,"SearchPart6":408,"Search":2328,"SearchDarkPart1":1884.5,"SearchDarkPart2":522.25,"SearchDarkPart3":137,"SearchDarkPart4":408,"SearchDark":2483,"Cart":1689.25,"CartDark":1689.25,"Added":1689.25,"AddedDark":1689.25,"Checkout":1748.25,"CheckoutDark":1748.25,"Confirmation":1538.25,"ConfirmationDark":1538.25,"Profile":1757.25,"ProfileDark":1757.25,"Tour1":1757.25,"Tour2":1757.25,"Tour3":1757.25,"Tour1Dark":1757.25,"Tour2Dark":1757.25,"Tour3Dark":1757.25,"Footer":432.25,"FooterDark":432.25,"MemberHeader":137,"MemberHeaderDark":137,"HomeHeaderDark":137}
createRoot(document.getElementById('root')).render(<App/>)

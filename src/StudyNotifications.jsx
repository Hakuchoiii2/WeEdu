import React,{useContext,useId,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {State} from './controls'
import {lessonLink} from './dashboard-model'
import {LearningDialog} from './LearningWidgets'

export function NotificationsPanel({onNavigate}){
 const {studyNotifications,setStudyNotifications}=useContext(State)
 const [all,setAll]=useState(false),[modal,setModal]=useState(null)
 const unread=studyNotifications.filter(item=>!item.read).length
 const rows=all?studyNotifications:studyNotifications.slice(0,3)
 const close=()=>setModal(null)
 function show(item){
  setStudyNotifications(previous=>previous.map(row=>row.id===item.id?{...row,read:true}:row))
  onNavigate?.()
  setModal({type:'detail',item})
 }
 return <>
  <section className="dashboard-panel notification-panel" aria-label="Thông báo học tập">
   <div className="dashboard-section-heading"><h2>Thông báo <small>{unread} mới</small></h2><button type="button" className="learning-link" disabled={!unread} onClick={()=>setStudyNotifications(previous=>previous.map(item=>({...item,read:true})))}>Đánh dấu tất cả đã đọc</button></div>
   <div className="dashboard-notifications">{rows.length?rows.map(item=><article key={item.id} className={item.read?'is-read':'is-unread'}>
    <button type="button" className="notification-open" onClick={()=>show(item)}><span aria-label={item.read?'Đã đọc':'Chưa đọc'}>{item.read?'✓':'●'}</span><div><b>{item.title}</b><time>{new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(item.date))}</time></div></button>
    <button type="button" aria-label={'Xóa thông báo '+item.title} onClick={()=>{onNavigate?.();setModal({type:'delete',item})}}>✕</button>
   </article>):<p className="dashboard-empty">Bạn chưa có thông báo.</p>}</div>
   {studyNotifications.length>3&&<button type="button" className="learning-link" onClick={()=>setAll(previous=>!previous)}>{all?'Thu gọn thông báo':'Xem tất cả thông báo →'}</button>}
  </section>
  {modal&&<LearningDialog title={modal.type==='delete'?'Xóa thông báo?':modal.item.title} close={close}>
   <p>{modal.type==='delete'?modal.item.title:modal.item.body}</p>
   <div className="learning-dialog-actions">{modal.type==='delete'?<><button type="button" onClick={close}>Hủy</button><button type="button" className="learning-danger" onClick={()=>{setStudyNotifications(previous=>previous.filter(item=>item.id!==modal.item.id));close()}}>Xóa thông báo</button></>:<a className="learning-primary" href={'#'+lessonLink(modal.item.courseId,modal.item.lessonId)} onClick={close}>Mở bài học liên quan</a>}</div>
  </LearningDialog>}
 </>
}

export function NotificationCenter(){
 const {studyNotifications,preferences}=useContext(State)
 const unread=studyNotifications.filter(item=>!item.read).length
 const id=useId(),popover=useRef(null),trigger=useRef(null)
 const [open,setOpen]=useState(false),[position,setPosition]=useState({top:0,right:16})
 function positionPopover(){
  const box=trigger.current.getBoundingClientRect()
  setPosition({top:Math.min(box.bottom+12,window.innerHeight-120),right:Math.max(12,window.innerWidth-box.right)})
 }
 return <>
  <button ref={trigger} type="button" className="notification-bell" popoverTarget={id} aria-label={'Thông báo, '+unread+' chưa đọc'} title="Thông báo" aria-expanded={open} aria-controls={id} onClick={positionPopover}>
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>
   {preferences.showUnread&&unread>0&&<span className="notification-count" aria-hidden="true">{unread>99?'99+':unread}</span>}
  </button>
  {createPortal(<div ref={popover} id={id} popover="auto" className="notification-popover" style={position} onToggle={event=>setOpen(event.newState==='open')}><NotificationsPanel onNavigate={()=>popover.current.hidePopover()}/></div>,document.querySelector('main')||document.body)}
 </>
}

import React,{useEffect,useState} from 'react'
import {monthCells,upcomingDeadlines,vietnamDate} from './interaction'

// Existing prototype records. Past deadlines remain visible in their month,
// but must not be presented as upcoming or moved to fictional future dates.
const deadlines=[
 {id:'question-a',title:'Câu hỏi ngắn - Khóa A',unit:'Unit 1',dueAt:'2026-11-11T23:59:00+07:00'},
 {id:'review-b',title:'Bài ôn tập - Khóa B',unit:'Unit 2',dueAt:'2026-11-19T23:59:00+07:00'},
 {id:'exam-a',title:'Kiểm tra - Khóa A',dueDate:'2026-11-24'}
]

function useNow(){
 const [now,setNow]=useState(()=>new Date())
 useEffect(()=>{const timer=setInterval(()=>setNow(new Date()),30000);return()=>clearInterval(timer)},[])
 return now
}

export function TodayLabel(){
 const now=useNow()
 return <time dateTime={vietnamDate(now).key}>{new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'}).format(now)}</time>
}

export function StudySchedule(){
 const now=useNow(),today=vietnamDate(now)
 const [view,setView]=useState(()=>({year:today.year,month:today.month}))
 // Advance an untouched calendar when UTC+7 rolls into the next month.
 const [previousMonth,setPreviousMonth]=useState(`${today.year}-${today.month}`)
 const currentMonth=`${today.year}-${today.month}`
 useEffect(()=>{
  if(currentMonth!==previousMonth){setView(value=>`${value.year}-${value.month}`===previousMonth?{year:today.year,month:today.month}:value);setPreviousMonth(currentMonth)}
 },[currentMonth,previousMonth,today.year,today.month])
 const shift=delta=>setView(value=>{const next=new Date(Date.UTC(value.year,value.month+delta,1));return {year:next.getUTCFullYear(),month:next.getUTCMonth()}})
 const upcoming=upcomingDeadlines(deadlines,now)
 return <section className="study-schedule" aria-label="Lịch học và thời hạn">
  <header><h2>Lịch học - Tháng {view.month+1}/{view.year}</h2><div><button type="button" aria-label="Tháng trước" onClick={()=>shift(-1)}>‹</button><button type="button" aria-label="Về tháng hiện tại" onClick={()=>setView({year:today.year,month:today.month})}>Hôm nay</button><button type="button" aria-label="Tháng sau" onClick={()=>shift(1)}>›</button></div></header>
  <div className="study-calendar">
   <div className="calendar-week">{['T2','T3','T4','T5','T6','T7','CN'].map(day=><span key={day}>{day}</span>)}</div>
   <div className="calendar-days">{monthCells(view.year,view.month).map((day,index)=>{
    if(!day)return <span key={'empty-'+index}/>
    const key=`${view.year}-${String(view.month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`
    const scheduled=deadlines.filter(item=>(item.dueDate||vietnamDate(new Date(item.dueAt)).key)===key)
    return <span key={key} className={`calendar-day${key===today.key?' is-today':key<today.key?' is-past':''}`} aria-current={key===today.key?'date':undefined} title={scheduled.map(item=>item.title).join(', ')||undefined}><time dateTime={key}>{day}</time>{scheduled.length>0&&<i className="schedule-dot" aria-label={`${scheduled.length} hạn học`}/>}</span>
   })}</div>
   <p className="calendar-legend"><i className="schedule-dot"/> Ngày có thời hạn học</p>
  </div>
  <div className="deadline-heading"><h3>THỜI HẠN SẮP TỚI</h3><span>{upcoming.length} HẠN NỘP</span></div>
  {upcoming.length?upcoming.map(item=><article className="deadline-row" key={item.id}><div><time dateTime={item.dueAt||item.dueDate}>{new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(item.dueAt||item.dueDate+'T00:00:00+07:00'))}{item.dueAt&&' · '+new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit'}).format(new Date(item.dueAt))}</time><b>{item.title}</b></div>{item.unit&&<span>{item.unit}</span>}</article>):<p className="deadline-empty">Bạn chưa có thời hạn sắp tới.</p>}
 </section>
}

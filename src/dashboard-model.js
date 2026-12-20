export const learningCourses=[
 {id:'react',title:'Lập trình Web Chuyên Nghiệp với React 19 & Next.js',short:'React 19 & Next.js',code:'IE106.P11',teacher:'TS. Nguyễn Công Minh',completed:18,total:30,lessons:[
  {id:'server',title:'Giới thiệu Server Components',unit:3,duration:492},
  {id:'actions',title:'Server Actions & Mutations',unit:3,duration:700},
  {id:'optimistic',title:'Xử lý Optimistic UI & Streaming với Next.js App Router',unit:3,duration:645}
 ]},
 {id:'ai',title:'Trí tuệ Nhân tạo & Xử lý Ngôn ngữ Tự nhiên',short:'AI & NLP',code:'IT005',teacher:'Giảng viên AI & NLP',completed:12,total:16,lessons:[
  {id:'intro',title:'Nhập môn AI & NLP',unit:1,duration:720},
  {id:'gradient',title:'Gradient Descent & Loss Functions',unit:1,duration:900},
  {id:'optimizer',title:'Adam Optimizer và Learning Rate',unit:2,duration:720}
 ]},
 {id:'cloud',title:'Kiến trúc Điện toán Đám mây & Kubernetes',short:'Cloud & Kubernetes',code:'IE106',teacher:'Giảng viên Cloud & Kubernetes',completed:9,total:15,lessons:[
  {id:'intro',title:'Tổng quan Điện toán Đám mây',unit:1,duration:720},
  {id:'docker',title:'Docker & Container Orchestration',unit:2,duration:645},
  {id:'rollback',title:'Kubernetes Deployment & Rollback',unit:2,duration:720}
 ]}
].map(course=>({...course,progress:Math.round(course.completed*100/course.total)}))
export const courseById=id=>learningCourses.find(course=>course.id===id)
export const clock=seconds=>`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(Math.floor(seconds%60)).padStart(2,'0')}`
export function lessonLink(courseId='react',lessonId='optimistic',seconds=0){
 return 'Lesson?'+new URLSearchParams({course:courseId,lesson:lessonId,time:String(seconds)}).toString()
}
export function resolveLesson(route='Lesson'){
 const query=new URLSearchParams(route.split('?')[1]||'')
 const course=courseById(query.get('course'))||learningCourses[0]
 const fallback=course.id==='react'?'optimistic':course.id==='ai'?'gradient':'docker'
 const lesson=course.lessons.find(item=>item.id===query.get('lesson'))||course.lessons.find(item=>item.id===fallback)
 const position=query.has('time')?Number(query.get('time')):course.id==='react'?285:0
 return {course,lesson,seconds:Number.isFinite(position)?Math.max(0,Math.min(lesson.duration,Math.floor(position))):0}
}
export function resolveCartRequest(member,items,course){
 if(!member)return {requiresLogin:true,items,added:false}
 const exists=items.some(item=>item[0]===course[0])
 return {requiresLogin:false,items:exists?items:[...items,course],added:!exists}
}
export function resumeLearning(history=[],progress={}){
 const recent=history[0]
 const context=resolveLesson(recent?lessonLink(recent.courseId,recent.lessonId,recent.seconds):'Lesson')
 return resolveLesson(lessonLink(context.course.id,context.lesson.id,progress[context.course.id+':'+context.lesson.id]??context.seconds))
}
export const initialNotes=[
 {id:'react-optimistic',courseId:'react',lessonId:'optimistic',seconds:285,text:'Lưu ý: useOptimistic nhận vào 2 tham số (state ban đầu, và hàm cập nhật dự kiến). Cần rollback nếu server reject.'},
 {id:'ai-gradient',courseId:'ai',lessonId:'gradient',seconds:510,text:'Sử dụng Adam Optimizer với learning rate = 0.001 cho bài toán NLP. Theo dõi loss để đánh giá hội tụ.'},
 {id:'cloud-docker',courseId:'cloud',lessonId:'docker',seconds:85,text:'Khi Deployment phát hiện Pod CrashLoopBackOff, kiểm tra nguyên nhân và dùng kubectl rollout undo deployment/... để hoàn tác phiên bản.'},
 {id:'react-rollback',courseId:'react',lessonId:'optimistic',seconds:105,text:'Cần chú ý cơ chế rollback tự động khi server trả về lỗi, đảm bảo tính nhất quán dữ liệu người dùng.'},
 {id:'react-transition',courseId:'react',lessonId:'optimistic',seconds:155,text:'Cách kết hợp useTransition với Server Actions để bắt trạng thái isPending chính xác.'}
].map(note=>({...note,stamp:clock(note.seconds)}))
export const initialNotifications=[
 {id:'deadline',title:'Thời hạn bài tập 1 của khóa Lập trình Web',body:'Kiểm tra giáo trình và các yêu cầu của bài tập trước khi nộp.',date:'2026-10-01T20:00:00+07:00',read:false,courseId:'react',lessonId:'optimistic'},
 {id:'completed',title:'Bạn đã hoàn thành phần nền tảng React',body:'Tiếp tục chương Server Actions để luyện tập thao tác với dữ liệu.',date:'2026-10-02T15:30:00+07:00',read:false,courseId:'react',lessonId:'actions'},
 {id:'submitted',title:'Bài ôn tập đã được gửi đến giảng viên',body:'Bạn có thể theo dõi trạng thái trong bảng điểm AI & NLP.',date:'2026-10-15T09:12:00+07:00',read:false,courseId:'ai',lessonId:'gradient'},
 {id:'retry',title:'Bài tập chưa được gửi thành công',body:'Mở lại bài học, kiểm tra kết nối và gửi lại khi sẵn sàng.',date:'2026-10-16T18:45:00+07:00',read:false,courseId:'cloud',lessonId:'docker'}
]
export const gradeRows={
 ai:[{id:'q1',title:'Câu hỏi 1',unit:1,score:10,max:10,status:'Đạt',lessonId:'intro'},
 {id:'q2',title:'Câu hỏi 2',unit:1,score:4,max:10,status:'Chưa đạt',lessonId:'gradient'},
 {id:'review',title:'Bài ôn tập 1',unit:1,score:null,max:20,status:'Đang chấm',lessonId:'gradient'},
 {id:'exam',title:'Kiểm tra giữa kỳ - AI & NLP',unit:2,score:null,max:null,status:'Chưa mở',lessonId:'optimizer'}],
 cloud:[{id:'docker-practice',title:'Thực hành Docker & Container Orchestration',unit:2,score:null,max:null,status:'Chưa có điểm',lessonId:'docker'}]
}
const normalized=value=>value.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d')
export function filterNotes(notes,{courseId='all',query=''}={}){
 const terms=normalized(query.trim()).split(/\s+/).filter(Boolean)
 return notes.filter(note=>{
  if(courseId!=='all'&&note.courseId!==courseId)return false
  const course=courseById(note.courseId)
  const text=normalized([note.text,clock(note.seconds),course?.title,course?.short,course?.lessons.find(item=>item.id===note.lessonId)?.title].join(' '))
  return terms.every(term=>text.includes(term))
 })
}
export function saveStudyNote(notes,draft,newId){
 const course=courseById(draft.courseId),lesson=course?.lessons.find(item=>item.id===draft.lessonId)
 const match=draft.stamp?.trim().match(/^(\d{1,3}):([0-5]\d)$/),text=draft.text?.trim()
 if(!lesson)throw new Error('Chọn khóa học và bài học hợp lệ.')
 if(!text)throw new Error('Vui lòng nhập nội dung ghi chú.')
 const seconds=match?Number(match[1])*60+Number(match[2]):-1
 if(seconds<0||seconds>lesson.duration)throw new Error('Mốc thời gian phải có dạng MM:SS và nằm trong thời lượng bài học.')
 if(draft.id&&!notes.some(item=>item.id===draft.id))throw new Error('Ghi chú này đã được xóa ở tab khác. Hãy sao chép nội dung để tạo ghi chú mới.')
 const note={id:draft.id||newId,courseId:course.id,lessonId:lesson.id,seconds,stamp:clock(seconds),text}
 return draft.id?notes.map(item=>item.id===draft.id?note:item):[note,...notes]
}
export function recordVisit(history,context,now=new Date().toISOString()){
 const visit={courseId:context.course.id,lessonId:context.lesson.id,seconds:context.seconds,visitedAt:now}
 return [visit,...history.filter(item=>item.courseId!==visit.courseId||item.lessonId!==visit.lessonId)].slice(0,30)
}
export function notesMarkdown(notes){
 return '# Ghi chú học tập WeEdu\n\n'+notes.map(note=>{
  const course=courseById(note.courseId),lesson=course?.lessons.find(item=>item.id===note.lessonId)
  return `## ${course?.title||note.courseId}\n\n### ${lesson?.title||note.lessonId} — ${clock(note.seconds)}\n\n${note.text}\n`
 }).join('\n')
}
const escapeHtml=text=>String(text).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
export function notesPrintHtml(notes){
 return '<!doctype html><html lang="vi"><meta charset="utf-8"><title>Ghi chú WeEdu</title><style>body{font:16px/1.6 Arial,sans-serif;max-width:800px;margin:40px auto;padding:20px;color:#13251b}article{break-inside:avoid;border-bottom:1px solid #ccc;padding:16px 0}p{white-space:pre-wrap}button{padding:12px 18px;cursor:pointer}@media print{button{display:none}body{margin:0;max-width:none}@page{size:A4;margin:20mm}}</style><body><button onclick="window.print()">In / Lưu PDF</button><h1>Ghi chú học tập WeEdu</h1>'+notes.map(note=>{
  const course=courseById(note.courseId),lesson=course?.lessons.find(item=>item.id===note.lessonId)
  return `<article><h2>${escapeHtml(course?.title||note.courseId)}</h2><h3>${escapeHtml(lesson?.title||note.lessonId)} · ${clock(note.seconds)}</h3><p>${escapeHtml(note.text)}</p></article>`
 }).join('')+'</body></html>'
}

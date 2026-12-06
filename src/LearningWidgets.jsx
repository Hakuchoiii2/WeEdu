import React,{useContext,useEffect,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {State} from './controls'
import {learningCourses,courseById,clock,resolveLesson,saveStudyNote,notesMarkdown,notesPrintHtml} from './dashboard-model'
export function LearningDialog({title,children,close}){
 const ref=useRef(null)
 useEffect(()=>{const dialog=ref.current;dialog.showModal();return()=>dialog.close()},[])
 return createPortal(<dialog ref={ref} className="learning-dialog" aria-label={title} onCancel={event=>{event.preventDefault();close()}} onClick={event=>{const box=ref.current.getBoundingClientRect();if(event.target===ref.current&&(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom))close()}}><header><h2>{title}</h2><button type="button" aria-label="Đóng hộp thoại" onClick={close}>✕</button></header>{children}</dialog>,document.querySelector('main')||document.body)
}
export function NoteEditor({note,courseId='react',lessonId,seconds=0,close,saved}){
 const {studyNotes,setStudyNotes}=useContext(State)
 const context=resolveLesson('Lesson?'+new URLSearchParams({course:courseId,...(lessonId?{lesson:lessonId}:{})}))
 const [draft,setDraft]=useState(()=>note?{...note,stamp:clock(note.seconds)}:{courseId:context.course.id,lessonId:context.lesson.id,stamp:clock(seconds),text:''}),[error,setError]=useState('')
 const change=(field,value)=>{setError('');setDraft(previous=>({...previous,[field]:value}))}
 function submit(event){event.preventDefault();try{saveStudyNote(studyNotes,draft,'validation');const id=draft.id||globalThis.crypto?.randomUUID?.()||'note-'+Date.now()+'-'+Math.random().toString(36).slice(2);setStudyNotes(previous=>saveStudyNote(previous,draft,id));saved?.();close()}catch(cause){setError(cause.message)}}
 return <LearningDialog title={note?'Sửa ghi chú':'Thêm ghi chú mới'} close={close}><form className="note-editor" onSubmit={submit}>
  <label>Khóa học<select value={draft.courseId} onChange={event=>{const next=resolveLesson('Lesson?course='+event.target.value);setDraft(previous=>({...previous,courseId:next.course.id,lessonId:next.lesson.id,stamp:'00:00'}));setError('')}}>{learningCourses.map(item=><option key={item.id} value={item.id}>{item.short}</option>)}</select></label>
  <label>Bài học<select value={draft.lessonId} onChange={event=>{change('lessonId',event.target.value);change('stamp','00:00')}}>{courseById(draft.courseId).lessons.map(item=><option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
  <label>Mốc thời gian (MM:SS)<input value={draft.stamp} onChange={event=>change('stamp',event.target.value)} placeholder="00:00" required/></label>
  <label>Nội dung ghi chú<textarea autoFocus value={draft.text} onChange={event=>change('text',event.target.value)} rows={5} required/></label>
  {error&&<p className="learning-error" role="alert">{error}</p>}<div className="learning-dialog-actions"><button type="button" onClick={close}>Hủy</button><button className="learning-primary" type="submit">Lưu ghi chú</button></div>
 </form></LearningDialog>
}
export function downloadNotes(notes){const url=URL.createObjectURL(new Blob(['\uFEFF'+notesMarkdown(notes)],{type:'text/markdown;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='weedu-ghi-chu.md';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
export function printNotes(notes){const url=URL.createObjectURL(new Blob([notesPrintHtml(notes)],{type:'text/html;charset=utf-8'}));window.open(url,'_blank','noopener,noreferrer');setTimeout(()=>URL.revokeObjectURL(url),60000)}

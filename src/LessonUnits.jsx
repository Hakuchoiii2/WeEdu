import React,{useContext} from 'react'
import {State} from './controls'
import {lessonLink} from './dashboard-model'

export default function LessonUnits(){
 const {lessonContext:{course,lesson},learningProgress}=useContext(State)
 const index=course.lessons.indexOf(lesson)
 const previous=course.lessons[index-1]
 const next=course.lessons[index+1]
 const link=item=>'#'+lessonLink(course.id,item.id,learningProgress[course.id+':'+item.id]??0)
 return <section className="dashboard-panel lesson-units" aria-label="Nội dung khóa học">
  <div><h2>Nội dung khóa học</h2><p className="lesson-course-title">{course.title}</p></div>
  <ol className="learning-curriculum" tabIndex={0} aria-label="Danh sách unit, cuộn để xem thêm">{course.lessons.map(item=><li key={item.id}><a aria-current={lesson.id===item.id?'page':undefined} href={link(item)}>Unit {item.unit} · {item.title}</a></li>)}</ol>
  <nav className="lesson-navigation" aria-label="Điều hướng bài học">
   {previous&&<a className="learning-link" href={link(previous)} title={previous.title}>← Bài trước</a>}
   {next&&<a className="learning-link" rel="next" href={link(next)} title={next.title}>Bài tiếp theo →</a>}
  </nav>
 </section>
}

import React,{useContext} from 'react'
import {State} from './controls'
import {lessonLink} from './dashboard-model'

export default function LessonUnits(){
 const {lessonContext:{course,lesson},learningProgress}=useContext(State)
 return <section className="dashboard-panel lesson-units" aria-label="Nội dung khóa học">
  <div><h2>Nội dung khóa học</h2><p className="lesson-course-title">{course.title}</p></div>
  <ol className="learning-curriculum" tabIndex={0} aria-label="Danh sách unit, cuộn để xem thêm">{course.lessons.map(item=><li key={item.id}><a aria-current={lesson.id===item.id?'page':undefined} href={'#'+lessonLink(course.id,item.id,learningProgress[course.id+':'+item.id]??0)}>Unit {item.unit} · {item.title}</a></li>)}</ol>
 </section>
}

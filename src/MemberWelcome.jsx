import React,{useContext} from 'react'
import {State} from './controls'
import {TodayLabel} from './StudySchedule'
import {resumeLearning,lessonLink,clock} from './dashboard-model'

export default function MemberWelcome(){
 const {learningHistory,learningProgress}=useContext(State)
 const {course,lesson,seconds}=resumeLearning(learningHistory,learningProgress)
 return <section className="member-welcome" aria-label="Chào mừng quay lại">
  <div className="member-greeting">
   <div className="welcome-meta"><span>● Học viên tích cực</span><span>Hôm nay, <TodayLabel/></span></div>
   <h1>CHÀO MỪNG QUAY LẠI! <span aria-hidden="true">👋</span></h1>
   <p>Tiếp tục bài học hôm nay để tiến gần hơn đến mục tiêu của bạn.</p>
   <a className="learning-link" href="#Dashboard">Xem tất cả khóa học của tôi →</a>
  </div>
  <article className="welcome-resume">
   <span className="welcome-resume-label">▶ TIẾP TỤC HỌC</span>
   <small>{course.short} · Unit {lesson.unit}</small>
   <h2>{lesson.title}</h2>
   <progress aria-label="Tiến độ bài học gần nhất" value={seconds} max={lesson.duration}/>
   <div><span>Đã học {clock(seconds)} / {clock(lesson.duration)}</span><a className="learning-primary" href={'#'+lessonLink(course.id,lesson.id,seconds)}>Học tiếp →</a></div>
  </article>
 </section>
}

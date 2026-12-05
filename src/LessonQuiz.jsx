import React,{useState} from 'react'
import {gradeQuiz} from './interaction'

export function LessonQuiz(){
 const [choice,setChoice]=useState(null),result=gradeQuiz(choice)
 return <div className="lesson-quiz" role="group" aria-label="Câu hỏi tương tác">
  {['useTransition()','useOptimistic()','useDeferredValue()'].map((text,index)=>{
   const letter=String.fromCharCode(65+index),picked=choice===letter
   return <button type="button" key={letter} className={`quiz-option${picked?' is-'+result:''}`} aria-pressed={picked} onClick={()=>setChoice(letter)}><span className="quiz-letter">{letter}</span><span>{text}</span>{picked&&<span className="quiz-result-icon" aria-label={result==='correct'?'Đúng':'Sai'}>{result==='correct'?'✓':'✕'}</span>}</button>
  })}
  <p className={`quiz-feedback${result?' is-'+result:''}`} role="status">{result==='correct'?'✓ Chính xác! useOptimistic() cập nhật giá trị dự kiến.':result==='wrong'?'✕ Chưa đúng. Bạn hãy thử một đáp án khác.':'Chọn một đáp án để kiểm tra kiến thức.'}</p>
 </div>
}

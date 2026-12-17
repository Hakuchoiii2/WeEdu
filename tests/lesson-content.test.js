import test from 'node:test'
import assert from 'node:assert/strict'
import {learningCourses} from '../src/dashboard-model.js'
import {lessons} from '../src/lesson-content.js'
import {gradeQuiz} from '../src/interaction.js'

test('every lesson has its own quiz and one correct option',()=>{
  for(const course of learningCourses){
    for(const lesson of course.lessons){
      const key=course.id+':'+lesson.id
      const content=lessons[key]
      assert.ok(content?.question && content.explanation,key)
      assert.equal(content.options.length,3,key)
      const results=['A','B','C'].map(choice=>gradeQuiz(choice,content.answer))
      assert.equal(results.filter(result=>result==='correct').length,1,key)
      assert.equal(gradeQuiz(content.answer,content.answer),'correct',key)
      if(key!=='react:optimistic'){
        for(const field of ['summary','example','task','faq','tip'])assert.ok(content[field],key+' '+field)
      }
    }
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {resumeLearning} from '../src/dashboard-model.js'

test('resume opens the most recently visited lesson at its saved progress',()=>{
 const history=[{courseId:'ai',lessonId:'intro',seconds:12},{courseId:'cloud',lessonId:'docker',seconds:85}]
 const result=resumeLearning(history,{'ai:intro':181})
 assert.equal(result.course.id,'ai')
 assert.equal(result.lesson.id,'intro')
 assert.equal(result.seconds,181)
})

test('resume keeps zero progress and falls back to the visit when progress is absent',()=>{
 const history=[{courseId:'cloud',lessonId:'docker',seconds:85}]
 assert.equal(resumeLearning(history,{'cloud:docker':0}).seconds,0)
 assert.equal(resumeLearning(history,{}).seconds,85)
})

test('new learners get the default lesson and resume never exceeds its duration',()=>{
 const result=resumeLearning([], {})
 assert.equal(result.course.id,'react')
 assert.equal(result.lesson.id,'optimistic')
 assert.equal(result.seconds,285)
 assert.equal(resumeLearning([],{'react:optimistic':99999}).seconds,result.lesson.duration)
})

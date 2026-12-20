import test from 'node:test'
import assert from 'node:assert/strict'
import {authErrorsFor} from '../src/interaction.js'
import {learningCourses} from '../src/dashboard-model.js'
import {entries} from '../src/catalog.js'

const valid={name:'Demo',email:'demo@example.com',validEmail:true,password:'sample01',confirm:'sample01',terms:true}

test('login identifies invalid fields separately',()=>{
 assert.deepEqual(authErrorsFor('Login',valid),{})
 assert.deepEqual(Object.keys(authErrorsFor('Login',{...valid,validEmail:false})),['email'])
 assert.deepEqual(Object.keys(authErrorsFor('Login',{...valid,password:''})),['password'])
 assert.deepEqual(Object.keys(authErrorsFor('Login',{})),['email','password'])
})
test('registration reports each missing or inconsistent field',()=>{
 assert.deepEqual(authErrorsFor('Register',valid),{})
 assert.deepEqual(Object.keys(authErrorsFor('Register',{...valid,name:'',password:'short',terms:false})),['name','password','confirm','terms'])
 assert.deepEqual(Object.keys(authErrorsFor('Register',{...valid,confirm:''})),['confirm'])
})
test('recovery only requires an email',()=>{
 assert.deepEqual(authErrorsFor('Recover',{email:valid.email,validEmail:true}),{})
 assert.deepEqual(Object.keys(authErrorsFor('Recover',{})),['email'])
})
test('course percentages agree with completed lesson counts',()=>{
 assert.deepEqual(learningCourses.map(c=>c.progress),[60,75,60])
})
test('every cart course name identifies a single complete catalog entry',()=>{
 assert.equal(new Set(entries.map(c=>c.name)).size,entries.length)
 for(const course of entries)assert.ok(course.teacher&&course.hours>0&&course.lessons>0,course.name)
})

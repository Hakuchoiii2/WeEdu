import test from 'node:test'
import assert from 'node:assert/strict'
import {learnerKey,readLearnerStore,updateLearnerStore} from '../src/learner-storage.js'
const storage=()=>{const data=new Map();return {getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)}}
test('different learner identities cannot read each other’s notes',()=>{
 const db=storage(),a=learnerKey('A@example.test','notes'),b=learnerKey('b@example.test','notes')
 updateLearnerStore(db,a,[],()=>[{id:'private-a'}])
 assert.deepEqual(readLearnerStore(db,b,[]),[])
 assert.equal(learnerKey('a@EXAMPLE.test','notes'),a)
})
test('a progress write never replaces notes from another tab',()=>{
 const db=storage(),notes=learnerKey('a','notes'),progress=learnerKey('a','progress')
 updateLearnerStore(db,notes,[],()=>[{id:'note-a'}])
 updateLearnerStore(db,progress,{},previous=>({...previous,'ai:gradient':540}))
 assert.deepEqual(readLearnerStore(db,notes,[]),[{id:'note-a'}])
})
test('functional updates read the latest store rather than a stale tab snapshot',()=>{
 const db=storage(),key=learnerKey('a','notes')
 updateLearnerStore(db,key,[],previous=>[...previous,{id:'tab-a'}])
 updateLearnerStore(db,key,[],previous=>[...previous,{id:'tab-b'}])
 assert.deepEqual(readLearnerStore(db,key,[]).map(note=>note.id),['tab-a','tab-b'])
})

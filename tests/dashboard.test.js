import test from 'node:test'
import assert from 'node:assert/strict'
import {requiresMember,canonicalRoute} from '../src/interaction.js'
import {resolveCartRequest,lessonLink,resolveLesson,filterNotes,saveStudyNote,recordVisit,notesMarkdown,notesPrintHtml,initialNotes} from '../src/dashboard-model.js'

test('guest add/buy leaves cart unchanged and requests login',()=>{
 const items=[['Python',299000]],course=['Cloud',500000]
 const result=resolveCartRequest(false,items,course)
 assert.equal(result.requiresLogin,true)
 assert.equal(result.items,items)
 assert.equal(result.added,false)
})
test('member adds exactly once without mutating the previous cart',()=>{
 const course=['Cloud',500000],items=[]
 const first=resolveCartRequest(true,items,course)
 assert.equal(first.items.length,1)
 assert.equal(items.length,0)
 assert.equal(resolveCartRequest(true,first.items,course).items.length,1)
})
test('parameterized lesson URLs remain member-only',()=>{
 assert.equal(requiresMember('Lesson?course=ai&lesson=gradient&time=510'),true)
 assert.equal(canonicalRoute('LessonDark?course=cloud'),'Lesson')
})
test('course and timestamp context survive a generated lesson link',()=>{
 const route=lessonLink('ai','gradient',510)
 const lesson=resolveLesson(route)
 assert.equal(lesson.course.id,'ai')
 assert.equal(lesson.lesson.id,'gradient')
 assert.equal(lesson.seconds,510)
 assert.notEqual(resolveLesson(lessonLink('cloud','docker',85)).course.id,lesson.course.id)
})
test('invalid lesson contexts and seek positions safely fall back or clamp',()=>{
 assert.equal(resolveLesson('Lesson?course=missing').course.id,'react')
 assert.equal(resolveLesson('Lesson?course=ai&lesson=missing&time=-5').seconds,0)
 assert.equal(resolveLesson('Lesson?course=ai&time=NaN').seconds,0)
 const result=resolveLesson('Lesson?course=cloud&lesson=docker&time=999999')
 assert.equal(result.seconds,result.lesson.duration)
})
test('notes search supports Vietnamese accents, course filter and timestamps',()=>{
 assert.equal(filterNotes(initialNotes,{query:'khong_co_ghi_chu_123'}).length,0)
 assert.ok(filterNotes(initialNotes,{query:'du kien'}).length)
 assert.equal(filterNotes(initialNotes,{courseId:'cloud'}).length,1)
 assert.equal(filterNotes(initialNotes,{query:'08:30'})[0].courseId,'ai')
})
test('note creation and edit retain identity while changing course/text',()=>{
 const draft={courseId:'ai',lessonId:'gradient',stamp:'08:30',text:'Ghi chú mới'}
 const created=saveStudyNote([],draft,'note-1')
 assert.equal(created[0].seconds,510)
 const edited=saveStudyNote(created,{...draft,id:'note-1',text:'Đã chỉnh sửa'},'unused')
 assert.equal(edited.length,1)
 assert.equal(edited[0].id,'note-1')
 assert.equal(edited[0].text,'Đã chỉnh sửa')
 assert.equal(created[0].text,'Ghi chú mới')
})
test('invalid note content/timestamps do not silently save',()=>{
 const base={courseId:'cloud',lessonId:'docker',stamp:'01:25',text:'ghi chú'}
 for(const change of [{text:' '},{stamp:'1:99'},{stamp:'999:00'},{lessonId:'missing'}])assert.throws(()=>saveStudyNote([],{...base,...change},'id'))
})
test('editing a note deleted by another tab preserves the draft with an explicit error',()=>{
 const draft={...initialNotes[0],stamp:'04:45',text:'Nội dung bản nháp'}
 assert.throws(()=>saveStudyNote([],draft,'unused'),/đã được xóa/)
 assert.equal(draft.text,'Nội dung bản nháp')
})
test('history retains the latest position per lesson without duplicates',()=>{
 const first=recordVisit([],resolveLesson(lessonLink('ai','gradient',20)),'2026-12-06T00:00:00Z')
 const next=recordVisit(first,resolveLesson(lessonLink('ai','gradient',510)),'2026-12-06T01:00:00Z')
 assert.equal(next.length,1)
 assert.equal(next[0].seconds,510)
 assert.equal(first[0].seconds,20)
})
test('exports contain note text and print view escapes user HTML',()=>{
 const note={...initialNotes[0],text:'<script>alert(1)</script> & ghi chú tiếng Việt'}
 assert.ok(notesMarkdown([note]).includes(note.text))
 const html=notesPrintHtml([note])
 assert.ok(html.includes('&lt;script&gt;'))
 assert.ok(!html.includes('<script>alert(1)</script>'))
 assert.ok(html.includes('ghi chú tiếng Việt'))
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { checkoutItemsFor, requiresMember, canonicalRoute, paymentErrorsForMethodChange, toggleFavorite, validatePayment, gradeQuiz, vietnamDate, monthCells, upcomingDeadlines } from '../src/interaction.js'

const now = new Date('2026-12-05T10:00:00Z')
const valid = {name:'Người kiểm thử',phone:'0901234567',email:'review@example.test',card:'4242 4242 4242 4242',holder:'REVIEW DEMO',expiry:'12/26',cvv:'123'}

test('member pages and legacy dark/part URLs require login; browsing stays public', () => {
  for (const page of ['Cart','Checkout','Dashboard','Profile','Lesson','Confirmation','Member','Tour1','Added','DashboardDark','DashboardDarkPart1']) assert.equal(requiresMember(page),true,page)
  for (const page of ['Home','Catalog','Explore','Search','Detail','course/0','Login']) assert.equal(requiresMember(page),false,page)
})
test('favorites distinguish courses and toggling one preserves the others', () => {
  const python = toggleFavorite([], 'Python')
  const both = toggleFavorite(python,'Web')
  assert.deepEqual(both,['Python','Web'])
  assert.deepEqual(toggleFavorite(both,'Python'),['Web'])
  assert.deepEqual(python,['Python'])
})
test('valid card accepts spaces and expiry through the end of current month', () => {
  assert.deepEqual(validatePayment(valid,{now}),{})
})
test('malformed contact/card/expiry/CVV values cannot complete checkout', () => {
  const errors=validatePayment({...valid,phone:'abc',email:'invalid',card:'abc',expiry:'99/00',cvv:'x'},{now})
  for (const field of ['phone','email','card','expiry','cvv']) assert.ok(errors[field],field)
})
test('empty payment form has individual required errors', () => {
  const errors=validatePayment({},{now})
  for (const field of ['name','phone','email','card','holder','expiry','cvv']) assert.ok(errors[field],field)
})
test('rejects impossible and expired card dates and bad checksum', () => {
  for (const expiry of ['00/30','13/30','11/26','12/2025','2/27','12/2x']) assert.ok(validatePayment({...valid,expiry},{now}).expiry,expiry)
  assert.ok(validatePayment({...valid,card:'4242424242424241'},{now}).card)
})
test('phone supports domestic and +84 formats but rejects letters', () => {
  assert.equal(validatePayment({...valid,phone:'+84 901 234 567'},{now}).phone,undefined)
  assert.ok(validatePayment({...valid,phone:'0901234567abc'},{now}).phone)
})
test('non-card payment requires contact details only', () => {
  assert.deepEqual(validatePayment({name:valid.name,phone:valid.phone,email:valid.email},{card:false,now}),{})
})
test('quiz has no preselected answer and explicit right/wrong feedback', () => {
  assert.equal(gradeQuiz(null),null)
  assert.equal(gradeQuiz('A'),'wrong')
  assert.equal(gradeQuiz('B'),'correct')
  assert.equal(gradeQuiz('C'),'wrong')
})
test('Vietnam date crosses midnight independently of host timezone', () => {
  assert.deepEqual(vietnamDate(new Date('2026-12-31T17:00:00Z')),{year:2027,month:0,day:1,key:'2027-01-01'})
  assert.equal(vietnamDate(new Date('2026-12-31T16:59:59Z')).key,'2026-12-31')
})
test('calendar starts on Monday and handles leap years', () => {
  const cells=monthCells(2024,1)
  assert.deepEqual(cells.slice(0,4),[null,null,null,1])
  assert.equal(cells.at(-1),29)
  assert.equal(monthCells(2026,1).at(-1),28)
})
test('upcoming deadlines exclude expired records and sort future ones', () => {
  const rows=[{id:'past',dueAt:'2026-11-24T23:59:00+07:00'},{id:'later',dueAt:'2027-01-01T23:59:00+07:00'},{id:'today',dueAt:'2026-12-05T23:59:00+07:00'}]
  assert.deepEqual(upcomingDeadlines(rows,now).map(x=>x.id),['today','later'])
  assert.deepEqual(upcomingDeadlines(rows,new Date('2028-01-01T00:00:00Z')),[])
})
test('legacy dark/part/added routes resolve to the shared functional screen', () => {
  for(const route of ['Added','AddedDark','CartDark']) assert.equal(canonicalRoute(route),'Cart')
  assert.equal(canonicalRoute('DashboardDarkPart1'),'Dashboard')
  assert.equal(canonicalRoute('course/0'),'course/0')
})
test('email rejects malformed domains and local parts', () => {
  for(const email of ['a@domain..com','a@-domain.com','a@domain-.com','a@do_main.com','a,b@example.com','a@domain.com.']) assert.ok(validatePayment({...valid,email},{card:false,now}).email,email)
})
test('payment method change preserves untouched contact errors', () => {
  const errors={name:'required',phone:'invalid',email:'invalid',card:'invalid',holder:'required',expiry:'invalid',cvv:'invalid'}
  assert.deepEqual(paymentErrorsForMethodChange(errors,'card','card'),errors)
  assert.deepEqual(paymentErrorsForMethodChange(errors,'card','momo'),{name:'required',phone:'invalid',email:'invalid'})
  assert.deepEqual(paymentErrorsForMethodChange(errors,'momo','card'),errors)
})
test('date-only deadlines retain source precision and remain due for the whole local day', () => {
  const record={id:'exam',title:'Kiểm tra - Khóa A',dueDate:'2026-11-24'}
  assert.deepEqual(upcomingDeadlines([record],new Date('2026-11-24T20:00:00+07:00')),[record])
  assert.deepEqual(upcomingDeadlines([record],new Date('2026-11-25T00:00:00+07:00')),[])
})

test('buy now isolates checkout and confirmation from cart selections', () => {
  const catalog = [['Python', 299000], ['Web', 599000], ['AI', 649000]]
  const cart = catalog.slice(0, 2)
  const selected = ['Python', 'Web']
  for (const page of ['Checkout', 'Confirmation']) {
    assert.deepEqual(checkoutItemsFor(page+'?course=2', catalog, cart, selected), [catalog[2]])
    assert.deepEqual(checkoutItemsFor(page+'?course=0', catalog, cart, selected), [catalog[0]])
    assert.deepEqual(checkoutItemsFor(page+'?course=1', catalog, [], []), [catalog[1]])
    assert.deepEqual(checkoutItemsFor(page+'?course=99', catalog, cart, selected), [])
    assert.deepEqual(checkoutItemsFor(page, catalog, cart, selected), catalog.slice(0, 2))
    assert.deepEqual(checkoutItemsFor(page, catalog, cart, ['Web']), [catalog[1]])
  }
})

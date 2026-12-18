import { useState } from 'react'
import { Discount } from './CoursePresentation'
import { money } from './controls'
import { courses, cover } from './Shop'
import { totals } from './Pricing'
import './order-history.css'

const methods = { card: 'Thẻ ghi nợ / tín dụng', momo: 'Ví MoMo', zalo: 'ZaloPay', qr: 'Chuyển khoản QR ngân hàng' }

function sampleOrder(id, date, paymentMethod, items) {
  const bill = totals(items, false)
  return { id, createdAt: Date.parse(date), paymentMethod, lines: bill.lines, total: bill.due }
}

// Samples only appear in the history view, never in checkout or account storage.
const samples = [
  sampleOrder('EN-261203', '2026-12-03T19:30:00+07:00', 'momo', [courses[3], courses[4]]),
  sampleOrder('EN-261118', '2026-11-18T09:15:00+07:00', 'qr', [courses[1]]),
  sampleOrder('EN-261102', '2026-11-02T14:20:00+07:00', 'card', [courses[0], courses[2]])
]

function OrderCard({ order, detailed = false, onOpen }) {
  const { lines } = order
  const original = lines.reduce((sum, line) => sum + (line.list ?? 0), 0)
  const date = new Date(order.createdAt)
  return (
    <article className="order-card">
      <div className="order-heading">
        <h2>{detailed && 'Chi tiết đơn hàng '}#{order.id}</h2>
        <time dateTime={date.toISOString()}>{date.toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}</time>
        <span>· {lines.length} khóa học</span>
        <span className="paid-status">✓ Đã thanh toán</span>
      </div>
      {lines.map(line => (
        <div className="order-line" key={line.name}>
          <img src={cover(line.name)} alt="" />
          <span>{line.name}</span>
          <div className="order-price">
            {detailed && line.list > line.price && <>
              <Discount {...line} />
              <del>{money(line.list)}</del>
            </>}
            <b>{money(line.price)}</b>
          </div>
        </div>
      ))}
      {detailed ? (
        <div className="order-totals">
          {methods[order.paymentMethod] && <p>Phương thức thanh toán <b>{methods[order.paymentMethod]}</b></p>}
          {original > order.total && <>
            <p>Tổng giá gốc <b>{money(original)}</b></p>
            <p>Tổng tiền giảm <b className="bill-saving">−{money(original - order.total)}</b></p>
          </>}
          <p>Thành tiền <strong>{money(order.total)}</strong></p>
        </div>
      ) : (
        <div className="order-summary">
          <button type="button" onClick={() => onOpen(order.id)}>Chi tiết đơn hàng →</button>
          <span>Thành tiền <strong>{money(order.total)}</strong></span>
        </div>
      )}
    </article>
  )
}

export default function OrderHistory() {
  const [selectedId, setSelectedId] = useState(null)
  const selected = samples.find(order => order.id === selectedId)
  return (
    <section className="order-history" aria-label="Lịch sử đơn hàng">
      {selected ? (
        <div className="order-detail">
          <button type="button" autoFocus onClick={() => setSelectedId(null)}>← Quay lại danh sách đơn hàng</button>
          <OrderCard order={selected} detailed />
        </div>
      ) : samples.map(order => <OrderCard key={order.id} order={order} onOpen={setSelectedId} />)}
    </section>
  )
}

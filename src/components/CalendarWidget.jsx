import { useState } from 'react'
import './CalendarWidget.css'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec',
]

export default function CalendarWidget() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)
  const daysInPrevMonth = getDaysInMonth(year, month - 1)

  const cells = []

  // Previous month trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: daysInPrevMonth - i, current: false })
  }
  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, current: true })
  }
  // Next month leading days
  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    cells.push({ day: d, current: false })
  }

  const isToday = (day, current) =>
    current &&
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear()

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear(y => y - 1) }
    else setMonth(m => m - 1)
  }
  function nextMonth() {
    if (month === 11) { setMonth(0); setYear(y => y + 1) }
    else setMonth(m => m + 1)
  }

  return (
    <div className="calendar-widget">
      <div className="calendar-header">
        <h3 className="calendar-title">{MONTHS[month]} {year}</h3>
        <div className="calendar-nav">
          <button onClick={prevMonth} aria-label="Previous month">‹</button>
          <button onClick={nextMonth} aria-label="Next month">›</button>
        </div>
      </div>
      <div className="calendar-grid">
        {DAYS.map(d => (
          <div key={d} className="cal-day-name">{d}</div>
        ))}
        {cells.map((cell, i) => (
          <div
            key={i}
            className={`cal-day ${!cell.current ? 'other-month' : ''} ${isToday(cell.day, cell.current) ? 'today' : ''}`}
          >
            {cell.day}
          </div>
        ))}
      </div>
    </div>
  )
}

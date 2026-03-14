import { useState } from 'react'
import './CalendarPage.css'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

const events = {
  '2026-3-5':  [{ title: 'Web Design Quiz', color: '#6c5ce7' }],
  '2026-3-10': [{ title: 'App Dev Assignment', color: '#22c55e' }],
  '2026-3-14': [{ title: 'Live Session', color: '#f59e0b' }, { title: 'Basics of AI', color: '#ec4899' }],
  '2026-3-18': [{ title: 'Social Media Project', color: '#3b82f6' }],
  '2026-3-22': [{ title: 'Graphic Design Final', color: '#6c5ce7' }],
}

function getDaysInMonth(y, m) { return new Date(y, m + 1, 0).getDate() }
function getFirstDay(y, m) { return new Date(y, m, 1).getDay() }

export default function CalendarPage() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selected, setSelected] = useState(null)

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDay(year, month)
  const prevDays = getDaysInMonth(year, month - 1)

  const cells = []
  for (let i = firstDay - 1; i >= 0; i--) cells.push({ day: prevDays - i, current: false })
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, current: true })
  const rem = 42 - cells.length
  for (let d = 1; d <= rem; d++) cells.push({ day: d, current: false })

  function isToday(day, cur) {
    return cur && day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
  }

  function getEvents(day, cur) {
    if (!cur) return []
    return events[`${year}-${month + 1}-${day}`] || []
  }

  function prevMonth() { month === 0 ? (setMonth(11), setYear(y => y - 1)) : setMonth(m => m - 1) }
  function nextMonth() { month === 11 ? (setMonth(0), setYear(y => y + 1)) : setMonth(m => m + 1) }

  const selectedKey = selected ? `${year}-${month + 1}-${selected}` : null
  const selectedEvents = selectedKey ? (events[selectedKey] || []) : []

  return (
    <div className="page-content calendar-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Calendar</h2>
          <p className="page-sub">Your schedule and upcoming events</p>
        </div>
      </div>

      <div className="cal-layout">
        <div className="big-calendar">
          <div className="cal-nav-row">
            <button className="cal-nav-btn" onClick={prevMonth}>‹</button>
            <h3 className="cal-month-title">{MONTHS[month]} {year}</h3>
            <button className="cal-nav-btn" onClick={nextMonth}>›</button>
          </div>
          <div className="big-cal-grid">
            {DAYS.map(d => <div key={d} className="big-day-name">{d}</div>)}
            {cells.map((cell, i) => {
              const evts = getEvents(cell.day, cell.current)
              const isSel = cell.current && selected === cell.day
              return (
                <div
                  key={i}
                  className={`big-day ${!cell.current ? 'other' : ''} ${isToday(cell.day, cell.current) ? 'today' : ''} ${isSel ? 'selected' : ''}`}
                  onClick={() => cell.current && setSelected(cell.day)}
                >
                  <span className="big-day-num">{cell.day}</span>
                  <div className="event-dots">
                    {evts.slice(0, 2).map((ev, ei) => (
                      <span key={ei} className="event-dot" style={{ background: ev.color }} title={ev.title} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="events-panel">
          <h3 className="events-title">
            {selected ? `Events — ${MONTHS[month]} ${selected}` : 'Select a day to view events'}
          </h3>
          {selected && selectedEvents.length === 0 && (
            <p className="no-events">No events for this day.</p>
          )}
          {selectedEvents.map((ev, i) => (
            <div key={i} className="event-card" style={{ borderLeft: `4px solid ${ev.color}` }}>
              <div className="event-color-dot" style={{ background: ev.color }} />
              <span className="event-name">{ev.title}</span>
            </div>
          ))}
          <div className="legend">
            <h4>Upcoming</h4>
            {Object.entries(events).slice(0, 5).map(([key, evts]) => (
              <div key={key} className="legend-item">
                <span className="legend-date">{key.split('-').slice(1).join('/')}</span>
                <span className="legend-title">{evts[0].title}</span>
                <span className="legend-dot" style={{ background: evts[0].color }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

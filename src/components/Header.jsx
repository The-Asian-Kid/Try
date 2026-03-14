import { useRef, useEffect } from 'react'
import './Header.css'

const notifications = [
  { id: 1, text: 'Your Web Design lesson is ready', time: '2 min ago', unread: true },
  { id: 2, text: 'New course: React Advanced Patterns', time: '1 hr ago', unread: true },
  { id: 3, text: 'Assignment due tomorrow: Wireframe', time: '3 hrs ago', unread: false },
  { id: 4, text: 'You earned a new badge!', time: 'Yesterday', unread: false },
]

export default function Header({ showNotifications, onToggleNotifications, onSettings, onMenuToggle }) {
  const dropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        if (showNotifications) onToggleNotifications()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showNotifications, onToggleNotifications])

  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <header className="dashboard-header">
      {/* Hamburger — only visible on mobile/tablet */}
      <button className="hamburger-btn" aria-label="Open menu" onClick={onMenuToggle}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      <div className="header-actions">
        <button className="icon-btn settings-btn" aria-label="Settings" onClick={onSettings}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </button>

        <div className="notification-wrapper" ref={dropdownRef}>
          <button className="icon-btn notification-btn" aria-label="Notifications" onClick={onToggleNotifications}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
          </button>

          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="notif-header">
                <h4>Notifications</h4>
                <span className="notif-count">{unreadCount} new</span>
              </div>
              <div className="notif-list">
                {notifications.map(n => (
                  <div key={n.id} className={`notif-item ${n.unread ? 'unread' : ''}`}>
                    <div className="notif-dot" />
                    <div className="notif-body">
                      <p className="notif-text">{n.text}</p>
                      <span className="notif-time">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="notif-footer">Mark all as read</button>
            </div>
          )}
        </div>

        <div className="avatar" title="Alex Johnson">
          <img src="https://i.pravatar.cc/40?img=11" alt="User avatar" />
        </div>
      </div>
    </header>
  )
}

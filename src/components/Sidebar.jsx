import './Sidebar.css'

const navItems = [
  { icon: '🏠', label: 'Home', active: true },
  { icon: '👤', label: 'Students', active: false },
  { icon: '💬', label: 'Chat', active: false },
  { icon: '📊', label: 'Progress', active: false },
  { icon: '📅', label: 'Calendar', active: false },
  { icon: '⚙️', label: 'Settings', active: false },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="#e8f0fe"/>
            <path d="M10 22c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#4f8ef7" strokeWidth="2.5" strokeLinecap="round"/>
            <rect x="14" y="14" width="8" height="5" rx="1.5" fill="#4f8ef7"/>
            <rect x="12" y="21" width="12" height="2" rx="1" fill="#4f8ef7"/>
          </svg>
        </div>
        <span className="logo-text">Online Course</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <div key={item.label} className={`nav-item ${item.active ? 'active' : ''}`}>
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
      </nav>
    </aside>
  )
}

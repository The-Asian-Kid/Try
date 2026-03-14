import './ProgressPage.css'

const courses = [
  { id: 1, name: 'Web Design', icon: '🎨', iconBg: '#ede9fe', progress: 40, total: 13, done: 5, color: '#6c5ce7' },
  { id: 2, name: 'Android Development', icon: '🤖', iconBg: '#dcfce7', progress: 20, total: 19, done: 2, color: '#22c55e' },
  { id: 3, name: 'Social Media Marketing', icon: '📣', iconBg: '#fce7f3', progress: 85, total: 12, done: 8, color: '#ec4899' },
  { id: 4, name: 'Graphic Design', icon: '✏️', iconBg: '#dbeafe', progress: 50, total: 10, done: 5, color: '#3b82f6' },
]

const stats = [
  { label: 'Courses Enrolled', value: '4', icon: '📚', color: '#ede9fe', accent: '#6c5ce7' },
  { label: 'Lessons Done', value: '20', icon: '✅', color: '#dcfce7', accent: '#22c55e' },
  { label: 'Avg. Progress', value: '49%', icon: '📈', color: '#fef9c3', accent: '#eab308' },
  { label: 'Certificates', value: '1', icon: '🏆', color: '#fce7f3', accent: '#ec4899' },
]

export default function ProgressPage({ onNavigate }) {
  return (
    <div className="page-content progress-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">My Progress</h2>
          <p className="page-sub">Track your learning journey</p>
        </div>
        <button className="back-btn" onClick={() => onNavigate('Home')}>
          ← Back to Home
        </button>
      </div>

      <div className="stats-grid">
        {stats.map(s => (
          <div key={s.label} className="stat-card" style={{ background: s.color }}>
            <span className="stat-icon">{s.icon}</span>
            <div className="stat-value" style={{ color: s.accent }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="progress-list">
        <h3 className="section-title">Course Details</h3>
        {courses.map(c => (
          <div key={c.id} className="progress-row">
            <div className="prog-icon" style={{ background: c.iconBg }}>{c.icon}</div>
            <div className="prog-info">
              <div className="prog-top">
                <span className="prog-name">{c.name}</span>
                <span className="prog-percent" style={{ color: c.color }}>{c.progress}%</span>
              </div>
              <div className="prog-bar-bg">
                <div className="prog-bar-fill" style={{ width: `${c.progress}%`, background: c.color }} />
              </div>
              <span className="prog-lessons">{c.done} of {c.total} lessons completed</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

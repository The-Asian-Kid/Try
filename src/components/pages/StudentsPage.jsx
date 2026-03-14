import { useState } from 'react'
import './StudentsPage.css'

const students = [
  { id: 1, name: 'Sarah Johnson', course: 'Web Design', progress: 78, status: 'Active', avatar: 'https://i.pravatar.cc/40?img=1' },
  { id: 2, name: 'Mike Chen', course: 'App Development', progress: 45, status: 'Active', avatar: 'https://i.pravatar.cc/40?img=3' },
  { id: 3, name: 'Emily Davis', course: 'Social Media Marketing', progress: 92, status: 'Completed', avatar: 'https://i.pravatar.cc/40?img=5' },
  { id: 4, name: 'James Wilson', course: 'Graphic Design', progress: 30, status: 'Active', avatar: 'https://i.pravatar.cc/40?img=7' },
  { id: 5, name: 'Priya Patel', course: 'Web Design', progress: 65, status: 'Active', avatar: 'https://i.pravatar.cc/40?img=9' },
  { id: 6, name: 'Lucas Brown', course: 'Android Development', progress: 12, status: 'Inactive', avatar: 'https://i.pravatar.cc/40?img=12' },
  { id: 7, name: 'Aisha Omar', course: 'App Development', progress: 88, status: 'Active', avatar: 'https://i.pravatar.cc/40?img=16' },
  { id: 8, name: 'Tom Rivera', course: 'Graphic Design', progress: 55, status: 'Active', avatar: 'https://i.pravatar.cc/40?img=20' },
]

const statusColor = { Active: '#22c55e', Completed: '#6c5ce7', Inactive: '#f59e0b' }

export default function StudentsPage() {
  const [search, setSearch] = useState('')
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.course.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-content students-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Students</h2>
          <p className="page-sub">{students.length} total students enrolled</p>
        </div>
        <button className="primary-btn">+ Add Student</button>
      </div>

      <div className="search-bar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Search students or courses..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="students-table-card">
        <div className="table-scroll">
          <table className="students-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td>
                    <div className="student-cell">
                      <img src={s.avatar} alt={s.name} className="student-avatar" />
                      <span className="student-name">{s.name}</span>
                    </div>
                  </td>
                  <td className="text-muted">{s.course}</td>
                  <td>
                    <div className="progress-cell">
                      <div className="mini-progress-bar">
                        <div className="mini-fill" style={{ width: `${s.progress}%` }} />
                      </div>
                      <span className="prog-pct">{s.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <span className="status-badge" style={{ background: statusColor[s.status] + '22', color: statusColor[s.status] }}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="no-results">No students found.</p>}
      </div>
    </div>
  )
}

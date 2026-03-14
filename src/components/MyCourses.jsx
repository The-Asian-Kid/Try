import './MyCourses.css'

const myCourses = [
  { id: 1, name: 'Web Design', start: '5 Sept', lessons: '5/13', progress: 40, icon: '🎨', iconBg: '#ede9fe' },
  { id: 2, name: 'Android Development', start: '10 Sept', lessons: '2/19', progress: 20, icon: '🤖', iconBg: '#dcfce7' },
  { id: 3, name: 'Social Media Marketing', start: '18 Sept', lessons: '8/12', progress: 85, icon: '📣', iconBg: '#fce7f3' },
  { id: 4, name: 'Graphic Design', start: '20 Sept', lessons: '5/10', progress: 50, icon: '✏️', iconBg: '#dbeafe' },
]

function progressColor(p) {
  if (p >= 80) return '#22c55e'
  if (p >= 50) return '#6c5ce7'
  return '#f59e0b'
}

export default function MyCourses({ onNavigate }) {
  return (
    <div className="my-courses">
      <div className="section-header">
        <h3 className="section-title">My Courses</h3>
        <button className="view-all-btn" onClick={() => onNavigate('Progress')}>View Progress</button>
      </div>
      <div className="table-wrapper">
        <table className="courses-table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Start</th>
              <th>Lessons</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {myCourses.map((course) => (
              <tr key={course.id} onClick={() => onNavigate('Progress')} className="table-row-clickable">
                <td>
                  <div className="course-name-cell">
                    <div className="course-icon-sm" style={{ background: course.iconBg }}>
                      {course.icon}
                    </div>
                    <span>{course.name}</span>
                  </div>
                </td>
                <td className="text-muted">{course.start}</td>
                <td className="text-muted">{course.lessons}</td>
                <td>
                  <div className="progress-cell">
                    <div className="mini-progress-bar">
                      <div
                        className="mini-progress-fill"
                        style={{ width: `${course.progress}%`, background: progressColor(course.progress) }}
                      />
                    </div>
                    <span className="progress-text">{course.progress}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

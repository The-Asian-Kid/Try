import './MyCourses.css'

const myCourses = [
  { id: 1, name: 'Web Design', start: '5 Sept', lessons: '5/13', progress: 40, icon: '🎨', iconBg: '#e8d5ff' },
  { id: 2, name: 'Android Development', start: '10 Sept', lessons: '2/19', progress: 20, icon: '🤖', iconBg: '#d5ffd8' },
  { id: 3, name: 'Social Media Marketing', start: '18 Sept', lessons: '8/12', progress: 85, icon: '📣', iconBg: '#ffd5d5' },
  { id: 4, name: 'Graphic Design', start: '20 Sept', lessons: '5/10', progress: 50, icon: '✏️', iconBg: '#d5eaff' },
]

export default function MyCourses() {
  return (
    <div className="my-courses">
      <h3 className="section-title">My Courses</h3>
      <div className="table-wrapper">
        <table className="courses-table">
          <thead>
            <tr>
              <th>Courses</th>
              <th>Start</th>
              <th>Lessons</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {myCourses.map((course) => (
              <tr key={course.id}>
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
                        style={{
                          width: `${course.progress}%`,
                          background: course.progress >= 80 ? '#22c55e' : course.progress >= 50 ? '#6c5ce7' : '#f59e0b',
                        }}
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

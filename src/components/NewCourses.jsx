import './NewCourses.css'

const courses = [
  {
    id: 1,
    title: 'Web Development',
    price: '$25',
    lessons: 25,
    enrolled: '250+',
    color: '#e8d5ff',
    iconBg: '#c9a8ff',
    icon: '💻',
  },
  {
    id: 2,
    title: 'App Development',
    price: '$25',
    lessons: 25,
    enrolled: '250+',
    color: '#c8f3f3',
    iconBg: '#80e0e0',
    icon: '📱',
  },
  {
    id: 3,
    title: 'Social Media Marketing',
    price: '$25',
    lessons: 25,
    enrolled: '250+',
    color: '#ffd6d0',
    iconBg: '#ffb3a7',
    icon: '📣',
  },
]

export default function NewCourses() {
  return (
    <div className="new-courses">
      <h3 className="section-title">New Courses</h3>
      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <div className="course-thumbnail" style={{ background: course.color }}>
              <div className="course-icon" style={{ background: course.iconBg }}>
                <span>{course.icon}</span>
              </div>
            </div>
            <div className="course-info">
              <div className="course-meta">
                <span className="course-name">{course.title}</span>
                <span className="course-price">{course.price}</span>
              </div>
              <div className="course-stats">
                <span>{course.lessons} Lessons</span>
                <span>{course.enrolled} Enrolled</span>
              </div>
              <button className="course-arrow-btn" aria-label="View course">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

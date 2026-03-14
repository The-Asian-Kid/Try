import { useState } from 'react'
import './NewCourses.css'

const courses = [
  {
    id: 1,
    title: 'Web Development',
    price: '$25',
    lessons: 25,
    enrolled: '250+',
    color: '#ede9fe',
    iconBg: '#c4b5fd',
    icon: '💻',
    description: 'Learn HTML, CSS, JavaScript and modern frameworks.',
  },
  {
    id: 2,
    title: 'App Development',
    price: '$25',
    lessons: 25,
    enrolled: '250+',
    color: '#ccfbf1',
    iconBg: '#5eead4',
    icon: '📱',
    description: 'Build iOS & Android apps with React Native.',
  },
  {
    id: 3,
    title: 'Social Media Marketing',
    price: '$25',
    lessons: 25,
    enrolled: '250+',
    color: '#fce7f3',
    iconBg: '#f9a8d4',
    icon: '📣',
    description: 'Master content strategy and social media growth.',
  },
]

export default function NewCourses({ showToast }) {
  const [enrolledIds, setEnrolledIds] = useState([])
  const [modal, setModal] = useState(null)

  function handleEnroll(course) {
    setModal(course)
  }

  function confirmEnroll() {
    setEnrolledIds(prev => [...prev, modal.id])
    showToast(`Enrolled in ${modal.title}!`)
    setModal(null)
  }

  return (
    <div className="new-courses">
      <div className="section-header">
        <h3 className="section-title">New Courses</h3>
        <button className="view-all-btn">View All</button>
      </div>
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
              <button
                className={`course-arrow-btn ${enrolledIds.includes(course.id) ? 'enrolled' : ''}`}
                aria-label={enrolledIds.includes(course.id) ? 'Already enrolled' : 'Enroll in course'}
                onClick={() => !enrolledIds.includes(course.id) && handleEnroll(course)}
                title={enrolledIds.includes(course.id) ? 'Already enrolled' : 'Enroll now'}
              >
                {enrolledIds.includes(course.id) ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-icon" style={{ background: modal.iconBg }}>{modal.icon}</div>
            <h3 className="modal-title">{modal.title}</h3>
            <p className="modal-desc">{modal.description}</p>
            <div className="modal-meta">
              <span>📚 {modal.lessons} Lessons</span>
              <span>👥 {modal.enrolled} Enrolled</span>
              <span>💰 {modal.price}</span>
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setModal(null)}>Cancel</button>
              <button className="modal-confirm" onClick={confirmEnroll}>Enroll Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

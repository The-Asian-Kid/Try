import './UpcomingTasks.css'

const tasks = [
  {
    id: 1,
    title: 'App Development',
    description: 'Watch the 12-minute video and complete the short quiz at the end. Learn how color choices influence user emotions and conversion rates.',
    dueDate: '11 Oct',
  },
  {
    id: 2,
    title: 'Basics of AI',
    description: 'A quick 10-question covering how AI tools assist in creating design assets. You can retake it up to two times to improve your score.',
    dueDate: '11 Oct',
  },
  {
    id: 3,
    title: 'Wireframe Assignment',
    description: 'Create a low-fidelity wireframe for the "E-Learning App" project using Figma. Focus on layout and structure — visual design is not required.',
    dueDate: '11 Oct',
  },
]

export default function UpcomingTasks() {
  return (
    <div className="upcoming-tasks">
      <h3 className="section-title">Upcoming Tasks</h3>
      <div className="tasks-list">
        {tasks.map((task, idx) => (
          <div key={task.id} className={`task-item ${idx < tasks.length - 1 ? 'task-divider' : ''}`}>
            <h4 className="task-title">{task.title}</h4>
            <p className="task-desc">{task.description}</p>
            <div className="task-due">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <path d="M16 2v4M8 2v4M3 10h18"/>
              </svg>
              <span>{task.dueDate}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

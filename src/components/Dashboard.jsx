import Sidebar from './Sidebar'
import Header from './Header'
import WelcomeBanner from './WelcomeBanner'
import NewCourses from './NewCourses'
import MyCourses from './MyCourses'
import CalendarWidget from './CalendarWidget'
import UpcomingTasks from './UpcomingTasks'
import './Dashboard.css'

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="content-area">
          <div className="left-panel">
            <WelcomeBanner />
            <NewCourses />
            <MyCourses />
          </div>
          <div className="right-panel">
            <CalendarWidget />
            <UpcomingTasks />
          </div>
        </div>
      </div>
    </div>
  )
}

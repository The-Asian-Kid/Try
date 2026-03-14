import { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import WelcomeBanner from './WelcomeBanner'
import NewCourses from './NewCourses'
import MyCourses from './MyCourses'
import CalendarWidget from './CalendarWidget'
import UpcomingTasks from './UpcomingTasks'
import ProgressPage from './pages/ProgressPage'
import StudentsPage from './pages/StudentsPage'
import ChatPage from './pages/ChatPage'
import CalendarPage from './pages/CalendarPage'
import SettingsPage from './pages/SettingsPage'
import Toast from './Toast'
import './Dashboard.css'

export default function Dashboard() {
  const [activePage, setActivePage] = useState('Home')
  const [toast, setToast] = useState(null)
  const [showNotifications, setShowNotifications] = useState(false)

  function showToast(message, type = 'success') {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  function navigate(page) {
    setActivePage(page)
    setShowNotifications(false)
  }

  function renderMain() {
    switch (activePage) {
      case 'Progress':
        return <ProgressPage onNavigate={navigate} />
      case 'Students':
        return <StudentsPage />
      case 'Chat':
        return <ChatPage />
      case 'Calendar':
        return <CalendarPage />
      case 'Settings':
        return <SettingsPage showToast={showToast} />
      default:
        return (
          <div className="content-area">
            <div className="left-panel">
              <WelcomeBanner onContinue={() => navigate('Progress')} />
              <NewCourses showToast={showToast} />
              <MyCourses onNavigate={navigate} />
            </div>
            <div className="right-panel">
              <CalendarWidget />
              <UpcomingTasks />
            </div>
          </div>
        )
    }
  }

  return (
    <div className="dashboard">
      <Sidebar activePage={activePage} onNavigate={navigate} />
      <div className="main-content">
        <Header
          showNotifications={showNotifications}
          onToggleNotifications={() => setShowNotifications(v => !v)}
          onSettings={() => navigate('Settings')}
        />
        {renderMain()}
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

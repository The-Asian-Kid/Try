import { useState } from 'react'
import './SettingsPage.css'

export default function SettingsPage({ showToast }) {
  const [profile, setProfile] = useState({ name: 'Alex Johnson', email: 'alex@example.com', bio: 'Passionate learner and developer.' })
  const [notifs, setNotifs] = useState({ email: true, push: true, reminders: false, marketing: false })
  const [activeTab, setActiveTab] = useState('Profile')
  const [githubConnected, setGithubConnected] = useState(false)
  const [githubUsername, setGithubUsername] = useState('')

  const tabs = ['Profile', 'Notifications', 'Account']

  function handleGithubConnect() {
    if (githubConnected) {
      setGithubConnected(false)
      setGithubUsername('')
      showToast('GitHub account disconnected')
    } else {
      const username = prompt('Enter your GitHub username:')
      if (username && username.trim()) {
        setGithubConnected(true)
        setGithubUsername(username.trim())
        showToast(`GitHub account @${username.trim()} connected!`)
      }
    }
  }

  function saveProfile(e) {
    e.preventDefault()
    showToast('Profile saved successfully!')
  }

  return (
    <div className="page-content settings-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Settings</h2>
          <p className="page-sub">Manage your account preferences</p>
        </div>
      </div>

      <div className="settings-layout">
        <div className="settings-tabs">
          {tabs.map(t => (
            <button
              key={t}
              className={`settings-tab ${activeTab === t ? 'active' : ''}`}
              onClick={() => setActiveTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="settings-body">
          {activeTab === 'Profile' && (
            <form className="settings-form" onSubmit={saveProfile}>
              <div className="avatar-section">
                <img src="https://i.pravatar.cc/80?img=11" alt="Avatar" className="settings-avatar" />
                <div>
                  <p className="avatar-name">{profile.name}</p>
                  <button type="button" className="change-photo-btn">Change Photo</button>
                </div>
              </div>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Bio</label>
                <textarea rows={3} value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} />
              </div>
              <button type="submit" className="save-btn">Save Changes</button>
            </form>
          )}

          {activeTab === 'Notifications' && (
            <div className="notif-settings">
              <h3 className="settings-section-title">Notification Preferences</h3>
              {[
                { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                { key: 'push', label: 'Push Notifications', desc: 'Browser and mobile push alerts' },
                { key: 'reminders', label: 'Lesson Reminders', desc: 'Get reminded about upcoming lessons' },
                { key: 'marketing', label: 'Marketing Emails', desc: 'News and promotions from us' },
              ].map(item => (
                <div key={item.key} className="toggle-row">
                  <div>
                    <div className="toggle-label">{item.label}</div>
                    <div className="toggle-desc">{item.desc}</div>
                  </div>
                  <button
                    className={`toggle-btn ${notifs[item.key] ? 'on' : 'off'}`}
                    onClick={() => {
                      setNotifs(n => ({ ...n, [item.key]: !n[item.key] }))
                      showToast(`${item.label} ${!notifs[item.key] ? 'enabled' : 'disabled'}`)
                    }}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Account' && (
            <div className="account-settings">
              <h3 className="settings-section-title">Account Security</h3>
              <div className="form-group">
                <label>Current Password</label>
                <input type="password" placeholder="••••••••" />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input type="password" placeholder="••••••••" />
              </div>
              <div className="form-group">
                <label>Confirm New Password</label>
                <input type="password" placeholder="••••••••" />
              </div>
              <button className="save-btn" onClick={() => showToast('Password updated!')}>Update Password</button>

              <div className="connected-accounts">
                <h3 className="settings-section-title">Connected Accounts</h3>
                <div className="connected-account-row">
                  <div className="connected-account-info">
                    <svg className="github-icon" viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    <div>
                      <div className="connected-account-name">GitHub</div>
                      {githubConnected
                        ? <div className="connected-account-status connected">@{githubUsername}</div>
                        : <div className="connected-account-status">Not connected</div>
                      }
                    </div>
                  </div>
                  <button
                    className={`connect-btn ${githubConnected ? 'disconnect' : 'connect'}`}
                    onClick={handleGithubConnect}
                  >
                    {githubConnected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              </div>

              <div className="danger-zone">
                <h3 className="settings-section-title danger-title">Danger Zone</h3>
                <button className="danger-btn" onClick={() => showToast('Action cancelled — demo only', 'info')}>
                  Delete Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

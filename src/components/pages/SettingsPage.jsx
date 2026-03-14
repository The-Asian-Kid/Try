import { useState } from 'react'
import './SettingsPage.css'

export default function SettingsPage({ showToast }) {
  const [profile, setProfile] = useState({ name: 'Alex Johnson', email: 'alex@example.com', bio: 'Passionate learner and developer.' })
  const [notifs, setNotifs] = useState({ email: true, push: true, reminders: false, marketing: false })
  const [activeTab, setActiveTab] = useState('Profile')

  const tabs = ['Profile', 'Notifications', 'Account']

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

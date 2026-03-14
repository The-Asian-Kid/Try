import './WelcomeBanner.css'

export default function WelcomeBanner() {
  return (
    <div className="welcome-banner">
      <div className="welcome-content">
        <h2 className="welcome-title">Welcome Back, Alex</h2>
        <p className="welcome-subtitle">You have learned 80% of your course</p>
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '80%' }}></div>
          </div>
        </div>
        <button className="continue-btn">Continue Lessons</button>
      </div>
      <div className="welcome-illustration">
        <div className="character-placeholder">
          <svg width="120" height="140" viewBox="0 0 120 140" fill="none">
            <circle cx="60" cy="30" r="22" fill="#f4c26a"/>
            <rect x="30" y="52" width="60" height="55" rx="12" fill="#5b7fe8"/>
            <rect x="20" y="58" width="18" height="10" rx="5" fill="#5b7fe8"/>
            <rect x="82" y="58" width="18" height="10" rx="5" fill="#5b7fe8"/>
            <rect x="38" y="107" width="18" height="28" rx="8" fill="#f9a54a"/>
            <rect x="64" y="107" width="18" height="28" rx="8" fill="#f9a54a"/>
            <circle cx="52" cy="28" r="3" fill="#333"/>
            <circle cx="68" cy="28" r="3" fill="#333"/>
            <path d="M52 38 Q60 44 68 38" stroke="#333" strokeWidth="2" strokeLinecap="round" fill="none"/>
            <rect x="44" y="62" width="32" height="20" rx="4" fill="#fff" opacity="0.3"/>
          </svg>
        </div>
      </div>
    </div>
  )
}

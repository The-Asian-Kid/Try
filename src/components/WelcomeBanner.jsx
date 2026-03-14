import './WelcomeBanner.css'

export default function WelcomeBanner({ onContinue }) {
  return (
    <div className="welcome-banner">
      <div className="welcome-content">
        <h2 className="welcome-title">Welcome Back, Alex 👋</h2>
        <p className="welcome-subtitle">You have learned 80% of your course</p>
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '80%' }}></div>
          </div>
          <span className="progress-label">80%</span>
        </div>
        <button className="continue-btn" onClick={onContinue}>
          Continue Lessons
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
      <div className="welcome-illustration">
        <svg width="140" height="160" viewBox="0 0 140 160" fill="none">
          {/* Body */}
          <rect x="38" y="62" width="64" height="60" rx="14" fill="#5b7fe8"/>
          {/* Arms */}
          <rect x="20" y="68" width="22" height="12" rx="6" fill="#5b7fe8"/>
          <rect x="98" y="68" width="22" height="12" rx="6" fill="#5b7fe8"/>
          {/* Right hand raised */}
          <rect x="108" y="48" width="14" height="28" rx="7" fill="#f4c26a"/>
          {/* Legs */}
          <rect x="46" y="118" width="20" height="32" rx="10" fill="#f9a54a"/>
          <rect x="74" y="118" width="20" height="32" rx="10" fill="#f9a54a"/>
          {/* Head */}
          <circle cx="70" cy="34" r="26" fill="#f4c26a"/>
          {/* Eyes */}
          <circle cx="60" cy="30" r="4" fill="#fff"/>
          <circle cx="80" cy="30" r="4" fill="#fff"/>
          <circle cx="61" cy="31" r="2" fill="#333"/>
          <circle cx="81" cy="31" r="2" fill="#333"/>
          {/* Smile */}
          <path d="M60 42 Q70 50 80 42" stroke="#c07840" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
          {/* Hair */}
          <path d="M44 28 Q48 10 70 8 Q92 10 96 28" fill="#8B4513" stroke="none"/>
          {/* Book */}
          <rect x="46" y="74" width="36" height="26" rx="4" fill="#fff" opacity="0.25"/>
          <line x1="64" y1="74" x2="64" y2="100" stroke="#fff" strokeWidth="1.5" opacity="0.4"/>
          {/* Stars */}
          <circle cx="18" cy="25" r="3" fill="#ffd700" opacity="0.8"/>
          <circle cx="122" cy="20" r="2.5" fill="#ffd700" opacity="0.7"/>
          <circle cx="25" cy="55" r="2" fill="#fff" opacity="0.5"/>
          <circle cx="115" cy="55" r="2" fill="#fff" opacity="0.5"/>
        </svg>
      </div>
    </div>
  )
}

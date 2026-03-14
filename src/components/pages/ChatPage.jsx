import { useState, useRef, useEffect } from 'react'
import './ChatPage.css'

const contacts = [
  { id: 1, name: 'Prof. Mark Lee', role: 'Instructor', avatar: 'https://i.pravatar.cc/40?img=33', online: true, lastMsg: 'See you in the next session!' },
  { id: 2, name: 'Sarah Johnson', role: 'Student', avatar: 'https://i.pravatar.cc/40?img=1', online: true, lastMsg: 'Thanks for the help' },
  { id: 3, name: 'Mike Chen', role: 'Student', avatar: 'https://i.pravatar.cc/40?img=3', online: false, lastMsg: 'Can you review my project?' },
  { id: 4, name: 'Emily Davis', role: 'Student', avatar: 'https://i.pravatar.cc/40?img=5', online: false, lastMsg: 'I submitted the assignment' },
]

const initialMessages = {
  1: [
    { id: 1, from: 'them', text: 'Hi Alex! How are you doing with the Web Design course?', time: '9:10 AM' },
    { id: 2, from: 'me', text: "I'm doing great! Just finished lesson 5.", time: '9:12 AM' },
    { id: 3, from: 'them', text: 'Excellent! See you in the next session!', time: '9:13 AM' },
  ],
  2: [
    { id: 1, from: 'them', text: 'Hey, could you explain the CSS flexbox part again?', time: 'Yesterday' },
    { id: 2, from: 'me', text: 'Sure! Flexbox is used for 1D layouts...', time: 'Yesterday' },
    { id: 3, from: 'them', text: 'Thanks for the help', time: 'Yesterday' },
  ],
  3: [{ id: 1, from: 'them', text: 'Can you review my project?', time: '2 days ago' }],
  4: [{ id: 1, from: 'them', text: 'I submitted the assignment', time: '3 days ago' }],
}

export default function ChatPage() {
  const [activeContact, setActiveContact] = useState(contacts[0])
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [showChat, setShowChat] = useState(false) // mobile: false = show contacts
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, activeContact])

  function selectContact(c) {
    setActiveContact(c)
    setShowChat(true)
  }

  function sendMessage() {
    const text = input.trim()
    if (!text) return
    const newMsg = { id: Date.now(), from: 'me', text, time: 'Just now' }
    setMessages(prev => ({
      ...prev,
      [activeContact.id]: [...(prev[activeContact.id] || []), newMsg],
    }))
    setInput('')
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const currentMsgs = messages[activeContact.id] || []

  return (
    <div className="page-content chat-page">
      <div className="chat-layout" style={{ position: 'relative' }}>
        {/* Contacts panel */}
        <div className={`contacts-panel ${showChat ? 'hidden' : ''}`}>
          <div className="contacts-header">
            <h2 className="page-title">Messages</h2>
          </div>
          <div className="contacts-list">
            {contacts.map(c => (
              <div
                key={c.id}
                className={`contact-item ${activeContact.id === c.id ? 'active' : ''}`}
                onClick={() => selectContact(c)}
              >
                <div className="contact-avatar-wrap">
                  <img src={c.avatar} alt={c.name} className="contact-avatar" />
                  {c.online && <span className="online-dot" />}
                </div>
                <div className="contact-info">
                  <span className="contact-name">{c.name}</span>
                  <span className="contact-last">{c.lastMsg}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat panel */}
        <div className="chat-panel">
          <div className="chat-header">
            <button className="chat-back-btn" onClick={() => setShowChat(false)} aria-label="Back to contacts">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
              </svg>
            </button>
            <div className="chat-avatar-wrap">
              <img src={activeContact.avatar} alt={activeContact.name} className="chat-avatar" />
              {activeContact.online && <span className="online-dot" />}
            </div>
            <div>
              <div className="chat-contact-name">{activeContact.name}</div>
              <div className="chat-contact-role">{activeContact.online ? '🟢 Online' : '⚫ Offline'}</div>
            </div>
          </div>

          <div className="chat-messages">
            {currentMsgs.map(msg => (
              <div key={msg.id} className={`bubble-wrap ${msg.from === 'me' ? 'mine' : 'theirs'}`}>
                <div className={`bubble ${msg.from === 'me' ? 'bubble-me' : 'bubble-them'}`}>
                  {msg.text}
                </div>
                <span className="bubble-time">{msg.time}</span>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              className="chat-input"
            />
            <button className="send-btn" onClick={sendMessage} disabled={!input.trim()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

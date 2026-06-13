import React, { useState, useEffect, useRef } from 'react'
import './reconadvisor.css'

const suggestions = [
  { label: 'Buy a Car',      key: 'buy'      },
  { label: 'Swap My Car',    key: 'swap'      },
  { label: 'Rent a Car',     key: 'rent'      },
  { label: 'Finance a Car',  key: 'finance'   },
  { label: 'Evaluate My Car',key: 'evaluate'  },
  { label: 'Logistics',      key: 'logistics' },
]

const responses = {
  buy: [
    { from: 'user', text: 'Buy a Car' },
    { from: 'bot',  text: 'Great choice! We stock new, foreign-used, and locally-used vehicles from brands like Toyota, BMW, Mercedes, Lexus, and more.' },
    { from: 'bot',  text: 'Every car is inspected, verified, and priced transparently. No hidden surprises.' },
    { from: 'bot',  text: 'Would you like to speak with a Sales Advisor or explore financing options?', followUps: ['Talk to Advisor', 'Finance a Car'] },
  ],
  swap: [
    { from: 'user', text: 'Swap My Car' },
    { from: 'bot',  text: 'Our Car Swap service lets you trade in your current vehicle and drive out in a new one — same day.' },
    { from: 'bot',  text: 'We accept any make, any model. Our team gives you a fair market valuation on the spot.' },
    { from: 'bot',  text: 'Want to know what your car is worth first?', followUps: ['Evaluate My Car', 'Talk to Advisor'] },
  ],
  rent: [
    { from: 'user', text: 'Rent a Car' },
    { from: 'bot',  text: 'We offer a premium fleet available daily, weekly, or monthly — economy to luxury, with or without a chauffeur.' },
    { from: 'bot',  text: 'Perfect for personal trips, corporate use, or events. Full insurance included on every rental.' },
    { from: 'bot',  text: 'Ready to book or need more info?', followUps: ['Talk to Advisor', 'Logistics'] },
  ],
  finance: [
    { from: 'user', text: 'Finance a Car' },
    { from: 'bot',  text: 'Our financing plans are flexible and built around your income and lifestyle — not the other way around.' },
    { from: 'bot',  text: 'Approval in as little as 24–48 hours. Competitive rates, zero hidden charges, and minimal paperwork.' },
    { from: 'bot',  text: 'Want to get started or speak to an advisor?', followUps: ['Talk to Advisor', 'Buy a Car'] },
  ],
  evaluate: [
    { from: 'user', text: 'Evaluate My Car' },
    { from: 'bot',  text: 'We provide certified, professional evaluations of your vehicle\'s true market value.' },
    { from: 'bot',  text: 'We come to you. Same-day report, fully documented — perfect for selling, insuring, or financing.' },
    { from: 'bot',  text: 'Want to book an evaluation or explore a swap?', followUps: ['Swap My Car', 'Talk to Advisor'] },
  ],
  logistics: [
    { from: 'user', text: 'Logistics' },
    { from: 'bot',  text: 'Reconnaissance Autos handles vehicle shipping and cargo logistics — nationwide and cross-border.' },
    { from: 'bot',  text: 'Real-time tracking, full insurance, and guaranteed precision on every delivery.' },
    { from: 'bot',  text: 'Need a quote or want to speak to our team?', followUps: ['Talk to Advisor', 'Buy a Car'] },
  ],
  advisor: [
    { from: 'user', text: 'Talk to Advisor' },
    { from: 'bot',  text: 'Our Sales Advisors are standing by. They\'ll assess your budget, lifestyle, and goals — then match you with the perfect vehicle.' },
    { from: 'bot',  text: 'One-on-one, honest, and zero pressure. You can reach us directly on WhatsApp right now.' },
    { from: 'bot',  text: 'Tap below to connect instantly.', followUps: ['Contact on WhatsApp'] },
  ],
  whatsapp: [
    { from: 'user', text: 'Contact on WhatsApp' },
    { from: 'bot',  text: 'Connecting you to the Reconnaissance Autos team on WhatsApp now...' },
    { from: 'bot',  text: '✅ A team member will be with you shortly. Thank you for choosing Reconnaissance Autos.' },
  ],
}

const followUpMap = {
  'Talk to Advisor':     'advisor',
  'Finance a Car':       'finance',
  'Evaluate My Car':     'evaluate',
  'Swap My Car':         'swap',
  'Buy a Car':           'buy',
  'Logistics':           'logistics',
  'Contact on WhatsApp': 'whatsapp',
}

const INITIAL_MESSAGE = { from: 'bot', text: "Hi! I'm Recon Advisor. How can I help you today?" }
const TYPING_DELAY = 600
const MESSAGE_DELAY = 1000

function ReconAdvisor() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [typing, setTyping] = useState(false)
  const [activeSuggestions, setActiveSuggestions] = useState(suggestions)
  const [done, setDone] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const handleSuggestion = (label, key) => {
    const flow = responses[key]
    if (!flow) return

    setActiveSuggestions([])
    setDone(false)

    let delay = 0

    flow.forEach((msg, i) => {
      if (msg.from === 'user') {
        setTimeout(() => {
          setMessages(prev => [...prev, { from: 'user', text: msg.text }])
        }, delay)
        delay += MESSAGE_DELAY
      } else {
        // Show typing indicator
        setTimeout(() => setTyping(true), delay)
        delay += TYPING_DELAY

        setTimeout(() => {
          setTyping(false)
          setMessages(prev => [...prev, { from: 'bot', text: msg.text }])

          // Last bot message — set follow-ups or reset
          if (i === flow.length - 1) {
            if (msg.followUps) {
              const newSuggestions = msg.followUps.map(label => ({
                label,
                key: followUpMap[label],
              }))
              setActiveSuggestions(newSuggestions)
            } else {
              setDone(true)
            }
          }
        }, delay)
        delay += MESSAGE_DELAY
      }
    })
  }

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE])
    setActiveSuggestions(suggestions)
    setDone(false)
  }

  return (
    <section className="advisor-section" id="advisor">

      {/* Left */}
      <div className="advisor-left">
        <div className="advisor-badge">
          <span className="advisor-badge-dot" />
          AI-Powered
        </div>
        <h2 className="advisor-title">
          Meet <span className="advisor-title--red">Recon Advisor</span>
        </h2>
        <p className="advisor-sub">
          Not sure where to start? Tell Recon Advisor what you need and it will walk you to the right service and connect you with our team instantly.
        </p>
        <ul className="advisor-bullets">
          {[
            'Understands your budget and lifestyle',
            'Guides you to the exact right service',
            'Available 24/7, no waiting',
            'Connects you directly to our team on WhatsApp',
          ].map((item, i) => (
            <li key={i} className="advisor-bullet">
              <span className="bullet-dash" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Right — Chat UI */}
      <div className="advisor-chat">

        {/* Chat Header */}
        <div className="chat-header">
          <div className="chat-avatar">RA</div>
          <div className="chat-header-info">
            <span className="chat-name">Recon Advisor</span>
            <span className="chat-status">
              <span className="chat-status-dot" />
              Online — ready to help
            </span>
          </div>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-bubble-wrap ${msg.from}`}>
              {msg.from === 'bot' && (
                <span className="chat-bubble-label">Recon Advisor</span>
              )}
              <div className={`chat-bubble ${msg.from}`}>
                {msg.text}
              </div>
            </div>
          ))}

          {typing && (
            <div className="chat-bubble-wrap bot">
              <span className="chat-bubble-label">Recon Advisor</span>
              <div className="chat-bubble bot typing">
                <span /><span /><span />
              </div>
            </div>
          )}

          {done && (
            <div className="chat-reset-wrap">
              <button className="chat-reset" onClick={handleReset}>
                ↩ Start Over
              </button>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Quick Replies */}
        {activeSuggestions.length > 0 && (
          <div className="chat-suggestions">
            {activeSuggestions.map((s, i) => (
              <button
                key={i}
                className="chat-suggestion-btn"
                onClick={() => handleSuggestion(s.label, s.key)}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}

export default ReconAdvisor
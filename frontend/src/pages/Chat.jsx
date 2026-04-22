import React, { useState, useRef, useEffect } from 'react'
import API from '../api'

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hello! I am your mental health assistant. You can share anything with me. I am here to listen and support you. 💙'
    }
  ])

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!input.trim()) return

    const userMsg = input
    setInput('')

    setMessages(prev => [
      ...prev,
      { role: 'user', text: userMsg }
    ])

    setLoading(true)

    try {
      const res = await API.post('/chat', { message: userMsg })

      setMessages(prev => [
        ...prev,
        { role: 'bot', text: res.data.reply }
      ])
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'bot', text: 'Something went wrong. Please try again.' }
      ])
    }

    setLoading(false)
  }

  return (
    <div className="page-bg">

      <h2 style={{
        textAlign: 'center',
        color: 'white',
        marginBottom: '15px'
      }}>
        🤖 AI Mental Health Assistant
      </h2>

      <div
        className="glass"
        style={{
          padding: '20px',
          height: '450px',
          overflowY: 'auto',
          marginBottom: '12px'
        }}
      >

        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign: m.role === 'user' ? 'right' : 'left',
              marginBottom: '10px'
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '10px 14px',
                borderRadius: '12px',
                background: m.role === 'user'
                  ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                  : 'rgba(255,255,255,0.8)',
                color: m.role === 'user' ? 'white' : '#333',
                maxWidth: '70%'
              }}
            >
              {m.text}
            </div>
          </div>
        ))}

        {loading && (
          <p style={{ color: 'white' }}>Typing...</p>
        )}

        <div ref={bottomRef} />
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          className="input-modern"
          placeholder="Type message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') send()
          }}
        />

        <button
          className="btn-modern"
          onClick={send}
        >
          Send
        </button>
      </div>

    </div>
  )
}
import React, { useState, useRef, useEffect } from 'react'
import API from '../api'

export default function Chat() {

  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hello! I am your caretaker. You can share anything with me. I am here to listen and support you. 💙'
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

      {/* 🔥 NEW HEADING */}
      <h1 className="main-heading"> CalmBuddy❤️‍🩹 </h1>

      <div className="glass chat-box">

        <div className="chat-messages">
          {messages.map((m, i) => (
            <div
              key={i}
              className={m.role === 'user' ? 'msg user' : 'msg bot'}
            >
              {m.text}
            </div>
          ))}

          {loading && (
            <div className="msg bot typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <div className="chat-input">
          <input
            className="input-modern"
            placeholder="Type message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') send()
            }}
          />

          <button className="send-btn" onClick={send}>
            ➤
          </button>
        </div>

      </div>

    </div>
  )
}
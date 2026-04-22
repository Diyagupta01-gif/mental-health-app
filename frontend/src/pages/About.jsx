import React from 'react'

export default function About() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h1>🧠 MindCare</h1>

        <p>
          MindCare is an AI-powered mental health assistant designed to support users emotionally.
        </p>

        <h3>✨ Features</h3>
        <ul>
          <li>AI Chat Support</li>
          <li>Mood Tracking</li>
          <li>Journal Writing</li>
          <li>Nearby Hospitals</li>
        </ul>

        <h3>🎯 Goal</h3>
        <p>
          To provide accessible mental health support anytime, anywhere.
        </p>

      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #667eea, #764ba2)'
  },

  card: {
    background: 'rgba(255,255,255,0.15)',
    backdropFilter: 'blur(12px)',
    padding: '30px',
    borderRadius: '20px',
    color: 'white',
    maxWidth: '600px'
  }
}
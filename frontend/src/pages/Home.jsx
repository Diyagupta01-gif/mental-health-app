import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>

      {/* HERO */}
      <div style={styles.hero}>

        <div>
          <h1 style={styles.title}>
            Take care of your mental health 💙
          </h1>

          <p style={styles.desc}>
            AI-powered support, mood tracking, and journaling — all in one place.
          </p>

          <button style={styles.btn} onClick={() => navigate('/login')}>
            Get Started
          </button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2"
          style={styles.image}
          alt="mental health"
        />

      </div>

      {/* FEATURES */}
      <div style={styles.section}>
        <h2>✨ Features</h2>

        <div style={styles.grid}>
          <div style={styles.card}>🤖 AI Chat Support</div>
          <div style={styles.card}>📊 Mood Tracking</div>
          <div style={styles.card}>📓 Journal Writing</div>
          <div style={styles.card}>📍 Nearby Help Centers</div>
        </div>
      </div>

      {/* WHY US */}
      <div style={styles.section}>
        <h2>🌟 Why MindCare?</h2>

        <p style={{ maxWidth: '600px', margin: 'auto' }}>
          We combine AI technology with emotional support to give you a safe,
          private, and always-available mental health companion.
        </p>
      </div>

      {/* CTA */}
      <div style={styles.cta}>
        <h2>Start your journey today 💜</h2>
        <button style={styles.btn} onClick={() => navigate('/login')}>
          Join Now
        </button>
      </div>

    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: 'white'
  },

  hero: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '60px',
    flexWrap: 'wrap'
  },

  title: {
    fontSize: '40px',
    marginBottom: '20px'
  },

  desc: {
    fontSize: '18px',
    marginBottom: '20px'
  },

  btn: {
    padding: '12px 20px',
    background: '#6366f1',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    cursor: 'pointer'
  },

  image: {
    width: '350px',
    borderRadius: '20px'
  },

  section: {
    padding: '40px',
    textAlign: 'center'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
    marginTop: '20px'
  },

  card: {
    background: 'rgba(255,255,255,0.15)',
    padding: '20px',
    borderRadius: '15px'
  },

  cta: {
    textAlign: 'center',
    padding: '40px'
  }
}
import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav style={styles.nav}>
      
      <span style={styles.logo}>🧠 MindCare</span>

      <div style={styles.links}>
        <Link style={{...styles.link, ...(isActive('/') && styles.active)}} to="/">Dashboard</Link>
        <Link style={{...styles.link, ...(isActive('/chat') && styles.active)}} to="/chat">AI Chat</Link>
        <Link style={{...styles.link, ...(isActive('/journal') && styles.active)}} to="/journal">Journal</Link>
        <Link style={{...styles.link, ...(isActive('/emergency') && styles.active)}} to="/emergency">🚨 Help</Link>
      </div>

      <div style={styles.right}>
        <span style={styles.user}>Hi, {user.name || 'User'}</span>
        <button style={styles.logout} onClick={logout}>Logout</button>
      </div>

    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 30px',
    background: 'rgba(255,255,255,0.1)',   // 🔥 glass effect
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(255,255,255,0.2)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },

  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: 'white'
  },

  links: {
    display: 'flex',
    gap: '25px'
  },

  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '15px',
    padding: '6px 10px',
    borderRadius: '6px',
    transition: '0.2s'
  },

  active: {
    background: 'rgba(255,255,255,0.2)'   // 🔥 active tab highlight
  },

  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },

  user: {
    fontSize: '14px',
    opacity: 0.9
  },

  logout: {
    padding: '6px 14px',
    background: 'linear-gradient(135deg, #ff6b6b, #ef4444)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  }
}
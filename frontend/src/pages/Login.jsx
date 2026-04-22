import React, { useState } from 'react'
import API from '../api'
import { useNavigate, Link } from 'react-router-dom'
import '../App.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await API.post('/auth/login', form)

      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))

      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    }
  }

  return (
    <div className="page-bg">

      <div className="glass">

        <h2 className="title">🧠 MindCare</h2>
        <p className="subtitle">Welcome Back 💙</p>

        {error && <p className="error">{error}</p>}

        <form className="form" onSubmit={handleSubmit}>

          <input
            className="input-modern"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            className="input-modern"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <button className="btn-modern" type="submit">
            Login
          </button>

        </form>

        <p className="link">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>

      </div>

    </div>
  )
}
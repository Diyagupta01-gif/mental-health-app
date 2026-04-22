import React, { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'
import API from '../api'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

export default function Dashboard() {
  const [score, setScore] = useState(null)
  const [moods, setMoods] = useState([])
  const [moodInput, setMoodInput] = useState({ mood_score: 5, note: '' })
  const [msg, setMsg] = useState('')

  useEffect(() => {
    API.get('/score').then(r => setScore(r.data)).catch(() => {})
    API.get('/mood').then(r => setMoods(r.data)).catch(() => {})
  }, [])

  const saveMood = async () => {
    try {
      await API.post('/mood', moodInput)
      setMsg('Mood saved successfully!')
      const r = await API.get('/mood')
      setMoods(r.data)
      const s = await API.get('/score')
      setScore(s.data)
      setTimeout(() => setMsg(''), 2000)
    } catch {
      setMsg('Error saving mood')
    }
  }

  const chartData = {
    labels: moods.map(m =>
      new Date(m.created_at).toLocaleDateString('en-IN', { weekday: 'short' })
    ),
    datasets: [{
      label: 'Mood Score',
      data: moods.map(m => m.mood_score),
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99,102,241,0.15)',
      tension: 0.4,
      fill: true
    }]
  }

  const moodEmoji = (s) =>
    s >= 8 ? '😄' : s >= 6 ? '🙂' : s >= 4 ? '😐' : s >= 2 ? '😔' : '😢'

  return (
    <div className="page-bg" style={{ flexDirection: 'column' }}>

      {/* SCORE CARD */}
      {score && (
        <div className="glass" style={styles.scoreCard}>
          <h2>🧠 Mental Health Score</h2>
          <h1 style={styles.score}>{score.score}/100</h1>
          <p style={styles.suggestion}>{score.suggestion}</p>

          <div style={styles.stats}>
            <span>😊 Avg: {score.avg_mood}</span>
            <span>📓 {score.journal_count}</span>
            <span>🔥 {score.streak_days} days</span>
          </div>
        </div>
      )}

      {/* MOOD INPUT */}
      <div className="glass" style={styles.card}>
        <h3>How are you feeling? {moodEmoji(moodInput.mood_score)}</h3>

        <input
          type="range"
          min="1"
          max="10"
          value={moodInput.mood_score}
          onChange={e =>
            setMoodInput({
              ...moodInput,
              mood_score: parseInt(e.target.value)
            })
          }
          style={{ width: "100%" }}
        />

        <p style={styles.moodValue}>{moodInput.mood_score}/10</p>

        <input
          className="input-modern"
          placeholder="Add a note..."
          value={moodInput.note}
          onChange={e =>
            setMoodInput({ ...moodInput, note: e.target.value })
          }
        />

        <button className="btn-modern" onClick={saveMood}>
          Save Mood
        </button>

        {msg && <p style={{ textAlign: 'center' }}>{msg}</p>}
      </div>

      {/* GRAPH */}
      {moods.length > 0 && (
        <div className="glass" style={styles.card}>
          <h3>📊 Mood Trends</h3>
          <Line data={chartData} />
        </div>
      )}

    </div>
  )
}

const styles = {
  scoreCard: {
    width: '90%',
    maxWidth: '600px',
    padding: '30px',
    marginBottom: '20px',
    textAlign: 'center'
  },

  score: {
    fontSize: '60px',
    margin: '10px 0'
  },

  suggestion: {
    opacity: 0.8
  },

  stats: {
    display: 'flex',
    justifyContent: 'space-around',
    marginTop: '10px'
  },

  card: {
    width: '90%',
    maxWidth: '600px',
    padding: '25px',
    marginBottom: '20px'
  },

  moodValue: {
    textAlign: 'center',
    fontSize: '20px',
    margin: '10px 0'
  }
}
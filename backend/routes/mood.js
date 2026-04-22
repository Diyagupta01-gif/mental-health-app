const express = require('express')
const router = express.Router()
const db = require('../config/db')
const auth = require('../middleware/auth')

// Save mood entry
router.post('/', auth, async (req, res) => {
  const { mood_score, note } = req.body
  if (!mood_score)
    return res.status(400).json({ error: 'mood_score is required (1-10)' })
  try {
    await db.query(
      'INSERT INTO mood_logs (user_id, mood_score, note) VALUES (?, ?, ?)',
      [req.user.id, mood_score, note || '']
    )
    res.status(201).json({ message: 'Mood saved successfully!' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

// Get last 7 days mood logs
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT mood_score, note, created_at FROM mood_logs 
       WHERE user_id = ? AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
       ORDER BY created_at ASC`,
      [req.user.id]
    )
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
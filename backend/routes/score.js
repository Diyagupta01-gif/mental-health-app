const express = require('express')
const router = express.Router()
const db = require('../config/db')
const auth = require('../middleware/auth')

// Calculate daily mental health score
router.get('/', auth, async (req, res) => {
  try {
    // Get today's average mood
    const [moodRows] = await db.query(
      `SELECT AVG(mood_score) as avg_mood, COUNT(*) as mood_count
       FROM mood_logs WHERE user_id = ? AND DATE(created_at) = CURDATE()`,
      [req.user.id]
    )

    // Get today's journal count
    const [journalRows] = await db.query(
      `SELECT COUNT(*) as journal_count FROM journal_entries 
       WHERE user_id = ? AND DATE(created_at) = CURDATE()`,
      [req.user.id]
    )

    // Get streak — distinct days with mood logs in last 7 days
    const [streakRows] = await db.query(
      `SELECT COUNT(DISTINCT DATE(created_at)) as streak
       FROM mood_logs WHERE user_id = ? 
       AND created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)`,
      [req.user.id]
    )

    const avgMood = moodRows[0].avg_mood || 0
    const journalCount = journalRows[0].journal_count || 0
    const streak = streakRows[0].streak || 0

    // Score formula: mood 70% + journal bonus 20% + streak bonus 10%
    const moodScore = (avgMood / 10) * 70
    const journalBonus = journalCount > 0 ? 20 : 0
    const streakBonus = Math.min(streak * 1.5, 10)
    const totalScore = Math.round(moodScore + journalBonus + streakBonus)

    res.json({
      score: totalScore,
      avg_mood: Math.round(avgMood * 10) / 10,
      journal_count: journalCount,
      streak_days: streak,
      suggestion: totalScore >= 70 ? 'You are doing great today!' :
                  totalScore >= 40 ? 'Try some meditation or a short walk.' :
                  'Take care of yourself. Rest and reach out if needed.'
    })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
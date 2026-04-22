const express = require('express')
const router = express.Router()
const db = require('../config/db')
const auth = require('../middleware/auth')

// Create journal entry
router.post('/', auth, async (req, res) => {
  const { content } = req.body
  if (!content)
    return res.status(400).json({ error: 'Content is required' })
  try {
    const [result] = await db.query(
      'INSERT INTO journal_entries (user_id, content) VALUES (?, ?)',
      [req.user.id, content]
    )
    res.status(201).json({ message: 'Journal entry saved!', id: result.insertId })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Get all journal entries
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, content, created_at FROM journal_entries WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    )
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Delete journal entry
router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query(
      'DELETE FROM journal_entries WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    )
    res.json({ message: 'Entry deleted successfully!' })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
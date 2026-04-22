const express = require('express')
const router = express.Router()
const db = require('../config/db')
const auth = require('../middleware/auth')

// Send message to AI therapist
router.post('/', auth, async (req, res) => {
  const { message } = req.body
  console.log('GROQ KEY:', process.env.GROQ_API_KEY)
  if (!message)
    return res.status(400).json({ error: 'Message is required' })

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: `You are a compassionate mental health support assistant. 
            Respond with empathy and warmth. Keep responses to 2-3 short paragraphs.
            If user seems in crisis, suggest professional help immediately.
            Never diagnose. Always be supportive and kind.`
          },
          { role: 'user', content: message }
        ],
        max_tokens: 500
      })
    })

    const data = await response.json()
    console.log('Groq response:', JSON.stringify(data))
if (!data.choices || !data.choices[0]) {
  return res.status(500).json({ error: 'Groq error: ' + JSON.stringify(data) })
}
const reply = data.choices[0].message.content

    // Save conversation to database
    await db.query(
      'INSERT INTO chat_history (user_id, message, response) VALUES (?, ?, ?)',
      [req.user.id, message, reply]
    )

    res.json({ reply })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'AI service error' })
  }
})

// Get chat history
router.get('/history', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT message, response, created_at FROM chat_history WHERE user_id = ? ORDER BY created_at DESC LIMIT 20',
      [req.user.id]
    )
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
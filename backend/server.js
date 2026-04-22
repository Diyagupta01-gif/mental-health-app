const express = require('express')
const cors = require('cors')
require('dotenv').config()
const db = require('./db')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => res.send('Mental Health App Backend Running!'))

app.use('/api/auth',    require('./routes/auth'))
app.use('/api/mood',    require('./routes/mood'))
app.use('/api/journal', require('./routes/journal'))
app.use('/api/chat',    require('./routes/chat'))
app.use('/api/score',   require('./routes/score'))

const PORT = process.env.PORT || 5001
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
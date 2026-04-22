import React, { useState, useEffect } from 'react'
import API from '../api'

export default function Journal() {
  const [entries, setEntries] = useState([])
  const [content, setContent] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    API.get('/journal').then(r => setEntries(r.data)).catch(() => {})
  }, [])

  const save = async () => {
    if (!content.trim()) return
    await API.post('/journal', { content })
    setContent('')
    setMsg('Journal entry saved! ✅')
    const r = await API.get('/journal')
    setEntries(r.data)
    setTimeout(() => setMsg(''), 2000)
  }

  const del = async (id) => {
    await API.delete(`/journal/${id}`)
    setEntries(entries.filter(e => e.id !== id))
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>📔 My Journal</h2>
      <div style={styles.box}>
        <textarea style={styles.textarea} rows={5}
          placeholder="Write your thoughts here..."
          value={content}
          onChange={e => setContent(e.target.value)} />
        <button style={styles.btn} onClick={save}>Save Entry</button>
        {msg && <p style={{ color: 'green', textAlign: 'center', marginTop: '8px' }}>{msg}</p>}
      </div>
      <h3>Previous Entries</h3>
      {entries.length === 0 && <p style={{ color: '#888' }}>No entries yet. Start writing!</p>}
      {entries.map(e => (
        <div key={e.id} style={styles.entry}>
          <p style={styles.entryDate}>{new Date(e.created_at).toLocaleString('en-IN')}</p>
          <p style={styles.entryText}>{e.content}</p>
          <button style={styles.delBtn} onClick={() => del(e.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

const styles = {
  page: { padding: '24px', maxWidth: '700px', margin: '0 auto' },
  title: { color: '#eaeaeaff', marginBottom: '16px' },
  box: { background: 'white', borderRadius: '16px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' },
  textarea: { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '15px', boxSizing: 'border-box', marginBottom: '12px', resize: 'vertical' },
  btn: { width: '100%', padding: '12px', background: '#6c63ff', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', cursor: 'pointer' },
  entry: { background: 'white', borderRadius: '12px', padding: '16px', marginBottom: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  entryDate: { fontSize: '12px', color: '#888', marginBottom: '6px' },
  entryText: { fontSize: '15px', color: '#333', marginBottom: '8px' },
  delBtn: { padding: '4px 12px', background: '#ff6b6b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }
}
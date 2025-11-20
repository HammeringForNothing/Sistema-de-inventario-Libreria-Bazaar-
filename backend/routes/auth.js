const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const { SECRET } = require('../middleware/auth')

// POST /api/login
router.post('/login', (req, res) => {
  const { username, password } = req.body || {}

  // Simple static credential check for now
  if (username === 'admin' && password === 'admin123') {
    const user = { username: 'admin', role: 'admin' }
    const token = jwt.sign(user, SECRET, { expiresIn: '8h' })
    return res.json({ user, token })
  }

  return res.status(401).json({ error: 'Credenciales inválidas' })
})

module.exports = router

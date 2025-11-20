const jwt = require('jsonwebtoken')

const SECRET = process.env.JWT_SECRET || 'dev-secret-changeme'

// Middleware: allow GET requests without auth; require valid Bearer token for non-GET
function authMiddleware(req, res, next) {
  // Allow public login route
  if (req.path === '/login') return next()

  // Allow read-only GETs
  if (req.method === 'GET') return next()

  const auth = req.headers['authorization'] || ''
  if (!auth.startsWith('Bearer ')) return res.status(401).json({ error: 'No autorizado', mensaje: 'Token faltante' })

  const token = auth.slice(7)
  try {
    const payload = jwt.verify(token, SECRET)
    req.user = payload
    return next()
  } catch (err) {
    return res.status(401).json({ error: 'No autorizado', mensaje: 'Token inválido' })
  }
}

module.exports = { authMiddleware, SECRET }

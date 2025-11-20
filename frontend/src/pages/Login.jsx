import React, { useState } from 'react'
import { authAPI } from '../api'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    setError(null)
    authAPI.login(username, password)
      .then((body) => {
        if (!body || body.error) {
          setError(body && body.error ? body.error : 'Error de autenticación')
          return
        }
        try { localStorage.setItem('token', body.token) } catch (e) {}
        onLogin(body.user)
      })
      .catch(() => setError('Error de red'))
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={submit}>
        <h2>Iniciar sesión</h2>
        <label>Usuario
          <input value={username} onChange={e => setUsername(e.target.value)} required />
        </label>

        <label>Contraseña
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </label>

        {error && <div className="error">{error}</div>}

        <div className="form-actions">
          <button type="submit">Entrar</button>
        </div>

        <p className="login-hint">Usa usuario <strong>admin</strong> y contraseña <strong>admin123</strong></p>
      </form>
    </div>
  )
}

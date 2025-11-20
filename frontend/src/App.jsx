import React, { useState, useEffect } from 'react'
import Productos from './pages/Productos'
import Categorias from './pages/Categorias'
import Proveedores from './pages/Proveedores'
import Clientes from './pages/Clientes'
import Ventas from './pages/Ventas'
import Compras from './pages/Compras'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'

const PAGES = {
  dashboard: { label: 'Dashboard', comp: <Dashboard /> },
  productos: { label: 'Productos', comp: <Productos /> },
  categorias: { label: 'Categorías', comp: <Categorias /> },
  proveedores: { label: 'Proveedores', comp: <Proveedores /> },
  clientes: { label: 'Clientes', comp: <Clientes /> },
  ventas: { label: 'Ventas', comp: <Ventas /> },
  compras: { label: 'Compras', comp: <Compras /> }
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [user, setUser] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user')
      if (raw) setUser(JSON.parse(raw))
    } catch (e) { /* ignore */ }
  }, [])

  const handleLogin = (u) => {
    setUser(u)
    try { localStorage.setItem('user', JSON.stringify(u)) } catch (e) {}
  }

  const handleLogout = () => {
    setUser(null)
    try { localStorage.removeItem('user') } catch (e) {}
    try { localStorage.removeItem('token') } catch (e) {}
  }

  // if not authenticated show login page
  if (!user) return <Login onLogin={handleLogin} />

  return (
    <div className="app layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">📚</div>
          <div className="title">Sistema de Gestión</div>
          <div className="subtitle">Útiles Escolares & Oficina</div>
        </div>

        <nav className="menu">
          {Object.entries(PAGES).map(([key, p]) => (
            <button key={key} className={page === key ? 'active' : ''} onClick={() => setPage(key)}>{p.label}</button>
          ))}
        </nav>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <h1>Librería Bazar Ali</h1>
          <div className="user">
            {user && user.username}
            <button onClick={handleLogout} style={{marginLeft:12}}>Cerrar sesión</button>
          </div>
        </header>

        <main className="main">
          {PAGES[page].comp}
        </main>
      </div>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import { comprasAPI } from '../api'
import CompraForm from '../components/CompraForm'

export default function Compras() {
  const [compras, setCompras] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [creating, setCreating] = useState(false)

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await comprasAPI.list()
      setCompras(res.data || [])
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const handleCreate = async (data) => { await comprasAPI.create(data); setCreating(false); fetch() }
  const handleCancel = async (id) => { if (!confirm('¿Cancelar compra? Esto ajustará el stock.')) return; await comprasAPI.cancel(id); fetch() }

  return (
    <div className="compras-page">
      <div className="productos-header">
        <h2>Compras</h2>
        <button onClick={() => setCreating(true)}>Nueva compra</button>
      </div>

      {creating && (
        <section className="form-section">
          <h3>Nueva Compra</h3>
          <CompraForm onCancel={() => setCreating(false)} onSubmit={handleCreate} />
        </section>
      )}

      <section>
        {loading ? <p>Cargando...</p> : error ? <p className="error">{error}</p> : (
          <table className="productos-table">
            <thead>
              <tr><th>ID</th><th>Proveedor</th><th>Total</th><th>Fecha</th><th>Estado</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {compras.map(c => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.proveedor}</td>
                  <td>{c.total}</td>
                  <td>{c.fecha}</td>
                  <td>{c.estado}</td>
                  <td>{c.estado !== 'cancelada' && <button onClick={() => handleCancel(c.id)}>Cancelar</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}

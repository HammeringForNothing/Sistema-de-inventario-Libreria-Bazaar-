import React, { useEffect, useState } from 'react'
import { ventasAPI } from '../api'
import VentaForm from '../components/VentaForm'

export default function Ventas() {
  const [ventas, setVentas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [creating, setCreating] = useState(false)

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await ventasAPI.list()
      setVentas(res.data || [])
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const handleCreate = async (data) => { await ventasAPI.create(data); setCreating(false); fetch() }
  const handleCancel = async (id) => { if (!confirm('¿Cancelar venta? Esto restaurará el stock.')) return; await ventasAPI.cancel(id); fetch() }

  return (
    <div className="ventas-page">
      <div className="productos-header">
        <h2>Ventas</h2>
        <button onClick={() => setCreating(true)}>Nueva venta</button>
      </div>

      {creating && (
        <section className="form-section">
          <h3>Nueva Venta</h3>
          <VentaForm onCancel={() => setCreating(false)} onSubmit={handleCreate} />
        </section>
      )}

      <section>
        {loading ? <p>Cargando...</p> : error ? <p className="error">{error}</p> : (
          <table className="productos-table">
            <thead>
              <tr><th>ID</th><th>Cliente</th><th>Total</th><th>Fecha</th><th>Estado</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {ventas.map(v => (
                <tr key={v.id}>
                  <td>{v.id}</td>
                  <td>{v.cliente}</td>
                  <td>{v.total}</td>
                  <td>{v.fecha}</td>
                  <td>{v.estado}</td>
                  <td>{v.estado !== 'cancelada' && <button onClick={() => handleCancel(v.id)}>Cancelar</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}

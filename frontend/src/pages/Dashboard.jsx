import React, { useEffect, useState } from 'react'
import { reportesAPI, ventasAPI } from '../api'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [ventas, setVentas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    Promise.all([reportesAPI.estadisticas(), ventasAPI.list()])
      .then(([rStats, rVentas]) => {
        setStats(rStats && rStats.data ? rStats.data : rStats)
        setVentas(rVentas && rVentas.data ? (Array.isArray(rVentas.data) ? rVentas.data.slice(0,5) : []) : [])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="dashboard-page">
      <div className="dashboard-cards">
        <div className="card">
          <div className="card-title">Ventas de Hoy</div>
          <div className="card-value">S/.{stats && typeof stats.montoVentasHoy === 'number' ? stats.montoVentasHoy.toFixed(2) : '0.00'}</div>
          <div className="card-sub">{stats && typeof stats.ventasHoy !== 'undefined' ? `${stats.ventasHoy} transacciones` : '0 transacciones'}</div>
        </div>

        <div className="card">
          <div className="card-title">Ventas del Mes</div>
          <div className="card-value">S/.0.00</div>
          <div className="card-sub">0 transacciones</div>
        </div>

        <div className="card">
          <div className="card-title">Productos en Stock</div>
          <div className="card-value">{stats && typeof stats.totalProductos !== 'undefined' ? stats.totalProductos : 0}</div>
          <div className="card-sub">Valor S/.0.00</div>
        </div>

        <div className="card danger">
          <div className="card-title">Stock Bajo</div>
          <div className="card-value">{stats && typeof stats.stockBajo !== 'undefined' ? stats.stockBajo : 0}</div>
          <div className="card-sub">Requieren atención</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="recent-sales card-panel">
          <h3>Ventas Recientes</h3>
          {loading ? <p>Cargando...</p> : ventas.length === 0 ? <div className="empty">No hay ventas registradas</div> : (
            <table className="small-table">
              <thead><tr><th>ID</th><th>Cliente</th><th>Total</th><th>Fecha</th></tr></thead>
              <tbody>
                {ventas.map(v => (
                  <tr key={v.id}><td>{v.id}</td><td>{v.cliente || v.cliente_nombre || '-'}</td><td>{v.total}</td><td>{v.fecha ? new Date(v.fecha).toLocaleString() : '-'}</td></tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <aside className="quick-actions card-panel">
          <h3>Acciones Rápidas</h3>
          <ul className="actions-list">
            <li><button>Nueva Venta</button></li>
            <li><button>Agregar Producto</button></li>
            <li><button>Registrar Compra</button></li>
            <li><button>Ver Reportes</button></li>
          </ul>
        </aside>
      </div>
    </div>
  )
}

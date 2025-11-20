import React, { useEffect, useState } from 'react'
import { proveedoresAPI } from '../api'
import ProveedorForm from '../components/ProveedorForm'

export default function Proveedores() {
  const [proveedores, setProveedores] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await proveedoresAPI.list()
      setProveedores(res.data || [])
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const handleCreate = async (data) => { await proveedoresAPI.create(data); fetch() }
  const handleUpdate = async (id, data) => { await proveedoresAPI.update(id, data); setEditing(null); fetch() }
  const handleDelete = async (id) => { if (!confirm('¿Eliminar proveedor?')) return; await proveedoresAPI.remove(id); fetch() }

  return (
    <div className="proveedores-page">
      <div className="productos-header">
        <h2>Proveedores</h2>
        <button onClick={() => setEditing({})}>Nuevo proveedor</button>
      </div>

      {editing && (
        <section className="form-section">
          <h3>{editing.id ? 'Editar Proveedor' : 'Nuevo Proveedor'}</h3>
          <ProveedorForm initial={editing} onCancel={() => setEditing(null)} onSubmit={(d) => editing.id ? handleUpdate(editing.id, d) : (handleCreate(d), setEditing(null))} />
        </section>
      )}

      <section>
        {loading ? <p>Cargando...</p> : error ? <p className="error">{error}</p> : (
          <ul>
            {proveedores.map(p => (
              <li key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>{p.nombre} {p.telefono ? `- ${p.telefono}` : ''}</span>
                <span>
                  <button onClick={() => setEditing(p)} style={{ marginRight: 6 }}>Editar</button>
                  <button onClick={() => handleDelete(p.id)}>Eliminar</button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

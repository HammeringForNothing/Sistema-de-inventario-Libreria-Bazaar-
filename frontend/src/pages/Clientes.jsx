import React, { useEffect, useState } from 'react'
import { clientesAPI } from '../api'
import ClienteForm from '../components/ClienteForm'

export default function Clientes() {
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await clientesAPI.list()
      setClientes(res.data || [])
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const handleCreate = async (data) => { await clientesAPI.create(data); fetch() }
  const handleUpdate = async (id, data) => { await clientesAPI.update(id, data); setEditing(null); fetch() }
  const handleDelete = async (id) => { if (!confirm('¿Eliminar cliente?')) return; await clientesAPI.remove(id); fetch() }

  return (
    <div className="clientes-page">
      <div className="productos-header">
        <h2>Clientes</h2>
        <button onClick={() => setEditing({})}>Nuevo cliente</button>
      </div>

      {editing && (
        <section className="form-section">
          <h3>{editing.id ? 'Editar Cliente' : 'Nuevo Cliente'}</h3>
          <ClienteForm initial={editing} onCancel={() => setEditing(null)} onSubmit={(d) => editing.id ? handleUpdate(editing.id, d) : (handleCreate(d), setEditing(null))} />
        </section>
      )}

      <section>
        {loading ? <p>Cargando...</p> : error ? <p className="error">{error}</p> : (
          <ul>
            {clientes.map(c => (
              <li key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>{c.nombre} {c.correo ? `- ${c.correo}` : ''}</span>
                <span>
                  <button onClick={() => setEditing(c)} style={{ marginRight: 6 }}>Editar</button>
                  <button onClick={() => handleDelete(c.id)}>Eliminar</button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import { categoriasAPI } from '../api'
import CategoriaForm from '../components/CategoriaForm'

export default function Categorias() {
  const [categorias, setCategorias] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [actionLoading, setActionLoading] = useState(false)

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await categoriasAPI.list()
      setCategorias(res.data || [])
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const handleCreate = async (data) => {
    setActionLoading(true)
    try {
      await categoriasAPI.create(data)
      await fetch()
    } catch (err) {
      setError(err.message)
    } finally {
      setActionLoading(false)
    }
  }

  const handleUpdate = async (id, data) => {
    setActionLoading(true)
    try {
      await categoriasAPI.update(id, data)
      setEditing(null)
      await fetch()
    } catch (err) {
      setError(err.message)
    } finally { setActionLoading(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta categoría? Esta acción no se puede deshacer.')) return
    setActionLoading(true)
    try {
      await categoriasAPI.remove(id)
      await fetch()
    } catch (err) {
      setError(err.message)
    } finally { setActionLoading(false) }
  }

  return (
    <div className="categorias-page">
      <div className="productos-header">
        <h2>Categorías</h2>
        <button onClick={() => setEditing({})}>Nueva categoría</button>
      </div>

      {editing && (
        <section className="form-section">
          <h3>{editing && editing.id ? 'Editar Categoría' : 'Nueva Categoría'}</h3>
          <CategoriaForm
            initial={editing}
            onCancel={() => setEditing(null)}
            onSubmit={(d) => { if (editing && editing.id) handleUpdate(editing.id, d); else handleCreate(d); setEditing(null) }}
          />
        </section>
      )}

      <section>
        {loading ? <p>Cargando...</p> : error ? <p className="error">{error}</p> : (
          <table className="productos-table">
            <thead>
              <tr><th>Nombre</th><th style={{width:150}}>Acciones</th></tr>
            </thead>
            <tbody>
              {categorias.map(c => (
                <tr key={c.id}>
                  <td>{c.nombre}</td>
                  <td>
                    <button onClick={() => setEditing(c)} style={{marginRight:8}} disabled={actionLoading}>Editar</button>
                    <button onClick={() => handleDelete(c.id)} disabled={actionLoading}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}

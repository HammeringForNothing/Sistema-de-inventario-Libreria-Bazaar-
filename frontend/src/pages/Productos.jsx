import React, { useEffect, useState } from 'react'
import { productosAPI } from '../api'
import ProductoForm from '../components/ProductoForm'

export default function Productos() {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)

  const fetchProductos = async () => {
    setLoading(true)
    try {
      const res = await productosAPI.list()
      if (res && res.success !== false) {
        setProductos(res.data || [])
      } else {
        setError(res.error || 'Error al obtener productos')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProductos() }, [])

  const handleCreate = async (data) => {
    await productosAPI.create(data)
    fetchProductos()
  }

  const handleUpdate = async (id, data) => {
    await productosAPI.update(id, data)
    setEditing(null)
    fetchProductos()
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar producto?')) return
    await productosAPI.remove(id)
    fetchProductos()
  }

  return (
    <div className="productos-page">
      <div className="productos-header">
        <h2>Productos</h2>
        <button onClick={() => setEditing({})}>Nuevo producto</button>
      </div>

      {editing && (
        <section className="form-section">
          <h3>{editing.id ? 'Editar Producto' : 'Nuevo Producto'}</h3>
          <ProductoForm initial={editing} onCancel={() => setEditing(null)} onSubmit={(data) => editing.id ? handleUpdate(editing.id, data) : handleCreate(data)} />
        </section>
      )}

      <section>
        {loading ? <p>Cargando...</p> : error ? <p className="error">{error}</p> : (
          <table className="productos-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Categoría</th>
                <th>Proveedor</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map(p => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.precio_venta}</td>
                  <td>{p.stock}</td>
                  <td>{p.categoria}</td>
                  <td>{p.proveedor}</td>
                  <td>
                    <button onClick={() => setEditing(p)}>Editar</button>
                    <button onClick={() => handleDelete(p.id)}>Eliminar</button>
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

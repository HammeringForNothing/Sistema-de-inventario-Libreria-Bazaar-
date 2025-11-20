import React, { useState, useEffect } from 'react'
import { productosAPI, proveedoresAPI } from '../api'

export default function CompraForm({ initial = {}, onSubmit, onCancel }) {
  const [proveedores, setProveedores] = useState([])
  const [productos, setProductos] = useState([])
  const [proveedorId, setProveedorId] = useState(initial.proveedor_id || '')
  const [detalles, setDetalles] = useState(initial.detalles || [{ producto_id: '', cantidad: 1, precio_unitario: 0 }])

  useEffect(() => {
    proveedoresAPI.list().then(r => setProveedores(r.data || []))
    productosAPI.list().then(r => setProductos(r.data || []))
  }, [])

  const addLinea = () => setDetalles(prev => [...prev, { producto_id: '', cantidad: 1, precio_unitario: 0 }])
  const removeLinea = (idx) => setDetalles(prev => prev.filter((_, i) => i !== idx))

  const updateLinea = (idx, key, value) => {
    setDetalles(prev => prev.map((l, i) => i === idx ? { ...l, [key]: value } : l))
    if (key === 'producto_id') {
      const prod = productos.find(p => String(p.id) === String(value))
      if (prod) updateLinea(idx, 'precio_unitario', prod.precio_compra || 0)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const payload = {
      proveedor_id: proveedorId || null,
      detalles: detalles.map(d => ({ producto_id: parseInt(d.producto_id, 10), cantidad: parseInt(d.cantidad, 10), precio_unitario: parseFloat(d.precio_unitario) }))
    }
    onSubmit(payload)
  }

  return (
    <form className="compra-form" onSubmit={submit}>
      <label>Proveedor
        <select value={proveedorId} onChange={e => setProveedorId(e.target.value)}>
          <option value="">-- Seleccionar --</option>
          {proveedores.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
        </select>
      </label>

      <div className="detalles">
        {detalles.map((d, idx) => (
          <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 6, alignItems: 'center' }}>
            <select value={d.producto_id} onChange={e => updateLinea(idx, 'producto_id', e.target.value)} required>
              <option value="">-- Producto --</option>
              {productos.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
            </select>
            <input type="number" min="1" value={d.cantidad} onChange={e => updateLinea(idx, 'cantidad', e.target.value)} />
            <input type="number" step="0.01" value={d.precio_unitario} onChange={e => updateLinea(idx, 'precio_unitario', e.target.value)} />
            <button type="button" onClick={() => removeLinea(idx)}>Eliminar</button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 8 }}>
        <button type="button" onClick={addLinea} style={{ marginRight: 8 }}>Añadir línea</button>
        <button type="submit">Guardar Compra</button>
        <button type="button" onClick={onCancel} style={{ marginLeft: 8 }}>Cancelar</button>
      </div>
    </form>
  )
}

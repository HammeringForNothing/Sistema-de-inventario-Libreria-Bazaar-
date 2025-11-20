import React, { useState, useEffect } from 'react'
import { productosAPI, clientesAPI } from '../api'

export default function VentaForm({ initial = {}, onSubmit, onCancel }) {
  const [clientes, setClientes] = useState([])
  const [productos, setProductos] = useState([])
  const [clienteId, setClienteId] = useState(initial.cliente_id || '')
  const [detalles, setDetalles] = useState(initial.detalles || [{ producto_id: '', cantidad: 1, precio_unitario: 0 }])

  useEffect(() => {
    clientesAPI.list().then(r => setClientes(r.data || []))
    productosAPI.list().then(r => setProductos(r.data || []))
  }, [])

  const addLinea = () => setDetalles(prev => [...prev, { producto_id: '', cantidad: 1, precio_unitario: 0 }])
  const removeLinea = (idx) => setDetalles(prev => prev.filter((_, i) => i !== idx))

  const updateLinea = (idx, key, value) => {
    setDetalles(prev => prev.map((l, i) => i === idx ? { ...l, [key]: value } : l))
    // si cambia producto_id, intentar setear precio por defecto
    if (key === 'producto_id') {
      const prod = productos.find(p => String(p.id) === String(value))
      if (prod) updateLinea(idx, 'precio_unitario', prod.precio_venta || 0)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const payload = {
      cliente_id: clienteId || null,
      detalles: detalles.map(d => ({ producto_id: parseInt(d.producto_id, 10), cantidad: parseInt(d.cantidad, 10), precio_unitario: parseFloat(d.precio_unitario) }))
    }
    onSubmit(payload)
  }

  return (
    <form className="venta-form" onSubmit={submit}>
      <label>Cliente
        <select value={clienteId} onChange={e => setClienteId(e.target.value)}>
          <option value="">-- Seleccionar --</option>
          {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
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
        <button type="submit">Guardar Venta</button>
        <button type="button" onClick={onCancel} style={{ marginLeft: 8 }}>Cancelar</button>
      </div>
    </form>
  )
}

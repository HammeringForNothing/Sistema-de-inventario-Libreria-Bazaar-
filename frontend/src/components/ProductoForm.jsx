import React, { useState, useEffect } from 'react'

export default function ProductoForm({ initial = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    precio_venta: '',
    precio_compra: '',
    stock: 0,
    stock_minimo: 0,
    categoria_id: '',
    proveedor_id: '',
    fecha_caducidad: '',
    codigo_barras: ''
  })

  useEffect(() => {
    if (initial && Object.keys(initial).length) {
      setForm({
        nombre: initial.nombre || '',
        descripcion: initial.descripcion || '',
        precio_venta: initial.precio_venta || '',
        precio_compra: initial.precio_compra || '',
        stock: initial.stock || 0,
        stock_minimo: initial.stock_minimo || 0,
        categoria_id: initial.categoria_id || '',
        proveedor_id: initial.proveedor_id || '',
        fecha_caducidad: initial.fecha_caducidad || '',
        codigo_barras: initial.codigo_barras || ''
      })
    }
  }, [initial])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const submit = (e) => {
    e.preventDefault()
    // Convertir campos numéricos
    const payload = {
      ...form,
      precio_venta: parseFloat(form.precio_venta) || 0,
      precio_compra: parseFloat(form.precio_compra) || 0,
      stock: parseInt(form.stock, 10) || 0,
      stock_minimo: parseInt(form.stock_minimo, 10) || 0,
      categoria_id: form.categoria_id ? parseInt(form.categoria_id, 10) : null,
      proveedor_id: form.proveedor_id ? parseInt(form.proveedor_id, 10) : null
    }
    onSubmit(payload)
  }

  return (
    <form className="producto-form" onSubmit={submit}>
      <label>Nombre
        <input name="nombre" value={form.nombre} onChange={handleChange} required />
      </label>

      <label>Descripción
        <input name="descripcion" value={form.descripcion} onChange={handleChange} />
      </label>

      <label>Precio Venta
        <input name="precio_venta" value={form.precio_venta} onChange={handleChange} type="number" step="0.01" required />
      </label>

      <label>Precio Compra
        <input name="precio_compra" value={form.precio_compra} onChange={handleChange} type="number" step="0.01" required />
      </label>

      <label>Stock
        <input name="stock" value={form.stock} onChange={handleChange} type="number" />
      </label>

      <label>Stock mínimo
        <input name="stock_minimo" value={form.stock_minimo} onChange={handleChange} type="number" />
      </label>

      <label>Fecha caducidad
        <input name="fecha_caducidad" value={form.fecha_caducidad} onChange={handleChange} type="date" />
      </label>

      <label>Código barras
        <input name="codigo_barras" value={form.codigo_barras} onChange={handleChange} />
      </label>

      <div className="form-actions">
        <button type="submit">Guardar</button>
        <button type="button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  )
}

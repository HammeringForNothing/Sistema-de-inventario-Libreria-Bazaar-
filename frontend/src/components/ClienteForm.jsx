import React, { useState, useEffect } from 'react'

export default function ClienteForm({ initial = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({ nombre: '', telefono: '', correo: '' })

  useEffect(() => {
    if (initial && Object.keys(initial).length) setForm({ nombre: initial.nombre || '', telefono: initial.telefono || '', correo: initial.correo || '' })
  }, [initial])

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = (e) => { e.preventDefault(); onSubmit(form) }

  return (
    <form className="cliente-form" onSubmit={submit}>
      <label>Nombre
        <input name="nombre" value={form.nombre} onChange={handleChange} required />
      </label>
      <label>Teléfono
        <input name="telefono" value={form.telefono} onChange={handleChange} />
      </label>
      <label>Correo
        <input name="correo" value={form.correo} onChange={handleChange} />
      </label>
      <div className="form-actions">
        <button type="submit">Guardar</button>
        <button type="button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  )
}

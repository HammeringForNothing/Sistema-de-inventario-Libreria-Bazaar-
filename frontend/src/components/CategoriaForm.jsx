import React, { useState, useEffect } from 'react'

export default function CategoriaForm({ initial = {}, onSubmit, onCancel }) {
  const [nombre, setNombre] = useState('')

  useEffect(() => { if (initial && initial.nombre) setNombre(initial.nombre) }, [initial])

  const submit = (e) => {
    e.preventDefault()
    onSubmit({ nombre })
  }

  return (
    <form className="categoria-form" onSubmit={submit}>
      <label>Nombre
        <input value={nombre} onChange={e => setNombre(e.target.value)} required />
      </label>
      <div className="form-actions">
        <button type="submit">Guardar</button>
        <button type="button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  )
}

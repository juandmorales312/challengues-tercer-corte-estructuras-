import React, { useState } from 'react'

export default function CityForm ({ onAdd }) {
  const [name, setName] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const n = name.trim()
    if (!n) return
    try {
      onAdd(n)
      setName('')
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Nombre de la ciudad</label>
      <input placeholder="Ej: Cali" value={name} onChange={e => setName(e.target.value)} />
      <button type="submit">Agregar ciudad</button>
    </form>
  )
}
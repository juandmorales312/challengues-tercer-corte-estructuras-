import React, { useMemo, useState } from 'react'

export default function PersonForm ({ cities, onAdd }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [cityId, setCityId] = useState('')

  const canSubmit = useMemo(() => {
    return name.trim() && /^\d+$/.test(age) && cityId
  }, [name, age, cityId])

  const submit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    try {
      onAdd({ name, age: Number(age), cityId })
      setName(''); setAge(''); setCityId('')
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <form onSubmit={submit}>
      <div className="row">
        <div>
          <label>Nombre</label>
          <input placeholder="Ej: Ana" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div>
          <label>Edad</label>
          <input placeholder="Ej: 21" value={age} onChange={e => setAge(e.target.value)} />
        </div>
      </div>
      <label>Ciudad</label>
      <select value={cityId} onChange={e => setCityId(e.target.value)}>
        <option value="">Selecciona una ciudad…</option>
        {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <button type="submit" disabled={!canSubmit}>Agregar persona</button>
    </form>
  )
}
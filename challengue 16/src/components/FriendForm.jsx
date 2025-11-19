import React, { useMemo, useState } from 'react'

export default function FriendForm ({ people, onLink }) {
  const [a, setA] = useState('')
  const [b, setB] = useState('')

  const canSubmit = useMemo(() => a && b, [a,b])

  const submit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    try {
      onLink([a,b])
      setA(''); setB('')
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Selecciona dos personas</label>
      <div className="row">
        <select value={a} onChange={e => setA(e.target.value)}>
          <option value="">Persona A…</option>
          {people.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <select value={b} onChange={e => setB(e.target.value)}>
          <option value="">Persona B…</option>
          {people.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>
      <button type="submit" disabled={!canSubmit}>Conectar amistad</button>
    </form>
  )
}
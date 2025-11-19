import React, { useMemo } from 'react'

export default function ResidentsByCity ({ cities, people, selectedCityId, onChangeCity }) {
  const residents = useMemo(() => {
    if (!selectedCityId) return []
    return people.filter(p => p.cityId === selectedCityId)
  }, [people, selectedCityId])

  return (
    <div>
      <label>Ciudad</label>
      <select value={selectedCityId} onChange={e => onChangeCity(e.target.value)}>
        <option value="">— Selecciona —</option>
        {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>

      <table className="table">
        <thead><tr><th>Nombre</th><th>Edad</th></tr></thead>
        <tbody>
          {residents.map(p => (
            <tr key={p.id}><td>{p.name}</td><td>{p.age}</td></tr>
          ))}
          {selectedCityId && residents.length === 0 && (
            <tr><td colSpan="2">No hay residentes en esta ciudad.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
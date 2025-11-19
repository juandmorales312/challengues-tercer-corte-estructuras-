import React, { useEffect, useMemo, useState } from 'react'
import { Graph } from 'react-d3-graph'
import CityForm from './components/CityForm.jsx'
import PersonForm from './components/PersonForm.jsx'
import FriendForm from './components/FriendForm.jsx'
import ResidentsByCity from './components/ResidentsByCity.jsx'

// --- Storage helpers ---
const LS_KEY = 'challenge16.state.v1'
const loadState = () => {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}
const saveState = (state) => {
  localStorage.setItem(LS_KEY, JSON.stringify(state))
}

// --- Types ---
// City: { id: string, name: string }
// Person: { id: string, name: string, age: number, cityId: string }
// Friend edges: [personId, personId]

const seed = {
  cities: [
    { id: 'cali', name: 'Cali' },
    { id: 'bogota', name: 'Bogotá' },
    { id: 'medellin', name: 'Medellín' },
  ],
  people: [
    { id: 'ana', name: 'Ana', age: 20, cityId: 'cali' },
    { id: 'juan', name: 'Juan', age: 22, cityId: 'bogota' },
    { id: 'luisa', name: 'Luisa', age: 19, cityId: 'cali' },
    { id: 'mario', name: 'Mario', age: 23, cityId: 'medellin' },
  ],
  friends: [
    ['ana','juan'],
    ['ana','luisa'],
    ['juan','mario']
  ]
}

export default function App () {
  const persisted = loadState()
  const [cities, setCities] = useState(persisted?.cities ?? seed.cities)
  const [people, setPeople] = useState(persisted?.people ?? seed.people)
  const [friends, setFriends] = useState(persisted?.friends ?? seed.friends)
  const [selectedCityId, setSelectedCityId] = useState('')

  useEffect(() => { saveState({ cities, people, friends }) }, [cities, people, friends])

  // Build graph for react-d3-graph
  
  const graphData = useMemo(() => {
    const nodes = [
      ...cities.map(c => ({
        id: c.id,
        name: c.name,
        type: 'city',
        label: `🏙️ ${c.name}`,
        color: '#5ac8fa',
        symbolType: 'square'
      })),
      ...people.map(p => ({
        id: p.id,
        name: p.name,
        type: 'person',
        label: `${p.name} (${p.age})`,
        color: '#a78bfa',
        symbolType: 'circle'
      })),
    ]
    const links = [
      // person -> city
      ...people.map(p => ({ source: p.id, target: p.cityId, label: 'lives in' })),
      // friend edges (single link; graph is set to undirected via config)
      ...friends.map(([a,b]) => ({ source: a, target: b, label: 'friend' })),
    ]
    return { nodes, links }
  }, [cities, people, friends])

  const config = useMemo(() => ({
    directed: false,
    nodeHighlightBehavior: true,
    height: 650,
    width: 950,
    automaticRearrangeAfterDropNode: true,
    collapsible: false,
    node: {
      color: '#55b6ff',
      fontColor: '#e6efff',
      size: 500,
      highlightStrokeColor: '#9a6bff',
      labelProperty: 'label',
    },
    link: {
      highlightColor: '#9a6bff'
    },
    d3: { gravity: -300 }
  }), [])

  // Actions
  const addCity = (name) => {
    const id = name.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'-')
    if (cities.some(c => c.id === id)) throw new Error('La ciudad ya existe.')
    const city = { id, name: name.trim() }
    setCities(prev => [...prev, city])
  }

  const addPerson = ({ name, age, cityId }) => {
    const id = name.trim().toLowerCase().replace(/\s+/g,'-')
    if (people.some(p => p.id === id)) throw new Error('La persona ya existe (id duplicado por nombre).')
    const person = { id, name: name.trim(), age: Number(age), cityId }
    setPeople(prev => [...prev, person])
  }

  const addFriendship = ([a,b]) => {
    if (a === b) throw new Error('No puedes ser amigo de ti mismo.')
    const exists = friends.some(([x,y]) => (x===a && y===b) || (x===b && y===a))
    if (exists) throw new Error('Esa amistad ya existe.')
    setFriends(prev => [...prev, [a,b]])
  }

  const peopleByCity = (cityId) => people.filter(p => p.cityId === cityId)

  const resetAll = () => {
    setCities(seed.cities)
    setPeople(seed.people)
    setFriends(seed.friends)
    localStorage.removeItem(LS_KEY)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Challenge 16 — <span className="badge">Friends & Cities Graph</span></h1>
        <div className="footer">
          Guardado automático en <span className="kbd">localStorage</span> · Datos de ejemplo incluidos
        </div>
      </header>

      <aside className="sidebar">
        <div className="section">
          <h3>1) Crear Ciudad</h3>
          <CityForm onAdd={addCity} />
        </div>

        <div className="section">
          <h3>2) Crear Persona</h3>
          <PersonForm cities={cities} onAdd={addPerson} />
        </div>

        <div className="section">
          <h3>3) Conectar Amistad</h3>
          <FriendForm people={people} onLink={addFriendship} />
        </div>

        <div className="section">
          <h3>4) Personas por Ciudad</h3>
          <ResidentsByCity
            cities={cities}
            people={people}
            selectedCityId={selectedCityId}
            onChangeCity={setSelectedCityId}
          />
        </div>

        <button onClick={resetAll} title="Restaurar los datos de ejemplo">
          Restaurar datos de ejemplo
        </button>
      </aside>

      <main className="panel">
        <h2>Visualización del Grafo (react-d3-graph)</h2>
        <p>Los nodos <b>👤 Personas</b> se conectan a su <b>🏙️ Ciudad</b> y entre sí mediante aristas de amistad.</p>
        <Graph id="friends-cities-graph" data={graphData} config={config} />
      </main>
    </div>
  )
}
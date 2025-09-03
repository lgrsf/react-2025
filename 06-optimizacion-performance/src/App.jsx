import React, { useMemo, useState, useCallback, Suspense } from 'react'

const Heavy = React.lazy(() => import('./Heavy.jsx'))

function generate(n=2000) {
  return Array.from({length:n}, (_,i) => ({ id: i+1, name: `Item ${i+1}`}))
}

export default function App() {
  const [q, setQ] = useState('')
  const [showHeavy, setShowHeavy] = useState(false)
  const items = useMemo(() => generate(), [])
  const filtered = useMemo(() => items.filter(it => it.name.toLowerCase().includes(q.toLowerCase())), [items, q])
  const onChange = useCallback((e) => setQ(e.target.value), [])

  return (
    <main style={{fontFamily:'system-ui, -apple-system, Segoe UI, Roboto', padding: 24}}>
      <h1>Optimización</h1>
      <input placeholder="Buscar..." value={q} onChange={onChange} />
      <p>Mostrando {filtered.length} resultados</p>
      <ul>
        {filtered.slice(0,100).map(it => <li key={it.id}>{it.name}</li>)}
      </ul>
      <button onClick={() => setShowHeavy(s => !s)}>
        {showHeavy ? 'Ocultar' : 'Cargar componente pesado'}
      </button>
      <Suspense fallback={<p>Cargando componente pesado...</p>}>
        {showHeavy && <Heavy />}
      </Suspense>
    </main>
  )
}

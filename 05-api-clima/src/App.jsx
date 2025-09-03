import React, { useState } from 'react'

export default function App() {
  const [q, setQ] = useState('Rosario')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function fetchWeather() {
    try {
      setError(null); setLoading(true); setData(null)
      const key = import.meta.env.VITE_OW_KEY
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&appid=${key}&units=metric&lang=es`
      const res = await fetch(url)
      if (!res.ok) throw new Error('Ciudad no encontrada')
      const json = await res.json()
      setData(json)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{fontFamily:'system-ui, -apple-system, Segoe UI, Roboto', padding: 24}}>
      <h1>Clima</h1>
      <div style={{display:'flex', gap:8}}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Ciudad" />
        <button onClick={fetchWeather}>Buscar</button>
      </div>
      {loading && <p>Cargando...</p>}
      {error && <p style={{color:'crimson'}}>{error}</p>}
      {data && (
        <article style={{marginTop:16}}>
          <h2>{data.name}, {data.sys?.country}</h2>
          <p>Temp: {Math.round(data.main?.temp)}°C — {data.weather?.[0]?.description}</p>
        </article>
      )}
    </main>
  )
}

import React from 'react'
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'

const MOVIES = [
  { id: '1', title: 'El Secreto de sus Ojos', year: 2009 },
  { id: '2', title: 'Relatos Salvajes', year: 2014 },
  { id: '3', title: 'Nueve Reinas', year: 2000 },
]

function Home() {
  return (
    <section>
      <h2>Películas</h2>
      <ul>
        {MOVIES.map(m => (
          <li key={m.id}>
            <Link to={`/movie/${m.id}`}>{m.title} ({m.year})</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function MovieDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const movie = MOVIES.find(m => m.id === id)
  if (!movie) return <p>No encontrada.</p>
  return (
    <section>
      <h2>{movie.title}</h2>
      <p>Año: {movie.year}</p>
      <button onClick={() => nav(-1)}>Volver</button>
    </section>
  )
}

function Contact() {
  return <p>Contacto: hola@example.com</p>
}

function NotFound() {
  return <p>404 - Página no encontrada</p>
}

export default function App() {
  return (
    <main style={{fontFamily:'system-ui, -apple-system, Segoe UI, Roboto', padding: 24}}>
      <h1>Router v6 - Demo</h1>
      <nav style={{display:'flex', gap:12, marginBottom:16}}>
        <a href="/">Home</a>
        <a href="/contact">Contacto</a>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  )
}

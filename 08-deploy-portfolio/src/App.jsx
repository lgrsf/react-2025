import React from 'react'

const projects = [
  { n: '02', name: 'React básico', href: '#' },
  { n: '03', name: 'Router v6', href: '#' },
  { n: '04', name: 'Redux Toolkit - Carrito', href: '#' },
  { n: '05', name: 'API Clima', href: '#' },
  { n: '06', name: 'Optimización', href: '#' },
  { n: '07', name: 'Testing', href: '#' },
]

export default function App() {
  return (
    <main style={{fontFamily:'system-ui, -apple-system, Segoe UI, Roboto', padding: 24}}>
      <header>
        <h1>Portfolio — React 2025</h1>
        <p>Lucas Gallo — Economista & futuro dev full-stack</p>
      </header>
      <section style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:16, marginTop:16}}>
        {projects.map(p => (
          <article key={p.n} style={{border:'1px solid #ddd', borderRadius:12, padding:16}}>
            <h3>{p.n}. {p.name}</h3>
            <p><a href={p.href}>Ver demo</a></p>
          </article>
        ))}
      </section>
    </main>
  )
}

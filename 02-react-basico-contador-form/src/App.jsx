import React, { useEffect, useState } from 'react'

function Contador({ initial = 0, step = 1, min = 0, max = 10 }) {
  const [count, setCount] = useState(initial)
  return (
    <section style={{marginBottom:24}}>
      <h2>Contador</h2>
      <p><strong>{count}</strong></p>
      <button onClick={() => setCount(Math.max(min, count - step))}>-</button>
      <button onClick={() => setCount(Math.min(max, count + step))} style={{marginLeft:8}}>+</button>
    </section>
  )
}

function FormContacto() {
  const [data, setData] = useState(() => {
    try { return JSON.parse(localStorage.getItem('contacto') || '{}') } catch { return {} }
  })
  const [ok, setOk] = useState(false)

  useEffect(() => {
    localStorage.setItem('contacto', JSON.stringify(data))
  }, [data])

  const onSubmit = (e) => {
    e.preventDefault()
    if (!data.nombre || !data.email) return alert('Completá nombre y email')
    setOk(true)
  }

  return (
    <section>
      <h2>Formulario de contacto</h2>
      <form onSubmit={onSubmit}>
        <input placeholder="Nombre" value={data.nombre || ''} onChange={e => setData({...data, nombre: e.target.value})} />
        <input placeholder="Email" type="email" value={data.email || ''} onChange={e => setData({...data, email: e.target.value})} />
        <textarea placeholder="Mensaje" value={data.mensaje || ''} onChange={e => setData({...data, mensaje: e.target.value})} />
        <button>Enviar</button>
      </form>
      {ok && <p>✅ ¡Gracias! Te responderemos pronto.</p>}
      <style>{`
        form { display: grid; gap: 8px; max-width: 420px; }
        input, textarea { padding: 8px; }
      `}</style>
    </section>
  )
}

export default function App() {
  return (
    <main style={{fontFamily:'system-ui, -apple-system, Segoe UI, Roboto', padding: 24}}>
      <h1>React básico</h1>
      <Contador initial={2} min={0} max={9} step={1} />
      <FormContacto />
    </main>
  )
}

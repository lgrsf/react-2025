import React from 'react'
import { Provider, useDispatch, useSelector } from 'react-redux'
import { store, add, remove, inc, dec, clear } from './store.js'

const PRODUCTS = [
  { id: 'p1', name: 'Café', price: 2500 },
  { id: 'p2', name: 'Yerba mate', price: 3800 },
  { id: 'p3', name: 'Dulce de leche', price: 4200 }
]

function Catalog() {
  const dispatch = useDispatch()
  return (
    <section>
      <h2>Catálogo</h2>
      <ul>
        {PRODUCTS.map(p => (
          <li key={p.id} style={{display:'flex', gap:12, alignItems:'center'}}>
            <span>{p.name} — ${p.price}</span>
            <button onClick={() => dispatch(add(p))}>Agregar</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Cart() {
  const items = useSelector(s => s.cart)
  const dispatch = useDispatch()
  const total = items.reduce((acc, it) => acc + it.price * it.qty, 0)
  return (
    <section>
      <h2>Carrito</h2>
      {items.length === 0 ? <p>Vacío</p> : (
        <>
          <ul>
            {items.map(it => (
              <li key={it.id} style={{display:'flex', gap:8, alignItems:'center'}}>
                <strong>{it.name}</strong> — ${it.price} × {it.qty}
                <button onClick={() => dispatch(dec(it.id))}>-</button>
                <button onClick={() => dispatch(inc(it.id))}>+</button>
                <button onClick={() => dispatch(remove(it.id))}>Eliminar</button>
              </li>
            ))}
          </ul>
          <p><strong>Total: ${total}</strong></p>
          <button onClick={() => dispatch(clear())}>Vaciar</button>
        </>
      )}
    </section>
  )
}

function Root() {
  return (
    <main style={{fontFamily:'system-ui, -apple-system, Segoe UI, Roboto', padding: 24}}>
      <h1>Redux Toolkit - Carrito</h1>
      <Catalog />
      <Cart />
    </main>
  )
}

export default function App() {
  return <Provider store={store}><Root /></Provider>
}

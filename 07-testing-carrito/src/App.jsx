import React, { useState } from 'react'

const PRODUCTS = [
  { id: 'p1', name: 'Café', price: 2500 },
  { id: 'p2', name: 'Yerba mate', price: 3800 },
]

export default function App() {
  const [cart, setCart] = useState([])

  function add(p) {
    setCart(cs => {
      const it = cs.find(i => i.id === p.id)
      if (it) return cs.map(i => i.id===p.id? {...i, qty: i.qty+1} : i)
      return [...cs, {...p, qty: 1}]
    })
  }

  function remove(id) {
    setCart(cs => cs.filter(i => i.id !== id))
  }

  const total = cart.reduce((acc, it) => acc + it.price * it.qty, 0)

  return (
    <main>
      <h1>Carrito (tests)</h1>
      <ul>
        {PRODUCTS.map(p => (
          <li key={p.id}>
            {p.name} - ${p.price} <button onClick={() => add(p)}>Agregar</button>
          </li>
        ))}
      </ul>
      <h2>Items</h2>
      <ul aria-label="cart-list">
        {cart.map(it => (
          <li key={it.id}>
            {it.name} x {it.qty} <button onClick={() => remove(it.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
      <p>Total: ${total}</p>
    </main>
  )
}

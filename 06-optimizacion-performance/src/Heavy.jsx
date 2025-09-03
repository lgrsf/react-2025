import React from 'react'

export default function Heavy() {
  const arr = Array.from({length: 100000}, (_,i) => i*i).slice(0,1000)
  return <p>Componente pesado listo. Cálculo: {arr[999]}</p>
}

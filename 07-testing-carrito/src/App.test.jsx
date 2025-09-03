import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import App from './App.jsx'

test('agrega productos al carrito y calcula total', () => {
  render(<App />)
  const addButtons = screen.getAllByText('Agregar')
  fireEvent.click(addButtons[0])
  fireEvent.click(addButtons[0])
  fireEvent.click(addButtons[1])

  expect(screen.getByLabelText('cart-list').children.length).toBe(2)
  expect(screen.getByText(/Total:/).textContent).toContain('8800')
})

test('elimina producto del carrito', () => {
  render(<App />)
  const addButtons = screen.getAllByText('Agregar')
  fireEvent.click(addButtons[0])
  fireEvent.click(addButtons[1])

  const removeButtons = screen.getAllByText('Eliminar')
  fireEvent.click(removeButtons[0])

  expect(screen.getByLabelText('cart-list').children.length).toBe(1)
})

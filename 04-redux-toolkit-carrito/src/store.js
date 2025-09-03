import { configureStore, createSlice } from '@reduxjs/toolkit'

const initial = (() => {
  try { return JSON.parse(localStorage.getItem('cart') || '[]') } catch { return [] }
})()

const cartSlice = createSlice({
  name: 'cart',
  initialState: initial,
  reducers: {
    add(state, action) {
      const item = state.find(i => i.id === action.payload.id)
      if (item) item.qty += 1
      else state.push({ ...action.payload, qty: 1 })
    },
    remove(state, action) {
      return state.filter(i => i.id !== action.payload)
    },
    inc(state, action) {
      const it = state.find(i => i.id === action.payload)
      if (it) it.qty += 1
    },
    dec(state, action) {
      const it = state.find(i => i.id === action.payload)
      if (it && it.qty > 1) it.qty -= 1
    },
    clear() { return [] }
  }
})

export const { add, remove, inc, dec, clear } = cartSlice.actions

export const store = configureStore({
  reducer: { cart: cartSlice.reducer }
})

store.subscribe(() => {
  localStorage.setItem('cart', JSON.stringify(store.getState().cart))
})

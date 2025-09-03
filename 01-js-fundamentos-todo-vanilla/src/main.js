import { store } from './store.js'
import { render } from './ui.js'

const form = document.getElementById('form')
const input = document.getElementById('text')
const list = document.getElementById('list')

store.load()
render(list)

form.addEventListener('submit', (e) => {
  e.preventDefault()
  const text = input.value.trim()
  if (!text) return
  store.state.todos.push({ id: crypto.randomUUID(), text, done: false })
  input.value = ''
  store.save()
  render(list)
})

document.querySelectorAll('button[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    store.state.filter = btn.dataset.filter
    render(list)
  })
})

import { store } from './store.js'

export function render(listEl) {
  listEl.innerHTML = ''
  const todos = store.state.todos.filter(t => {
    if (store.state.filter === 'active') return !t.done
    if (store.state.filter === 'completed') return t.done
    return true
  })
  for (const t of todos) {
    const li = document.createElement('li')
    li.className = 'todo'
    const cb = document.createElement('input')
    cb.type = 'checkbox'
    cb.checked = t.done
    cb.addEventListener('change', () => {
      t.done = !t.done
      store.save()
      render(listEl)
    })
    const span = document.createElement('span')
    span.textContent = t.text
    if (t.done) span.className = 'done'
    const del = document.createElement('button')
    del.textContent = '🗑️'
    del.title = 'Eliminar'
    del.addEventListener('click', () => {
      store.state.todos = store.state.todos.filter(x => x.id !== t.id)
      store.save()
      render(listEl)
    })
    li.append(cb, span, del)
    listEl.appendChild(li)
  }
}

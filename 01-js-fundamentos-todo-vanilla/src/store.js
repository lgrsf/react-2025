const KEY = 'todos'

export const store = {
  state: {
    filter: 'all',
    todos: []
  },
  load() {
    this.state.todos = JSON.parse(localStorage.getItem(KEY) || '[]')
  },
  save() {
    localStorage.setItem(KEY, JSON.stringify(this.state.todos))
  }
}

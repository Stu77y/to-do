import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import Analytics from './components/Analytics'
import Static from './components/Static'

function App() {
  const [todos, setTodos] = useState([])

  const [todoText, setTodoText] = useState('')

  // Удалить все задачи
  const clearAllTodos = () => {
    if (todos.length > 0 && confirm('Удалить все задачи? Это нельзя отменить!')) {
      setTodos([])
    }
  }

  const [searchQuery, setSearchQuery] = useState('')

  const [filter, setFilter] = useState('all')

  // Фильтрация + поиск
  const filteredTodos = todos.filter(todo => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && !todo.completed) ||
      (filter === 'completed' && todo.completed)

    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div style={{
      padding: '20px',
      maxWidth: '600px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        color: '#333',
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        Умный Список Задач
      </h1>

      <TodoForm
        todoText={todoText}
        setTodoText={setTodoText}
        todos={todos}
        setTodos={setTodos}
      />

      {todos.length > 0 && (
        <button
          onClick={clearAllTodos}
          style={{
            width: '100%',
            padding: '10px',
            background: '#ff6b6b',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
            marginBottom: '20px'
          }}
        >
          🗑️ Удалить все задачи
        </button>
      )}

      <input
        type="text"
        placeholder="🔍 Поиск задач..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '15px',
          border: '1px solid #ddd',
          borderRadius: '4px',
          fontSize: '16px'
        }}
      />

      <TodoList
        todos={filteredTodos}
        setTodos={setTodos}
        filter={filter}
        setFilter={setFilter}
      />

      <Analytics
        todos={todos}
      />

      <Static />
    </div>
  )
}

export default App
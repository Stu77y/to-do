import { useEffect } from 'react'

function TodoItem({ todo, toggleTodo, deleteTodo }) {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '10px',
            marginBottom: '10px',
            background: todo.completed ? '#e8f5e9' : '#fff',
            border: '1px solid #eee',
            borderRadius: '4px',
            transition: 'all 0.3s',
            animation: 'bounce 0.6s ease-out'
        }}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                style={{ marginRight: '10px' }}
            />

            <span style={{
                flex: 1,
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#888' : '#333',
                fontSize: '16px'
            }}>
                {todo.text}
            </span>

            <button
                onClick={() => deleteTodo(todo.id)}
                style={{
                    padding: '5px 10px',
                    background: '#ff4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px'
                }}
            >
                Удалить
            </button>
        </div>
    )
}

const style = document.createElement('style')
style.textContent = `
  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-8px); }
    60% { transform: translateY(-4px); }
  }
`
document.head.appendChild(style)

export default TodoItem
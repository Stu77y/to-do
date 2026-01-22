import { useRef } from 'react'

function TodoForm({ todoText, setTodoText, todos, setTodos }) {
    const inputRef = useRef(null)

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!todoText.trim()) {
            alert('Введите текст задачи!')
            return
        }

        const newTodo = {
            id: Date.now(),
            text: todoText,
            completed: false
        }

        setTodos([...todos, newTodo])
        setTodoText('')
        inputRef.current.focus()
    }

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
                <input
                    type="text"
                    ref={inputRef}
                    value={todoText}
                    onChange={(e) => setTodoText(e.target.value)}
                    placeholder="Что нужно сделать?"
                    style={{
                        flex: 1,
                        padding: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '16px'
                    }}
                />

                <button
                    type="submit"
                    style={{
                        padding: '10px 20px',
                        background: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '16px'
                    }}
                >
                    Добавить
                </button>
            </div>
        </form>
    )
}

export default TodoForm
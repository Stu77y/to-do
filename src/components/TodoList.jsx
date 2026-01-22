import TodoItem from './TodoItem'

function TodoList({ todos, setTodos, filter, setFilter }) {
    const toggleTodo = (id) => {
        const updatedTodos = todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed }
            }
            return todo
        })
        setTodos(updatedTodos)
    }

    const deleteTodo = (id) => {
        const filteredTodos = todos.filter(todo => todo.id !== id)
        setTodos(filteredTodos)
    }

    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <h2 style={{ margin: 0 }}>Мои задачи ({todos.length})</h2>

                <div style={{ display: 'flex', gap: '8px', fontSize: '14px' }}>
                    <label>
                        <input
                            type="radio"
                            name="filter"
                            checked={filter === 'all'}
                            onChange={() => setFilter('all')}
                        /> Все
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="filter"
                            checked={filter === 'active'}
                            onChange={() => setFilter('active')}
                        /> Активные
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="filter"
                            checked={filter === 'completed'}
                            onChange={() => setFilter('completed')}
                        /> Выполненные
                    </label>
                </div>
            </div>

            {todos.length === 0 ? (
                <p style={{ color: '#888', textAlign: 'center', padding: '20px' }}>
                    {filter === 'all'
                        ? 'Нет задач. Добавьте первую!'
                        : 'Нет задач по выбранному фильтру.'}
                </p>
            ) : (
                <div>
                    {todos.map(todo => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            toggleTodo={toggleTodo}
                            deleteTodo={deleteTodo}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default TodoList
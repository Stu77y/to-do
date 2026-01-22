import { useState, useEffect } from 'react'

function Analytics({ todos }) {
    const [stats, setStats] = useState({
        total: 0,
        completed: 0,
        percentage: 0
    })

    // Пересчёт статистики при изменении задач
    useEffect(() => {
        const total = todos.length
        const completed = todos.filter(todo => todo.completed).length
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0
        setStats({ total, completed, percentage })
    }, [todos])

    useEffect(() => {
        console.log('Компонент Analytics смонтирован!')
        return () => console.log('Компонент Analytics размонтируется!')
    }, [])

    return (
        <div style={{
            marginTop: '30px',
            padding: '20px',
            background: '#f0f7ff',
            borderRadius: '8px',
            border: '1px solid #d0e3ff'
        }}>
            <h2>Аналитика задач</h2>

            <div style={{ display: 'flex', gap: '20px', marginTop: '15px' }}>
                <div style={{ flex: 1 }}>
                    <h3 style={{ color: '#2196F3' }}>Всего задач</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.total}</p>
                </div>

                <div style={{ flex: 1 }}>
                    <h3 style={{ color: '#4CAF50' }}>Выполнено</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.completed}</p>
                </div>

                <div style={{ flex: 1 }}>
                    <h3 style={{ color: '#FF9800' }}>Прогресс</h3>
                    <div style={{
                        background: '#e0e0e0',
                        borderRadius: '10px',
                        height: '20px',
                        margin: '10px 0'
                    }}>
                        <div style={{
                            width: `${stats.percentage}%`,
                            background: '#4CAF50',
                            height: '100%',
                            borderRadius: '10px',
                            transition: 'width 0.5s'
                        }}></div>
                    </div>
                    <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.percentage}%</p>
                </div>
            </div>

            <div style={{
                marginTop: '20px',
                padding: '10px',
                background: '#fff',
                borderRadius: '4px',
                fontSize: '14px',
                color: '#666'
            }}>
                <p><strong>Как работает useEffect:</strong></p>
                <ul>
                    <li>Статистика пересчитывается автоматически при изменении списка задач</li>
                    <li>Откройте консоль браузера (F12), чтобы увидеть логи</li>
                    <li>Попробуйте добавить, удалить или отметить задачу</li>
                </ul>
            </div>
        </div>
    )
}

export default Analytics
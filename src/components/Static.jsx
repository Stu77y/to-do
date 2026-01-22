function Static() {
    return (
        <div style={{
            marginTop: '40px',
            padding: '20px',
            background: '#f9f9f9',
            border: '1px solid #eee',
            borderRadius: '8px',
            fontSize: '14px',
            color: '#444'
        }}>
            <h3>Что мы изучили в этом проекте:</h3>
            <ul>
                <li><strong>Props (Свойства)</strong> — передача данных от родителя к ребенку<br />
                    Пример: <code>App → TodoForm, TodoList, Analytics</code></li>
                <li><strong>useState (Состояние)</strong> — хранение и обновление данных в компоненте<br />
                    Пример: <code>todos, todoText, stats</code></li>
                <li><strong>useEffect (Эффекты)</strong> — выполнение побочных действий при изменении зависимостей<br />
                    Пример: автоматический пересчет статистики</li>
                <li><strong>useRef (Ссылки)</strong> — доступ к DOM-элементам<br />
                    Пример: фокус на input после добавления задачи</li>
            </ul>

            <h3>Краткое резюме:</h3>
            <ul>
                <li><strong>Props</strong> — как аргументы функции, передаются сверху вниз</li>
                <li><strong>useState</strong> — "память" компонента, при изменении — перерисовка</li>
                <li><strong>useEffect</strong> — "побочные эффекты", выполняется после рендера</li>
                <li><strong>useRef</strong> — "ссылка на DOM-элемент", не вызывает перерисовку</li>
            </ul>
        </div>
    )
}

export default Static 
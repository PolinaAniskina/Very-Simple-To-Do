import React, { useState } from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList = ({ todos, onToggle, onDelete, onUpdate }) => {
    const [filter, setFilter] = useState('all');
    const [sortBy, setSortBy] = useState('date');
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    // Функция для получения отфильтрованных и отсортированных задач
    const getProcessedTodos = () => {
        // Создаем копию массива
        let result = [...todos];

        // Поиск
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();
            result = result.filter(todo => 
                todo.title.toLowerCase().includes(term) ||
                (todo.description && todo.description.toLowerCase().includes(term))
            );
        }

        // Фильтр по статусу
        if (filter === 'active') {
            result = result.filter(todo => !todo.completed);
        } else if (filter === 'completed') {
            result = result.filter(todo => todo.completed);
        }

        // Фильтр по приоритету
        if (priorityFilter !== 'all') {
            result = result.filter(todo => todo.priority === priorityFilter);
        }

        // Сортировка должна быть последней
        switch(sortBy) {
            case 'date':
                // Сначала новые (по дате создания)
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'dateOld':
                // Сначала старые
                result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            case 'dateDue':
                // По дате выполнения (ближайшие первые)
                result.sort((a, b) => {
                    if (!a.dueDate && !b.dueDate) return 0;
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                });
                break;
            case 'priority': {
                // По приоритету (высокий -> средний -> низкий)
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                result.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
                break;
            }
            case 'title':
                // По алфавиту
                result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
                break;
            default:
                break;
        }

        return result;
    };

    const processedTodos = getProcessedTodos();

    const stats = {
        total: todos.length,
        active: todos.filter(t => !t.completed).length,
        completed: todos.filter(t => t.completed).length
    };

    const resetFilters = () => {
        setFilter('all');
        setPriorityFilter('all');
        setSortBy('date');
        setSearchTerm('');
    };

    if (todos.length === 0) {
        return (
            <div className="empty-state">
                <p>Нет задач. Добавьте первую задачу!</p>
            </div>
        );
    }

    return (
        <div className="todo-list">
            {/* Панель фильтров */}
            <div className="filters-bar">
                <div className="filter-item search-item">
                    <input
                        type="text"
                        placeholder="Поиск..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input-compact"
                    />
                </div>

                <div className="filter-item">
                    <select 
                        value={filter} 
                        onChange={(e) => setFilter(e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">Все ({stats.total})</option>
                        <option value="active">Активные ({stats.active})</option>
                        <option value="completed">Выполненные ({stats.completed})</option>
                    </select>
                </div>

                <div className="filter-item">
                    <select 
                        value={priorityFilter} 
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">Приоритет: Все</option>
                        <option value="high">Высокий</option>
                        <option value="medium">Средний</option>
                        <option value="low">Низкий</option>
                    </select>
                </div>

                <div className="filter-item">
                    <select 
                        value={sortBy} 
                        onChange={(e) => setSortBy(e.target.value)}
                        className="filter-select"
                    >
                        <option value="date">Сначала новые</option>
                        <option value="dateOld">Сначала старые</option>
                        <option value="dateDue">По сроку</option>
                        <option value="priority">По приоритету</option>
                        <option value="title">По названию</option>
                    </select>
                </div>

                {(filter !== 'all' || priorityFilter !== 'all' || sortBy !== 'date' || searchTerm) && (
                    <button onClick={resetFilters} className="reset-btn">
                        Сбросить
                    </button>
                )}
            </div>

            {/* Информация о результатах */}
            <div className="results-info">
                Найдено {processedTodos.length} из {stats.total} задач
                {sortBy !== 'date' && (
                    <span className="sort-indicator">
                        {' '} | Сортировка: {
                            sortBy === 'date' ? 'новые первые' :
                            sortBy === 'dateOld' ? 'старые первые' :
                            sortBy === 'dateDue' ? 'по сроку' :
                            sortBy === 'priority' ? 'по приоритету' :
                            'по названию'
                        }
                    </span>
                )}
            </div>

            {/* Список задач */}
            {processedTodos.length === 0 ? (
                <div className="empty-state">
                    <p>Нет задач, соответствующих фильтрам</p>
                    <button onClick={resetFilters} className="btn-reset-filter">
                        Очистить все фильтры
                    </button>
                </div>
            ) : (
                <div className="todo-section">
                    {processedTodos.map(todo => (
                        <TodoItem
                            key={todo._id}
                            todo={todo}
                            onToggle={onToggle}
                            onDelete={onDelete}
                            onUpdate={onUpdate}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TodoList;
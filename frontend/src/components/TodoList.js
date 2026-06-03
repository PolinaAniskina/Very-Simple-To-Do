import React, { useState } from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList = ({ todos, onToggle, onDelete, onUpdate }) => {
    const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
    const [sortBy, setSortBy] = useState('date'); // 'date', 'priority', 'title'

    // Функция фильтрации задач
    const getFilteredTodos = () => {
        switch(filter) {
            case 'active':
                return todos.filter(todo => !todo.completed);
            case 'completed':
                return todos.filter(todo => todo.completed);
            default:
                return todos;
        }
    };

    // Функция сортировки задач
    const getSortedTodos = (todosToSort) => {
        const sorted = [...todosToSort];
    
        switch(sortBy) {
            case 'date':
                return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            case 'priority': {
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                return sorted.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
            }
            case 'title':
                return sorted.sort((a, b) => a.title.localeCompare(b.title));
            default:
                return sorted;
        }
    };

    const filteredTodos = getFilteredTodos();
    const sortedAndFilteredTodos = getSortedTodos(filteredTodos);

    // Подсчет статистики
    const stats = {
        total: todos.length,
        active: todos.filter(t => !t.completed).length,
        completed: todos.filter(t => t.completed).length
    };

    if (todos.length === 0) {
        return (
        <div className="empty-state">
            <p>Задач пока нет. Добавьте первую задачу!</p>
        </div>
        );
    }

    if (filteredTodos.length === 0 && filter !== 'all') {
        return (
        <div className="empty-state">
            <p>Задачи с заданным фильтром не найдены!</p>
            <button onClick={() => setFilter('all')} className="btn-reset-filter">
                Показать все задачи
            </button>
        </div>
        );
    }

    return (
        <div className="todo-list">
            {/* Панель фильтрации и сортировки */}
            <div className="todo-controls">
                <div className="filter-section">
                    <h3>Фильтр по статусу задачи:</h3>
                    <div className="filter-buttons">
                        <button 
                            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                            onClick={() => setFilter('all')}
                        >
                            Все ({stats.total})
                        </button>
                        <button 
                            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                            onClick={() => setFilter('active')}
                        >
                            Активные ({stats.active})
                        </button>
                        <button 
                            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                            onClick={() => setFilter('completed')}
                        >
                            Выполненные ({stats.completed})
                        </button>
                    </div>
                </div>

                <div className="sort-section">
                    <h3>Сортировка по:</h3>
                    <div className="sort-buttons">
                        <button 
                            className={`sort-btn ${sortBy === 'date' ? 'active' : ''}`}
                            onClick={() => setSortBy('date')}
                        >
                            Дате
                        </button>
                        <button 
                            className={`sort-btn ${sortBy === 'priority' ? 'active' : ''}`}
                            onClick={() => setSortBy('priority')}
                        >
                            Приоритету
                        </button>
                        <button 
                            className={`sort-btn ${sortBy === 'title' ? 'active' : ''}`}
                            onClick={() => setSortBy('title')}
                        >
                            Названию
                        </button>
                    </div>
                </div>

                {/* Кнопка сброса всех фильтров */}
                {(filter !== 'all' || sortBy !== 'date') && (
                    <button 
                        className="btn-reset-all"
                        onClick={() => {
                            setFilter('all');
                            setSortBy('date');
                        }}
                    >
                        Сбросить все фильтры
                    </button>
                )}
            </div>

            {/* Отображение отфильтрованных и отсортированных задач */}
            {filter === 'all' && (
                <div className="todo-section">
                    <h2>Все задачи ({sortedAndFilteredTodos.length})</h2>
                    {sortedAndFilteredTodos.map(todo => (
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

            {filter === 'active' && (
                <div className="todo-section">
                    <h2>Активные задачи ({sortedAndFilteredTodos.length})</h2>
                    {sortedAndFilteredTodos.map(todo => (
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

            {filter === 'completed' && (
                <div className="todo-section">
                    <h2>Выполненные задачи ({sortedAndFilteredTodos.length})</h2>
                    {sortedAndFilteredTodos.map(todo => (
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
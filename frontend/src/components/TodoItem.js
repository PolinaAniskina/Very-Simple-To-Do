import React, { useState } from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.title);

    const handleUpdate = () => {
        if (editText.trim()) {
            onUpdate(todo._id, { ...todo, title: editText });
            setIsEditing(false);
        }
    };

    const getPriorityClass = () => {
        switch(todo.priority) {
            case 'high': return 'priority-high';
            case 'medium': return 'priority-medium';
            case 'low': return 'priority-low';
            default: return '';
        }
    };

    const getPriorityText = () => {
        switch(todo.priority) {
            case 'high': return 'Высокий приоритет';
            case 'medium': return 'Средний приоритет';
            case 'low': return 'Низкий приоритет';
            default: return todo.priority;
        }
    };

    const formatDate = (date) => {
        if (!date) return 'Нет даты';
        return new Date(date).toLocaleDateString('ru-RU');
    };

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''} ${getPriorityClass()}`}>
            <div className="todo-checkbox">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo._id)}
                />
            </div>

            <div className="todo-content">
                {isEditing ? (
                    <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onBlur={handleUpdate}
                        onKeyPress={(e) => e.key === 'Enter' && handleUpdate()}
                        autoFocus
                    />
                ) : (
                    <>
                        <h3 onDoubleClick={() => setIsEditing(true)}>{todo.title}</h3>
                        {todo.description && <p>{todo.description}</p>}
                        <div className="todo-meta">
                            <span className="due-date">📅 {formatDate(todo.dueDate)}</span>
                            <span className="priority">🏷️ {getPriorityText()} </span>
                            <span className="created">➕ {new Date(todo.createdAt).toLocaleDateString()}</span>
                        </div>
                    </>
                )}
            </div>
            
            <div className="todo-actions">
                {!isEditing && (
                    <button onClick={() => setIsEditing(true)} className="btn-edit">✏️</button>
                )}
                <button onClick={() => onDelete(todo._id)} className="btn-delete">🗑️</button>
            </div>
        </div>
    );
};

export default TodoItem;
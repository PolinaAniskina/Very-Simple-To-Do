import React, { useState } from 'react';
import './TodoForm.css';

const TodoForm = ({ onAdd }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: '',
        priority: 'средний'
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.title.trim()) {
            onAdd(formData);
            setFormData({
                title: '',
                description: '',
                dueDate: '',
                priority: 'средний'
            });
        }
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <input
                    type="text"
                    name="title"
                    placeholder="Задача"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="form-group">
                <textarea
                    name="description"
                    placeholder="Описание (опционально)"
                    value={formData.description}
                    onChange={handleChange}
                    rows="2"
                />
            </div>
            <div className="form-row">
                <div className="form-group">
                    <input
                        type="date"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <select name="priority" value={formData.priority} onChange={handleChange}>
                        <option value="низкий">Низкий приоритет</option>
                        <option value="средний">Средний приоритет</option>
                        <option value="высокий">Высокий приоритет</option>
                    </select>
                </div>
                <button type="submit" className="btn-add">Добавить задачу</button>
            </div>
        </form>
    );
};

export default TodoForm;
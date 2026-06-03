import React, { useState, useEffect } from 'react';
import { todoApi } from './services/api';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await todoApi.getAll();
      setTodos(response.data);
      setError(null);
    } catch (err) {
      setError('Не удалось получить задачи. Убедитесь что сервер запущен');
      console.error('Ошибка при получении задач:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (todoData) => {
    try {
      const response = await todoApi.create(todoData);
      setTodos([response.data, ...todos]);
    } catch (err) {
      setError('Не удалось добавить задачу');
      console.error('Ошибка при добавлении задачи:', err);
    }
  };

  const toggleTodo = async (id) => {
    try {
      const response = await todoApi.toggleComplete(id);
      setTodos(todos.map(todo => 
        todo._id === id ? response.data : todo
      ));
    } catch (err) {
      setError('Не удалось обновить статус задачи');
      console.error('Ошибка при обновлении статуса задачи:', err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await todoApi.delete(id);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (err) {
      setError('Не удалось удалить задачу');
      console.error('Ошибка удаления задачи:', err);
    }
  };

  const updateTodo = async (id, updatedTodo) => {
    try {
      const response = await todoApi.update(id, updatedTodo);
      setTodos(todos.map(todo => 
        todo._id === id ? response.data : todo
      ));
    } catch (err) {
      setError('Не удалось обновить задачу');
      console.error('Ошибка обновления задачи:', err);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>Very Simple To-Do</h1>
          <p>Для очень простых дел</p>
        </header>
        
        {error && <div className="error-message">{error}</div>}
        
        <TodoForm onAdd={addTodo} />
        <TodoList 
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />
      </div>
    </div>
  );
}

export default App;
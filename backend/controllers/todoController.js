const Todo = require('../models/Todo');

// Получить все пункты списка дел
exports.getAllTodos = async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Получить пункт по id
exports.getTodoById = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: 'Задача не найдена' });
        }
        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Создать пункт списка дел
exports.createTodo = async (req, res) => {
    try {
        const todo = new Todo(req.body);
        const savedTodo = await todo.save();
        res.status(201).json(savedTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Обновить пункт списка
exports.updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!todo) {
            return res.status(404).json({ message: 'Задача не найдена' });
        }
        res.json(todo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Удалить дело
exports.deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findByIdAndDelete(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: 'Задача не найдена' });
        }
        res.json({ message: 'Задача успешно удалена' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Toggle completed status
exports.toggleComplete = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: 'Задача не найдена' });
        }
        todo.completed = !todo.completed;
        await todo.save();
        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const validateTodo = (data) => {
    const errors = {};
    if (!data.title || data.title.trim().length < 3) {
        errors.title = 'Заголовок должен состоять хотя бы из 3 символов';
    }
    return errors;
};
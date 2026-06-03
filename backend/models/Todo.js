const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Заголовок обязателен'],
        trim: true,
        maxlength: [100, 'Заголовок не должен превышать 100 символов']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Описание не должно превышать 500 символов'],
        default: ''
    },
    completed: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    dueDate: {
        type: Date,
        default: null
    },
    priority: {
        type: String,
        enum: ['низкий', 'средний', 'высокий'],
        default: 'средний'
    }
});

module.exports = mongoose.model('Todo', todoSchema);
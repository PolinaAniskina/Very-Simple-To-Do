import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const todoApi = {
    getAll: () => api.get('/todos'),
    getById: (id) => api.get(`/todos/${id}`),
    create: (data) => api.post('/todos', data),
    update: (id, data) => api.put(`/todos/${id}`, data),
    delete: (id) => api.delete(`/todos/${id}`),
    toggleComplete: (id) => api.patch(`/todos/${id}/toggle`),
};

export default api;
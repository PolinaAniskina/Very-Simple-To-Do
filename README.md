# Very Simple To-Do

Полнофункциональное приложение для управления задачами, построенное на стеке MERN (MongoDB, Express, React, Node.js).

## Особенности

- Создание, чтение, обновление и удаление задач (CRUD)
- Отметка о выполнении задач
- Приоритеты задач (Высокий, Средний, Низкий)
- Сроки выполнения
- Фильтрация по статусу и приоритету
- Сортировка по дате, приоритету и названию
- Сохранение фильтров в localStorage

## Технологии

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM для MongoDB
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling with modern features

## Быстрый старт

### Предварительные требования

- Node.js (v14 или выше)
- MongoDB (локально или MongoDB Atlas)
- npm или yarn

### Установка зависимостей и запуск

(фронтенд и бэкенд запускать в разных терминалах)

cd backend
npm install

cd ../frontend
npm install

mongod

cd backend
npm run dev

cd frontend
npm start

http://localhost:3000/
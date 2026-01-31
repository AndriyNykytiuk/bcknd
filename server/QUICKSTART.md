# 🚀 Швидкий старт

## Запуск сервера

### Режим розробки (з auto-reload):
```bash
cd server
npm run dev
```

### Продакшн режим:
```bash
cd server
npm start
```

Сервер запуститься на **http://localhost:5000**

---

## 📋 Перед запуском

### 1. Переконайся що PostgreSQL запущений:
```bash
# Перевірити статус
brew services list | grep postgresql

# Якщо не запущений, запусти:
brew services start postgresql@14
```

### 2. Створи базу даних (якщо ще не створена):
```bash
createdb lobby_cms
```

### 3. Перевір .env файл:
```bash
cat server/.env
```

Повинно бути щось таке:
```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=lobby_cms
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=lobby_secret_key_2026_change_in_production
```

---

## ✅ Перевірка роботи

Після запуску відкрий в браузері:
```
http://localhost:5000/api/health
```

Повинна бути відповідь:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-01-31T21:09:00.000Z"
}
```

---

## 🧪 Тестування API

### Варіант 1: Postman
1. Відкрий Postman
2. Import → Upload Files
3. Вибери файл `Lobby_API_Collection.postman_collection.json`
4. Запусти запит "Register Admin" щоб створити адміна
5. Запусти "Login Admin" - токен автоматично збережеться
6. Тепер можеш тестувати всі інші endpoints

### Варіант 2: Thunder Client (VS Code)
1. Встанови розширення "Thunder Client" в VS Code
2. Collections → Import → Вибери `Lobby_API_Collection.postman_collection.json`
3. Використовуй як в Postman

### Варіант 3: curl
```bash
# Health check
curl http://localhost:5000/api/health

# Реєстрація
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"pass123","name":"Admin"}'

# Логін
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"pass123"}'

# Отримати новини
curl http://localhost:5000/api/news
```

---

## 📝 Швидкий тест

Після запуску сервера виконай ці кроки:

```bash
# 1. Створи адміна
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@lobby.com","password":"password123","name":"Admin"}'

# 2. Скопіюй токен з відповіді і використай його:
TOKEN="твій_токен_тут"

# 3. Створи новину
curl -X POST http://localhost:5000/api/news \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Тестова новина","content":"Це тест","published":true}'

# 4. Отримай всі новини
curl http://localhost:5000/api/news
```

---

## 🛑 Зупинка сервера

Натисни `Ctrl + C` в терміналі де запущений сервер

---

## 🔧 Troubleshooting

### Помилка: "Cannot connect to database"
```bash
# Перевір чи запущений PostgreSQL
brew services list

# Перевір чи існує база даних
psql -l | grep lobby_cms

# Якщо немає, створи:
createdb lobby_cms
```

### Помилка: "Port 5000 already in use"
```bash
# Знайди процес на порту 5000
lsof -i :5000

# Вбий процес (замість PID підстав номер з попередньої команди)
kill -9 PID

# Або змінити PORT в .env файлі
```

### Помилка: "Module not found"
```bash
cd server
npm install
```

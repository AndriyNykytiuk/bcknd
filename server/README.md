# Lobby Backend API

Backend API для системи управління контентом (CMS) з адмін-панеллю.

## 🚀 Технології

- **Node.js** + **Express.js** - Backend framework
- **PostgreSQL** - База даних
- **Sequelize** - ORM для роботи з БД
- **JWT** - Автентифікація
- **Multer** - Завантаження файлів
- **bcryptjs** - Хешування паролів

## 📦 Встановлення

1. Встановіть залежності:
```bash
cd server
npm install
```

2. Налаштуйте базу даних PostgreSQL:
   - Створіть базу даних `lobby_cms`
   - Оновіть `.env` файл з вашими credentials

3. Скопіюйте `.env.example` в `.env` та налаштуйте змінні оточення:
```bash
cp .env.example .env
```

## 🏃 Запуск

Режим розробки (з auto-reload):
```bash
npm run dev
```

Продакшн режим:
```bash
npm start
```

Сервер запуститься на `http://localhost:5000`

## 📚 API Документація

### Автентифікація

#### Реєстрація адміна
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "securepassword",
  "name": "Admin Name"
}
```

#### Вхід
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "securepassword"
}
```

#### Отримати профіль (потрібна авторизація)
```http
GET /api/auth/profile
Authorization: Bearer <your_jwt_token>
```

### Новини

#### Створити новину (потрібна авторизація)
```http
POST /api/news
Authorization: Bearer <your_jwt_token>
Content-Type: multipart/form-data

title: "Заголовок новини"
content: "Текст новини"
published: true
photos: [files]
videos: [files]
```

#### Отримати всі новини
```http
GET /api/news?page=1&limit=10&published=true
```

#### Отримати одну новину
```http
GET /api/news/:id
```

#### Оновити новину (потрібна авторизація)
```http
PUT /api/news/:id
Authorization: Bearer <your_jwt_token>
```

#### Видалити новину (потрібна авторизація)
```http
DELETE /api/news/:id
Authorization: Bearer <your_jwt_token>
```

### Члени організації

```http
GET /api/members - Отримати всіх членів
GET /api/members/:id - Отримати одного члена
POST /api/members - Створити (потрібна авторизація)
PUT /api/members/:id - Оновити (потрібна авторизація)
DELETE /api/members/:id - Видалити (потрібна авторизація)
```

### Партнери

```http
GET /api/partners - Отримати всіх партнерів
GET /api/partners/:id - Отримати одного партнера
POST /api/partners - Створити (потрібна авторизація)
PUT /api/partners/:id - Оновити (потрібна авторизація)
DELETE /api/partners/:id - Видалити (потрібна авторизація)
```

### Проекти

```http
GET /api/projects - Отримати всі проекти
GET /api/projects/:id - Отримати один проект
POST /api/projects - Створити (потрібна авторизація)
PUT /api/projects/:id - Оновити (потрібна авторизація)
DELETE /api/projects/:id - Видалити (потрібна авторизація)
```

### Події

```http
GET /api/events - Отримати всі події
GET /api/events/:id - Отримати одну подію
POST /api/events - Створити (потрібна авторизація)
PUT /api/events/:id - Оновити (потрібна авторизація)
DELETE /api/events/:id - Видалити (потрібна авторизація)
```

### Фотогалерея

```http
GET /api/photos - Отримати всі фото
GET /api/photos/:id - Отримати одне фото
POST /api/photos - Завантажити фото (потрібна авторизація)
PUT /api/photos/:id - Оновити опис (потрібна авторизація)
DELETE /api/photos/:id - Видалити (потрібна авторизація)
```

## 🔐 Авторизація

Для захищених роутів потрібно додати JWT токен в заголовок:
```
Authorization: Bearer <your_jwt_token>
```

Токен отримується після успішного логіну або реєстрації.

## 📁 Структура проекту

```
server/
├── config/          # Конфігурація (БД, multer)
├── controllers/     # Контролери для бізнес-логіки
├── middleware/      # Middleware (автентифікація)
├── models/          # Моделі Sequelize
├── routes/          # API роути
├── utils/           # Утиліти (JWT)
├── uploads/         # Завантажені файли
├── .env             # Змінні оточення
├── .env.example     # Приклад змінних оточення
├── package.json     # Залежності
└── server.js        # Головний файл сервера
```

## 🗄️ База даних

Таблиці створюються автоматично при запуску сервера:
- `admins` - Адміністратори
- `news` - Новини/пости
- `members` - Члени організації
- `partners` - Партнери
- `projects` - Проекти
- `events` - Події
- `photos` - Фотогалерея

## 🧪 Тестування API

Рекомендовані інструменти:
- **Postman** - https://www.postman.com/
- **Thunder Client** (VS Code extension)
- **Insomnia** - https://insomnia.rest/

## 📝 Примітки

- Файли зберігаються в папці `/server/uploads`
- Максимальний розмір файлу: 50MB
- Підтримувані формати: JPEG, PNG, GIF, WebP, MP4, AVI, MOV, WMV
- Всі паролі хешуються за допомогою bcrypt
- JWT токени дійсні 7 днів

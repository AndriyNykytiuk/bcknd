# 📅 Event Filtering API Documentation

## Нові ендпоінти для фільтрації подій

### 1. **Отримати всі події**
```
GET /api/events
```
Повертає всі події без фільтрації.

**Приклад відповіді:**
```json
{
  "success": true,
  "data": [...],
  "count": 10
}
```

---

### 2. **Отримати заплановані події (майбутні)**
```
GET /api/events/upcoming
```
Повертає тільки події з датою >= сьогоднішньої дати.

**Сортування:** За датою (ASC) - найближчі події першими

**Приклад відповіді:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Конференція 2026",
      "description": "Щорічна конференція",
      "date": "2026-03-15T10:00:00.000Z",
      "location": "Київ",
      "photos": [],
      "createdAt": "2026-01-31T21:00:00.000Z",
      "updatedAt": "2026-01-31T21:00:00.000Z"
    }
  ],
  "count": 1,
  "message": "Заплановані події"
}
```

---

### 3. **Отримати минулі події (що відбулися)**
```
GET /api/events/past
```
Повертає тільки події з датою < сьогоднішньої дати.

**Сортування:** За датою (DESC) - найновіші минулі події першими

**Приклад відповіді:**
```json
{
  "success": true,
  "data": [
    {
      "id": 2,
      "title": "Новорічний захід 2025",
      "description": "Святкування Нового Року",
      "date": "2025-12-31T20:00:00.000Z",
      "location": "Львів",
      "photos": ["/uploads/photo1.jpg"],
      "createdAt": "2025-12-01T10:00:00.000Z",
      "updatedAt": "2025-12-01T10:00:00.000Z"
    }
  ],
  "count": 1,
  "message": "Події що відбулися"
}
```

---

### 4. **Фільтрація через query параметр**

#### Майбутні події:
```
GET /api/events?filter=upcoming
```

#### Минулі події:
```
GET /api/events?filter=past
```

#### Всі події (без фільтра):
```
GET /api/events
```

---

## 🎯 Використання на фронтенді

### React приклад:

```javascript
// Отримати заплановані події
const getUpcomingEvents = async () => {
  const response = await fetch('http://localhost:5000/api/events/upcoming');
  const data = await response.json();
  return data.data; // масив подій
};

// Отримати минулі події
const getPastEvents = async () => {
  const response = await fetch('http://localhost:5000/api/events/past');
  const data = await response.json();
  return data.data;
};

// Використання в компоненті
function EventsPage() {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);

  useEffect(() => {
    // Завантажити заплановані події
    getUpcomingEvents().then(setUpcomingEvents);
    
    // Завантажити минулі події
    getPastEvents().then(setPastEvents);
  }, []);

  return (
    <div>
      <h2>Заплановані події</h2>
      {upcomingEvents.map(event => (
        <EventCard key={event.id} event={event} />
      ))}

      <h2>Минулі події</h2>
      {pastEvents.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
```

---

## 📝 Створення події з датою

При створенні події обов'язково вказуй дату в ISO форматі:

```bash
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Майбутня подія",
    "description": "Опис події",
    "date": "2026-05-20T14:00:00Z",
    "location": "Київ"
  }'
```

**Формат дати:** ISO 8601 (`YYYY-MM-DDTHH:mm:ssZ`)

---

## ✅ Переваги нового API

1. **Гнучкість:** Можна отримати події різними способами
2. **Оптимізація:** Фільтрація на рівні бази даних
3. **Зручність:** Окремі ендпоінти для різних випадків
4. **Сортування:** Автоматичне сортування за датою

---

## 🧪 Тестування в Postman

1. Імпортуй оновлену колекцію `Lobby_API_Collection.postman_collection.json`
2. Знайди секцію "Events"
3. Тепер доступні нові запити:
   - Get Upcoming Events
   - Get Past Events
   - Get Events with Filter (upcoming)
   - Get Events with Filter (past)

Тестуй і насолоджуйся! 🚀

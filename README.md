# 🤖 SOS SURVIVE Telegram Bot v2.0

Telegram-бот для приложения SOS SURVIVE — помощник в экстремальных ситуациях.

## 🚀 Быстрый старт

```bash
# Клонирование
git clone https://github.com/USERNAME/sos-survive-bot.git
cd sos-survive-bot

# Установка
npm install

# Настройка
cp .env.example .env
# Отредактируй .env — вставь токен от @BotFather

# Запуск (development)
npm run dev

# Запуск (production)
npm start
```

## 🌍 Деплой на Railway

1. Создай проект на [railway.app](https://railway.app)
2. Подключи GitHub репозиторий
3. Добавь переменные в Dashboard:
   - `BOT_TOKEN` — токен от @BotFather
   - `WEBHOOK_URL` — URL от Railway
   - `WEATHER_API_KEY` — ключ с [openweathermap.org](https://openweathermap.org/api) (опционально)

## 🤖 Команды

| Команда | Описание |
|---------|----------|
| `/start` | Главное меню |
| `/sos` | Экстренная помощь + геолокация |
| `/water` | Как найти воду |
| `/fire` | Как развести огонь |
| `/shelter` | Как построить укрытие |
| `/food` | Добыча пищи |
| `/med` | Первая помощь |
| `/nav` | Навигация |
| `/kit` | Чеклист чемоданчика |
| `/donate` | Поддержать проект |
| `/lang` | Сменить язык (RU/EN) |
| `/help` | Список команд |

## 📁 Структура

```
src/
├── index.js          # Точка входа
├── bot.js            # Инициализация бота
├── commands/         # Команды (/start, /sos, etc.)
├── handlers/         # Обработчики (location, callback, error)
├── services/         # API (weather, geocode, sos-alert)
├── keyboards/        # Клавиатуры (reply + inline)
├── i18n/             # Переводы (RU/EN)
└── utils/            # Утилиты (logger)
```

## 🔮 Roadmap

- [ ] Интеграция с МЧС
- [ ] База данных (PostgreSQL)
- [ ] Redis для сессий
- [ ] Админ-панель
- [ ] Интеграция с SOKOL_Trader_Bot

## 📄 Лицензия

MIT © SIBPAK

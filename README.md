# Tracking Link Service

Сервис для отслеживания переходов по ссылкам с уведомлениями в Telegram.

## Описание

Этот бэкенд-сервис перенаправляет пользователей на указанный URL (https://vk.com/wall-108180312_10193) и отправляет уведомления в Telegram о каждом переходе.

## Установка

### Локальная установка

1. Установите зависимости:
```bash
npm install
```

2. Создайте файл `.env` на основе `.env.example`:
```bash
cp .env.example .env
```

3. Заполните переменные окружения в `.env`:
   - `TG_BOT_TOKEN` - токен вашего Telegram бота (получите у @BotFather)
   - `TG_CHAT_ID` - ID чата для отправки уведомлений
   - `PORT` - порт для запуска сервера (по умолчанию 3000)

4. Запустите сервис:
```bash
# Режим разработки
npm run start:dev

# Продакшн режим
npm run build
npm run start:prod
```

### Docker

1. Соберите Docker образ:
```bash
docker build -t tracking-link .
```

2. Запустите контейнер:
```bash
docker run -d \
  -p 3000:3000 \
  -e TG_BOT_TOKEN=your_bot_token \
  -e TG_CHAT_ID=your_chat_id \
  --name tracking-link \
  tracking-link
```

Или используйте docker-compose:

```yaml
version: '3.8'
services:
  tracking-link:
    build: .
    ports:
      - "3000:3000"
    environment:
      - TG_BOT_TOKEN=${TG_BOT_TOKEN}
      - TG_CHAT_ID=${TG_CHAT_ID}
      - PORT=3000
    restart: unless-stopped
```

## Использование

После запуска сервиса, любой переход на корневой URL (например, `http://localhost:3000/`) будет:
1. Перенаправлять пользователя на https://vk.com/wall-108180312_10193
2. Отправлять уведомление в Telegram с информацией:
   - Время перехода
   - IP адрес пользователя
   - User Agent браузера

## Получение Telegram Chat ID

Чтобы узнать Chat ID:
1. Отправьте любое сообщение вашему боту
2. Откройте в браузере: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
3. Найдите значение `"chat":{"id":...}` в ответе

## Технологии

- NestJS
- TypeScript
- Axios (для Telegram API)
- Docker

## Структура проекта

```
src/
├── telegram/
│   └── telegram.service.ts    # Сервис для отправки уведомлений в Telegram
├── tracking/
│   └── tracking.controller.ts # Контроллер для обработки переходов
├── app.module.ts              # Главный модуль приложения
└── main.ts                    # Точка входа
```

## Лицензия

UNLICENSED

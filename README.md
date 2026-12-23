# L&F Sfedu — сервис потерянных и найденных вещей

Клиент-серверное веб-приложение: React (Vite) + Node.js (Express) + PostgreSQL.

## Быстрый старт одной командой (Docker)

Требования: установленный Docker Desktop.

1. Клонировать репозиторий:
   git clone https://github.com/rnrtnrnrtn/rwp.git
   cd rwp
2. Поднять клиент, сервер и базу одной командой:
   docker compose up --build -d
3. Открыть в браузере:
   - Приложение: http://localhost:8080
   - API: http://localhost:3001/api/posts

Демо-входы: student@sfedu.ru (пользователь), admin@sfedu.ru (администратор).

## Остановка и перезапуск
- Остановить (данные сохраняются): docker compose down
- Запустить снова: docker compose up -d
- Полный сброс БД к начальному состоянию: docker compose down -v && docker compose up --build -d

## Структура
- client/ — React-клиент (nginx, порт 8080)
- server/ — Node.js API (порт 3001)
- server/db/init.sql — схема БД и начальные данные
- docker-compose.yml — контейнеры: client, server, db
- cms/ — headless-CMS Strapi (работа 10)

## Локальный запуск без Docker (для разработки)
1. PostgreSQL: создать базу lostfound, применить server/db/init.sql.
2. cd server && npm install && node server.js  (localhost:3001)
3. cd client && npm install && npm run dev      (localhost:5173)
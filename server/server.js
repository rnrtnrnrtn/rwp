const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Данные пока живут в памяти сервера (в работе 8 переедут в базу данных)
let posts = [
  { id: 1, type: "found", title: "Чёрные наушники Sony", building: "Корпус А", desc: "Найдены в ауд. 214, лежат на вахте.", date: "01.12.2026", status: "active", author: "Иванов И." },
  { id: 2, type: "lost", title: "Студенческий билет", building: "Корпус Б", desc: "Потерян между 101 и столовой.", date: "30.11.2026", status: "active", author: "Петров П." },
  { id: 3, type: "found", title: "Ключи с синим брелоком", building: "Корпус В", desc: "Переданы на вахту корпуса.", date: "29.11.2026", status: "active", author: "Сидоров С." },
  { id: 4, type: "lost", title: "Белая бутылка", building: "Корпус Г", desc: "Забыта в спортзале.", date: "28.11.2026", status: "closed", author: "Я" },
];
let nextId = 5;

// Маршрут 1: отдать все объявления
app.get("/api/posts", (req, res) => {
  res.json(posts);
});

// Маршрут 2: принять новое объявление
app.post("/api/posts", (req, res) => {
  const post = { ...req.body, id: nextId++, date: new Date().toLocaleDateString("ru-RU"), status: "active", author: "Я" };
  posts = [post, ...posts];
  res.json(post);
});

app.listen(3001, () => console.log("API запущен на http://localhost:3001"));

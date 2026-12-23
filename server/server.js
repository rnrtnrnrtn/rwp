const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());
const compression = require("compression");
app.use(compression());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgres://postgres:postgres123@localhost:5432/lostfound"
});

const SQL_POSTS = 'SELECT id, type, title, building, description AS "desc", date, status, author FROM posts ORDER BY id DESC';

// Отдать все объявления (из базы)
app.get("/api/posts", async (req, res) => {
  const r = await pool.query(SQL_POSTS);
  res.json(r.rows);
});

// Принять новое объявление (в базу)
app.post("/api/posts", async (req, res) => {
  const { type, title, building, desc, author } = req.body;
  const r = await pool.query(
    'INSERT INTO posts (type, title, building, description, date, status, author) VALUES ($1,$2,$3,$4,$5,\'active\',$6) RETURNING id, type, title, building, description AS "desc", date, status, author',
    [type, title, building, desc, new Date().toLocaleDateString("ru-RU"), author || "гость"]
  );
  res.json(r.rows[0]);
});

// Вход по email: отдаёт пользователя с его ролью
app.get("/api/login", async (req, res) => {
  const r = await pool.query("SELECT id, name, email, role FROM users WHERE email = $1", [req.query.email]);
  if (r.rows.length === 0) return res.status(404).json({ error: "Пользователь не найден" });
  res.json(r.rows[0]);
});

// Список пользователей (для админ-панели)
app.get("/api/users", async (req, res) => {
  const r = await pool.query("SELECT id, name, email, role FROM users");
  res.json(r.rows);
});

// Удаление объявления (для админ-панели)
app.delete("/api/posts/:id", async (req, res) => {
  await pool.query("DELETE FROM posts WHERE id = $1", [req.params.id]);
  res.json({ ok: true });
});

if (require.main === module) {
  app.listen(process.env.PORT || 3001, "0.0.0.0", () =>
    console.log("API запущен на порту", process.env.PORT || 3001));
}
module.exports = app;
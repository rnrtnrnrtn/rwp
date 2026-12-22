CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  building TEXT NOT NULL,
  description TEXT NOT NULL,
  date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  author TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'user'
);

DELETE FROM posts;
DELETE FROM users;

INSERT INTO posts (type, title, building, description, date, status, author) VALUES
 ('found', 'Чёрные наушники Sony', 'Корпус А', 'Найдены в ауд. 214, лежат на вахте.', '01.12.2026', 'active', 'Иванов И.'),
 ('lost', 'Студенческий билет', 'Корпус Б', 'Потерян между 101 и столовой.', '30.11.2026', 'active', 'Петров П.'),
 ('found', 'Ключи с синим брелоком', 'Корпус В', 'Переданы на вахту корпуса.', '29.11.2026', 'active', 'Сидоров С.'),
 ('lost', 'Белая бутылка', 'Корпус Г', 'Забыта в спортзале.', '28.11.2026', 'closed', 'Студент');

INSERT INTO users (name, email, role) VALUES
 ('Студент', 'student@sfedu.ru', 'user'),
 ('Администратор', 'admin@sfedu.ru', 'admin');
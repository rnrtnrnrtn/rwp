const request = require("supertest");
const app = require("./server");

describe("API сервера L&F Sfedu", () => {
  
  test("GET /api/posts — возвращает массив объявлений", async () => {
    const res = await request(app).get("/api/posts");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty("title");
    expect(res.body[0]).toHaveProperty("building");
  });

  test("POST /api/posts — создаёт новое объявление", async () => {
    const newPost = {
      type: "found",
      title: "Тестовая вещь",
      building: "Корпус А",
      desc: "Описание для теста"
    };
    const res = await request(app).post("/api/posts").send(newPost);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toBe("Тестовая вещь");
  });

  test("GET /api/login — находит пользователя по email", async () => {
    const res = await request(app).get("/api/login?email=admin@sfedu.ru");
    expect(res.status).toBe(200);
    expect(res.body.email).toBe("admin@sfedu.ru");
    expect(res.body.role).toBe("admin");
  });

  test("GET /api/login — возвращает 404 для несуществующего email", async () => {
    const res = await request(app).get("/api/login?email=nonexistent@test.ru");
    expect(res.status).toBe(404);
  });
});
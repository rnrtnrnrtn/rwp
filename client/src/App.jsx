import { useEffect, useState } from "react";
import { BUILDINGS } from "./data";
import Card from "./components/Card";
import Filters from "./components/Filters";
import Form from "./components/Form";

const API = "http://localhost:3001/api";

function App() {
  const [tab, setTab] = useState("list");
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState({ q: "", type: "" });

  // При загрузке страницы забираем объявления с сервера
  useEffect(() => {
    fetch(API + "/posts")
      .then((r) => r.json())
      .then(setPosts);
  }, []);

  const visiblePosts = posts.filter((p) =>
    (filter.type === "" || p.type === filter.type) &&
    (p.title.toLowerCase().includes(filter.q.toLowerCase()) || p.desc.toLowerCase().includes(filter.q.toLowerCase()))
  );

  // Новое объявление отправляем на сервер, ответ добавляем в состояние
  async function addPost(data) {
    const res = await fetch(API + "/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const post = await res.json();
    setPosts([post, ...posts]);
    setTab("my");
  }

  return (
    <div style={{ fontFamily: "sans-serif", background: "#F5F7FA", minHeight: "100vh" }}>
      <header style={{ background: "#fff", padding: "15px 0", borderBottom: "1px solid #ddd" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <strong style={{ fontSize: "20px", color: "#2563EB" }}>L&F Sfedu</strong>
          <nav>
            <button onClick={() => setTab("list")} style={btnStyle(tab === "list")}>Объявления</button>
            <button onClick={() => setTab("create")} style={btnStyle(tab === "create")}>Создать</button>
            <button onClick={() => setTab("my")} style={btnStyle(tab === "my")}>Мои</button>
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: "800px", margin: "20px auto", padding: "0 15px" }}>
        {tab === "list" && (
          <>
            <h1>Поиск вещей</h1>
            <Filters filter={filter} setFilter={setFilter} />
            {visiblePosts.map((p) => <Card key={p.id} post={p} />)}
            {visiblePosts.length === 0 && <p>Ничего не найдено</p>}
          </>
        )}

        {tab === "create" && (
          <>
            <h1>Добавить объявление</h1>
            <Form onAdd={addPost} />
          </>
        )}

        {tab === "my" && (
          <>
            <h1>Личный кабинет</h1>
            {posts.filter((p) => p.author === "Я").map((p) => <Card key={p.id} post={p} />)}
            {posts.filter((p) => p.author === "Я").length === 0 && <p>Вы пока ничего не создали.</p>}
          </>
        )}
      </main>
    </div>
  );
}

const btnStyle = (active) => ({
  background: active ? "#2563EB" : "transparent",
  color: active ? "#fff" : "#333",
  border: "none",
  padding: "8px 15px",
  borderRadius: "4px",
  cursor: "pointer",
  marginLeft: "5px"
});

export default App;
import { useState } from "react";
import { POSTS } from "./data";
import Card from "./components/Card";
import Filters from "./components/Filters";
import Form from "./components/Form";

function App() {
  const [tab, setTab] = useState("list"); // list | create | my
  const [posts, setPosts] = useState(POSTS);
  const [filter, setFilter] = useState({ q: "", type: "" });

  // Логика фильтрации (поиск + тип)
  const visiblePosts = posts.filter(p => 
    (filter.type === "" || p.type === filter.type) &&
    (p.title.toLowerCase().includes(filter.q.toLowerCase()) || p.desc.toLowerCase().includes(filter.q.toLowerCase()))
  );

  // Логика добавления (имитация автора "Я")
  const addPost = (data) => {
    const newPost = { ...data, id: Date.now(), date: new Date().toLocaleDateString(), status: "active", author: "me" };
    setPosts([newPost, ...posts]);
    setTab("my"); // перекидываем в личный кабинет
  };

  return (
    <div style={{ fontFamily: "sans-serif", background: "#F5F7FA", minHeight: "100vh" }}>
      {/* Шапка */}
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

      {/* Контент */}
      <main style={{ maxWidth: "800px", margin: "20px auto", padding: "0 15px" }}>
        
        {/* ЭКРАН 1: СПИСОК */}
        {tab === "list" && (
          <>
            <h1>Поиск вещей</h1>
            <Filters filter={filter} setFilter={setFilter} />
            {visiblePosts.map(p => <Card key={p.id} post={p} />)}
            {visiblePosts.length === 0 && <p>Ничего не найдено</p>}
          </>
        )}

        {/* ЭКРАН 2: ФОРМА */}
        {tab === "create" && (
          <>
            <h1>Добавить объявление</h1>
            <Form onAdd={addPost} />
          </>
        )}

        {/* ЭКРАН 3: МОИ ОБЪЯВЛЕНИЯ */}
        {tab === "my" && (
          <>
            <h1>Личный кабинет</h1>
            <p style={{color: "#666"}}>Здесь ваши объявления (author: "me")</p>
            {posts.filter(p => p.author === "me").map(p => <Card key={p.id} post={p} />)}
            {posts.filter(p => p.author === "me").length === 0 && <p>Вы пока ничего не создали.</p>}
          </>
        )}

      </main>
    </div>
  );
}

// Вспомогательный стиль для кнопок меню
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
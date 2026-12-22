import { useEffect, useState } from "react";
import { BUILDINGS } from "./data";
import Card from "./components/Card";
import Filters from "./components/Filters";
import Form from "./components/Form";

const API = "http://localhost:3001/api";
const td = { padding: 8, borderBottom: "1px solid #ddd", textAlign: "left" };

function App() {
  const [tab, setTab] = useState("list");
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [filter, setFilter] = useState({ q: "", type: "" });

  useEffect(() => {
    fetch(API + "/posts").then((r) => r.json()).then(setPosts);
  }, []);

  useEffect(() => {
    if (tab === "admin") fetch(API + "/users").then((r) => r.json()).then(setUsers);
  }, [tab]);

  const visiblePosts = posts.filter((p) =>
    (filter.type === "" || p.type === filter.type) &&
    (p.title.toLowerCase().includes(filter.q.toLowerCase()) || p.desc.toLowerCase().includes(filter.q.toLowerCase()))
  );

  async function addPost(data) {
    const res = await fetch(API + "/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, author: user.name }),
    });
    const post = await res.json();
    setPosts([post, ...posts]);
    setTab("my");
  }

  async function login(e) {
    e.preventDefault();
    const res = await fetch(API + "/login?email=" + encodeURIComponent(loginEmail));
    if (!res.ok) { alert("Пользователь с таким email не найден"); return; }
    const u = await res.json();
    setUser(u);
    setTab(u.role === "admin" ? "admin" : "list");
  }

  function logout() {
    setUser(null);
    setTab("list");
  }

  async function deletePost(id) {
    await fetch(API + "/posts/" + id, { method: "DELETE" });
    setPosts(posts.filter((p) => p.id !== id));
  }

  return (
    <div style={{ fontFamily: "sans-serif", background: "#F5F7FA", minHeight: "100vh" }}>
      <header style={{ background: "#fff", padding: "15px 0", borderBottom: "1px solid #ddd" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <strong style={{ fontSize: "20px", color: "#2563EB" }}>L&F Sfedu</strong>
          <nav>
            <button onClick={() => setTab("list")} style={btnStyle(tab === "list")}>Объявления</button>
            {user && <button onClick={() => setTab("create")} style={btnStyle(tab === "create")}>Создать</button>}
            {user && <button onClick={() => setTab("my")} style={btnStyle(tab === "my")}>Мои</button>}
            {user && user.role === "admin" && <button onClick={() => setTab("admin")} style={btnStyle(tab === "admin")}>Админка</button>}
            {!user
              ? <button onClick={() => setTab("login")} style={btnStyle(tab === "login")}>Войти</button>
              : <button onClick={logout} style={btnStyle(false)}>Выйти ({user.name})</button>}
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

        {tab === "login" && (
          <>
            <h1>Вход</h1>
            <form onSubmit={login} style={{ background: "#fff", padding: 20, borderRadius: 8, maxWidth: 400 }}>
              <label style={{ display: "block", marginBottom: 10 }}>Email:
                <input value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} style={{ width: "100%", padding: 8, marginTop: 4 }} />
              </label>
              <button type="submit" style={{ background: "#2563EB", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 4, cursor: "pointer" }}>Войти</button>
              <p style={{ color: "#6B7280", fontSize: 13 }}>Демо-почта: student@sfedu.ru (пользователь), admin@sfedu.ru (админ)</p>
            </form>
          </>
        )}

        {tab === "create" && user && (
          <>
            <h1>Добавить объявление</h1>
            <Form onAdd={addPost} />
          </>
        )}

        {tab === "my" && user && (
          <>
            <h1>Личный кабинет</h1>
            {posts.filter((p) => p.author === user.name).map((p) => <Card key={p.id} post={p} />)}
            {posts.filter((p) => p.author === user.name).length === 0 && <p>Вы пока ничего не создали.</p>}
          </>
        )}

        {tab === "admin" && user && user.role === "admin" && (
          <>
            <h1>Административная панель</h1>
            <h2>Пользователи</h2>
            <ul>{users.map((u) => <li key={u.id}>{u.name} — {u.email} — роль: {u.role}</li>)}</ul>
            <h2>Объявления</h2>
            <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
              <thead>
                <tr><th style={td}>Тип</th><th style={td}>Название</th><th style={td}>Автор</th><th style={td}>Статус</th><th style={td}></th></tr>
              </thead>
              <tbody>
                {posts.map((p) => (
                  <tr key={p.id}>
                    <td style={td}>{p.type === "found" ? "Найдено" : "Потеряно"}</td>
                    <td style={td}>{p.title}</td>
                    <td style={td}>{p.author}</td>
                    <td style={td}>{p.status}</td>
                    <td style={td}>
                      <button onClick={() => deletePost(p.id)} style={{ background: "#EF4444", color: "#fff", border: "none", borderRadius: 4, padding: "6px 10px", cursor: "pointer" }}>Удалить</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
import { useState } from "react";
import { BUILDINGS } from "../data";

export default function Form({ onAdd }) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("found");
  const [building, setBuilding] = useState(BUILDINGS[0]);
  const [desc, setDesc] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !desc) return alert("Заполните поля!");
    onAdd({ title, type, building, desc });
    setTitle(""); setDesc(""); // очистка
  };

  return (
    <form onSubmit={submit} style={{ background: "#fff", padding: "20px", borderRadius: "8px", maxWidth: "500px" }}>
      <h2>Новое объявление</h2>
      <div style={{ marginBottom: "10px" }}>
        <label style={{ display: "block", marginBottom: "5px" }}>Тип:</label>
        <select value={type} onChange={e => setType(e.target.value)} style={{ width: "100%", padding: "8px" }}>
          <option value="found">Нашёл</option>
          <option value="lost">Потерял</option>
        </select>
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label style={{ display: "block", marginBottom: "5px" }}>Название:</label>
        <input value={title} onChange={e => setTitle(e.target.value)} style={{ width: "100%", padding: "8px" }} />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label style={{ display: "block", marginBottom: "5px" }}>Корпус:</label>
        <select value={building} onChange={e => setBuilding(e.target.value)} style={{ width: "100%", padding: "8px" }}>
          {BUILDINGS.map(b => <option key={b}>{b}</option>)}
        </select>
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label style={{ display: "block", marginBottom: "5px" }}>Описание:</label>
        <textarea value={desc} onChange={e => setDesc(e.target.value)} rows="3" style={{ width: "100%", padding: "8px" }}></textarea>
      </div>
      <button type="submit" style={{ background: "#2563EB", color: "#fff", padding: "10px 20px", border: "none", borderRadius: "4px", cursor: "pointer" }}>Опубликовать</button>
    </form>
  );
}
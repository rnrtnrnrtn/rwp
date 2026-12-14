export default function Filters({ filter, setFilter }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <input 
        placeholder="Поиск..." 
        value={filter.q} 
        onChange={e => setFilter({ ...filter, q: e.target.value })}
        style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px", flex: 1 }}
      />
      <select 
        value={filter.type} 
        onChange={e => setFilter({ ...filter, type: e.target.value })}
        style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
      >
        <option value="">Все типы</option>
        <option value="found">Найдено</option>
        <option value="lost">Потеряно</option>
      </select>
    </div>
  );
}
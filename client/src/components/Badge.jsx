export default function Badge({ type }) {
  const styles = {
    found: { background: "#22C55E", color: "#fff" },
    lost: { background: "#F59E0B", color: "#fff" },
    active: { background: "#DCFCE7", color: "#166534" },
    closed: { background: "#E5E7EB", color: "#374151" }
  };
  const text = { found: "Найдено", lost: "Потеряно", active: "Активно", closed: "Закрыто" };
  return <span style={{ ...styles[type], padding: "4px 8px", borderRadius: "12px", fontSize: "12px", marginRight: "5px" }}>{text[type]}</span>;
}
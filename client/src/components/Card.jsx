import Badge from "./Badge";
export default function Card({ post }) {
  return (
    <div style={{ background: "#fff", padding: "16px", borderRadius: "8px", marginBottom: "10px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
      <div><Badge type={post.type} /><Badge type={post.status} /></div>
      <h3 style={{ margin: "10px 0 5px" }}>{post.title}</h3>
      <p style={{ color: "#6B7280", fontSize: "14px" }}>{post.building} · {post.date}</p>
      <p>{post.desc}</p>
    </div>
  );
}
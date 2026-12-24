const posts = [
  {id:1,type:"found",title:"Чёрные наушники Sony",building:"Корпус А",desc:"Найдены в ауд. 214.",date:"01.12.2026"},
  {id:2,type:"lost",title:"Студенческий билет",building:"Корпус Б",desc:"Потерян между 101 и столовой.",date:"30.11.2026"},
  {id:3,type:"found",title:"Ключи с синим брелоком",building:"Корпус В",desc:"Переданы на вахту.",date:"29.11.2026"},
  {id:4,type:"lost",title:"Белая бутылка",building:"Корпус Г",desc:"Забыта в спортзале.",date:"28.11.2026"}
];
const list = document.getElementById("list");
function render(){
  const q = document.getElementById("q").value.toLowerCase();
  const t = document.getElementById("fType").value;
  const vis = posts.filter(p => (!t || p.type===t) && (p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
  list.innerHTML = vis.map(p => `<article><h3>${p.title}</h3><p><span class="badge ${p.type}">${p.type==="found"?"Найдено":"Потеряно"}</span></p><p>${p.building} · ${p.date}</p><p>${p.desc}</p></article>`).join("") || "<p>Ничего не найдено.</p>";
}
document.getElementById("q").addEventListener("input", render);
document.getElementById("fType").addEventListener("change", render);
document.getElementById("f").addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const desc = document.getElementById("desc").value.trim();
  if(!title || !desc){ alert("Заполните название и описание!"); return; }
  posts.unshift({id:posts.length+1, type:document.getElementById("type").value, title, building:"Корпус А", desc, date:new Date().toLocaleDateString("ru-RU")});
  e.target.reset(); render();
});
render();
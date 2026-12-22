(()=>{
const $=id=>document.getElementById(id),q=$("q"),box=$("tags"),none=$("none"),menu=$("menu");
const posts=[...document.querySelectorAll(".post")],of=p=>p.querySelector(".mine").textContent.split(" · ");
for(const t of [...new Set(posts.flatMap(of))].sort()){
  const l=document.createElement("label"),c=document.createElement("input");
  c.type="checkbox";c.value=t;l.append(c,t);box.append(l);
}
function filter(){
  const picked=[...box.querySelectorAll("input:checked")].map(c=>c.value),s=q.value.trim().toLowerCase();let n=0;
  for(const p of posts){const ok=(!picked.length||of(p).some(t=>picked.includes(t)))&&p.textContent.toLowerCase().includes(s);p.hidden=!ok;n+=ok}
  menu.querySelector("summary").textContent="Filter by tags"+(picked.length?" ("+picked.length+")":"");
  none.textContent=n?"":"No posts match. Try another word or clear the tags.";
}
q.oninput=box.onchange=filter;
$("clear").onclick=()=>{box.querySelectorAll("input").forEach(c=>c.checked=false);filter()};
addEventListener("click",e=>{if(!menu.contains(e.target))menu.open=false});
addEventListener("keydown",e=>{if(e.key==="Escape")menu.open=false});
})();

(()=>{
const main=document.querySelector("main"),reader=document.getElementById("reader"),posts=[...document.querySelectorAll(".post")];
for(const p of posts){
  const h2=p.querySelector("h2"),a=document.createElement("a");a.href="#"+p.dataset.slug;a.append(...h2.childNodes);h2.append(a);
  p.onclick=()=>location.hash=p.dataset.slug;
}
const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
function route(){
  const p=posts.find(p=>p.dataset.slug===location.hash.slice(1));
  main.classList.toggle("reading",!!p);reader.hidden=!p;
  if(!p)return;
  const full=p.querySelector(".full").innerHTML.trim();
  reader.innerHTML=`<a href="#all">← All posts</a><p class="when" style="margin-top:24px">${esc(p.querySelector(".when").textContent)}</p><h1>${esc(p.querySelector("h2").textContent)}</h1><p class="mine">${esc(p.querySelector(".mine").textContent)}</p><div class="cover"></div><p class="lead">${esc(p.querySelector("h2 + p").textContent)}</p>${full||"<p><em>The full article is coming soon.</em></p>"}`;
  reader.querySelector(".cover").style.cssText=p.querySelector(".cover").style.cssText;
  scrollTo({top:0,behavior:"instant"});
}
addEventListener("hashchange",route);route();
})();

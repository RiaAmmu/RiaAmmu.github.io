// If the browser is showing an old copy of the blog, reload it once.
(()=>{
const snap=d=>[...d.querySelectorAll(".posts .post")].map(p=>p.dataset.slug+p.textContent).join("|");
const shown=snap(document); // taken before other scripts touch the posts
async function check(){
  try{
    const r=await fetch(location.pathname,{cache:"no-cache"});
    if(!r.ok)return;
    const latest=snap(new DOMParser().parseFromString(await r.text(),"text/html"));
    if(latest===shown)return sessionStorage.removeItem("reloaded");
    if(sessionStorage.getItem("reloaded")===latest)return; // never loop
    sessionStorage.setItem("reloaded",latest);
    location.reload();
  }catch(e){}
}
check();
addEventListener("pageshow",e=>{if(e.persisted)check()});
})();

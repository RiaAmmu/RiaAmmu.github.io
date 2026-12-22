(()=>{
const root=document.documentElement,system=matchMedia("(prefers-color-scheme:dark)");
let saved;try{saved=localStorage.getItem("theme")}catch(e){}
let button;
function set(t){root.dataset.theme=t;if(button)button.textContent=t==="dark"?"☀ Light":"☾ Dark"}
set(saved||(system.matches?"dark":"light"));
system.addEventListener("change",()=>{if(!saved)set(system.matches?"dark":"light")});
addEventListener("DOMContentLoaded",()=>{
  button=document.createElement("button");button.type="button";button.className="mode";
  button.setAttribute("aria-label","Switch between light and dark mode");
  button.onclick=()=>{saved=root.dataset.theme==="dark"?"light":"dark";set(saved);try{localStorage.setItem("theme",saved)}catch(e){}};
  document.querySelector("nav .w>div").append(button);set(root.dataset.theme);
});
})();

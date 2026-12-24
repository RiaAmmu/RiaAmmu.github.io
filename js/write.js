(()=>{
const API="https://api.github.com/repos/RiaAmmu/RiaAmmu.github.io/contents/Blogs/blogs.html";
const $=id=>document.getElementById(id),fields=["title","tags","summary","body"];
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};

let editing=null; // {slug, date} while changing an old post
// draft is saved as you type
try{const d=JSON.parse(store("draft")||"{}");fields.forEach(f=>$(f).value=d[f]||"")}catch(e){}
fields.forEach(f=>$(f).addEventListener("input",()=>!editing&&store("draft",JSON.stringify(Object.fromEntries(fields.map(k=>[k,$(k).value]))))));
const session=v=>{try{if(v===undefined)return sessionStorage.getItem("token");v===null?sessionStorage.removeItem("token"):sessionStorage.setItem("token",v)}catch(e){}};

const toHtml=t=>t.trim().split(/\n\s*\n/).map(b=>b.startsWith("## ")?`<h3>${esc(b.slice(3))}</h3>`:`<p>${esc(b).replace(/\n/g,"<br>")}</p>`).join("");
const date=()=>new Date().toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"});
const tagList=()=>[...new Set($("tags").value.split(",").map(t=>t.trim()).filter(Boolean))].join(" · ");

function render(){
  const has=["title","body"].some(f=>$(f).value.trim());
  $("preview").innerHTML=has?`<p class="when">${editing?esc(editing.date):date()}</p><h2>${esc($("title").value)}</h2><p>${esc(tagList())}</p><p class="lead">${esc($("summary").value)}</p>${$("body").value.trim()?toHtml($("body").value):""}`:"<p>Your preview appears here as you type.</p>";
}
fields.forEach(f=>$(f).addEventListener("input",render));
function tab(name){
  $("preview").hidden=name!=="preview";$("list").hidden=name!=="posts";
  for(const t of ["preview","posts"])$("tab-"+t).setAttribute("aria-pressed",t===name);
}
$("clear").onclick=()=>{
  if(!fields.some(f=>$(f).value.trim())||!confirm("Clear this draft? This cannot be undone."))return;
  store("draft",null);fields.forEach(f=>$(f).value="");render();say("Draft cleared.");
};
$("tab-preview").onclick=()=>tab("preview");$("tab-posts").onclick=()=>tab("posts");

const decode=b=>new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g,"")),c=>c.charCodeAt(0)));
const encode=s=>{let bin="";new TextEncoder().encode(s).forEach(x=>bin+=String.fromCharCode(x));return btoa(bin)};

const MARK='<div class="posts">';
let timer;
// success messages fade; errors stay until closed; "Working…" stays until replaced
function say(m,error){
  const t=$("status");clearTimeout(timer);
  t.querySelector("span").textContent=m;t.hidden=!m;
  t.classList.toggle("error",!!error);t.querySelector("button").hidden=!error;
  if(m&&!error&&m!=="Working…")timer=setTimeout(()=>t.hidden=true,4000);
}
$("status").querySelector("button").onclick=()=>say("");
const restore=()=>{let d={};try{d=JSON.parse(store("draft")||"{}")}catch(e){}fields.forEach(f=>$(f).value=d[f]||"")};
function stopEdit(){editing=null;restore();$("send").textContent="Publish";$("cancel").hidden=true;$("clear").hidden=false;$("required").textContent="All fields are required.";render()}
$("cancel").onclick=()=>{stopEdit();say("Edit cancelled.")};

async function github(options){
  const token=$("token").value.trim();
  if(!token)throw new Error("Paste your GitHub access token first.");
  const headers={Authorization:`Bearer ${token}`,Accept:"application/vnd.github+json"};
  const r=await fetch(API,{headers,cache:"no-store",...options});
  if(!r.ok)throw new Error(`GitHub returned error ${r.status}. Check that the token has Contents: Read and write, then try again.`);
  return r.json();
}
async function read(){
  const file=await github(),html=decode(file.content);
  if(!html.includes(MARK))throw new Error("The posts list was not found. Upload the latest blogs.html first.");
  return {html,sha:file.sha};
}
const save=(message,html,sha)=>github({method:"PUT",body:JSON.stringify({message,content:encode(html),sha})});
// where one post starts and ends inside blogs.html
function range(html,slug){
  const a=html.indexOf(`<article class="post" data-slug="${slug}">`);
  if(a<0)throw new Error("That post no longer exists. Load your posts again.");
  return [a,html.indexOf("</article>",a)+10];
}
const parse=block=>new DOMParser().parseFromString(block,"text/html").querySelector("article");
const text=el=>{const c=el.cloneNode(true);c.querySelectorAll("br").forEach(b=>b.replaceWith("\n"));return c.textContent.trim()};

function list(html){
  $("list").textContent="";
  for(const post of new DOMParser().parseFromString(html,"text/html").querySelectorAll(".post")){
    const li=document.createElement("li"),name=document.createElement("span"),slug=post.dataset.slug;
    name.textContent=post.querySelector("h2").textContent;li.append(name);
    for(const [label,action] of [["Edit",edit],["Delete",remove]]){
      const b=document.createElement("button");b.type="button";b.textContent=label;
      b.onclick=()=>run(()=>action(slug,name.textContent));li.append(b);
    }
    $("list").append(li);
  }
}
async function run(task){
  document.querySelectorAll("main button").forEach(b=>b.disabled=true);
  try{say("Working…");await task()}catch(e){say(e.message,true)}
  document.querySelectorAll("main button").forEach(b=>b.disabled=false);
}
async function edit(slug){
  const {html}=await read(),post=parse(html.slice(...range(html,slug))),full=post.querySelector(".full");
  const blocks=[...full.children];
  if([...full.querySelectorAll("*")].some(e=>!["P","H3","BR"].includes(e.tagName))&&!confirm("This article has formatting the editor cannot keep, such as links or lists. Continue and lose it?"))return say("Edit cancelled.");
  editing={slug,date:post.querySelector(".when").textContent};
  $("title").value=post.querySelector("h2").textContent;
  $("tags").value=post.querySelector(".mine").textContent.split(" · ").join(", ");
  $("summary").value=post.querySelector("h2 + p").textContent;
  $("body").value=blocks.map(e=>(e.tagName==="H3"?"## ":"")+text(e)).join("\n\n");
  $("send").textContent="Save changes";if(!blocks.length)$("required").textContent="All fields are required, except Article for this older post.";$("cancel").hidden=false;$("clear").hidden=true;render();tab("preview");
  say("Editing this post. The date and link stay the same.");scrollTo(0,0);
}
async function remove(slug,title){
  if(!confirm(`Delete "${title}" from your live blog?`))return say("Nothing was deleted.");
  const {html,sha}=await read(),[a,b]=range(html,slug),next=html.slice(0,a).replace(/\n$/,"")+html.slice(b);
  await save(`Delete blog post: ${title}`,next,sha);
  if(editing&&editing.slug===slug)stopEdit();
  list(next);say("Deleted. Your blog updates in a few minutes.");
}
const unlock=()=>run(async()=>{
  list((await read()).html);
  const token=$("token").value.trim();
  session(token);store("token",$("keep").checked?token:null);
  $("lock").hidden=true;$("app").hidden=false;render();say("");
});
$("unlock").onclick=unlock;
$("token").addEventListener("keydown",e=>{if(e.key==="Enter")unlock()});
$("relock").onclick=()=>{
  if(editing)stopEdit();
  session(null);store("token",null);$("token").value="";$("keep").checked=false;$("list").textContent="";
  $("app").hidden=true;$("lock").hidden=false;say("Locked.");
};
$("token").value=session()||store("token")||"";$("keep").checked=!!store("token");
// already have a token: go straight to the editor, and show the unlock screen only if it fails
if($("token").value){$("lock").hidden=true;unlock().then(()=>{if($("app").hidden)$("lock").hidden=false})}

$("send").onclick=()=>{
  const needed=editing?["title","tags","summary"]:fields;
  if(needed.some(f=>!$(f).value.trim())||!tagList())return say("Fill in all fields first.",true);
  if(!confirm(editing?"Save these changes to your live site?":"Publish this post to your live site?"))return;
  run(async()=>{
    const {html,sha}=await read(),title=$("title").value.trim();
    let slug=editing&&editing.slug;
    if(!slug){
      const base=title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"post";let n=2;slug=base;
      while(slug==="all"||html.includes(`data-slug="${slug}"`))slug=`${base}-${n++}`;
    }
    const body=$("body").value.trim();
    const post=`<article class="post" data-slug="${slug}"><div class="cover"></div><div><p class="when">${esc(editing?editing.date:date())}</p><h2>${esc(title)}</h2><p>${esc($("summary").value.trim())}</p><p class="mine">${esc(tagList())}</p><div class="full" hidden>${body?toHtml(body):""}</div></div></article>`;
    let next;
    if(editing){const [a,b]=range(html,slug);next=html.slice(0,a)+post+html.slice(b)}
    else next=html.replace(MARK,()=>MARK+"\n"+post);
    await save(`${editing?"Edit":"Add"} blog post: ${title}`,next,sha);
    const was=editing;
    if(!was)store("draft",null);
    stopEdit();list(next);
    say(was?"Changes saved. Your blog updates in a few minutes.":"Published. It should appear on your blog in a few minutes.");
  });
};
})();

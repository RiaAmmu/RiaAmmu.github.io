(()=>{
const c=document.getElementById("sky"),x=c.getContext("2d"),R=Math.random;
const still=matchMedia("(prefers-reduced-motion:reduce)"),dark={get matches(){return document.documentElement.dataset.theme==="dark"}};
let W,H,D,stars=[],shots=[],next=1,last=0,t=0,id;
function size(){
  const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  D=Math.hypot(W,H)/2;
  stars=Array.from({length:Math.min(320,W*H/4200|0)},()=>({r:Math.sqrt(R())*D,a:R()*7,s:R()*1.6+.5,p:R()*7,k:R()*3|0}));
}
function draw(now){
  const dt=Math.min((now-last)/1000||0,.05);last=now;t+=dt;
  const col=dark.matches?["#fbf7ee","#cfb4e2","#bccbae"]:["#5b3a6e","#6f8560","#b08d4f"];
  x.clearRect(0,0,W,H);
  for(const s of stars){
    const a=s.a+t*.012;
    x.globalAlpha=.3+.45*(.5+.5*Math.sin(t*1.5+s.p));x.fillStyle=col[s.k];
    x.beginPath();x.arc(W/2+Math.cos(a)*s.r,H/2+Math.sin(a)*s.r,s.s,0,7);x.fill();
  }
  if(!still.matches&&t>next){shots.push({x:R()*W,y:R()*H*.5,life:0});next=t+1.5+R()*2.5}
  shots=shots.filter(s=>(s.life+=dt)<1.1);
  for(const s of shots){
    const hx=s.x+s.life*520,hy=s.y+s.life*260,g=x.createLinearGradient(hx,hy,hx-130,hy-65);
    g.addColorStop(0,col[0]);g.addColorStop(1,"transparent");
    x.globalAlpha=Math.sin(s.life/1.1*Math.PI)*.8;x.strokeStyle=g;x.lineWidth=2;
    x.beginPath();x.moveTo(hx,hy);x.lineTo(hx-130,hy-65);x.stroke();
  }
  id=still.matches?0:requestAnimationFrame(draw);
}
function start(){cancelAnimationFrame(id);id=requestAnimationFrame(draw)}
addEventListener("resize",()=>{size();start()});still.onchange=start;new MutationObserver(start).observe(document.documentElement,{attributeFilter:["data-theme"]});
size();start();
})();

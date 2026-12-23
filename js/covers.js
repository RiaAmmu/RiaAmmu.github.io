// Draws a cover for each post. The post's data-slug is the random seed, so a post keeps its pattern.
(()=>{
const colors=["#5b3a6e","#46563f","#a9b89a","#d9cbe3","#b08d4f"];
for(const post of document.querySelectorAll(".post")){
  let seed=[...post.dataset.slug].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
  const rand=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;
  const pick=()=>colors[rand()*colors.length|0];
  const tags=post.querySelector(".mine").textContent;
  const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  let art="",bg="#efe4d0";
  if(/Data|Machine Learning/.test(tags)){          // rising bars and a trend line
    let line="";
    for(let i=0;i<8;i++){
      const x=92+i*28,h=40+i*16+rand()*40;
      art+=`<rect x="${x}" y="${260-h}" width="18" height="${h}" rx="6" fill="${pick()}" opacity=".75"/>`;
      line+=`${x+9},${235-h} `;
    }
    art+=`<polyline points="${line}" fill="none" stroke="#5b3a6e" stroke-width="3"/>`;
  }else if(/Space/.test(tags)){                    // stars, orbits and a moon
    bg="#2f2a45";
    for(let i=0;i<70;i++)art+=dot(rand()*400,rand()*260,rand()*1.8+.4,"#fbf7ee",.4+rand()*.6);
    for(let i=1;i<4;i++)art+=`<ellipse cx="200" cy="130" rx="${55*i}" ry="${22*i}" fill="none" stroke="#d9cbe3" opacity=".5" transform="rotate(-18 200 130)"/>`;
    art+=dot(200,130,38,"#efe4d0")+dot(188,118,8,"#a9b89a")+dot(214,142,5,"#a9b89a")+dot(90+rand()*40,165,9,"#b08d4f");
  }else if(/Travel/.test(tags)){                   // hills, sun and a trail
    art+=dot(120+rand()*160,65,32,"#b08d4f",.8);
    ["#d9cbe3","#a9b89a","#46563f"].forEach((c,i)=>{
      let d=`M0 260V${130+i*40}`;
      for(let x=80;x<=400;x+=80)d+=`L${x} ${100+i*45+rand()*60}`;
      art+=`<path d="${d}V260Z" fill="${c}"/>`;
    });
    art+=`<path d="M30 250Q150 190 210 225T370 175" fill="none" stroke="#fbf7ee" stroke-width="3" stroke-dasharray="8 8"/>`;
  }else{                                           // any other topic: overlapping shapes
    for(let i=0;i<22;i++)art+=dot(rand()*400,rand()*260,15+rand()*55,pick(),.55);
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="${bg}"/>${art}</svg>`;
  post.querySelector(".cover").style.cssText=`background:url("data:image/svg+xml,${encodeURIComponent(svg)}") center/cover`;
}
})();

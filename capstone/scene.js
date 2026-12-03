/* Latar sawah (dipakai index.html & dokumentasi.html) */
(function(){
const palm=`<symbol id="palm" viewBox="0 0 100 200"><path d="M50 200Q58 120 48 42" stroke="#3a4a2c" stroke-width="4" fill="none"/><g stroke="#2d5a30" stroke-width="3" fill="none" stroke-linecap="round"><path d="M48 42Q20 18 0 48"/><path d="M48 42Q26 36 6 70"/><path d="M48 42Q40 10 22 6"/><path d="M48 42Q56 8 78 8"/><path d="M48 42Q76 22 100 50"/><path d="M48 42Q72 38 94 72"/></g></symbol>`;
const uses=[[-20,230,120,240],[110,300,80,160],[250,310,100,200],[880,365,50,100],[1060,320,90,180],[1180,260,110,220],[1400,330,90,180],[1520,270,110,220]]
 .map(([x,y,w,h])=>`<use href="#palm" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("");
let hedge="";for(let x=0;x<1640;x+=15){const r=16+Math.random()*14;hedge+=`<circle cx="${x}" cy="${430-r*.45}" r="${r}" fill="url(#hg)"/>`}
let fb="";for(let i=0;i<6;i++)fb+=`<path class="fb" style="animation-delay:-${i*10}s;animation-duration:${50+i*8}s" transform="translate(0 ${70+i*38})" d="M0 0q6-7 12 0q6-7 12 0" stroke="#2b3a55" stroke-width="1.4" fill="none"/>`;
const lg=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
document.body.insertAdjacentHTML("afterbegin",`
<svg id="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><defs>${palm}
${lg("sk","#5a9bc8","#f4e6b6").replace('<stop offset="0"','<stop offset="0"').replace('stop-color="#f4e6b6"','stop-color="#f4e6b6"')}
<radialGradient id="sun"><stop offset="0" stop-color="#fff3c0"/><stop offset=".35" stop-color="#ffe7a0" stop-opacity=".7"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient>
${lg("mt","#7f8bab","#c3c8d4")}${lg("mt2","#b3bfcf","#dfe0d4")}${lg("hg","#4f8c3a","#244f22")}
${lg("w1","#c9dde0","#ebe5c6")}${lg("gr","#a1d16d","#7fb552")}${lg("gd","#e6c564","#cfa43f")}${lg("gr2","#7ab444","#5b9534")}${lg("gd2","#dbb754","#b88a2c")}
<filter id="b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="16"/></filter><filter id="b2"><feGaussianBlur stdDeviation="7"/></filter></defs>
<rect width="1600" height="900" fill="url(#sk)"/>
<circle cx="1300" cy="560" r="400" fill="url(#sun)"/>
<g filter="url(#b)" fill="#fff" opacity=".85"><ellipse cx="250" cy="90" rx="260" ry="50"/><ellipse cx="430" cy="140" rx="200" ry="32"/><ellipse cx="920" cy="330" rx="340" ry="46"/><ellipse cx="1220" cy="250" rx="220" ry="30"/></g>
<g filter="url(#b2)" fill="#fff" opacity=".75"><circle cx="470" cy="215" r="24"/><circle cx="500" cy="175" r="22"/><circle cx="535" cy="135" r="26"/></g>
<path d="M1000 430Q1250 350 1400 392Q1500 405 1600 430Z" fill="url(#mt2)"/>
<path d="M0 430Q200 400 330 320Q420 250 462 245Q500 250 590 320Q720 400 1000 430Z" fill="url(#mt)"/>
<g>${fb}</g>${uses}${hedge}
<rect y="430" width="1600" height="46" fill="url(#w1)"/><rect y="476" width="1600" height="70" fill="url(#gr)"/><rect y="546" width="1600" height="76" fill="url(#gd)"/>
<rect y="622" width="1600" height="70" fill="url(#w1)"/><rect y="692" width="1600" height="90" fill="url(#gr2)"/><rect y="782" width="1600" height="118" fill="url(#gd2)"/>
<ellipse cx="1260" cy="452" rx="280" ry="8" fill="#fff6c8" opacity=".6"/><ellipse cx="1260" cy="652" rx="300" ry="9" fill="#fff6c8" opacity=".5"/>
<g fill="#9a7242" opacity=".75"><rect y="474" width="1600" height="3"/><rect y="544" width="1600" height="3"/><rect y="620" width="1600" height="3"/><rect y="690" width="1600" height="3"/><rect y="780" width="1600" height="3"/></g></svg>
<svg id="field"></svg>`);
function field(){
 const W=innerWidth,f=document.getElementById("field"),G=["#3f7d2a","#5b9a34","#7cb544","#2f6b22"];
 f.setAttribute("viewBox",`0 0 ${W} 260`);f.setAttribute("preserveAspectRatio","none");
 let h=`<rect y="235" width="${W}" height="25" fill="#d9b552"/>`;
 for(let i=0;i<W/5;i++){
  const x=i*5+Math.random()*5,H=70+Math.random()*150,b=(Math.random()-.5)*50,c=G[i%4];
  h+=`<g class="st" style="animation-delay:-${(Math.random()*4).toFixed(1)}s;transform-origin:${x}px 260px"><path d="M${x} 260Q${x+b*.2} ${260-H*.6} ${x+b} ${260-H}" stroke="${c}" stroke-width="1.7" fill="none"/>`;
  if(Math.random()>.5)for(let k=0;k<5;k++)h+=`<ellipse cx="${x+b+(k%2?3:-3)}" cy="${260-H+k*6}" rx="3.2" ry="6.5" fill="${k%2?"#f2c340":"#e8ac2c"}" transform="rotate(${(k%2?18:-18)} ${x+b} ${260-H})"/>`;
  h+=`</g>`}
 f.innerHTML=h}
function wereng(){
 const s=`<svg viewBox="0 0 40 24"><ellipse cx="17" cy="13" rx="13" ry="7" fill="#6e4421"/><ellipse cx="15" cy="10" rx="11" ry="3.5" fill="#c9a870" opacity=".6"/><circle cx="31" cy="12" r="4.5" fill="#4d2f14"/><path d="M8 18l-6 5M16 19l-3 5M24 18l4 5M34 8l5-4" stroke="#3a230f" stroke-width="1.4"/></svg>`;
 [0,1,2].forEach(d=>{const e=document.createElement("div");e.className="wereng";e.innerHTML=s;e.style.bottom=12+d*26+"px";
  e.style.animationDuration=11+d*3+"s";e.style.animationDelay=-d*4+"s";document.body.appendChild(e)})}
field();wereng();let t;addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(field,200)});
})();

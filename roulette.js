(()=>{const W=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const R=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36],col=n=>n==0?"#087a3e":R.includes(n)?"#c4192e":"#151515",A=360/37;
const pt=(a,r)=>[150+r*Math.sin(a*Math.PI/180),150-r*Math.cos(a*Math.PI/180)].map(v=>v.toFixed(2)).join(" ");
const seg=(a,r1,r2)=>`M${pt(a-A/2,r1)}A${r1} ${r1} 0 0 1 ${pt(a+A/2,r1)}L${pt(a+A/2,r2)}A${r2} ${r2} 0 0 0 ${pt(a-A/2,r2)}Z`;
const wheel='<circle cx="150" cy="150" r="149" fill="#4a2c0f"/><circle cx="150" cy="150" r="142" fill="#d4af37"/>'+W.map((n,i)=>{const a=i*A,[x,y]=pt(a,127).split(" ");return `<path d="${seg(a,140,113)}" fill="${col(n)}" stroke="#d4af37" stroke-width=".8"/><path d="${seg(a,113,92)}" fill="${col(n)}" opacity=".75" stroke="#d4af37" stroke-width=".8"/><text x="${x}" y="${y}" fill="#fff" font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central" transform="rotate(${a} ${x} ${y})">${n}</text><path data-g="${n}" d="${seg(a,140,92)}" fill="#ffe600" fill-opacity="0" stroke="#ffe600" stroke-opacity="0" stroke-width="2"/>`}).join("")+'<circle cx="150" cy="150" r="92" fill="#6b3f17" stroke="#d4af37" stroke-width="4"/><circle cx="150" cy="150" r="55" fill="#8a5a24" stroke="#d4af37" stroke-width="2"/><path d="M150 105V195M105 150H195" stroke="#e8e8e8" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="150" r="15" fill="#e8e8e8"/>';
const C=[200,500,1000,5000,10000,50000,100000,300000],CC=["#2563eb","#c4192e","#087a3e","#7c3aed","#d97706","#0891b2","#be185d","#111"],short=v=>v>=1000?v/1000+"K":v;
let turn=0,ball=0,last=null,hist=[];
const open=()=>{let bets={},chip=200,busy=false;const o=document.createElement("div");
 o.style.cssText="position:fixed;inset:0;z-index:999;overflow:auto;background:#06231a;color:#fff;padding:12px 10px 90px;text-align:center";
 const b=(k,t,bg,st="")=>`<button type="button" data-k="${k}" style="position:relative;background:${bg||"#0c3b2a"};color:#fff;border:1px solid #d4af37;padding:7px 0;font-size:11px;font-weight:700;min-width:0;${st}">${t}<i></i></button>`;
 const g=(n,x)=>`<div style="display:grid;grid-template-columns:repeat(${n},1fr)">${x}</div>`;
 o.innerHTML=`<button class="btn ghost" data-c="close">‹ Lobby</button> <b style="color:#f6c945;letter-spacing:2px">ROULETTE ROOM</b><div id="rbox"><svg viewBox="0 0 300 300" style="width:100%;max-width:220px"><g id="rw" style="transform-origin:150px 150px;transition:transform 6s cubic-bezier(.15,.6,.2,1)">${wheel}</g><g id="rb" style="transform-origin:150px 150px;transition:transform 6s cubic-bezier(.2,.7,.2,1)"><circle cx="150" cy="30" r="6" fill="#fff" stroke="#999"/></g><text id="rr" x="150" y="163" fill="#111" font-size="24" font-weight="800" text-anchor="middle"></text></svg><p id="rm" role="status"></p></div><p id="rh"></p>
<div style="max-width:440px;margin:auto"><div style="display:grid;grid-template-columns:repeat(14,minmax(0,1fr))">${b(0,0,col(0),"grid-row:span 3")}${[3,2,1].map(s=>Array.from({length:12},(_,i)=>b(i*3+s,i*3+s,col(i*3+s))).join("")+b("c"+s,"2:1")).join("")}</div>${g(3,b("d1","1st 12")+b("d2","2nd 12")+b("d3","3rd 12"))}${g(6,b("low","1–18")+b("even","EVEN")+b("red","RED","#c4192e")+b("black","BLK","#151515")+b("odd","ODD")+b("high","19–36"))}</div>
<p id="rt"></p><div style="display:flex;gap:8px;overflow-x:auto;padding:6px 0">${C.map((v,i)=>`<button type="button" data-v="${v}" style="flex:0 0 56px;height:56px;border-radius:50%;background:${CC[i]};color:#fff;border:4px dashed #fff;font-weight:800">${short(v)}</button>`).join("")}</div>
<button class="btn" data-c="spin" style="width:100%">SPIN</button><p><button class="btn ghost" data-c="clear">Clear</button> <button class="btn ghost" data-c="again">Rebet</button> <button class="btn ghost" data-c="x2">x2 Double</button></p>`;
 document.body.appendChild(o);const q=s=>o.querySelector(s),msg=t=>q("#rm").textContent=t;
 const paint=()=>{o.querySelectorAll("[data-k]").forEach(e=>{const v=bets[e.dataset.k],m=e.querySelector("i");m.textContent=v?short(v):"";m.style.cssText=v?"position:absolute;right:0;top:0;background:#ffd84d;color:#000;border-radius:20px;padding:0 2px;font:700 8px sans-serif":""});
  o.querySelectorAll("[data-v]").forEach(e=>e.style.outline=+e.dataset.v===chip?"3px solid #ffe600":"none");
  q("#rt").textContent=`Numbers ${Object.keys(bets).filter(k=>!isNaN(k)).length}/20 · Total TZS ${Object.values(bets).reduce((a,v)=>a+v,0).toLocaleString()}`};
 const zoom=on=>{q("#rbox").style.cssText=on?"position:fixed;inset:0;z-index:2;background:#06231a;display:flex;flex-direction:column;align-items:center;justify-content:center":"";q("#rbox svg").style.maxWidth=on?"min(100vw,75vh)":"220px"};
 const glow=list=>o.querySelectorAll("[data-g]").forEach(p=>{const on=list.includes(p.dataset.g);p.setAttribute("fill-opacity",on?".45":"0");p.setAttribute("stroke-opacity",on?"1":"0")});
 paint();
 o.onclick=async e=>{const t=e.target.closest("button");if(!t||busy)return;const {k,c,v}=t.dataset;
  if(v){chip=+v;return paint()}
  if(k!==undefined){if(!bets[k]&&!isNaN(k)&&Object.keys(bets).filter(x=>!isNaN(x)).length>=20)return msg("Maximum 20 numbers");bets[k]=(bets[k]||0)+chip;glow(Object.keys(bets));return paint()}
  if(c==="close")return o.remove();if(c==="x2"){Object.keys(bets).forEach(k=>bets[k]*=2);return paint()}if(c==="clear"){bets={};glow([]);return paint()}
  if(c==="again"){if(last){bets={...last};glow(Object.keys(bets));paint()}return}
  if(!Object.keys(bets).length)return msg("Choose a coin, then tap the table");
  busy=true;msg("Spinning…");q("#rr").textContent="";zoom(true);glow(Object.keys(bets));
  const {data,error}=await window.sbc.rpc("roulette_spin",{p_bets:bets});
  if(error){busy=false;zoom(false);return msg(error.message)}
  const at=W.indexOf(data.result)*A;turn+=2160+(360-((turn+at)%360))%360;ball-=2520;
  q("#rw").style.transform=`rotate(${turn}deg)`;q("#rb").style.transform=`rotate(${ball}deg)`;
  setTimeout(()=>{last={...bets};hist=[data.result,...hist].slice(0,10);q("#rr").textContent=data.result;
   msg(data.payout>0?`🎉 You won TZS ${Number(data.payout).toLocaleString()}! Balance: TZS ${Number(data.balance).toLocaleString()}`:`No win. Balance: TZS ${Number(data.balance).toLocaleString()}`);
   q("#rh").innerHTML="Last: "+hist.map(n=>`<b style="background:${col(n)};padding:2px 6px;border-radius:6px">${n}</b>`).join(" ");
   setTimeout(()=>{busy=false;bets={};glow([]);paint();zoom(false)},3000)},6200)}};
window.openRoulette=open;
const tile=document.querySelector("#ct .tile");
if(tile){tile.style.padding="0";tile.style.overflow="hidden";tile.innerHTML=`<svg viewBox="0 0 300 300" style="width:100%;display:block;background:radial-gradient(#1d7a35,#06210f)" aria-label="Roulette">${wheel}<text x="150" y="176" text-anchor="middle" font-size="54" font-weight="900" font-style="italic" fill="#ffd21f" stroke="#5a1200" stroke-width="8" paint-order="stroke">ROULETTE</text></svg>`}})();

(()=>{const W=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const R=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36],col=n=>n==0?"#087a3e":R.includes(n)?"#c4192e":"#151515",A=360/37;
const pt=(a,r)=>[150+r*Math.sin(a*Math.PI/180),150-r*Math.cos(a*Math.PI/180)].map(v=>v.toFixed(2)).join(" ");
const wheel='<circle cx="150" cy="150" r="148" fill="#6b4a12"/>'+W.map((n,i)=>{const a=i*A,[x,y]=pt(a,122).split(" ");return `<path d="M150 150L${pt(a-A/2,140)}A140 140 0 0 1 ${pt(a+A/2,140)}Z" fill="${col(n)}" stroke="#d4af37" stroke-width=".6"/><text x="${x}" y="${y}" fill="#fff" font-size="10" text-anchor="middle" dominant-baseline="middle" transform="rotate(${a} ${x} ${y})">${n}</text>`}).join("")+'<circle cx="150" cy="150" r="85" fill="#3a2a0a" stroke="#d4af37" stroke-width="3"/>';
let turn=0,ball=0,last=[],hist=[];
const open=()=>{const sel=new Set(),o=document.createElement("div");let busy=false;
 o.style.cssText="position:fixed;inset:0;z-index:999;overflow:auto;background:#0a1122;color:#fff;padding:14px 12px 90px;text-align:center";
 const b=(k,t,bg)=>`<button type="button" data-k="${k}" style="background:${bg||"#152037"};color:#fff;border:2px solid transparent;border-radius:8px;padding:10px 2px;font-weight:700">${t}</button>`;
 o.innerHTML=`<button class="btn ghost" data-c="close">✕ Close</button><h2>Roulette</h2><svg viewBox="0 0 300 300" style="width:100%;max-width:340px"><g id="rw" style="transform-origin:150px 150px;transition:transform 5s cubic-bezier(.15,.6,.2,1)">${wheel}</g><g id="rb" style="transform-origin:150px 150px;transition:transform 5s cubic-bezier(.2,.7,.2,1)"><circle cx="150" cy="46" r="6" fill="#fff"/></g><text id="rr" x="150" y="162" fill="#fff" font-size="36" text-anchor="middle"></text></svg><p id="rm" role="status"></p><p id="rh"></p>
<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px">${b(0,0,col(0))}${Array.from({length:36},(_,i)=>b(i+1,i+1,col(i+1))).join("")}</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:8px">${[["d1","1st 12"],["d2","2nd 12"],["d3","3rd 12"],["c1","Column 1"],["c2","Column 2"],["c3","Column 3"],["low","1–18"],["even","Even"],["red","Red","#c4192e"],["black","Black","#151515"],["odd","Odd"],["high","19–36"]].map(a=>b(...a)).join("")}</div>
<p>Numbers pay 35:1 · Dozens and columns 2:1 · Others 1:1. Zero loses outside bets.</p><input id="rc" inputmode="numeric" placeholder="Stake per selection (TZS)" style="width:100%"><p id="rt"></p>
<button class="btn" data-c="spin" style="width:100%">SPIN</button><button class="btn ghost" data-c="clear">Clear</button> <button class="btn ghost" data-c="again">Repeat last</button>`;
 document.body.appendChild(o);const q=s=>o.querySelector(s),msg=t=>q("#rm").textContent=t;
 const paint=()=>{o.querySelectorAll("[data-k]").forEach(e=>e.style.borderColor=sel.has(e.dataset.k)?"#ffd84d":"transparent");const n=[...sel].filter(k=>!isNaN(k)).length;q("#rt").textContent=`Numbers: ${n}/20 · Selections: ${sel.size} · Total: TZS ${(sel.size*(+q("#rc").value||0)).toLocaleString()}`};
 q("#rc").oninput=paint;paint();
 o.onclick=async e=>{const t=e.target.closest("button");if(!t||busy)return;const k=t.dataset.k,c=t.dataset.c;
  if(k!==undefined){if(sel.has(k))sel.delete(k);else{if(!isNaN(k)&&[...sel].filter(v=>!isNaN(v)).length>=20)return msg("Maximum 20 numbers");sel.add(k)}return paint()}
  if(c==="close")return o.remove();if(c==="clear"){sel.clear();return paint()}if(c==="again"){last.forEach(v=>sel.add(v));return paint()}
  const chip=+q("#rc").value;if(!sel.size||!(chip>0))return msg("Choose numbers and enter your stake");
  busy=true;msg("Spinning…");q("#rr").textContent="";
  const {data,error}=await window.sbc.rpc("roulette_spin",{p_picks:[...sel],p_chip:chip});
  if(error){busy=false;return msg(error.message)}
  const at=W.indexOf(data.result)*A;turn+=1800+(360-((turn+at)%360))%360;ball-=2160;
  q("#rw").style.transform=`rotate(${turn}deg)`;q("#rb").style.transform=`rotate(${ball}deg)`;
  setTimeout(()=>{busy=false;last=[...sel];hist=[data.result,...hist].slice(0,10);q("#rr").textContent=data.result;
   msg(data.payout>0?`🎉 You won TZS ${Number(data.payout).toLocaleString()}! Balance: TZS ${Number(data.balance).toLocaleString()}`:`No win. Balance: TZS ${Number(data.balance).toLocaleString()}`);
   q("#rh").innerHTML="Last: "+hist.map(n=>`<b style="background:${col(n)};padding:2px 6px;border-radius:6px">${n}</b>`).join(" ")},5200)}};
window.openRoulette=open})();

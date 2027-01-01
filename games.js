(()=>{const S=["🍒","🍋","🔔","⭐","💎","7️⃣"],W=[0,2,0,1.2,0,1.5,0,2,1.2,1.5],WC={0:"#a51d2d",1.2:"#1d4ed8",1.5:"#7c3aed",2:"#d4a017"},R={1:"A",11:"J",12:"Q",13:"K"};
const tx=(x,y,s,t,f="#fff")=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="900" text-anchor="middle" fill="${f}">${t}</text>`;
const rc=(x,y,w,h,f,r=8,a="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const cir=(x,y,r,f,a="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const gold="#f6c945",edge='stroke="#8a5a00" stroke-width="3"';
/* id: jina, rangi, chaguo, maelezo, picha ya logo */
const G={coin:["COIN FLIP","#1d4ed8",["Heads","Tails"],"Win pays x1.95",cir(60,48,34,gold,edge)+cir(60,48,25,"none",edge)+tx(60,60,34,"H","#8a5a00")],
dice:["LUCKY DICE","#b91c1c",["Under 7","Seven","Over 7"],"Under/Over x2.3 · Seven x5.7",rc(22,24,40,40,"#fff",8,'transform="rotate(-14 42 44)"')+rc(60,32,40,40,"#fff",8,'transform="rotate(12 80 52)"')+[[34,36],[42,44],[50,52],[72,42],[88,42],[72,62],[88,62]].map(p=>cir(...p,4,"#b91c1c")).join("")],
card:["HIGH LOW","#047857",["Low","High"],"Low A–6 · High 8–K · 7 loses · x2.07",rc(28,18,40,58,"#fff",6,'transform="rotate(-12 48 47)"')+rc(54,18,40,58,"#fff",6,'transform="rotate(12 74 47)"')+tx(46,56,30,"♠","#111")+tx(76,56,30,"♥","#c4192e")],
wheel:["MONEY WHEEL","#7e22ce",["Spin"],"x0, x1.2, x1.5 or x2",cir(60,48,34,gold,edge)+W.map((m,i)=>`<path d="M60 48L${60+29*Math.sin(i*.628)} ${48-29*Math.cos(i*.628)}A29 29 0 0 1 ${60+29*Math.sin(i*.628+.628)} ${48-29*Math.cos(i*.628+.628)}Z" fill="${WC[m]}"/>`).join("")+cir(60,48,7,gold)],
slots:["ARENA SLOT","#c2410c",["Spin"],"Three alike x20 · Two alike returns stake",rc(16,20,88,56,gold,10,edge)+[22,48,74].map(x=>rc(x,28,24,40,"#fff",3)+tx(x+12,59,32,"7","#c4192e")).join("")],
number:["LUCKY NUMBER","#0e7490",["1","2","3","4","5","6","7","8","9","10"],"Correct number x9.5",cir(40,56,20,"#c4192e")+cir(82,56,20,"#16a34a")+cir(61,34,22,gold,edge)+tx(61,43,26,"7","#111")+tx(40,63,18,"3")+tx(82,63,18,"9")],
cups:["THREE CUPS","#9f1239",["1","2","3"],"Find the ball: x2.85",[14,46,78].map(x=>`<path d="M${x+6} 24h18l8 44h-34z" fill="${gold}" ${edge}/>`).join("")+cir(61,76,7,"#fff")]};
const logo=g=>`<svg viewBox="0 0 120 120" style="width:100%;display:block">${rc(0,0,120,120,g[1],0)}${cir(60,45,60,"#fff",'opacity=".1"')}${rc(0,86,120,34,"#000",0,'opacity=".55"')}${g[4]}${tx(60,108,g[0].length>10?11:14,g[0],gold)}${rc(3,3,114,114,"none",10,`stroke="${gold}" stroke-width="2"`)}</svg>`;
const stage=id=>id==="slots"?`<div style="display:flex;gap:8px">${'<div class="rl">7️⃣</div>'.repeat(3)}</div>`
:id==="wheel"?`<div style="position:relative;width:190px;height:190px"><div class="an" style="width:100%;height:100%;border-radius:50%;border:8px solid ${gold};transition:transform 3s cubic-bezier(.1,.6,.2,1);background:conic-gradient(${W.map((m,i)=>`${WC[m]} ${i*36}deg ${(i+1)*36}deg`).join()})">${W.map((m,i)=>`<b style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(${i*36+18}deg) translateY(-66px)">x${m}</b>`).join("")}</div><span style="position:absolute;left:50%;top:-14px;transform:translateX(-50%);color:#fff;font-size:28px">▼</span></div>`
:`<div class="an" style="font-size:76px">${{coin:"🪙",dice:"⚀ ⚅",card:"🂠",number:"🎱",cups:"🥤🥤🥤"}[id]}</div>`;
document.head.append(Object.assign(document.createElement("style"),{textContent:`.rl{width:82px;height:104px;background:#fff;border:3px solid ${gold};border-radius:10px;font-size:52px;line-height:104px}
.go .rl{animation:sh .12s linear infinite}.go div.an:not([style*=width]){animation:fl .35s linear infinite}@keyframes sh{50%{transform:translateY(8px);filter:blur(2px)}}@keyframes fl{50%{transform:rotateY(90deg) translateY(-14px)}}`}));
let turn=0;
const open=(id,bonus)=>{const [name,col,picks,info]=G[id];let pick=picks.length===1?picks[0]:null,busy=false,hist=[];
const o=document.createElement("div");o.style.cssText=`position:fixed;inset:0;z-index:999;overflow:auto;background:radial-gradient(circle at 50% 30%,${col},#05070f 75%);color:#fff;padding:10px 12px 40px;text-align:center`;
const sm=(a,t)=>`<button type="button" ${a} style="background:#0008;color:#fff;border:1px solid ${gold};border-radius:8px;padding:9px 12px;font-weight:800">${t}</button>`;
o.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">${sm('data-c="x"',"‹ Lobby")}<b style="color:${gold};letter-spacing:2px">${name}${bonus?" · BONUS":" ROOM"}</b><small data-b></small></div>
<div data-s style="margin:12px 0;height:230px;display:flex;align-items:center;justify-content:center;background:#0007;border:3px solid ${gold};border-radius:18px;box-shadow:inset 0 0 40px #000">${stage(id)}</div>
<p data-m role="status" style="min-height:24px;font-weight:700">${info}</p><p data-h style="min-height:22px"></p>
<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${picks.length>1?picks.map(p=>sm(`data-p="${p}"`,p)).join(""):""}</div>
<div style="display:flex;gap:6px;margin:10px 0">${sm('data-k="h"',"½")}<input inputmode="numeric" value="200" aria-label="Stake" style="flex:1;min-width:0;text-align:center;margin:0">${sm('data-k="d"',"x2")}</div>
<div style="display:flex;gap:6px;justify-content:center;margin-bottom:10px">${[200,500,1000,5000,10000].map(v=>sm(`data-v="${v}"`,v>=1000?v/1000+"K":v)).join("")}</div>
<button class="btn" data-c="go" style="width:100%;font-size:20px;padding:14px">${picks.length===1?"SPIN":"PLAY"}</button>`;
document.body.appendChild(o);const q=s=>o.querySelector(s),msg=t=>q("[data-m]").textContent=t,money=n=>"TZS "+Number(n).toLocaleString();
const show=r=>{const a=q(".an");
 if(id==="slots")o.querySelectorAll(".rl").forEach((e,i)=>e.textContent=S[r[i]]);
 else if(id==="wheel"){const i=W.indexOf(Number(r));turn+=1800+(360-((turn+i*36+18)%360))%360;a.style.transform=`rotate(${turn}deg)`}
 else a.textContent={coin:()=>r==="Heads"?"👑 H":"🦅 T",dice:()=>"⚀⚁⚂⚃⚄⚅"[r[0]-1]+" "+"⚀⚁⚂⚃⚄⚅"[r[1]-1],card:()=>(R[r]||r)+["♠","♥","♦","♣"][Math.random()*4|0],number:()=>r,cups:()=>[1,2,3].map(i=>i===r?"⚪":"🥤").join("")}[id]()};
o.onclick=async e=>{const t=e.target.closest("button");if(!t||busy)return;const {c,p,v,k}=t.dataset,inp=q("input");
 if(c==="x")return o.remove();if(v){inp.value=v;return}if(k){inp.value=Math.round((+inp.value||0)*(k==="d"?2:.5));return}
 if(p){pick=p;o.querySelectorAll("[data-p]").forEach(b=>b.style.background=b===t?"#16a34a":"#0008");return}
 const stake=+inp.value;if(!pick)return msg("Choose an option");if(!(stake>0))return msg("Enter your stake");
 busy=true;msg("Good luck…");q("[data-s]").classList.add("go");
 const {data,error}=await window.sbc.rpc(bonus?"bonus_play":"casino_play",{p_game:id,p_pick:pick,p_stake:stake});
 setTimeout(()=>{q("[data-s]").classList.remove("go");if(error){busy=false;return msg(error.message)}show(data.result);
  setTimeout(()=>{busy=false;const w=Number(data.payout);msg(w>0?"🎉 You get "+money(w):"No win this time");q("[data-b]").textContent=money(data.balance);
   hist=[w>stake?"🟢":w>0?"🟡":"🔴",...hist].slice(0,10);q("[data-h]").textContent=hist.join(" ")},id==="wheel"?3100:100)},900)}};
const ct=document.getElementById("ct");
window.openGame=open;
if(ct)Object.entries(G).forEach(([i,g])=>{const b=document.createElement("button");b.type="button";b.className="tile";b.dataset.g=i;b.style.cssText="padding:0;overflow:hidden";b.setAttribute("aria-label",g[0]);b.innerHTML=logo(g);b.onclick=()=>window.openGame(i);ct.appendChild(b)});
window.openGame=open})();

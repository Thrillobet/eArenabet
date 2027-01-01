(()=>{const S=["🍒","🍋","🔔","⭐","💎","7️⃣"],D=["⚀","⚁","⚂","⚃","⚄","⚅"],R={1:"A",11:"J",12:"Q",13:"K"};
const G={coin:["🪙","Coin Flip",["Heads","Tails"],"Win pays x1.95",r=>r],
dice:["🎲","Lucky Dice",["Under 7","Seven","Over 7"],"Under/Over x2.3 · Seven x5.7",r=>D[r[0]-1]+" "+D[r[1]-1]],
card:["🃏","High Low",["Low","High"],"Low is A–6, High is 8–K, 7 loses. Pays x2.07",r=>"🂠 "+(R[r]||r)],
wheel:["🎡","Money Wheel",["Spin"],"x0, x1.2, x1.5 or x2",r=>"x"+r],
slots:["🎰","Arena Slot",["Spin"],"Three alike x20 · Two alike returns your stake",r=>r.map(i=>S[i]).join(" ")],
number:["🔢","Lucky Number",["1","2","3","4","5","6","7","8","9","10"],"Correct number x9.5",r=>r],
cups:["🥤","Three Cups",["1","2","3"],"Find the ball: x2.85",r=>[1,2,3].map(i=>i===r?"⚪":"🥤").join(" ")]};
const open=(id,bonus)=>{const [ic,name,picks,info,show]=G[id];let pick=picks.length===1?picks[0]:null,busy=false;
const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:999;overflow:auto;background:#0a1122;color:#fff;padding:14px 14px 90px;text-align:center";
o.innerHTML=`<button class="btn ghost" data-c="x">✕ Close</button><h2>${name}${bonus?" · BONUS":""}</h2><div data-r style="font-size:64px;min-height:110px;line-height:110px">${ic}</div><p data-m role="status">${info}</p><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${picks.length>1?picks.map(p=>`<button class="btn ghost" data-p="${p}">${p}</button>`).join(""):""}</div><input inputmode="numeric" placeholder="Stake (TZS)" style="width:100%;margin:12px 0"><div style="display:flex;gap:8px;justify-content:center;margin-bottom:12px">${[200,500,1000,5000,10000].map(v=>`<button class="btn ghost" data-v="${v}" style="padding:8px">${v>=1000?v/1000+"K":v}</button>`).join("")}</div><button class="btn" data-c="go" style="width:100%">PLAY</button>`;
document.body.appendChild(o);const q=s=>o.querySelector(s),msg=t=>q("[data-m]").textContent=t;
o.onclick=async e=>{const t=e.target.closest("button");if(!t||busy)return;const {c,p,v}=t.dataset;
if(c==="x")return o.remove();if(v){q("input").value=v;return}
if(p){pick=p;o.querySelectorAll("[data-p]").forEach(b=>b.className=b===t?"btn":"btn ghost");return}
const stake=+q("input").value;if(!pick)return msg("Choose an option");if(!(stake>0))return msg("Enter your stake");
busy=true;msg("Playing…");const a=setInterval(()=>q("[data-r]").textContent=id==="slots"?[0,1,2].map(()=>S[Math.random()*6|0]).join(" "):ic+(Date.now()%2?" ✨":""),90);
const {data,error}=await window.sbc.rpc(bonus?"bonus_play":"casino_play",{p_game:id,p_pick:pick,p_stake:stake});
setTimeout(()=>{clearInterval(a);busy=false;if(error){q("[data-r]").textContent=ic;return msg(error.message)}
q("[data-r]").textContent=show(data.result);msg((data.payout>0?"🎉 You get TZS "+Number(data.payout).toLocaleString():"No win")+(bonus?" · Bonus TZS ":" · Balance TZS ")+Number(data.balance).toLocaleString())},1200)}};
const ct=document.getElementById("ct");if(!ct)return;
Object.entries(G).forEach(([id,g],i)=>{const b=document.createElement("button");b.type="button";b.className="tile";b.dataset.g=id;
b.style.background=`linear-gradient(145deg,hsl(${i*51},70%,32%),#0c1428)`;b.innerHTML=`<span>${g[0]}</span>${g[1]}`;b.onclick=()=>open(id);window.openGame=open;ct.appendChild(b)})})();

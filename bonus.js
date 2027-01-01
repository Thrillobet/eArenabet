(()=>{const tz=n=>"TZS "+Number(n||0).toLocaleString();
const open=async()=>{const {data:d,error}=await window.sbc.rpc("my_bonus");if(error)return alert("Please log in first.");
const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:998;overflow:auto;background:#0a1122;color:#fff;padding:16px 16px 90px";
const bar=(t,v,m)=>`<p>${t}<br><b>${tz(Math.min(v,m))} / ${tz(m)}</b></p><progress value="${Math.min(v,m)}" max="${m}" style="width:100%"></progress>`;
const w=d.wallet,f=d.offer;let h='<button class="btn ghost" data-c="x">✕ Close</button><h2>🎁 My Bonus</h2>';
if(w){const done=w.wagered>=w.target&&w.real>=w.real_target,on=w.status==="active";
h+=`<h1>${tz(w.balance)}</h1><p>Bonus wallet · ${w.status} · expires ${new Date(w.expires).toLocaleString()}<br>Maximum cash out: <b>${tz(w.max)}</b></p>${bar("1. Bonus bet amount",w.wagered,w.target)}${bar("2. Real money bets",w.real,w.real_target)}<p><button class="btn" data-c="cash"${done&&on?"":" disabled"}>Cash out</button></p>`;
if(on)h+='<h3>Play with bonus</h3>'+[["coin","🪙 Coin Flip"],["dice","🎲 Lucky Dice"],["card","🃏 High Low"],["wheel","🎡 Money Wheel"],["slots","🎰 Arena Slot"],["number","🔢 Lucky Number"],["cups","🥤 Three Cups"]].map(g=>`<button class="btn ghost" data-g="${g[0]}" style="margin:4px">${g[1]}</button>`).join("")}
else if(f)h+=`<p>Deposit at least <b>${tz(f.dep)}</b> and get a <b>${tz(f.bonus)}</b> bonus.</p><details><summary>Terms apply</summary><p>Bet ${tz(f.wager)} of bonus and ${tz(f.real)} of real money within ${f.days} days. Maximum cash out ${tz(f.max)}. Most players use up the bonus before finishing. Once per player. 18+.</p></details>`;
else h+="<p>No offer available right now.</p>";
o.innerHTML=h;document.body.appendChild(o);
o.onclick=async e=>{const t=e.target.closest("button");if(!t)return;
if(t.dataset.c==="x")return o.remove();if(t.dataset.g){o.remove();return window.openGame(t.dataset.g,true)}
if(t.dataset.c==="cash"){t.disabled=true;const r=await window.sbc.rpc("bonus_cashout");alert(r.error?r.error.message:tz(r.data)+" added to your balance.");o.remove()}}};
setInterval(()=>document.querySelectorAll('a[href="#invite"]').forEach(a=>{if(a.parentElement.querySelector("[data-bn]"))return;
const l=Object.assign(document.createElement("a"),{href:"#",textContent:"🎁 My Bonus"});l.dataset.bn=1;l.onclick=e=>{e.preventDefault();open()};a.before(l)}),1500)})();

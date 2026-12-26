/* Roulette: namba na malipo vinaamuliwa na database (roulette_play) */
(()=>{const SB=window.SB,main=document.querySelector("main");if(!SB||!main)return;
const d=document.createElement("section");d.className="box";d.dataset.v="casino";d.hidden=location.hash!=="#casino";d.style.margin="16px 0";
const picks=[["red","🔴 Nyekundu"],["black","⚫ Nyeusi"],["odd","Witiri"],["even","Shufwa"],["low","1–18"],["high","19–36"]];
d.innerHTML='<h3 style="margin-top:0">🎡 Roulette</h3><div id="rn" style="width:110px;height:110px;border-radius:50%;margin:0 auto 12px;display:grid;place-items:center;font-size:42px;font-weight:800;border:6px solid #2c4470;background:#10a935">0</div><div id="rp" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">'+picks.map(([k,l])=>`<button class="btn ghost" data-k="${k}">${l}</button>`).join("")+'</div><input id="rx" inputmode="numeric" placeholder="Au namba 0–36 (inalipa x36)" style="width:100%;margin-top:8px;padding:10px"><input id="rs" inputmode="numeric" placeholder="Stake (TZS 100 – 50,000)" style="width:100%;margin-top:8px;padding:10px"><button class="btn" id="rg" style="width:100%;margin-top:8px">Zungusha</button><p id="rm" style="text-align:center">Rangi, witiri/shufwa na 1–18/19–36 zinalipa x2. 18+.</p>';
main.prepend(d);
const q=s=>d.querySelector(s),num=q("#rn"),msg=q("#rm"),go=q("#rg");let pick="";
const color=n=>n==0?"#10a935":[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(n)?"#d21f33":"#111";
const mark=()=>d.querySelectorAll("[data-k]").forEach(b=>b.classList.toggle("ghost",b.dataset.k!==pick));
q("#rp").onclick=e=>{const k=e.target.dataset.k;if(k){pick=k;q("#rx").value="";mark()}};
q("#rx").oninput=()=>{pick="";mark()};
go.onclick=async()=>{const p=q("#rx").value.trim()||pick,s=Number(q("#rs").value);if(!p||!s)return msg.textContent="Chagua na uweke stake.";
 go.disabled=true;msg.textContent="Inazunguka…";const spin=setInterval(()=>{const n=Math.floor(Math.random()*37);num.textContent=n;num.style.background=color(n)},80);
 const [{data,error}]=await Promise.all([SB.rpc("roulette_play",{p_pick:p,p_stake:s}),new Promise(r=>setTimeout(r,2000))]);
 clearInterval(spin);go.disabled=false;
 if(error){num.textContent="–";msg.textContent=error.message;return}
 num.textContent=data.n;num.style.background=color(data.n);
 msg.textContent=(data.win>0?"Umeshinda TZS "+Number(data.win).toLocaleString():"Hukushinda")+" · Salio TZS "+Number(data.balance).toLocaleString()};
})();

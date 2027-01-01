(()=>{const css=`
.m{padding:10px!important;margin-bottom:8px!important;border:1px solid #1f3358;border-radius:12px}
.m .mt{font-size:13px;gap:6px}.m .cr{width:28px!important;height:28px!important;font-size:11px}
.m .od{margin-top:6px!important;gap:6px}.m .od>*{padding:8px 10px!important;min-height:0!important}
#bb a{position:relative;cursor:pointer}#bb i{position:absolute;top:2px;right:22%;background:#22e04a;color:#04210d;border-radius:20px;padding:0 6px;font:700 11px sans-serif}
#wc{background:linear-gradient(135deg,#0f6b34,#072a18);border:1px solid #22e04a;border-radius:16px;padding:16px;margin-bottom:12px;color:#fff}
#wc b{display:block;font-size:30px}
.stp{display:flex;gap:8px;align-items:center}.stp input{flex:1;margin:0!important;text-align:center}.stp button{width:48px;height:48px;font-size:24px;border-radius:10px;border:1px solid #22e04a;background:#111c33;color:#fff}`;
document.head.append(Object.assign(document.createElement("style"),{textContent:css}));
/* menyu ya chini */
const bb=document.getElementById("bb");
if(bb){bb.innerHTML='<a href="#home"><span>🏠</span>Home</a><a href="#live"><span>🔴</span>Live</a><a data-slip role="button" tabindex="0"><span>🧾</span>Betslip<i hidden></i></a><a href="#casino"><span>🎰</span>Casino</a><a href="#account"><span>👤</span>Account</a>';
bb.querySelector("[data-slip]").onclick=()=>document.getElementById("sp")?.classList.add("open")}
const sli=document.getElementById("sli"),badge=bb&&bb.querySelector("i");
if(sli&&badge){const n=()=>{const c=sli.querySelectorAll(".sl").length;badge.hidden=!c;badge.textContent=c};new MutationObserver(n).observe(sli,{childList:true});n()}
/* dau: - na + */
const st=document.getElementById("st");
if(st){const w=document.createElement("div");w.className="stp";st.before(w);
const btn=(t,d)=>{const b=Object.assign(document.createElement("button"),{type:"button",textContent:t});b.setAttribute("aria-label",d>0?"Increase stake":"Decrease stake");
b.onclick=()=>{st.value=Math.max(0,(+st.value||0)+d)||"";st.dispatchEvent(new Event("input",{bubbles:true}))};return b};
w.append(btn("−",-500),st,btn("+",500))}
/* kadi ya salio */
let busy=false;
setInterval(async()=>{const am=document.getElementById("am"),sb=window.sbc;if(!am||!sb||busy||!am.offsetParent)return;busy=true;
try{const {data:{session}}=await sb.auth.getSession();let c=document.getElementById("wc");if(!session){c?.remove();return}
const {data}=await sb.from("profiles").select("balance").eq("id",session.user.id).single();if(!data)return;
if(!c){c=document.createElement("div");c.id="wc";c.innerHTML="Available balance<b></b>";am.parentElement.before(c)}
c.querySelector("b").textContent="TZS "+Number(data.balance).toLocaleString()}finally{busy=false}},4000)})();
/* rangi tofauti kwa kila timu */
(()=>{const box=document.getElementById("matches");if(!box)return;
const paint=()=>box.querySelectorAll(".mt .a,.mt .b").forEach(d=>{const c=d.querySelector(".cr");if(!c||c.dataset.k)return;c.dataset.k=1;
let h=0;for(const ch of d.textContent)h=(h*31+ch.charCodeAt(0))%360;c.style.background=`linear-gradient(135deg,hsl(${h},75%,45%),hsl(${(h+40)%360},75%,28%))`;c.style.color="#fff"});
new MutationObserver(paint).observe(box,{childList:true,subtree:true});paint()})();
/* viwango vya withdrawal */
(()=>{let busy=false;const t=setInterval(async()=>{const am=document.getElementById("am");if(!am||!window.sbc||busy||document.getElementById("wda"))return;busy=true;
const {data}=await window.sbc.rpc("wd_options");busy=false;if(!data||document.getElementById("wda"))return;
const d=document.createElement("div");d.id="wda";d.innerHTML="<small>Withdrawal amounts (tap one, then Withdraw)</small><br>";
data.split(",").forEach(v=>{const b=Object.assign(document.createElement("button"),{type:"button",className:"btn ghost",textContent:Number(v).toLocaleString()});b.style.margin="4px 4px 0 0";b.onclick=()=>{am.value=v;am.dispatchEvent(new Event("input",{bubbles:true}))};d.appendChild(b)});
am.parentElement.appendChild(d)},1500)})();
/* Ukurasa wa Account kama muundo mpya */
(()=>{const h2=document.getElementById("wallet"),dash=document.getElementById("dash");if(!dash)return;
let wal=false;[...document.querySelector("main").children].forEach(e=>{if(e.dataset.v!=="account")return;if(e===h2)wal=true;e.classList.add(wal?"wz":"dz")});
const css=`body:not(.wal) main>.wz,main>.dz{display:none!important}body.wal #acct{display:none!important}
#acct{padding:4px 0}#acct .hd{display:flex;gap:14px;align-items:center;margin:8px 0 16px}#acct .av{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#22e04a,#0f6b34);display:flex;align-items:center;justify-content:center;font-size:32px}
#acct .ls{background:#111c33;border:1px solid #1f3358;border-radius:14px;overflow:hidden}#acct .ls button{display:flex;width:100%;gap:14px;align-items:center;padding:16px;background:none;border:0;border-bottom:1px solid #1f3358;color:#fff;font-size:16px;text-align:left}#acct .ls button:after{content:"›";margin-left:auto;font-size:22px;color:#8fa3c8}
#acct .bal{background:linear-gradient(135deg,#0f6b34,#072a18);border:1px solid #22e04a;border-radius:16px;padding:16px;margin-bottom:12px}#acct .bal b{display:block;font-size:28px;margin-bottom:10px}`;
document.head.append(Object.assign(document.createElement("style"),{textContent:css}));
const a=document.createElement("section");a.id="acct";a.dataset.v="account";
const items=[["🧾","My Bets","bets"],["👛","Wallet & Transactions","wallet"],["🎁","Bonuses & Promotions","bonus"],["🤝","Invite friends","invite"],["🎧","Help & Support","help"],["🚪","Log Out","out"]];
a.innerHTML=`<div class="hd"><div class="av">👤</div><div><b data-ph>Guest</b><br><small>eArenaBet</small></div></div><div class="bal">Available Balance<b data-bl>TZS 0</b><button class="btn" data-go="wallet">Deposit</button> <button class="btn ghost" data-go="wallet">Withdraw</button></div><div class="ls">${items.map(i=>`<button type="button" data-go="${i[2]}"><span>${i[0]}</span>${i[1]}</button>`).join("")}</div>`;
dash.before(a);
const sync=()=>{document.body.classList.toggle("wal",location.hash==="#wallet")};
const load=async()=>{const sb=window.sbc;if(!sb||!a.offsetParent)return;const {data:{session}}=await sb.auth.getSession();
 let p={phone:"Guest",balance:0};if(session){const {data}=await sb.from("profiles").select("phone,balance").eq("id",session.user.id).single();if(data)p=data}
 a.querySelector("[data-ph]").textContent=p.phone;a.querySelector("[data-bl]").textContent="TZS "+Number(p.balance).toLocaleString();a.querySelector('[data-go="out"]').hidden=!session};
a.onclick=async e=>{const t=e.target.closest("[data-go]");if(!t)return;const k=t.dataset.go,tap=s=>document.querySelector(s)?.click();
 if(k==="bets"||k==="wallet")location.hash=k;else if(k==="bonus")tap("a[data-bn]");else if(k==="invite")tap('a[href="#invite"]');else if(k==="help")tap("[data-help]");
 else if(confirm("Log out?")){await window.sbc.auth.signOut();location.hash="home";location.reload()}};
addEventListener("hashchange",()=>{sync();load()});sync();setInterval(load,4000);setTimeout(()=>{a.hidden=!/^#(account|dash|wallet)$/.test(location.hash)},0)})();

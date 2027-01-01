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

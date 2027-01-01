/* Upcoming + kitufe cha Live, na kushare bet baada ya kuiweka */
(()=>{
const SB=window.SB;if(!SB)return;
const q=s=>document.querySelector(s),h=q("#live"),tabs=q("#tabs"),matches=q("#matches");if(!h)return;
const x=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
document.head.append(Object.assign(document.createElement("style"),{textContent:"#live{display:flex;align-items:center;justify-content:space-between}#lv{font-size:14px;background:#131d33;border:1px solid #ff3b4a;border-radius:20px;padding:8px 14px;font-weight:700}#lv.on{background:#ff3b4a;color:#fff}#lv i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#ff3b4a;margin-right:8px;animation:bl 1s infinite alternate}#lv.on i{background:#fff}@keyframes bl{to{opacity:.2}}.lvon #tabs,.lvon #matches~:not(#lvl),.lvon #matches{display:none!important}"}));
h.innerHTML='<span></span><button id="lv"><i></i>Live</button>';h.removeAttribute("data-sw");h.firstChild.textContent="Upcoming Matches";
const list=document.createElement("div");list.id="lvl";list.hidden=true;matches.parentElement.append(list);
const btn=q("#lv");let on=false;
const load=async()=>{if(!on)return;const {data,error}=await SB.from("matches").select("id,manual,league,sport,home,away,hg,ag,live_status,elapsed").eq("status","open").not("live_status","is",null).lte("starts_at",new Date().toISOString()).order("starts_at",{ascending:false}).limit(100);
 if(!on)return;const rows=(data||[]).filter(m=>!["NS","FT","AET","PEN","PST","CANC","ABD","TBD"].includes(m.live_status));
 list.innerHTML=error?"<p>Imeshindikana kupakia mechi za live.</p>":rows.map(m=>`<div class="m"><small>${x(m.sport)} • ${x(m.league)}</small><div class="mt"><div class="a">${x(m.home)}</div><div class="sc">${m.hg??0} - ${m.ag??0}<span class="min">● ${x(m.live_status)} ${m.elapsed!=null?m.elapsed+"'":""}</span></div><div class="b">${x(m.away)}</div></div>${m.sport==="Virtual"||m.manual?`<div data-vl="${m.id}"></div>`:""}</div>`).join("")||"<p>Hakuna mechi live kwa sasa.</p>"};
btn.onclick=()=>{on=!on;btn.classList.toggle("on",on);matches.parentElement.classList.toggle("lvon",on);list.hidden=!on;if(on){list.innerHTML="<p>Inapakia…</p>";load()}};
setInterval(load,15000);

/* share baada ya kubet */
let last=null;
const newest=async()=>{const {data:{user}}=await SB.auth.getUser();if(!user)return null;
 const {data}=await SB.from("bets").select("id,code").eq("user_id",user.id).order("id",{ascending:false}).limit(1);return data?data[0]||{id:0}:null};
const remember=async()=>{const b=await newest();if(b)last=b.id};
new MutationObserver(()=>{if(q("#sp").classList.contains("open"))remember()}).observe(q("#sp"),{attributes:true,attributeFilter:["class"]});
q("#pb").addEventListener("click",()=>{const before=last;if(before===null)return;let n=0;
 const check=async()=>{const b=await newest();if(b&&b.id>before){last=b.id;if(b.code&&window.eabShare)window.eabShare(b.code)}else if(++n<6)setTimeout(check,1200)};setTimeout(check,1200)},true);
})();

/* log in / log out */
(()=>{const SB=window.SB;if(!SB)return;
window.eabOut=async()=>{await SB.auth.signOut();location.hash="home";location.reload()};
const b=document.createElement("button");b.className="btn ghost";b.style.cssText="width:100%;margin:16px 0";b.dataset.v="account";b.hidden=location.hash!=="#account";document.querySelector("main").prepend(b);
const paint=async()=>{const {data:{user}}=await SB.auth.getUser();b.textContent=user?"⎋ Log out":"👤 Log in";b.onclick=user?window.eabOut:()=>document.querySelector("#login").click()};
SB.auth.onAuthStateChange(()=>setTimeout(paint,300));addEventListener("hashchange",paint);paint()})();

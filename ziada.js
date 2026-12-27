(()=>{const E=window.EARENA;if(!E||!E.url)return;
const SB=window.SB=supabase.createClient(E.url,E.key),q=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const el=(tag,html,css)=>{const x=document.createElement(tag);x.innerHTML=html;if(css)x.style.cssText=css;return x};
const run=async p=>{const {data,error}=await p;if(error)toast(error.message);return error?null:data||true};

/* Home: All, Football, Virtual, then the rest. Live sits in the menu. */
const tabs=q("#tabs"),old=draw;
draw=()=>{old();["Virtual","Football","All"].forEach(n=>{const b=tabs.querySelector(`[data-t="${n}"]`);if(b)tabs.prepend(b)});
 const l=tabs.querySelector('[data-t="Live"]');if(l)l.style.display="none"};
/* side menu (three dots) */
const st=el("style","#lang{display:none}.dr a{display:block;padding:13px 0;color:#fff;text-decoration:none}.dr small{display:block;margin-top:14px;opacity:.6}");
const shade=el("div","","position:fixed;inset:0;background:#0009;z-index:80"),dr=el("div","","position:fixed;top:0;bottom:0;left:0;width:78%;max-width:320px;overflow:auto;background:#0b1224;color:#fff;z-index:81;padding:20px");
dr.className="dr";shade.hidden=dr.hidden=true;document.head.append(st);document.body.append(shade,dr);
const dots=el("button","⋮","font-size:26px;background:none;border:0;color:#fff;padding:0 10px 0 0");q("header .nav").prepend(dots);
const shut=()=>shade.hidden=dr.hidden=true;shade.onclick=shut;
dots.onclick=async()=>{shade.hidden=dr.hidden=false;let who="Guest",money="";
 const {data:{user}}=await SB.auth.getUser();
 if(user){const {data}=await SB.from("profiles").select("phone,balance").eq("id",user.id).single();if(data){who=data.phone;money="TZS "+Number(data.balance).toLocaleString()}}
 dr.innerHTML=`<button data-x>✕</button><h3>${esc(who)}</h3><b style="color:#2ecc71">${money}</b>
 <small>Account</small>${user?'<a href="#" data-out>⎋ Log out</a>':'<a data-c="login">👤 Log in</a><a data-c="reg">📝 Register</a>'}<a href="#wallet">⬇ Deposit</a><a href="#wallet">⬆ Withdraw</a><a href="#wallet">🧾 Transactions</a>
 <small>Sports</small><a href="#bets">🎫 My bets</a><a href="#home" data-live>🔴 Live</a><a href="#virtual">⚽ Virtual</a><a href="#casino">🎰 Casino</a>
 <small>More</small><a href="#invite">🎁 Invite friends</a><a href="#home" data-help>🎧 Customer care</a>`};
dr.onclick=e=>{const t=e.target.closest("a,[data-x]");if(!t)return;shut();if(t.hasAttribute("data-out")){e.preventDefault();return window.eabOut()}if(t.dataset.c)return q("#"+t.dataset.c).click();
 if(t.hasAttribute("data-live"))setTimeout(()=>{tabs.querySelector('[data-t="Live"]')?.click();tabs.scrollIntoView()},100);
 if(t.hasAttribute("data-help")){e.preventDefault();q("#helpfab").click()}};
draw();

/* 5 taps on the name opens admin (the database still checks the admin role) */
let n=0,t;q("header .logo").addEventListener("click",()=>{clearTimeout(t);t=setTimeout(()=>n=0,1500);if(++n>=5){n=0;setTimeout(()=>location.hash="admin")}});

/* balance above the stake box */
const bl=el("div","","margin:8px 0;font-weight:700");q("#st").before(bl);
const balance=async()=>{const {data:{user}}=await SB.auth.getUser();if(!user)return bl.textContent="";
 const {data}=await SB.from("profiles").select("balance").eq("id",user.id).single();
 if(data)bl.textContent="Balance: TZS "+Number(data.balance).toLocaleString()};
document.addEventListener("click",()=>setTimeout(balance,600));balance();

/* pages of our own, so headings from index.html do not restyle them */
const page=v=>{document.querySelectorAll(`main>[data-v="${v}"]`).forEach(e=>e.style.display="none");
 const d=el("div","");d.dataset.v=v;d.hidden=location.hash!=="#"+v;q("main").append(d);return d};
document.head.append(el("style",".bc{background:#111b30;border-radius:12px;padding:12px;margin:10px 0}.bl{display:flex;justify-content:space-between;padding:3px 0}.bt{display:flex;gap:8px}.bt button{flex:1}#login,#reg{display:none!important}"));
/* my bets + booking codes */
const bp=page("bets");bp.innerHTML='<div class="bc"><b>Booking code</b><input placeholder="Enter booking code"><button class="btn" style="width:100%">Load betslip</button></div><div class="bt"><button class="btn">Open</button><button class="btn ghost">Settled</button></div><div></div>';
const inp=bp.querySelector("input"),go=bp.querySelector(".bc button"),[tOpen,tDone]=bp.querySelectorAll(".bt button"),list=bp.lastElementChild;
go.onclick=async()=>{const r=await run(SB.rpc("load_code",{p_code:inp.value}));if(!r)return;if(!r.length)return toast("Code not found or matches already started.");
 sel.clear();r.forEach(x=>sel.set("M"+x.match_id+"|"+x.market+"|"+x.outcome,{n:x.name+" · "+x.market+" "+x.outcome,o:+x.price,m:x.match_id,mk:x.market,oc:x.outcome}));slip();q("#sp").classList.add("open")};
let done=false,mine=[];
document.head.append(Object.assign(document.createElement("style"),{textContent:".bc{background:var(--bcb,#fff)!important;color:var(--bcf,#111)!important}.bc small,.bc span,.bc b,.bc div{color:inherit}.bc .lw{color:#067a3b!important;background:#e3f7ea;padding:4px 8px;border-radius:8px}.bc .ll{color:#b00020!important;background:#fde6e9;padding:4px 8px;border-radius:8px}"}));
const MF="id,score,starts_at,result,live_status,hg,ag";
/* true = imeshinda, false = imekosa, null = bado */
const leg=(s,m)=>{if(!m)return null;const sc=String(m.score||"").match(/(\d+)\D+(\d+)/),h=sc?+sc[1]:m.hg,a=sc?+sc[2]:m.ag;if(h==null||a==null)return null;
 const ft=["FT","AET","PEN"].includes(m.live_status)||["1","X","2"].includes(m.result),k=String(s.market||"Match Winner"),o=String(s.outcome||s.pick||"").trim(),w=h>a?"Home":h<a?"Away":"Draw";
 if(k==="Goals Over/Under"){const [d,n]=o.split(" "),t=h+a;if(t>+n)return d==="Over";return ft?d==="Under":null}
 if(k==="Both Teams Score"){if(h&&a)return o==="Yes";return ft?o==="No":null}
 if(!ft)return null;
 if(k==="Match Winner")return ({"1":"Home",X:"Draw","2":"Away"}[o]||o)===w;
 if(k==="Double Chance")return o.split("/").includes(w);
 return null};
const mark=async()=>{const ids=[...new Set(mine.flatMap(b=>b.selections.map(s=>s.match_id)))];if(!ids.length)return;
 const {data}=await SB.from("matches").select(MF).in("id",ids);
 let moved=false;mine.forEach(b=>{if(b.status!=="pending")return;const d=b.selections.some(s=>leg(s,(data||[]).find(m=>m.id===s.match_id))===false);if(d!==!!b.dead){b.dead=d;moved=true}});
 if(moved)paintBets();
 list.querySelectorAll(".bc").forEach(c=>{const b=mine.find(x=>x.id==c.dataset.id2);if(!b)return;
  const t=c.querySelector(".bl b:last-child"),st=b.dead?"lost":b.status;
  t.textContent=({won:"Won",lost:"Lost",pending:"Pending",cashed:"Cashed out",void:"Void"})[st]||st;t.className=st==="won"?"lw":st==="lost"?"ll":"";
  if(b.status!=="pending"||b.dead){c.querySelector("[data-co]")?.remove();return}
  const open=b.selections.every(s=>{const m=(data||[]).find(m=>m.id===s.match_id);return m&&(!m.starts_at||new Date(m.starts_at)>new Date())});
  c.querySelector("[data-co]")?.remove();if(!open)return;
  const k=Object.assign(document.createElement("button"),{className:"btn",textContent:"Cash out TZS "+Math.round(b.stake*.8).toLocaleString()});k.dataset.co=b.id;k.style.cssText="width:100%;margin-top:8px";
  k.onclick=async e=>{e.stopPropagation();if(!confirm(k.textContent+"?"))return;k.disabled=true;const {error}=await SB.rpc("cash_out",{p_bet:b.id});if(error){alert("Cash out is not available. A match may have started.");k.disabled=false}else{alert("Cash out successful");location.reload()}};
  c.appendChild(k)})};
const money=n=>"TZS "+Number(n||0).toLocaleString();
const paintBets=()=>{tOpen.className="btn"+(done?" ghost":"");tDone.className="btn"+(done?"":" ghost");
 list.innerHTML=mine.filter(b=>(b.status!=="pending"||!!b.dead)===done).map(b=>`<div class="bc" data-id2="${b.id}"><div class="bl"><b>${b.selections.length>1?"Multibet "+b.selections.length:"Single"}</b><b>${esc(b.status)}</b></div>
 <div class="bl"><small>${new Date(b.created_at).toLocaleString()}</small><small>ID #${b.id}</small></div><div class="bl">Odds<b>${b.odds}</b></div><div class="bl">Stake<b>${money(b.stake)}</b></div>
 <div class="bl">${b.status==="pending"?"Possible payout":"Payout"}<b>${money(b.status==="pending"?b.stake*b.odds:b.payout)}</b></div><div class="bt"><button class="btn ghost" data-d="${b.id}">Details</button><button class="btn" data-share="${esc(b.code)}">Share</button></div><div></div></div>`).join("")||"<p>No bets here.</p>"};
tOpen.onclick=()=>{done=false;paintBets();mark()};tDone.onclick=()=>{done=true;paintBets();mark()};
setInterval(()=>{if(mine.length)mark()},30000);
const codes=async()=>{const {data:{user}}=await SB.auth.getUser();if(!user){mine=[];return paintBets()}
 const {data}=await SB.from("bets").select("*").eq("user_id",user.id).order("id",{ascending:false}).limit(50);mine=data||[];paintBets();mark()};
const share=c=>{const text=encodeURIComponent("My eArenaBet booking code: "+c),u=encodeURIComponent(location.origin);
 const m=el("div",`<div class="bc" style="width:85%;text-align:center"><h3>Share your betslip</h3><p><a href="https://wa.me/?text=${text}" target="_blank">WhatsApp</a> · <a href="https://twitter.com/intent/tweet?text=${text}" target="_blank">X</a> · <a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank">Facebook</a></p>Booking code<h2>${esc(c)}</h2><button class="btn">Copy code</button> <button class="btn ghost">Close</button></div>`,"position:fixed;inset:0;background:#000b;z-index:90;display:flex;align-items:center;justify-content:center");
 document.body.append(m);const [cp,cl]=m.querySelectorAll("button");cp.onclick=()=>navigator.clipboard.writeText(c).then(()=>toast("Copied"));cl.onclick=()=>m.remove()};
window.eabShare=share;
list.onclick=async e=>{const c=e.target.dataset.share;if(c)return share(c);const id=e.target.dataset.d;if(!id)return;
 const b=mine.find(x=>x.id==id),box=e.target.parentElement.nextElementSibling;if(box.innerHTML)return box.innerHTML="";
 const {data}=await SB.from("matches").select(MF).in("id",b.selections.map(s=>s.match_id));
 box.innerHTML=b.selections.map(s=>{const m=(data||[]).find(x=>x.id===s.match_id)||{};const r=leg(s,m);return `<hr><div class="${r===true?"lw":r===false?"ll":""}">${r===true?"✅ Won":r===false?"❌ Lost":"⏳ Pending"}<br><small>${m.starts_at?new Date(m.starts_at).toLocaleString():""}</small><div class="bl"><span>${esc(s.name)}</span><b>${esc(m.score||"")}</b></div><div class="bl"><small>${esc(s.market||"")} - ${esc(s.outcome||s.pick)}</small><b>${s.odds}</b></div></div>`}).join("")};
const bk=el("button","Booking code");bk.className="btn ghost";q("#st").before(bk);
bk.onclick=async()=>{const p=[...sel.values()].filter(x=>x.mk).map(x=>({match_id:x.m,market:x.mk,outcome:x.oc}));if(!p.length)return toast("Add selections first.");
 const c=await run(SB.rpc("book",{p_sel:p}));if(c)share(c)};

/* balance pill at the top */
const pill=el("button","","margin-left:auto;background:#111b30;color:#2ecc71;border:1px solid #2c4470;border-radius:20px;padding:8px 14px;font-weight:700");q("header .nav").append(pill);
pill.onclick=()=>{if(q("#login").textContent.trim()==="Login")q("#login").click();else location.hash="wallet"};
const top1=async()=>{const {data:{user}}=await SB.auth.getUser();if(!user)return pill.textContent="Log in";
 const {data}=await SB.from("profiles").select("balance").eq("id",user.id).single();if(data)pill.textContent=money(data.balance)+"  ＋"};
top1();setInterval(top1,15000);SB.auth.onAuthStateChange(()=>setTimeout(top1,300));

/* admin: players */
const pl=el("div",'<h3>Players</h3><input placeholder="Search phone number"><div></div>');q('[data-v="admin"]').append(pl);
const find=pl.children[1],rows=pl.lastElementChild;
const players=async()=>{const {data:a}=await SB.rpc("is_admin");pl.hidden=!a;if(!a)return;
 const {data}=await SB.from("profiles").select("id,phone,balance,blocked_until").ilike("phone","%"+find.value.replace(/\D/g,"")+"%").order("created_at",{ascending:false}).limit(50);
 rows.innerHTML=(data||[]).map(p=>`<p data-u="${p.id}">${esc(p.phone)} · TZS ${p.balance}${p.blocked_until&&(p.blocked_until==="infinity"||new Date(p.blocked_until)>new Date())?" · 🔒":""}<br><button data-a="money">± Balance</button> <button data-a="block">Block/Unblock</button></p>`).join("")};
find.oninput=players;
rows.onclick=async e=>{const a=e.target.dataset.a;if(!a)return;const row=e.target.closest("p");
 const f=el("div",a=="money"?'<input placeholder="Amount (-500 to deduct)"><input placeholder="Reason"><button>Save</button>':'<input placeholder="Hours (0 unblock, -1 block permanently)"><button>Save</button>');
 row.append(f);const i=f.querySelectorAll("input");
 f.querySelector("button").onclick=async()=>{const v=Number(i[0].value);if(i[0].value===""||!isFinite(v))return toast("Enter a number.");
  const ok=await run(a=="money"?SB.rpc("admin_adjust",{p_user:row.dataset.u,p_amount:v,p_reason:i[1].value}):SB.rpc("admin_block",{p_user:row.dataset.u,p_hours:v}));
  if(ok){toast("Saved");players()}}};
const refresh=()=>{codes();players()};addEventListener("hashchange",refresh);setTimeout(refresh,800);

/* admin: manual matches */
const mm=el("div",'<h3>Manual matches</h3><input placeholder="League"><input placeholder="Home team"><input placeholder="Away team"><input type="datetime-local"><input inputmode="decimal" placeholder="Odds 1"><input inputmode="decimal" placeholder="Odds X"><input inputmode="decimal" placeholder="Odds 2"><button class="btn">Add match</button><div></div>');
q('[data-v="admin"]').append(mm);
const f=mm.querySelectorAll("input"),ml=mm.lastElementChild;
const matches=async()=>{const {data:a}=await SB.rpc("is_admin");mm.hidden=!a;if(!a||ml.contains(document.activeElement))return;
 const {data}=await SB.from("matches").select("id,home,away,starts_at,hg,ag,live_status,elapsed,score_touched").eq("manual",true).eq("status","open").order("starts_at");
 ml.innerHTML=(data||[]).map(m=>`<p data-m="${m.id}"><b>${esc(m.home)} v ${esc(m.away)}</b><br>${m.live_status?esc(m.live_status)+" "+m.elapsed+"'":new Date(m.starts_at).toLocaleString()}<br>
 ${m.live_status?`<input size="3" inputmode="numeric" value="${m.hg}"> - <input size="3" inputmode="numeric" value="${m.ag}"> <button data-x="score">Save score</button>`:""}
 ${m.live_status==="FT"&&!m.score_touched?'<button data-x="ok">Confirm 0-0</button>':""} <button data-x="void">Cancel (refund)</button></p>`).join("")};
mm.querySelector("button").onclick=async()=>{const v=[...f].map(i=>i.value.trim());
 if(await run(SB.rpc("manual_add",{p_league:v[0],p_home:v[1],p_away:v[2],p_start:v[3]?new Date(v[3]).toISOString():null,p_o1:+v[4],p_ox:+v[5],p_o2:+v[6]}))){toast("Match added");f.forEach(i=>i.value="");matches()}};
ml.onclick=async e=>{const x=e.target.dataset.x;if(!x)return;const p=e.target.closest("p"),id=+p.dataset.m,i=p.querySelectorAll("input");let r;
 if(x==="score"){if(i[0].value===""||i[1].value==="")return toast("Enter the score");r=SB.rpc("manual_score",{p_id:id,p_hg:+i[0].value,p_ag:+i[1].value})}
 else if(x==="ok")r=SB.rpc("settle_match",{p_id:id,p_result:"X"});
 else r=SB.rpc("void_match_admin",{p_id:id});
 e.target.blur();if(await run(r)){toast("Saved");matches()}};
addEventListener("hashchange",matches);setTimeout(matches,900);setInterval(()=>{if(location.hash==="#admin")matches()},30000);

/* customer care chat */
const fab=el("button","💬","position:fixed;right:14px;bottom:150px;z-index:50;font-size:24px;padding:10px;border-radius:50%");
const win=el("div",'<b>Customer care</b> <button>✕</button><div style="height:40vh;overflow:auto"></div><input maxlength="1000" placeholder="Type a message"> <button class="btn">Send</button>',"position:fixed;left:10px;right:10px;bottom:80px;z-index:60;background:#0b1730;color:#fff;border:1px solid #2c4470;border-radius:12px;padding:12px");
fab.id="helpfab";win.hidden=true;document.body.append(fab,win);
const [,close,log,msg,send]=win.children;
const me=async()=>(await SB.auth.getUser()).data.user;
const bubbles=(a,mine)=>a.map(x=>`<p style="text-align:${x.from_admin===mine?"right":"left"};overflow-wrap:anywhere">${!mine&&x.from_admin?"<b>Samweli</b><br>":""}${esc(x.body)}<br><small style="opacity:.6">${new Date(x.created_at).toLocaleString()}</small></p>`).join("");
const load=async()=>{const u=await me();if(!u)return;
 const {data}=await SB.from("messages").select("*").eq("user_id",u.id).order("id",{ascending:false}).limit(50);
 log.innerHTML=bubbles((data||[]).reverse(),false);log.scrollTop=log.scrollHeight};
fab.onclick=async()=>{if(!await me())return toast("Log in to send a message.");win.hidden=false;load()};
close.onclick=()=>win.hidden=true;
send.onclick=async()=>{const u=await me(),body=msg.value.trim();if(!u||!body)return;send.disabled=true;
 if(await run(SB.from("messages").insert({user_id:u.id,body}))){msg.value="";await load()}send.disabled=false};

/* admin inbox */
const inbox=el("div",'<h3>Customer messages</h3><div></div><div hidden><b></b><div style="max-height:40vh;overflow:auto"></div><input maxlength="1000" placeholder="Reply"> <button class="btn">Reply</button></div>');
q('[data-v="admin"]').prepend(inbox);
const [,people,chat]=inbox.children,[who,thread,ans,reply]=chat.children;let open=null,all=[];
const show1=()=>{thread.innerHTML=bubbles(all.filter(x=>x.user_id===open).reverse(),true)};
const mail=async()=>{const {data:a}=await SB.rpc("is_admin");inbox.hidden=!a;if(!a)return;
 const {data}=await SB.from("messages").select("*,profiles(phone)").order("id",{ascending:false}).limit(500);all=data||[];
 const seen=new Set();people.innerHTML=all.filter(x=>!seen.has(x.user_id)&&seen.add(x.user_id)).map(x=>`<button data-u="${x.user_id}" style="display:block;width:100%;text-align:left">${x.from_admin?"":"🔴 "}${esc(x.profiles?.phone)}: ${esc(x.body.slice(0,30))}</button>`).join("")||"<p>No messages.</p>";
 if(open)show1()};
people.onclick=e=>{const b=e.target.closest("[data-u]");if(!b)return;open=b.dataset.u;who.textContent=b.textContent;chat.hidden=false;show1()};
reply.onclick=async()=>{const body=ans.value.trim();if(!open||!body)return;reply.disabled=true;
 if(await run(SB.from("messages").insert({user_id:open,body,from_admin:true}))){ans.value="";await mail()}reply.disabled=false};
addEventListener("hashchange",mail);setTimeout(mail,1000);
setInterval(()=>{if(!win.hidden)load();if(location.hash==="#admin")mail()},10000);

/* virtual football: same cards as real matches; selection is handled by backend.js */
const vl=page("virtual");
const va=el("div","");q("#matches").after(va);
let up=[],on=[];
const ini2=s=>esc(s.slice(0,2).toUpperCase());
const vbtn=(m,oc,l,p)=>{const k="M"+m.id+"|Match Winner|"+oc;return `<button data-mk="${k}" data-m="${m.id}" data-mkt="Match Winner" data-oc="${oc}" data-p="${p}" data-n="${esc(m.home+" v "+m.away+" (virtual) "+l)}" class="${sel.has(k)?"sel":""}"><span>${l}</span><span>${(+p).toFixed(2)}</span></button>`};
const vcard=(m,live)=>`<div class="m"><small style="font-size:10px;opacity:.6">virtual</small><div class="mt"><div class="a">${esc(m.home)}<span class="cr">${ini2(m.home)}</span></div><div class="sc">${live?m.hg+" - "+m.ag:"vs"}<span class="min">${live?esc(m.live_status)+" "+(m.elapsed??"")+"'":new Date(m.starts_at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span></div><div class="b"><span class="cr">${ini2(m.away)}</span>${esc(m.away)}</div></div>${live?`<div data-vl="${m.id}"></div>`:`<div class="od">${vbtn(m,"Home","1",m.o1)}${vbtn(m,"Draw","X",m.ox)}${vbtn(m,"Away","2",m.o2)}</div><button class="mm" data-vm="${m.id}">${opened[m.id]!=null?"Hide markets ▴":"More markets ▾"}</button>${opened[m.id]!=null?more(m):""}`}</div>`;
const opened={};
const more=m=>{const g={};opened[m.id].forEach(r=>(g[r.market]=g[r.market]||[]).push(r));return Object.keys(g).map(k=>`<b>${esc(k)}</b><div class="od">${g[k].map(r=>{const key="M"+m.id+"|"+k+"|"+r.outcome;return `<button data-mk="${esc(key)}" data-m="${m.id}" data-mkt="${esc(k)}" data-oc="${esc(r.outcome)}" data-p="${r.price}" data-n="${esc(m.home+" v "+m.away+" · "+k+" "+r.outcome)}" class="${sel.has(key)?"sel":""}"><span>${esc(r.outcome)}</span><span>${(+r.price).toFixed(2)}</span></button>`}).join("")}</div>`).join("")};
document.addEventListener("click",async e=>{const id=e.target.dataset?.vm;if(!id)return;if(opened[id]!=null)delete opened[id];else{const {data}=await SB.from("odds").select("market,outcome,price").eq("match_id",id).order("market").order("outcome");opened[id]=data||[]}paint()});
const paint=()=>{const now=Date.now(),next=up.filter(m=>new Date(m.starts_at)>now);
 vl.innerHTML="<h4>Upcoming</h4>"+next.map(m=>vcard(m)).join("")+"<h4>● Live</h4>"+on.map(m=>vcard(m,true)).join("");
 const only=cur==="Virtual";q("#matches").hidden=only;va.hidden=!only&&cur!=="All";
 va.innerHTML=only?next.map(m=>vcard(m)).join(""):next.slice(0,Math.max(0,400-q("#matches").querySelectorAll(".m").length)).map(m=>vcard(m)).join("")};
const virtual=async()=>{const base=()=>SB.from("matches").select("*").eq("sport","Virtual").eq("status","open"),now=new Date().toISOString();
 const [a,b]=await Promise.all([base().gt("starts_at",now).order("starts_at").limit(400),base().lte("starts_at",now).order("starts_at",{ascending:false}).limit(21)]);
 up=a.data||up;on=b.data||on;paint()};
const od2=draw;draw=()=>{od2();paint()};
addEventListener("hashchange",virtual);virtual();setInterval(virtual,30000);
})();

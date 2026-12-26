(()=>{const E=window.EARENA;if(!E||!E.url)return;
const SB=supabase.createClient(E.url,E.key),q=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const el=(tag,html,css)=>{const x=document.createElement(tag);x.innerHTML=html;if(css)x.style.cssText=css;return x};
const run=async p=>{const {data,error}=await p;if(error)toast(error.message);return error?null:data||true};

/* Home: All, Football, Virtual, then the rest. Live sits in the menu. */
const tabs=q("#tabs"),old=draw;
draw=()=>{old();["Virtual","Football","All"].forEach(n=>{const b=tabs.querySelector(`[data-t="${n}"]`);if(b)tabs.prepend(b)});
 const l=tabs.querySelector('[data-t="Live"]');if(l)l.style.display="none"};
const menu=el("div",'<button style="font-size:22px;background:#1a2745;color:#fff;border:0;border-radius:8px;padding:2px 12px">⋮</button> <button hidden>● Live</button>',"display:flex;gap:8px");
tabs.before(menu);const [dots,live]=menu.querySelectorAll("button");
dots.onclick=()=>live.hidden=!live.hidden;
live.onclick=()=>{live.hidden=true;tabs.querySelector('[data-t="Live"]')?.click()};
draw();

/* 5 taps on the name opens admin (the database still checks the admin role) */
let n=0,t;q("header .logo").addEventListener("click",()=>{clearTimeout(t);t=setTimeout(()=>n=0,1500);if(++n>=5){n=0;setTimeout(()=>location.hash="admin")}});

/* balance above the stake box */
const bl=el("div","","margin:8px 0;font-weight:700");q("#st").before(bl);
const balance=async()=>{const {data:{user}}=await SB.auth.getUser();if(!user)return bl.textContent="";
 const {data}=await SB.from("profiles").select("balance").eq("id",user.id).single();
 if(data)bl.textContent="Salio: TZS "+Number(data.balance).toLocaleString()};
document.addEventListener("click",()=>setTimeout(balance,600));balance();

/* bet slip codes */
const bets=q('[data-v="bets"]');
const box=el("div",'<input placeholder="Namba ya mkeka"> <button class="btn">Pakia mkeka</button><div></div>');bets.append(box);
const [inp,go]=box.children,list=box.lastElementChild;
go.onclick=async()=>{const r=await run(SB.rpc("load_code",{p_code:inp.value}));if(!r)return;
 if(!r.length)return toast("Namba haipo au mechi zimeanza.");
 sel.clear();r.forEach(x=>sel.set("M"+x.match_id+"|"+x.market+"|"+x.outcome,{n:x.name+" · "+x.outcome,o:+x.price,m:x.match_id,mk:x.market,oc:x.outcome}));
 slip();q("#sp").classList.add("open");toast("Mechi "+r.length+" zimepakiwa. Weka dau.")};
const codes=async()=>{const {data:{user}}=await SB.auth.getUser();if(!user)return list.innerHTML="";
 const {data}=await SB.from("bets").select("code,odds,stake,status").eq("user_id",user.id).order("id",{ascending:false}).limit(20);
 list.innerHTML=(data||[]).map(b=>`<p><b>${esc(b.code)}</b> · odds ${b.odds} · TZS ${b.stake} · ${esc(b.status)} <button data-c="${esc(b.code)}">Share</button></p>`).join("")};
list.onclick=e=>{const c=e.target.dataset.c;if(!c)return;const text="Mkeka wangu eArenaBet: "+c;
 navigator.share?navigator.share({text}).catch(()=>{}):navigator.clipboard.writeText(c).then(()=>toast("Imenakiliwa"))};

/* admin: players */
const pl=el("div",'<h3>Wachezaji</h3><input placeholder="Tafuta namba ya simu"><div></div>');q('[data-v="admin"]').append(pl);
const find=pl.children[1],rows=pl.lastElementChild;
const players=async()=>{const {data:a}=await SB.rpc("is_admin");pl.hidden=!a;if(!a)return;
 const {data}=await SB.from("profiles").select("id,phone,balance,blocked_until").ilike("phone","%"+find.value.replace(/\D/g,"")+"%").order("created_at",{ascending:false}).limit(50);
 rows.innerHTML=(data||[]).map(p=>`<p data-u="${p.id}">${esc(p.phone)} · TZS ${p.balance}${p.blocked_until&&(p.blocked_until==="infinity"||new Date(p.blocked_until)>new Date())?" · 🔒":""}<br><button data-a="money">± Salio</button> <button data-a="block">Funga/Fungua</button></p>`).join("")};
find.oninput=players;
rows.onclick=async e=>{const a=e.target.dataset.a;if(!a)return;const row=e.target.closest("p");
 const f=el("div",a=="money"?'<input placeholder="Kiasi (-500 kupunguza)"><input placeholder="Sababu"><button>Hifadhi</button>':'<input placeholder="Saa (0 fungua, -1 funga kabisa)"><button>Hifadhi</button>');
 row.append(f);const i=f.querySelectorAll("input");
 f.querySelector("button").onclick=async()=>{const v=Number(i[0].value);if(i[0].value===""||!isFinite(v))return toast("Weka namba.");
  const ok=await run(a=="money"?SB.rpc("admin_adjust",{p_user:row.dataset.u,p_amount:v,p_reason:i[1].value}):SB.rpc("admin_block",{p_user:row.dataset.u,p_hours:v}));
  if(ok){toast("Imehifadhiwa");players()}}};
const refresh=()=>{codes();players()};addEventListener("hashchange",refresh);setTimeout(refresh,800);

/* admin: manual matches */
const mm=el("div",'<h3>Mechi za mkono</h3><input placeholder="Ligi"><input placeholder="Timu ya nyumbani"><input placeholder="Timu ya ugenini"><input type="datetime-local"><input inputmode="decimal" placeholder="Odds 1"><input inputmode="decimal" placeholder="Odds X"><input inputmode="decimal" placeholder="Odds 2"><button class="btn">Ongeza mechi</button><div></div>');
q('[data-v="admin"]').append(mm);
const f=mm.querySelectorAll("input"),ml=mm.lastElementChild;
const matches=async()=>{const {data:a}=await SB.rpc("is_admin");mm.hidden=!a;if(!a||ml.contains(document.activeElement))return;
 const {data}=await SB.from("matches").select("id,home,away,starts_at,hg,ag,live_status,elapsed,score_touched").eq("manual",true).eq("status","open").order("starts_at");
 ml.innerHTML=(data||[]).map(m=>`<p data-m="${m.id}"><b>${esc(m.home)} v ${esc(m.away)}</b><br>${m.live_status?esc(m.live_status)+" "+m.elapsed+"'":new Date(m.starts_at).toLocaleString()}<br>
 ${m.live_status?`<input size="3" inputmode="numeric" value="${m.hg}"> - <input size="3" inputmode="numeric" value="${m.ag}"> <button data-x="score">Hifadhi magoli</button>`:""}
 ${m.live_status==="FT"&&!m.score_touched?'<button data-x="ok">Thibitisha 0-0</button>':""} <button data-x="void">Futa (rudisha dau)</button></p>`).join("")};
mm.querySelector("button").onclick=async()=>{const v=[...f].map(i=>i.value.trim());
 if(await run(SB.rpc("manual_add",{p_league:v[0],p_home:v[1],p_away:v[2],p_start:v[3]?new Date(v[3]).toISOString():null,p_o1:+v[4],p_ox:+v[5],p_o2:+v[6]}))){toast("Mechi imeongezwa");f.forEach(i=>i.value="");matches()}};
ml.onclick=async e=>{const x=e.target.dataset.x;if(!x)return;const p=e.target.closest("p"),id=+p.dataset.m,i=p.querySelectorAll("input");let r;
 if(x==="score"){if(i[0].value===""||i[1].value==="")return toast("Andika magoli");r=SB.rpc("manual_score",{p_id:id,p_hg:+i[0].value,p_ag:+i[1].value})}
 else if(x==="ok")r=SB.rpc("settle_match",{p_id:id,p_result:"X"});
 else r=SB.rpc("void_match_admin",{p_id:id});
 e.target.blur();if(await run(r)){toast("Imehifadhiwa");matches()}};
addEventListener("hashchange",matches);setTimeout(matches,900);setInterval(()=>{if(location.hash==="#admin")matches()},30000);

/* customer care chat */
const fab=el("button","💬","position:fixed;right:14px;bottom:150px;z-index:50;font-size:24px;padding:10px;border-radius:50%");
const win=el("div",'<b>Huduma kwa Wateja</b> <button>✕</button><div style="height:40vh;overflow:auto"></div><input maxlength="1000" placeholder="Andika ujumbe"> <button class="btn">Tuma</button>',"position:fixed;left:10px;right:10px;bottom:80px;z-index:60;background:#0b1730;color:#fff;border:1px solid #2c4470;border-radius:12px;padding:12px");
win.hidden=true;document.body.append(fab,win);
const [,close,log,msg,send]=win.children;
const me=async()=>(await SB.auth.getUser()).data.user;
const bubbles=(a,mine)=>a.map(x=>`<p style="text-align:${x.from_admin===mine?"right":"left"};overflow-wrap:anywhere">${esc(x.body)}<br><small style="opacity:.6">${new Date(x.created_at).toLocaleString()}</small></p>`).join("");
const load=async()=>{const u=await me();if(!u)return;
 const {data}=await SB.from("messages").select("*").eq("user_id",u.id).order("id",{ascending:false}).limit(50);
 log.innerHTML=bubbles((data||[]).reverse(),false);log.scrollTop=log.scrollHeight};
fab.onclick=async()=>{if(!await me())return toast("Ingia kwanza (Login) ili uandike.");win.hidden=false;load()};
close.onclick=()=>win.hidden=true;
send.onclick=async()=>{const u=await me(),body=msg.value.trim();if(!u||!body)return;send.disabled=true;
 if(await run(SB.from("messages").insert({user_id:u.id,body}))){msg.value="";await load()}send.disabled=false};

/* admin inbox */
const inbox=el("div",'<h3>Ujumbe wa wateja</h3><div></div><div hidden><b></b><div style="max-height:40vh;overflow:auto"></div><input maxlength="1000" placeholder="Jibu"> <button class="btn">Jibu</button></div>');
q('[data-v="admin"]').prepend(inbox);
const [,people,chat]=inbox.children,[who,thread,ans,reply]=chat.children;let open=null,all=[];
const show1=()=>{thread.innerHTML=bubbles(all.filter(x=>x.user_id===open).reverse(),true)};
const mail=async()=>{const {data:a}=await SB.rpc("is_admin");inbox.hidden=!a;if(!a)return;
 const {data}=await SB.from("messages").select("*,profiles(phone)").order("id",{ascending:false}).limit(500);all=data||[];
 const seen=new Set();people.innerHTML=all.filter(x=>!seen.has(x.user_id)&&seen.add(x.user_id)).map(x=>`<button data-u="${x.user_id}" style="display:block;width:100%;text-align:left">${x.from_admin?"":"🔴 "}${esc(x.profiles?.phone)}: ${esc(x.body.slice(0,30))}</button>`).join("")||"<p>Hakuna ujumbe.</p>";
 if(open)show1()};
people.onclick=e=>{const b=e.target.closest("[data-u]");if(!b)return;open=b.dataset.u;who.textContent=b.textContent;chat.hidden=false;show1()};
reply.onclick=async()=>{const body=ans.value.trim();if(!open||!body)return;reply.disabled=true;
 if(await run(SB.from("messages").insert({user_id:open,body,from_admin:true}))){ans.value="";await mail()}reply.disabled=false};
addEventListener("hashchange",mail);setTimeout(mail,1000);
setInterval(()=>{if(!win.hidden)load();if(location.hash==="#admin")mail()},10000);

/* virtual football: same cards as real matches; selection is handled by backend.js */
const vs=q('[data-v="virtual"]');[...vs.children].forEach(c=>c.style.display="none");
const vb=el("div","<h3>Virtual ⚽</h3><p>Mechi za kompyuta, si mechi halisi.</p><div></div>");vs.append(vb);const vl=vb.lastElementChild;
const va=el("div","");q("#matches").after(va);
let up=[],on=[];
const ini2=s=>esc(s.slice(0,2).toUpperCase());
const vbtn=(m,oc,l,p)=>{const k="M"+m.id+"|Match Winner|"+oc;return `<button data-mk="${k}" data-m="${m.id}" data-mkt="Match Winner" data-oc="${oc}" data-p="${p}" data-n="${esc(m.home+" v "+m.away+" (Virtual) "+l)}" class="${sel.has(k)?"sel":""}"><span>${l}</span><span>${(+p).toFixed(2)}</span></button>`};
const vcard=(m,live)=>`<h4 class="lg">⚽ ${esc(m.league)}</h4><div class="m"><div class="mt"><div class="a">${esc(m.home)}<span class="cr">${ini2(m.home)}</span></div><div class="sc">${live?m.hg+" - "+m.ag:"vs"}<span class="min">${live?esc(m.live_status)+" "+(m.elapsed??"")+"'":new Date(m.starts_at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span></div><div class="b"><span class="cr">${ini2(m.away)}</span>${esc(m.away)}</div></div>${live?"":`<div class="od">${vbtn(m,"Home","1",m.o1)}${vbtn(m,"Draw","X",m.ox)}${vbtn(m,"Away","2",m.o2)}</div>`}</div>`;
const paint=()=>{const now=Date.now(),next=up.filter(m=>new Date(m.starts_at)>now);
 vl.innerHTML="<h4>Zinazoanza</h4>"+next.map(m=>vcard(m)).join("")+"<h4>● Live</h4>"+on.map(m=>vcard(m,true)).join("");
 va.hidden=cur!=="All";va.innerHTML=next.slice(0,10).map(m=>vcard(m)).join("")+'<p><a href="#virtual">Ona Virtual zote ➜</a></p>'};
const virtual=async()=>{const base=()=>SB.from("matches").select("*").eq("sport","Virtual").eq("status","open"),now=new Date().toISOString();
 const [a,b]=await Promise.all([base().gt("starts_at",now).order("starts_at").limit(35),base().lte("starts_at",now).order("starts_at",{ascending:false}).limit(21)]);
 up=a.data||up;on=b.data||on;paint()};
const od2=draw;draw=()=>{od2();paint()};
tabs.addEventListener("click",e=>{if(e.target.closest('[data-t="Virtual"]'))location.hash="virtual"});
addEventListener("hashchange",virtual);virtual();setInterval(virtual,30000);
})();

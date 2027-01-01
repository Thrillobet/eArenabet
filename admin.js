/* Admin ya vigae. Inapakiwa baada ya ziada.js */
(()=>{
const SB=window.SB;if(!SB)return;
const box=document.querySelector('main>[data-v="admin"]');if(!box)return;
const mk=(h,c)=>{const d=document.createElement("div");d.innerHTML=h;if(c)d.className=c;return d};
const x=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const say=t=>{const e=document.querySelector("#toast");e.textContent=t;e.style.display="block";setTimeout(()=>e.style.display="none",3000)};
document.head.append(Object.assign(document.createElement("style"),{textContent:'main>[data-v="admin"]>:not(.ag,.ap,.abk){display:none!important}'+".ag{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ag button{background:#131d33;border:1px solid #1d2a45;border-radius:14px;padding:16px 12px;text-align:left;font-weight:700;min-height:90px}.ag span{display:block;font-size:28px}.ap input{width:100%;margin:4px 0;padding:10px}.ap input[size]{width:64px}.ap p{background:#131d33;border-radius:10px;padding:10px}"}));
const old=[...box.children];
const byTitle=t=>old.find(e=>e.querySelector&&e.querySelector("h3")?.textContent===t);
const players=byTitle("Players"),inbox=byTitle("Customer messages");
const wrap=mk("","ag"),view=mk("","ap"),back=Object.assign(document.createElement("button"),{textContent:"‹ Rudi",className:"btn ghost abk",hidden:true});
const hide=mk("");hide.hidden=true;hide.append(...old);
box.replaceChildren(back,wrap,view,hide);
let cur="";
const list=async(kind)=>{const {data,error}=await SB.from("matches").select("id,league,home,away,starts_at,hg,ag,live_status,elapsed,score_touched").eq("manual",true).eq("status","open").order("starts_at");
 if(error)return say(error.message);if(cur!==kind||view.contains(document.activeElement))return;
 const rows=(data||[]).filter(m=>kind==="up"?!m.live_status:kind==="live"?m.live_status&&m.live_status!=="FT":m.live_status==="FT");
 view.innerHTML=rows.map((m,n)=>`<p data-m="${m.id}"><small>${n+1}. ${x(m.league)} · ${new Date(m.starts_at).toLocaleString()}</small><br><b>${x(m.home)} v ${x(m.away)}</b> ${m.live_status?x(m.live_status)+" "+(m.elapsed??"")+"'":""}<br>
 ${m.live_status?`<input size="3" inputmode="numeric" value="${m.hg??""}"> - <input size="3" inputmode="numeric" value="${m.ag??""}"> <button class="btn" data-x="score">Hifadhi matokeo</button> `:""}
 ${kind==="end"&&!m.score_touched?'<button class="btn" data-x="ok">Thibitisha 0-0</button> ':""}<button class="btn ghost" data-x="void">Futa (rudisha pesa)</button></p>`).join("")||"<p>Hakuna mechi hapa.</p>"};
view.addEventListener("click",async e=>{const a=e.target.dataset.x;if(!a)return;const p=e.target.closest("p"),id=+p.dataset.m,i=p.querySelectorAll("input");
 if(a==="score"&&(i[0].value===""||i[1].value===""))return say("Weka matokeo yote mawili");
 if(a!=="score"&&!confirm(a==="ok"?"Thibitisha matokeo 0-0?":"Futa mechi na kurudisha pesa?"))return;
 const {error}=await(a==="score"?SB.rpc("manual_score",{p_id:id,p_hg:+i[0].value,p_ag:+i[1].value}):a==="ok"?SB.rpc("settle_match",{p_id:id,p_result:"X"}):SB.rpc("void_match_admin",{p_id:id}));
 e.target.blur();say(error?error.message:"Imehifadhiwa");list(cur)});
const EX=[["Double Chance",["Home/Draw","Home/Away","Draw/Away"]],["Goals Over/Under",["Over 1.5","Under 1.5","Over 2.5","Under 2.5","Over 3.5","Under 3.5"]],["Both Teams Score",["Yes","No"]]].flatMap(([m,o])=>o.map(o=>({m,o})));
const add=()=>{view.innerHTML=["Ligi","Timu ya nyumbani","Timu ya ugenini","","Odds 1","Odds X","Odds 2"].map((h,n)=>`<input ${n===3?'type="datetime-local"':n>3?'inputmode="decimal"':""} placeholder="${h}">`).join("")+EX.map(e=>`<input inputmode="decimal" data-ex placeholder="${e.m}: ${e.o} (si lazima)">`).join("")+'<button class="btn">Ongeza mechi</button>';
 view.querySelector("button").onclick=async()=>{const i=[...view.querySelectorAll("input:not([data-ex])")],v=i.map(e=>e.value.trim());if(v.some(s=>!s))return say("Jaza sehemu 7 za juu");
  const p_extra=[...view.querySelectorAll("[data-ex]")].map((e,n)=>({...EX[n],p:+e.value})).filter(e=>e.p);
  const {error}=await SB.rpc("manual_add_full",{p_league:v[0],p_home:v[1],p_away:v[2],p_start:new Date(v[3]).toISOString(),p_o1:+v[4],p_ox:+v[5],p_o2:+v[6],p_extra});
  if(error)return say(error.message);say("Mechi imeongezwa");view.querySelectorAll("input").forEach(e=>e.value="")}};
const summary=async()=>{view.innerHTML="<p>Inapakia…</p>";const {data,error}=await SB.rpc("admin_summary");if(cur!=="sum")return;
 view.innerHTML=error?"<p>Run update-18.sql kwanza Supabase.</p>":[["Wachezaji wapya",data.players],["Bets za leo",data.bets],["Jumla ya stake (TZS)",data.stake],["Malipo ya bets za leo (TZS)",data.paid]].map(([a,b])=>`<p>${a}<br><b>${Number(b).toLocaleString()}</b></p>`).join("")};
const bots=async()=>{view.innerHTML="<p>Inapakia…</p>";const {data,error}=await SB.from("bot_chats").select("*").order("id",{ascending:false}).limit(100);if(cur!=="bot")return;
 view.innerHTML=error?"<p>Run update-19.sql kwanza Supabase.</p>":(data||[]).map(c=>`<p><small>${new Date(c.created_at).toLocaleString()} · ${x(c.bot_name)} · mteja ${x(c.user_id?c.user_id.slice(0,8):"mgeni")} ${c.follow_up?"· 🔴 Fuatilia":""}</small><br><b>${x(c.question)}</b><br>${x(c.answer)}</p>`).join("")||"<p>Hakuna chat bado.</p>"};
const wds=async()=>{const {data,error}=await SB.rpc("admin_withdrawals");if(cur!=="wd")return;
 view.innerHTML=error?"<p>"+x(error.message)+"</p>":(data||[]).map(w=>`<p data-w="${w.id}"><small>${new Date(w.created_at).toLocaleString()} · ${x(w.network)}</small><br><b>${x(w.phone)}</b><br><b>TZS ${Number(w.amount).toLocaleString()}</b><br><small>Akaunti: ${x(w.account)}</small><br><button class="btn" data-w-ok="1">Thibitisha (nimelipa)</button> <button class="btn ghost" data-w-ok="0">Kataa</button></p>`).join("")||"<p>Hakuna maombi ya kutoa.</p>"};
view.addEventListener("click",async e=>{const v=e.target.dataset.wOk;if(v===undefined)return;const p=e.target.closest("[data-w]"),ok=v==="1";
 if(!confirm(ok?"Umeshamlipa? Thibitisha.":"Kataa ombi na kurudisha salio?"))return;
 p.querySelectorAll("button").forEach(b=>b.disabled=true);
 const {error}=await SB.rpc("admin_withdraw_decide",{p_id:+p.dataset.w,p_ok:ok});
 say(error?error.message:ok?"Imethibitishwa":"Imekataliwa, salio limerudishwa");wds()});
setInterval(()=>{if(location.hash==="#admin"&&cur==="wd")wds()},15000);
let lastW=0;setInterval(async()=>{if(location.hash!=="#admin")return;const {data}=await SB.rpc("admin_withdrawals");if(!data||!data.length)return;const m=Math.max(...data.map(w=>w.id));if(m>lastW){lastW=m;say("Maombi ya kutoa yanayosubiri: "+data.length);navigator.vibrate&&navigator.vibrate(300)}},20000);
const users=async()=>{view.innerHTML="<p>Inapakia…</p>";const {data,error}=await SB.rpc("admin_users");if(cur!=="users")return;
 if(error){view.innerHTML="<p>"+x(error.message)+"</p>";return}
 view.innerHTML=`<input id="uq" placeholder="Tafuta namba"><small>Watumiaji: ${data.length}</small>`+data.map(u=>`<p data-u="${u.id}" data-old="${u.balance}"><b>${x(u.phone)}</b><br>Salio: TZS ${Number(u.balance).toLocaleString()}<br><input inputmode="numeric" value="${u.balance}"> <button class="btn" data-save="1">Badilisha salio</button> <button class="btn ghost" data-hist="1">Historia</button></p>`).join("");
 view.querySelector("#uq").oninput=e=>view.querySelectorAll("[data-u]").forEach(p=>p.hidden=!p.querySelector("b").textContent.includes(e.target.value.trim()))};
view.addEventListener("click",async e=>{if(!e.target.dataset.save)return;const p=e.target.closest("[data-u]"),v=p.querySelector("input").value.trim(),n=Number(v);
 if(v===""||!(n>=0))return say("Weka salio sahihi");
 if(!confirm(p.querySelector("b").textContent+": salio kutoka "+p.dataset.old+" kuwa "+n+"?"))return;
 e.target.disabled=true;const {error}=await SB.rpc("admin_set_balance",{p_user:p.dataset.u,p_old:+p.dataset.old,p_new:n});
 say(error?error.message:"Salio limebadilishwa");users()});
const tz=n=>"TZS "+Number(n||0).toLocaleString();
const report=()=>{const today=new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Dar_es_Salaam"});view.innerHTML=`<input type="date" value="${today}"><div></div>`;
 const i=view.querySelector("input"),o=view.querySelector("div");
 const load=async()=>{const {data:r,error}=await SB.rpc("admin_report",{p_day:i.value});if(error){o.textContent=error.message;return}
  o.innerHTML=[["Deposits",r.dep],["Withdrawals zilizolipwa",r.wd],["Withdrawals zinazosubiri (zote)",r.wdp],["Dau",r.stake],["Malipo ya mikeka",r.paid],["Dau ambalo bado liko wazi",r.open],["Faida/hasara ya mikeka iliyofungwa",r.stake-r.open-r.paid]].map(([k,v])=>`<p>${k}<br><b>${tz(v)}</b></p>`).join("")};
 i.onchange=load;load()};
const history=async(id,phone)=>{view.innerHTML="<p>Inapakia…</p>";const {data,error}=await SB.rpc("admin_history",{p_user:id});if(cur!=="users")return;
 if(error){view.innerHTML="<p>"+x(error.message)+"</p>";return}
 const d=t=>new Date(t).toLocaleString();
 view.innerHTML=`<button class="btn ghost">‹ Watumiaji wote</button><h3>${x(phone)}</h3><h4>Miamala</h4>`+(data.tx.map(t=>`<p>${x(t.type)} · ${x(t.status)}<br><b>${tz(t.amount)}</b> <small>${d(t.created_at)}</small></p>`).join("")||"<p>Hakuna</p>")+"<h4>Mikeka</h4>"+(data.bets.map(b=>`<p>#${b.id} · ${x(b.status)} · odds ${b.odds}<br>Dau <b>${tz(b.stake)}</b>${b.payout?" · Malipo "+tz(b.payout):""}<br><small>${d(b.created_at)}</small></p>`).join("")||"<p>Hakuna</p>");
 view.querySelector("button").onclick=()=>users();counts(id)};
view.addEventListener("click",e=>{if(!e.target.dataset.hist)return;const p=e.target.closest("[data-u]");history(p.dataset.u,p.querySelector("b").textContent)});
const allBets=async()=>{view.innerHTML="<p>Inapakia…</p>";const {data,error}=await SB.rpc("admin_bets");if(cur!=="allbets")return;
 if(error){view.innerHTML="<p>"+x(error.message)+"</p>";return}
 view.innerHTML='<input placeholder="Tafuta namba">'+(data.map(b=>`<div data-ph="${x(b.phone)}"><hr><b>${x(b.phone)}</b> · #${b.id} · ${x(b.status)}<br>Odds <b>${b.odds}</b> · Dau <b>${tz(b.stake)}</b><br>${b.status==="pending"?"Anaweza kushinda "+tz(Math.round(b.stake*b.odds)):"Malipo "+tz(b.payout)}<br><small>${new Date(b.created_at).toLocaleString()}</small><details><summary>Mechi ${b.selections.length}</summary>${b.selections.map(m=>`<p>${x(m.name)}<br><small>${x(m.pick)} @ ${x(m.odds)}</small></p>`).join("")}</details></div>`).join("")||"<p>Hakuna mikeka</p>");
 const i=view.querySelector("input");i.oninput=()=>view.querySelectorAll("[data-ph]").forEach(d=>d.hidden=!d.dataset.ph.includes(i.value.trim()))};
const counts=async id=>{const {data,error}=await SB.rpc("admin_counts",{p_user:id}),h=view.querySelector("h3");if(error||!h)return;
 h.insertAdjacentHTML("afterend","<h4>Jumla ya majaribio</h4>"+(data.map(c=>`<p>${x(c.type)} · ${x(c.status)}: <b>mara ${c.n}</b> (${tz(c.total)})</p>`).join("")||"<p>Hakuna</p>"))};
const reload=async()=>{const {data}=await SB.from("banners").select("*").eq("active",true).order("sort").order("id");setBanners(data||[])};
const media=async()=>{const {data,error}=await SB.from("banners").select("*").eq("active",true).order("sort").order("id");if(cur!=="media")return;
 if(error){view.innerHTML="<p>"+x(error.message)+"</p>";return}
 const form=(b)=>`<div data-b="${b?b.id:""}"><hr>${b?`<p><small style="overflow-wrap:anywhere">${x(b.image_url)}</small></p>`:"<h4>Ongeza mpya</h4>"}<input data-t placeholder="Kichwa" value="${b?x(b.title||""):""}"><input data-d placeholder="Maelezo" value="${b?x(b.body||""):""}"><input type="file" accept="image/*,video/mp4,video/webm"><input data-l placeholder="au bandika link ya video/picha"><button class="btn" data-ms="1">${b?"Hifadhi":"Ongeza"}</button>${b?' <button class="btn ghost" data-md="1">Futa</button>':""}</div>`;
 view.innerHTML=`<p>Slaidi ${data.length} / 7</p>`+data.map(form).join("")+(data.length<7?form():"")};
view.addEventListener("click",async e=>{const btn=e.target,d=btn.dataset;if(!d.ms&&!d.md)return;const p=btn.closest("[data-b]"),id=+p.dataset.b;
 if(d.md){if(!confirm("Futa slaidi hii?"))return;const r=await SB.from("banners").delete().eq("id",id);say(r.error?r.error.message:"Imefutwa");await reload();return media()}
 const f=p.querySelector("[type=file]").files[0];let url=p.querySelector("[data-l]").value.trim();
 if(f&&f.size>20e6)return say("File lisizidi 20MB");if(!id&&!f&&!url)return say("Chagua file au bandika link");
 btn.disabled=true;
 if(f){const n="s-"+Date.now()+"."+f.name.split(".").pop().toLowerCase(),u=await SB.storage.from("banners").upload(n,f,{contentType:f.type});if(u.error){btn.disabled=false;return say(u.error.message)}url=SB.storage.from("banners").getPublicUrl(n).data.publicUrl}
 const row={title:p.querySelector("[data-t]").value.trim(),body:p.querySelector("[data-d]").value.trim()};if(url)row.image_url=url;
 const r=id?await SB.from("banners").update(row).eq("id",id).select():await SB.from("banners").insert({...row,sort:Math.floor(Date.now()/1000)}).select();
 if(r.error||!r.data.length){btn.disabled=false;return say(r.error?r.error.message:"Haikuhifadhiwa: ruhusa ya database")}
 say("Imehifadhiwa");await reload();media()});
const limits=async(p)=>{const {data,error}=await SB.rpc("admin_limits",p?{p}:{});if(cur!=="limits")return;
 if(error)return p?say(error.message):void(view.innerHTML="<p>"+x(error.message)+"</p>");
 view.innerHTML=[["min_deposit","Deposit ya chini"],["min_bet","Dau la chini la mkeka"],["min_withdraw","Withdrawal ya chini"],["min_casino","Dau la chini la casino (jumla)"]].map(([k,l])=>`<p>${l} (TZS)<br><input inputmode="numeric" data-k="${k}" value="${x(data[k])}"></p>`).join("")+'<button class="btn">Hifadhi</button>';
 view.querySelector("button").onclick=()=>{const v={};for(const i of view.querySelectorAll("[data-k]")){if(!/^\d+$/.test(i.value.trim()))return say("Andika namba tu");v[i.dataset.k]=i.value.trim()}limits(v)};
 if(p)say("Imehifadhiwa")};
const aff=async(p={})=>{const {data:d,error}=await SB.rpc("admin_aff",p);if(cur!=="aff")return;if(error){say(error.message);if(p.p_phone||p.p_ref!==undefined)return aff();view.textContent=error.message;return}
 view.innerHTML=`<p>Asilimia ya mwalikaji<input data-r value="${x(d.ref)}">Asilimia ya affiliate<input data-a value="${x(d.aff)}"><button class="btn" data-af="pct">Hifadhi asilimia</button></p><p><input data-p placeholder="Namba ya kumpa affiliate"><input data-c placeholder="Code yake (mfano SAM10)"><button class="btn" data-af="add">Mpe affiliate</button></p>`+d.list.map(a=>`<p><b>${x(a.phone)}</b><br>Walioalikwa ${a.n} · Mapato ${tz(a.total)}<br><button class="btn ghost" data-af="del" data-ph="${x(a.phone)}">Ondoa</button></p>`).join("")};
view.addEventListener("click",e=>{const k=e.target.dataset.af;if(!k)return;const v=s=>view.querySelector(s).value.trim();
 if(k==="add"){const ph=v("[data-p]"),c=v("[data-c]");if(!ph||!c)return say("Weka namba na code");SB.rpc("admin_aff_code",{p_phone:ph,p_code:c}).then(({error})=>{say(error?error.message:"Affiliate amepewa code");if(!error)aff()});return}
 if(k==="pct")aff({p_ref:+v("[data-r]"),p_aff:+v("[data-a]")});else{const ph=k==="add"?v("[data-p]"):e.target.dataset.ph;if(ph)aff({p_phone:ph,p_on:k==="add"})}});
const pend=async()=>{view.innerHTML="<p>Inapakia…</p>";const {data,error}=await SB.rpc("admin_pending");if(cur!=="pend")return;
 if(error){view.innerHTML="<p>"+x(error.message)+"</p>";return}
 view.innerHTML=`<p>Miamala pending: ${data.length}</p>`+data.map(t=>`<p><hr><b>${t.type==="deposit"?"⬇️ Deposit":"⬆️ Withdraw"} · TZS ${Number(t.amount).toLocaleString()}</b><br>${x(t.network)} ${x(t.phone)}<br><small>Akaunti: ${x(t.account)} · ID ${t.id}${t.type==="deposit"?" · Ref EAB"+t.id:""}<br>${new Date(t.created_at).toLocaleString()}</small></p>`).join("")};
const ops=async(p={})=>{const {data,error}=await SB.rpc("admin_operator",p);if(cur!=="ops")return;if(error){say(error.message);if(p.p_phone)return ops();view.textContent=error.message;return}
 view.innerHTML='<input data-on placeholder="Namba ya aliyejisajili"><button class="btn" data-op-add="1">Mpe kazi ya mechi</button><div data-om></div>'+data.map(n=>`<p><b>${x(n)}</b><br><button class="btn ghost" data-op-del="${x(n)}">Ondoa</button></p>`).join("");opMatches()};
view.addEventListener("click",e=>{const d=e.target.dataset;if(d.opAdd){const n=view.querySelector("[data-on]").value.trim();if(n)ops({p_phone:n,p_on:true})}else if(d.opDel&&confirm("Muondoe "+d.opDel+"?"))ops({p_phone:d.opDel,p_on:false})});
const opMatches=async()=>{const {data,error}=await SB.rpc("admin_op_matches"),d=view.querySelector("[data-om]");if(cur!=="ops"||!d)return;
 d.innerHTML=error?"<p>"+x(error.message)+"</p>":"<h4>Mechi walizoweka</h4>"+(data.map(m=>`<p><hr><b>${x(m.home)} ${m.hg??0} - ${m.ag??0} ${x(m.away)}</b><br>${x(m.status)} · ${new Date(m.starts_at).toLocaleString()}<br><small>Na ${x(m.phone)} · Mikeka ${m.n} · Dau TZS ${Number(m.stake).toLocaleString()} · Magoli yamebadilishwa mara ${m.changes}</small></p>`).join("")||"<p>Hakuna bado.</p>")};
const notice=()=>{view.innerHTML='<input data-nt placeholder="Kichwa (mfano: Changamoto ya wiki)" maxlength="100"><textarea data-nb rows="6" style="width:100%" maxlength="1500" placeholder="Andika taarifa"></textarea><button class="btn" data-nz="post">Tuma tangazo</button> <button class="btn ghost" data-nz="del">Ondoa tangazo</button><div data-nc></div>';showNotice()};
const showNotice=async()=>{const {data,error}=await SB.rpc("get_notice"),d=view.querySelector("[data-nc]");if(cur!=="notice"||!d)return;
 let n=null;try{n=data&&JSON.parse(data)}catch(e){}
 d.innerHTML=error?"<p>"+x(error.message)+"</p>":n?`<h4>Tangazo linaloonekana sasa</h4><p><b>${x(n.title)}</b></p><p style="white-space:pre-wrap">${x(n.body)}</p>`:"<p>Hakuna tangazo linaloonekana kwa sasa.</p>"};
view.addEventListener("click",async e=>{const k=e.target.dataset.nz;if(!k)return;const t=view.querySelector("[data-nt]").value.trim(),b=k==="del"?"":view.querySelector("[data-nb]").value.trim();
 if(k==="post"&&!b)return say("Andika taarifa kwanza");if(!confirm(k==="del"?"Ondoa tangazo?":"Tuma kwa watu wote?"))return;
 const {error}=await SB.rpc("admin_notice",{p_title:t,p_body:b});say(error?error.message:k==="del"?"Limeondolewa":"Limetumwa");showNotice()});
const wdSet=async p=>{const {data:d,error}=await SB.rpc("admin_wd",p?{p}:{});if(cur!=="wdset")return;if(error){if(p)return say(error.message);view.textContent=error.message;return}
 view.innerHTML=[["wd_amounts","Viwango (tenganisha kwa koma)"],["wd_daily","Mara ngapi kwa siku kwa mtu"],["wd_cap","Jumla ya juu ya automatic kwa saa 24 (TZS)"]].map(([k,l])=>`<p>${l}<input data-w-k="${k}" value="${x(d[k])}"></p>`).join("")+`<p>Malipo automatic<select data-w-k="wd_auto"><option value="0">Yamezimwa</option><option value="1"${d.wd_auto==="1"?" selected":""}>Yamewashwa</option></select></p><button class="btn">Hifadhi</button>`;
 view.querySelector("button").onclick=()=>{const v={};view.querySelectorAll("[data-w-k]").forEach(i=>v[i.dataset.wK]=i.value.replace(/\s/g,""));if(confirm("Hifadhi mipangilio ya withdrawal?"))wdSet(v)};if(p)say("Imehifadhiwa")};
const offer=async p=>{const {data:d,error}=await SB.rpc("admin_offer",p?{p}:{});if(cur!=="offer")return;if(error){if(p)return say(error.message);view.textContent=error.message;return}
 view.innerHTML=[["off_on","Offa (1 = imewashwa, 0 = imezimwa)"],["off_dep","Deposit inayohitajika"],["off_bonus","Bonus"],["off_wager","Jumla ya kubeti kwa bonus"],["off_real","Dau la pesa halisi"],["off_max","Cash out ya juu"],["off_days","Siku za kuisha"]].map(([k,l])=>`<p>${l}<input inputmode="numeric" data-of="${k}" value="${x(d[k])}"></p>`).join("")+'<button class="btn">Hifadhi</button>';
 view.querySelector("button").onclick=()=>{const v={};view.querySelectorAll("[data-of]").forEach(i=>v[i.dataset.of]=i.value.trim());if(confirm("Hifadhi offa?"))offer(v)};if(p)say("Imehifadhiwa")};
const T=[["🎁","Offa ya bonus","offer"],["🏧","Mipangilio ya withdrawal","wdset"],["📢","Tangazo","notice"],["🧑‍💼","Waendesha mechi","ops"],["⏳","Miamala pending","pend"],["🤝","Affiliate na mialiko","aff"],["⚙️","Viwango vya chini","limits"],["🖼️","Picha na video","media"],["🧾","Mikeka ya wateja","allbets"],["📊","Ripoti ya siku","report"],["💵","Withdrawals","wd"],["📊","Today's summary","sum"],["⚙️","Mipangilio ya mfumo"],["👥","Users","users"],["🎁","Bonus ya Referral"],["💬","Huduma kwa Wateja",inbox],["🤖","Chat za msaidizi","bot"],["🤝","Affiliate"],["💸","Malipo ya affiliate"],["🖼️","Mabango ya Home"],["➕","Ongeza matches","add"],["📝","Matches za mkono","up"],["🔴","Live betting","live"],["🏁","Maliza matches","end"],["📜","Kumbukumbu za admin"]];
const home=()=>{cur="";view.innerHTML="";if(view.dataset.moved){hide.append(...view.children);delete view.dataset.moved}wrap.hidden=false;back.hidden=true};
const open=([, ,k])=>{if(!k)return say("Sehemu hii bado haijaunganishwa");wrap.hidden=true;back.hidden=false;
 if(typeof k!=="string"){view.append(k);view.dataset.moved=1;cur="el";return}cur=k;view.innerHTML="";k==="sum"?summary():k==="add"?add():k==="bot"?bots():k==="wd"?wds():k==="users"?users():k==="report"?report():k==="allbets"?allBets():k==="media"?media():k==="limits"?limits():k==="aff"?aff():k==="pend"?pend():k==="ops"?ops():k==="notice"?notice():k==="wdset"?wdSet():k==="offer"?offer():list(k)};
T.filter(t=>t[2]).forEach(t=>{const b=document.createElement("button");b.innerHTML=`<span>${t[0]}</span>${t[1]}${t[2]?"":"<br><small>Inakuja</small>"}`;b.onclick=()=>open(t);wrap.append(b)});
back.onclick=()=>{if(view.dataset.moved){hide.append(...view.children);delete view.dataset.moved}home()};
setInterval(()=>{if(location.hash==="#admin"&&["up","live","end"].includes(cur))list(cur)},20000);
const gate=async()=>{const {data}=await SB.rpc("is_admin");box.style.visibility=data?"":"hidden";};
SB.auth.onAuthStateChange(()=>setTimeout(gate,300));addEventListener("hashchange",gate);gate();
})();

// eArenaBet <-> Supabase. Loaded after the page script; runs in demo mode if config.js is empty.
(async()=>{
const E=window.EARENA||{};
if(!/^https:/.test(E.url||"")){const f=document.querySelector("footer .wrap");if(f)f.insertAdjacentHTML("beforeend","<div style='margin-top:8px'>\u25cf Demo mode: config.js is empty</div>");return}
const SB=supabase.createClient(E.url,E.key),K={},q=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ph=v=>{v=v.replace(/\D/g,"").replace(/^00/,"");const c=(document.querySelector("#acc")||{}).value||"255",n=c==="257"?8:9;
if(v.startsWith(c)&&v.length===c.length+n)return v;const l=v.replace(/^0/,"");return l.length===n?c+l:(v.length>=11&&v[0]!=="0"?v:"")},em=p=>p+"@earenabet.app";
window.addEventListener("error",e=>toast("Error: "+e.message));window.addEventListener("unhandledrejection",e=>toast("Error: "+(e.reason&&e.reason.message||e.reason)));
const cs=document.createElement("div");cs.style.marginTop="8px";cs.textContent="\u25cf Connecting...";document.querySelector("footer .wrap").append(cs);
let me=null,mode="login";

document.head.insertAdjacentHTML("beforeend","<style>#am2{position:fixed;inset:0;z-index:120;background:#000a;display:grid;place-items:center;padding:16px}#am2 .box{width:min(380px,100%);display:grid;gap:10px}#am2 label{display:flex;gap:8px;align-items:center;font-size:14px}#am2 label input{width:auto}#am2 button:not(.btn){background:transparent;color:var(--m);padding:6px}#ae{color:#ff8a8a;margin:0;font-size:13px}</style>");
document.body.insertAdjacentHTML("beforeend",`<div id="am2" hidden><div class="box"><b id="at"></b><select id="acc" aria-label="Country" style="width:100%"><option value="255">🇹🇿 Tanzania +255</option><option value="254">🇰🇪 Kenya +254</option><option value="256">🇺🇬 Uganda +256</option><option value="250">🇷🇼 Rwanda +250</option><option value="257">🇧🇮 Burundi +257</option></select><input id="ap1" inputmode="tel" placeholder="Phone number" autocomplete="tel"><input id="ap2" type="password" placeholder="Password (min 6)" autocomplete="current-password"><input id="arc" placeholder="Referral code (optional)" maxlength="20" autocapitalize="characters" hidden><label id="al" hidden><input id="a18" type="checkbox"> I am 18 years or older</label><p id="ae"></p><button class="btn" id="ag">Continue</button><button id="as"></button><button id="ax">Close</button></div></div>`);
const A=q("#am2");
function openAuth(m){mode=m||"login";q("#at").textContent=mode=="login"?"Login":"Create account";q("#al").hidden=mode=="login";q("#arc").hidden=mode=="login";try{q("#arc").value=localStorage.getItem("ref")||""}catch(x){}q("#as").textContent=mode=="login"?"Create account":"I already have an account";q("#ae").textContent="";A.hidden=false}
q("#ax").onclick=()=>A.hidden=true;q("#as").onclick=()=>openAuth(mode=="login"?"reg":"login");
try{q("#acc").value=localStorage.getItem("cc")||"255"}catch(x){}
q("#ag").onclick=async()=>{if(!ph(q("#ap1").value))return q("#ae").textContent="Enter a valid phone number for your country.";try{localStorage.setItem("cc",q("#acc").value)}catch(x){}const p=ph(q("#ap1").value),w=q("#ap2").value,e=q("#ae");
  if(p.length!=12)return e.textContent="Enter a valid Tanzanian phone number.";
  if(w.length<6)return e.textContent="Password needs at least 6 characters.";
  let r;if(mode=="reg"){if(!q("#a18").checked)return e.textContent="You must be 18 or older to register.";try{const c=q("#arc").value.trim();c?localStorage.setItem("ref",c):localStorage.removeItem("ref")}catch(x){}r=await SB.auth.signUp({email:em(p),password:w})}
  else r=await SB.auth.signInWithPassword({email:em(p),password:w});
  if(r.error)return e.textContent=r.error.message;if(!r.data.session)return e.textContent="Turn off 'Confirm email' in Supabase Auth settings.";
  A.hidden=true;await loadMe()};
q("#login").onclick=()=>me?(location.hash="account"):openAuth("login");
q("#reg").onclick=async()=>{if(me){await SB.auth.signOut();await loadMe()}else openAuth("reg")};

const adm=q("[data-v=admin]");adm.insertAdjacentHTML("beforeend",'<p id="an">Admins only. Log in with an admin account.</p>');
async function loadMe(){
  const {data:{session}}=await SB.auth.getSession();
  q("#login").textContent=session?"Account":"Login";q("#reg").textContent=session?"Logout":"Register";
  me=null;bets.length=0;txs.length=0;bal=0;
  if(session){
    const [p,b,t]=await Promise.all([SB.from("profiles").select("*").eq("id",session.user.id).single(),
      SB.from("bets").select("*").eq("user_id",session.user.id).order("created_at",{ascending:false}).limit(50),
      SB.from("transactions").select("*").eq("user_id",session.user.id).order("created_at",{ascending:false}).limit(50)]);
    me=p.data;if(me){bal=+me.balance;
      bets.push(...(b.data||[]).map(x=>({n:x.selections.map(s=>s.name+" ("+s.pick+")").join(", ")+" \u2022 "+x.status,o:+x.odds,s:+x.stake,p:x.status=="won"?+x.payout:x.stake*x.odds})));
      txs.push(...(t.data||[]).map(x=>[x.type=="deposit"?"d":"w",x.network+" \u2022 "+x.status,+x.amount]))}}
  setBal();rbets();rtx();document.body.classList.toggle("in",!!me);
  q("#wn").textContent=me?me.phone:"Guest";q("#tb").textContent=bets.length;q("#tw").textContent=fm(bets.filter(x=>/ \u2022 won$/.test(x.n)).reduce((a,x)=>a+x.p,0));if(me){const sp=q("#spl");if(sp)sp.remove()}
  const isA=!!me&&me.role=="admin";[...adm.children].forEach(c=>c.hidden=c.id=="an"?isA:!isA);if(isA)adminUI()}

async function loadMatches(){
  const {data,error}=await SB.from("matches").select("*").neq("sport","Virtual").eq("status","open").or("starts_at.is.null,starts_at.gt."+new Date().toISOString()).order("starts_at");if(error||!data)return;
  for(const k in D)if(k!="Virtual"&&k!="Live"&&k!="Results")D[k]=[];for(const k in MR)delete MR[k];
  data.forEach(m=>{const s=D[m.sport]?m.sport:"Football",i=D[s].length;
    D[s].push([esc(m.home),esc(m.away),esc(m.home.slice(0,2).toUpperCase()),esc(m.away.slice(0,2).toUpperCase()),esc(m.score||"vs"),
      m.starts_at?new Date(m.starts_at).toLocaleString([],{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"Soon",+m.o1,m.ox?+m.ox:0,+m.o2]);
    ["1","X","2"].forEach(l=>K[s+i+l]={m:m.id,p:l});(MR[s]=MR[s]||[]).push(m)});
  MR.All=Object.values(MR).flat();
  draw()}
const keepD={...D};for(const k in keepD)delete D[k];D.Live=[];D.All=[];Object.assign(D,keepD);delete D.Tennis;delete D.Cricket;for(const [k,e] of Object.entries({Volleyball:"🏐",Baseball:"⚾",Hockey:"🏒",Handball:"🤾",Rugby:"🏉",NFL:"🏈"})){D[k]=[];I[k]=e}D.Results=[];I.All="🌍";cur="All";I.Live="\ud83d\udd34";I.Results="\ud83c\udfc1";
document.head.insertAdjacentHTML("beforeend","<style>.ro .od{display:none}.mm{background:transparent;color:var(--g);width:100%;padding:8px;margin-top:6px;font-size:13px}.mx{margin-top:6px}.mx b{display:block;margin:10px 0 4px;font-size:13px;color:var(--m)}.od.g3{grid-template-columns:repeat(auto-fit,minmax(120px,1fr))}.lg{margin:14px 0 6px;font-size:15px;color:var(--g)}</style>");
const od0=draw;draw=()=>{od0();const ro=cur=="Live"||cur=="Results";q("#matches").classList.toggle("ro",ro);if(!ro&&cur!="Virtual")renderCards()};
const LV=["1H","HT","2H","ET","BT","P","LIVE","INT"],FIN=["FT","AET","PEN"],ini=s=>esc(s.slice(0,2).toUpperCase());
function lrow(x){const lab=FIN.includes(x.live_status)?"Full time":x.live_status=="HT"?"Half time":x.elapsed!=null?"LIVE "+x.elapsed+"\u2019":"LIVE "+x.live_status;return[esc(x.home),esc(x.away),ini(x.home),ini(x.away),esc(x.score||"0 - 0"),(x.league?esc(x.league)+" \u2022 ":"")+lab,0,0,0]}
async function loadLive(){
  const now=new Date().toISOString();
  const [l,r]=await Promise.all([SB.from("live_feed").select("*").order("league").order("home"),
    SB.from("matches").select("*").neq("sport","Virtual").in("live_status",FIN).not("score","is",null).order("starts_at",{ascending:false}).limit(15)]);
  D.Live=(l.data||[]).map(x=>lrow({...x,score:x.hg+" - "+x.ag}));D.Results=(r.data||[]).map(lrow);
  if(cur=="Live"||cur=="Results")draw()}
const MR={},MKS=["Double Chance","Goals Over/Under","Both Teams Score"];
const LB={"Match Winner":{Home:"1",Draw:"X",Away:"2"},"Double Chance":{"Home/Draw":"1X","Home/Away":"12","Draw/Away":"X2"},"Both Teams Score":{Yes:"GG (Yes)",No:"NG (No)"}},
  MN={"Match Winner":"1X2","Double Chance":"Double chance","Goals Over/Under":"Total goals","Both Teams Score":"Both teams score"},
  ORD={"Home/Draw":0,"Home/Away":1,"Draw/Away":2,Yes:0,No:1};
const lab2=(mk,oc)=>(LB[mk]||{})[oc]||oc;
const mname=(m,mk)=>m.sport!=="Football"&&mk==="Goals Over/Under"?"Total points":MN[mk];
function mbtn(m,mk,oc,pr){
  if(!pr)return '<button disabled style="opacity:.35"><span>'+esc(lab2(mk,oc))+'</span><span>\u2013</span></button>';
  const k="M"+m.id+"|"+mk+"|"+oc;
  return `<button data-mk="${esc(k)}" data-m="${m.id}" data-mkt="${esc(mk)}" data-oc="${esc(oc)}" data-p="${pr}" data-n="${esc(m.home+" v "+m.away+" \u2014 "+mname(m,mk)+" "+lab2(mk,oc))}" class="${sel.has(k)?"sel":""}"><span>${esc(lab2(mk,oc))}</span><span>${(+pr).toFixed(2)}</span></button>`}
let LIM=400;
function card(m){return `<div class="m"><div class="mt"><div class="a">${esc(m.home)}<span class="cr">${ini(m.home)}</span></div><div class="sc">vs<span class="min">${m.starts_at?new Date(m.starts_at).toLocaleString([],{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"Soon"}</span></div><div class="b"><span class="cr">${ini(m.away)}</span>${esc(m.away)}</div></div><div class="od"${m.ox==null?' style="grid-template-columns:repeat(2,1fr)"':""}>${mbtn(m,"Match Winner","Home",m.o1)}${m.ox==null?"":mbtn(m,"Match Winner","Draw",m.ox)}${mbtn(m,"Match Winner","Away",m.o2)}</div><button class="mm" data-more="${m.id}">More markets \u25be</button><div class="mx" id="mx${m.id}" hidden></div></div>`}
var SQ="";
var BIG=[/\(tanzania\)/i,/^premier league \(england\)/i,/champions league/i,/^la liga \(spain\)/i,/^serie a \(italy\)/i,/^bundesliga \(germany\)/i,/^ligue 1 \(france\)/i,/caf |europa league/i];
var TOP=m=>{const i=BIG.findIndex(r=>r.test(m.league||""));return i<0?BIG.length:i};
(()=>{const box=document.querySelector("#matches");if(!box)return;const i=Object.assign(document.createElement("input"),{type:"search",placeholder:"Search team or league"});i.style.cssText="width:100%;margin:8px 0";i.oninput=()=>{SQ=i.value.trim().toLowerCase();renderCards()};box.before(i)})();
function renderCards(){
  const SO=["Football","Basketball","Volleyball","Baseball","Hockey","Handball","Rugby","NFL"];
  const rows=(MR[cur]||[]).filter(m=>!SQ||[m.home,m.away,m.league].join(" ").toLowerCase().includes(SQ)).sort((a,b)=>(!!b.manual-!!a.manual)||(TOP(a)-TOP(b))||(cur=="All"?SO.indexOf(a.sport)-SO.indexOf(b.sport):0)||(a.league||"").localeCompare(b.league||"")||new Date(a.starts_at)-new Date(b.starts_at));
  if(!rows.length){q("#matches").innerHTML='<p style="color:var(--m)">'+(SQ?"No match found.":"No matches yet. Check back soon.")+'</p>';return}
  let h="",last=null;
  rows.slice(0,LIM).forEach(m=>{const gk=m.sport+"|"+m.league;if(gk!==last){last=gk;h+=`<h4 class="lg">${cur=="All"?(I[m.sport]||"")+" "+esc(m.sport)+" \u2022 ":""}${esc(m.league||"Other")}</h4>`}h+=card(m)});
  if(rows.length>LIM)h+=`<button class="mm" data-lim="1">Show more (${rows.length-LIM})</button>`;
  q("#matches").innerHTML=h}
async function toggleMore(id){
  const box=q("#mx"+id);if(!box.hidden){box.hidden=true;return}
  box.hidden=false;box.innerHTML='<span style="color:var(--m)">Loading...</span>';
  const {data}=await SB.from("odds").select("market,outcome,price").eq("match_id",id);
  const m=(MR[cur]||[]).find(x=>x.id==id),g={};(data||[]).forEach(r=>(g[r.market]=g[r.market]||[]).push(r));
  const ky=r=>{const p=r.outcome.split(" ");return ORD[r.outcome]??((parseFloat(p[1])||0)+(p[0]=="Under"?.01:0))};
  box.innerHTML=MKS.filter(k=>g[k]).map(k=>`<b>${mname(m,k)}</b><div class="od g3">${g[k].sort((a,b)=>ky(a)-ky(b)).map(r=>mbtn(m,k,r.outcome,r.price)).join("")}</div>`).join("")||'<span style="color:var(--m)">No more markets for this match.</span>'}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-mk]");
  if(b){const k=b.dataset.mk,mid=b.dataset.m;
    if(sel.has(k))sel.delete(k);else{for(const [kk,x] of [...sel])if(x.m==mid)sel.delete(kk);sel.set(k,{n:b.dataset.n,o:+b.dataset.p,m:+mid,mk:b.dataset.mkt,oc:b.dataset.oc})}
    document.querySelectorAll("[data-mk]").forEach(x=>x.classList.toggle("sel",sel.has(x.dataset.mk)));slip();return}
  const lm=e.target.closest("[data-lim]");if(lm){LIM+=60;renderCards();return}
  const mo=e.target.closest("[data-more]");if(mo)toggleMore(mo.dataset.more)});
async function loadHero(){
  const {data}=await SB.from("settings").select("value").eq("key","hero_url").maybeSingle();
  if(data&&data.value){sethero(data.value);const a=q("#spl .sa");if(a){a.innerHTML="";const i=document.createElement("img");i.src=data.value;a.append(i)}}}

q("#pb").onclick=async()=>{
  if(!me)return openAuth("login");if(!sel.size)return;const c=calc();if(!(c.s>0))return toast("Enter your stake.");
  const picks=[];for(const [k,x] of sel){if(x.mk)picks.push({match_id:x.m,market:x.mk,outcome:x.oc});else{const y=K[k];if(!y)return toast("Only real matches can be bet on for now.");picks.push({match_id:y.m,pick:y.p})}}
  const {error}=await SB.rpc("place_bet",{p_sel:picks,p_stake:c.s});if(error)return toast(error.message);
  sel.clear();q("#st").value="";document.querySelectorAll("[data-id].sel,[data-mk].sel").forEach(b=>b.classList.remove("sel"));slip();await loadMe();toast("Bet placed")};
const mv2=async k=>{
  if(!me)return openAuth("login");const a=+q("#am").value,w={set textContent(v){q("#wm").textContent=v;toast(v)}},p=q("#ph").value.trim();
  if(!(a>0))return w.textContent="Enter an amount.";if(p.length<9)return w.textContent="Enter a valid phone number.";
  if(k=="d"){w.textContent="Sending request...";
    const r=await depOnce({network:q("#net").value,phone:p,amount:a});
    if(r.error){let m="Payment request failed. Try again.";try{const j=await r.error.context.json();if(j.error)m=j.error}catch(e){}return w.textContent=m}
    w.textContent="Check your phone and enter your mobile money PIN to pay. Your balance updates automatically.";q("#am").value="";
    let n=0;const iv=setInterval(async()=>{await loadMe();if(++n>24)clearInterval(iv)},5000);return}
  const {error}=await SB.rpc("request_tx",{p_type:"withdraw",p_network:q("#net").value,p_phone:p,p_amount:a});
  if(error)return w.textContent=error.message;
  w.textContent="Withdrawal requested. It will be paid after review.";q("#am").value="";await loadMe()};
q("#dp").onclick=()=>mv2("d");q("#wd").onclick=()=>mv2("w");

function adminUI(){
  if(adm.dataset.ok)return;adm.dataset.ok=1;
  q("#af").onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();
    im.onload=()=>{const k=Math.min(1,1400/im.width),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);
      c.toBlob(async b=>{const n="hero-"+Date.now()+".jpg",u=await SB.storage.from("banners").upload(n,b,{contentType:"image/jpeg"});if(u.error)return toast(u.error.message);
        const url=SB.storage.from("banners").getPublicUrl(n).data.publicUrl,r=await SB.from("settings").upsert({key:"hero_url",value:url});
        toast(r.error?r.error.message:"Hero image updated for everyone");sethero(url)},"image/jpeg",.82)};im.src=URL.createObjectURL(f)};
  q("#ar").onclick=async()=>{await SB.from("settings").upsert({key:"hero_url",value:""});sethero(null);toast("Default hero restored")};
  adm.insertAdjacentHTML("beforeend",`<h3>Add match</h3><div class="two"><input id="m1" placeholder="League"><select id="ms"><option>Football</option><option>Basketball</option><option>Tennis</option><option>Cricket</option></select><input id="mh" placeholder="Home team"><input id="ma" placeholder="Away team"><input id="md" type="datetime-local"><input id="mo1" inputmode="decimal" placeholder="Odds 1"><input id="mox" inputmode="decimal" placeholder="Odds X (optional)"><input id="mo2" inputmode="decimal" placeholder="Odds 2"></div><button class="btn" id="madd" style="margin-top:8px">Add match</button><h3>Open matches (tap result to settle)</h3><div id="mo"></div><h3>Pending withdrawals (pay by hand, then press Paid)</h3><div id="pt"></div>`);
  q("#madd").onclick=async()=>{const {error}=await SB.from("matches").insert({league:q("#m1").value,sport:q("#ms").value,home:q("#mh").value.trim(),away:q("#ma").value.trim(),
    starts_at:q("#md").value?new Date(q("#md").value).toISOString():null,o1:+q("#mo1").value,ox:+q("#mox").value||null,o2:+q("#mo2").value});
    toast(error?error.message:"Match added");await loadMatches();adminLists()};
adm.insertAdjacentHTML("beforeend",`<h3>Deposit bonus</h3><div class="two"><input id="bmn" inputmode="numeric" placeholder="Minimum first deposit (TZS)"><input id="bma" inputmode="numeric" placeholder="Bonus amount (TZS)"></div><button class="btn" id="bsv" style="margin-top:8px">Save bonus</button><h3>Match feed (API-Football)</h3><div class="two"><input id="fl" placeholder="League IDs, e.g. 39,140,135 (or ALL)"><input id="fm" inputmode="decimal" placeholder="Odds margin % (0 = none)"></div><div class="two" style="margin-top:8px"><input id="fd" inputmode="numeric" placeholder="Daily API limit (free 100, Pro 7500)"><input id="fx" inputmode="numeric" placeholder="Max matches per sync (free 30)"><input id="fh" inputmode="numeric" placeholder="Days ahead (free 1)"><select id="fa"><option value="off">Auto-settle OFF (I confirm results)</option><option value="on">Auto-settle ON</option></select></div><button class="btn" id="fsy" style="margin-top:8px">Sync matches now</button> <button class="btn ghost" id="fls" style="margin-top:8px">Update live scores</button> <input id="bl" placeholder="Basketball league IDs (NBA = 12)" style="margin-top:8px"> <button class="btn ghost" id="bbs" style="margin-top:8px">Sync basketball</button> <button class="btn ghost" id="bbl" style="margin-top:8px">Basketball live</button> <select id="spn" style="margin-top:8px"><option value="volleyball">Volleyball</option><option value="baseball">Baseball</option><option value="hockey">Hockey</option><option value="handball">Handball</option><option value="rugby">Rugby</option><option value="nfl">NFL</option></select> <button class="btn ghost" id="sps" style="margin-top:8px">Sync sport</button> <button class="btn ghost" id="spl2" style="margin-top:8px">Live sport</button><p id="au" style="color:var(--m);font-size:13px"></p><h3>Home banners (max 6)</h3><div id="bl2"></div><div class="two"><input id="bt" placeholder="Title"><input id="bb2" placeholder="Text"></div><input id="bf" type="file" accept="image/*" style="margin-top:8px"><button class="btn" id="bad" style="margin-top:8px">Add banner</button>`);
  SB.from("settings").select("*").in("key",["bonus_min","bonus_amount","api_leagues","odds_margin","api_daily_limit","api_max_fixtures","api_days_ahead","auto_settle","bb_leagues"]).then(({data})=>(data||[]).forEach(x=>{const f={bonus_min:"#bmn",bonus_amount:"#bma",api_leagues:"#fl",odds_margin:"#fm",api_daily_limit:"#fd",api_max_fixtures:"#fx",api_days_ahead:"#fh",auto_settle:"#fa",bb_leagues:"#bl"}[x.key];if(f)q(f).value=x.value}));
  q("#bsv").onclick=async()=>{const r=await SB.from("settings").upsert([{key:"bonus_min",value:q("#bmn").value||"0"},{key:"bonus_amount",value:q("#bma").value||"0"}]);toast(r.error?r.error.message:"Bonus saved")};
  q("#fsy").onclick=async()=>{await SB.from("settings").upsert([{key:"api_leagues",value:q("#fl").value||"39,140,135,78,61,2"},{key:"odds_margin",value:q("#fm").value||"0"},{key:"api_daily_limit",value:q("#fd").value||"100"},{key:"api_max_fixtures",value:q("#fx").value||"30"},{key:"api_days_ahead",value:q("#fh").value||"1"},{key:"auto_settle",value:q("#fa").value},{key:"bb_leagues",value:q("#bl").value||"12"}]);toast("Syncing...");const r=await SB.functions.invoke("sync-matches");if(r.error){let m="Sync failed";try{const j=await r.error.context.json();if(j.error)m=j.error}catch(e){}return toast(m)}toast("Found "+r.data.found+" in your leagues, added "+r.data.upserted+" ("+r.data.markets+" odds), results "+r.data.results+" ("+r.data.calls+" API calls)"+(r.data.note?" | "+r.data.note:""));await loadMatches();adminLists()};
  q("#fls").onclick=async()=>{toast("Updating...");const r=await SB.functions.invoke("live-scores");if(r.error){let m="Update failed";try{const j=await r.error.context.json();if(j.error)m=j.error}catch(e){}return toast(m)}toast(r.data.skipped?(r.data.note||"Skipped"):r.data.live+" live now, updated "+r.data.updated+" ("+r.data.calls+" API calls)");await loadLive();adminLists()};
  const bbRun=async mode=>{await SB.from("settings").upsert([{key:"bb_leagues",value:q("#bl").value||"12"}]);toast("Working...");const r=await SB.functions.invoke("basketball",{body:{mode}});if(r.error){let m="Basketball failed";try{const j=await r.error.context.json();if(j.error)m=j.error}catch(e){}return toast(m)}const d=r.data;toast(d.skipped?(d.note||"Skipped"):mode=="sync"?"Basketball: found "+d.found+", added "+d.upserted+" ("+d.markets+" odds), results "+d.results+" ("+d.calls+" API calls)"+(d.note?" | "+d.note:""):"Basketball live: "+d.live+" now, updated "+d.updated+" ("+d.calls+" calls)");await loadMatches();await loadLive();adminLists()};
  q("#bbs").onclick=()=>bbRun("sync");q("#bbl").onclick=()=>bbRun("live");
  const spRun=async mode=>{const sport=q("#spn").value;toast("Working...");const r=await SB.functions.invoke("sports",{body:{sport,mode}});if(r.error){let m="Failed";try{const j=await r.error.context.json();if(j.error)m=j.error}catch(e){}return toast(m)}const d=r.data;toast(d.skipped?(d.note||"Skipped"):mode=="sync"?sport+": found "+d.found+", added "+d.upserted+" ("+d.markets+" odds), results "+d.results+" ("+d.calls+" API calls)"+(d.note?" | "+d.note:""):sport+" live: "+d.live+" now, updated "+d.updated+" ("+d.calls+" calls)");await loadMatches();await loadLive();adminLists()};
  q("#sps").onclick=()=>spRun("sync");q("#spl2").onclick=()=>spRun("live");
  const up=f=>new Promise(res=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1400/im.width),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(async b=>{const n="b-"+Date.now()+".jpg",u=await SB.storage.from("banners").upload(n,b,{contentType:"image/jpeg"});res(u.error?null:SB.storage.from("banners").getPublicUrl(n).data.publicUrl)},"image/jpeg",.82)};im.src=URL.createObjectURL(f)});
  q("#bad").onclick=async()=>{const f=q("#bf").files[0];let url=null;if(f){url=await up(f);if(!url)return toast("Image upload failed")}
    const r=await SB.from("banners").insert({image_url:url,title:q("#bt").value.trim(),body:q("#bb2").value.trim(),sort:Math.floor(Date.now()/1000)});
    if(r.error)return toast(r.error.message);q("#bt").value=q("#bb2").value=q("#bf").value="";toast("Banner added");await loadBanners();adminLists()};
  adminLists()}
async function loadBanners(){const {data}=await SB.from("banners").select("*").eq("active",true).order("sort").order("id");setBanners(data||[])}
async function showUsage(){const {data}=await SB.from("api_usage").select("*").eq("day",new Date().toISOString().slice(0,10));const u={};(data||[]).forEach(x=>u[x.kind]=x.calls);const e=q("#au");if(e)e.textContent="API requests used today (UTC day): sync "+(u.sync||0)+", live "+(u.live||0)+" | basketball sync "+(u.bsync||0)+", live "+(u.blive||0)}
async function adminLists(){showUsage();
  const [m,t,bn]=await Promise.all([SB.from("matches").select("*").neq("sport","Virtual").eq("status","open").order("starts_at"),SB.from("transactions").select("*").eq("status","pending").eq("type","withdraw").order("created_at"),SB.from("banners").select("*").order("sort")]);
  q("#mo").innerHTML=(m.data||[]).map(x=>`<div class="sl"><span><button class="btn ghost" data-void="${x.id}">Void</button> <button class="btn ghost" data-res="${x.id}">Result</button> ${esc(x.home)} v ${esc(x.away)}${x.score?" \u2022 "+esc(x.score):""}</span><span>${x.external_id?(["FT","AET","PEN"].includes(x.live_status)?`<button class="btn" data-set="${x.id}:${x.suggest}">Confirm ${esc(x.score)}</button>`:"<small>in play / not finished</small>"):["1","X","2"].map(r=>`<button class="${r==x.suggest?"btn":"btn ghost"}" data-set="${x.id}:${r}">${r}</button>`).join(" ")}</span></div>`).join("")||"None";
  q("#pt").innerHTML=(t.data||[]).map(x=>`<div class="sl"><span>${esc(x.type)} ${esc(x.amount)} \u2022 ${esc(x.network)} ${esc(x.phone)}</span><span><button class="btn" data-rv="${x.id}:1">Paid</button> <button class="btn ghost" data-rv="${x.id}:0">Reject</button></span></div>`).join("")||"None";
  q("#bl2").innerHTML=(bn.data||[]).map(x=>`<div class="sl"><span>${esc(x.title)||"(no title)"}</span><button class="btn ghost" data-bd="${x.id}">Delete</button></div>`).join("")||"None"}
document.addEventListener("click",async e=>{
  const s=e.target.closest("[data-set]"),r=e.target.closest("[data-rv]"),d2=e.target.closest("[data-bd]"),v2=e.target.closest("[data-void]"),rs=e.target.closest("[data-res]");
  if(rs){const t=prompt("Final score after 90 minutes, e.g. 2-1");const mm=t&&/^\s*(\d+)\s*[-:]\s*(\d+)\s*$/.exec(t);if(!mm)return;if(!confirm("Settle as "+mm[1]+" - "+mm[2]+"? Winners are paid immediately."))return;const r4=await SB.rpc("settle_manual",{p_id:+rs.dataset.res,p_hg:+mm[1],p_ag:+mm[2]});toast(r4.error?r4.error.message:"Settled "+mm[1]+" - "+mm[2]);await loadMatches();adminLists();return}
  if(v2){if(!confirm("Void this match and refund the bets on it?"))return;const r3=await SB.rpc("void_match_admin",{p_id:+v2.dataset.void});toast(r3.error?r3.error.message:"Match voided");await loadMatches();adminLists();return}
  if(d2){const r2=await SB.from("banners").delete().eq("id",+d2.dataset.bd);toast(r2.error?r2.error.message:"Banner deleted");await loadBanners();adminLists()}
  if(s){const[i,res]=s.dataset.set.split(":");if(!confirm("Settle this match with result "+res+"?"))return;
    const {error}=await SB.rpc("settle_match",{p_id:+i,p_result:res});toast(error?error.message:"Match settled");await loadMatches();adminLists()}
  if(r){const[i,ok]=r.dataset.rv.split(":");const {error}=await SB.rpc("review_tx",{p_id:+i,p_ok:ok=="1"});toast(error?error.message:"Done");adminLists()}});

await loadMe();cs.textContent="\u25cf Connected";cs.style.color="var(--g)";loadMatches();loadHero();loadBanners();loadLive();setInterval(loadLive,15000);
})();

/* Zuia deposit mbili ndani ya sekunde 30 */
var depUntil=0;
async function depOnce(body){if(Date.now()<depUntil)return{error:{context:{json:async()=>({error:"Please wait 30 seconds and enter your PIN on your phone."})}}};
depUntil=Date.now()+30000;const r=await SB.functions.invoke("deposit",{body});if(r.error)depUntil=0;return r}

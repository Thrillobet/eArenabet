(()=>{const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const EX=[["Double Chance",["Home/Draw","Home/Away","Draw/Away"]],["Goals Over/Under",["Over 1.5","Under 1.5","Over 2.5","Under 2.5","Over 3.5","Under 3.5"]],["Both Teams Score",["Yes","No"]]].flatMap(([m,o])=>o.map(o=>({m,o})));
let isOp=false,uid=null,busy=false;
const open=()=>{const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:100000;overflow:auto;background:#0a1122;color:#fff;padding:14px 14px 90px";
 const inp=(h,a="")=>`<input ${a} placeholder="${h}" style="width:100%;margin:3px 0">`;
 o.innerHTML=`<button class="btn ghost" data-c="close">✕ Funga</button><h2>Mechi zangu</h2><p id="om" role="status"></p><details><summary>➕ Ongeza mechi</summary><div id="of">${inp("Ligi")}${inp("Timu ya nyumbani")}${inp("Timu ya ugenini")}${inp("Muda",'type="datetime-local"')}${["Odds 1","Odds X","Odds 2"].map(h=>inp(h,'inputmode="decimal"')).join("")}${EX.map(e=>inp(e.m+": "+e.o+" (si lazima)",'data-ex inputmode="decimal"')).join("")}<button class="btn" data-c="add">Ongeza</button></div></details><div id="ol"></div>`;
 document.body.appendChild(o);const q=s=>o.querySelector(s),msg=t=>q("#om").textContent=t;
 const load=async()=>{const {data,error}=await window.sbc.rpc("op_matches");if(error)return msg(error.message);
  q("#ol").innerHTML=data.map(m=>{const live=m.status==="open"&&new Date(m.starts_at)<=new Date()&&Date.now()-new Date(m.starts_at)<105*6e4;
   return `<div data-m="${m.id}" style="border-top:1px solid #334;padding:10px 0"><b>${esc(m.home)} ${m.hg??0} - ${m.ag??0} ${esc(m.away)}</b><br><small>${new Date(m.starts_at).toLocaleString()} · ${live?esc(m.live_status||"LIVE")+" "+(m.elapsed||"")+"'":m.status==="open"?(new Date(m.starts_at)>new Date()?"Haijaanza":"Imeisha"):"Imefungwa"}</small>${live?`<br><input inputmode="numeric" value="${m.hg??0}" style="width:70px"> <input inputmode="numeric" value="${m.ag??0}" style="width:70px"> <button class="btn" data-c="score">Hifadhi magoli</button>`:""}</div>`}).join("")||"<p>Bado hujaweka mechi.</p>"};
 load();const timer=setInterval(()=>{if(!o.contains(document.activeElement)||document.activeElement.tagName!=="INPUT")load()},30000);
 o.onclick=async e=>{const t=e.target.closest("button");if(!t)return;const c=t.dataset.c;
  if(c==="close"){clearInterval(timer);return o.remove()}
  if(c==="score"){const d=t.closest("[data-m]"),[h,a]=[...d.querySelectorAll("input")].map(i=>i.value.trim());if(h===""||a==="")return msg("Andika magoli");if(!confirm("Magoli: "+h+" - "+a+"?"))return;
   const {error}=await window.sbc.rpc("op_score",{p_id:+d.dataset.m,p_hg:+h,p_ag:+a});msg(error?error.message:"Magoli yamehifadhiwa");return load()}
  if(c==="add"){const v=[...q("#of").querySelectorAll("input:not([data-ex])")].map(i=>i.value.trim());if(v.some(s=>!s))return msg("Jaza sehemu 7 za juu");
   t.disabled=true;const p_extra=[...o.querySelectorAll("[data-ex]")].map((i,n)=>({...EX[n],p:+i.value})).filter(x=>x.p);
   const {error}=await window.sbc.rpc("op_add",{p_league:v[0],p_home:v[1],p_away:v[2],p_start:new Date(v[3]).toISOString(),p_o1:+v[4],p_ox:+v[5],p_o2:+v[6],p_extra});
   t.disabled=false;msg(error?error.message:"Mechi imeongezwa");if(!error){q("#of").querySelectorAll("input").forEach(i=>i.value="");load()}}}};
setInterval(async()=>{const sb=window.sbc;if(!sb||busy)return;busy=true;
 try{const {data:{session}}=await sb.auth.getSession(),id=session?session.user.id:null;
  if(id!==uid){let v=false;if(id){const {data,error}=await sb.rpc("is_operator");if(error)return;v=!!data}uid=id;isOp=v}
  document.querySelectorAll('a[href="#invite"]').forEach(a=>{let l=a.parentElement.querySelector("[data-op]");
   if(isOp&&!l){l=Object.assign(document.createElement("a"),{href:"#",textContent:"⚽ Mechi zangu"});l.dataset.op=1;l.onclick=e=>{e.preventDefault();open()};a.before(l)}if(!isOp&&l)l.remove()})}finally{busy=false}},1500)})();

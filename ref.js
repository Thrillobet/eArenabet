(()=>{const q=new URLSearchParams(location.search).get("ref");
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tz=n=>"TZS "+Number(n||0).toLocaleString();
try{if(q)localStorage.setItem("ref",q)}catch(e){}
const open=async()=>{const {data:d,error}=await window.sbc.rpc("my_referrals");if(error)return alert(error.message);
 const link=location.origin+location.pathname+"?ref="+d.code,o=document.createElement("div");
 o.style.cssText="position:fixed;inset:0;z-index:999;overflow:auto;background:#0a1122;color:#fff;padding:20px 16px 90px";
 o.innerHTML=`<button class="btn ghost">✕ Close</button><h2>${d.affiliate?"Affiliate dashboard":"Invite friends"}</h2><p>You earn <b>${esc(d.pct)}%</b> of each settled stake by people you invite, after they deposit.</p><p>Your code: <b>${esc(d.code)}</b></p><p style="overflow-wrap:anywhere">${esc(link)}</p><button class="btn">Copy link</button><p>Invited: <b>${d.people.length}</b><br>Deposited: <b>${d.people.filter(p=>p.deposited).length}</b><br>Total earned: <b>${tz(d.total)}</b></p>`+(d.people.map(p=>`<p style="border-top:1px solid #334;padding-top:8px">${esc(p.phone)} · ${p.deposited?"Deposited":"No deposit yet"}<br>Earned ${tz(p.earned)} · joined ${new Date(p.created_at).toLocaleDateString()}</p>`).join("")||"<p>No invites yet.</p>");
 const [x,c]=o.querySelectorAll("button");x.onclick=()=>o.remove();c.onclick=()=>navigator.clipboard.writeText(link).then(()=>c.textContent="Copied").catch(()=>c.textContent="Press and hold the link to copy");
 document.body.appendChild(o)};
let claimed=false;
setInterval(async()=>{const sb=window.sbc,am=document.getElementById("am");if(!sb)return;
 if(!claimed){const {data:{session}}=await sb.auth.getSession();let c=null;try{c=localStorage.getItem("ref")}catch(e){}
  if(session&&c){claimed=true;const {error}=await sb.rpc("claim_ref",{p_code:c});if(!error)try{localStorage.removeItem("ref")}catch(e){}}}
 if(am&&!document.getElementById("refb")){const b=document.createElement("button");b.id="refb";b.type="button";b.className="btn";b.style.marginTop="10px";b.textContent="Invite & Earn";b.onclick=open;am.parentElement.appendChild(b)}},1500)})();

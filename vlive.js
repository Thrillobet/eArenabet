/* Odds za live za virtual: kuangalia tu, kubet live bado hakujafunguliwa */
(()=>{const SB=window.SB;if(!SB)return;let data={},note="Inapakia odds…";const open=new Set();
const x=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const paint=()=>document.querySelectorAll("[data-vl]").forEach(e=>{const id=e.dataset.vl,rows=data[id]||[],on=open.has(id),g={};
 rows.forEach(r=>(g[r.market]=g[r.market]||[]).push(r));
 const h=rows.length?`<button class="mm" data-vt="${x(id)}">${on?"Ficha odds ▴":"Odds zote ("+rows.length+") ▾"}</button>`+(on?Object.keys(g).map(k=>`<b>${x(k)}</b><div class="od">${g[k].map(r=>`<button disabled><span>${x(r.outcome)}</span><span>${(+r.price).toFixed(2)}</span></button>`).join("")}</div>`).join("")+"<small>Kubet live bado hakujafunguliwa.</small>":"" ):`<small>${x(note)}</small>`;
 if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}});
const load=async()=>{if(!document.querySelector("[data-vl]"))return;const r=await SB.rpc("virtual_live_odds");if(r.error){note="Odds hazijapatikana: "+r.error.message;return paint()}note="Hakuna odds za mechi hii kwa sasa.";
 data={};(r.data||[]).forEach(o=>(data[o.match_id]=data[o.match_id]||[]).push(o));paint()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-vt]");if(!b)return;const id=b.dataset.vt;open.has(id)?open.delete(id):open.add(id);paint()});
setInterval(load,10000);setInterval(paint,1000);setTimeout(load,2000);addEventListener("hashchange",()=>setTimeout(load,800));
document.addEventListener("click",e=>{if(e.target.closest("#lv"))setTimeout(load,1200)});
})();

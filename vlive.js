/* Odds za live za virtual: kuangalia tu, kubet live bado hakujafunguliwa */
(()=>{const SB=window.SB;if(!SB)return;let data={};const open=new Set();
const x=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const paint=()=>document.querySelectorAll("[data-vl]").forEach(e=>{const id=e.dataset.vl,on=open.has(id),d=data[id],g={};
 (Array.isArray(d)?d:[]).forEach(r=>(g[r.market]=g[r.market]||[]).push(r));
 let h=`<button class="mm" data-vt="${x(id)}">${on?"Ficha odds ▴":"Odds zote ▾"}</button>`;
 if(on)h+=Array.isArray(d)&&d.length?Object.keys(g).map(k=>`<b>${x(k)}</b><div class="od">${g[k].map(r=>`<button disabled><span>${x(r.outcome)}</span><span>${(+r.price).toFixed(2)}</span></button>`).join("")}</div>`).join("")+"<small>Kubet live bado hakujafunguliwa.</small>":`<small>${x(typeof d==="string"?d:d?"Hakuna odds kwa mechi hii sasa.":"Inapakia odds…")}</small>`;
 if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}});
const load=async id=>{const r=await SB.rpc("virtual_live_odds",{p_id:+id});data[id]=r.error?"Odds hazijapatikana: "+r.error.message:r.data||[];paint()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-vt]");if(!b)return;const id=b.dataset.vt;if(open.has(id))open.delete(id);else{open.add(id);load(id)}paint()});
setInterval(paint,1000);setInterval(()=>open.forEach(id=>{if(document.querySelector(`[data-vl="${id}"]`)?.offsetParent)load(id)}),10000);
})();

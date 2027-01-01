/* Hali ya live (dakika, HT, magoli) ndani ya mkeka */
(()=>{const SB=window.SB;if(!SB)return;let info={};
const x=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const paint=()=>document.querySelectorAll(".bc[data-id2]").forEach(c=>{const h=info[c.dataset.id2]||"";let d=c.querySelector(".lb");
 if(!d){d=document.createElement("div");d.className="lb";c.append(d)}if(d.dataset.h!==h){d.dataset.h=h;d.innerHTML=h}});
const load=async()=>{const ids=[...document.querySelectorAll(".bc[data-id2]")].filter(c=>c.offsetParent).map(c=>+c.dataset.id2);if(!ids.length)return;
 const {data:bets}=await SB.from("bets").select("id,selections").in("id",ids);if(!bets)return;
 const mids=[...new Set(bets.flatMap(b=>(b.selections||[]).map(s=>s.match_id)))];
 const {data:ms}=await SB.from("matches").select("id,home,away,hg,ag,live_status,elapsed").in("id",mids);if(!ms)return;
 bets.forEach(b=>{info[b.id]=(b.selections||[]).map(s=>{const m=ms.find(y=>y.id===s.match_id);if(!m||!["1H","HT","2H"].includes(m.live_status))return"";
  const e=m.elapsed??0,t=m.live_status==="HT"?"HALF TIME":"LIVE "+(m.live_status==="1H"&&e>45?"45+"+(e-45):e>90?"90+"+(e-90):e)+"'";
  return `<p style="margin:8px 0 0"><b style="color:#ff3b4a">● ${t}</b> ${x(m.home)} ${m.hg??0} - ${m.ag??0} ${x(m.away)}</p>`}).join("")});paint()};
setInterval(paint,1000);setInterval(load,10000);setTimeout(load,2500);addEventListener("hashchange",()=>setTimeout(load,800));
})();

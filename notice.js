(()=>{const show=n=>{const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:100001;background:#000b;display:flex;align-items:center;justify-content:center;padding:20px";
o.innerHTML='<div role="dialog" aria-modal="true" style="background:#111c33;color:#fff;border:1px solid #22e04a;border-radius:14px;padding:20px;max-width:420px;width:100%;max-height:80vh;overflow:auto"><h2></h2><p style="white-space:pre-wrap;overflow-wrap:anywhere"></p><button class="btn" style="width:100%">OK</button></div>';
o.querySelector("h2").textContent=n.title||"eArenaBet";o.querySelector("p").textContent=n.body;
o.querySelector("button").onclick=()=>{try{localStorage.setItem("notice",n.id)}catch(e){}o.remove()};document.body.appendChild(o)};
let tries=0;const t=setInterval(async()=>{if(++tries>20)return clearInterval(t);if(!window.sbc)return;clearInterval(t);
const {data,error}=await window.sbc.rpc("get_notice");if(error||!data)return;
try{const n=JSON.parse(data);let seen=null;try{seen=localStorage.getItem("notice")}catch(e){}if(seen!==String(n.id))show(n)}catch(e){}},500)})();

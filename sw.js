// Haihifadhi odds wala data: kila kitu kinatoka mtandaoni
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate")e.respondWith(fetch(e.request).catch(()=>new Response("<meta charset=utf-8><body style='background:#070b14;color:#fff;font-family:sans-serif;text-align:center;padding-top:40vh'>Hakuna mtandao. Washa data kisha ujaribu tena.",{headers:{"Content-Type":"text/html"}})))});

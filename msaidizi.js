/* Msaidizi wa ndani (bure): anajibu kwa maneno muhimu. Ongeza majibu kwenye Q */
(()=>{const SB=window.SB,fab=document.querySelector("#helpfab");if(!SB||!fab)return;
/* [maneno muhimu yaliyotenganishwa kwa |, jibu, 1 = admin afuatilie] */
const Q=[
["kujiua|nataka kufa|suicide","Pole sana, usalama wako ni muhimu kuliko kitu chochote. Tafadhali piga 112 sasa au mwambie mtu wa karibu akae nawe. Usibaki peke yako.",1],
["uraibu|addict|siwezi kuacha|nimepoteza pesa nyingi|nimeliwa sana|madeni","Pole. Tafadhali acha kubet kwa sasa, usijaribu kurudisha pesa uliyopoteza. Ongea na mtu unayemwamini au mtaalamu. Ukitaka akaunti ifungwe, ongea na mhudumu.",1],
["miaka|under 18|mtoto|mwanafunzi","eArenaBet ni kwa wenye miaka 18 na kuendelea tu."],
["wewe ni nani|ni mtu|binadamu|robot|bot","Mimi ni msaidizi wa kiotomatiki wa eArenaBet, si binadamu. Ukitaka mtu, bonyeza kitufe cha mhudumu hapa chini."],
["habari|mambo|hello|niaje|shikamoo|hujambo","Salama kabisa! Uliza kuhusu kubet, kuweka pesa, kutoa pesa au akaunti."],
["asante|shukran|thanks","Karibu sana!"],
["jisajili|kujiunga|register|fungua akaunti|kufungua akaunti","Bonyeza menu ya vidoti vitatu, chagua Register, kisha jaza taarifa zako. Lazima uwe na miaka 18+."],
["login|log in|kuingia|ingia","Bonyeza vidoti vitatu au fungua Account, kisha Log in."],
["logout|log out|kutoka kwenye akaunti","Bonyeza vidoti vitatu au fungua Account, kisha Log out."],
["password|nywila|nimesahau|pin","Mhudumu atakusaidia. Usimtumie mtu yeyote password au PIN yako.",1],
["haijafika|haijaingia|sijapokea|imekatwa|haionekani","Pole. Tuma kwa mhudumu muda, kiasi na namba ya muamala (usitume PIN).",1],
["kuweka pesa|weka pesa|deposit|naweka|kudeposit","Fungua Deposit, chagua mtandao, andika namba na kiasi, kisha bonyeza Deposit."],
["kutoa|toa pesa|withdraw|nitoe","Fungua Deposit (Wallet), andika namba na kiasi, kisha bonyeza Withdraw."],
["mpesa|m-pesa|tigo|airtel|halotel|mtandao","Tunatumia M-Pesa, Tigo Pesa, Airtel Money na Halotel."],
["salio|balance","Salio lako linaonekana juu kulia ukiwa ume-login."],
["kubet|nabet|kuweka bet|jinsi ya kucheza|stake","Chagua odds, fungua Bet slip, andika kiasi (stake), kisha bonyeza Place bet."],
["multibet|mkeka|mechi nyingi","Chagua odds za mechi zaidi ya moja, zitakaa kwenye Bet slip moja. Zote lazima zishinde ili mkeka ushinde."],
["odds|1x2|maana ya x|sare","1 ni timu ya nyumbani, X ni sare, 2 ni ya ugenini. Malipo yanakokotolewa kwa odds, kabla ya bonus au kodi."],
["over|under|magoli","Over 2.5 inashinda magoli yakiwa 3 au zaidi. Under 2.5 inashinda yakiwa 0 hadi 2."],
["both teams|gg|timu zote","Both Teams Score: Yes inashinda kama kila timu imefunga angalau goli moja."],
["double chance","Double Chance inakupa matokeo mawili kati ya matatu, mfano Home/Draw."],
["half|kipindi cha kwanza","Masoko ya 1st Half yanahesabu matokeo ya kipindi cha kwanza tu."],
["booking|code|kushare|share","Kwenye Bet slip bonyeza Booking code ili upate code ya kushare. Ya mwenzako iweke kwenye My Bets."],
["mkeka wangu|bet zangu|my bets|nimeshinda|matokeo ya bet","Fungua My Bets uone zinazosubiri na zilizomalizika."],
["sijalipwa|hajalipwa|malipo ya ushindi|cancel|futa bet","Mhudumu ataangalia. Mpe namba (ID) ya bet kutoka My Bets.",1],
["live","Bonyeza kitufe chekundu cha Live pembeni ya Upcoming Matches."],
["virtual","Virtual ni mechi zinazotengenezwa na kompyuta. Bonyeza Virtual kwenye menu ya michezo."],
["casino|slot","Fungua Casino kwenye menu ya chini."],
["app|download|pakua|install","Bonyeza Pakua, au kwenye menu ya browser chagua Add to Home screen."],
["mtandao unasumbua|haifunguki|error|imekwama|haifanyi","Angalia data yako, funga app na ufungue tena. Ikiendelea, tuma picha kwa mhudumu.",1],
["bonus|ofa|promo","Angalia mabango ya Home. Kwa masharti kamili muulize mhudumu.",1],
["tip|utabiri|timu gani|uhakika wa kushinda","Sitoi utabiri. Hakuna ushindi wa uhakika, bet kiasi unachoweza kupoteza."]];
const norm=s=>" "+s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()+" ";
const find=t=>{const s=norm(t);let best=null,top=0;Q.forEach(([k,a,f],i)=>{const sc=k.split("|").reduce((n,w)=>{const m=norm(w).trim();return n+(s.includes(" "+m+" ")||(m.length>4&&s.includes(m))?m.length:0)},0)*(i<2?100:1);if(sc>top){top=sc;best={a,f:!!f}}});
 return best||{a:"Samahani, sijaelewa vizuri. Jaribu maneno mengine, mfano: kuweka pesa, kutoa pesa, kubet. Au ongea na mhudumu.",f:true}};
const human=fab.onclick,w=document.createElement("div");w.hidden=true;w.style.cssText="position:fixed;left:10px;right:10px;bottom:80px;max-width:420px;margin:0 auto;z-index:60;background:#0b1730;border:1px solid #2c4470;border-radius:14px;padding:12px";
w.innerHTML='<div style="display:flex;justify-content:space-between"><b></b><button style="background:none">✕</button></div><div style="height:40vh;overflow:auto"></div><div style="display:flex;gap:6px"><input maxlength="500" placeholder="Andika swali" style="flex:1;padding:10px"><button class="btn">Tuma</button></div><button class="btn ghost" style="width:100%;margin-top:8px">Ongea na mhudumu (mtu)</button><small style="display:block;text-align:center;opacity:.5;font-size:10px;margin-top:4px">Majibu ya haraka ni ya kiotomatiki</small>';
document.body.append(w);
const [head,log,row,person]=w.children,[title,close]=head.children,[input,send]=row.children;
let name,since=0,step="start",client="",pending="",problem="",queue=Promise.resolve();
const add=(s,me)=>{const p=document.createElement("p");p.textContent=s;p.style.textAlign=me?"right":"left";log.append(p);log.scrollTop=log.scrollHeight;return p};
const save=async(question,answer,follow)=>{const {data:{user}}=await SB.auth.getUser();
 return SB.from("bot_chats").insert({user_id:user?user.id:null,bot_name:name,question:((client?client+": ":"")+question).slice(0,500),answer:answer.slice(0,600),follow_up:follow})};
/* jibu refu linachelewa zaidi */
const say=s=>{queue=queue.then(()=>new Promise(done=>{const p=add(name+" anaandika…");setTimeout(()=>{p.textContent=s;log.scrollTop=log.scrollHeight;done()},Math.min(700+s.length*30,5000))}));return queue};
const reply=q=>{const r=find(q);let a=r.a;if(r.f&&!/112|kurudisha pesa/.test(a)){problem=q;step="phone";a+=" Tafadhali niandikie namba yako ya simu ili tulishughulikie."}say(a);save(q,a,r.f)};
const known=q=>!find(q).a.startsWith("Samahani");
const handle=async s=>{
 if(step==="start"){step="name";pending=s;return say(`Habari! Mimi ni ${name}, msaidizi wa eArenaBet. Naomba kujua jina lako tafadhali.`)}
 if(step==="name"){step="chat";const n=s.replace(/^(mimi ni|naitwa|jina langu ni|ni)\s+/i,"").trim();
  if(n.split(/\s+/).length>3||/\d|\?/.test(n)||known(n)){reply(s);return}
  client=n.slice(0,40);const q=pending;if(known(q)&&!/^(habari|mambo|hello|niaje|hujambo|shikamoo)\W*$/i.test(q)){say(`Asante ${client}.`);return reply(q)}
  return say(`Asante ${client}. Nikusaidie nini leo?`)}
 if(step==="phone"){const num=s.replace(/[\s-]/g,"").match(/(\+?255|0)[67]\d{8}/);
  if(num){step="chat";const {error}=await save("Simu "+num[0]+" | "+problem,"Ameombwa namba",true);
   return say(error?"Samahani, namba haijahifadhiwa. Tafadhali bonyeza kitufe cha mhudumu hapa chini.":"Asante, namba yako imepokelewa. Tutalishughulikia suala lako.")}
  if(!known(s))return say("Tafadhali andika namba sahihi ya simu, mfano 07XXXXXXXX.");step="chat"}
 reply(s)};
fab.onclick=()=>{if(Date.now()-since>3e5){const n=["Ana","Juma","Salima"].filter(x=>x!==name);name=n[Math.floor(Math.random()*n.length)];step="start";client="";log.innerHTML=""}
 since=Date.now();title.textContent=name+" · msaidizi wa eArenaBet";w.hidden=false};
close.onclick=()=>w.hidden=true;person.onclick=()=>{w.hidden=true;human()};
send.onclick=()=>{const s=input.value.trim();if(!s)return;input.value="";since=Date.now();add(s,true);handle(s)};
input.onkeydown=e=>{if(e.key==="Enter")send.onclick()};
window.eabFind=find;
})();

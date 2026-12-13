(()=>{
'use strict'
if(window.EdekWorld)return
// Guest-only fallback used by the static portal and LAN mode.
const deviceOnly=!!document.querySelector('meta[name=ew-device],meta[name=ew-lan]')
function thisDevice(id='all'){
 const score=id==='all'?stats():(p.best[id]||0)
 const me={score,name:alias(p.nick),mine:true,alias:p.nick,count:Object.keys(p.best).length}
 return {rows:score?[me]:[],own:score?me:null,rank:score?1:null,scope:'device'}
}
function deviceLeague(){
 const scores=Object.entries(p.best).filter(([id])=>games[id]).sort((a,b)=>a[0].localeCompare(b[0]))
 view.innerHTML=`<h2>${t('Moje rekordy','My records')}</h2><p>${t('Wyniki są na tym urządzeniu. W każdej grze możesz zdobyć do 1000 punktów ligi.','Scores stay on this device. Each game is worth up to 1,000 league points.')}</p>
 <div class="score"><strong>${t('Liga Edka','Edek League')}</strong><strong>${fmt(stats())} ${t('pkt','pts')}</strong></div>
 ${scores.map(([id,n])=>`<div class="score"><a href="${route(id)}">${esc(games[id].title)}</a><strong>${esc(result(id,n))}</strong></div>`).join('')||`<p>${t('Zakończ rundę, aby zobaczyć pierwszy rekord.','Finish a round to set your first record.')}</p>`}
 <a href="${route()}" class="keyBtn">${t('Wybierz grę','Pick a game')}</a>`
}


const cfg=window.EdekWorldConfig||{},native=!!window.Capacitor?.isNativePlatform?.()
const local=['localhost','127.0.0.1'].includes(location.hostname)
const remote=native||local&&!!cfg.apiBase
const publicOrigin=/^https:\/\/[\w.-]+$/.test(cfg.publicOrigin||'')?cfg.publicOrigin:''
const storage='edek.world.v1',pending='edek.pending.v2.',accountKey='edek.account.v2',inviteKey='edek.invite.v2'
function read(k,tab=false){try{return JSON.parse((tab?sessionStorage:localStorage).getItem(k))}catch{}}
function write(k,v,tab=false){try{const store=tab?sessionStorage:localStorage;if(v==null)store.removeItem(k);else store.setItem(k,JSON.stringify(v));return true}catch{return false}}
const query=new URLSearchParams(location.search).get('lang')
let language
try{
 if(['pl','en'].includes(query))localStorage.setItem('edek.lang',query)
 language=localStorage.getItem('edek.lang')
}catch{}
const lang=[query,language].find(s=>['pl','en'].includes(s))||(/^pl\b/i.test(navigator.language)?'pl':'en')
const t=(pl,en)=>lang==='pl'?pl:en
const en={
 'turbo-gol':['Turbo Goal','Bend the ball and score just before the whistle!'],
 'wyspy-przyjazni':['Friendship Islands','Switch the bridges and reach the portal together.'],
 'kolorowy-szal':['Colour Rush','Paint tiles and take over the other team’s colours.'],
 'kontra-ges':['Edek vs Goose','Splash the goose six times before it reaches the pond.'],
 'podloga-to-lawa':['The Floor Is Lava','Jump up the platforms to stay ahead of the lava.'],
 'odlotowy-garaz':['Flying Garage','Build a vehicle and set a new ramp jump record.'],
 glebia:['Ocean of Light','Dive with Edek and light up the underwater city.'],
 'dino-wyprawa':['Dino Expedition','Track dinosaurs and fill your field guide.'],
 'misja-kosmos':['Space Mission','Build a rocket and see how high it flies.'],
 'gitara-edka':['Edek’s Guitar','Pick up the guitar and play your first concert.'],
 'turbo-wozek':['Turbo Cart','Drift around corners and race through the aisles.'],
 'mega-magnes':['Mega Magnet','Collect metal and build a rocket in the city centre.'],
 kaucjomat:['Recycling King','Collect bottles, recycle them and buy upgrades.'],
 'dziki-do-lasu':['Back to the Woods!','Dodge traffic and guide wild boars home.'],
 'turbo-deska':['Turbo Board','Ride faster and beat your best score.'],
 'farma-edka':['Edek’s Farm','Visit Edek’s farm and help with the harvest.']
}
const cats={'Sport':'Sports','Platformowe':'Platformers','Zręcznościowe':'Arcade','Przygoda':'Adventure','Budowanie':'Building','Muzyka':'Music','Wyścigi':'Racing','Akcja':'Action'}
const data=/*CATALOG*/[["kanapa","Wnosimy kanapę!","Współpraca","pkt",1650,"#FF526A","Złap z Edkiem drugi koniec kanapy. Skręcajcie w ciasnych drzwiach, wskoczcie do windy i dowieźcie kota na dywan!","🛋️",{"title":"Couch Crew!","intro":"Grab the other end of Edek’s couch. Pivot through tight doors, ride the lift and get the cat to the rug!","category":"Co-op","unit":"pts"}],["uratuj-edka","Uratuj Edka!","Łamigłówki","pkt",990,"#23CFFF","Jedną kreską odbij kulki, zatrzymaj rój albo złap spadającego Edka. Zbierz diament i oszczędzaj atrament!","✏️",{"title":"Save Edek!","intro":"Draw one line to bounce marbles, stop a swarm or catch Edek. Grab the gem and save ink!","category":"Puzzles","unit":"pts"}],["noc-w-muzeum","Noc w muzeum","Skradanka","pkt",2250,"#55E2F8","Zbierz gwiazdki w trzech salach. Gdy miś zaświeci latarką, zamień Edka w eksponat!","🏛️",{"title":"Museum After Dark","intro":"Collect stars in three galleries. When the bear shines his torch your way, turn Edek into an exhibit!","category":"Stealth","unit":"pts"}],["lody-gigant","Lody Gigant","Zręcznościowe","pkt",2400,"#FF4278","Pomóż Edkowi ułożyć wieżę lodów wyższą niż dachy. Łap gałki w rożek, uważaj na wiatr i odkryj dziewięć smaków!","🍦",{"title":"Mega Scoops","intro":"Help Edek stack ice cream above the rooftops. Catch scoops in your cone, watch the wind and discover nine flavours!","category":"Arcade","unit":"pts"}],["edek-rush","Edek Rush: Tower Defence","Strategiczne","pkt",9700,"#12C7BB","Uratuj piknik Edka! Zraszaj ścieżki, łap mrówki w bańki i podmuchem odsuń królową od koszyka. Czekają trzy mapy i tryb bez końca.","🐜",{"title":"Edek Rush: Tower Defence","intro":"Save Edek’s picnic! Soak the paths, catch ants in bubbles and blow the queen away from the basket. Try three maps or play endless waves.","category":"Strategy","unit":"pts"}],["bar-mleczny","Bar mleczny Edka","Gotowanie","pkt",4640,"#FF9541","Ulep pierogi, podrzuć naleśnik i nalej pomidorowej. Nakarm zwierzaki na trzech zmianach, w pojedynkę lub we dwoje.","🥟",{"title":"Edek’s Polish Diner","intro":"Pinch pierogi, flip pancakes and pour tomato soup. Feed a hungry crowd across three shifts on your own or with a friend.","category":"Cooking","unit":"pts"}],["mega-myjnia","Mega Myjnia","Symulacja","pkt",1400,"#15CBE5","Chwyć myjkę Edka! Zmyj błoto z trzech pojazdów i znajdź ukryte naklejki.","🫧",{"title":"Super Wash","intro":"Grab Edek’s washer! Rinse the mud off three vehicles and find the hidden stickers.","category":"Simulation","unit":"pts"}],["fryzjer-edek","Edek fryzjer","Kreatywne","pkt",1200,"#FF679B","Przytnij grzywkę, zakręć loki i wyczaruj kolorowe pasemka. Spełnij trzy życzenia zwierzaka albo wymyśl własną fryzurę!","✂️",{"title":"Edek’s Salon","intro":"Trim bangs, curl locks and paint bright streaks. Make your pet’s three wishes come true or invent a style of your own!","category":"Creative","unit":"pts"}],["laboratorium","Laboratorium Edka","Kreatywne","pkt",1000,"#7455F9","Połącz Puszka z piorunem i sprawdź, kto wyskoczy z chmury iskier. Łącz stworki dalej, zbieraj je w atlasie i wymieniaj się kodami odkryć.","🧪",{"title":"Edek’s Critter Lab","intro":"Mix Puff with a lightning bolt and see who pops out of the sparks. Mix your critters again, fill your atlas and swap discovery codes.","category":"Creative","unit":"pts"}],["balonowe-sumo","Balonowe sumo","Zręcznościowe","pkt",2000,"#078BFF","Wskocz z Edkiem do dmuchanej kuli! Odbijaj się od sprężyn, łap wiatr i wybij pięciu rywali za burtę.","🫧",{"title":"Bubble Bump","intro":"Hop into a bubble with Edek! Bounce off springs, ride the wind and bump five rivals overboard.","category":"Arcade","unit":"pts"}],["edek-geo","Edek Geo","Geografia","pkt",4800,"#21D4FA","Obróć globus, znajdź miejsca ze zdjęć i zbierz z Edkiem 40 pieczątek. Graj solo lub we dwoje!","🌍",{"title":"Edek Geo","intro":"Spin the globe, find real places from photos and collect 40 stamps with Edek. Play solo or with a friend!","category":"Geography","unit":"pts"}],["na-rybach","Edek na rybach","Przyroda i zręczność","pkt",1920,"#12CABB","Wybierz łowisko, wypatrz branie i wyciągnij rybę. Wypuść ją do wody i zbierz w atlasie 12 gatunków.","🎣",{"title":"Fishing with Edek","intro":"Pick a fishing spot, watch for a bite and reel in your catch. Release each fish and collect all 12 species in your guide.","category":"Nature & skill","unit":"pts"}],["sciana-nadchodzi","Ściana nadchodzi!","Zręcznościowe","pkt",2750,"#FF486A","Ustaw ręce, nogi i głowę Edka tak, żeby zmieścił się w otworze. Pokonaj 12 ścian solo lub w pojedynku!","🤸",{"title":"Strike a Pose!","intro":"Move Edek’s arms, legs and head to fit each opening. Take on 12 walls solo or challenge a friend!","category":"Arcade","unit":"pts"}],["pod-ziemia","Edek pod ziemią","Przygoda","pkt",3200,"#46E4FF","Wierć tunele, zbieraj kryształy i przywróć światło zapomnianym miastom. Ile zdążysz odkryć na jednej baterii?","💎",{"title":"Edek Digs Deep","intro":"Drill tunnels, collect crystals and bring light back to forgotten cities. How far can you go on one charge?","category":"Adventure","unit":"pts"}],["quiz-edka","Wielki quiz Edka","Wiedza","pkt",2000,"#8555FF","Wejdź na scenę z Edkiem! Odpowiadaj na pytania, zdobywaj premie za serię i zagraj z rodziną lub znajomymi.","🎤",{"title":"Edek’s Big Quiz","intro":"Take the stage with Edek! Answer questions, earn streak bonuses and play with family or friends.","category":"Trivia","unit":"pts"}],["edek-demolka","Edek Demolka","Zręcznościowe","pkt",3400,"#FF4967","Skocz z Edkiem na trampolinie, rozbij piankowe wieże i uwolnij pluszaki. Ile uratujesz jednym skokiem?","🏰",{"title":"Edek’s Big Bounce","intro":"Bounce off the trampoline with Edek, topple foam towers and free the plushies. How many can you rescue in one jump?","category":"Arcade","unit":"pts"}],["krolestwo-edka","Królestwo Edka","Łamigłówki","pkt",4800,"#FFB739","Ułóż trójki obok zębatek, zmień kierunek spadania klejnotów i zbuduj Edkowi most przez 24 komnaty zamku.","🏰",{"title":"Edek’s Clockwork Kingdom","intro":"Match gems next to gears, turn gravity and build a bridge for Edek through 24 clockwork rooms.","category":"Puzzles","unit":"pts"}],["slodka-wyprawa","Słodka Wyprawa","Logiczne","pkt",12500,"#FF477C","Połącz słodycze, zmień kierunek wiatru i poprowadź Edka przez sześć krain. Na szlaku czeka 48 zagadek!","🍭",{"title":"Sweet Expedition","intro":"Match sweets, turn the wind and guide Edek through six lands filled with 48 puzzles!","category":"Puzzle","unit":"pts"}],["wodna-arena","Wodna arena","Sport","pkt",2000,"#12CCF3","Chlap rywali, napełniaj sikawkę w fontannie i schnij na słońcu. Kto zdobędzie więcej punktów w minutę?","💦",{"title":"Splash Squad","intro":"Splash your rivals, refill at a fountain and dry off in the sun. Which team can score more in a minute?","category":"Sports","unit":"pts"}],["edek-craft","Edek Craft","Budowanie","pkt",2000,"#55F3CB","Wykop kryształy, zbuduj bazę i obudź śpiewające roboty. Złóż statek i leć z Edkiem na kolejną planetę!","🪐",{"title":"Edek Craft","intro":"Dig up crystals, build a base and wake the singing robots. Assemble a ship and fly to a new planet with Edek!","category":"Building","unit":"pts"}],["edek-stars","Edek Stars","Drużynowe","pkt",2800,"#32DAFF","Wskocz z Edkiem na kosmiczną arenę 2 na 2. Zbierzcie pięć gwiazd, by połączyć roboty świetlną linią i zgarniać nią kolejne gwiazdy.","🌟",{"title":"Edek Stars","intro":"Join Edek in a 2v2 space race. Collect five stars together to link your robots with a beam, then sweep up more stars with it.","category":"Team games","unit":"pts"}],["robot-rush","Roboty na start!","Wyścigi","pkt",2750,"#22BDF5","Pobiegnij z Edkiem wśród chmur. Przeskakuj przeszkody, łap błyskawice i walcz o puchar w finale. Graj solo lub ze znajomymi.","🏁",{"title":"Robo Rumble Run","intro":"Race through the clouds with Edek. Leap over obstacles, collect lightning bolts and sprint for the cup in the final. Play solo or with friends.","category":"Racing","unit":"pts"}],["rozmontuj-edka","Edek w rozsypce","Logiczne i zręcznościowe","pkt",1500,"#14C7DA","Wyślij rękę do przycisku, zostaw nogę na płycie i przetocz głowę przez rurę. Zbierz trzy złote nakrętki i dotrzyj do portalu!","🔩",{"title":"Edek Goes to Pieces","intro":"Send an arm to hit a switch, leave a leg on a pad and roll your head through a pipe. Grab three golden nuts and reach the portal!","category":"Puzzle platformer","unit":"pts"}],["turbo-gol","Turbo Gol","Sport","pkt",2800,"#31dbe1","Podkręć piłkę i strzel gola w ostatniej sekundzie!","⚽",{"title":"Turbo Goal","intro":"Score five goals or take the lead before time runs out."}],["wyspy-przyjazni","Wyspy Przyjaźni","Platformowe","pkt",2200,"#c7a6ff","Przełączajcie mosty i dotrzyjcie wspólnie do portalu.","🌈",{"title":"Friendship Islands","intro":"Switch on the bridges and reach the portal together."}],["kolorowy-szal","Kolorowy Szał","Zręcznościowe","pkt",1200,"#fd7295","Pomaluj jak najwięcej pól i przejmuj kolory rywala.","🎨",{"title":"Colour Rush","intro":"Paint tiles and take over the other player’s squares."}],["kontra-ges","Edek kontra Gęś","Przygoda","pkt",2500,"#ffb03f","Gęś porwała czapkę Edka! Ochlap ją sześć razy, zanim dobiegnie do stawu.","🪶",{"title":"Edek vs Goose","intro":"Splash the goose six times to get Edek’s hat back."}],["podloga-to-lawa","Podłoga to lawa","Platformowe","m",100,"#ff6944","Skacz coraz wyżej, zanim lawa dogoni cię na platformach.","🌋",{"title":"The Floor Is Lava","intro":"Jump from island to island to stay ahead of the lava."}],["odlotowy-garaz","Odlotowy Garaż","Budowanie","m",800,"#8effc2","Zbuduj własny wehikuł i pobij rekord skoku z rampy.","🛞",{"title":"Flying Garage","intro":"Build your own vehicle and set a new ramp jump record."}],["glebia","Ocean Światła","Przygoda","pkt",7140,"#31e3ff","Zanurkuj z Edkiem i przywróć blask podwodnemu miastu.","🐋",{"title":"Ocean of Light","intro":"Dive with Edek and bring light back to the underwater city."}],["dino-wyprawa","Dino Wyprawa","Przygoda","gat.",36,"#83ec67","Wytrop dinozaury i wypełnij swój atlas odkrywcy.","🦕",{"title":"Dino Expedition","intro":"Photograph 36 dinosaur species and collect 108 badges!"}],["misja-kosmos","Misja Kosmos","Budowanie","m",250000,"#a898ff","Zmontuj rakietę i sprawdź, jak wysoko poleci.","🚀",{"title":"Space Mission","intro":"Build a rocket and find out how high it can fly."}],["gitara-edka","Gitara Edka","Muzyka","pkt",10075,"#ff7cdf","Chwyć gitarę i zagraj swój pierwszy koncert z Edkiem.","🎸",{"title":"Edek’s Guitar","intro":"Pick up a guitar and play your first gig with Edek."}],["turbo-wozek","Turbo Wózek","Wyścigi","pkt",62500,"#ffa858","Wejdź w zakręt z poślizgiem i pędź między regałami.","🛒",{"title":"Turbo Cart","intro":"Drift around corners and race through the aisles."}],["mega-magnes","Mega Magnes","Akcja","pkt",12000,"#59baff","Przyciągaj metal i zbuduj rakietę w samym sercu miasta.","🧲",{"title":"Mega Magnet","intro":"Collect metal to build a rocket in the middle of town."}],["kaucjomat","Król Kaucjomatów","Przygoda","pkt",5500,"#62e2a7","Zbieraj butelki, oddawaj je w automacie i kupuj ulepszenia.","♻️",{"title":"Recycling King","intro":"Collect bottles, return them and upgrade your gear."}],["dziki-do-lasu","Dziki do lasu!","Akcja","dzików",70,"#ffba51","Omiń auta i pomóż dzikom wrócić do lasu.","🐗",{"title":"Back to the Woods!","intro":"Dodge traffic and lead the wild boars back to the woods."}],["turbo-deska","Turbo Deska","Wyścigi","pkt",20000,"#6cecff","Przyspiesz na desce i pobij rekord przejazdu.","⚡",{"title":"Turbo Board","intro":"Speed down the track and beat your best score."}],["farma-edka","Farma Edka","Przygoda","pkt",6000,"#ecdd75","Odwiedź farmę i pomóż Edkowi w zbiorach.","🌻",{"title":"Edek’s Farm","intro":"Help Edek harvest fruit and grow the village."}]],games=Object.fromEntries(data.map(([id,title,category,unit,goal,accent,intro,item,translation])=>{
 const english=lang==='en',tr=translation||{}
 return [id,{id,title:english?tr.title||en[id]?.[0]||title:title,category:english?tr.category||cats[category]||category:category,
 unit:english?tr.unit||({pkt:'pts','gat.':'species','dzików':'boars'}[unit]||unit):unit,
 goal,accent:/^#[0-9a-f]{6}$/i.test(accent)?accent:'#76dfff',intro:english?tr.intro||en[id]?.[1]||'':intro,item,art:'/gry/'+id+'/cover.webp'}]
}))
const slug=location.pathname.split('/')[1]==='gry'?location.pathname.split('/')[2]:'',game=Object.hasOwn(games,slug)?games[slug]:null
const isClassic=id=>['dziki-do-lasu','farma-edka','turbo-deska'].includes(id),classic=isClassic(slug)
const rand=(size=16)=>Array.from(crypto.getRandomValues(new Uint8Array(size)),n=>n.toString(16).padStart(2,'0')).join('')
const random=n=>Math.floor(Math.random()*n)
const first=t('Zwinny Bystry Wesoły Złoty Sprytny Kosmiczny Turbo Odważny Leśny Szybki','Agile Bright Happy Golden Clever Cosmic Turbo Brave Forest Speedy').split(' ')
const last=t('Lis Jeż Ryś Smok Tygrys Kot Sokół Delfin Miś Królik','Fox Hedgehog Lynx Dragon Tiger Cat Falcon Dolphin Bear Rabbit').split(' ')
const alias=n=>first[n%10]+' '+last[Math.floor(n/10)%10]+' '+String(Math.floor(n/100)).padStart(4,'0')
const skins=[[t('Błękit','Sky'),'#46ebff',0],['Mango','#ffbd27',60],[t('Mięta','Mint'),'#5dfba3',90],[t('Malina','Berry'),'#ff5e8a',125],[t('Galaktyka','Galaxy'),'#c997ff',180],[t('Perła','Pearl'),'#fcffec',250]]
const faces=['🤖','🦊','🐸','🦖','🐼','🦄','🐋','🪿','🚀']
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Warsaw'}).format(Date.now())
const today=()=>data[((Date.parse(day())-Date.parse('2026-12-13'))/86400000%data.length+data.length)%data.length][0]
const fmt=n=>n.toLocaleString(lang==='pl'?'pl-PL':'en-US'),esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const unit=(id,n)=>id==='dziki-do-lasu'?t(n===1?'dzik':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'dziki':'dzików',n===1?'boar':'boars'):games[id]?.unit||''
const result=(id,n)=>fmt(n)+' '+unit(id,n)
const stats=()=>Object.entries(p.best).reduce((s,[id,n])=>s+(games[id]?.goal?Math.min(1000,Math.round(1000*Math.sqrt(n/games[id].goal))):0),0)
const copy=x=>JSON.parse(JSON.stringify(x))
function player(v={}){
 const safe=(n,m=1e12)=>Number.isSafeInteger(n)&&n>=0&&n<=m?n:0
 const list=(a,test)=>Array.isArray(a)?[...new Set(a.filter(test))]:[]
 const best={},records={},saves={},daily={},own=list([0,...(Array.isArray(v.own)?v.own:[])],x=>x===safe(x,5))
 for(const id of Object.keys(games)){
  if(safe(v.best?.[id]))best[id]=v.best[id]
  const r=v.records?.[id]
  if(safe(r?.n)&&r.n<=best[id])records[id]={id,n:r.n,at:safe(r.at,1e14),detail:String(r.detail||'').slice(0,80)}
  if(v.saves?.[id]?.at)saves[id]=v.saves[id]
 }
 for(const [k,id] of Object.entries(v.daily||{}).slice(-7))if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&Object.hasOwn(games,id))daily[k]=id
 return {nick:v.nick==null?random(1e6):safe(v.nick,999999),avatar:safe(v.avatar,8),coins:safe(v.coins),rounds:safe(v.rounds),best,records,saves,daily,own,skin:own.includes(v.skin)?v.skin:0,
  fav:list(v.fav,k=>Object.hasOwn(games,k)),stars:Object.keys(best),shelf:list(v.shelf,k=>Object.hasOwn(best,k)).slice(0,4),clips:v.clips===true}
}
const old=read(storage)
let legacy=read(storage+'.legacy')
let guest=player(old?.auth?read(storage+'.guest')||old:old||{})
let saved=true
if(old?.auth){
 // Keep an old return code on this device until its owner chooses migration.
 legacy={code:old.auth.code,player:player(old)}
 saved=write(storage+'.legacy',legacy)
 if(saved&&write(storage,guest))write(storage+'.guest',null)
}
let p=guest,account=null,base,dirty=false,serial=Promise.resolve(),failure='',epoch=0,publication='',ticket,revision=0
let active=false,done=false,lastResult,mini,modal,shadow,view,tab,target,timer,toast,stage=0
let scope='week',board=game?slug:'all',captures=[],lastCapture=0,canvas,captureEnabled=p.clips,inviteCode=''
let invite=read(inviteKey,true)||''
const fragment=/^#(?:friend|znajomy)=([A-Fa-f0-9]{16})$/.exec(location.hash)
if(fragment){
 invite=fragment[1].toUpperCase()
 write(inviteKey,invite,true)
 try{history.replaceState(null,'',location.pathname+location.search)}catch{}
}
function dataForUI(){return {logged:!!account,alias:alias(p.nick),avatar:faces[p.avatar],coins:p.coins,best:{...p.best},fav:[...p.fav],color:skins[p.skin][1],joined:!!account?.joined,stars:p.stars.length,points:stats(),daily:p.daily[day()]||false,invited:!!invite}}
function emit(){
 document.documentElement.style.setProperty('--ew-color',skins[p.skin][1])
 window.dispatchEvent(new CustomEvent('edek:profile',{detail:{...dataForUI(),avatar:p.avatar}}))
}
function persist(){
 if(!account){
  guest=p
  if(!old?.auth||read(storage+'.legacy')||!read(storage)?.auth)saved=write(storage,p)
 }else if(dirty)saved=write(pending+account.id,{base,p,revision,currentMutation},true)
 else write(pending+account.id,null,true)
 emit()
}
function reason(e){
 const msg={
  credentials:t('Sprawdź adres i hasło.','Check your email and password.'),
  exists:t('Konto już istnieje. Zaloguj się.','This account already exists. Sign in.'),
  provider:t('Logowanie u tego dostawcy jest niedostępne.','This sign-in provider is unavailable.'),
  identity:t('Potwierdź konto ponownie.','Verify your account again.'),
  password:t('Użyj od 12 do 128 znaków.','Use 12 to 128 characters.'),
  mail:t('Potwierdzanie adresu jest niedostępne.','Email verification is unavailable.'),
  otp:t('Kod jest nieprawidłowy lub wygasł.','The code is incorrect or expired.'),
  legacy:t('Sprawdź kod. Mógł już zostać użyty.','Check the code. It may have been used already.'),
  invite:t('Zaproszenie jest niedostępne lub już wygasło.','This invitation is unavailable or has expired.'),
  friends:t('Lista jest pełna.','This list is full.'),
  rate:t('Za dużo prób. Spróbuj później.','Too many attempts. Try again later.'),
  session:t('Sesja wygasła. Zaloguj się ponownie.','Session expired. Sign in again.'),
  size:t('Zapis jest za duży.','This save is too large.'),
  conflict:t('Zapis zmienił się na innym urządzeniu.','The save changed on another device.'),
  account:t('Na tym urządzeniu zmieniło się konto. Zaloguj się ponownie.','This device switched accounts. Sign in again.'),
  invalid:t('Sprawdź dane zapisu.','Check your save data.'),
  storage:t('Zapis jest chwilowo niedostępny.','Saving is temporarily unavailable.')
 }
 return msg[e?.code]||t('Nie udało się połączyć. Sprawdź dostęp do internetu.','Could not connect. Check your internet connection.')
}
async function request(action,fields={},league=false){
 if(deviceOnly)throw Error('offline')
 const headers={'Content-Type':'application/json'}
 const init={method:'POST',headers,credentials:remote?'omit':'same-origin',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
  keepalive:['save','add'].includes(action),body:JSON.stringify({action,...(account?{id:account.id}:{}),...fields})}
 const origin=remote?cfg.apiBase:''
 if(remote){
  if(!/^https:\/\/[\w.-]+(?::\d+)?$/.test(origin))throw Error('offline')
  headers['X-Edek-Client']='mobile'
  const token=read('edek.mobile',true)
  if(token)headers.Authorization='Bearer '+token
 }
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12500)
 try{
  const res=await fetch(origin+(league?'/api/liga':'/api/profil'),{...init,signal:controller.signal})
  const obj=await res.json()
  if(!res.ok)throw Object.assign(Error('world'),{code:obj.error,status:res.status})
  return obj
 }finally{clearTimeout(timeout)}
}
function merge(remote,local,prior,importing=false){
 const out=copy(remote),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
 for(const [id,n] of Object.entries(local.best))out.best[id]=Math.max(out.best[id]||0,n)
 for(const [id,r] of Object.entries(local.records))if((out.records[id]?.at||0)<r.at)out.records[id]=r
 for(const [id,v] of Object.entries(local.saves)){
  if(importing){out.saves[id]??=v;continue}
  if(!same(prior.saves[id],v)&&(!out.saves[id]||out.saves[id].at<v.at))out.saves[id]=v
 }
 out.own=[...new Set([...remote.own,...local.own])]
 out.daily={...remote.daily,...local.daily}
 if(importing){
  for(const k of ['coins','rounds'])out[k]=Math.max(out[k],local[k])
  for(const k of ['fav','shelf'])out[k]=[...new Set([...out[k],...local[k]])]
 }else{
  for(const k of ['coins','rounds'])out[k]=Math.max(0,remote[k]+local[k]-prior[k])
  for(const k of ['nick','avatar','skin','clips'])if(local[k]!==prior[k])out[k]=local[k]
  for(const k of ['fav','shelf'])out[k]=[...new Set([...remote[k].filter(id=>!prior[k].includes(id)||local[k].includes(id)),...local[k].filter(id=>!prior[k].includes(id))])]
 }
 return player(out)
}
function updateAccount(info){
 const {player:raw,token,code,...meta}=info
 account=meta
}
function adopt(info){
 updateAccount(info);p=player(info.player);base=copy(p);revision=info.revision
 failure='';dirty=false;captureEnabled=p.clips;persist()
}
function enter(info){
 if(info.token&&!write('edek.mobile',info.token,true))throw Error('storage')
 const backup=read(pending+info.id,true)
 epoch++;clearRun()
 write(accountKey,info.id,remote)
 adopt(info)
 if(backup){
  const applied=backup.currentMutation&&info.lastMutation===backup.currentMutation.mutation
  p=merge(p,backup.p,applied?backup.currentMutation.shot:backup.base)
  save()
 }
}
function clearRun(){currentMutation=null;ticket=null;lastResult=null;captures=[];inviteCode='';publication='';active=false;done=false}
function leave(){
 if(account&&!dirty)write(pending+account.id,null,true)
 epoch++;account=null;dirty=false;failure='';clearRun()
 write(accountKey,null,remote);write('edek.mobile',null,true)
 p=guest=player(read(storage)||guest);captureEnabled=p.clips;emit()
}
function queue(job){
 const version=epoch
 const run=()=>version===epoch&&job()
 serial=serial.then(run,run)
 return serial
}
let currentMutation
async function sync(){
 if(!account||!dirty)return
 const version=epoch
 for(let tries=0;tries<4;tries++){
  const {shot,mutation}=currentMutation||{shot:copy(p),mutation:rand()}
  currentMutation={mutation,shot}
  saved=write(pending+account.id,{base,p,revision,currentMutation},true)
  try{
   const fresh=await request('save',{revision,player:shot,mutation})
   if(version!==epoch)return
   currentMutation=null
   if(JSON.stringify(shot)!==JSON.stringify(p)){
    p=merge(player(fresh.player),p,shot)
    base=player(fresh.player);revision=fresh.revision;updateAccount(fresh)
    persist();continue
   }
   adopt(fresh);return
  }catch(e){
   if(version!==epoch)return
   if(e.code==='conflict'){
    currentMutation=null
    try{
     const remote=await request('load')
     if(version!==epoch||remote.id!==account.id)return
     p=merge(player(remote.player),p,base)
     base=player(remote.player);revision=remote.revision;updateAccount(remote);persist();continue
    }catch(error){e=error}
   }
   if(e.code==='session'||e.code==='account'){leave();if(modal?.open)open('account')}
   if(e.status===400||e.status===413)currentMutation=null
   failure=reason(e);return
  }
 }
 failure=reason({code:'conflict'})
}
function save(){
 if(account)dirty=true
 persist()
 if(account)queue(sync)
}
async function refresh(){
 if(dirty)await sync()
 if(dirty)return
 const version=epoch
 try{
  const info=await request('load')
  if(version!==epoch||dirty)return
  if(account?.id===info.id)adopt(info)
  else enter(info)
 }catch(e){
  if(version!==epoch)return
  if(e.code==='session'){leave();if(modal?.open)open('account')}
  failure=reason(e)
 }
}
function fav(id){if(!Object.hasOwn(games,id))return;p.fav=p.fav.includes(id)?p.fav.filter(f=>f!==id):p.fav.concat(id);save()}
function saveGame(id,value){
 if(!Object.hasOwn(games,id)||value===undefined)return false
 try{
  const slot={at:Date.now(),value:copy(value)},size=v=>new Blob([JSON.stringify(v)]).size
  function valid(x,d=0){
   if(d>10)return false
   if(typeof x==='string')return /^[\p{L}\d._-]{0,80}$/u.test(x)
   return !x||typeof x!=='object'||Object.entries(x).every(([k,v])=>/^[\w.-]{1,60}$/.test(k)&&!['constructor','prototype','__proto__'].includes(k)&&valid(v,d+1))
  }
  if(!valid(slot.value)||size(slot.value)>12288||size({...p.saves,[id]:slot})>40000)return false
  p.saves[id]=slot;save();return saved
 }catch{return false}
}
const loadGame=id=>Object.hasOwn(p.saves,id)?copy(p.saves[id].value):null
function send(action,fields={}){return request(action,{slug:board,scope,...fields},true)}
async function sendList(id='all',period='week'){
 if(deviceOnly)return thisDevice(id)
 const d=await send('list',{slug:id,scope:period}),named=r=>r&&({...r,name:alias(r.alias)})
 return {...d,rows:d.rows.map(named),own:named(d.own)}
}

function capture(t){
 if(t-lastCapture<115||document.hidden||!active||!captureEnabled)return
 lastCapture=t
 if(!canvas?.isConnected||!canvas.width||canvas.clientWidth<120){
  canvas=Array.from(document.querySelectorAll('canvas')).filter(x=>x.offsetWidth>150&&x.offsetHeight>120).sort((a,b)=>b.clientWidth*b.clientHeight-a.clientWidth*a.clientHeight)[0]
 }
 if(!canvas?.width)return
 try{
  const c=captures.length>=40?captures.shift():document.createElement('canvas')
  const k=Math.min(480/canvas.width,480/canvas.height,1)
  c.width=Math.floor(canvas.width*k);c.height=Math.floor(canvas.height*k)
  c.getContext('2d').drawImage(canvas,0,0,c.width,c.height)
  captures.push(c)
 }catch{captureEnabled=false;captures=[]}
}

function sample(t){
 if(!active||!captureEnabled||classic)return
 capture(t)
 requestAnimationFrame(sample)
}
function start(){
 if(!game)return
 if(modal?.open)modal.close()
 if(mini)mini.hidden=true
 done=false;active=true;lastResult=null;captures=[];canvas=null;publication=''
 ticket=account?.joined?send('start',{slug}).then(d=>d.ticket).catch(()=>null):null
 if(!classic&&captureEnabled)requestAnimationFrame(sample)
}
function finish(input){
 if(!game||done||!Number.isFinite(input?.score))return
 active=false;done=true
 let n=Math.max(0,Math.min(1e12,Math.floor(input.score))),best=n>(p.best[slug]||0)
 const valid=n>0,bonus=valid&&today()===slug&&!p.daily[day()]
 const reward=valid?(best?15:5)+(bonus?40:0):0
 if(bonus)p.daily={[day()]:slug}
 if(best)p.best[slug]=n
 if(valid&&!p.stars.includes(slug)){p.stars.push(slug);if(p.shelf.length<4)p.shelf.push(slug)}
 p.rounds++;p.coins+=reward
 lastResult={id:slug,n,detail:String(input.detail||'').slice(0,80),best,reward,bonus,at:Date.now()}
 if(valid)p.records[slug]={...lastResult}
 save()
 if(ticket&&account?.joined&&valid){
  const round=ticket,version=epoch
  publication=t('Wysyłam wynik…','Posting score…')
  const submission=round.then(async id=>{
   if(!id||version!==epoch)throw Error()
   await send('add',{slug,score:n,ticket:id})
   if(version===epoch)publication=t('Wynik jest w lidze.','Score posted.')
  }).catch(()=>{if(version===epoch)publication=t('Wynik został w profilu. Liga go nie przyjęła.','Saved to your profile. The league did not accept this score.')})
  lastResult.submission=submission
 }
 if(mini){
  mini.hidden=false
  mini.innerHTML=reward?'+'+reward+' 🪙 · '+t('Liga','League'):'🏆 '+t('Liga','League')
  clearTimeout(timer);timer=setTimeout(()=>{if(!mini.hidden)mini.innerHTML='🏆 '+t('Liga','League')},5500)
 }
 if(!classic&&valid&&target!=null)notify(n>target?t('Wyzwanie wygrane!','Challenge won!'):n===target?t('Remis!','A tie!'):t('Do rekordu brakuje '+fmt(target-n)+'.',fmt(target-n)+' short of the record.'))
 return {best,reward,bonus}
}
function notify(text){
 if(!toast)return
 toast.textContent=text;toast.hidden=false;clearTimeout(toast.hide)
 toast.hide=setTimeout(()=>toast.hidden=true,4200)
}
const icons={friends:'M3 20v-1a6 6 0 0 1 12 0v1M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM17 4q6 4 0 7m0 3q5 1 4 6',x:'M6 6l12 12M6 18 18 6',trophy:'M7 3h10v7a5 5 0 0 1-10 0ZM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 3v6m-5 0h10',person:'M4 21a8 7 0 1 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',home:'m3 11 9-8 9 8V21H3ZM9 21v-7h6v7',share:'M12 16V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2',game:'M7 6H17Q21 6 22 17T16 16H8Q1 23 2 17T7 6ZM6 11H10M8 9V13M16 12h.2M18 10h.2'}
const icon=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[i]}"/></svg>`



const el=id=>view.querySelector('#'+id)
const allGames=t('Wszystkie gry','All games'),loginText=t('Konto dorosłego','Adult account')
const route=id=>'/gry/'+(id?id+'/':'')+'?lang='+lang
function mount(){
 if(shadow)return
 const host=document.createElement('div')
 host.id='edek-world-ui';host.lang=lang
 shadow=host.attachShadow({mode:'open'})
 shadow.innerHTML=`<link rel="stylesheet" href="/js/world.css"><style>[hidden]{display:none!important}</style>
 <button class="mini" id="mini" aria-label="${t('Profil i liga','Profile and league')}" hidden>🏆 ${t('Liga','League')}</button><div class="toast" role="status" hidden></div>
 <dialog aria-label="Edek World"><section><header><a href="${route()}" aria-label="${allGames}"><b class="brand">Edek <em>World</em></b></a><strong id="bank"></strong><button class="cross" aria-label="${t('Zamknij','Close')}" data-act="close">${icon('x')}</button></header>
 <nav>${[['profile',t('Profil','Profile'),'person'],['league',t('Liga','League'),'trophy'],['friends',t('Znajomi','Friends'),'friends'],['room',t('Pokój','Room'),'home'],['share',t('Wynik','Score'),'share']].map(([id,label,i])=>`<button data-tab="${id}">${icon(i)}${label}</button>`).join('')}</nav>
 <main></main><footer><a href="${route()}">${icon('game')} ${allGames}</a><button data-tab="account"></button></footer></section></dialog>`
 if(deviceOnly){
  const style=document.createElement('style')
  style.textContent='[data-tab=account],[data-tab=friends]{display:none!important}nav{grid-template-columns:repeat(3,1fr)!important}'
  shadow.append(style)
 }
 document.body.append(host)
 modal=shadow.querySelector('dialog');view=shadow.querySelector('main');mini=shadow.querySelector('.mini');toast=shadow.querySelector('.toast')
 mini.onclick=()=>open(lastResult&&!classic?'share':'league')
 if(game&&!active&&classic)mini.hidden=false
 modal.onclick=e=>{
  if(e.target===modal){modal.close();return}
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(d.tab)return open(d.tab)
  if(d.act==='close')return modal.close()
  if(d.act==='roll'){p.nick=random(1e6)}
  else if(d.act==='save'){
   const f=new FormData(el('custom'))
   p.nick=+f.get('first')+10*+f.get('last')+100*(Math.floor(p.nick/100))
   p.avatar=+f.get('avatar')
  }
  else if(d.act==='clips'){captureEnabled=p.clips=!captureEnabled;captures=[]}
  else if(d.act==='equip'){
   const i=+d.i
   if(!p.own.includes(i)){
    if(p.coins<skins[i][2])return
    p.coins-=skins[i][2];p.own.push(i)
   }
   p.skin=i
  }
  else if(d.act==='shelf'){
   if(p.shelf.includes(d.id))p.shelf=p.shelf.filter(x=>x!==d.id)
   else if(p.shelf.length<4)p.shelf.push(d.id)
   else{el('hint').textContent=t('Zdejmij jedną pamiątkę, aby zrobić miejsce.','Take one souvenir off the shelf to make room.');return}
  }
  else return
  const scroll=view.scrollTop
  save();open(tab);view.scrollTop=scroll
  if(d.act==='save')el('profileSave').textContent=t('Zapisano!','Saved!')
 }
 modal.onclose=()=>{if(modal.open)return;stage++;view.replaceChildren();if(!active&&game&&mini&&(classic||lastResult))mini.hidden=false}
 if(game&&!classic){
  const m=/^#pojedynek=(\d{1,13})$/.exec(location.hash)
  if(m){target=+m[1];notify(t('Wyzwanie • pobij ','Challenge • beat ')+result(slug,target)+'!')}
 }
 if(classic)initClassic()
 if(invite)notify(t('Masz zaproszenie. Otwórz zakładkę Znajomi.','You have an invitation. Open Friends.'))
 for(const k of ['keyup','keydown','keypress'])window.addEventListener(k,e=>{if(modal?.open){e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();modal.close()}}},true)
}
function status(text){const node=el('status');if(node)node.textContent=text}
function bind(id,action){
 const b=el(id),rev=stage
 if(!b)return
 b[b.tagName==='FORM'?'onsubmit':'onclick']=async e=>{
  e.preventDefault()
  if(b.dataset.busy)return
  const trigger=b.tagName==='FORM'?b.querySelector('[type=submit]'):b
  b.dataset.busy='1';trigger.disabled=true;status(t('Chwila…','One moment…'))
  try{await action();if(rev===stage&&el('status')?.textContent===t('Chwila…','One moment…'))status('')}
  catch(error){if(rev===stage)status(reason(error))}
  finally{delete b.dataset.busy;trigger.disabled=false}
 }
}
function open(which='league'){
 if(deviceOnly&&['friends','saves','account'].includes(which))which='profile'
 if(!document.body){document.addEventListener('DOMContentLoaded',()=>open(which),{once:true});return}
 mount()
 if(!modal.open)modal.showModal()
 tab=['account','profile','room','friends','share','league','saves'].includes(which)?which:'league'
 stage++
 mini.hidden=true
 shadow.querySelector('#bank').textContent=fmt(p.coins)+' 🪙'
 shadow.querySelector('footer button').textContent=account?t('Moje konto','My account'):loginText
 for(const b of shadow.querySelectorAll('nav button')){
  b.classList.toggle('on',b.dataset.tab===tab)
  b.setAttribute('aria-pressed',String(b.dataset.tab===tab))
  b.classList.toggle('dot',b.dataset.tab==='friends'&&!!invite)
 }
 view.scrollTop=0
 if(tab==='profile')profile()
 if(tab==='account')accountPane()
 if(tab==='room')room()
 if(tab==='league')league()
 if(tab==='friends')friends()
 if(tab==='saves')savesPane()
 if(tab==='share')sharePane()
 if(!saved)view.insertAdjacentHTML('afterbegin','<p role="alert">'+t('Brak miejsca na zapis. Przed zamknięciem sprawdź pamięć urządzenia.','Unable to save. Check device storage before closing.')+'</p>')
}
function opts(arr,idx){return arr.map((label,i)=>`<option value="${i}" ${i===idx?'selected':''}>${label}</option>`).join('')}
function profile(){
 const game=games[today()]
 view.innerHTML=`<div class="id"><span class="avatar" style="--c:${skins[p.skin][1]}">${faces[p.avatar]}</span><div><h2>${alias(p.nick)}</h2><p>${fmt(stats())} ${t('pkt ligi','league pts')} • ${p.stars.length}/${data.length} ${t('pamiątek','souvenirs')}</p></div></div>
 ${invite?`<button class="keyBtn" data-tab="friends">${t('Zobacz zaproszenie','View invitation')}</button>`:''}
 <form id="custom"><label>${t('Awatar','Avatar')}<select name="avatar">${opts(faces,p.avatar)}</select></label><label>${t('Pseudonim','Nickname')}<select name="first">${opts(first,p.nick%10)}</select></label><label>${t('Postać','Character')}<select name="last">${opts(last,Math.floor(p.nick/10)%10)}</select></label></form>
 <div class="line"><button data-act="roll">${t('Losuj','Shuffle')}</button><button id="profileSave" data-act="save" class="yellow">${t('Zapisz profil','Save profile')}</button></div>
 <button data-tab="account" class="keyBtn">${account?t('Konto i zapisy','Account and saves'):t('Zaloguj się z dorosłym','Sign in with an adult')}</button><p>${account?t('Profil w chmurze.','Cloud profile.'):t('Grasz jako gość. Postępy zostają tutaj.','Playing as a guest. Progress stays here.')} ${t('Nie podawaj imienia ani danych kontaktowych.','Keep your name and contact details private.')}</p>
 <h3>${t('Kolor świateł','LED colour')}</h3><div class="skins">${skins.map(([name,color,price],i)=>`<button style="--c:${color}" class="${i===p.skin?'active':''}" data-act="equip" data-i="${i}" ${!p.own.includes(i)&&price>p.coins?'disabled':''}><b></b>${name}<small>${i===p.skin?t('Wybrany','Selected'):p.own.includes(i)?t('Wybierz','Choose'):price+' 🪙'}</small></button>`).join('')}</div>
 <h3>${t('Dzisiejsza misja','Daily mission')}</h3><a class="daily" href="${route(game.id)}"><span class="item">${esc(game.item)}</span><span>${esc(game.title)}<small>${p.daily[day()]?t('Gotowe • +40 🪙','Complete • +40 🪙'):t('Zdobądź punkty • +40 🪙','Score points • +40 🪙')}</small></span><b>›</b></a><p>${t('Za rekord dostaniesz 15 monet, a za kolejny dodatni wynik 5. Monet nie kupujesz i nie wymieniasz na pieniądze.','Earn 15 coins for a record or 5 for another positive score. Coins cannot be bought or exchanged for cash.')}</p>
 <button data-act="clips">${t('Powtórki','Replays')} • ${captureEnabled?t('włączone','on'):t('wyłączone','off')}</button><p>${t('Ostatnie sekundy gry zostają w pamięci urządzenia do kolejnej rundy.','The last few seconds of play stay in device memory until the next round.')}</p>`
 el('custom').onsubmit=e=>e.preventDefault()
 if(!account){
  const reset=document.createElement('button')
  reset.className='danger'
  reset.textContent=t('Usuń profil gościa','Delete guest profile')
  reset.onclick=()=>{
   if(account||!confirm(t('Usunąć z tego urządzenia profil gościa, jego rekordy i nagrody? Osobne zapisy gier zostaną.','Remove this guest profile, records and rewards from the device? Separate game saves will stay.')))return
   p=player();clearInvite();clearRun();captureEnabled=false;persist();open('profile')
  }
  view.append(reset)
 }
}
function room(){
 view.innerHTML=`<h2>${t('Pokój Edka','Edek’s room')}</h2><div class="room" style="--c:${skins[p.skin][1]}"><div class="shelf">${[0,1,2,3].map(i=>p.shelf[i]?`<button data-act="shelf" data-id="${p.shelf[i]}" title="${t('Zdejmij','Remove')} • ${esc(games[p.shelf[i]].title)}">${esc(games[p.shelf[i]].item)}</button>`:'<span>+</span>').join('')}</div><span class="buddy">${faces[p.avatar]}</span><b>${alias(p.nick)}</b></div>
 <p id="hint">${t('Zdobądź pierwszy punkt w grze, by odblokować pamiątkę. Dotknij jej, żeby postawić ją na półce lub zdjąć.','Score your first point in a game to unlock a souvenir. Tap it to put it on the shelf or take it down.')}</p>
 <div class="items">${Object.values(games).map(({id,title,item})=>{
 const has=p.stars.includes(id)
 return `<${has?'button':'a'} ${has?'data-act="shelf" data-id="'+id+'"':'href="'+route(id)+'"'} class="${p.shelf.includes(id)?'active':''}"><span>${esc(item)}</span>${esc(title)}<small>${p.shelf.includes(id)?t('Na półce','On shelf'):has?t('Ustaw','Display'):t('+ Zagraj','+ Play')}</small></${has?'button':'a'}>`
 }).join('')}</div>`
}


const stateLine='<p id="status" role="status" aria-live="polite"></p>'
const passLabel=t('Hasło dorosłego','Adult password')
const providerName=id=>id==='google'?'Google':'Apple'
const loadScript=src=>new Promise((resolve,reject)=>{
 const script=document.createElement('script')
 script.src=src;script.async=true;script.onload=resolve;script.onerror=reject;document.head.append(script)
})
async function providerFlow(provider,onSuccess){
 const rev=stage
 const [{providers},{nonce}]=await Promise.all([request('config'),request('challenge',{provider})])
 if(rev!==stage)return
 const options=providers[provider],place=el('provider')
 const finish=async idToken=>{if(rev===stage)await onSuccess({provider,idToken,nonce})}
 if(native)return finish(await cfg.getIdToken(provider,{...options,nonce,lang}))
 if(provider==='apple'){
  if(!window.AppleID)await loadScript('https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/'+t('pl_PL','en_US')+'/appleid.auth.js')
  if(rev!==stage)return
  const state=rand()
  window.AppleID.auth.init({clientId:options.clientId,redirectURI:options.redirectURI,nonce,state,usePopup:true})
  place.innerHTML=`<button id="apple">${t('Kontynuuj z Apple','Continue with Apple')}</button>`
  bind('apple',async()=>{
   const {authorization}=await window.AppleID.auth.signIn()
   if(authorization.state!==state)throw {code:'identity'}
   await finish(authorization.id_token)
  })
 }else{
  if(!window.google?.accounts)await loadScript('https://accounts.google.com/gsi/client?hl='+lang)
  if(rev!==stage)return
  window.google.accounts.id.initialize({client_id:options.clientId,nonce,auto_select:false,callback:r=>finish(r.credential).catch(e=>status(reason(e)))})
  place.replaceChildren()
  window.google.accounts.id.renderButton(place,{theme:'outline',size:'large',locale:lang})
 }
}
function prove(title,detail,action){
 const rev=++stage,provider=account.provider
 view.scrollTop=0
 view.innerHTML=`<h2>${esc(title)}</h2><p>${esc(detail)}</p>
 <form id="proof" class="locker">${provider==='email'?`<label>${passLabel}<input type="password" autocomplete="current-password" id="proofPass" required maxlength="128"></label>`:''}
 <button type="submit" class="yellow">${provider==='email'?t('Potwierdzam','Confirm'):t('Potwierdź przez ','Verify with ')+providerName(provider)}</button>
 <div id="provider"></div>${stateLine}</form><button data-tab="${tab}">${t('Anuluj','Cancel')}</button>`
 const run=async proof=>{
  await queue(sync)
  if(rev!==stage)return
  if(dirty){status(failure);return}
  await action(proof)
 }
 bind('proof',async()=>provider==='email'?run({password:el('proofPass').value}):providerFlow(provider,run))
}
function loginForm(config,mode='login'){
 const register=mode==='register',login=mode==='login',useCode=!login&&config.verification
 const label=login?t('Zaloguj się','Sign in'):register?t('Utwórz konto','Create account'):t('Zmień hasło','Reset password')
 const providers=Object.keys(config.providers).filter(()=>!native||typeof cfg.getIdToken==='function')
 view.innerHTML=`<h2>${loginText}</h2>
 <p>${t('Konto jest opcjonalne. Zapisy są prywatne. Znajomych i ligę włączasz osobno.','Accounts are optional. Saves are private. Friends and the league are separate choices.')}</p>
 ${config.local?`<p class="notice">${t('Test na tym komputerze. Użyj fikcyjnego adresu i hasła testowego. Nie wysyłamy wiadomości.','Local test only. Use a made-up email and a test password. No mail is sent.')}</p>`:''}
 <form class="locker" id="signin">
 <label>${t('E-mail dorosłego','Adult email')}<input id="email" type="email" required autocomplete="username" maxlength="254" autocapitalize="off"></label>
 <label>${passLabel} ${login?'':t('(12-128 znaków)','(12-128 characters)')}<input id="password" type="password" autocomplete="${login?'current-password':'new-password'}" minlength="12" maxlength="128" required></label>
 <label class="check"><input type="checkbox" required id="adult">${t('Jestem osobą dorosłą i zarządzam tym profilem.','I am an adult managing this profile.')}</label>
 ${register?`<label class="check"><input id="take" type="checkbox">${t('Skopiuj postępy tego gościa na nowe konto.','Copy this guest’s progress to the new account.')}</label>`:''}
 ${useCode?`<button type="button" id="mail">${t('Wyślij kod na e-mail','Email a code')}</button>
 <label>${t('Kod z wiadomości','Email code')}<input id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="8" required></label>`:''}
 <button type="submit" class="yellow">${label}</button>${stateLine}
 ${login?providers.map(k=>`<button id="${k}Login" type="button">${t('Kontynuuj przez ','Continue with ')}${providerName(k)}</button>`).join(''):''}
 <div id="provider"></div></form>
 <div class="line">${login?(config.emailSignup?`<button id="register">${t('Utwórz konto','Create account')}</button>`:`<small>${t('Rejestracja e-mail jest wyłączona.','Email registration is off.')}</small>`):`<button data-tab="account">${t('Wróć do logowania','Back to sign in')}</button>`}
 ${login&&config.verification?`<button id="reset">${t('Nie pamiętam hasła','Forgot password')}</button>`:''}</div>
 <button data-act="close">${t('Graj jako gość','Play as a guest')}</button>
 <p>${t('Masz dawny kod powrotu? Po zalogowaniu możesz przenieść swój profil. Gość pozostanie na urządzeniu.','Have an old return code? Sign in to import your profile. Your guest stays on this device.')}</p>`
 bind('register',()=>loginForm(config,'register'));bind('reset',()=>loginForm(config,'reset'))
 bind('mail',async()=>{
  if(!el('adult').reportValidity()||!el('email').reportValidity())return
  await request('requestCode',{email:el('email').value,adult:true,lang})
  status(t('Sprawdź pocztę. Kod działa przez 10 minut.','Check your inbox. The code lasts 10 minutes.'))
 })
 async function submit(action,fields){
  if(!saved){status(t('Włącz pamięć przeglądarki, żeby zachować gościa.','Enable browser storage to keep your guest.'));return}
  const info=await request(action,{...fields,adult:true})
  enter(info)
  if(modal.open)open(invite?'friends':'account')
 }
 bind('signin',()=>submit(mode,{email:el('email').value,password:el('password').value,otp:el('otp')?.value,...(el('take')?.checked?{player:guest}:{})}))
 for(const k of providers)bind(k+'Login',async()=>{
  if(!el('adult').reportValidity())return
  await providerFlow(k,proof=>submit('oauth',proof))
 })
}
async function accountPane(){
 if(document.querySelector('meta[name=ew-lan]')){view.innerHTML='<h2>'+t('Gra przez Wi-Fi','Wi-Fi play')+'</h2><p>'+t('W sieci lokalnej wszyscy grają jako goście. Rekordy zostają na urządzeniu.','Everyone plays as a guest on this network. Records stay on your device.')+'</p>';return}
 const rev=stage
 if(!account){
  view.innerHTML=`<h2>${loginText}</h2><p>${t('Sprawdzam połączenie…','Checking connection…')}</p>`
  try{
   const config=await request('config')
   if(rev===stage&&!account)loginForm(config)
   else if(rev===stage)open('account')
  }catch{
   if(rev===stage)view.innerHTML=`<h2>${loginText}</h2><p>${t('Konto jest teraz niedostępne. Możesz grać na urządzeniu.','Accounts are unavailable. You can play on this device.')}</p><button data-tab="account">${t('Spróbuj ponownie','Retry')}</button> <button data-act="close">${t('Graj','Play')}</button>`
  }
  return
 }
 view.innerHTML=`<h2>${faces[p.avatar]} ${alias(p.nick)}</h2>
 <p>${account.provider==='email'?'E-mail':providerName(account.provider)} • ${t('Profil prywatny','Private profile')} • ${account.joined?t('W lidze','In league'):t('Poza ligą','Outside league')}</p>
 <div class="line"><button class="keyBtn" data-tab="saves">${t('Moje zapisy','My saves')}</button><button id="sync">${t('Synchronizuj','Sync')}</button></div>
 ${stateLine}
 <p>${t('Chmura przechowuje rekordy, ustawienia, nagrody i wybrane zapisy gier. Po wylogowaniu wrócisz do lokalnego gościa.','Cloud storage includes records, preferences, rewards and selected game saves. Sign out to return to the local guest.')}</p>
 <button id="merge">${t('Dodaj postępy gościa','Import guest progress')}</button>
 <p>${t('Zachowamy wyższe rekordy, większą liczbę monet oraz zapisy konta. Gość zachowa własną kopię.','We keep higher records, the larger coin balance and existing account saves. The guest keeps a separate copy.')}</p>
 <details ${legacy?'open':''}><summary>${t('Dawny kod powrotu','Old return code')}</summary>
 <p>${t('Przeniesienie unieważni kod. Zostaną lepsze rekordy i wygląd ze starego profilu.','Importing retires the code. Higher scores and the old appearance are kept.')}</p>
 <form class="locker" id="legacy"><label>${t('Kod powrotu','Return code')}<input type="password" id="loginCode" autocapitalize="characters" maxlength="24" autocomplete="off" required></label>
 <button type="submit">${t('Przenieś profil','Import profile')}</button></form>
 ${legacy?`<button id="reveal">${t('Pokaż zapisany kod','Show saved code')}</button><p hidden id="secret"></p>`:''}</details>
 <div class="line"><button class="yellow" id="logout">${t('Wyloguj się','Sign out')}</button><button id="logoutAll">${t('Wyloguj wszędzie','Sign out everywhere')}</button></div>
 <button id="delete">${t('Usuń konto','Delete account')}</button>`
 status(failure||(dirty?t('Trwa zapis…','Saving…'):t('Zsynchronizowano','Synced')))
 if(legacy){
  el('loginCode').value=legacy.code
  el('reveal').onclick=()=>{el('secret').hidden=!el('secret').hidden;el('secret').textContent=legacy.code}
 }
 bind('sync',async()=>{await queue(refresh);open('account')})
 bind('merge',async()=>{
  if(!confirm(t('Dodać postępy tego gościa do konta?','Import this guest’s progress into your account?')))return
  p=merge(p,guest,null,true);save();await serial;open('account')
 })
 bind('legacy',()=>{
  const code=el('loginCode').value
  prove(t('Przenieś profil','Import profile'),t('Tego kodu nie będzie już można użyć.','You will no longer be able to use this code.'),async proof=>{
   const info=await request('import',{proof,code,revision,appearance:true})
   adopt(info)
   if(legacy&&legacy.code===normal(code)){
    p=merge(p,legacy.player,null,true);write(storage+'.legacy',null);legacy=null;save()
   }
   open('account')
   if(info.pendingCleanup)status(t('Kod wyłączony. Administrator musi usunąć starą kopię.','Code disabled. The administrator must remove the old backup.'))
  })
 })
 bind('logout',async()=>{
  await queue(sync)
  if(dirty){status(failure);return}
  await request('logout');leave();open('profile')
 })
 for(const id of ['delete','logoutAll'])bind(id,()=>prove(el(id).textContent,id==='delete'?
  t('Trwale usuniesz profil w chmurze, wpisy w lidze, znajomych i sesje. Gość i lokalne zapisy gier zostaną.','This permanently deletes the cloud profile, league entries, friends and sessions. The guest and device game saves remain.'):
  t('Na każdym urządzeniu będzie trzeba zalogować się ponownie.','Every device will need to sign in again.'),async proof=>{
   await request(id,{proof});leave();open('profile')
  }))
}


function clearInvite(){invite='';write(inviteKey,null,true);emit()}
const normal=s=>s.toUpperCase().replace(/[\s-]/g,'')
function friends(){
 const button=t('Dodaj znajomego','Add friend')
 const notice=invite?`<div class="notice">${t('Czeka zaproszenie. Pokaż je dorosłemu.','You have an invitation. Show it to an adult.')} <button id="decline">${t('Odrzuć','Decline')}</button></div>`:''
 const people=(ids,blocked)=>ids.map(({id,alias:n,avatar})=>`<div class="friend"><b>${faces[avatar]} ${alias(n)}</b>${blocked?`<button id="unblock${id}">${t('Odblokuj','Unblock')}</button>`:`<button id="forget${id}">${t('Usuń','Remove')}</button><button id="block${id}">${t('Zablokuj','Block')}</button>`}</div>`).join('')
 view.innerHTML=`<h2>${t('Znajomi','Friends')}</h2>${notice}<p>${t('Wymieniaj kody tylko z osobami, które znasz. Znajomi widzą wyłącznie pseudonim i awatar. Nie ma czatu.','Only exchange codes with people you know. Friends see only a nickname and avatar. There is no chat.')}</p>
 <form class="locker" id="accept"><label>${t('Kod zaproszenia','Invitation code')}<input id="friendCode" autocomplete="off" autocapitalize="characters" maxlength="24" required value="${esc(invite)}"></label><button type="submit" class="yellow">${account?button:t('Zachowaj zaproszenie','Keep invitation')}</button></form>
 ${stateLine}
 ${account?`<button id="invite" class="keyBtn">${t('Utwórz zaproszenie','Create invitation')}</button>
 <p>${t('Kod jest jednorazowy i działa przez dobę. Nowy kod zastąpi poprzedni.','Each code works once for 24 hours. A new code replaces the previous one.')}</p>
 ${inviteCode?`<div class="locker"><strong class="code">${inviteCode.match(/.{4}/g).join(' ')}</strong><button id="copyInvite">${t('Kopiuj zaproszenie','Copy invitation')}</button><p id="linkText"></p></div>`:''}
 ${account.invitedUntil>Date.now()?`<button id="cancel">${t('Unieważnij kod','Revoke code')}</button>`:''}
 <h3>${t('Moi znajomi','My friends')} (${account.friends.length})</h3>${people(account.friends,false)}
 <button id="update">${t('Odśwież listę','Refresh list')}</button>
 ${account.blocked.length?`<h3>${t('Zablokowani','Blocked')}</h3>${people(account.blocked,true)}`:''}`:
 `<p>${t('Możesz grać jako gość. Zaproszenie zostanie w tej karcie. Znajomość potwierdza dorosły po zalogowaniu.','You can play as a guest. Your invitation stays in this tab. An adult can accept after signing in.')}</p><button class="keyBtn" data-tab="account">${loginText}</button>`}`
 bind('decline',()=>{clearInvite();open('friends')})
 async function change(action,fields){
  const info=await request(action,fields)
  if(info.id!==account?.id)return
  updateAccount(info)
  if(action==='accept')clearInvite()
  if(action==='invite'||action==='cancel')inviteCode=info.code||''
  open('friends')
 }
 bind('update',()=>change('load'))
 bind('cancel',()=>change('cancel'))
 bind('accept',()=>{
  const code=normal(el('friendCode').value)
  if(!/^[A-F0-9]{16}$/.test(code))throw {code:'invite'}
  invite=code;write(inviteKey,code,true);emit()
  if(!account){open('friends');return}
  prove(button,t('Potwierdź tylko kod otrzymany od znajomej osoby.','Only accept a code from someone you know.'),proof=>change('accept',{proof,code}))
 })
 bind('invite',()=>prove(t('Utwórz zaproszenie','Create invitation'),t('Osoba z kodem będzie mogła dołączyć do znajomych.','Anyone with this code can become a friend.'),proof=>change('invite',{proof})))
 bind('copyInvite',async()=>{
  const origin=remote?publicOrigin:location.origin
  const link=origin?origin+route()+'#friend='+inviteCode:inviteCode
  const text=t('Dołącz do moich znajomych w Edek World! ','Be my friend in Edek World! ')+link
  try{await navigator.clipboard.writeText(text);status(t('Skopiowano.','Copied.'))}catch{el('linkText').textContent=text}
 })
 if(!account)return
 for(const {id} of account.friends)for(const action of ['forget','block'])bind(action+id,()=>change(action,{peer:id}))
 for(const {id} of account.blocked)bind('unblock'+id,()=>prove(t('Odblokuj','Unblock'),t('Ponowne dodanie wymaga nowego kodu.','You will need a new code to become friends again.'),proof=>change('unblock',{peer:id,proof})))
}
async function league(){
 if(deviceOnly)return deviceLeague()
 const rev=stage
 view.innerHTML=`<h2>${t('Liga Edka','Edek League')}</h2><div class="line"><select id="board" aria-label="${t('Gra','Game')}">${['all',...Object.keys(games)].map(id=>`<option value="${id}" ${board===id?'selected':''}>${esc(games[id]?.title||allGames)}</option>`).join('')}</select><select id="scope" aria-label="${t('Okres','Period')}"><option value="week">${t('Ten tydzień','This week')}</option><option value="all" ${scope==='all'?'selected':''}>${t('Od początku','All time')}</option></select></div>
 <div id="rows">${t('Łączę z ligą…','Loading standings…')}</div>
 <p>${board==='all'?t('Liczy się rekord w każdej grze. Za każdą możesz zdobyć do 1000 pkt.','Your best score in each game counts, up to 1,000 points per game.'):t('Próg 1000 pkt ligi to ','Score for 1,000 league points is ')+esc(result(board,games[board].goal))+'.'} ${t('Tydzień zaczyna się w poniedziałek według czasu polskiego.','Weeks start on Monday in Warsaw time.')}</p>
 <div class="notice">${account?.joined?t('Grasz w lidze jako ','Competing as ')+alias(p.nick):t('Prywatne rekordy zostają w profilu. Po dołączeniu inni zobaczą pseudonim i nowe wyniki.','Private records stay on your profile. When you join, others see your nickname and future scores.')}
 <div class="line">${account?`<button id="enroll" class="yellow">${account.joined?t('Wyjdź i usuń wyniki','Leave and remove scores'):t('Dołącz do ligi','Join league')}</button>`:`<button class="keyBtn" data-tab="account">${t('Zaloguj się z dorosłym','Sign in with an adult')}</button>`}</div></div>${stateLine}
 <h3>${t('Twoje rekordy','Your records')}</h3>${Object.entries(p.best).map(([id,n])=>`<div class="score"><span>${esc(games[id].title)}</span><strong>${esc(result(id,n))}</strong></div>`).join('')||`<a href="${route()}">${t('Wybierz grę','Choose a game')}</a>`}`
 el('board').onchange=e=>{board=e.target.value;open('league')}
 el('scope').onchange=e=>{scope=e.target.value;open('league')}
 bind('enroll',async()=>{
  if(account.joined){
   if(!confirm(t('Usunąć wszystkie publiczne wyniki? Prywatne rekordy zostaną.','Remove all public scores? Private records stay.')))return
   await send('remove');account.joined=false;publication='';emit();open('league')
  }else prove(t('Dołącz do ligi','Join league'),t('Zgadzam się na publiczne wyświetlanie pseudonimu i kolejnych wyników. Zgodę można wycofać w każdej chwili.','I agree to publish the nickname and future scores. I can withdraw this permission at any time.'),async proof=>{
   await send('join',{consent:true,proof});account.joined=true;emit();open('league')
  })
 })
 try{
  await lastResult?.submission
  const list=await sendList(board,scope)
  if(stage!==rev)return
  status(publication)
  const row=(r,i)=>`<div class="score ${r.mine?'me':''}"><b>${i}.</b><span>${r.name}</span><strong>${board==='all'?fmt(r.score)+t(' pkt',' pts'):esc(result(board,r.score))}</strong></div>`
  el('rows').innerHTML=(list.rows.map((r,i)=>row(r,i+1)).join('')||`<p>${t('Jeszcze nie ma wyników.','No scores yet.')}</p>`)+(list.rank>50?row(list.own,list.rank):'')
 }catch{if(stage===rev)el('rows').textContent=t('Liga jest teraz offline. Możesz grać na urządzeniu.','The league is offline. You can play on this device.')}
}


// Opt-in snapshots from games that predate saveGame(). Never copy arbitrary storage or media.
const slots={
 'kontra-ges':['kontra-ges.rekord','kontra-ges.turbo'],
 'podloga-to-lawa':['edek.lawa.best'],
 'odlotowy-garaz':['edek.garaz.v1.best'],
 'dino-wyprawa':['edek.dino.v1'],
 'misja-kosmos':['edek-kosmos-v1'],
 glebia:['edek.ocean.mapy','edek.ocean.fala',...Array.from({length:13},(_,i)=>'edek.ocean.odznaki'+i)],
 'turbo-wozek':['turbo-wozek:best'],
 'mega-magnes':['mega-magnes.high'],
 kaucjomat:['edek-kk-v1-rekord','edek-kk-v1-spacer']
}
function valueFor(key,v){
 const n=x=>Number.isSafeInteger(x)&&x>=0&&x<=1e12
 if(key==='edek.dino.v1'){
  if(Array.isArray(v?.ids)&&v.ids.length<=12&&v.ids.every(x=>typeof x==='string'&&/^[\w.-]{1,60}$/.test(x))&&n(v.best))return {ids:v.ids,best:v.best,audio:!!v.audio}
 }else if(key==='edek-kosmos-v1'){
  if(n(v?.bank)&&n(v?.best)&&n(v?.coat)&&[v.parts,v.levels].every(a=>Array.isArray(a)&&a.length===3&&a.every(n)))return {parts:v.parts,levels:v.levels,coat:v.coat,bank:v.bank,best:v.best,sound:!!v.sound}
 }else if(n(v))return v
}
function savesPane(){
 if(!account)return open('account')
 const list=Object.keys(slots).filter(id=>Object.hasOwn(games,id))
 const chosen=list.includes(slug)?slug:list[0]
 view.innerHTML=`<h2>${t('Prywatne zapisy','Private saves')}</h2>
 <p>${t('Rekordy ligi synchronizują się automatycznie. Tutaj skopiujesz postępy z wybranej gry. Zdjęcia i filmy zostają na urządzeniu.','League records sync automatically. Copy progress for one game here. Photos and videos stay on the device.')}</p>
 <label>${t('Gra','Game')}<select id="slot">${list.map(id=>`<option value="${id}" ${id===chosen?'selected':''}>${esc(games[id].title)}</option>`).join('')}</select></label>
 <div id="slotInfo"></div>${stateLine}<button data-tab="account">${t('Wróć do konta','Back to account')}</button>`
 function show(){
  const id=el('slot').value,cloud=p.saves[id],values=[]
  for(const key of slots[id]||[]){
   const value=valueFor(key,read(key))
   if(value!==undefined)values.push([key,value])
  }
  const label={'misja-kosmos':t('Rakieta, poziomy i środki','Rocket, levels and funds'),'dino-wyprawa':t('Atlas i rekord','Field guide and record'),glebia:t('Mapy, fale i odznaki','Maps, waves and badges')}
  el('slotInfo').innerHTML=`<p>${label[id]||t('Rekord gry','Game record')} • ${values.length?t('Zapis na urządzeniu','Device save available'):t('Brak zapisu na urządzeniu','No save on device')}</p>
  <p>${cloud?t('W chmurze • ','In cloud • ')+new Date(cloud.at).toLocaleString(lang):t('Brak kopii w chmurze','No cloud copy')}</p>
  <div class="line"><button class="yellow" id="backup" ${values.length?'':'disabled'}>${t('Wyślij kopię','Back up')}</button><button id="restore" ${cloud?.value?.device?'':'disabled'}>${t('Przywróć','Restore')}</button></div>
  <p>${t('Po przywróceniu otwórz grę ponownie. Zapis na urządzeniu jest wspólny dla graczy w tej przeglądarce.','Reopen the game after restoring. Players using this browser share the game’s device save.')}</p>`
  bind('backup',async()=>{
   if(!confirm(t('Skopiować ten zapis na konto i zastąpić poprzednią kopię gry?','Copy this save to your account and replace the old backup?')))return
   if(!saveGame(id,{device:Object.fromEntries(values)}))throw {code:'size'}
   await serial;show();status(failure||t('Kopia zapisana.','Backed up.'))
  })
  bind('restore',()=>{
   if(!confirm(t('Zastąpić postępy w grze na tym urządzeniu?','Replace game progress on this device?')))return
   const items=[]
   for(const key of slots[id]){
    const v=valueFor(key,cloud.value.device[key])
    if(v!==undefined)items.push([key,v])
   }
   if(!items.length||!items.every(([k,v])=>write(k,v)))throw {code:'storage'}
   show();status(t('Przywrócono. Otwórz grę ponownie.','Restored. Reopen the game.'))
  })
 }
 el('slot').onchange=show;show()
}

function art(path){return new Promise(resolve=>{const img=new Image;img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=path})}
const tText=t
function draw(c,entry,img,logo,t=0){
 const g=c.getContext('2d'),meta=games[entry.id],w=c.width,h=c.height
 const gradient=g.createLinearGradient(0,0,w,h)
 gradient.addColorStop(0,'#1d2162');gradient.addColorStop(1,'#0d1034');g.fillStyle=gradient;g.fillRect(0,0,w,h)
 if(img){
  const k=Math.max(w/img.width,h*.68/img.height)*(1+.035*t)
  g.drawImage(img,(w-img.width*k)/2,(h*.68-img.height*k)/2,img.width*k,img.height*k)
 }else{
  const glow=g.createRadialGradient(w/2,375,12,w/2,375,430)
  glow.addColorStop(0,meta.accent);glow.addColorStop(1,'#15133b00')
  g.fillStyle=glow;g.fillRect(0,0,w,850)
  g.font='230px system-ui';g.textAlign='center';g.fillText(meta.item,w/2,455)
 }
 const shade=g.createLinearGradient(0,0,0,h)
 shade.addColorStop(0,'#08082777');shade.addColorStop(.31,'#15133b06');shade.addColorStop(.68,'#111239');shade.addColorStop(1,'#17144a');g.fillStyle=shade;g.fillRect(0,0,w,h)
 if(logo){g.shadowColor='#fff';g.shadowBlur=5;g.drawImage(logo,36,35,162,162*logo.height/logo.width);g.shadowBlur=0}
 const txt=(v,y,size,color)=>{
  g.fillStyle=color;g.textAlign='center';g.font='900 italic '+size+'px "EdekDisplay",Arial,sans-serif'
  g.shadowColor='#080c2a';g.shadowOffsetY=6;g.fillText(v,w/2,y,w-64);g.shadowOffsetY=0
 }
 txt(meta.title.toUpperCase(),786,68,'white')
 txt(result(entry.id,entry.n),917,102,'#ffde42')
 txt(tText('POBIJ MÓJ WYNIK!','BEAT MY SCORE!'),1042,47,meta.accent)
 txt('Edek World',1190,56,'white')
}
function usable(c){
 try{
  const x=document.createElement('canvas');x.width=x.height=8
  const g=x.getContext('2d');g.drawImage(c,0,0,8,8)
  const d=g.getImageData(0,0,8,8).data
  return d.some((v,i)=>i%4!==3&&v>25)
 }catch{return false}
}
function gate(){
 const a=random(7)+4,b=random(5)+4
 return Number(prompt(t('Dla dorosłego. Oblicz ','For an adult. Solve ')+a+' × '+b+' + 5.'))===a*b+5
}
function saveAs(file){
 if(native&&window.nativeShare)return window.nativeShare({files:[file],text:'Edek World'})
 if(!gate())return
 const a=document.createElement('a');a.download=file.name;a.href=URL.createObjectURL(file)
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function sharePane(){
 const rev=stage
 const entries=Object.values(p.records).sort((a,b)=>b.at-a.at)
 const entry=lastResult||p.records[slug]||entries[0]
 if(!entry){view.innerHTML='<h2>'+t('Twój wynik','Your score')+'</h2><p>'+t('Rozegraj rundę i wróć po kartę z wynikiem.','Play a round and come back for your score card.')+'</p><a class="yellow" href="'+route()+'">'+t('Wybierz grę','Choose a game')+'</a>';return}
 const meta=games[entry.id],title=meta.title+' • '+result(entry.id,entry.n)
 const old=isClassic(entry.id)
 const url=(remote?publicOrigin:location.origin)+route(entry.id)+'#'+(old?'wyzwanie='+entry.n+'-'+(parseInt(entry.detail,10)||0):'pojedynek='+entry.n)
 view.innerHTML=`<h2>${entry.best?t('Nowy rekord!','New record!'):t('Twój wynik','Your score')}</h2><div class="clip"><canvas width="720" height="1280"></canvas><div><h3>${esc(title)}</h3><p>${esc(lang==='pl'?entry.detail:'')}</p><p>${entry.reward?'+'+entry.reward+' 🪙 '+(entry.bonus?t(' • Misja ukończona',' • Mission complete'):''):''}</p>
 <button class="yellow" id="image" disabled>${native?t('Udostępnij kartę','Share card'):t('Zapisz kartę','Save card')}</button><button id="movie" hidden>${t('Stwórz rolkę','Create clip')}</button><button id="link" ${remote&&!publicOrigin?'hidden':''}>${t('Kopiuj wyzwanie','Copy challenge')}</button><button id="native" hidden>${icon('share')} ${t('Udostępnij','Share')}</button><p id="msg"></p></div></div><p>${t('Udostępniaj z dorosłym. Karta i link nie zawierają pseudonimu.','Share with an adult. The card and link omit your nickname.')} ${local&&!remote?t('Link działa tylko tutaj.','This link only works here.'):''}</p>`
 const c=view.querySelector('canvas'),button=id=>view.querySelector('#'+id),msg=button('msg')
 const [img,logo]=await Promise.all([art(meta.art),Promise.resolve(null)])
 if(rev!==stage)return
 draw(c,entry,img,logo)
 const png=await new Promise(r=>c.toBlob(r))
 if(rev!==stage||!png)return
 const file=new File([png],'Edek-'+entry.id+'.png',{type:'image/png'})
 function prepareShare(f){
  const b=button('native')
  if(native||!navigator.canShare?.({files:[f]}))return
  b.hidden=false;b.onclick=async()=>{
   if(!gate())return
   try{await navigator.share({title,text:title+t('. Pobij mój wynik!','. Beat my score!'),files:[f],...(!local||publicOrigin?{url}:{})})}
   catch(e){if(e.name!=='AbortError')msg.textContent=t('Spróbuj zapisać plik.','Try saving the file.')}
  }
 }
 prepareShare(file)
 button('image').disabled=false
 button('image').onclick=()=>saveAs(file)
 button('link').onclick=async()=>{if(!gate())return;try{await navigator.clipboard.writeText(url);msg.textContent=t('Link skopiowany.','Link copied.')}catch{msg.textContent=url}}
 const mime=['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(t=>window.MediaRecorder?.isTypeSupported(t))
 if(!mime||!c.captureStream)return
 const movie=button('movie')
 const frames=lastResult===entry?captures.filter(usable):[]
 movie.hidden=false;movie.textContent=frames.length>=5?t('Rolka z gry','Game clip'):t('Ruchoma karta','Animated card')
 movie.onclick=async()=>{
  movie.disabled=true
  let stream,rec,ctx
  try{
   stream=c.captureStream(24)
   if(window.AudioContext){
    try{
     ctx=new AudioContext({sampleRate:44100})
     await ctx.resume()
     const dest=ctx.createMediaStreamDestination()
     const mix=ctx.createDynamicsCompressor();mix.connect(dest)
     const osc=(f,t,d,v,w='sine',bend)=>{
      const o=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+.035+t
      o.type=w;o.frequency.setValueAtTime(f,start)
      if(bend)o.frequency.exponentialRampToValueAtTime(bend,start+d*.72)
      gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(v,start+.009)
      gain.gain.exponentialRampToValueAtTime(.0001,start+d)
      o.connect(gain);gain.connect(mix);o.start(start);o.stop(start+d+.02)
     }
     for(let i=0;i<24;i++){
      const t=i*.2
      if(i%2===0)osc(178,t,.22,.52,'sine',43)
      if(i%4===2){osc(205,t,.115,.15,'triangle',138);osc(3445,t,.048,.048,'square',2443)}
      osc(6580,t+.09,.035,.025,'triangle',5500)
      osc([73.42,73.42,110,98,87.31,87.31,130.81,110,98,98,146.83,130.81][i%12],t,.22,.2,'triangle')
      const note=[587,0,880,0,698,0,523,659,784,880,0,0,587,0,880,988,1047,880,784,659,587,880,1175,0][i]
      if(note)osc(note,t,.35,.105,'triangle')
     }
     dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t))
    }catch{}
   }
   rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3800000})
   const chunks=[]
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   const done=new Promise((ok,no)=>{rec.onstop=ok;rec.onerror=no})
   rec.start(300)
   const start=performance.now()
   while(true){
    const t=Math.min(1,(performance.now()-start)/5000)
    if(stage!==rev||document.hidden){rec.stop();return}
    const frame=frames.length>=5?frames[Math.min(frames.length-1,Math.floor(t*1.22*frames.length))]:img
    draw(c,entry,frame,logo,t)
    movie.textContent=tText('Tworzę… ','Creating… ')+Math.round(t*100)+'%'
    if(t>=1)break
    await new Promise(r=>setTimeout(r,40))
   }
   rec.stop();await done
   const mp4=mime.startsWith('video/mp4')
   const video=new File(chunks,'Edek-'+entry.id+(mp4?'.mp4':'.webm'),{type:mp4?'video/mp4':'video/webm'})
   if(video.size<3000)throw Error()
   movie.textContent=native?t('Udostępnij film','Share video'):t('Zapisz film','Save video');movie.onclick=()=>saveAs(video);prepareShare(video)
  }catch{movie.textContent=t('Spróbuj jeszcze raz','Try again');msg.textContent=t('Nie udało się utworzyć filmu.','Video creation failed.')}
  finally{ctx?.close().catch(()=>{});stream?.getTracks().forEach(t=>t.stop());movie.disabled=false}
 }
}
function initClassic(){
 const farm=slug==='farma-edka',boars=slug==='dziki-do-lasu',by=id=>document.getElementById(id)
 const num=id=>Number((by(id)?.textContent||'').replace(/\D/g,'')||0)
 let prev=''
 function check(){
  let state=farm?(document.body.classList.contains('playing')?(by('dialog')?.classList.contains('complete')?'end':'play'):'menu'):document.body.dataset.state
  if(prev===state)return
  let was=prev;prev=state
  if(state==='play'&&!['pause','paused'].includes(was))start()
  if((state==='end'||state==='over')&&!done){
   setTimeout(()=>{
    if(prev!==state)return
    let score=farm?num(by('amount')?'amount':'score'):boars?num('saved'):num('summary')
    const detail=farm?num('level'):boars?num('walked'):parseInt((by('result')?.textContent||'').split('m')[0].replace(/\D/g,''),10)
    finish({score,detail:String(detail||0)+(farm?t(' poziom',' level'):' m')})
   },150)
  }
  if(state==='menu'){active=false;mini.hidden=false}
 }
 const observer=new MutationObserver(check)
 observer.observe(document.body,{attributes:true,attributeFilter:['class','data-state']})
 if(farm&&by('dialog'))observer.observe(by('dialog'),{attributes:true,attributeFilter:['class']})
 check()
}


addEventListener('online',()=>{if(account||read(accountKey,remote))queue(refresh)})
addEventListener('storage',e=>{
 if(e.key===storage&&!account&&e.newValue){
  guest=p=player(read(storage)||guest);captureEnabled=p.clips;emit()
 }
 if(e.key===accountKey&&!remote){
  if(e.newValue)queue(refresh)
  else if(account){leave();modal?.close()}
 }
})
addEventListener('pageshow',e=>{
 if(!e.persisted)return
 if(account&&!read(accountKey,remote)){leave();modal?.close()}
 else if(read(accountKey,remote))queue(refresh)
 else{p=guest=player(read(storage)||guest);emit()}
})
const ready=!deviceOnly&&read(accountKey,remote)?queue(refresh):Promise.resolve()
window.EdekWorld={games,open,leaders:sendList,start,finish,share:()=>open('share'),fav,icon,today,unit,result,lang,ready,saveGame,loadGame,
 sync:()=>queue(refresh),get isOpen(){return !!modal?.open},get profile(){return dataForUI()},get color(){return skins[p.skin][1]}}
persist()
ready.then(()=>{if(modal?.open&&account)open(tab)})
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount()
})()

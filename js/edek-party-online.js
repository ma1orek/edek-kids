(()=>{
'use strict'
// EDEK World: prywatne pokoje. Ten sam plik działa w LAN (serwer graj.mjs --lan) i przez internet
// (serwer pokoi w Cloudflare). Tryb wynika z adresu w <meta name="ew-party">: inny host niż strona = internet.
// Bez czatu. Użytkownik może użyć własnego nicku lub dwóch słów z listy.
if(window.EdekParty)return
const games={"sniezki":[4,"Śnieżki","Snowballs"],"ekipa-od-sniegu":[5,"Ekipa od śniegu","Snow Crew"],"truck":[5,"EDEK TRUCK","EDEK TRUCK"],"akwarium":[5,"Akwarium","Aquarium"],"misie-u-lekarza":[4,"Misie u lekarza","Teddy Clinic"],"straz-pozarna":[5,"Straż pożarna","Fire Brigade"],"restauracja":[4,"Restauracja Babci","Grandma’s Restaurant"],"supermarket":[5,"Supermarket","Supermarket"],"fabryka-zabawek":[4,"Fabryka zabawek","Toy Factory"],"turbo-gol":[2,"Turbo Gol","Turbo Goal"],"kolorowy-szal":[2,"Kolorowy Szał","Colour Rush"],"wyspy-przyjazni":[2,"Wyspy Przyjaźni","Friendship Islands"],"kanapa":[2,"Wnosimy razem!","Carry Crew!"],"balonowe-sumo":[4,"Balonowe sumo","Bubble Bump"],"edek-geo":[2,"EDEK Geo 2.0","EDEK Geo 2.0"],"sciana-nadchodzi":[2,"Ściana nadchodzi!","Strike a Pose!"],"quiz-edka":[4,"Wielki quiz Edka","Edek’s Big Quiz"],"wodna-arena":[4,"Wodna arena","Splash Squad"],"edek-stars":[4,"Edek Stars","Edek Stars"],"robot-rush":[4,"Mayhem Dash","Mayhem Dash"],"turbo-deska":[2,"Turbo Deska","Turbo Board"],"turbo-wozek":[2,"Turbo Wózek","Turbo Cart"],"kontra-ges":[2,"Edek kontra Gęś","Edek vs Goose"],"podloga-to-lawa":[2,"Podłoga to lawa","The Floor Is Lava"],"mega-magnes":[2,"Mega Magnes","Mega Magnet"],"bar-mleczny":[2,"Bar mleczny Edka","Edek’s Polish Diner"],"noc-w-muzeum":[4,"Noc w muzeum","Museum After Dark"],"lody-gigant":[4,"Lody Gigant","Mega Scoops"],"glebia":[4,"Ocean Światła","Ocean of Light"],"fryzjer-edek":[4,"Edek fryzjer","Edek’s Salon"],"mega-myjnia":[4,"Mega Myjnia","Super Wash"],"na-rybach":[4,"Edek na rybach","Fishing with Edek"],"rozmontuj-edka":[4,"Edek w rozsypce","Edek Goes to Pieces"],"edek-rush":[4,"Edek Rush","Edek Rush"],"pod-ziemia":[4,"Edek pod ziemią","Edek Digs Deep"],"ping-pong-edka":[2,"Ping-pong Edka","Edek's Table Tennis"],"szachy-edka":[2,"Szachy Edka","Edek Chess"],"turbo-basket":[2,"Turbo Basket","Turbo Basket"],"mistrz-wiezy":[4,"Mistrz Wieży","Tower Master"],"cymbergaj-edka":[2,"Cymbergaj Edka","Edek's Air Hockey"],"warcaby-edka":[2,"Warcaby Edka","Edek’s Checkers"],"edek-na-linie":[4,"Edek na linie","Edek on a Line"],"neon-drift":[4,"NEON Drift","NEON Drift"],"wielka-zjezdzalnia":[4,"Wielka Zjeżdżalnia","Mega Slide"],"magiczna-kolorowanka":[4,"Magiczna kolorowanka","Magic Colours"],"klocki-3d-edka":[4,"Klocki 3D Edka","Edek Bricks"],"wesole-cyferki":[2,"Wesołe cyferki","Happy Numbers"],"ogrodek-edka":[4,"Ogródek Edka","Edek’s Garden"],"zwierzakowo":[2,"Zwierzakowo","Pet Town"],"tajny-rysunek":[2,"Tajny Rysunek","Secret Sketch"],"domki-edka":[4,"Domki Edka","Edek’s Playhouses"],"edek-mowi":[2,"Edek mówi","Edek Says"],"pociag-kolorow":[2,"Pociąg kolorów","Colour Train"],"edek-szczyt":[4,"EDEK Szczyt","Edek Summit"],"skarby-edka":[4,"Skarby Edka","Treasure Hunt"],"magiczne-ksztalty":[2,"Magiczne kształty","Magic Shapes"],"edek-kart":[4,"EDEK Kart","EDEK Kart"],"edek-band":[4,"EDEK Band","EDEK Band"],"galaretkowe-edki":[4,"Galaretkowe Edki","Jelly Eds"],"kto-tak-robi":[2,"Kto tak robi?","What Makes That Sound?"],"moje-zoo":[4,"Moje Zoo","My Zoo"],"turbo-snieg":[4,"Turbo Śnieg","Turbo Snow"],"edek-parkour":[4,"EDEK Parkour","Edek Parkour"],"ubieramy-edka":[4,"Ubieramy Edka","Dress Up Edek"],"edek-miasto":[4,"EDEK Miasto","Edek City"],"traktor-edka":[4,"Traktor Edka","Edek’s Tractor"],"minigolf":[4,"Minigolf","Minigolf"],"pociag-donikad":[4,"Pociąg donikąd","Runaway Railway"],"edek-party":[4,"EDEK Party","EDEK Party"],"piaskownica":[4,"Piaskownica","Sandcastle Bay"],"dobranoc-edku":[2,"Dobranoc Edku","Goodnight Edek"],"wyspa-edka":[4,"Wyspa Edka","Edek Island"],"edek-kurier":[4,"Edek Kurier","Edek Express"],"edek-lampiony":[4,"Szlak lampionów","Lantern Trail"],"zlomowisko":[5,"Złomowisko","Scrapyard"],"przeprowadzka-gigantow":[5,"Przeprowadzka gigantów","Giant Movers"],"glina":[4,"Glina","Clay"],"ostatni-na-tratwie":[20,"Ostatni na tratwie","Last on the Raft"],"krol-gory":[20,"Król Góry","King of the Hill"],"krol-kanapy":[10,"Król Kanapy","Sofa King"],"squishy":[4,"Squishy","Squishy"],"pociag-bez-hamulcow":[5,"Pociąg bez hamulców","Runaway Train"],"drwal":[4,"Drwal","Lumberjack"],"czerwone-zielone":[20,"Czerwone Zielone","Red Light Green Light"],"fabryka-czekolady":[5,"Fabryka czekolady","Chocolate Factory"],"laweta":[5,"Laweta","Recovery Truck"],"winda-do-chmur":[4,"Winda do chmur","Elevator to the Clouds"],"lotnisko":[5,"Lotnisko","Airport"],"wielki-plac-budowy":[20,"Wielki plac budowy","The Big Build"],"kolor":[20,"KOLOR!","COLOUR!"],"wielki-karton":[20,"Wielki Karton","Big Box"],"wyspa-znika":[20,"Wyspa znika","Sinking Island"],"schronisko":[5,"Schronisko","Pet Shelter"],"kosiarka":[5,"Kosiarka","Mower"],"fabryka-robotow":[5,"Fabryka Robotów","Robot Factory"],"satysfakcja":[4,"Satysfakcja ASMR","Satisfaction ASMR"],"kolorowe-kulki":[5,"Kolorowe kulki","Marble Falls"],"jedno-cialo":[4,"Jedno ciało","One Body"],"port":[5,"PORT","Harbour"],"rozbiorka":[5,"Rozbiórka","Wrecking Crew"],"moja-wyspa":[5,"Rozbitkowie","Castaways"],"kopalnia":[5,"Kopalnia","Mine"],"remont":[4,"REMONT","Renovation"],"magazynier":[5,"Magazynier","Warehouse"],"gaski":[5,"Gąski","Goslings"],"wielka-ucieczka":[5,"Wielka ucieczka","The Great Escape"],"budowa":[5,"BUDOWA","Construction"],"korki":[4,"KORKI","Cat Jam"],"tor-dla-chomika":[4,"Tor dla chomika","Hamster Run"],"tsunami":[5,"TSUNAMI","Tsunami"],"gromada":[20,"Gromada","The Crowd"],"owocki":[4,"Owocki","Fruit Splash"],"gdzie-jest-edek":[5,"Gdzie jest Edek?","Where is Edek?"],"kamper-na-spolke":[5,"Kamper na spółkę","Camper Crew"],"policjanci-i-zlodzieje":[20,"Policjanci i złodzieje","Cops and Robbers"],"chowany":[5,"Chowany","Prop Hideout"]}
const portal=document.getElementById('roomEntry')
const page=location.pathname.split('/')[2]
const store=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem('ew.party.'+k);if(v)sessionStorage.setItem('ew.party.'+k,v);else sessionStorage.removeItem('ew.party.'+k)}catch{}}
const keep=(k,v)=>{try{if(v===undefined)return localStorage.getItem('ew.party.'+k);localStorage.setItem('ew.party.'+k,v)}catch{}}
let lang=new URLSearchParams(location.search).get('lang')
if(!['en','pl'].includes(lang)){try{lang=localStorage.getItem('edek.lang')}catch{}}
const pl=lang?lang==='pl':navigator.language.startsWith('pl')
const t=(a,b)=>pl?a:b
const blank=()=>Object.freeze({connected:false,room:'',me:'',host:'',players:Object.freeze([]),game:'',locked:false,capacity:0,nicks:Object.freeze({}),online:false})
let state=blank(), hush=6000, ws=null, want='', lastJoin='', going=false, retry=0, timer=0, quiet=0, message='', shadow, modal, pane, bar, bubbles, allowed=null
const code=x=>String(x||'').trim().toUpperCase().replace(/[- ]/g,'')
const valid=s=>/^[A-HJ-NP-Z2-9]{12}$/.test(s)
const incoming=(h=>code(new URLSearchParams(h).get('party')||(/^[A-Za-z0-9]{12}$/.test(h)?h:'')))(location.hash.slice(1))
const endpoint=document.querySelector('meta[name=ew-party]')?.content
const online=!!endpoint&&(()=>{try{return new URL(endpoint,location.href).host!==location.host}catch{return false}})()
// Link z zaproszeniem w aplikacji (Capacitor) ma prowadzić na stronę, a nie do wnętrza aplikacji.
const share=document.querySelector('meta[name=ew-share]')?.content||location.origin
// Gotowe słowa. Polskie przymiotniki w rodzaju męskim pasują do każdego zwierzaka z listy.
const WORDS=[
 ['Szybki','Wesoły','Dzielny','Sprytny','Turbo','Złoty','Tęczowy','Kosmiczny','Mądry','Skoczny','Śmiały','Błyskawiczny','Zielony','Niebieski','Wielki','Cichy'],
 ['Lis','Kot','Pies','Miś','Jeż','Bóbr','Słoń','Tygrys','Delfin','Pingwin','Królik','Żółw','Wilk','Orzeł','Smok','Robot'],
 ['Speedy','Happy','Brave','Clever','Turbo','Golden','Rainbow','Cosmic','Wise','Bouncy','Bold','Lightning','Green','Blue','Mighty','Quiet'],
 ['Fox','Cat','Dog','Bear','Hedgehog','Beaver','Elephant','Tiger','Dolphin','Penguin','Rabbit','Turtle','Wolf','Eagle','Dragon','Robot']]
const EMOTES=['👋','👍','😀','😮','🎉','👏','😅','🏆']
const roll=()=>[Math.floor(Math.random()*16),Math.floor(Math.random()*16)]
try { localStorage.removeItem('ew.party.custom') } catch {}
let nick=(keep('nick')||'').split(',').map(Number)
// Nick losujemy raz na urządzeniu: ten sam w każdej grze i w duchach przejazdów.
if(nick.length!==2||!nick.every(n=>Number.isInteger(n)&&n>=0&&n<16)){nick=roll();keep('nick',nick.join(','))}
// Profil na urządzeniu: losowy klucz (bez danych osobowych) i awatar Edka. Strona /profil/ pokazuje historię,
// znajomych z gier i rankingi, a kodem przenosi profil na inne urządzenie.
const profile=(()=>{let p;try{p=JSON.parse(localStorage.getItem('edek.profile.v1'))}catch{}
 if(!p||!/^[a-f0-9]{64}$/.test(p.pid)){p={pid:Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join(''),avatar:Math.floor(Math.random()*48)};try{localStorage.setItem('edek.profile.v1',JSON.stringify(p))}catch{}}
 if(!(Number.isInteger(p.avatar)&&p.avatar>=0&&p.avatar<848))p.avatar=0
 return p})()
const api=online&&(()=>{try{const u=new URL(endpoint,location.href);u.protocol=u.protocol==='ws:'?'http:':'https:';u.pathname=u.pathname.replace(/party$/,'profile');u.search='';return u.href}catch{return ''}})()
const name=n=>Array.isArray(n)&&n.length===2?(pl?WORDS[0][n[0]]+' '+WORDS[1][n[1]]:WORDS[2][n[0]]+' '+WORDS[3][n[1]]):''
const wireNick=()=>nick.slice()
const validHandle=v=>typeof v==='string'&&/^[a-zA-ZĄĆĘŁŃÓŚŹŻąćęłńóśźż]{2,13}[0-9]{0,3}$/u.test(v)?v:''
let handle=validHandle(keep('handle')), handleDraft=null, nameBusy=false, handleError=''
const shownName=id=>state.handles?.[id]||(id===state.me&&id?name(nick):name(state.nicks?.[id]))
function me(){return online?{pid:profile.pid,avatar:profile.avatar,handles:true}:{}}
// Po 30 s wspólnej gry online prosimy serwer o wpis do historii meczów (raz na grę w pokoju).
let together=0
const played=new Set()
function track(){
 const key=state.room+'/'+state.game,on=phase==='playing'&&state.connected&&state.online&&state.players.length>1&&!played.has(key)
 if(!on){clearTimeout(together);together=0;return}
 if(!together)together=setTimeout(()=>{together=0;if(state.connected&&state.players.length>1&&state.room+'/'+state.game===key&&send({type:'played'}))played.add(key)},30000)
}
function emit(data){window.dispatchEvent(new CustomEvent('edek:party',{detail:data}))}
function update(next){
  const prev=state
  state=next
  emit({type:'state',state})
  if(state.connected&&sendIdentity)shareIdentity()
  syncing(prev);if(phase!=='count')draw();dock();track()
  if(modal?.open&&!byId('roomQuestion')&&document.querySelector('dialog[open]')){modal.close();modal.showModal()}
}
function send(m){
  if(ws?.readyState!==1||ws.bufferedAmount>98304)return false
  try{const json=JSON.stringify(m);if(new TextEncoder().encode(json).length>12340)return false;ws.send(json);return true}catch{return false}
}
function invite(){return state.connected?(online?share+'/graj/#'+state.room:share+'/gry/'+state.game+'/#party='+state.room):''}
function cancel(){
  clearTimeout(timer);clearTimeout(quiet);quiet=0
  const prev=ws;ws=null
  if(prev)prev.close(1000)
}
function leave(){
  want='';lastJoin=''
  if(state.room){store("start."+state.room,null);store(state.room,null);store('auto.'+state.room,null)}
  send({type:'leave'})
  cancel()
  if(location.hash.startsWith('#party='))history.replaceState(null,'',location.pathname+location.search)
  message='';update(blank());modal?.close()
}
function fail(reason){
  lastJoin=(reason==='full'||reason==='offline'||reason==='limit')&&valid(want)?want:''
  cancel();want=''
  const labels={replaced:t('Pokój jest już otwarty w drugiej karcie.','Your room is open in another tab.'),limit:t('Spróbuj ponownie za chwilę.','Try again in a moment.'),full:t('Pokój jest pełny albo zamknięty.','This room is full or locked.'),expired:t('Nie ma takiego pokoju. Poproś o nowy kod.','Room not found. Ask for a new code.'),removed:t('Pokój jest teraz zamknięty.','The room is closed.')}
  message=labels[reason]||t('Brak połączenia z pokojem. Sprawdź internet i spróbuj ponownie.','Cannot reach the room. Check your connection and try again.')
  if(portal&&location.hash!=='#kod'){
   history.replaceState(null,'','#kod')
   for(const link of document.querySelectorAll('.language a'))link.hash='#kod'
  }
  update(blank());show()
}
function connect(join='',game=page,again=false){
  if(!endpoint||(!join&&!Object.hasOwn(games,game)))return fail('offline')
  join=code(join)
  if(join&&!valid(join)){message=t('Kod ma 12 znaków.','Enter a 12-character code.');draw();return}
  clearTimeout(timer)
  const prev=ws;ws=null;if(prev)prev.close(1000)
  if(!again)retry=0
  // Kod, do którego dołączamy: po zerwaniu przed pierwszym stanem (np. strona gry długo się wczytuje) próbujemy jeszcze raz.
  want=join
  if(!again||!state.connected){message=t('Łączę…','Connecting…');draw()}
  const uri=new URL(endpoint,location.href)
  if(uri.protocol==='http:')uri.protocol='ws:'
  if(uri.protocol==='https:')uri.protocol='wss:'
  // Serwer w internecie kieruje połączenie do obiektu pokoju jeszcze przed pierwszą wiadomością.
  const resume=join&&store(join)
  if(online)uri.search=join?'?room='+join+(resume?'&resume=1':''):'?new='+encodeURIComponent(game)
  let active
  try{ws=active=new WebSocket(uri)}catch{return fail('offline')}
  if(portal||modal?.open)draw()
  timer=setTimeout(()=>{if(ws===active){active.onclose=null;active.close();lost(active)}},10000)
  active.onopen=()=>{if(ws===active)send(join?{type:'join',room:join,token:resume,page,nick:wireNick(),...me()}:{type:'create',game,nick:wireNick(),...me()})}
  active.onmessage=e=>{
    if(ws!==active)return
    let m
    try{m=JSON.parse(e.data)}catch{return}
    if(m.type==='error')return fail(m.reason)
    if(m.type==='message'){
      if(m.game===state.game&&m.payload?.ewUI===1)return handleUI(m.from,m.payload)
      if(m.game===page&&m.game===state.game&&!staleMatch&&state.players.includes(m.from))emit({type:'message',from:m.from,payload:m.payload})
      return
    }
    if(m.type==='emote'){
      if(Number.isInteger(m.e)&&m.e>=0&&m.e<EMOTES.length&&state.players.includes(m.from)){pop(m.from,m.e);emit({type:'emote',from:m.from,emote:m.e})}
      return
    }
    if(m.type!=='state'||!valid(m.room)||!Object.hasOwn(games,m.game))return
    clearTimeout(timer);clearTimeout(quiet);quiet=0;retry=0;message=''
    lastJoin='';store(m.room,m.token)
    if(Array.isArray(m.games))allowed=new Set(m.games)
    // Klient milknie krócej, niż serwer trzyma gracza na liście, żeby gospodarz i gość zawsze widzieli to samo.
    if(Number.isFinite(m.soft))hush=Math.max(0,Math.min(6000,m.soft-2000))
    // Tylko pierwsze wejście z linku zaproszenia. Zmiana gry w pokoju nie zmienia strony.
    if(m.game!==page&&!state.room&&!Object.hasOwn(games,page)){
      if(going)return
      going=true
      active.close(1000)
      location.replace('/gry/'+m.game+'/?lang='+t('pl','en')+'#party='+m.room)
      return
    }
    if(location.hash!=='#party='+m.room)history.replaceState(null,'','#party='+m.room)
    const nicks={},handles={},avatars={}
    if(m.handles)for(const id of m.players){
     const verified=validHandle(m.handles[id])
     if(verified)handles[id]=verified
    }
    if(handles[m.me]&&handles[m.me]!==handle&&!nameBusy){
     handle=handles[m.me]
     keep('handle',handle)
    }
    if(m.nicks&&typeof m.nicks==='object')for(const id of m.players)if(nickOK(m.nicks[id]))nicks[id]=Object.freeze(m.nicks[id].slice(0,2))
    if(m.avatars&&typeof m.avatars==='object')for(const id of m.players)if(Number.isInteger(m.avatars[id])&&m.avatars[id]>=0&&m.avatars[id]<848)avatars[id]=m.avatars[id]
    update(Object.freeze({connected:true,me:m.me,host:m.host,room:m.room,players:Object.freeze(m.players.slice()),game:m.game,locked:m.locked,capacity:m.capacity,occupied:Math.max(m.players.length,Number.isInteger(m.occupied)?m.occupied:0),nicks:Object.freeze(nicks),handles:Object.freeze(handles),avatars:Object.freeze(avatars),online}))

  }
  active.onclose=e=>{
    if(going||ws!==active)return
    ws=null;clearTimeout(timer)
    // Poprzednia karta nie może na zmianę odbierać połączenia tej, która już wróciła.
    if(e.code===4000)return fail('replaced')
    if(e.code===4003)return fail('removed')
    if(e.code===4001)return fail('expired')
    lost(active)
  }
}
// Zerwane połączenie: w internecie próbujemy dłużej, a przez pierwsze sekundy gra niczego nie zauważa
// (serwer trzyma gracza na liście, gospodarz zostaje ten sam).
function lost(active){
  if(ws===active)ws=null
  const limit=online?12:3
  if(portal&&!state.room&&retry>=2)return fail('offline')
  const room=state.room||want
  if(room&&retry<limit){
    retry++
    message=t('Wznawiam połączenie…','Reconnecting…')
    clearInterval(poll);poll=0
    if(phase==='count')resetCountdown(message)
    ready.clear();waitingPage.clear();paintStatus();refresh();dock()
    if(!online)update(Object.freeze({...state,connected:false,players:[]}))
    else if(!quiet&&state.connected)quiet=setTimeout(()=>{quiet=0;if(!ws||ws.readyState!==1)update(Object.freeze({...state,connected:false,players:[]}))},hush)
    else draw()
    timer=setTimeout(()=>connect(room,page,true),online?Math.min(300*retry,2500):500*retry)
  }else fail('offline')
}
function element(tag,text,cls=''){
  const el=document.createElement(tag);el.className=cls;el.textContent=text;return el
}
function button(label,fn,cls=''){
  const b=element('button',label,cls);b.type='button';b.onclick=fn;return b
}
function speak(status){const el=portal?document.getElementById('roomMessage'):shadow?.querySelector('.status');if(el)el.textContent=status}
// Pokój korzysta z istniejącego kanału danych. Odpowiedź z /graj/ nie oznacza jeszcze gotowości gry.
let phase='lobby', ready=new Set(), acks=new Set(), tick=0, poll=0, trial=0, lastGo=0, sound, previous=[], feedbackTimer=0
const host=()=>state.connected&&state.me===state.host
const others=()=>state.players.filter(id=>id!==state.me)
const groupSize=()=>Math.max(state.players.length,state.occupied||0)
const fitsRoom=key=>Object.hasOwn(games,key)&&(!allowed||allowed.has(key))&&games[key][0]>=groupSize()
const signal=(op,n=trial)=>state.connected&&send({type:'data',game:state.game,payload:{ewUI:1,op,n}})
const byId=id=>shadow?.getElementById(id)
const displayGame=k=>games[k][pl?1:2]
function nativeStart(){
 if(window.EWMatch?.ready&&typeof window.EWMatch.start==='function')return {click:()=>window.EWMatch.start()}
 const selectors={'kanapa':'button[data-go="host"]','robot-rush':'#host','sciana-nadchodzi':host()?'#host':'#ready',
  'turbo-gol':'#start','wyspy-przyjazni':'#start','kolorowy-szal':'#start','quiz-edka':'button[data-a="startNet"]',
  'edek-stars':'button#play','turbo-deska':'#netRace .go','turbo-wozek':'#onlinePanel .go'}
 const labels={'balonowe-sumo':/^(Rozpocznij|Start match)$/i,'wodna-arena':/^(Zacznij mecz|Start match)$/i,'edek-geo':/^(Start dla dwojga|Start duo)$/i}
 return [...document.querySelectorAll(selectors[page]||'button')].find(el=>!el.disabled&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden'&&(!labels[page]||labels[page].test(el.textContent.trim())))
}
const extraMatches={"sniezki":1,"ekipa-od-sniegu":1,"truck":1,"akwarium":1,"misie-u-lekarza":1,"straz-pozarna":1,"restauracja":1,"supermarket":1,"fabryka-zabawek":1,"kontra-ges":1,"podloga-to-lawa":1,"mega-magnes":1,"bar-mleczny":1,"noc-w-muzeum":1,"lody-gigant":1,"glebia":1,"fryzjer-edek":1,"mega-myjnia":1,"na-rybach":1,"rozmontuj-edka":1,"edek-rush":1,"pod-ziemia":1,"szachy-edka":1,"turbo-basket":1,"mistrz-wiezy":1,"cymbergaj-edka":1,"warcaby-edka":1,"edek-na-linie":1,"neon-drift":1,"magiczna-kolorowanka":1,"wielka-zjezdzalnia":1,"klocki-3d-edka":1,"wesole-cyferki":1,"ogrodek-edka":1,"zwierzakowo":1,"edek-mowi":1,"tajny-rysunek":1,"pociag-kolorow":1,"domki-edka":1,"edek-szczyt":1,"skarby-edka":1,"magiczne-ksztalty":1,"galaretkowe-edki":1,"edek-band":1,"edek-kart":1,"moje-zoo":1,"turbo-snieg":1,"kto-tak-robi":1,"edek-parkour":1,"ubieramy-edka":1,"edek-miasto":1,"traktor-edka":1,"minigolf":1,"pociag-donikad":1,"edek-party":1,"piaskownica":1,"dobranoc-edku":1,"wyspa-edka":1,"edek-kurier":1,"edek-lampiony":1,"zlomowisko":1,"przeprowadzka-gigantow":1,"glina":1,"ostatni-na-tratwie":1,"krol-gory":1,"krol-kanapy":1,"squishy":1,"pociag-bez-hamulcow":1,"drwal":1,"czerwone-zielone":1,"fabryka-czekolady":1,"laweta":1,"winda-do-chmur":1,"lotnisko":1,"wielki-plac-budowy":1,"kolor":1,"wielki-karton":1,"wyspa-znika":1,"schronisko":1,"kosiarka":1,"fabryka-robotow":1,"satysfakcja":1,"kolorowe-kulki":1,"jedno-cialo":1,"port":1,"rozbiorka":1,"moja-wyspa":1,"kopalnia":1,"remont":1,"magazynier":1,"gaski":1,"wielka-ucieczka":1,"budowa":1,"korki":1,"tor-dla-chomika":1,"tsunami":1,"gromada":1,"owocki":1,"gdzie-jest-edek":1,"kamper-na-spolke":1,"policjanci-i-zlodzieje":1,"chowany":1}
// Serwer przechowuje wybór dla całej grupy. Gra w tle może nadal być poprzednią grą.
const waitingPage=new Set()
let pending=null,staleMatch=false,selectionTimer=0,selecting=''
const needsPage=()=>state.game!==page||staleMatch
const changing=()=>needsPage()||others().some(id=>waitingPage.has(id))
// Joining the full raft can trigger both a roster update and a ready check per player.
// A single acknowledgement suffices for the same host on the same connection.
let raftReadyAt=-1000,raftReadySocket=null,raftReadyHost=''
function announce(){
 if(needsPage())return signal('lobby')
 if(state.game!=='ostatni-na-tratwie')return loaded()&&signal('ready')
 if(!loaded())return false
 const now=performance.now()
 if(ws===raftReadySocket&&state.host===raftReadyHost&&now-raftReadyAt<180)return true
 if(!signal('ready'))return false
 raftReadySocket=ws;raftReadyHost=state.host;raftReadyAt=now
 return true
}
function enterGame(){
 if(going||!needsPage()||!state.connected||!Object.hasOwn(games,state.game))return
 going=true
 clearInterval(poll)
 // Token wznowienia zostaje tylko w tej karcie. Kod w linku nie zawiera tokenu.
 location.replace('/gry/'+state.game+'/?lang='+t('pl','en')+'#party='+state.room)
}
function countdown(){
 const n=crypto.getRandomValues(new Uint32Array(1))[0]>>>1
 if(signal('count',n))startCount(n)
}
function startSelected(){
 if(!canStart())return refresh()
 if(!changing())return countdown()
 pending={game:state.game,players:[...state.players],expires:Date.now()+40000}
 if(needsPage()){
  store('start.'+state.room,JSON.stringify(pending))
  if(!store('start.'+state.room)){
   pending=null;return speak(t('Włącz pamięć sesji, żeby zmienić grę.','Enable session storage to change games.'))
  }
 }
 if(!signal('load')){
  store('start.'+state.room,null);pending=null;return refresh()
 }
 refresh()
 if(needsPage())enterGame()
 else standby()
}
function restoreStart(){
 const key='start.'+state.room,raw=store(key)
 if(!raw)return
 store(key,null)
 try{
  const req=JSON.parse(raw)
  if(host()&&req.game===page&&req.game===state.game&&req.expires>Date.now()&&Array.isArray(req.players))pending=req
 }catch{}
}
function loaded(){
 if(needsPage())return false
 if(Object.hasOwn(extraMatches,page)&&!window.EWMatch?.ready)return false
 if(page==='turbo-wozek'&&!document.getElementById('onlinePanel'))return false
 return document.readyState!=='loading'&&ws?.readyState===1&&state.connected&&
  (page!=='turbo-deska'||window.EdekDuoOnline?.state==='ready')&&
  (page!=='sciana-nadchodzi'||host()||!!nativeStart())
}
function canStart(){
 if(!host()||pending||selecting||going||ws?.readyState!==1||state.players.length<2||phase!=='lobby')return false
 return others().every(id=>ready.has(id)||waitingPage.has(id))&&(changing()||loaded()&&(page==='sciana-nadchodzi'||!!nativeStart()))
}
function refresh(){
 const b=byId('launch')
 if(!b||phase!=='lobby')return
 const ok=canStart(), waiting=state.players.length<2
 b.disabled=!ok
 const txt=selecting?t('Zmieniamy grę…','Changing game…'):pending?t('Wczytujemy grę…','Loading game…'):ok?t('Zagraj!','Play!'):waiting?(state.locked?t('Otwórz pokój, aby kogoś zaprosić','Unlock the room to invite a player'):t('Czekamy na drugiego gracza','Waiting for a second player')):t('Wczytujemy grę…','Loading game…')
 if(b.textContent!==txt)b.replaceChildren(...(ok?[icon('play')]:[]),document.createTextNode(txt))
}
function standby(){
 clearInterval(poll);poll=0
 if(phase!=='lobby'||!state.connected||state.players.length<2&&!pending)return
 let n=0
 function check(){
  if(!host()){if(announce())clearInterval(poll);return}
  if(pending&&!going){
   const same=pending.players.length===state.players.length&&pending.players.every(id=>state.players.includes(id))
   if(Date.now()>pending.expires||pending.game!==state.game||state.players.some(id=>!pending.players.includes(id))){
    pending=null;speak(t('Sprawdź graczy i kliknij Zagraj ponownie.','Check the players and press Play again.'))
   }else if(same&&!changing()&&others().every(id=>ready.has(id))&&loaded()&&(page==='sciana-nadchodzi'||nativeStart())){
    pending=null;clearInterval(poll);return countdown()
   }else if(!(n%6))signal('load')
  }
  refresh()
  if(canStart())clearInterval(poll)
  else if(!(n++%6))signal('check')
 }
 poll=setInterval(check,300);check()
}
function syncing(prev){
 const joined=state.connected&&(!prev.connected||prev.room!==state.room)
 const chosen=state.connected&&prev.game!==state.game
 const changed=chosen||prev.host!==state.host||prev.players.join()!==state.players.join()
 if(chosen||!state.connected||prev.host!==state.host){
  clearTimeout(selectionTimer);selecting='';pending=null
  ready.clear();waitingPage.clear()
  if(chosen&&phase==='playing'){staleMatch=true;hideResults()}
  if(chosen){phase='lobby';clearInterval(tick)}
 }
 if(joined)restoreStart()
 for(const id of waitingPage)if(!state.players.includes(id))waitingPage.delete(id)
 if(!state.connected||joined||changed&&phase==='count'||state.players.length<2){
  clearInterval(tick);clearInterval(poll);phase='lobby';trial=0
  if(!state.connected||joined||prev.host!==state.host)ready.clear()
 }
 if(!state.connected){previous=[];if(!state.room)byId('roomQuestion')?.close();return}
 if(phase==='lobby'&&host()&&!pending)unlockAfterRound()
 for(const id of ready)if(!state.players.includes(id))ready.delete(id)
 if(phase==='lobby'&&(joined||changed)){mount();if(modal&&!modal.open){modal.showModal();modal.scrollTop=0}}
 if(joined||changed||retry===0&&phase==='lobby'&&state.players.length>1&&!poll)standby()
}
function unlockAfterRound(){
 if(store('auto.'+state.room)){
  if(state.locked)send({type:'lock',value:false})
  store('auto.'+state.room,null)
 }
}
function resetCountdown(reason){
 clearInterval(tick);phase='lobby';trial=0
 if(host())unlockAfterRound()
 message=reason||'';show();standby()
}
function startCount(n){
 byId('roomQuestion')?.close();clearInterval(poll);phase='count';trial=n;acks.clear()
 let step=3
 show()
 function digit(){
  const c=byId('count');if(!c)return
  c.textContent=String(step)
  c.animate?.([{transform:'scale(.6)',opacity:.4},{transform:'scale(1.13)',offset:.42},{transform:'scale(1)'}],{duration:380})
  ding(step===1?850:560)
 }
 digit()
 if(host()&&!state.locked&&state.capacity>2){
  if(send({type:'lock',value:true}))store('auto.'+state.room,'1')
 }
 if(!host()){
  signal('ack')
  if(page==='sciana-nadchodzi')nativeStart()?.click()
 }
 tick=setInterval(()=>{
  if(--step>0)return digit()
  if(host()){
   if(!others().every(id=>acks.has(id))||!nativeStart()||!signal('go')){
    signal('cancel');return resetCountdown(t('Sprawdź połączenie i spróbuj jeszcze raz.','Check the connection and try again.'))
   }
   launch()
  }else if(step< -4)resetCountdown(t('Czekamy na gospodarza.','Waiting for the host.'))
 },800)
}
function launch(){
 clearInterval(tick);phase='playing';lastGo=performance.now();message=''
 modal?.close();dock();track()
 if(host())nativeStart()?.click()
}
function handleUI(from,m){
 if(!state.connected||!state.players.includes(from))return
 if((m.op==='ready'||m.op==='lobby')&&phase==='lobby'){
  const here=m.op==='ready'
  if(here){waitingPage.delete(from);ready.add(from)}
  else{ready.delete(from);waitingPage.add(from)}
  paintStatus();refresh()
  return
 }
 // Tylko gospodarz aktywnej rundy może wznowić grę gotowego gościa.
 // Nie wywołujemy ponownie EWMatch.start ani nie resetujemy innych graczy.
 if(host()){
  if(phase==='playing'&&m.op==='ready'&&Object.hasOwn(extraMatches,page)&&state.game===page&&!staleMatch){
   send({type:'data',game:page,payload:{ewUI:1,op:'resume',to:from}})
   return
  }
  if(m.op==='ack'&&phase==='count'&&m.n===trial)acks.add(from)
  return
 }
 if(from!==state.host)return
 if(m.op==='resume'&&m.to===state.me&&phase==='lobby'&&Object.hasOwn(extraMatches,page)&&loaded()&&state.players.length>=2)return launch()
 if(m.op==='load'&&phase==='lobby'&&needsPage())return enterGame()
 if(m.op==='check'&&phase==='lobby')announce()
 if(m.op==='count'&&phase==='lobby'&&loaded()&&Number.isInteger(m.n))startCount(m.n)
 if(m.op==='go'&&phase==='count'&&m.n===trial)launch()
 if(m.op==='cancel'&&phase==='count'&&m.n===trial)resetCountdown()
 if(m.op==='room'&&phase==='playing')location.reload()
}
function armAudio(){
 try{sound??=new (window.AudioContext||window.webkitAudioContext)();if(sound.state==='suspended')sound.resume().catch(()=>{})}catch{}
}
function ding(freq){
 if(sound?.state!=='running')return
 const o=sound.createOscillator(),v=sound.createGain(),now=sound.currentTime
 o.connect(v);v.connect(sound.destination);o.frequency.value=freq
 v.gain.setValueAtTime(.035,now);v.gain.exponentialRampToValueAtTime(.0001,now+.20);o.start();o.stop(now+.22)
}
const paths={
 games:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 play:'M7 4L20 12 7 20Z',share:'M8 11l9-6M8 13l9 6M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 copy:'M8 8h13v13H8zM15 4V3H3v12h1',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 group:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21a7 7 0 0 1 14 0M17 5a4 4 0 0 1 0 7M18 15q4 1 4 6',
 dice:'M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',close:'M6 6l12 12M18 6L6 18',right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',
 crown:'M3 6l5 4 4-7 4 7 5-4-2 11H5zM6 21h12',check:'M4 12l5 5L20 6',exit:'M10 3H4v18h6M10 12h11M16 7l5 5-5 5',
 down:'M5 9l7 7 7-7',home:'M2 11L12 3l10 8M5 10v11h5v-6h4v6h5V10'}
function icon(k){
 const el=document.createElementNS('http://www.w3.org/2000/svg','svg')
 el.setAttribute('viewBox','0 0 24 24');el.setAttribute('aria-hidden','true')
 el.innerHTML='<path d="'+paths[k]+'" fill="'+(['play','crown'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>'
 return el
}
function action(k,title,fn,cls='',only=false){
 const el=button(only?'':title,fn,cls);el.prepend(icon(k));el.setAttribute('aria-label',title);el.title=title;return el
}
function img(src,alt=''){const im=element('img','');im.src=src;im.alt=alt;im.draggable=false;return im}
function gameCover(key){
 const im=element('img','')
 im.alt='';im.draggable=false;im.loading='lazy';im.decoding='async'
 im.src='/gry/'+key+(key==='turbo-deska'?'/podglad.jpg':key==='restauracja'&&!pl?'/cover-en.webp':key==='supermarket'&&!pl?'/cover-en.webp':key==='fabryka-zabawek'&&!pl?'/cover-en.webp':key==='chowany'&&!pl?'/cover-en.webp':key==='policjanci-i-zlodzieje'&&!pl?'/cover-en.webp':key==='gdzie-jest-edek'&&!pl?'/cover-en.webp':key==='gromada'&&!pl?'/cover-en.webp':key==='korki'&&!pl?'/cover-en.webp':key==='wielka-ucieczka'&&!pl?'/cover-en.webp':'/cover.webp')
 return im
}
function avatar(v){
 const el=element('span','','avatar')
 el.style.background=['#ffd848','#66e8f3','#ff8fb1','#9be86a','#b69cff','#ff9d4d','#4da3ff','#f4f4f4'][v%8]
 const photo=img('/profil/av/'+Math.floor(v/8)+'.webp')
 if(v>=48)photo.classList.add('galleryPhoto')
 el.append(photo);return el
}
let draft=null,editPart=0,sendIdentity=false,nickTimer
const nickOK=n=>Array.isArray(n)&&n.length===2&&n.every(v=>Number.isInteger(v)&&v>=0&&v<16)
const profileOK=p=>p&&/^[a-f0-9]{64}$/.test(p.pid)&&Number.isInteger(p.avatar)&&p.avatar>=0&&p.avatar<848
function shareIdentity(){
 if(!online||!state.connected||!sendIdentity||ws?.readyState!==1)return
 if(send({type:'nick',nick:wireNick(),avatar:profile.avatar}))sendIdentity=false
}
function matchStorage(){
 if(!online)return
 let p,n
 try{
  p=JSON.parse(localStorage.getItem('edek.profile.v1'))
  const raw=keep('nick')
  if(/^\d{1,2},\d{1,2}$/.test(raw))n=raw.split(',').map(Number)
 }catch{return}
 if(!profileOK(p)||!nickOK(n)||p.fromServer)return
 const nextHandle=validHandle(keep('handle')), changedHandle=handle!==nextHandle
 const changed=changedHandle||profile.avatar!==p.avatar||nick.join()!==n.join()
 if(changedHandle){
  handle=nextHandle
  if(state.connected)send({type:'handle'})
 }
 profile.pid=p.pid
 if(!changed)return
 if(nick.join()!==n.join()){draft=null}
 profile.avatar=p.avatar;nick=n
 syncNick()
}
window.addEventListener('storage',e=>{
 if(e.key==='ew.party.handle'||e.key==='ew.party.nick'||e.key==='edek.profile.v1')matchStorage()
})
function syncNick(){
 sendIdentity=true;clearTimeout(nickTimer);nickTimer=setTimeout(shareIdentity,90)
 const box=byId('nickname'),focus=shadow?.activeElement
 if(box){
  const restore=focus&&box.contains(focus)
  box.replaceWith(nickRow())
  if(restore)byId('pickName')?.focus({preventScroll:true})
 }
 const card=shadow?.querySelector('.person.self')
 if(card){
  card.querySelector('.who strong').textContent=shownName(state.me)
  const prev=card.querySelector('.avatar'),next=avatar(profile.avatar)
  next.append(prev.querySelector('.dot'));prev.replaceWith(next)
 }
}
async function saveHandle(value){
 if(!api||nameBusy)return false
 nameBusy=true
 handleError=''
 const showNote=()=>{
  const n=byId('handleStatus')
  if(n)n.textContent=handleError||(nameBusy?t('Zapisuję…','Saving…'):'')
  if(byId('handleSave'))byId('handleSave').disabled=nameBusy
  if(byId('nickCustom'))byId('nickCustom').disabled=nameBusy
 }
 showNote()
 try{
  const result=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'handle',pid:profile.pid,value}),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:globalThis.AbortSignal?.timeout?.(12000)})
  if(!result.ok)throw Object.assign(Error('handle'),{status:result.status})
  const data=await result.json()
  if(data.handle!==value)throw Error('handle')
  handle=value;keep('handle',handle)
  handleDraft=null
  if(state.connected)send({type:'handle'})
  return true
 }catch(e){
  handleError=e.status===400?t('Spróbuj innego nicku.','Try another nickname.'):
   e.status===429?t('Odczekaj 15 sekund.','Wait 15 seconds.'):
   e.status===403?t('Po zgłoszeniach przez dobę wybieraj gotowe słowa.','Following reports, use preset words for 24 hours.'):
   t('Nie udało się zapisać. Spróbuj za chwilę.','Could not save. Try again.')
  if(!byId('handleStatus'))speak(handleError)
  return false
 }finally{nameBusy=false;showNote()}
}
async function chooseNick(next,confirmed=false){
 if(!nickOK(next)||nameBusy)return
 if(handle){
  const question=t('Zastąpić własny nick?','Replace your nickname?')
  const description=t('Twój nowy nick to ','Your new name will be ')+name(next)+'.'
  if(!confirmed&&state.room)return askRoom(question,description,t('Zmień','Change'),()=>chooseNick(next,true))
  if(!confirmed&&!confirm(question+' '+description))return
  if(!await saveHandle(''))return
 }
 handleDraft=null;handleError=''
 draft=null
 const changed=nick.join()!==next.join()
 nick=next.slice()
 keep('nick',nick.join(','))
 syncNick()
 if(api&&changed){
  fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'set',pid:profile.pid,nick:wireNick(),avatar:profile.avatar})}).catch(()=>{})
 }
}
function nickKeys(e){
 if(!draft||!byId('pickName'))return false
 if(e.code==='Escape'){
  e.preventDefault();byId('pickName').click();return true
 }
 const pick=shadow.activeElement
 if(!pick?.classList.contains('word'))return false
 const words=pick.parentElement,i=[...words.children].indexOf(pick)
 const columns=getComputedStyle(words).gridTemplateColumns.split(' ').length
 const to={ArrowRight:i+1,ArrowLeft:i-1,ArrowDown:i+columns,ArrowUp:i-columns,Home:0,End:15}[e.key]
 if(!Number.isInteger(to))return false
 e.preventDefault()
 const dest=words.children[Math.max(0,Math.min(15,to))]
 pick.tabIndex=-1;dest.tabIndex=0;dest.focus()
 return true
}
function nickRow(){
 const box=element('div','','nickbox'),row=element('div','','nickrow')
 box.id='nickname'
 const toggle=button('',event=>{
  if(draft){hide();return}
  draft=nick.slice();editPart=0;handleDraft=handle;handleError='';fill(event.detail===0)
  requestAnimationFrame(()=>{
   if(!box.isConnected)return
   if(portal){box.scrollIntoView({block:'nearest'});return}
   if(!modal.open)return
   const gap=box.getBoundingClientRect().top-modal.getBoundingClientRect().top
   if(gap>12)modal.scrollTop+=gap-12
  })
 },'nickpick')
 toggle.id='pickName'
 const info=element('span','','nick')
 info.append(element('strong',handle||name(nick)),element('small',t('Zmień nick','Change name')))
 toggle.append(avatar(profile.avatar),info,icon('right'))
 toggle.setAttribute('aria-controls','nickEditor')
 const dice=action('dice',t('Losuj','Shuffle'),()=>{
  let next=roll();while(next.join()===nick.join())next=roll()
  chooseNick(next);byId('nickDice')?.focus({preventScroll:true})
 },'dice')
 dice.id='nickDice'
 row.append(toggle,dice)
 if(api){
  const a=element('a','','profile');a.href='/profil/?lang='+t('pl','en');a.target='_blank';a.rel='noopener'
  a.title=t('Mój profil','My profile');a.setAttribute('aria-label',a.title);a.append(icon('user'));row.append(a)
 }
 const edit=element('div','','nickedit');edit.id='nickEditor'
 box.append(row,edit)
 function hide(){
  draft=null;handleDraft=null;handleError='';fill();toggle.focus({preventScroll:true})
 }
 function fill(focus=false){
  toggle.setAttribute('aria-expanded',String(!!draft));edit.hidden=!draft
  edit.replaceChildren()
  if(!draft)return
  const swap=element('div','','nickparts'),words=element('div','','nickwords'),actions=element('div','','nickactions')
  for(let i=0;i<2;i++){
   const part=button('',()=>{editPart=i;fill(true)},'nickpart')
   part.append(element('span',i+1),element('strong',WORDS[(pl?0:2)+i][draft[i]]))
   part.id='nickPart'+i
   part.setAttribute('aria-pressed',String(i===editPart))
   swap.append(part)
  }
  words.setAttribute('role','group')
  words.setAttribute('aria-label',editPart?t('Drugie słowo','Second word'):t('Pierwsze słowo','First word'))
  WORDS[(pl?0:2)+editPart].forEach((w,i)=>{
   const pick=button(w,()=>{
    draft[editPart]=i
    if(!editPart){editPart=1;fill(true)}
    else{fill();byId('nickDone')?.focus({preventScroll:true})}
   },'word')
   pick.id='nickOpt'+i
   pick.tabIndex=i===draft[editPart]?0:-1
   pick.setAttribute('aria-pressed',String(i===draft[editPart]))
   words.append(pick)
  })
  const save=action('check',t('Gotowe!','Done!'),()=>{
   chooseNick(draft);byId('pickName')?.focus({preventScroll:true})
  },'aqua')
  save.id='nickDone'
  actions.append(button(t('Anuluj','Cancel'),hide),save)
  if(api){
   const form=element('form','','nickcustom'),input=document.createElement('input')
   input.id='nickCustom';input.maxLength=16;input.required=true
   input.placeholder=t('Twój nick','Your nickname');input.setAttribute('aria-label',input.placeholder)
   input.setAttribute('aria-describedby','nameRules handleStatus')
   input.autocomplete='off';input.spellcheck=false;input.autocapitalize='off';input.setAttribute('autocorrect','off')
   input.value=handleDraft??handle
   const submit=button(t('Zapisz','Save'),null,'aqua')
   submit.id='handleSave';submit.type='submit';submit.disabled=input.disabled=nameBusy
   const rules=element('div',t('Od 2 do 13 liter i do 3 cyfr na końcu. Bez danych osobowych.','Use 2 to 13 letters and up to 3 digits at the end. No personal details.'),'nameRules')
   rules.id='nameRules'
   const msg=element('div',handleError,'handleStatus')
   msg.id='handleStatus';msg.setAttribute('role','status')
   input.oninput=()=>{handleDraft=input.value;msg.textContent=handleError=''}
   form.onsubmit=async e=>{
    e.preventDefault()
    const value=input.value.normalize('NFC').trim()
    if(!value){input.focus();return}
    if(!await saveHandle(value))return
    draft=null;syncNick()
    byId('pickName')?.focus({preventScroll:true})
   }
   form.append(input,submit)
   edit.append(form,rules,msg,element('div',t('lub wybierz dwa słowa','or pick two words'),'nameOr'))
  }
  edit.append(swap,words,actions)
  const selected=words.children[draft[editPart]]
  if(focus){selected.focus({preventScroll:true});words.scrollTop=selected.offsetTop-words.offsetTop-words.clientHeight/2+22}
 }
 fill()
 return box
}
// Własne potwierdzenie nie blokuje połączenia ani zegara w grze.
function askRoom(title,description,yes,run,stay=t('Anuluj','Cancel')){
 if(!state.room||byId('roomQuestion')?.open)return
 byId('roomQuestion')?.remove()
 const room=state.room,box=element('dialog','','roomQuestion')
 box.id='roomQuestion';box.setAttribute('aria-labelledby','roomPrompt')
 const heading=element('h2',title);heading.id='roomPrompt'
 const controls=element('div','','roomAnswers')
 const back=button(stay,()=>box.close(),'aqua stay')
 const ok=button(yes,()=>{
  box.close()
  if(state.room===room)run()
 },'exitRoom approve')
 controls.append(back,ok)
 box.append(img('/ew/word.webp'),heading,element('p',description),controls)
 box.onclose=()=>box.remove()
 for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click'])box.addEventListener(type,e=>e.stopPropagation())
 shadow.append(box);box.showModal();back.focus()
}
function confirmLeave(){
 if(!state.room){leave();return}
 askRoom(t('Opuścić pokój?','Leave this room?'),displayGame(state.game)+' · '+state.players.length+'/'+state.capacity,t('Opuść pokój','Leave room'),()=>{
  leave();location.replace(location.pathname+location.search)
 },t('Zostaję','Stay'))
}
function dismiss(){
 if(phase==='count')return
 if(state.room){modal.close();dock();return}
 confirmLeave()
}
function badge(text){const b=element('span',text,'tag');return b}
function tile(key,interactive){
 const chosen=key===(state.game||page),g=games[key]
 const el=interactive?button('',()=>{
  if(chosen||phase==='count'||!host())return
  const choose=()=>window.EdekParty.switchGame(key)
  if(phase==='playing')return askRoom(t('Zakończyć rundę?','End this round?'),displayGame(key)+' · '+t('Nowa gra ruszy po kliknięciu „Zagraj!”.','The new game starts when you press Play!'),t('Zmień grę','Change game'),choose)
  choose()
 },'tile'):element('div','','tile')
 if(interactive){el.dataset.game=key;el.setAttribute('aria-pressed',String(chosen))}
 el.append(gameCover(key),element('strong',displayGame(key)))
 const range=g[0]===2?'2':'2-'+g[0]
 const count=groupSize()
 const cap=badge(interactive&&count?count+'/'+g[0]:range+t(' graczy',' players'))
 const description=t('Gra dla ','For ')+range+t(' osób',' players')
 cap.title=description
 if(interactive)el.setAttribute('aria-label',displayGame(key)+'. '+description+'. '+count+t(' w pokoju',' in the room'))
 cap.prepend(icon('group'));el.append(cap)
 if(interactive&&chosen){const mark=element('span','','mark');mark.append(icon('check'));el.append(mark)}
 return el
}
// Kolejność ustalamy przy wejściu do pokoju. Zmiana gry przesuwa wyłącznie zaznaczenie.
let shelfRoom='',firstGame='',shelfLeft=0,allShown=false,seats=0
function shelf(){
 if(shelfRoom!==state.room){shelfRoom=state.room;firstGame=state.game;shelfLeft=0;allShown=false;seats=0}
 const total=groupSize()
 const keys=[firstGame,...Object.keys(games).filter(k=>k!==firstGame)]
  .filter(k=>k===state.game||!allowed||allowed.has(k))
 const good=keys.filter(k=>games[k][0]>=total),small=keys.filter(k=>games[k][0]<total)
 const head=element('div','','pickHead'),row=element('div','','pickTitle')
 const title=element('h3','')
 const options=element('div','','gameFilters'),note=element('div','','gameReason')
 const box=element('div','','shelf'),strip=element('div','','strip')
 strip.id='gameChoices';strip.setAttribute('aria-label',t('Wybierz grę','Choose a game'))
 options.setAttribute('role','group');options.setAttribute('aria-label',t('Liczba graczy','Number of players'))
 note.setAttribute('role','status')
 const l=action('left',t('Poprzednie gry','Previous games'),()=>step(-1),'arrow',true)
 const r=action('right',t('Następne gry','More games'),()=>step(1),'arrow',true)
 function step(dir){
  const child=strip.querySelector('.tile')
  if(!child)return
  const w=child.offsetWidth+9
  strip.scrollBy({left:dir*w*Math.max(1,Math.round(strip.clientWidth/w)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 }
 function edges(){
  l.disabled=strip.scrollLeft<2
  r.disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2
 }
 const toggle=button('',()=>{
  if(!allShown)shelfLeft=strip.scrollLeft
  allShown=!allShown;seats=0;paint()
  if(!allShown){
   strip.scrollLeft=shelfLeft
   const selected=strip.querySelector('[aria-pressed=true]')
   if(selected){
    const bounds=strip.getBoundingClientRect(),card=selected.getBoundingClientRect()
    if(card.left<bounds.left)strip.scrollLeft+=card.left-bounds.left-3
    else if(card.right>bounds.right)strip.scrollLeft+=card.right-bounds.right+3
   }
  }
  if(allShown)head.scrollIntoView({block:'start'})
  else head.scrollIntoView({block:'nearest'})
 },'allGames')
 toggle.setAttribute('aria-controls',strip.id)
 row.append(title,toggle)
 for(const [n,label] of [[0,t('Wszystkie','All')],[2,t('Tylko 2','2 only')],[4,t('2-4 osoby','2-4 players')]]){
  if(n&&!keys.some(k=>games[k][0]===n))continue
  const b=button(label,()=>{
   seats=n;paint();head.scrollIntoView({block:'start'})
  })
  b.dataset.seats=n;b.setAttribute('aria-controls',strip.id)
  options.append(b)
 }
 function reason(k){
  note.classList.add('notice')
  note.textContent=displayGame(k)+t(' ma tylko 2 miejsca. Jest was ',' only has 2 spots. Your group has ')+total+t('. Wybierz „2-4 osoby”.','. Pick “2-4 players”.')
 }
 function limitTile(k){
  const b=button('',()=>reason(k),'gameLimit')
  const cap=badge(t('Tylko 2','2 only'));cap.prepend(icon('lock'))
  b.append(gameCover(k),element('strong',displayGame(k)),cap)
  b.setAttribute('aria-label',displayGame(k)+t('. Tylko dla 2 osób. Dlaczego?','. Two players only. Why?'))
  return b
 }
 function paint(){
  box.classList.toggle('all',allShown);head.classList.toggle('open',allShown)
  title.textContent=allShown?t('Wybierz grę','Choose a game'):t('Gra w pokoju','Room game')
  toggle.replaceChildren(icon(allShown?'close':'games'),document.createTextNode(allShown?t('Zwiń','Show less'):t('Zmień grę','Change game')))
  if(!allShown)toggle.append(element('span',keys.length))
  toggle.setAttribute('aria-expanded',String(allShown))
  options.hidden=!allShown||options.children.length<3
  for(const b of options.children)b.setAttribute('aria-pressed',String(+b.dataset.seats===seats))
  note.classList.remove('notice')
  note.textContent=''
  if(allShown&&small.length){
   if(seats===2)note.textContent=t('Jest was ','Your group has ')+total+t('. Tu mogą grać tylko 2 osoby.','. These games only fit 2.')
   else note.textContent=t('Jest was ','Your group has ')+total+t('. Możecie grać w ','. You can play ')+good.length+t(' gier.',' games.')
  }
  strip.replaceChildren()
  good.forEach(k=>{const el=tile(k,true);el.hidden=!!seats&&games[k][0]!==seats;strip.append(el)})
  if(allShown&&seats!==4)small.forEach(k=>strip.append(limitTile(k)))
  requestAnimationFrame(edges)
 }
 strip.onscroll=edges
 head.append(row,options,note);box.append(l,strip,r)
 pane.append(head);paint()
 return box
}
function paintStatus(){
 for(const dot of shadow?.querySelectorAll('[data-peer]')||[]){
  const id=dot.dataset.peer,ok=state.connected&&ws?.readyState===1&&(id===state.me||id===state.host||ready.has(id)||waitingPage.has(id))
  dot.classList.toggle('on',ok);dot.title=ok?t('Połączono','Connected'):t('Łączenie…','Connecting…')
  dot.setAttribute('aria-label',dot.title)
 }
}
function roster(){
 const grid=element('div','','players')
 const ids=[state.host,...state.players.filter(x=>x!==state.host)]
 grid.style.setProperty('--slots',state.capacity>5?Math.min(4,state.capacity):state.capacity)
 if(state.capacity>5){
  Object.assign(grid.style,{maxHeight:'min(40dvh,310px)',overflowY:'auto',gridAutoRows:'max-content',alignContent:'start',overscrollBehavior:'contain'})
 }
 for(let i=0;i<state.capacity;i++){
  const id=ids[i],own=id===state.me,card=element('div','','person')
  if(id){
   if(own)card.classList.add('self')
   const av=avatar(own?profile.avatar:state.avatars?.[id]??i*9)
   const dot=element('i','','dot');dot.dataset.peer=id;dot.setAttribute('role','img');av.append(dot)
   const text=element('div','','who')
   const role=element('small',id===state.host?t('Gospodarz','Host'):t('Gracz','Player'))
   if(id===state.host){role.prepend(icon('crown'));role.className='gold'}
   if(own)role.append(badge(t('Ty','You')))
   text.append(role,element('strong',shownName(id)||t('Gracz ','Player ')+(i+1)))
   if(!own&&state.handles?.[id]){
    const value=state.handles[id]
    const flag=button(t('Zgłoś nick','Report name'),()=>{
     askRoom(t('Zgłosić nick?','Report this name?'),t('Ukryjemy go dla wszystkich w tym pokoju. Zostaną dwa słowa.','Everyone in this room will see two preset words instead.'),t('Zgłoś','Report'),()=>{
      if(state.handles?.[id]===value)send({type:'reportHandle',id,value})
     })
    },'reportName')
    text.append(flag)
   }
   card.append(av,text)
   if(host()&&!own)card.append(action('close',t('Usuń gracza','Remove player'),()=>{
    askRoom(t('Usunąć gracza?','Remove player?'),shownName(id)+' · '+t('Zamkniemy też wejście do pokoju.','This also locks the room.'),t('Usuń gracza','Remove'),()=>{if(host()&&state.players.includes(id))send({type:'remove',id})})
   },'kick',true))
   if(previous.length&&!previous.includes(id)){card.classList.add('pop');ding(740);setTimeout(()=>ding(985),90)}
  }else{
   card.classList.add('empty')
   card.append(icon(state.locked?'lock':'user'),element('span',state.locked?t('Zamknięte','Locked'):t('Wolne miejsce','Open spot')))
   if(previous[i]&&!ids.includes(previous[i]))card.classList.add('depart')
  }
  grid.append(card)
 }
 previous=ids
 return grid
}
function invitation(){
 const row=element('div','','invite'),groups=state.room.match(/.{4}/g)
 const codeBtn=button('',()=>copy(state.room,codeBtn),'digits')
 codeBtn.title=t('Kopiuj kod pokoju','Copy room code')
 codeBtn.setAttribute('aria-label',codeBtn.title+' · '+groups.join(' '))
 groups.forEach((group,i)=>{
  if(i)codeBtn.append(' ')
  codeBtn.append(element('span',group,'codeGroup'))
 })
 const small=action('copy',t('Kopiuj kod','Copy code'),()=>copy(state.room,small),'copy')
 const big=action('share',t('Wyślij zaproszenie','Send invite'),async()=>{
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){
   try{await navigator.share({title:'EDEK World • '+displayGame(state.game),url:invite()});return}
   catch(e){if(e.name==='AbortError')return}
  }
  copy(invite(),big)
 },'aqua')
 if(groupSize()>=state.capacity){
  const full=element('span',t('Pokój pełny','Room full'),'full')
  full.prepend(icon('group'))
  row.append(codeBtn,small,full)
 }else row.append(codeBtn,small,big)
 return row
}
async function copy(txt,where){
 let ok=false
 try{await navigator.clipboard.writeText(txt);ok=true}catch{
  const inp=document.createElement('input');inp.value=txt;inp.readOnly=true;inp.className='manual'
  pane.append(inp);inp.focus();inp.select()
  try{ok=document.execCommand('copy')}catch{}
  if(!ok)return speak(t('Zaznacz i skopiuj powyższy tekst.','Select and copy the text above.'))
  inp.remove();where.focus()
 }
 byId('copied')?.remove();clearTimeout(feedbackTimer)
 const bubble=element('span',t('Skopiowano!','Copied!'),'success')
 bubble.id='copied';bubble.setAttribute('role','status');bubble.prepend(icon('check'));where.append(bubble)
 feedbackTimer=setTimeout(()=>bubble.remove(),2300)
}
// Jedno pole na cały kod. Spacje służą tylko do wyświetlania, także przy edycji w środku.
function wireCode(form,input,submit){
 const counter=form.querySelector('#progress'),paste=form.querySelector('#paste')
 const hint=t('Kod ma 12 znaków. Wpisz go lub wklej link z zaproszenia.','Enter the 12-character code or paste the invite link.')
 const chars=t('Sprawdź kod. Nie zawiera liter I, O ani cyfr 0, 1.','Check your code. It never contains I, O, 0 or 1.')
 const read=x=>code(x).replace(/\s/g,'')
 function warn(msg){
  input.setAttribute('aria-invalid','true')
  speak(msg)
  input.focus()
 }
 function format(){
  const raw=input.value
  const head=read(raw.slice(0,input.selectionStart)).replace(/[^A-Z0-9]/g,'').length
  const value=read(raw).replace(/[^A-Z0-9]/g,'').slice(0,12)
  input.value=value.match(/.{1,4}/g)?.join(' ')||''
  const pos=Math.min(input.value.length,head+Math.max(0,Math.floor((head-1)/4)))
  input.setSelectionRange(pos,pos)
  if(counter)counter.textContent=value.length+' / 12'
  const bad=/[IO01]/.test(value)
  input.setAttribute('aria-invalid',String(bad))
  speak(bad?chars:'')
 }
 function pasted(raw){
  const text=raw.trim()
  const match=text.match(/#(?:party=)?([A-Za-z0-9 -]+)$/i)
  const value=read(match?match[1]:text)
  if(!match&&/^[A-Z0-9]{1,11}$/.test(value)){
   const combined=read(input.value.slice(0,input.selectionStart)+value+input.value.slice(input.selectionEnd))
   if(combined.length<=12){
    input.setRangeText(value,input.selectionStart,input.selectionEnd,'end')
    format();input.focus();return
   }
  }
  if(!/^[A-Z0-9]{12}$/.test(value)){warn(hint);input.select();return}
  input.value=value;format();input.focus()
 }
 input.onbeforeinput=e=>{
  const p=input.selectionStart
  if(p!==input.selectionEnd)return
  if(e.inputType==='deleteContentBackward'&&input.value[p-1]===' ')input.setSelectionRange(p-2,p)
  if(e.inputType==='deleteContentForward'&&input.value[p]===' ')input.setSelectionRange(p,p+2)
 }
 input.oninput=format
 input.onpaste=e=>{
  const raw=e.clipboardData?.getData('text')
  if(!raw)return
  e.preventDefault();pasted(raw)
 }
 if(paste&&navigator.clipboard?.readText){
  paste.hidden=false
  paste.onclick=async()=>{
   try{const raw=await navigator.clipboard.readText();if(!input.disabled)pasted(raw)}
   catch{input.focus();speak(t('Wklej kod bezpośrednio w białym polu.','Paste your code directly into the white field.'))}
  }
 }
 if(input.value)format()
 form.onsubmit=e=>{
  e.preventDefault()
  if(submit.disabled||ws)return
  const value=read(input.value)
  if(!valid(value))return warn(value.length===12?chars:hint)
  if(nameBusy)return
  connect(value)
 }
}
function joinScreen(){
 const input=document.getElementById('roomCode'),go=document.getElementById('join')
 const form=input.form
 if(!form.dataset.ready){
  form.dataset.ready='true'
  if(valid(incoming))input.value=incoming
  wireCode(form,input,go)
  if(online)shadow.append(nickRow())
  if(location.hash&&!valid(incoming)&&!['#online','#kod'].includes(location.hash)&&!window.EdekGhost?.incoming()){
   message=t('Ten link jest niepełny. Wpisz kod albo poproś o nowe zaproszenie.','This link is incomplete. Enter the code or ask for another invite.')
  }
 }
 const busy=!!(ws||want||going)
 input.disabled=go.disabled=document.getElementById('paste').disabled=busy
 form.setAttribute('aria-busy',String(busy))
 speak(busy&&!retry?'':message)
}


function entry(){
 if(!endpoint)return pane.append(element('p',t('Tu działa tryb lokalny.','Local play is available here.')))
 const game=Object.hasOwn(games,page)
 if(game){
  pane.append(tile(page,false))
  const create=button(t('Stwórz pokój','Create a room'),()=>connect(),'sun create')
  create.disabled=!!ws
  pane.append(create,element('p',t('Zaproś znajomego linkiem.','Invite a friend with a link.')))
 }
 const form=element('form','','roomJoin'),input=document.createElement('input')
 input.placeholder=t('Kod pokoju','Room code');input.maxLength=14;input.autocomplete='off'
 input.setAttribute('aria-label',input.placeholder);input.autocapitalize='characters';input.spellcheck=false
 if(lastJoin)input.value=lastJoin
 const go=button(t('Dołącz','Join'),null,'aqua');go.type='submit';go.disabled=!!ws;form.append(input,go)
 wireCode(form,input,go)
 pane.append(element('h3',game?t('Masz kod?','Have a code?'):t('Wpisz kod od znajomego','Enter your friend’s code')),form)
 if(online)pane.append(nickRow())
 pane.append(element('p',t('Graj tylko ze znajomymi. Konto nie jest wymagane.','Only play with friends. No account needed.')))
}
function draw(){
 if(!pane)return
 if(portal)return joinScreen()
 const st=state,lead=host(),playing=phase==='playing'
 const y=modal.scrollTop,open=modal.open
 const oldStrip=open&&lead&&shelfRoom===st.room?byId('gameChoices'):null
 const stripY=oldStrip?.getBoundingClientRect().top
 const focusedGame=oldStrip&&shadow.activeElement?.dataset.game
 if(oldStrip&&!allShown)shelfLeft=oldStrip.scrollLeft
 const nickFocus=byId('nickname')?.contains(shadow.activeElement)?shadow.activeElement?.id:null
 const wordScroll=shadow.querySelector('.nickwords')?.scrollTop||0
 if(phase==='count'){draft=null}
 pane.replaceChildren();shadow.querySelector('footer').replaceChildren()
 const head=shadow.querySelector('header')
 head.hidden=phase==='count'
 const status=shadow.querySelector('.roomInfo')
 const onlineNow=st.connected&&ws?.readyState===1
 status.hidden=!st.room
 head.classList.toggle('inRoom',!!st.room)
 if(st.room){
  const summary=onlineNow?(st.locked?t('Zamknięty','Locked'):t('Połączono','Connected')):t('Łączenie…','Reconnecting…')
  status.classList.toggle('offline',!onlineNow)
  status.textContent=summary+' · '+st.players.length+'/'+st.capacity
 }
 const close=shadow.querySelector('header .close')
 close.title=st.room?t('Zwiń pokój','Minimise room'):t('Zamknij','Close')
 close.setAttribute('aria-label',close.title)
 close.replaceChildren(icon(st.room?'down':'close'))
 modal.className=phase==='count'?'counting':st.connected&&lead?'wide':'compact'
 shadow.getElementById('title').textContent=st.room?displayGame(st.game):Object.hasOwn(games,page)?t('Zagraj online','Play online'):t('Dołącz do gry','Join a game')
 if(!st.connected)entry()
 else if(phase==='count'){
  const counter=element('div','','counter');counter.id='count';counter.setAttribute('aria-live','assertive')
  pane.append(element('h2',displayGame(page)),counter,element('h2',t('Zaczynamy!','Get ready!')))
 }else{
  if(lead&&!playing){
   const steps=element('ol','','steps')
   const labels=[t('Zaproś','Invite'),t('Poczekaj','Wait'),t('Zagraj!','Play!')]
   labels.forEach((s,i)=>{
    const done=st.players.length>1&&i<2
    const li=element('li',s,done?'done':i===(st.players.length>1?2:0)?'now':'')
    const no=element('b',done?'':i+1);if(done)no.append(icon('check'));li.prepend(no);steps.append(li)
   })
   pane.append(steps)
  }
  if(!lead){
   pane.append(element('h3',t('Gra wybrana przez gospodarza','Host’s choice')),tile(st.game,false))
   if(st.online)pane.append(nickRow())
  }
  if(lead&&!st.locked&&!playing)pane.append(invitation())
  if(lead&&st.locked&&!playing)pane.append(button(t('Wejście zamknięte • Otwórz pokój','Room locked • Unlock'),()=>send({type:'lock',value:false}),'aqua'))
  const h=element('h3',t('Gracze','Players'))
  h.append(element('span',st.players.length+'/'+st.capacity,'headcount'))
  pane.append(h,roster());paintStatus()
  if(lead){
   pane.append(shelf())
   if(st.online)pane.append(nickRow())
   const lock=action('lock',t('Zamknij wejście','Lock room'),()=>send({type:'lock',value:!st.locked}),'lock')
   lock.setAttribute('role','switch');lock.setAttribute('aria-checked',String(st.locked))
   lock.append(element('small',t('Nikt nowy nie dołączy','No new players can join')),element('i',''))
   if(!playing)pane.append(lock)
  }
  const foot=shadow.querySelector('footer')
  if(playing){
   foot.append(action('play',t('Wróć do gry','Back to game'),()=>modal.close(),'sun'))
   if(lead)foot.append(button(t('Wszyscy do pokoju','Return everyone to room'),()=>{
    askRoom(t('Zakończyć rundę?','End this round?'),t('Wszyscy wrócą do pokoju.','Everyone will return to the room.'),t('Zakończ','End round'),()=>{if(host()&&signal('room'))location.reload()})
   },'back'))
  }else if(lead){
   const start=button('',startSelected,'sun start')
   start.id='launch';foot.append(start);refresh()
  }else{
   const wait=element('div',t('Czekamy na start gry','Waiting for the host to start'),'waiting')
   wait.setAttribute('role','status');foot.append(wait)
  }

 }
 if(open){
  const strip=byId('gameChoices')
  if(strip&&!allShown)strip.scrollLeft=shelfLeft
  modal.scrollTop=y
  if(strip&&oldStrip){
   // Przy przejściu między 2 a 4 miejscami panel graczy może zmienić wysokość.
   modal.scrollTop+=strip.getBoundingClientRect().top-stripY
   if(focusedGame)strip.querySelector('[data-game="'+focusedGame+'"]')?.focus({preventScroll:true})
  }
  const options=shadow.querySelector('.nickwords')
  if(options)options.scrollTop=wordScroll
  if(nickFocus)byId(nickFocus)?.focus({preventScroll:true})
 }
 speak(message)
}
// Emotki: mały przycisk przy krawędzi ekranu, tylko w pokoju online z co najmniej dwiema osobami.
function dock(){
 if(!bar)return
 const on=!!state.room&&phase!=='count'
 const live=state.connected&&ws?.readyState===1
 const label=live?t('Pokój','Room')+' '+state.players.length+'/'+state.capacity:t('Łączenie…','Reconnecting…')
 const home=bar.querySelector('.home')
 home.setAttribute('aria-label',label+' · '+(live?displayGame(state.game):''))
 home.querySelector('span').textContent=label
 bar.classList.toggle('offline',!live)
 bar.querySelector('.face').hidden=!live||phase!=='playing'||state.players.length<2
 bar.hidden=!on
 if(!on||bar.querySelector('.face').hidden||modal.open){bar.classList.remove('open');bar.querySelector('.face').setAttribute('aria-expanded','false')}
}
function pop(from,e){
 if(!bubbles)return
 const b=element('div',(from===state.me?t('Ty','You'):shownName(from)||t('Gracz','Player'))+'  '+EMOTES[e],'bubble')
 bubbles.append(b)
 while(bubbles.children.length>3)bubbles.firstChild.remove()
 setTimeout(()=>b.remove(),2600)
}
function mount(){
 if(shadow||!document.body)return
 const root=element('div','');root.id='ew-party'
 const container=portal?document.getElementById('joinIdentity'):document.body
 container.appendChild(root)
 const fonts=element('style',`@font-face{font-family:EWShow;src:url(/fonts/lilita-one-latin-400-normal.woff2) format("woff2");font-display:swap}
@font-face{font-family:EWShow;src:url(/fonts/lilita-one-latin-ext-pl-400-normal.woff2) format("woff2");font-display:swap;unicode-range:U+0100-024F}
@font-face{font-family:EWText;src:url(/fonts/nunito-latin-800-normal.woff2) format("woff2");font-weight:800;font-display:swap}
@font-face{font-family:EWText;src:url(/fonts/nunito-latin-ext-800-normal.woff2) format("woff2");font-weight:800;font-display:swap;unicode-range:U+0100-024F}
`);document.head.append(fonts)
 shadow=root.attachShadow({mode:'open'})
 shadow.innerHTML=`<style>

 :host{--sky:#65f4ff;--sun:#ffda3d;--muted:#c0d7ff;font:800 16px/1.26 EWText,system-ui,sans-serif;color-scheme:light;letter-spacing:normal;word-spacing:normal;white-space:normal;text-transform:none;text-shadow:none}
 *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
 [hidden],:empty:is(footer,.status){display:none!important}
 dialog{scroll-padding-bottom:132px;--muted:#c0d7ff;--sky:#65f4ff;--sun:#ffda3d;--pad:22px;position:fixed;inset:0;margin:auto;padding:0;width:min(94vw,730px);max-width:100%;max-height:95dvh;color:#fff;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:#6584c9 transparent;border:2px solid #799dff80;border-radius:32px;text-align:center;background:radial-gradient(ellipse at 82% -15%,#275ac4 0%,transparent 55%),linear-gradient(155deg,#1d348b,#10194e 75%);box-shadow:0 25px 85px #030623af,inset 0 2px #ffffff18;animation:open .24s ease-out}
 dialog::backdrop{background:#040b2cca;backdrop-filter:blur(5px)}
 dialog.compact{width:min(94vw,466px)}
 header,footer,.invite,.person,.nickrow,form,.steps,li,.shelf,.lock,.who small,.tag,button,a,.success,.mark,.waiting{display:flex;align-items:center;justify-content:center;gap:8px}
 header{height:74px;padding:8px var(--pad);justify-content:space-between;background:radial-gradient(1.7px 1.7px at 24% 32%,#fff8 85%,transparent) 0 0/78px 46px,radial-gradient(1px 1px at 66% 70%,#fff6 90%,transparent) 0 0/53px 41px}
 header img{width:93px;height:53px;object-fit:contain;filter:drop-shadow(0 3px 1px #0e164e66)}
 h2,h3,.sun,.aqua,.steps b,.waiting,.counter{font:400 26px/1.06 EWShow,system-ui,sans-serif;margin:0}
 h2{font-size:clamp(23px,4vw,32px);text-shadow:0 3px #101948}
 h3{font-size:21px;text-align:left;margin-top:3px}
 p{margin:0;color:var(--muted);font-size:14px}
 main{display:grid;grid-template-columns:100%;gap:10px;padding:0 var(--pad) 8px}
 .compact main{gap:14px;padding-bottom:20px}
 svg{width:22px;height:22px;flex-shrink:0;display:block}
 button,input,a{font:inherit;min-width:0;min-height:48px;padding:8px 14px;border:0;border-radius:15px;cursor:pointer;background:#ffffff19;color:#fff;text-decoration:none;transition:filter .15s,transform .15s,background .15s;touch-action:manipulation}
 button:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid white;outline-offset:2px}
 button:not(:disabled):active,a:active{transform:translateY(3px);box-shadow:none}
 @media(hover:hover){button:not(:disabled):hover,a:hover{filter:brightness(1.13);transform:translateY(-1px)}}
 button:disabled{cursor:default}
 .close,.profile,.arrow{width:48px;padding:0;flex-shrink:0}
 .close{border-radius:50%}
 .close svg{width:26px;height:26px}
 .steps{padding:10px 12px;justify-content:space-around;list-style:none;margin:0;background:#0917497a;border-radius:20px;font-size:16px}
 .steps li{color:#d0defb}
 .steps b{background:#3a548f;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;font-size:19px;color:#fff}
 .steps .done b{background:var(--sky);color:#082365}
 .steps .now{color:var(--sun)}
 .steps .now b{background:var(--sun);color:#142057}
 .invite{border-radius:19px;padding:8px 9px 11px;background:#dff5ff;color:#0c1c56;display:grid;grid-template-columns:minmax(0,1fr) auto auto}
 .invite button:focus-visible{outline-color:#1546b4}
 .invite .aqua{padding-inline:16px}
 .invite .full{display:flex;align-items:center;justify-content:center;gap:7px;min-height:48px;color:#0b475d;background:#98eee4;border:1px solid #68d4ca;border-radius:15px;padding-inline:12px;font:400 20px/1.1 EWShow,sans-serif}
 @media(min-width:681px){.invite .full{min-width:214px}}
 @media(max-width:370px){.invite .full{font-size:18px}}
 @media(min-width:681px) and (max-width:760px){.invite .aqua{font-size:19px;padding-inline:10px}}
 .invite button{position:relative;white-space:nowrap}
 .digits{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;align-items:center;font:700 clamp(25px,3.8vw,32px)/1.05 Consolas,ui-monospace,monospace;font-variant-numeric:tabular-nums;letter-spacing:.025em;padding:3px 0;background:white;box-shadow:inset 0 0 0 1px #a5cee9;color:#081d5b;direction:ltr}
 .codeGroup{text-align:center;position:relative;padding-left:.025em}
 .codeGroup+.codeGroup:before{content:'';position:absolute;left:0;top:10%;height:80%;width:2px;background:#b3d6ed;border-radius:2px}
 .copy{color:#184181;font-size:14px;padding:6px 9px;background:#c1e6fa;gap:5px}
 .copy svg{width:18px}
 .aqua{font-size:21px;background:linear-gradient(#6ffcf8,#2adfe9);box-shadow:0 4px #0c9bb9;color:#092155}
 .success{position:absolute;z-index:5;top:-28px;left:50%;transform:translateX(-50%);background:#00744f;border-radius:13px;font:800 14px EWText,sans-serif;color:white;padding:7px 11px;letter-spacing:normal;box-shadow:0 4px 12px #09193d5c}
 .success svg{width:18px;height:18px}
 .players{display:grid;grid-template-columns:repeat(var(--slots),minmax(0,1fr));gap:9px}
 .person{position:relative;padding:10px;background:linear-gradient(115deg,#344ba3,#263982);border:1px solid #91bbff60;border-radius:18px;justify-content:flex-start;min-height:78px}
 .person.empty{border:2px dashed #7ea1eb8c;background:#0b1a564f;justify-content:center;color:#c1d5ff;font-size:14px}
 .avatar{position:relative;width:58px;aspect-ratio:1/1;align-self:center;display:block;border:2px solid white;border-radius:50%;flex:none;box-shadow:0 3px 0 #111b60,inset 0 2px 6px #fff9}
 .avatar img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom;clip-path:circle(50%);filter:drop-shadow(0 1px 1px #06134b50)}
 .avatar img.galleryPhoto{object-fit:cover;object-position:center}
 .dot{position:absolute;width:15px;height:15px;right:-2px;bottom:0;background:#b3bcd2;border:3px solid #24357b;border-radius:50%}
 .dot.on{background:#50f79e}
 .who{min-width:0;text-align:left;margin-right:8px}
 .who small{font-size:12px;justify-content:flex-start;gap:4px;color:#d4e5ff}
 .who strong{font-size:16px;line-height:1.04;display:block;overflow-wrap:anywhere;margin-top:4px}
 .who small.gold{color:#ffdc4c}
 .who small svg{width:15px;height:15px}
 .tag{font-size:12px;padding:2px 6px;border-radius:9px;background:#71f6fc;color:#092155}
 .kick{position:absolute;right:-2px;top:-4px;width:48px;padding:0;justify-content:flex-end;align-items:flex-start;background:none;color:#cee1ff}
 .kick svg{margin:7px 5px 0 0;width:18px;height:18px}
 .players[style*="4"] .person:not(.empty){flex-direction:column;gap:3px;padding:7px 5px}
 .players[style*="4"] .who{margin:0;text-align:center}
 .players[style*="4"] small{justify-content:center}
 .players[style*="4"] strong{font-size:14px}
 .players[style*="4"] .avatar,.nickrow .avatar{width:42px}
 @media(min-width:681px){
  .wide .players{min-height:100px}
  .wide .players[style*="4"] .person:not(.empty){padding-block:3px;gap:2px}
  .wide .players[style*="4"] .avatar{width:39px}
  .wide .players[style*="4"] strong{margin-top:2px}
 }
 .shelf{min-width:0;gap:5px}
 .shelf button.tile:not(:disabled):is(:hover,:active){transform:none}
 .pickHead{margin:0;min-width:0}
 .pickHead.open{position:sticky;top:var(--head-height,74px);z-index:2;background:#152763;padding:6px 6px 8px;border-radius:16px;box-shadow:0 6px 10px #08133c66}
 .pickTitle{display:flex;align-items:center;justify-content:space-between;gap:5px}
 .pickTitle h3{margin:0}
 .allGames{min-height:44px;gap:7px;padding:7px 13px;border:1px solid #a6fffd;font:400 20px/1 EWShow,sans-serif;color:#092155;background:linear-gradient(#8ffff8,#39dbea);box-shadow:0 3px #1387bd;white-space:nowrap}
 .allGames span{font:900 13px/1 EWText,system-ui;background:#0b3071;color:white;padding:5px;border-radius:20px;min-width:25px}
 .allGames[aria-expanded=true]{color:white;background:#2c4389;border-color:#94b3fb;box-shadow:none}
 .allGames svg{width:19px;height:19px}
 .gameFilters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:8px}
 .gameFilters button{font-size:15px;min-height:44px;padding:4px 2px;border-radius:12px;background:#243d86;border:1px solid #5273c2}
 .gameFilters button[aria-pressed=true]{color:#10215a;background:var(--sun);border-color:#fff196}
 .gameReason{padding:7px 5px 0;color:#cbfaff;font-size:14px}
 .gameReason.notice{color:#fff08a}
 .gameReason:empty{display:none}
 .shelf.all{display:block}
 .shelf.all .arrow{display:none}
 .shelf.all .strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));scroll-snap-type:none;overflow:visible}
 .shelf.all :is(.tile,.gameLimit){min-width:0;scroll-margin-top:159px}
 .shelf.all .tile img,.gameLimit img{aspect-ratio:1.75}
 .shelf.all .tile strong,.shelf.all .gameLimit strong{font-size:14px;min-height:38px;line-height:1.08}
 .shelf.all .gameLimit{background:#1d2b63;color:#d9e2ff}
 .shelf.all .gameLimit img{filter:saturate(.25) brightness(.66)}
 .shelf.all .gameLimit .tag{background:#402334;color:#ffe7a9}
 @media(max-width:640px){.shelf.all .strip{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(max-width:470px){
  .shelf.all .strip{grid-template-columns:repeat(2,minmax(0,1fr))}
  .pickTitle h3{font-size:19px}.allGames{font-size:17px;padding:7px 9px;gap:5px}
  .gameFilters button,.gameReason{font-size:13px}
 }
 @media(max-width:355px){.pickTitle h3{font-size:17px}.allGames{font-size:16px}.gameFilters button{font-size:12px}}
 @media(max-height:490px){.pickHead.open{position:static}.shelf.all :is(.tile,.gameLimit){scroll-margin-top:10px}}

 .strip{display:flex;align-items:stretch;gap:9px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;touch-action:pan-x pan-y;scrollbar-width:none;padding:3px;scroll-padding:3px}
 .arrow{min-height:56px;width:48px}
 .arrow:disabled{opacity:.42}
 :is(.tile,.gameLimit){position:relative;background:#354f9e;flex:0 0 calc((100% - 27px)/4);border-radius:15px;border:2px solid #9dbfff52;color:#fff;padding:0;flex-direction:column;overflow:hidden;gap:0;justify-content:flex-start;scroll-snap-align:start}
 :is(.tile,.gameLimit) img{display:block;width:100%;aspect-ratio:2.08;object-fit:cover}
 :is(.tile,.gameLimit) strong{font-size:13px;padding:5px 3px;line-height:1.04;display:grid;place-items:center;flex:auto}
 :is(.tile,.gameLimit) .tag{position:absolute;right:4px;top:4px;color:#fff;background:#071138e8;gap:4px}
 :is(.tile,.gameLimit) svg{width:15px;height:15px}
 .tile[aria-pressed=true]{color:#10215a;border-color:var(--sun);background:var(--sun);box-shadow:0 0 0 1px var(--sun)}
 .mark{position:absolute;left:5px;top:5px;border-radius:50%;width:21px;height:21px;background:var(--sun)}
 div.tile{display:grid;grid-template-columns:39% 1fr;align-items:center;text-align:left;background:#293f90;border-color:#7591de}
 div.tile strong{font:400 22px/1.06 EWShow,sans-serif;padding:8px 10px 26px;place-items:start}
 div.tile .tag{left:calc(39% + 10px);bottom:6px;top:auto;right:auto}
 div.tile img{height:100%;min-height:84px;aspect-ratio:1.7}
 .compact .players{grid-template-columns:1fr 1fr}
 .compact .person{flex-direction:column;padding:8px;gap:4px}
 .compact .who{text-align:center;margin:0}
 .compact .who small{justify-content:center}
 .nickbox{min-width:0;container-type:inline-size}
 .nickrow{font-size:15px;justify-content:flex-start}
 .nickpick{flex:1;justify-content:flex-start;gap:10px;padding:6px 12px 8px 8px;border:1px solid #6f9af9;background:linear-gradient(115deg,#314a9d,#192d78);border-radius:18px}
 .nickpick svg{width:20px;margin-left:auto;color:var(--sky);transform:rotate(90deg)}
 .nickpick[aria-expanded=true]{border-color:var(--sky)}
 .nickpick[aria-expanded=true] svg{transform:rotate(-90deg)}
 .nick{display:flex;flex-direction:column;min-width:0;text-align:left;gap:2px;line-height:1.13}
 .nick strong,.nickpart strong{overflow-wrap:anywhere}
 .nick small{font-size:13px;color:var(--sky)}
 .dice,.profile{font-size:14px;color:var(--sky);background:#162663;border:1px solid #597ac6;flex:none}
 .who .reportName{font-weight:700;line-height:1.1;font-size:12px;min-height:32px;margin:3px auto 0;padding:4px 8px;border-radius:10px;color:#d4edff;box-shadow:none;background:#102153a6;text-decoration:underline;text-underline-offset:2px}
 .nickedit .nickcustom{display:flex;padding:0;margin:0 0 6px;gap:8px;width:100%;background:none}
 .nickedit .nickcustom input{font-size:16px;text-transform:none;text-align:left;letter-spacing:normal;padding:7px 10px;min-height:44px;width:0;flex:1}
 .nickedit .nickcustom button{flex:none;padding:6px 12px}
 .nameRules,.nameOr,.handleStatus{font-size:13px;font-weight:600;line-height:1.3;color:#d3e6ff;text-align:center}
 .nameOr{display:flex;align-items:center;gap:9px;margin:7px 0}
 .nameOr:before,.nameOr:after{content:'';height:1px;background:#8198d885;flex:1}
 .handleStatus{color:#ffe478}
 .nickedit{border-radius:17px;padding:8px;background:#07164c9c;margin-top:8px}
 .nickparts,.nickwords,.nickactions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
 .nickedit button{min-height:44px;font-size:15px;gap:5px;border-radius:12px;padding:4px}
 .nickpart{border:1px solid #84adff75;background:#1a3068}
 .nickpart span{display:grid;place-items:center;min-width:20px;height:20px;border-radius:50%;background:#ffffff28}
 .nickpart[aria-pressed=true]{color:#102464;background:var(--sun)}
 .nickpart[aria-pressed=true] span{background:#fffa}
 .nickwords{max-height:clamp(100px,calc(90dvh - 423px),316px);overflow-y:auto;scrollbar-width:thin;padding:5px;margin:6px -4px;scroll-padding:5px}
 .word{border:1px solid #86b0f860;background:linear-gradient(#2c49a0,#223780);box-shadow:0 2px #0b1340}
 .word[aria-pressed=true]{color:#092155;background:#79fff6;box-shadow:0 2px #2199cc}
 .nickactions{padding-bottom:4px}
 .nickactions .aqua{font-size:20px}
 .nickbox,.person,.who,h3,.bubble{overflow-wrap:anywhere;min-width:0}
 @container (min-width:353px){.nickwords{grid-template-columns:repeat(3,minmax(0,1fr))}.nickwords .word{font-size:13px}}
 @container (min-width:500px){.nickwords{grid-template-columns:repeat(4,minmax(0,1fr))}.nickwords .word{font-size:15px}}
 @container (max-width:389px){
  .nickpick{padding:5px 6px 7px;gap:6px}
  .nickpick svg{width:16px}
  .nick small{font-size:12px}
  .nickrow .dice{font-size:12px;flex-direction:column;gap:1px;padding:4px;min-width:48px}
  .nickpart,.nickwords .word{font-size:13px}
 }
 @container (max-width:319px){
  .nickpick svg{display:none}
  .nickrow .nickpick .avatar{width:36px}
  .nick small{font-size:11px}
  .nickedit .nickpart{font-size:12px;gap:3px}
  .nickpart span{min-width:15px;height:16px}
 }
 @media(max-width:500px){.players .person:not(.empty){flex-direction:column;gap:4px}.players .who{text-align:center;margin:0}.players .who small{justify-content:center}}
 .lock{justify-content:flex-start;background:#08174975;padding:5px 12px;font-size:15px}
 .lock small{color:var(--muted);font-size:13px}
 .lock i{margin-left:auto;background:#465c94;padding:4px;width:48px;border-radius:18px}
 .lock i:before{content:'';display:block;width:20px;height:20px;border-radius:50%;background:white;transition:transform .2s}
 .lock[aria-checked=true] i{background:#00ae8d}
 .lock[aria-checked=true] i:before{transform:translateX(20px)}
 .status{color:#fff3ad;padding:8px;background:#243777;font-size:15px}
 footer{position:sticky;bottom:0;z-index:2;background:#10194ef7;padding:11px var(--pad) max(10px,env(safe-area-inset-bottom));box-shadow:0 -6px 18px #09113233;flex-wrap:wrap}
 .sun,.waiting{min-height:58px;flex:1 0 100%;border-radius:18px;background:linear-gradient(#ffe961,#ffcb24);box-shadow:0 5px #ed8b12,inset 0 2px #fff584;color:#152054;font-size:29px}
 .sun:disabled,.waiting{box-shadow:inset 0 0 0 2px #6785da;background:#263f88;color:#edfaff;font-size:22px}
 .waiting{padding:9px 14px;line-height:1.2}
 .start:disabled:before,.waiting:before{content:'';border:3px solid #7693e7;border-top-color:var(--sky);border-radius:50%;width:16px;height:16px;animation:spin 1.6s linear infinite;flex:none}
 .leave,.back{font-size:14px;background:none;color:#c4d7ff;padding:0 6px}
 .leave svg{width:18px}
 form input,.manual{flex:1;width:100%;background:#eef7ff;color:#0d204c;cursor:text;user-select:text;font-size:17px;text-transform:uppercase;letter-spacing:1px}
 .manual{text-transform:none}
 form.roomJoin input{font:700 clamp(16px,4.7vw,21px)/1.15 Consolas,ui-monospace,monospace;text-align:center;padding:8px 4px;letter-spacing:0;border:2px solid #90caff}
 form.roomJoin input:focus{outline-color:var(--sky)}
 form.roomJoin input[aria-invalid=true]{border-color:#ffb1a3}
 form.roomJoin input::placeholder{font:800 16px EWText,system-ui,sans-serif;letter-spacing:0;text-transform:none;color:#466392}
 @media(max-width:350px){form.roomJoin{flex-direction:column}form.roomJoin button.aqua{width:100%}}
 .counting{width:min(86vw,440px);padding:30px 0}
 .counter{font-size:min(39dvh,180px);color:var(--sun);text-shadow:0 8px #fa8416,0 14px #08104f}
 .pop{animation:pop .38s ease-out}
 .depart{animation:depart .4s ease}
 @keyframes spin{to{transform:rotate(360deg)}}
 @keyframes pop{0%{opacity:0;transform:scale(.8)}65%{transform:scale(1.04)}100%{transform:none}}
 @keyframes depart{50%{opacity:.3;transform:scale(.9)}}
 @keyframes open{from{opacity:0;transform:translateY(38px)}}
 #emo{position:fixed;left:8px;top:50%;transform:translateY(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:6px;align-items:flex-start}
 ${page==='fryzjer-edek'?'@media(orientation:landscape){#emo{left:22%;top:9%;flex-direction:row}}':''}
 #emo[hidden]{display:none}
 #emo .face{width:46px;height:46px;min-height:0;padding:0;border-radius:50%;font-size:24px;background:#10163bcc;box-shadow:0 2px 10px #0006}
 #emo .set{display:none;flex-direction:column;gap:4px;background:#10163be6;padding:6px;border-radius:18px}
 #emo.open .set{display:flex}
 #emo .set button{width:42px;height:42px;min-height:0;padding:0;font-size:22px;background:transparent}
 #pops{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:6px;align-items:center;pointer-events:none}
 .bubble{background:#ffffffee;color:#10163b;padding:7px 14px;border-radius:16px;font-size:16px;box-shadow:0 4px 18px #0005;animation:up 2.6s ease forwards}
 @keyframes up{0%{opacity:0;transform:translateY(8px)}10%,80%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-8px)}}
 #emo .face,#emo .home{width:48px;height:48px;padding:0;border-radius:50%;background:#101b57db;color:white}
 #emo .set{display:none;grid-template-columns:1fr 1fr}
 #emo.open .set{display:grid;position:absolute;left:calc(100% + 6px);top:50%;transform:translateY(-50%);border:1px solid #7398ec;box-shadow:0 10px 24px #020f4266}
 @media(max-height:410px){#emo.open .set{grid-template-columns:repeat(4,1fr)}}
 #emo .set button{width:48px;height:48px}
 @media(max-width:680px){
 dialog,dialog.compact{--pad:14px;inset:auto 0 0;width:100%;margin:0 auto;border-radius:26px 26px 0 0;border-bottom:0;max-height:calc(100dvh - max(10px,env(safe-area-inset-top)))}
 dialog.counting{margin:auto;inset:0;border-radius:28px;width:86%}
 dialog.wide{--head-height:65px}
 header{height:65px}header img{width:72px;height:46px}
 main,.compact main{gap:9px}
 .steps{padding:6px 5px;align-items:flex-start;font-size:13px;gap:4px;line-height:1.13}
 .steps li{flex:1;flex-direction:column;gap:5px}
 .steps b{width:25px;height:25px;font-size:16px}
 .invite{grid-template-columns:auto minmax(0,1fr);gap:7px;padding:7px 8px 10px}
 .digits{grid-column:1/-1;font-size:clamp(22px,7.8vw,33px)}
 .invite .aqua{font-size:clamp(16px,4.7vw,21px);padding-inline:4px;gap:5px}
 .copy{font-size:14px;padding:3px 9px}
 .players{grid-template-columns:1fr 1fr;gap:6px}
 .person{padding:6px;gap:5px;min-height:75px}
 .avatar{width:40px}
 .who strong{font-size:14px}
 .who small{font-size:11px;gap:2px;flex-wrap:wrap}
 .person.empty{font-size:13px;flex-direction:column}
 .players[style*="4"] .empty{min-height:52px;padding:4px;gap:3px;flex-direction:row}
 .person:has(.kick){padding-right:14px}
 .arrow{width:48px;background:#ffffff14}
 .tile{flex-basis:calc((100% - 9px)/2)}
 .compact .person{min-height:0}
 .shelf{margin:0 -6px;gap:2px}
 .nickrow{font-size:14px;gap:6px}
 .dice{padding:6px 9px}
 .lock{display:grid;grid-template-columns:auto 1fr auto;gap:1px 9px;text-align:left}
 .lock small{grid-column:2;grid-row:2}
 .lock i{grid-column:3;grid-row:1/3}
 .lock svg{grid-row:1/3}
 .waiting,.sun:disabled{font-size:20px}
 footer{gap:5px;padding-bottom:max(4px,env(safe-area-inset-bottom))}
 }
 @media(max-width:370px){.copy{font-size:0;gap:0;width:48px}.person{flex-direction:column}.who{text-align:center}.who small{justify-content:center}.steps{font-size:12px}.arrow{display:none}}
 @media(max-height:520px){header{height:55px}header img{height:42px}footer{flex-wrap:nowrap;gap:6px;padding:6px var(--pad) max(9px,env(safe-area-inset-bottom))}footer .sun,footer .waiting{flex:1;min-height:48px;font-size:20px}.back,.leave{font-size:13px}.counting{padding:14px 0}.counter{font-size:32dvh}}
 dialog{scroll-padding-top:80px}
 dialog.roomQuestion{padding:18px;margin:auto;inset:0;text-align:center;border-radius:26px;width:min(94vw,420px);max-height:95dvh}
 .roomQuestion img{width:95px;display:block;margin:0 auto 12px}
 .roomQuestion p{font-size:16px;margin:9px auto 18px;line-height:1.32}
 .roomAnswers{display:grid;grid-template-columns:1fr 1fr;gap:12px}
 .roomAnswers button{min-height:50px;padding:8px 4px;font:400 clamp(17px,4.6vw,21px)/1.1 EWShow,system-ui,sans-serif}
 @media(max-height:350px){.roomQuestion img{display:none}}
 @media(min-width:681px) and (max-height:820px){
  dialog.wide{--head-height:60px}
  header.inRoom{height:60px;padding-block:5px}
  dialog.wide main{gap:7px}
  dialog.wide .steps{padding-block:5px}
  dialog.wide .players .person{padding-block:4px}
  dialog.wide .lock{min-height:44px}
 }
 header{position:sticky;top:0;z-index:5;gap:10px;background-color:#172e79}
 .roomSummary{min-width:0;flex:1}
 .roomSummary h2{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:clamp(20px,3vw,27px)}
 .roomInfo{display:flex;align-items:center;justify-content:center;gap:6px;color:#b9ffef;font-size:14px}
 .roomInfo:before,#emo .home:before{content:'';flex:none;width:9px;height:9px;background:#48f9af;border-radius:50%;box-shadow:0 0 0 3px #68ffd927}
 .roomInfo.offline:before,#emo.offline .home:before{background:#ffcf47}
 .exitRoom,.exitDock{color:#fff;background:#a22151;border:1px solid #ff9fbb;border-radius:15px;gap:6px;padding:0 12px;min-height:44px}
 header:not(.inRoom) .exitRoom{display:none}
 .exitRoom svg,.exitDock svg{width:20px;height:20px}
 #emo{gap:5px;left:max(6px,env(safe-area-inset-left))}
 #emo .home{width:auto;height:auto;min-height:44px;font-size:14px;gap:7px;box-shadow:0 2px 6px #0005;padding:0 12px;border-radius:16px;border:1px solid #74bfff;background:#0b2056f5}
 #emo .home svg{display:none}
 #emo .exitDock{width:44px;padding:0;background:#84183ce8}
 #emo .face[hidden],.roomInfo[hidden]{display:none}
 .exitRoom:hover,.exitDock:hover{background:#ce315c}
 @media(max-width:680px), (max-height:520px){
  header.inRoom img{display:none}
  header.inRoom{gap:6px;padding-inline:12px}
  .roomInfo{justify-content:flex-start;font-size:12px;padding-left:3px}
  .roomSummary h2{text-align:left;font-size:20px}
  .exitRoom{font-size:13px;padding:0 8px;gap:4px}
  header.inRoom .close{width:44px;min-height:44px}
  #emo .home{font-size:12px;padding:0 8px}
 }
 @media(max-width:365px){.exitRoom svg{display:none}.roomSummary h2{font-size:17px}}
 /* Keep the same inner edges in the room header, game list and footer. */
 dialog.wide{overflow-anchor:none;--gap:12px;--pad:24px;width:min(95vw,768px);--head-height:76px}
 header.inRoom{gap:10px;height:var(--head-height,74px);border-bottom:1px solid #a6cfff29}
 header.inRoom .roomSummary{display:grid;gap:3px;text-align:left}
 header.inRoom .roomInfo{justify-content:flex-start;padding-left:4px;gap:7px;line-height:1.15}
 header.inRoom .exitRoom,header.inRoom .close{min-height:44px;height:44px}
 header.inRoom .close{width:44px}
 header.inRoom .close:focus-visible{outline:2px solid #9deafa;outline-offset:0}
 dialog.wide main{gap:var(--gap);padding-block:var(--gap) 0}
 dialog.compact:has(header.inRoom) main{gap:12px;padding-block:12px 0}
 dialog:has(header.inRoom) main>h3{margin:2px 0 -4px;display:flex;align-items:center;gap:9px}
 .headcount{border-radius:11px;padding:3px 8px;background:#486cc0;color:#fff;font:800 14px/1.1 EWText,system-ui,sans-serif}
 .steps{padding:9px 12px;border-radius:16px;justify-content:space-evenly;line-height:1.15}
 .invite{border-radius:18px;padding:8px;gap:8px}
 .invite>*{border-radius:12px}
 .invite .aqua,.pickTitle .allGames{box-shadow:inset 0 -3px #149bb7;padding-block:6px 9px}
 .pickTitle .allGames[aria-expanded=true]{box-shadow:none;padding-block:7px}
 .invite :is(.copy,.aqua) .success{inset:0;transform:none;padding:0 3px;gap:4px;box-shadow:none;border-radius:inherit;font-size:13px}
 @media(max-width:370px){.invite .copy .success{font-size:0;gap:0}}
 .players{gap:10px}
 .players .person{justify-content:center;align-items:center}
 .players .who strong{line-height:1.15}
 .players .kick{right:1px;top:1px}
 .players .kick svg{margin:6px 6px 0 0}
 .nickrow{align-items:stretch}
 .nickrow .nickpick{padding-block:6px}
 .nickrow .profile{width:54px}
 .lock{border:1px solid #8aafff30;gap:10px;padding-inline:14px}
 .lock small{font-size:13px}
 .shelf:not(.all){gap:7px}
 .shelf .arrow{min-height:56px;background:#273e84;border:1px solid #90acff52}
 .shelf .arrow:disabled{opacity:.55}
 .shelf .strip{padding-block:2px}
 .shelf .tile[aria-pressed=true]{box-shadow:0 0 0 1px var(--sun)}
 .shelf .tile:focus-visible{outline-offset:-3px}
 .wide footer,.compact footer:not(:empty){padding:var(--gap,12px) var(--pad) max(14px,env(safe-area-inset-bottom));box-shadow:none;background:#10194efc}
 footer .sun:not(:disabled){box-shadow:inset 0 2px #fff584,inset 0 -4px #ed8b12;padding-bottom:12px}
 @media(min-width:681px){
  dialog.wide header.inRoom img{width:96px}
  dialog.wide .roomSummary{border-left:1px solid #b0d7ff54;margin-left:6px;padding-left:17px}
  .wide .players{min-height:110px}
  .wide .players .person{padding-block:8px}
  .wide .players[style*="4"] .person{padding:8px 5px;flex-direction:column;gap:5px}
  .wide .players[style*="4"] .avatar{width:42px}
  .wide .players[style*="4"] strong{font-size:15px;margin-top:3px}
  .wide .players[style*="4"] .empty svg{height:27px;width:27px}
  .wide .players[style*="2"] .person:not(.empty){justify-content:flex-start;padding-inline:16px;gap:12px}
  .nickrow .profile{width:56px}
  .shelf:not(.all) .tile strong{font-size:14px;min-height:36px;padding:4px;line-height:1.08}
 }
 @media(min-width:681px) and (max-height:829px){
  dialog.wide{--gap:9px;--head-height:64px;--pad:20px;max-height:97dvh}
  dialog.wide .steps{padding-block:6px}
  dialog.wide .invite{padding:6px}
  .wide .players{min-height:98px}
  .wide .players[style*="4"] .person{padding-block:5px;gap:3px}
  .wide .players[style*="4"] .avatar{width:37px}
  .wide .players[style*="4"] strong{font-size:14px}
  .shelf:not(.all) .tile img{aspect-ratio:2.28}
  .wide footer .sun{min-height:52px}
  .wide footer{padding-bottom:max(10px,env(safe-area-inset-bottom))}
 }
 @media(max-width:680px){
  dialog.wide{--pad:14px;--gap:10px;--head-height:64px;width:100%}
  header.inRoom{gap:8px;padding-inline:var(--pad)}
  .roomSummary h2{line-height:1.1}
  header.inRoom .roomInfo{font-size:12px}
  .steps{padding:8px 3px;gap:2px;align-items:flex-start}
  .steps li{gap:4px;font-size:clamp(12px,3.4vw,14px)}
  .steps b{height:24px;width:24px}
  .invite{padding:7px;gap:7px}
  .invite .aqua,.invite .copy,.invite .full{min-height:46px}
  .players{gap:8px}
  .players .person{padding-block:8px;gap:5px}
  .wide .players{min-height:136px}
  .wide .players[style*="4"]{grid-auto-rows:1fr}
  .wide .players[style*="4"] .person{min-height:64px;gap:6px;padding:5px 7px;flex-direction:row}
  .wide .players[style*="4"] .person:not(.empty){justify-content:flex-start}
  .wide .players[style*="4"] .avatar{width:36px}
  .wide .players[style*="4"] .who{text-align:left;margin:0}
  .wide .players[style*="4"] .who small{justify-content:flex-start;font-size:11px;gap:3px}
  .wide .players[style*="4"] .who strong{font-size:13px;margin-top:3px}
  .wide .players[style*="4"] .empty svg{width:18px}
  .wide .players[style*="2"] .avatar{width:52px}
  .wide .players[style*="2"] .who strong{margin-top:5px;font-size:15px}
  .wide .players[style*="2"] .person{gap:7px}
  .wide .players[style*="4"] .kick{width:44px;min-height:44px;top:0;right:0}
  .wide .players[style*="4"] .kick svg{margin:4px 4px 0 0}
  .shelf:not(.all){gap:4px;margin:0}
  .shelf .arrow{width:44px}
  .nickrow{gap:7px}
  .nickrow .profile{width:48px}
  .nickrow .nickpick{padding-block:5px}
  .lock{gap:2px 9px;padding:7px 10px}
  .wide footer .sun,.compact footer .waiting{min-height:52px;font-size:20px}
  .wide footer,.compact footer:not(:empty){padding-bottom:max(12px,env(safe-area-inset-bottom))}
 }
 @media(max-width:370px){
  .wide .players[style*="4"] .who small svg{display:none}
  .wide .players[style*="4"] .avatar{width:31px}
  .wide .players[style*="4"] .person{padding-inline:5px;gap:4px}
  .wide .players[style*="4"] .person.empty{font-size:12px}
  .wide .players[style*="4"] .who strong{font-size:12px}
  .wide footer .sun:disabled{font-size:18px}
 }
 @media(max-width:680px) and (max-height:795px){
  dialog.wide{--gap:8px;--head-height:60px}
  dialog.wide .steps{padding-block:6px}
  .wide .invite .digits{min-height:44px}
  .wide footer{padding-bottom:max(10px,env(safe-area-inset-bottom))}
 }
 @media(max-height:520px){
  dialog.wide{--head-height:58px;--gap:8px}
  dialog.wide header.inRoom .roomSummary{border:0;margin:0;padding:0}
  .wide footer,.compact footer:not(:empty){padding-block:7px max(8px,env(safe-area-inset-bottom))}
  .wide footer .sun,.compact footer .waiting{min-height:46px}
 }
 @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

 .players[style*="5"] .person{min-width:0;padding:6px;gap:4px;flex-direction:column;text-align:center}
 .players[style*="5"] .avatar{width:37px}
 .players[style*="5"] .who{margin:0;max-width:100%;text-align:center}
 .players[style*="5"] .who small{justify-content:center;flex-wrap:wrap;font-size:11px}
 .players[style*="5"] .who strong{font-size:14px;overflow-wrap:anywhere;white-space:normal}
 .players[style*="5"] .empty{font-size:13px;min-height:54px}
 @media(max-width:680px){
  .players[style*="5"]{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
  .players[style*="5"] .person{flex-direction:row;min-height:59px;gap:4px;padding:4px}
  .players[style*="5"] .avatar{width:29px}
  .players[style*="5"] .who strong{font-size:12px}
  .players[style*="5"] .who small svg{display:none}
  .players[style*="5"] .person:has(.kick){padding-right:22px}
 }
 </style><dialog aria-labelledby="title"><header><img src="/ew/word.webp" alt="EDEK World"><h2 id="title"></h2></header><main></main><div class="status" role="status"></div><footer></footer></dialog><div id="emo" hidden><button class="face" aria-label="${t('Emotki','Emotes')}">😀</button><div class="set"></div></div><div id="pops" aria-live="polite"></div>`
 modal=shadow.querySelector('dialog');pane=shadow.querySelector('main')
 bar=shadow.getElementById('emo');bubbles=shadow.getElementById('pops')
 const face=bar.querySelector('.face')
 const setOpen=value=>{bar.classList.toggle('open',value);face.setAttribute('aria-expanded',String(value))}
 setOpen(false)
 face.onclick=()=>setOpen(!bar.classList.contains('open'))
 document.addEventListener('pointerdown',e=>{if(bar.classList.contains('open')&&!e.composedPath().includes(bar))setOpen(false)},true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){setOpen(false);face.focus({preventScroll:true})}})
 EMOTES.forEach((x,i)=>{const b=button(x,()=>{send({type:'emote',e:i});setOpen(false)});b.setAttribute('aria-label',x);bar.querySelector('.set').append(b)})
 // Dotyk i kliknięcia w emotkach nie mogą sterować grą pod spodem.
 for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup'])bar.addEventListener(type,e=>e.stopPropagation())
 const close=action('close',t('Zamknij','Close'),dismiss,'close',true)
 const head=shadow.querySelector('header')
 const summary=element('div','','roomSummary'),roomInfo=element('small','','roomInfo')
 roomInfo.setAttribute('role','status')
 summary.append(byId('title'),roomInfo)
 head.append(summary,action('exit',t('Opuść pokój','Leave room'),confirmLeave,'exitRoom'),close)
 const home=action('group',t('Pokój','Room'),()=>{setOpen(false);show()},'home',true)
 home.append(element('span',''))
 bar.prepend(home)
 bar.append(action('exit',t('Opuść pokój','Leave room'),confirmLeave,'exitDock',true))
 modal.oncancel=e=>{e.preventDefault();if(draft&&byId('pickName'))byId('pickName').click();else dismiss()}
 for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click'])modal.addEventListener(type,e=>e.stopPropagation())
 draw();dock()
}
function show(){mount();draw();if(!portal&&modal&&!modal.open){modal.showModal();modal.scrollTop=0}}

// Finał wspólny dla różnych silników. Gra podaje wyniki,
// a nazwy i pozy zawsze pochodzą z aktywnego pokoju.
let podium=null
function hideResults(){
 if(!podium)return
 const prev=podium;podium=null
 prev.dialog.close();prev.root.remove()
}
window.addEventListener('edek:party',({detail:d})=>{
 if(d?.type==='state'&&podium&&(!state.connected||state.room!==podium.room||state.players.length<2||state.host!==podium.host))hideResults()
})
function showResults(scores,options={}){
 if(!state.connected||!document.body||!Array.isArray(scores)||scores.length<2||scores.length>4)return null
 const sides=options.sides
 if(sides&&(!Array.isArray(sides)||sides.length!==2||!sides.every(Number.isFinite)))return null
 const ids=new Set()
 const rows=[]
 for(const p of scores){
  if(!p||!state.players.includes(p.id)||!Number.isFinite(p.score)||ids.has(p.id))return null
  ids.add(p.id)
  const seat=state.players.indexOf(p.id),mine=p.id===state.me
  const label=shownName(p.id)||t('Gracz ','Player ')+(seat+1)
  const av=mine?profile.avatar:state.avatars?.[p.id]??seat*9
  if(sides&&p.side!==0&&p.side!==1)return null
  rows.push({id:p.id,score:sides?sides[p.side]:p.score,seat,mine,label,av,side:p.side})
 }
 if(!ids.has(state.me))return null
 rows.sort((a,b)=>(options.lower?a.score-b.score:b.score-a.score)||a.seat-b.seat)
 const unit=options.unit??t('pkt','pts')
 const score=p=>p.score.toLocaleString(pl?'pl-PL':'en-US')+(unit?' '+unit:'')
 const team=!sides&&!!options.team
 const sideName=s=>options.sideNames?.[s]||['A','B'][s]
 const teamName=s=>t('Drużyna ','Team ')+sideName(s)
 const draw=sides&&sides[0]===sides[1]
 const winningSide=sides&&sides[0]<sides[1]?1:0
 // Niektóre gry kończy np. ostatni gracz na planszy, a punkty są tylko dodatkiem.
 const forced=!team&&!sides&&ids.has(options.winnerId)
 if(forced)rows.unshift(...rows.splice(rows.findIndex(p=>p.id===options.winnerId),1))
 const winners=sides?rows.filter(p=>draw||p.side===winningSide):team?rows:forced?rows.slice(0,1):rows.filter(p=>p.score===rows[0].score)
 const bots=sides&&!winners.length
 if(bots)winners.push({av:winningSide?6:0})
 const tie=sides?draw:winners.length>1,first=rows[0]
 const sig=JSON.stringify([state.room,state.game,unit,sides,team,options.teamTitle,options.winnerId,rows])
 if(podium?.root.isConnected&&podium.sig===sig)return podium.root
 hideResults()
 mount()
 const root=element('div','')
 root.id='ew-results'
 const surface=root.attachShadow({mode:'open'})
 const dialog=element('dialog','')
 dialog.setAttribute('aria-labelledby','outcome')
 dialog.setAttribute('aria-describedby','places')
 const clear=()=>{if(podium?.root===root)hideResults()}
 const present=()=>{
  if(!root.isConnected||modal?.open||dialog.open)return
  dialog.showModal();dialog.scrollTop=0
 }
 const goRoom=()=>{
  if(options.back){clear();options.back();return}
  if(host()&&window.EdekParty.returnToRoom())return
  show()
 }
 const stage=element('div','','stage')
 stage.style.setProperty('--count',String(winners.length))
 const faces=element('div','','faces')
 for(const [i,p]of winners.entries()){
  const cup=element('div','','cup')
  cup.style.setProperty('--delay',i*.1+'s')
  cup.append(avatar(p.av),icon('crown'))
  faces.append(cup)
 }
 const title=element('h2','');title.id='outcome';title.tabIndex=-1;title.autofocus=true
 const ribbon=team?(options.teamTitle||t('Wspólny wynik','Team score')):tie?t('Remis!','It’s a tie!'):!sides&&first.mine?t('Wygrywasz!','You win!'):t('Wygrywa','Winner')
 title.append(element('span',ribbon,'ribbon'))
 if(!tie)title.append(element('strong',sides?teamName(winningSide)+(bots?t(' (boty)',' (bots)'):''):first.label))
 stage.append(faces,title,element('div',sides?sideName(0)+'   '+sides.join(' : ')+'   '+sideName(1):score(first),'best'))
 const list=element('ol','');list.id='places'
 let rank=0
 if(sides){
  for(const s of [winningSide,1-winningSide]){
   const group=rows.filter(p=>p.side===s)
   const li=element('li','','side'+(s===winningSide||draw?' top':'')+(group.some(p=>p.mine)?' mine':''))
   li.append(element('span','#'+(s===winningSide||draw?1:2),'rank'),element('span',teamName(s),'teamName'),element('b',String(sides[s])))
   const members=element('div','','members')
   for(const p of group){
    const person=element('span','','member'),label=element('span',p.label,'name')
    if(p.mine)label.append(element('small',t('Ty','You')))
    person.append(avatar(p.av),label);members.append(person)
   }
   if(!group.length)members.append(element('span',t('Boty','Bots'),'name'))
   li.append(members);list.append(li)
  }
 }else for(const [i,p]of rows.entries()){
  if(!i||forced&&i===1||p.score!==rows[i-1].score)rank=i+1
  const li=element('li','','line'+(rank===1?' top':'')+(p.mine?' mine':''))
  const name=element('span',p.label,'name')
  if(p.mine)name.append(element('small',t('Ty','You')))
  li.append(element('span',team?'★':'#'+rank,'rank'),avatar(p.av),name)
  if(!team)li.append(element('b',score(p)))
  list.append(li)
 }
 const panel=element('div','','panel'),actions=element('div','','actions')
 if(host()&&typeof options.rematch==='function'){
  actions.append(action('play',t('Rewanż!','Rematch!'),()=>{clear();options.rematch()},'primary'))
 }
 const back=action('home',options.backLabel||(host()?t('Razem do pokoju','Back to room together'):t('Pokaż pokój','Show room')),goRoom,actions.childNodes.length?'secondary':'primary')
 actions.append(back)
 if(options.details)actions.append(button(t('Wyniki gry','Game details'),clear,'secondary'))
 if(!host()&&!options.back)panel.append(list,element('p',t('Kolejną rundę zacznie gospodarz.','The host starts the next round.')))
 else panel.append(list)
 panel.append(actions)
 const sparks=element('div','','sparks')
 sparks.setAttribute('aria-hidden','true')
 const colors=['#ffc62c','#6affe1','#ff81bb','#7cadff','#fff3ad']
 for(let i=0;i<50;i++){
  const spark=element('i','')
  spark.style.cssText='left:'+(i*37%100)+'%;--wait:'+(i*17%43/42)+'s;--dx:'+((i*71%180)-90)+'px;background:'+colors[i%colors.length]
  sparks.append(spark)
 }
 dialog.append(stage,panel,sparks)
 dialog.oncancel=e=>{e.preventDefault();show()}
 for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click','keydown','keyup'])dialog.addEventListener(type,e=>e.stopPropagation())
 surface.append(element('style',podiumStyles),dialog)
 document.body.append(root)
 podium={root,dialog,sig,room:state.room,host:state.host}
 // Kiedy ostatni wynik dotrze podczas podglądu pokoju, pokaż go po zamknięciu menu.
 if(modal?.open)modal.addEventListener('close',present,{once:true})
 else present()
 return root
}
const podiumStyles=`
 :host{font:800 16px/1.2 EWText,system-ui,sans-serif;letter-spacing:normal;color-scheme:light;word-spacing:normal;text-shadow:none;text-transform:none;white-space:normal}
 *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
 dialog{--gap:clamp(10px,2.4vmin,16px);--size:clamp(100px,20vh,172px);--gold:#ffdf53;position:fixed;inset:0;margin:auto;padding:0;width:min(94vw,514px);max-width:calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right) - 16px);max-height:calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 18px);border:2px solid #88b5ff;border-radius:32px;text-align:center;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;background:linear-gradient(145deg,#244fba,#192766 70%,#101845);color:white;box-shadow:0 12px 0 #070e3d,0 30px 96px #0009,inset 0 2px #ffffff50;animation:win-in .32s ease-out}
 dialog::backdrop{background:radial-gradient(ellipse at center,#09184a71,#030726dd);backdrop-filter:blur(7px)}
 @keyframes win-in{from{transform:translateY(12px) scale(.93);opacity:.2}}
 .stage{isolation:isolate;position:relative;display:grid;place-items:center;gap:7px;overflow:hidden;padding:calc(.29 * var(--size)) 12px 8px;background:radial-gradient(ellipse at 50% 35%,#62e3ff 0,#2576e3 27%,#283eaa 55%,transparent 80%)}
 .stage:before,.stage:after,.faces:before,.faces:after{content:"";position:absolute;pointer-events:none}
 .stage:before{inset:0;background:repeating-conic-gradient(from 7deg at 50% 38%,#e0ffff22 0deg 9deg,transparent 11deg 24deg);z-index:-1;mask-image:linear-gradient(#000 58%,transparent 99%)}
 .stage:after{inset:0;z-index:-1;background:radial-gradient(1.3px 1.3px at 23% 38%,white,transparent) 0 0/47px 56px,radial-gradient(1.8px 1.8px at 56% 70%,#ffe499 65%,transparent) 0 0/123px 90px;mask-image:linear-gradient(#000 35%,transparent 83%)}
 .faces{position:relative;display:flex;justify-content:center;align-items:center;margin-bottom:4px}
 .faces:before,.faces:after{clip-path:polygon(50% 0,64% 38%,100% 50%,64% 62%,50% 100%,36% 62%,0 50%,36% 38%);color:#fff7c0;background:currentColor;width:18%;aspect-ratio:1;max-width:32px;left:-29%;top:16%;animation:twinkle 1.8s ease-in-out 2}
 .faces:after{left:auto;right:-29%;top:55%;animation-delay:.45s}
 .avatar{position:relative;display:block;flex:none;width:40px;aspect-ratio:1;border:2px solid #fff9;border-radius:50%;box-shadow:0 3px 0 #121b5f;overflow:hidden}
 .avatar img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2px 2px #05194750)}
 .cup{position:relative;display:grid;place-items:center;width:min(var(--size),calc(77vw / var(--count)),calc(402px / var(--count)));aspect-ratio:1;filter:drop-shadow(0 7px 8px #081c736b);animation:jump .75s var(--delay) ease 3}
 .cup+.cup{margin-left:-2%}
 .cup .avatar{width:100%;border:5px solid #fff5a8;box-shadow:0 0 0 3px #ffc843,0 7px 0 3px #b35928,inset 0 0 0 3px #ffffff90}
 .cup .avatar img{animation:yay .85s var(--delay) ease-in-out 3;transform-origin:50% 95%;padding:5% 2% 0}
 .avatar img.galleryPhoto{padding:0;object-fit:cover;animation:none}
 .cup svg{position:absolute;width:37%;height:37%;top:-23%;color:#ffe35b;transform:rotate(-9deg);filter:drop-shadow(0 3px #d77911) drop-shadow(0 1px 5px #ffcf52)}
 .cup svg path{stroke:#fff4ab;stroke-width:1.55}
 @keyframes yay{20%,70%{transform:rotate(-7deg)}45%{transform:rotate(7deg) translateY(-4%)}}
 @keyframes jump{30%{transform:translateY(-7%) rotate(-2deg)}72%{transform:translateY(1%)}}
 @keyframes twinkle{0%,100%{transform:scale(.7)}55%{transform:scale(1.22) rotate(25deg)}}
 h2,.best,.rank,button,li b{font:400 22px/1.06 EWShow,system-ui,sans-serif}
 h2{margin:0;display:grid;place-items:center;gap:5px;max-width:100%;min-width:0;outline:none}
 .ribbon{padding:5px 22px;border-radius:16px;background:linear-gradient(#fff088,#ffca21 72%);box-shadow:0 4px #c96812,0 6px 9px #0f226e5e;color:#421d55;transform:rotate(-3deg);border:2px solid #fff6a1}
 strong{display:block;margin-top:3px;font:400 clamp(26px,7vw,37px)/1.07 EWShow,system-ui,sans-serif;overflow-wrap:anywhere;max-width:100%;text-shadow:0 3px #08185c,0 5px 8px #06124082}
 .best{color:#ffeb75;text-shadow:0 2px #1a2975}
 .panel{padding:var(--gap);position:relative;display:grid;gap:var(--gap);align-content:center;min-width:0}
 ol{display:grid;gap:6px;list-style:none;padding:0;margin:0}
 li{display:grid;align-items:center;grid-template-columns:30px auto 1fr auto;gap:9px;padding:6px 12px 6px 7px;border-radius:18px;border:1px solid #ffffff25;background:#060c3f6b;text-align:left}
 li.mine{border-color:#5efcff;background:#0a578b}
 .side{grid-template-columns:30px 1fr auto;gap:4px}
 .members{grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:4px 11px;padding:0 6px}
 .member{display:flex;align-items:center;gap:5px;max-width:100%}
 .member .avatar{width:29px}
 .members .name{font-size:14px}
 .teamName{font:400 18px EWShow,system-ui,sans-serif}
 .rank{text-align:center;color:#c7dcff;font-size:19px}
 li.top .rank,li.top b{color:var(--gold)}
 .name{display:block;min-width:0;font-size:16px;overflow-wrap:anywhere}
 small{display:inline-block;border-radius:7px;color:#0c2765;background:#88fff4;padding:2px 5px;margin-left:5px;font-size:12px}
 li b{font-size:20px;text-align:right;max-width:12ch;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
 p{color:#d5e8ff;font-size:14px;margin:0}
 .actions{display:flex;justify-content:center;gap:9px;padding-bottom:5px;flex-wrap:wrap}
 button{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;gap:8px;flex:1 1 152px;min-height:50px;border-radius:17px;border:2px solid #fff598;padding:8px 12px;background:linear-gradient(#ffe97c,#ffcc25 75%,#ffb905);color:#13245f;box-shadow:0 5px #d6750b;touch-action:manipulation}
 button.secondary{background:linear-gradient(#4057b8,#24397c);border-color:#829de9;color:white;box-shadow:0 5px #0a113d}
 button svg{width:22px;flex:none}
 button:hover{filter:brightness(1.1)}
 button:focus-visible{outline:3px solid white;outline-offset:3px}
 button:active{transform:translateY(3px);box-shadow:none}
 .sparks{position:absolute;inset:0;pointer-events:none;overflow:hidden;mask-image:linear-gradient(black 16%,transparent 72%)}
 .sparks i{position:absolute;top:-20px;width:7px;height:13px;border-radius:2px;animation:fall 1.9s var(--wait) ease-in both}
 .sparks i:nth-child(3n){border-radius:50%;width:9px;height:9px}
 @keyframes fall{to{transform:translate(var(--dx),85vh) rotate(480deg) rotateY(500deg)}}
 @media(max-width:480px),(max-height:710px){
  dialog{--size:clamp(83px,16vh,139px);--gap:10px;border-radius:23px}
  .stage{gap:4px}
  .avatar{width:33px}
  li{padding:4px 8px 4px 3px;grid-template-columns:25px auto 1fr auto;gap:6px;border-radius:13px}
  .rank,.name{font-size:14px}
  li b{font-size:17px}
  button{font-size:18px;min-height:45px;padding:7px 10px}
  .ribbon,.best{font-size:19px}
  p{font-size:13px}
 }
 @media(max-height:560px) and (min-width:460px){
  dialog[open]{display:grid;grid-template-columns:39% minmax(0,1fr);align-items:center;width:min(94vw,840px);--size:clamp(72px,24vh,130px);--gap:9px}
  .cup{width:min(var(--size),calc(30vw / var(--count)),calc(277px / var(--count)))}
  .stage{align-content:center;align-self:stretch;padding:calc(.31 * var(--size)) 7px 8px}
  strong{font-size:clamp(19px,3.8vw,26px)}
  ol{gap:4px}
  .actions{flex-wrap:nowrap}
  button{font-size:16px;gap:5px}
  button svg{width:18px}
  .avatar{width:29px}
  .best,.ribbon{font-size:17px}
 }
 @media(max-width:370px){
  .actions button{flex-basis:110px;padding:5px;font-size:15px;gap:4px}
  .actions button svg{width:18px}
 }
 @media(max-height:400px) and (min-width:460px){
  dialog[open]{grid-template-columns:37% minmax(0,1fr);--gap:7px}
  .stage{padding-top:calc(.35 * var(--size))}
  .side .member .avatar{width:24px}
  .members .name{font-size:12px}
  .member,.members{gap:3px}
  button{font-size:15px;padding:5px;min-height:44px}
 }
 @media(prefers-reduced-motion:reduce){*,dialog{animation:none!important}.sparks{display:none}}
`
window.EdekParty=Object.freeze({
 showResults,hideResults,
 // Gra wywołuje po odebraniu i sprawdzeniu bieżącego stanu od gospodarza.
 resumeMatch(sender){
  if(phase!=='lobby'||!state.connected||state.game!==page||sender!==state.host||host()||!loaded()||state.players.length<2)return false
  clearInterval(poll);poll=0;launch();return true
 },
 open:show,close(){if(phase==='playing'||!state.connected)modal?.close()},leave,
 returnToRoom(){if(!host()||phase!=='playing'||!signal('room'))return false;location.reload();return true},
 get justStarted(){return phase==='playing'&&performance.now()-lastGo<1600},
 get available(){return !!endpoint},get online(){return online},get isOpen(){return !!modal?.open||!!byId('roomQuestion')?.open},
 get state(){return state}, get link(){return invite()},
 create(){if(!state.room)connect()},join(room){if(valid(code(room))&&!state.room)connect(room)},
 send(payload){return state.connected&&state.game===page&&!staleMatch&&send({type:'data',game:state.game,payload})},
 emote(i){return state.online&&Number.isInteger(i)&&i>=0&&i<EMOTES.length&&send({type:'emote',e:i})},
 nameOf(id){return shownName(id)},
 avatarOf(id){return state.avatars?.[id]??-1},
 get profile(){return {avatar:profile.avatar,nick:nick.slice()}},
 nickName(n){return Array.isArray(n)&&n.every(x=>Number.isInteger(x)&&x>=0&&x<16)?name(n):''},
 switchGame(game){
  if(going||pending||selecting||phase==='count'||game===state.game||!host()||!fitsRoom(game))return false
  if(!send({type:'game',game}))return false
  selecting=game;refresh()
  selectionTimer=setTimeout(()=>{
   selecting='';refresh();speak(t('Nie udało się zmienić gry. Spróbuj ponownie.','Game not changed. Try again.'))
  },3000)
  return true
 }
})
window.addEventListener('pointerdown',armAudio,{once:true,capture:true})
// Zachowujemy układ ekranu danej gry i lokalny tryb obok gry ze znajomym.
function onlineMenu(){
 if(!online||window!==window.top)return
 const sel={'balonowe-sumo':'button#invite','edek-geo':'button[data-do="room"]','edek-stars':'button#party','wodna-arena':'button[data-do="friends"]','turbo-deska':'#duoNet','turbo-wozek':'#ewCart'}
 if(!(page in sel))return
 const css=element('style',`
 #ewCart{width:auto;min-width:0;padding:0 10px;font-size:clamp(11px,1.8vmin,16px);min-height:44px;background:linear-gradient(#70f8ff,#1dd8e4);color:#082350;text-shadow:none}
 #menu:has(#ewCart) .modes{flex-wrap:wrap}
 #duoNet{background:#66f4ff!important;color:#122352!important;border-color:#fff!important;font-weight:900!important}
 #invite[data-room-ui],#party[data-room-ui]{background:#69f3ff!important;color:#122352!important;text-shadow:none!important}
 #invite[data-room-ui]>span{line-height:1.04;white-space:normal!important;text-align:center}
 #party[data-room-ui]{font-size:clamp(12px,2.1vmin,17px)!important;width:auto!important;line-height:1.03;white-space:normal;max-width:31vw}
 .ticket-duo[data-room-ui] {white-space:normal!important;line-height:1!important}
 `)
 document.head.append(css)
 const title=t('Zagraj online','Play online')
 if(page==='turbo-wozek'){
  const b=button(title,show);b.id='ewCart';document.getElementById('duo')?.before(b)
 }
 function paint(){
  for(const el of document.querySelectorAll(sel[page])){
  if(!el)return
  if(el.getAttribute('aria-label')!==title)el.setAttribute('aria-label',title)
  if(el.title!==title)el.title=title
  if(!el.hasAttribute('data-room-ui'))el.setAttribute('data-room-ui','')
  if(el.textContent.trim()!==title){
   const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
   let node
   while(node=walker.nextNode())if(node.nodeValue.trim()&&!node.parentElement.closest('svg')){node.nodeValue=title;break}
  }
 }
 }
 paint()
 const monitor=new MutationObserver(records=>{
  if(records.some(r=>r.target.closest?.(sel[page])||Array.from(r.addedNodes).some(el=>el.nodeType===1&&(el.matches(sel[page])||el.querySelector(sel[page])))))paint()
 })
 monitor.observe(document.body,{childList:true,subtree:true})
 document.addEventListener('click',e=>{
  if(!e.target.closest?.(sel[page]+(page==='turbo-wozek'?',#online':'')))return
  e.preventDefault();e.stopImmediatePropagation();show()
 },true)
}

function boot(){
 onlineMenu()
 if(online||portal)mount()
 if(portal){
  document.addEventListener('keydown',e=>{if(nickKeys(e))e.stopPropagation()})
  if(window.EdekGhost?.incoming()){
   const checkGhost=()=>{
    if(document.documentElement.dataset.ghost!=='missing')return
    observer.disconnect()
    message=t('Ten przejazd jest niedostępny. Poproś o nowy link.','This replay is unavailable. Ask for a new link.')
    portal.hidden=false;document.getElementById('replay').hidden=true;draw()
   }
   const observer=new MutationObserver(checkGhost)
   observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-ghost']})
   portal.hidden=true;document.getElementById('replay').hidden=false
   checkGhost()
  }
 }
 if(page==='turbo-wozek'){
  const observer=new MutationObserver(()=>{
   if(!document.getElementById('onlinePanel'))return
   observer.disconnect()
   if(state.connected){emit({type:'state',state});standby()}
  })
  if(!document.getElementById('onlinePanel'))observer.observe(document.body,{subtree:true,childList:true})
 }
 if(page==='edek-geo')new MutationObserver(()=>{
  if(phase==='lobby'&&state.connected&&modal?.open&&!byId('roomQuestion')&&document.querySelector('dialog[open]')){
   modal.close();modal.showModal()
  }
 }).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
 if(valid(incoming)&&endpoint)connect(incoming)
 else if(location.hash==='#kod'||location.hash==='#online')show()
 // „Zagraj znowu” z profilu: /gry/<gra>/#nowy-pokoj otwiera okienko i od razu tworzy pokój.
 else if(location.hash==='#nowy-pokoj'&&endpoint&&Object.hasOwn(games,page)){history.replaceState(null,'',location.pathname+location.search);show();connect()}
 window.addEventListener('hashchange',()=>{
  if(state.connected||ws||going||!endpoint)return
  const hash=location.hash.slice(1)
  const id=code(new URLSearchParams(hash).get('party')||hash)
  if(valid(id))connect(id)
 })
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-ew-party]'))show()})
}
for(const type of ['keydown','keyup','keypress'])window.addEventListener(type,e=>{if(byId('roomQuestion')?.open){e.stopImmediatePropagation();if(e.code==='Escape'){e.preventDefault();if(e.type==='keydown')byId('roomQuestion').close()}return}if(modal?.open){e.stopImmediatePropagation();if(e.type==='keydown'&&nickKeys(e))return;if(e.code==='Escape'){e.preventDefault();if(e.type==='keydown')dismiss()}}},true)
// Rekord z ligi edek.kids (ek-rounds.js) trafia też do profilu, żeby był widoczny na innym urządzeniu.
window.addEventListener('ek:saved',e=>{const d=e.detail;if(api&&d&&typeof d.slug==='string'&&Number.isInteger(d.score)&&d.score>0)fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'best',pid:profile.pid,game:d.slug,score:d.score}),keepalive:true}).catch(()=>{})})
window.addEventListener('pagehide',()=>{going=true;cancel()})
window.addEventListener('pageshow',e=>{if(e.persisted){going=false;if(state.room)connect(state.room,page,true);else if(portal){want='';retry=0;message='';draw()}}})
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()
})()

(()=>{
'use strict'
// EDEK World: prywatne pokoje. Ten sam plik działa w LAN (serwer graj.mjs --lan) i przez internet
// (serwer pokoi w Cloudflare). Tryb wynika z adresu w <meta name="ew-party">: inny host niż strona = internet.
// Bez czatu i wolnego tekstu: nicki składamy z dwóch gotowych słów, emotki wybieramy z gotowej listy.
if(window.EdekParty)return
const games={"turbo-gol":[2,"Turbo Gol","Turbo Goal"],"kolorowy-szal":[2,"Kolorowy Szał","Colour Rush"],"wyspy-przyjazni":[2,"Wyspy Przyjaźni","Friendship Islands"],"kanapa":[2,"Wnosimy razem!","Carry Crew!"],"balonowe-sumo":[4,"Balonowe sumo","Bubble Bump"],"edek-geo":[2,"Edek Geo","Edek Geo"],"sciana-nadchodzi":[2,"Ściana nadchodzi!","Strike a Pose!"],"quiz-edka":[4,"Wielki quiz Edka","Edek’s Big Quiz"],"wodna-arena":[4,"Wodna arena","Splash Squad"],"edek-stars":[4,"Edek Stars","Edek Stars"],"robot-rush":[4,"Mayhem Dash","Mayhem Dash"],"turbo-deska":[2,"Turbo Deska","Turbo Board"],"turbo-wozek":[2,"Turbo Wózek","Turbo Cart"],"kontra-ges":[2,"Edek kontra Gęś","Edek vs Goose"],"podloga-to-lawa":[2,"Podłoga to lawa","The Floor Is Lava"],"mega-magnes":[2,"Mega Magnes","Mega Magnet"],"bar-mleczny":[2,"Bar mleczny Edka","Edek’s Polish Diner"],"noc-w-muzeum":[4,"Noc w muzeum","Museum After Dark"],"lody-gigant":[4,"Lody Gigant","Mega Scoops"],"glebia":[4,"Ocean Światła","Ocean of Light"],"fryzjer-edek":[4,"Edek fryzjer","Edek’s Salon"],"mega-myjnia":[4,"Mega Myjnia","Super Wash"],"na-rybach":[4,"Edek na rybach","Fishing with Edek"],"rozmontuj-edka":[4,"Edek w rozsypce","Edek Goes to Pieces"],"edek-rush":[4,"Edek Rush","Edek Rush"],"pod-ziemia":[4,"Edek pod ziemią","Edek Digs Deep"]}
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
let nick=(keep('nick')||'').split(',').map(Number)
// Nick losujemy raz na urządzeniu: ten sam w każdej grze i w duchach przejazdów.
if(nick.length!==2||!nick.every(n=>Number.isInteger(n)&&n>=0&&n<16)){nick=roll();keep('nick',nick.join(','))}
// Profil na urządzeniu: losowy klucz (bez danych osobowych) i awatar Edka. Strona /profil/ pokazuje historię,
// znajomych z gier i rankingi, a kodem przenosi profil na inne urządzenie.
const profile=(()=>{let p;try{p=JSON.parse(localStorage.getItem('edek.profile.v1'))}catch{}
 if(!p||!/^[a-f0-9]{64}$/.test(p.pid)){p={pid:Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join(''),avatar:Math.floor(Math.random()*48)};try{localStorage.setItem('edek.profile.v1',JSON.stringify(p))}catch{}}
 if(!(Number.isInteger(p.avatar)&&p.avatar>=0&&p.avatar<48))p.avatar=0
 return p})()
const api=online&&(()=>{try{const u=new URL(endpoint,location.href);u.protocol=u.protocol==='ws:'?'http:':'https:';u.pathname=u.pathname.replace(/party$/,'profile');u.search='';return u.href}catch{return ''}})()
const name=n=>Array.isArray(n)&&n.length===2?(pl?WORDS[0][n[0]]+' '+WORDS[1][n[1]]:WORDS[2][n[0]]+' '+WORDS[3][n[1]]):''
function me(){return online?{pid:profile.pid,avatar:profile.avatar}:{}}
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
  syncing(prev);if(phase!=='count')draw();dock();track()
  if(modal?.open&&document.querySelector('dialog[open]')){modal.close();modal.showModal()}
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
  if(state.room){store(state.room,null);store('auto.'+state.room,null)}
  send({type:'leave'})
  cancel()
  if(location.hash.startsWith('#party='))history.replaceState(null,'',location.pathname+location.search)
  message='';update(blank());modal?.close()
}
function fail(reason){
  lastJoin=(reason==='full'||reason==='offline'||reason==='limit')&&valid(want)?want:''
  cancel();want=''
  const labels={limit:t('Spróbuj ponownie za chwilę.','Try again in a moment.'),full:t('Pokój jest pełny albo zamknięty.','This room is full or locked.'),expired:t('Nie ma takiego pokoju. Poproś o nowy kod.','Room not found. Ask for a new code.'),removed:t('Pokój jest teraz zamknięty.','The room is closed.')}
  message=labels[reason]||t('Pokój jest niedostępny. Nadal możesz zagrać na tym urządzeniu.','Room unavailable. You can still play on this device.')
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
  if(online)uri.search=join?'?room='+join:'?new='+encodeURIComponent(game)
  let active
  try{ws=active=new WebSocket(uri)}catch{return fail('offline')}
  if(modal?.open)draw()
  timer=setTimeout(()=>{if(ws===active){active.onclose=null;active.close();lost(active)}},10000)
  active.onopen=()=>{if(ws===active)send(join?{type:'join',room:join,token:store(join),nick,...me()}:{type:'create',game,nick,...me()})}
  active.onmessage=e=>{
    if(ws!==active)return
    let m
    try{m=JSON.parse(e.data)}catch{return}
    if(m.type==='error')return fail(m.reason)
    if(m.type==='message'){
      if(m.game===page&&m.payload?.ewUI===1)return handleUI(m.from,m.payload)
      if(m.game===page&&state.players.includes(m.from))emit({type:'message',from:m.from,payload:m.payload})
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
    if(m.game!==page){
      if(going)return
      going=true
      active.close(1000)
      location.replace('/gry/'+m.game+'/?lang='+t('pl','en')+'#party='+m.room)
      return
    }
    if(location.hash!=='#party='+m.room)history.replaceState(null,'','#party='+m.room)
    const nicks={},avatars={}
    if(m.nicks&&typeof m.nicks==='object')for(const id of m.players)if(Array.isArray(m.nicks[id]))nicks[id]=Object.freeze(m.nicks[id].slice(0,2))
    if(m.avatars&&typeof m.avatars==='object')for(const id of m.players)if(Number.isInteger(m.avatars[id])&&m.avatars[id]>=0&&m.avatars[id]<48)avatars[id]=m.avatars[id]
    update(Object.freeze({connected:true,me:m.me,host:m.host,room:m.room,players:Object.freeze(m.players.slice()),game:m.game,locked:m.locked,capacity:m.capacity,nicks:Object.freeze(nicks),avatars:Object.freeze(avatars),online}))

  }
  active.onclose=e=>{
    if(going||ws!==active)return
    ws=null;clearTimeout(timer)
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
  const room=state.room||want
  if(room&&retry<limit){
    retry++
    message=t('Wznawiam połączenie…','Reconnecting…')
    clearInterval(poll);poll=0
    if(phase==='count')resetCountdown(message)
    ready.clear();paintStatus();refresh()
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
function speak(status){const el=shadow?.querySelector('.status');if(el)el.textContent=status}
// Pokój korzysta z istniejącego kanału danych. Odpowiedź z /graj/ nie oznacza jeszcze gotowości gry.
let phase='lobby', ready=new Set(), acks=new Set(), tick=0, poll=0, trial=0, lastGo=0, sound, previous=[], feedbackTimer=0
const host=()=>state.connected&&state.me===state.host
const others=()=>state.players.filter(id=>id!==state.me)
const signal=(op,n=trial)=>state.connected&&send({type:'data',game:page,payload:{ewUI:1,op,n}})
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
const extraMatches={"kontra-ges":1,"podloga-to-lawa":1,"mega-magnes":1,"bar-mleczny":1,"noc-w-muzeum":1,"lody-gigant":1,"glebia":1,"fryzjer-edek":1,"mega-myjnia":1,"na-rybach":1,"rozmontuj-edka":1,"edek-rush":1,"pod-ziemia":1}
function loaded(){
 if(Object.hasOwn(extraMatches,page)&&!window.EWMatch?.ready)return false
 if(page==='turbo-wozek'&&!document.getElementById('onlinePanel'))return false
 return document.readyState!=='loading'&&ws?.readyState===1&&state.connected&&
  (page!=='turbo-deska'||window.EdekDuoOnline?.state==='ready')&&
  (page!=='sciana-nadchodzi'||host()||!!nativeStart())
}
function canStart(){
 return host()&&state.players.length>=2&&others().every(id=>ready.has(id))&&loaded()&&(page==='sciana-nadchodzi'||!!nativeStart())
}
function refresh(){
 const b=byId('launch')
 if(!b||phase!=='lobby')return
 const ok=canStart(), waiting=state.players.length<2
 b.disabled=!ok
 const txt=ok?t('Zagraj!','Play!'):waiting?t('Czekamy na gracza (1/2)','Waiting for a player (1/2)'):t('Wczytujemy grę…','Loading game…')
 if(b.textContent!==txt)b.replaceChildren(...(ok?[icon('play')]:[]),document.createTextNode(txt))
}
function standby(){
 clearInterval(poll);poll=0
 if(phase!=='lobby'||!state.connected||state.players.length<2)return
 let n=0
 function check(){
  if(host()&&n===0)signal('ready')
  if(!host()){if(loaded()){signal('ready');clearInterval(poll)}return}
  refresh()
  if(others().every(id=>ready.has(id))){if(canStart())clearInterval(poll)}
  else if(!(n++%6))signal('check')
 }
 poll=setInterval(check,300);check()
}
function syncing(prev){
 const joined=state.connected&&(!prev.connected||prev.room!==state.room)
 const changed=prev.host!==state.host||prev.players.join()!==state.players.join()
 if(!state.connected||joined||changed&&phase==='count'||state.players.length<2){
  clearInterval(tick);clearInterval(poll);phase='lobby';trial=0
  if(!state.connected||joined||prev.host!==state.host)ready.clear()
 }
 if(!state.connected){previous=[];return}
 if(phase==='lobby'&&host())unlockAfterRound()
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
 clearInterval(poll);phase='count';trial=n;acks.clear()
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
 if(m.op==='ready'&&phase==='lobby'){
  if(!ready.has(from)){ready.add(from);paintStatus();refresh()}
  return
 }
 if(host()){
  if(m.op==='ack'&&phase==='count'&&m.n===trial)acks.add(from)
  return
 }
 if(from!==state.host)return
 if(m.op==='check'&&phase==='lobby'&&loaded())signal('ready')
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
 play:'M7 4L20 12 7 20Z',share:'M8 11l9-6M8 13l9 6M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 copy:'M8 8h13v13H8zM15 4V3H3v12h1',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 group:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21a7 7 0 0 1 14 0M17 5a4 4 0 0 1 0 7M18 15q4 1 4 6',
 dice:'M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',close:'M6 6l12 12M18 6L6 18',right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',
 crown:'M3 6l5 4 4-7 4 7 5-4-2 11H5zM6 21h12',check:'M4 12l5 5L20 6',exit:'M10 3H4v18h6M10 12h11M16 7l5 5-5 5',
 home:'M2 11L12 3l10 8M5 10v11h5v-6h4v6h5V10'}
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
function avatar(v){
 const el=element('span','','avatar')
 el.style.background=['#ffd848','#66e8f3','#ff8fb1','#9be86a','#b69cff','#ff9d4d','#4da3ff','#f4f4f4'][v%8]
 el.append(img('/profil/av/'+Math.floor(v/8)+'.webp'));return el
}
function nickRow(){
 const row=element('div','','nickrow')
 const dice=action('dice',t('Losuj','Shuffle'),()=>{
  let next=roll();while(next.join()===nick.join())next=roll()
  nick=next;keep('nick',nick.join(','))
  if(state.connected)send({type:'nick',nick,avatar:profile.avatar})
  if(api)fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'set',pid:profile.pid,nick})}).catch(()=>{})
  draw()
 },'dice')
 const tag=element('div',name(nick),'nick')
 row.append(avatar(profile.avatar),tag,dice)
 if(api){
  const a=element('a','','profile');a.href='/profil/?lang='+t('pl','en');a.target='_blank';a.rel='noopener'
  a.title=t('Mój profil','My profile');a.setAttribute('aria-label',a.title);a.append(icon('user'));row.append(a)
 }
 return row
}
function confirmLeave(){
 if(state.room&&!confirm(t('Opuścić pokój?','Leave this room?')))return
 const active=!!state.room
 leave();modal.close()
 if(active)location.replace(location.pathname+location.search)
}
function dismiss(){
 if(phase==='count')return
 if(phase==='playing')return modal.close()
 confirmLeave()
}
function badge(text){const b=element('span',text,'tag');return b}
function tile(key,interactive){
 const chosen=key===page,g=games[key]
 const el=interactive?button('',()=>{
  if(chosen||phase==='count'||!host())return
  if(phase==='playing'&&!confirm(t('Zmienić grę dla wszystkich?','Change the game for everyone?')))return
  window.EdekParty.switchGame(key)
 },'tile'):element('div','','tile')
 if(interactive)el.setAttribute('aria-pressed',String(chosen))
 el.append(img('/gry/'+key+(key==='turbo-deska'?'/podglad.jpg':'/cover.webp')),element('strong',displayGame(key)))
 const cap=badge(g[0]===2?'2':'2-4');cap.prepend(icon('group'));el.append(cap)
 if(interactive&&chosen){const mark=element('span','','mark');mark.append(icon('check'));el.append(mark)}
 return el
}
function shelf(){
 const box=element('div','','shelf'),strip=element('div','','strip')
 strip.setAttribute('aria-label',t('Wybierz grę','Choose a game'))
 const keys=[page,...Object.keys(games).filter(k=>k!==page&&(!allowed||allowed.has(k))&&games[k][0]>=state.players.length)]
 keys.forEach(key=>strip.append(tile(key,true)))
 const step=dir=>strip.scrollBy({left:dir*strip.clientWidth*.8,behavior:'smooth'})
 const l=action('left',t('Poprzednie gry','Previous games'),()=>step(-1),'arrow',true)
 const r=action('right',t('Następne gry','More games'),()=>step(1),'arrow',true)
 function edges(){l.disabled=strip.scrollLeft<2;r.disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2}
 box.append(l,strip,r);strip.onscroll=edges;requestAnimationFrame(edges)
 const row=element('div','','pickHead')
 const toggle=button('',()=>{
  const expanded=box.classList.toggle('all')
  label(expanded)
  if(!expanded){strip.scrollLeft=0;requestAnimationFrame(edges)}
  row.scrollIntoView({block:'nearest'})
 },'allGames')
 function label(on){
  toggle.textContent=on?t('Zwiń','Show less'):t('Wszystkie','All games')+' ('+keys.length+')'
  toggle.setAttribute('aria-expanded',String(on))
 }
 strip.id='gameChoices';toggle.setAttribute('aria-controls',strip.id);label(false)
 row.append(element('h3',t('Wybierz grę','Choose a game')),toggle)
 pane.append(row)
 if(state.players.length>2)pane.append(element('p',t('Widać tylko gry dla całej waszej ekipy.','Only games that fit your group are shown.')))
 return box
}
function paintStatus(){
 for(const dot of shadow?.querySelectorAll('[data-peer]')||[]){
  const id=dot.dataset.peer,ok=state.connected&&ws?.readyState===1&&(id===state.me||id===state.host||ready.has(id))
  dot.classList.toggle('on',ok);dot.title=ok?t('Połączono','Connected'):t('Łączenie…','Connecting…')
  dot.setAttribute('aria-label',dot.title)
 }
}
function roster(){
 const grid=element('div','','players')
 const ids=[state.host,...state.players.filter(x=>x!==state.host)]
 grid.style.setProperty('--slots',state.capacity)
 for(let i=0;i<state.capacity;i++){
  const id=ids[i],own=id===state.me,card=element('div','','person')
  if(id){
   const av=avatar(state.avatars?.[id]??(own?profile.avatar:i*9))
   const dot=element('i','','dot');dot.dataset.peer=id;dot.setAttribute('role','img');av.append(dot)
   const text=element('div','','who')
   const role=element('small',id===state.host?t('Gospodarz','Host'):t('Gracz','Player'))
   if(id===state.host){role.prepend(icon('crown'));role.className='gold'}
   if(own)role.append(badge(t('Ty','You')))
   text.append(role,element('strong',own?name(nick):name(state.nicks?.[id])||t('Gracz ','Player ')+(i+1)))
   card.append(av,text)
   if(host()&&!own)card.append(action('close',t('Usuń gracza','Remove player'),()=>{
    if(confirm(t('Usunąć gracza i zamknąć wejście?','Remove this player and lock the room?')))send({type:'remove',id})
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
 const row=element('div','','invite'),digits=state.room.match(/.{4}/g).join(' ')
 const codeBtn=button(digits,()=>copy(state.room,codeBtn),'digits')
 codeBtn.title=t('Kopiuj kod','Copy code')
 const small=action('copy',t('Kopiuj kod','Copy code'),()=>copy(state.room,small),'copy')
 const big=action('share',t('Wyślij zaproszenie','Send invite'),async()=>{
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){
   try{await navigator.share({title:'EDEK World • '+displayGame(page),url:invite()});return}
   catch(e){if(e.name==='AbortError')return}
  }
  copy(invite(),big)
 },'aqua')
 row.append(codeBtn,small,big);return row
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
function entry(){
 if(!endpoint)return pane.append(element('p',t('Tu działa tryb lokalny.','Local play is available here.')))
 const game=Object.hasOwn(games,page)
 if(game){
  pane.append(tile(page,false))
  const create=button(t('Stwórz pokój','Create a room'),()=>connect(),'sun create')
  create.disabled=!!ws
  pane.append(create,element('p',t('Zaproś znajomego linkiem.','Invite a friend with a link.')))
 }
 const form=element('form',''),input=document.createElement('input')
 input.placeholder=t('Kod pokoju','Room code');input.maxLength=14;input.autocomplete='off'
 input.setAttribute('aria-label',input.placeholder);input.autocapitalize='characters';input.spellcheck=false
 input.oninput=()=>{input.value=code(input.value).replace(/[^A-Z0-9]/g,'').slice(0,12).match(/.{1,4}/g)?.join(' ')||''}
 if(lastJoin){input.value=lastJoin;input.oninput()}
 input.onpaste=e=>{
  const raw=e.clipboardData?.getData('text')?.trim()||''
  const m=raw.match(/#(?:party=)?([A-HJ-NP-Z2-9]{12})$/i)
  if(m){e.preventDefault();input.value=m[1];input.oninput()}
 }
 const go=button(t('Dołącz','Join'),null,'aqua');go.type='submit';go.disabled=!!ws;form.append(input,go)
 form.onsubmit=e=>{e.preventDefault();if(!valid(code(input.value)))return speak(t('Wpisz 12 znaków z zaproszenia.','Enter 12 characters from the invite.'));connect(input.value)}
 pane.append(element('h3',game?t('Masz kod?','Have a code?'):t('Wpisz kod od znajomego','Enter your friend’s code')),form)
 if(online)pane.append(nickRow())
 pane.append(element('p',t('Bez konta i bez czatu. Graj tylko ze znajomymi.','No account or chat. Only play with people you know.')))
}
function draw(){
 if(!pane)return
 const st=state,lead=host(),playing=phase==='playing'
 const y=modal.scrollTop,open=modal.open
 pane.replaceChildren();shadow.querySelector('footer').replaceChildren()
 const head=shadow.querySelector('header')
 head.hidden=phase==='count'
 modal.className=phase==='count'?'counting':st.connected&&lead?'wide':'compact'
 shadow.getElementById('title').textContent=st.connected?t('Prywatny pokój','Private room'):Object.hasOwn(games,page)?t('Zagraj online','Play online'):t('Dołącz do gry','Join a game')
 if(!st.connected)entry()
 else if(phase==='count'){
  const counter=element('div','','counter');counter.id='count';counter.setAttribute('aria-live','assertive')
  pane.append(element('h2',displayGame(page)),counter,element('h2',t('Zaczynamy!','Get ready!')))
 }else{
  if(lead&&!playing){
   const steps=element('ol','','steps')
   const labels=[t('Wyślij link','Send link'),t('Poczekaj na znajomego','Wait for a friend'),t('Zagraj!','Play!')]
   labels.forEach((s,i)=>{
    const done=st.players.length>1&&i<2
    const li=element('li',s,done?'done':i===(st.players.length>1?2:0)?'now':'')
    const no=element('b',done?'':i+1);if(done)no.append(icon('check'));li.prepend(no);steps.append(li)
   })
   pane.append(steps)
  }
  if(!lead){
   pane.append(element('h3',t('Dołączasz do pokoju','You’re joining')+' • '+(name(st.nicks[st.host])||t('Gospodarz','Host'))),tile(page,false))
   if(st.online)pane.append(nickRow())
  }
  if(lead&&!st.locked&&!playing)pane.append(invitation())
  if(lead&&st.locked&&!playing)pane.append(button(t('Wejście zamknięte • Otwórz pokój','Room locked • Unlock'),()=>send({type:'lock',value:false}),'aqua'))
  const h=element('h3',t('Gracze','Players')+' '+st.players.length+'/'+st.capacity)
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
    if(confirm(t('Wrócić razem do pokoju i zakończyć rundę?','End this round and bring everyone back?'))&&signal('room'))location.reload()
   },'back'))
  }else if(lead){
   const start=button('',()=>{
    if(!canStart())return refresh()
    const n=crypto.getRandomValues(new Uint32Array(1))[0]>>>1
    if(signal('count',n))startCount(n)
   },'sun start')
   start.id='launch';foot.append(start);refresh()
  }else{
   const wait=element('div',t('Czekasz, aż gospodarz zacznie grę','Waiting for the host to start'),'waiting')
   wait.setAttribute('role','status');foot.append(wait)
  }
  foot.append(action('exit',t('Opuść pokój','Leave room'),confirmLeave,'leave'))
 }
 if(open)modal.scrollTop=y
 speak(message)
}
// Emotki: mały przycisk przy krawędzi ekranu, tylko w pokoju online z co najmniej dwiema osobami.
function dock(){
 if(!bar)return
 const on=state.connected&&phase==='playing'&&state.players.length>1
 bar.hidden=!on
 if(!on)bar.classList.remove('open')
}
function pop(from,e){
 if(!bubbles)return
 const b=element('div',(from===state.me?t('Ty','You'):name(state.nicks?.[from])||t('Gracz','Player'))+'  '+EMOTES[e],'bubble')
 bubbles.append(b)
 while(bubbles.children.length>3)bubbles.firstChild.remove()
 setTimeout(()=>b.remove(),2600)
}
function mount(){
 if(shadow||!document.body)return
 const root=element('div','');root.id='ew-party';document.body.appendChild(root)
 const fonts=element('style',`@font-face{font-family:EWShow;src:url(/fonts/lilita-one-latin-400-normal.woff2) format("woff2");font-display:swap}
@font-face{font-family:EWShow;src:url(/fonts/lilita-one-latin-ext-pl-400-normal.woff2) format("woff2");font-display:swap;unicode-range:U+0100-024F}
@font-face{font-family:EWText;src:url(/fonts/nunito-latin-800-normal.woff2) format("woff2");font-weight:800;font-display:swap}
@font-face{font-family:EWText;src:url(/fonts/nunito-latin-ext-800-normal.woff2) format("woff2");font-weight:800;font-display:swap;unicode-range:U+0100-024F}
`);document.head.append(fonts)
 shadow=root.attachShadow({mode:'open'})
 shadow.innerHTML=`<style>

 :host{font:800 16px/1.26 EWText,system-ui,sans-serif;color-scheme:light;letter-spacing:normal;word-spacing:normal;white-space:normal;text-transform:none;text-shadow:none}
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
 .invite{border-radius:19px;padding:8px 10px 11px;background:#dff5ff;color:#0c1c56;display:grid;grid-template-columns:1fr auto 1fr}
 .invite button{position:relative;white-space:nowrap}
 .digits{font:900 clamp(20px,3.8vw,26px)/1.1 Consolas,ui-monospace,monospace;color:#0c1c56;letter-spacing:1px;padding:4px;background:none}
 .copy{color:#184181;font-size:14px;padding:6px 9px;background:#c1e6fa;gap:5px}
 .copy svg{width:18px}
 .aqua{font-size:21px;background:linear-gradient(#6ffcf8,#2adfe9);box-shadow:0 4px #0c9bb9;color:#092155}
 .success{position:absolute;z-index:5;top:-28px;left:50%;transform:translateX(-50%);background:#00744f;border-radius:13px;font:800 14px EWText,sans-serif;color:white;padding:7px 11px;letter-spacing:normal;box-shadow:0 4px 12px #09193d5c}
 .success svg{width:18px;height:18px}
 .players{display:grid;grid-template-columns:repeat(var(--slots),minmax(0,1fr));gap:9px}
 .person{position:relative;padding:10px;background:linear-gradient(115deg,#344ba3,#263982);border:1px solid #91bbff60;border-radius:18px;justify-content:flex-start;min-height:78px}
 .person.empty{border:2px dashed #7ea1eb8c;background:#0b1a564f;justify-content:center;color:#c1d5ff;font-size:14px}
 .avatar{position:relative;width:52px;aspect-ratio:1;display:block;border:2px solid white;border-radius:50%;flex:none;box-shadow:0 3px 0 #111b60}
 .avatar img{width:100%;height:100%;object-fit:cover;border-radius:50%}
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
 .shelf{min-width:0;gap:5px}
 .pickHead{display:flex;align-items:center;justify-content:space-between;gap:4px;margin:-3px 0 -5px}
 .pickHead h3{margin:0}
 .allGames{font-size:14px;color:#75f9ff;padding:6px 12px;border:1px solid #78eaff66;white-space:nowrap}
 .shelf.all{display:block}
 .shelf.all .arrow{display:none}
 .shelf.all .strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));scroll-snap-type:none;overflow:visible}
 .shelf.all .tile{min-width:0}
 @media(max-width:640px){.shelf.all .strip{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(max-width:470px){.shelf.all .strip{grid-template-columns:repeat(2,minmax(0,1fr))}.pickHead h3{font-size:19px}.allGames{font-size:13px}}
 .strip{display:flex;align-items:stretch;gap:9px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;touch-action:pan-x pan-y;scrollbar-width:none;padding:3px;scroll-padding:3px}
 .arrow{min-height:56px;width:48px}
 .arrow:disabled{opacity:.42}
 .tile{position:relative;background:#354f9e;flex:0 0 calc((100% - 27px)/4);border-radius:15px;border:2px solid #9dbfff52;color:#fff;padding:0;flex-direction:column;overflow:hidden;gap:0;justify-content:flex-start;scroll-snap-align:start}
 .tile img{display:block;width:100%;aspect-ratio:2.08;object-fit:cover}
 .tile strong{font-size:13px;padding:5px 3px;line-height:1.04;display:grid;place-items:center;flex:auto}
 .tile .tag{position:absolute;right:4px;top:4px;color:#fff;background:#071138e8;gap:4px}
 .tile svg{width:15px;height:15px}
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
 .nickrow{font-size:15px;justify-content:flex-start}
 .nick{margin-right:auto;overflow-wrap:anywhere;text-align:left;animation:pop .25s ease-out}
 .dice,.profile{font-size:14px;color:var(--sky);background:#162663;border:1px solid #597ac6}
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
 #emo.open .set{display:grid}
 #emo .set button{width:48px;height:48px}
 @media(max-width:680px){
 dialog,dialog.compact{--pad:14px;inset:auto 0 0;width:100%;margin:0 auto;border-radius:26px 26px 0 0;border-bottom:0;max-height:calc(100dvh - max(10px,env(safe-area-inset-top)))}
 dialog.counting{margin:auto;inset:0;border-radius:28px;width:86%}
 header{height:65px}header img{width:72px;height:46px}
 main,.compact main{gap:9px}
 .steps{padding:6px 5px;align-items:flex-start;font-size:13px;gap:4px;line-height:1.13}
 .steps li{flex:1;flex-direction:column;gap:5px}
 .steps b{width:25px;height:25px;font-size:16px}
 .invite{grid-template-columns:1fr auto;gap:4px;padding:4px 8px 11px}
 .digits{font-size:clamp(16px,5.25vw,24px);letter-spacing:0;padding:0}
 .invite .aqua{grid-column:span 2}
 .copy{font-size:12px;padding:3px 6px}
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
 @media(max-width:370px){.copy{font-size:0;gap:0;width:48px}.person{flex-direction:column}.who{text-align:center}.who small{justify-content:center}.steps{font-size:12px}.arrow{display:none}.digits{font-size:20px}}
 @media(max-height:520px){header{height:55px}header img{height:42px}footer{flex-wrap:nowrap;gap:6px;padding:6px var(--pad) max(9px,env(safe-area-inset-bottom))}footer .sun,footer .waiting{flex:1;min-height:48px;font-size:20px}.back,.leave{font-size:13px}.counting{padding:14px 0}.counter{font-size:32dvh}}
 @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

 </style><dialog aria-labelledby="title"><header><img src="/ew/word.webp" alt="EDEK World"><h2 id="title"></h2></header><main></main><div class="status" role="status"></div><footer></footer></dialog><div id="emo" hidden><button class="face" aria-label="${t('Emotki','Emotes')}">😀</button><div class="set"></div></div><div id="pops" aria-live="polite"></div>`
 modal=shadow.querySelector('dialog');pane=shadow.querySelector('main')
 bar=shadow.getElementById('emo');bubbles=shadow.getElementById('pops')
 bar.querySelector('.face').onclick=()=>bar.classList.toggle('open')
 EMOTES.forEach((x,i)=>{const b=button(x,()=>{send({type:'emote',e:i});bar.classList.remove('open')});b.setAttribute('aria-label',x);bar.querySelector('.set').append(b)})
 // Dotyk i kliknięcia w emotkach nie mogą sterować grą pod spodem.
 for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup'])bar.addEventListener(type,e=>e.stopPropagation())
 const close=action('close',t('Zamknij','Close'),dismiss,'close',true)
 shadow.querySelector('header').append(close)
 bar.prepend(action('home',t('Pokój','Room'),show,'home',true))
 modal.oncancel=e=>{e.preventDefault();dismiss()}
 for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click'])modal.addEventListener(type,e=>e.stopPropagation())
 draw();dock()
}
function show(){mount();draw();if(modal&&!modal.open){modal.showModal();modal.scrollTop=0}}
window.EdekParty=Object.freeze({
 open:show,close(){if(phase==='playing'||!state.connected)modal?.close()},leave,
 returnToRoom(){if(!host()||phase!=='playing'||!signal('room'))return false;location.reload();return true},
 get justStarted(){return phase==='playing'&&performance.now()-lastGo<1600},
 get available(){return !!endpoint},get online(){return online},get isOpen(){return !!modal?.open},
 get state(){return state}, get link(){return invite()},
 create(){if(!state.room)connect()},join(room){if(valid(code(room))&&!state.room)connect(room)},
 send(payload){return state.connected&&send({type:'data',game:state.game,payload})},
 emote(i){return state.online&&Number.isInteger(i)&&i>=0&&i<EMOTES.length&&send({type:'emote',e:i})},
 nameOf(id){return name(state.nicks?.[id])},
 avatarOf(id){return state.avatars?.[id]??-1},
 get profile(){return {avatar:profile.avatar,nick:nick.slice()}},
 nickName(n){return Array.isArray(n)&&n.every(x=>Number.isInteger(x)&&x>=0&&x<16)?name(n):''},
 switchGame(game){if(state.me===state.host&&state.connected&&Object.hasOwn(games,game)&&(!allowed||allowed.has(game)))return send({type:'game',game});return false}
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
 if(online)mount()
 if(page==='turbo-wozek'){
  const observer=new MutationObserver(()=>{
   if(!document.getElementById('onlinePanel'))return
   observer.disconnect()
   if(state.connected){emit({type:'state',state});standby()}
  })
  if(!document.getElementById('onlinePanel'))observer.observe(document.body,{subtree:true,childList:true})
 }
 if(page==='edek-geo')new MutationObserver(()=>{
  if(phase==='lobby'&&state.connected&&modal?.open&&document.querySelector('dialog[open]')){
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
for(const type of ['keydown','keyup','keypress'])window.addEventListener(type,e=>{if(modal?.open){e.stopImmediatePropagation();if(e.code==='Escape'){e.preventDefault();if(e.type==='keydown')dismiss()}}},true)
// Rekord z ligi edek.kids (ek-rounds.js) trafia też do profilu, żeby był widoczny na innym urządzeniu.
window.addEventListener('ek:saved',e=>{const d=e.detail;if(api&&d&&typeof d.slug==='string'&&Number.isInteger(d.score)&&d.score>0)fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'best',pid:profile.pid,game:d.slug,score:d.score}),keepalive:true}).catch(()=>{})})
window.addEventListener('pagehide',()=>{going=true;cancel()})
window.addEventListener('pageshow',e=>{if(e.persisted){going=false;if(state.room)connect(state.room,page,true)}})
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()
})()

(()=>{
'use strict'
// EDEK World: prywatne pokoje. Ten sam plik działa w LAN (serwer graj.mjs --lan) i przez internet
// (serwer pokoi w Cloudflare). Tryb wynika z adresu w <meta name="ew-party">: inny host niż strona = internet.
// Bez czatu i wolnego tekstu: nicki składamy z dwóch gotowych słów, emotki wybieramy z gotowej listy.
if(window.EdekParty)return
const games={"turbo-gol":[2,"Turbo Gol","Turbo Goal"],"kolorowy-szal":[2,"Kolorowy Szał","Colour Rush"],"wyspy-przyjazni":[2,"Wyspy Przyjaźni","Friendship Islands"],"kanapa":[2,"Wnosimy kanapę!","Couch Crew!"],"balonowe-sumo":[4,"Balonowe sumo","Bubble Bump"],"edek-geo":[2,"Edek Geo","Edek Geo"],"sciana-nadchodzi":[2,"Ściana nadchodzi!","Strike a Pose!"],"quiz-edka":[4,"Wielki quiz Edka","Edek’s Big Quiz"],"wodna-arena":[4,"Wodna arena","Splash Squad"],"edek-stars":[4,"Edek Stars","Edek Stars"],"robot-rush":[4,"Roboty na start!","Robo Rumble Run"],"turbo-deska":[2,"Turbo Deska","Turbo Board"],"turbo-wozek":[2,"Turbo Wózek","Turbo Cart"]}
const page=location.pathname.split('/')[2]
const store=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem('ew.party.'+k);if(v)sessionStorage.setItem('ew.party.'+k,v);else sessionStorage.removeItem('ew.party.'+k)}catch{}}
const keep=(k,v)=>{try{if(v===undefined)return localStorage.getItem('ew.party.'+k);localStorage.setItem('ew.party.'+k,v)}catch{}}
let lang=new URLSearchParams(location.search).get('lang')
if(!['en','pl'].includes(lang)){try{lang=localStorage.getItem('edek.lang')}catch{}}
const pl=lang?lang==='pl':navigator.language.startsWith('pl')
const t=(a,b)=>pl?a:b
const blank=()=>Object.freeze({connected:false,room:'',me:'',host:'',players:Object.freeze([]),game:'',locked:false,capacity:0,nicks:Object.freeze({}),online:false})
let state=blank(), hush=6000, ws=null, want='', going=false, retry=0, timer=0, quiet=0, message='', shadow, modal, pane, bar, bubbles, allowed=null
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
 const key=state.room+'/'+state.game,on=state.connected&&state.online&&state.players.length>1&&!played.has(key)
 if(!on){clearTimeout(together);together=0;return}
 if(!together)together=setTimeout(()=>{together=0;if(state.connected&&state.players.length>1&&state.room+'/'+state.game===key&&send({type:'played'}))played.add(key)},30000)
}
function emit(data){window.dispatchEvent(new CustomEvent('edek:party',{detail:data}))}
function update(next){
  state=next
  emit({type:'state',state})
  draw();dock();track()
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
  want=''
  if(state.room)store(state.room,null)
  send({type:'leave'})
  cancel()
  if(location.hash.startsWith('#party='))history.replaceState(null,'',location.pathname+location.search)
  message='';update(blank())
}
function fail(reason){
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
  timer=setTimeout(()=>{if(ws===active){active.onclose=null;active.close();lost(active)}},10000)
  active.onopen=()=>{if(ws===active)send(join?{type:'join',room:join,token:store(join),nick,...me()}:{type:'create',game,nick,...me()})}
  active.onmessage=e=>{
    if(ws!==active)return
    let m
    try{m=JSON.parse(e.data)}catch{return}
    if(m.type==='error')return fail(m.reason)
    if(m.type==='message'){
      if(m.game===page&&state.players.includes(m.from))emit({type:'message',from:m.from,payload:m.payload})
      return
    }
    if(m.type==='emote'){
      if(Number.isInteger(m.e)&&m.e>=0&&m.e<EMOTES.length&&state.players.includes(m.from)){pop(m.from,m.e);emit({type:'emote',from:m.from,emote:m.e})}
      return
    }
    if(m.type!=='state'||!valid(m.room)||!Object.hasOwn(games,m.game))return
    clearTimeout(timer);clearTimeout(quiet);quiet=0;retry=0;message=''
    store(m.room,m.token)
    if(Array.isArray(m.games))allowed=new Set(m.games)
    // Klient milknie krócej, niż serwer trzyma gracza na liście, żeby gospodarz i gość zawsze widzieli to samo.
    if(Number.isFinite(m.soft))hush=Math.max(0,Math.min(6000,m.soft-2000))
    if(m.game!==page){
      if(going)return
      going=true
      active.close(1000)
      location.assign('/gry/'+m.game+'/#party='+m.room)
      return
    }
    if(location.hash!=='#party='+m.room)history.replaceState(null,'','#party='+m.room)
    const first=!state.connected
    const nicks={},avatars={}
    if(m.nicks&&typeof m.nicks==='object')for(const id of m.players)if(Array.isArray(m.nicks[id]))nicks[id]=Object.freeze(m.nicks[id].slice(0,2))
    if(m.avatars&&typeof m.avatars==='object')for(const id of m.players)if(Number.isInteger(m.avatars[id])&&m.avatars[id]>=0&&m.avatars[id]<48)avatars[id]=m.avatars[id]
    update(Object.freeze({connected:true,me:m.me,host:m.host,room:m.room,players:Object.freeze(m.players.slice()),game:m.game,locked:m.locked,capacity:m.capacity,nicks:Object.freeze(nicks),avatars:Object.freeze(avatars),online}))
    if(first&&!again&&m.players.length>1)modal?.close()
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
function speak(status){const el=shadow?.querySelector('[role=status]');if(el)el.textContent=status}
function label(v,i){
  const st=state,own=v===st.me,n=st.nicks?.[v]
  return (v===st.host?'★ ':'')+(n?name(n)+(own?t(' (Ty)',' (You)'):''):(own?t('Ty','You'):t('Gracz ','Player ')+(i+1)))
}
function nickRow(){
  const row=element('div','','row')
  row.append(element('span',t('Twój nick: ','Your name: ')+name(nick),'nick'),button(t('🎲 Inny','🎲 Change'),()=>{
    nick=roll();keep('nick',nick.join(','))
    if(state.connected)send({type:'nick',nick,avatar:profile.avatar})
    if(api)fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'set',pid:profile.pid,nick})}).catch(()=>{})
    draw()
  },'ghost'))
  if(api){const a=element('a',t('Mój profil','My profile'),'ghost link');a.href='/profil/';a.target='_blank';a.rel='noopener';row.append(a)}
  return row
}
function draw(){
 if(!pane)return
 pane.replaceChildren()
 const st=state,lead=st.me===st.host
 if(!endpoint){pane.append(element('p',t('Tu działa tryb lokalny.','Local play is available here.')));return}
 if(!st.connected){
   if(Object.hasOwn(games,page))pane.append(button(t('Stwórz pokój','Create a room'),()=>connect(),'sun'))
   const form=element('form',''),input=document.createElement('input')
   input.placeholder=t('Kod pokoju','Room code');input.maxLength=14;input.autocomplete='off'
   input.setAttribute('aria-label',input.placeholder);input.autocapitalize='characters';input.spellcheck=false
   const go=button(t('Dołącz','Join'),null);go.type='submit';form.append(input,go)
   form.onsubmit=e=>{e.preventDefault();if(!valid(code(input.value)))return speak(t('Kod ma 12 znaków.','Enter a 12-character code.'));connect(input.value)}
   pane.append(form)
   if(online)pane.append(nickRow())
   pane.append(element('p',online?t('Bez konta i bez czatu. Graj tylko z osobami, które znasz.','No account, no chat. Play only with people you know.'):t('Bez konta. Graj tylko z osobami, które znasz.','No account needed. Play with people you know.')))
 }else{
   const group=element('div','', 'pills')
   st.players.forEach((v,i)=>{
     const text=label(v,i)
     group.append(lead&&v!==st.me?button(text+'  ×',()=>{if(confirm(t('Usunąć gracza i zamknąć pokój?','Remove this player and lock the room?')))send({type:'remove',id:v})},'ghost'):element('span',text))
   })
   pane.append(element('b',games[st.game][pl?1:2]+'   ·   '+st.players.length+'/'+st.capacity),group)
   if(!st.locked){
     pane.append(element('output',st.room.match(/.{4}/g).join(' ')))
     const row=element('div','', 'row')
     row.append(button(t('Kopiuj kod','Copy code'),()=>copy(st.room),'ghost'),button(t('Kopiuj link','Copy link'),()=>copy(invite()),'ghost'))
     pane.append(row)
   }
   if(st.online)pane.append(nickRow())
   pane.append(element('p',t('Kod tylko dla znajomych. Gospodarz może zmienić grę dla całej grupy.','Keep your code private. The host can switch games for everyone.')))
   if(lead){
     const sel=document.createElement('select')
     sel.setAttribute('aria-label',t('Inna gra','Choose a game'))
     for(const [key,g] of Object.entries(games)){
       if(g[0]<st.players.length||key===st.game||allowed&&!allowed.has(key))continue
       const opt=element('option',g[pl?1:2]);opt.value=key;sel.append(opt)
     }
     if(sel.options.length){
       const row=element('div','','row')
       row.append(sel,button(t('Zmień grę','Switch'),()=>send({type:'game',game:sel.value})))
       pane.append(row)
     }
   }
   if(st.players.length>1)pane.append(button(t('Wróć do gry','Back to game'),()=>modal.close(),'sun'))
   const row=element('div','', 'row')
   if(lead)row.append(button(st.locked?t('Otwórz pokój','Unlock'):t('Zamknij wejście','Lock room'),()=>send({type:'lock',value:!st.locked}),'ghost'))
   row.append(button(t('Opuść pokój','Leave room'),leave,'ghost'));pane.append(row)
 }
 speak(message)
}
// Emotki: mały przycisk przy krawędzi ekranu, tylko w pokoju online z co najmniej dwiema osobami.
function dock(){
 if(!bar)return
 const on=state.connected&&state.online&&state.players.length>1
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
async function copy(txt){
 try{await navigator.clipboard.writeText(txt);speak(t('Skopiowano','Copied'))}
 catch{const input=document.createElement('input');input.readOnly=true;input.value=txt;pane.append(input);input.select();document.execCommand('copy')}
}
function mount(){
 if(shadow||!document.body)return
 const root=element('div','');root.id='ew-party';document.body.appendChild(root)
 shadow=root.attachShadow({mode:'open'})
 shadow.innerHTML=`<style>
 :host{font:800 16px/1.35 Nunito,system-ui,sans-serif;color-scheme:light}
 *{box-sizing:border-box}
 dialog{position:fixed;inset:0;width:min(94vw,424px);max-width:96vw;max-height:92dvh;overflow:auto;text-align:center;padding:22px;border:2px solid #fff4;border-radius:26px;color:white;background:linear-gradient(140deg,#172e78,#10163b 80%);box-shadow:0 16px 70px #08093980}
 dialog::backdrop{background:#010a28b3}
 header,.row,form,.pills{display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap}
 header{text-align:left;justify-content:space-between;font-size:21px;line-height:1.04;margin-bottom:16px}
 header small{font-size:11px;letter-spacing:1px;color:#75e9ff;display:block;margin-bottom:5px}
 button,input,select{min-height:44px;border:0;border-radius:14px;font:inherit;font-size:15px;cursor:pointer;min-width:0;padding:10px 13px}
 button{background:#66e8f3;color:#0c1a47;transition:filter .15s,transform .15s}
 button:hover{filter:brightness(1.09);transform:translateY(-1px)}
 form input,select{flex:1;background:#eef7ff;color:#0d204c;max-width:100%}
 form input{letter-spacing:1px;text-transform:uppercase}
 main{display:grid;grid-template-columns:100%;gap:12px}
 output{letter-spacing:2px;font:bold clamp(18px,5vw,25px)/1.2 ui-monospace,monospace;color:#ffe454;user-select:all}
 p{margin:0;color:#d8e6ff;font-size:14px;font-weight:600}
 .nick{font-size:15px;color:#fff}
 .link{display:inline-flex;align-items:center;min-height:44px;padding:10px 13px;border-radius:14px;text-decoration:none;font-size:14px}
 .sun{background:#ffd848;box-shadow:0 3px #f29116;font-size:17px}
 .ghost,.pills span{background:#ffffff1a;color:white;font-size:14px}
 .pills span{padding:9px 13px;border-radius:14px}
 [role=status]{font-size:14px;color:#ffe997;margin-top:8px}
 #emo{position:fixed;left:8px;top:50%;transform:translateY(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:6px;align-items:flex-start}
 #emo[hidden]{display:none}
 #emo .face{width:46px;height:46px;min-height:0;padding:0;border-radius:50%;font-size:24px;background:#10163bcc;box-shadow:0 2px 10px #0006}
 #emo .set{display:none;flex-direction:column;gap:4px;background:#10163be6;padding:6px;border-radius:18px}
 #emo.open .set{display:flex}
 #emo .set button{width:42px;height:42px;min-height:0;padding:0;font-size:22px;background:transparent}
 #pops{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:6px;align-items:center;pointer-events:none}
 .bubble{background:#ffffffee;color:#10163b;padding:7px 14px;border-radius:16px;font-size:16px;box-shadow:0 4px 18px #0005;animation:up 2.6s ease forwards}
 @keyframes up{0%{opacity:0;transform:translateY(8px)}10%,80%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-8px)}}
 </style><dialog><header><div><small style="margin:0 0 3px"><img src="/ew/word.webp" width="84" height="42" style="display:block;object-fit:contain;max-width:100%" alt="Edek World"></small>${t('Prywatny pokój','Private room')}</div></header><main></main><div role="status"></div></dialog><div id="emo" hidden><button class="face" aria-label="${t('Emotki','Emotes')}">😀</button><div class="set"></div></div><div id="pops" aria-live="polite"></div>`
 modal=shadow.querySelector('dialog');pane=shadow.querySelector('main')
 bar=shadow.getElementById('emo');bubbles=shadow.getElementById('pops')
 bar.querySelector('.face').onclick=()=>bar.classList.toggle('open')
 EMOTES.forEach((x,i)=>{const b=button(x,()=>{send({type:'emote',e:i});bar.classList.remove('open')});b.setAttribute('aria-label',x);bar.querySelector('.set').append(b)})
 // Dotyk i kliknięcia w emotkach nie mogą sterować grą pod spodem.
 for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup'])bar.addEventListener(type,e=>e.stopPropagation())
 const close=button('×',()=>modal.close(),'ghost');close.setAttribute('aria-label',t('Zamknij','Close'));shadow.querySelector('header').append(close)
 draw();dock()
}
function show(){mount();draw();if(modal&&!modal.open)modal.showModal()}
window.EdekParty=Object.freeze({
 open:show,close(){modal?.close()},leave,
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
function boot(){
 if(online)mount()
 if(valid(incoming)&&endpoint)connect(incoming)
 // „Zagraj znowu” z profilu: /gry/<gra>/#nowy-pokoj otwiera okienko i od razu tworzy pokój.
 else if(location.hash==='#nowy-pokoj'&&endpoint&&Object.hasOwn(games,page)){history.replaceState(null,'',location.pathname+location.search);show();connect()}
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-ew-party]'))show()})
}
for(const type of ['keydown','keyup','keypress'])window.addEventListener(type,e=>{if(modal?.open){e.stopImmediatePropagation();if(e.code==='Escape'){e.preventDefault();modal.close()}}},true)
// Rekord z ligi edek.kids (ek-rounds.js) trafia też do profilu, żeby był widoczny na innym urządzeniu.
window.addEventListener('ek:saved',e=>{const d=e.detail;if(api&&d&&typeof d.slug==='string'&&Number.isInteger(d.score)&&d.score>0)fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'best',pid:profile.pid,game:d.slug,score:d.score}),keepalive:true}).catch(()=>{})})
window.addEventListener('pagehide',()=>{going=true;cancel()})
window.addEventListener('pageshow',e=>{if(e.persisted){going=false;if(state.room)connect(state.room,page,true)}})
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()
})()

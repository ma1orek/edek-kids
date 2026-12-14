import {makeView} from './view.js'
import {fresh,tick,command,clamp,target,route,course,goalFor,count,reward} from './flock.js'
const $=s=>document.getElementById(s),show=(s,b=true)=>$(s).hidden=!b,txt=(s,v)=>{if($(s).textContent!==v)$(s).textContent=v}
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{}}
const qs=new URLSearchParams(location.search),pl=(qs.get('lang')||store('edek.lang')||'pl')!=='en',lang=pl?'pl':'en',t=(a,b)=>pl?a:b
document.documentElement.lang=lang;store('edek.lang',lang);document.title=t('Gąski','Goslings')+' | EDEK World'
const ep=window.EdekParty,state=()=>ep?.state||{},host=()=>state().me===state().host
let freeWalk=store('gaski.roam')==='1'
let book={walk:[0,0,0],open:0,records:[0,0,0],clean:[0,0,0],hat:false,boost:false}
try{Object.assign(book,JSON.parse(store('gaski.3')))}catch{}
const save=()=>store('gaski.3',JSON.stringify(book))
let level=clamp(Number(store('gaski.route'))||0,0,freeWalk?2:book.open),game=null,role=0,net=false,ready=false,view,rematch=0,seq=0,voiceIndex=-1,results=false,lastSend=0,lastInput=0,stamp=0,drag=null
const places=t(['Aleja Wiśniowa','Przystań','Święto Kwiatów'],['Cherry Lane','The Marina','Flower Fair']),names=t(['Edek','Pola','Gucio','Figa','Tuptuś'],['Edek','Poppy','Gus','Fig','Pip'])
const traits=t(['Prowadzisz stado','Wołasz z daleka','Szybciej hamujesz','Sięgasz po dalsze kwiaty','Biegasz szybciej'],['Lead the flock','Call from farther away','Brake faster','Reach more flowers','Run faster'])
let showRoleUntil=0
const prompts={ready:t('Piłka przed tobą','Ball ahead'),jump:t('Przeskocz piłkę!','Jump over the ball!'),
 gather:t('Zbiórka pod bramką','Gather at the gate'),go:t('Przejdź po pasach','Walk across'),find:t('Podejdź do pisklęcia','Walk up to the gosling'),back:t('Pisklę zostało z tyłu!','The gosling is behind you!'),call:t('Zawołaj pisklę!','Call the gosling!'),
 zebra:t('Podejdź do pasów','Head to the crossing'),center:t('Stań na środku przed pasami','Line up with the crossing'),stop:t('Przytrzymaj STOP','Hold STOP'),wait:t('Poczekaj na zielone','Wait for green'),green:t('Zielone! Puść STOP i idź','Green! Release STOP and go'),
 line:t('Ustaw stado gęsiego','Form a single file'),aim:t('Wejdź na kładkę','Head for the bridge'),steady:t('Środkiem kładki','Stay in the middle'),finish:t('Pod bramkę!','Through the gate!'),held:t('Puść STOP, żeby ruszyć','Release STOP to move'),end:t('Stado w komplecie!','Everyone is here!')}
const notes={bonk:t('Piłka! Skocz lub omiń','Jump or dodge the ball'),hop:t('Przeskok!  +35','Great jump!  +35'),file:t('Gęsiego!','Single file!'),fan:t('Luźny szyk','Spread out'),found:t('Jest z nami!  +100','Found you!  +100'),flower:t('Stokrotka  +55','Daisy  +55'),clear:t('Bez błędu!  +80','Perfect!  +80'),next:t('Idziemy dalej','Keep going'),edge:t('Ostrożnie!','Easy!')}
const paths={
 jump:'M5 24Q7 7 19 8L24 9M20 3l6 6-7 5M8 28h16 M11 22l4-3 5 3',
 foot:'M8 20Q2 14 6 6Q11 2 14 10L13 19ZM9 24l5-1 1 4-5 1ZM20 16Q17 5 23 3Q29 5 26 16ZM20 20h5l-1 4h-4Z',
 sun:'M22 16a6 6 0 1 0-12 0 6 6 0 1 0 12 0M16 3v3m0 20v3M3 16h3m20 0h3M7 7l2 2m14 14 2 2M7 25l2-2M23 9l2-2',
 song:'M12 23V8l14-4v16M12 13l14-4M12 23a4 3.5 0 1 0-8 0 4 3.5 0 1 0 8 0M26 20a4 3.5 0 1 0-8 0 4 3.5 0 1 0 8 0',
 feather:'M5 28 21 11M10 23Q5 17 10 11T28 4L25 14l-6 2 4 2Q19 24 10 23Z',
 medal:'M6 4h20v7c0 11-20 11-20 0ZM6 7H2Q2 15 8 15M26 7h4q0 8-7 8M16 20v7M10 28h12',
 goose:'M3 19c4 0 2-9 10-6 2 0 2-2 2-4-3-7 9-8 9-2l5 2-5 2-2 1c1 10-3 15-12 13-4-1-6-4-7-6Z M12 24v4m5-4v4 M7 18q5 5 10 0 M20 7h.2',
 line:'M17 2l-4 5 4 4 4-4z M17 13l-4 4 4 4 4-4z M17 23l-4 4 4 4 4-4z',
 stop:'M10 15V6a2 2 0 0 1 4 0v8V4a2 2 0 0 1 4 0v10V6a2 2 0 0 1 4 0v10-6a2 2 0 0 1 4 0v11C26 32 12 32 9 25l-5-8q0-5 6 1z',
 call:'M3 14h6l12-8v20L9 19H3z M9 20l2 7h4l-1-5 M25 12q4 4 0 8 M28 8q6 8 0 16',
 sound:'M3 12h6l8-7v22L9 20H3z M21 12q5 4 0 8 M25 7q8 9 0 18',
 mute:'M3 12h6l8-7v22L9 20H3z M22 11l8 10m0-10-8 10',
 people:'M3 27v-3q0-6 8-6t8 6v3z M16 10a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M20 6a5 5 0 0 1 0 10m2 3q8 0 7 8h-6'}
const icon=k=>'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
function logo(){
 const title=t('GĄSKI','GOSLINGS')
 const letters=[...title].map((c,i)=>{
  const x=i/(title.length-1)-.5
  return `<text x="0" y="0" text-anchor="middle" transform="translate(${400+x*(pl?368:481)} ${151+83*x*x}) rotate(${x*28})" font-family="L" font-size="${pl?148:109}" stroke-width="13" stroke-linejoin="round" stroke="#152e4c" paint-order="stroke" fill="url(#milk)">${c}</text>`
 }).join('')
 const feather=`<path fill="url(#milk)" stroke="#152e4c" stroke-width="6" stroke-linejoin="round" d="M27 8Q53 96 186 129Q183 80 136 49L133 79L124 43L97 29L98 51L88 26Q52 10 27 8Z"/><path d="M46 29Q88 83 199 134" stroke="#e35f34" stroke-width="5" fill="none" stroke-linecap="round"/>`
 $('logo').innerHTML=`<svg role="img" aria-label="${title}" viewBox="0 0 800 238"><defs><linearGradient id="milk" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".68" stop-color="#fffae6"/><stop offset="1" stop-color="#ffbe3d"/></linearGradient><g id="wing"><g transform="translate(40 101) rotate(-8) scale(.8 .73)">${feather}</g><g transform="translate(70 12) rotate(13)">${feather}</g></g><g id="words">${letters}</g></defs><g transform="translate(${pl?0:-65} 0)"><use href="#wing"/></g><g transform="translate(${pl?800:865} 0) scale(-1 1)"><use href="#wing"/></g><use href="#words" transform="translate(0 9)"/><use href="#words"/><path d="M305 191Q400 213 518 184Q417 228 305 191Z" fill="#ee7d38" stroke="#152e4c" stroke-width="5" stroke-linejoin="round"/></svg>`
}
logo()
$('solo').innerHTML=icon('goose')+t('Graj solo','Play solo')
$('online').innerHTML=icon('people')+t('Zagraj online','Play online')
txt('swap',t('Zmień rolę','Swap role'));txt('lang',pl?'EN':'PL')
for(const [id,k,label,key] of [['jump','jump',t('Skok','Jump'),'E'],['call','call',t('Wołaj','Call'),t('Spacja','Space')],['brake','stop','STOP','S / Shift'],['line','line',t('Gęsiego','Line up'),'F']]){
 $(id).innerHTML=icon(k)+label+'<kbd>'+key.replace('S / ','')+'</kbd>'
}
$('tour').innerHTML=icon('foot')+t('Przygoda','Adventure')
$('roam').innerHTML=icon('sun')+t('Na luzie','Free roam')
for(const [id,val] of [['tour',false],['roam',true]])$(id).onclick=()=>{freeWalk=val;store('gaski.roam',val?'1':'0');if(!val)level=Math.min(level,book.open);title();sfx('select')}
for(const [id,a,b] of [['prev','Poprzednia trasa','Previous trail'],['next','Następna trasa','Next trail'],['help','Jak grać','How to play'],['pause','Pauza','Pause']])$(id).ariaLabel=t(a,b)
function title(){
 $('tour').setAttribute('aria-pressed',String(!freeWalk));$('roam').setAttribute('aria-pressed',String(freeWalk))
 const best=freeWalk?book.walk[level]:book.records[level]
 $('stages').innerHTML=[0,1,2].map(n=>'<i class="'+(level===n?'chosen':n>book.open&&!freeWalk?'locked':'')+'"></i>').join('')
 txt('route',places[level])
 txt('best',(level+3)+t(level===2?' piskląt':' pisklęta',' goslings')+'   ·   '+(best?t('Rekord ','Best ')+best:freeWalk?t('Dowolna kolejność','Any order'):t('Poziom ','Level ')+(level+1)+'/3'))
 store('gaski.route',level)
}
title()
let ac,mix,voice,muted=store('gaski.quiet')==='1',sayTimer,lastSound=0
const track=new Audio()
track.loop=true;track.preload='none';track.src='aleja.mp3';track.volume=.31
let song=store('gaski.music')!=='0',musicReady=false
function soundtrack(){
 const play=song&&!muted&&!game?.paused&&!document.hidden
 $('music').classList.toggle('off',!song||muted);$('music').ariaLabel=song?t('Wyłącz muzykę','Music off'):t('Włącz muzykę','Music on')
 $('music').setAttribute('aria-pressed',String(song))
 if(!play){track.pause();return}
 if(musicReady&&track.paused)track.play().catch(()=>{})
}
$('music').innerHTML=icon('song')
$('music').onclick=()=>{song=!song;store('gaski.music',song?'1':'0');soundtrack()}
soundtrack()
function unlock(){
 if(!musicReady){musicReady=true;soundtrack()}
 if(muted||game?.paused)return
 const AudioEngine=window.AudioContext||window.webkitAudioContext
 if(!AudioEngine)return
 try{
  if(!ac){ac=new AudioEngine;mix=ac.createGain();mix.gain.value=.29;mix.connect(ac.destination)}
  if(ac.state==='suspended')ac.resume().catch(()=>{})
 }catch{}
}
document.addEventListener('pointerdown',unlock,true)
function tone(a,b,span,type='sine',delay=0,vol=.16){
 if(muted||!ac||game?.paused)return
 const v=ac.createOscillator(),gain=ac.createGain(),u=ac.currentTime+delay
 v.type=type;v.frequency.setValueAtTime(a,u);v.frequency.exponentialRampToValueAtTime(b,u+span)
 gain.gain.setValueAtTime(.001,u);gain.gain.exponentialRampToValueAtTime(vol,u+.013);gain.gain.exponentialRampToValueAtTime(.001,u+span)
 v.connect(gain);gain.connect(mix);v.start(u);v.stop(u+span+.03)
}
// Odtwarzacze bez Web Audio dostają lokalne próbki tych samych efektów.
const clips=new Map()
function sample(id,pitch=1){
 if(muted||game?.paused)return
 if(!clips.has(id))clips.set(id,new Audio('fx-'+id+'.wav'))
 const sound=clips.get(id)
 if(!sound.paused&&id==='step')return
 sound.preservesPitch=false;sound.playbackRate=pitch
 try{sound.currentTime=0}catch{}
 sound.play().catch(()=>{})
}
function stopClips(){for(const sound of clips.values())sound.pause()}
function sfx(name,i=role){
 if(!ac){
  if(name==='honk'||name==='found')sample('call',[1,1.19,.96,1.28,1.23][i])
  if(['found','clear','flower','green','plume','hop'].includes(name))sample('chord')
  else if(name==='bonk')sample('edge')
  else if(name!=='honk')sample(name==='edge'||name==='end'?name:'pop')
  return
 }
 if(name==='plume'||name==='hop'){const n=game?.combo||0;tone(784+n*122,994+n*130,.22,'sine',0,.46);tone(1320,1690,.21,'sine',.09,.24);return}
 if(name==='leap'){tone(271,891,.31,'triangle',0,.22);return}
 if(name==='bonk'){tone(286,75,.39,'triangle',0,.46);return}
 if(name==='honk'||name==='found'){
  const f=[314,375,300,450,409][i]
  for(const d of [0,.16]){tone(f,f*.76,.207,'triangle',d,.45);tone(f*1.98,f*1.5,.18,'sine',d,.096)}
 }
 if(['found','clear','flower','green','end'].includes(name))for(const [i,n] of (name==='end'?[523,659,784,1047,1319]:[659,880,1047]).entries())tone(n,n,.39,'sine',i*.123+.1,.33)
 else if(name==='edge')tone(167,89,.3,'triangle',0,.35)
 else if(name!=='honk')tone(501,724,.12)
}
function soundLabel(){
 $('audio').innerHTML=icon(muted?'mute':'sound')
 $('audio').ariaLabel=muted?t('Włącz dźwięk','Unmute'):t('Wycisz','Mute')
}
soundLabel()
let suspendedCaption=false
function silence(){track.volume=.31;suspendedCaption=false;voice?.pause();clearTimeout(sayTimer);show('caption',false)}
function say(k){
 silence();voiceIndex=k
 txt('caption',t({0:'Czekaj na zielony znak!',1:'Utrzymaj równowagę!',5:'Brawo!'},{0:'Wait for green!',1:'Keep your balance!',5:'Well done!'})[k]);show('caption')
 sayTimer=setTimeout(()=>show('caption',false),2270)
 if(muted){voice=null;return}
 track.volume=.105
 voice=new Audio(lang+k+'.mp3');voice.volume=.67;voice.onended=()=>{track.volume=.31}
 const playing=voice
 voice.play().catch(()=>{track.volume=.31;if(playing===voice&&!muted&&!game?.paused){clearTimeout(sayTimer);$('caption').textContent+=' · '+t('Powtórz','Replay')}})
}
$('caption').onclick=()=>say(voiceIndex)
$('audio').onclick=()=>{muted=!muted;store('gaski.quiet',muted?'1':'0');soundLabel();soundtrack()
 if(mix)mix.gain.value=muted?0:.29
 if(muted){track.volume=.31;stopClips();voice?.pause()}else{unlock();sfx('on')}
}
$('lang').onclick=()=>{const url=new URL(location);url.searchParams.set('lang',pl?'en':'pl');location.replace(url)}
const modal=(html,buttons)=>{
 $('paper').innerHTML=html
 for(const [id,label,fn] of buttons){const a=document.createElement('button');a.id=id;a.textContent=label;a.onclick=fn;$('paper').appendChild(a)}
 show('overlay')
}
function close(){show('overlay',false)}
const rules=()=>matchMedia('(pointer:coarse)').matches?t(
 '<p>Przesuń kółko lewym kciukiem. Podejdź do żółtego pisklęcia i dotknij „Wołaj”.</p><p>Przed pasami przytrzymaj STOP do zielonego światła. Przed kładką dotknij „Gęsiego”.</p><p>Omijaj donice. Dotknij „Skok” tuż przed piłką, żeby zdobyć 35 pkt. Trzy pióra z rzędu dają 90 pkt.</p><p>„Zmień rolę” pozwala grać gąską. W trybie „Na luzie” wracaj po maluchy w dowolnej kolejności.</p>',
 '<p>Drag the thumbstick to walk. Stand beside a yellow gosling and tap Call.</p><p>Hold STOP until the light turns green. Tap Line up before the bridge.</p><p>Dodge the pots. Tap Jump just before a ball to earn 35 points. Three feathers in a row earn 90 points.</p><p>Tap Swap role to play as a goose. In Free roam, double back for the goslings in any order.</p>'
 ):t('<p>Idź strzałkami, klawiszami WASD lub przeciągnij kółko. Podejdź do żółtego pisklęcia i zawołaj je spacją.</p><p>Przed pasami przytrzymaj STOP (Shift). Puść, gdy zapali się zielone światło. Na kładce idź gęsiego (F).</p><p>Przeskakuj piłki (E), omijaj donice i zbieraj pióra. Za trzy z rzędu dostaniesz 90 pkt. Q zmienia rolę solo. W sieci prowadźcie na zmianę.</p><p>Na luzie możesz zawrócić po pisklęta. Stado samo ustawi się na kładce i poczeka na zielone.</p>','<p>Move with arrows, WASD or the thumbstick. Get close to a yellow gosling and press Space to call it.</p><p>Hold STOP (Shift) before the crossing. Release on green. Form a line (F) on the bridge.</p><p>Jump over balls (E), dodge pots and collect feathers. Three in a row earn 90 pts. Q swaps roles in solo. Take turns leading online.</p><p>Free roam lets you double back for goslings. The flock lines up and waits for green automatically.</p>')
function how(){modal('<h1>'+t('Gęsiego do domu','Waddle home')+'</h1>'+rules()+'<p class="note">'+t('Zbierz dwie stokrotki w jednej rundzie, aby zdobyć koronę. Gdy Edek zejdzie bez błędu z pasów lub kładki, stado dostaje 80 pkt. Dwa takie przejścia zwiększają zasięg wołania.','Find two daisies in a round for a crown. Earn 80 points when Edek clears a crossing or bridge perfectly. Two clean crossings give you a longer call.')+'</p>',[['ok',t('Rozumiem','Got it'),close]])}
$('help').onclick=how
function choose(d){
 const n=mod(level+d,3)
 if(n>book.open&&!freeWalk){
  modal('<h1>'+places[n]+'</h1><p>'+t('Najpierw ukończ trasę „','First finish “')+places[n-1]+t('”.','”.')+'</p>',[['ok','OK',close]]);return
 }
 level=n;title();sfx('select')
}
function mod(a,b){return (a%b+b)%b}
$('next').onclick=()=>choose(1);$('prev').onclick=()=>choose(-1)
const blank=()=>({x:0,s:0,stop:false,call:false,line:false,jump:false})
let input=blank(),keys=new Set(),remote=new Map(),dx=0,dz=0
function release(){
 drag=null;dx=dz=0;keys.clear();input=blank();$('nub').style.transform='none';$('brake').classList.remove('down')
}
function controls(){
 const x=dx+Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'))
 const s=dz+Number(keys.has('ArrowUp')||keys.has('KeyW'))-Number(keys.has('ArrowDown')||keys.has('KeyS'))
 const k=Math.max(1,Math.hypot(x,s));input.x=x/k;input.s=s/k;input.stop=keys.has('ShiftLeft')||keys.has('ShiftRight')||keys.has('tap')
}
function move(e){
 if(e.pointerId!==drag)return
 const a=$('move').getBoundingClientRect(),r=a.width*.39
 dx=(e.clientX-a.left-a.width/2)/r;dz=-(e.clientY-a.top-a.height/2)/r
 const k=Math.max(1,Math.hypot(dx,dz));dx/=k;dz/=k
 $('nub').style.transform='translate('+dx*r+'px,'+-dz*r+'px)'
}
$('move').onpointerdown=e=>{drag=e.pointerId;$('move').setPointerCapture(drag);move(e)}
$('move').onpointermove=move
$('move').onlostpointercapture=e=>{if(e.pointerId===drag){drag=null;dx=dz=0;$('nub').style.transform='none'}}
$('brake').onpointerdown=e=>{keys.add('tap');$('brake').setPointerCapture(e.pointerId)}
$('brake').onlostpointercapture=()=>keys.delete('tap')
$('jump').onpointerdown=()=>input.jump=true;$('call').onpointerdown=()=>input.call=true;$('line').onpointerdown=()=>input.line=true
$('swap').onclick=()=>{if(!net&&game&&!game.done){game.owners[role]='';role=(role+1)%5;showRoleUntil=performance.now()+1650;game.owners[role]='solo';release();sfx('role')}}
addEventListener('keydown',e=>{
 unlock()
 if(!game){if(e.code==='Escape')close();if(e.code==='Enter'&&$('overlay').hidden&&!ep?.isOpen&&e.target===document.body)$('solo').click();return}
 if(e.code==='Escape'&&!e.repeat&&!game.done){pause();return}
 if(game.paused||game.done||ep?.isOpen)return
 if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 keys.add(e.code)
 if(e.code==='Space')input.call=true
 if(e.code==='KeyE')input.jump=true
 if(e.code==='KeyF')input.line=true
 if(e.code==='KeyQ')$('swap').click()
})
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',release)
document.addEventListener('visibilitychange',()=>{release();soundtrack();if(document.hidden&&!net&&game&&!game.done&&!game.paused)pause()})
function menu(){
 if(net)ep.leave()
 net=false;game=null;silence();stopClips();release();close();title();soundtrack()
 for(const k of ['menu','brand','help','lang'])show(k)
 show('pause',false);show('hud',false);document.body.classList.remove('game','online')
}
function enter(g,on){
 game=g;net=on;ready=true;freeWalk=g.freeWalk
 $('trail').innerHTML=g.layout.map(q=>'<i class="'+q.kind+'"></i>').join('')
 $('purse').innerHTML='<div>'+icon('medal')+'<b id="total"></b></div><div>'+icon('feather')+'<b id="feathers"></b></div>'
 soundtrack();remote.clear();lastSend=lastInput=0;stamp=seq=0;results=false;role=net?Math.max(0,g.owners.indexOf(state().me)):0;voiceIndex=-1;showRoleUntil=net?performance.now()+1620:0
 for(const k of ['menu','help','lang','brand'])show(k,false)
 show('swap',!on);show('hud');show('pause');release();silence();close();document.body.classList.add('game');document.body.classList.toggle('online',on);sfx('begin')
}
function start(on,course=level){
 if(!ready||on&&(!host()||!state().connected||state().players.length<2))return
 const ids=on?[state().host,...state().players.filter(id=>id!==state().host)].slice(0,5):['solo']
 if(on){ids.push(...ids.splice(0,rematch%ids.length));rematch++}
 const owners=Array.from({length:5},(_,i)=>ids[i]||'')
 enter(fresh(course,Date.now(),owners,book.hat,book.boost,freeWalk),on)
 if(net)send()
}
function pause(){
 if(!game||game.done||game.paused&&net&&!host())return
 if(net&&!host()){
  release()
  modal('<h1>'+t('Wspólny spacer','Flock walk')+'</h1><p>'+t('Gra trwa. Twoja gąska idzie z grupą. Pauzę dla wszystkich włącza gospodarz.','Play continues. Your goose follows the flock. The host can pause for everyone.')+'</p>',[['go',t('Wróć','Back'),close],['quit',t('Opuść pokój','Leave room'),menu]]);return
 }
 game.paused=!game.paused
 pausePanel()
 if(net)send()
}
function pausePanel(){
 release();soundtrack()
 if(!game.paused){
  close()
  if(!muted)ac?.resume()
  if(suspendedCaption){
   suspendedCaption=false;show('caption')
   sayTimer=setTimeout(()=>show('caption',false),1900)
   if(!muted&&voice&&!voice.ended)voice.play().catch(()=>{clearTimeout(sayTimer)})
  }
  return
 }
 suspendedCaption=!$('caption').hidden
 if(suspendedCaption){clearTimeout(sayTimer);show('caption',false)}
 stopClips();ac?.suspend();voice?.pause()
 const opts=net&&!host()?[]:[['go',t('Wznów','Resume'),pause]]
 if(!net)opts.push(['redo',t('Od nowa','Restart'),()=>{ac?.resume();start(false)}])
 opts.push(['quit',net&&host()?t('Do pokoju','Lobby'):t('Menu','Menu'),()=>{ac?.resume();if(net&&host()&&ep.returnToRoom())return;menu()}])
 modal('<h1>'+t('Przystanek','Rest stop')+'</h1>'+(net&&!host()?'<p>'+t('Gospodarz wstrzymał grę.','Paused by the host.')+'</p>':rules()),opts)
}
function end(){
 if(results)return
 results=true;release();show('hud',false);show('pause',false)
 const g=game,i=g.level,records=g.freeWalk?book.walk:book.records,old=records[i],unlocked=[]
 if(g.flowers>=2&&!book.hat){book.hat=true;unlocked.push(t('Korona dla Poli','A crown for Poppy'))}
 if(g.clean>=2&&!book.boost){book.boost=true;unlocked.push(t('Wołanie z daleka','Longer call'))}
 if(!g.freeWalk&&i<2&&i+1>book.open){book.open=i+1;unlocked.push(places[i+1])}
 records[i]=Math.max(old,g.score);if(!g.freeWalk)book.clean[i]=Math.max(book.clean[i],g.clean);save()
 const opts=[]
 if(!net||host()){
  if(i<2)opts.push(['advance',t('Dalej','Next trail'),()=>{level=i+1;title();start(net,level)}])
  opts.push(['again',t('Rewanż','Rematch'),()=>start(net,i)])
 }
 if(net&&host())opts.push(['room',t('Do pokoju','Lobby'),()=>ep.returnToRoom()])
 else opts.push(['quit',net?t('Opuść pokój','Leave room'):'Menu',menu])
 const summary=t('Pisklęta','Goslings')+' '+g.flock+'/'+(i+3)+' · '+t('Stokrotki','Daisies')+' '+g.flowers+'/'+(i+3)
 const wait=net&&!host()?'<p>'+t('Gospodarz wybiera kolejną trasę.','The host chooses the next walk.')+'</p>':''
 modal('<h1>'+prompts.end+'</h1><div class="big">'+g.score+' '+t('pkt','pts')+'</div><p>'+places[i]+' · '+Math.floor(g.t)+' s · '+(g.score>old?t('Nowy rekord!','New best!'):t('Rekord ','Best ')+old)+'</p><p>'+summary+'<br>'+t('Pióra ','Feathers ')+count(g.plumes)+'/'+course(g).feathers.length+' · '+t('Przeskoki ','Jumps ')+count(g.leaps)+'<br>'+t('Przejścia bez błędu','Clean crossings')+' '+g.clean+'/'+[2,3,4][i]+'</p>'+(unlocked.length?'<h2>'+t('Zdobywasz','Unlocked')+' · '+unlocked.join(' + ')+'</h2>':'')+wait,opts)
 say(5)
}
$('pause').onclick=pause;$('solo').onclick=()=>start(false);$('online').onclick=()=>ep?.open()
function send(){
 if(!net||!host())return
 stamp++
 ep.send({type:'g35',n:stamp,g:game})
 lastSend=performance.now()
}
function validate(g){
 if(!g||!Number.isSafeInteger(g.id)||!Number.isInteger(g.level)||g.level<0||g.level>2||!Array.isArray(g.layout)||!Array.isArray(g.owners)||g.owners.length!==5||!g.owners.every(o=>typeof o==='string'&&o.length<=90))return false
 if(typeof g.freeWalk!=='boolean'||![g.bonus,g.plumes,g.leaps,g.hits,g.combo].every(x=>Number.isSafeInteger(x)&&x>=0&&x<=32767))return false
 if(![g.flock,g.clean,g.flowers,g.seq].every(n=>Number.isSafeInteger(n)&&n>=0)||g.flock>g.level+3||g.clean>4||g.flowers>5)return false
 if(![g.near,g.wait,g.at].every(Number.isFinite)||typeof g.event!=='string'||g.event.length>16||!['green','line','brake','hat','boost'].every(k=>typeof g[k]==='boolean'))return false
 if(![g.lastHop,g.lastPlume,g.gather,g.fileX,g.fileTo].every(v=>v===undefined||Number.isFinite(v)))return false
 const ref=route(g.level,g.id)
 if(!Number.isInteger(g.k)||!ref[g.k]||g.layout.length!==ref.length||g.layout.some((o,i)=>!o||o.x!==ref[i].x||o.s!==ref[i].s||o.kind!==ref[i].kind||o.flower!==ref[i].flower))return false
 return Number.isFinite(g.t)&&g.t>=0&&typeof g.done==='boolean'&&typeof g.paused==='boolean'&&(!g.done||Number.isFinite(g.score))&&Array.isArray(g.p)&&g.p.length===5+g.flock&&g.p.length<=10&&g.p.every(p=>p&&[p.x,p.s,p.vx,p.vs,p.walk,p.call].every(Number.isFinite)&&Math.abs(p.x)<4&&p.s<94&&p.s>-14)
}
window.addEventListener('edek:party',({detail:d})=>{
 const a=state()
 if(d.type==='state'){
  if(!net||!game)return
  if(!a.connected){release();return}
  if(host()){
   game.owners=game.owners.map(id=>a.players.includes(id)?id:'')
   for(const id of a.players)if(!game.owners.includes(id)&&game.owners.includes(''))game.owners[game.owners.indexOf('')]=id
   if(!game.owners[0]&&game.owners.includes(a.me)){game.owners[game.owners.indexOf(a.me)]='';game.owners[0]=a.me}
   role=game.owners.indexOf(a.me);send()
  }
  return
 }
 const p=d.payload
 if(d.type!=='message'||!p||!a.connected||a.game!=='gaski'||!a.players.includes(d.from))return
 if(!host()&&d.from===a.host&&p.type==='g35'&&Number.isSafeInteger(p.n)&&validate(p.g)&&p.g.owners.includes(a.me)){
  const g=p.g
  if(!net||game?.id!==g.id){if(net&&game&&g.id<game.id)return;enter(g,true);if(g.paused)pausePanel()}
  else if(p.n<=stamp)return
  const pauseChange=g.paused!==game.paused
  game=g;stamp=p.n;role=g.owners.indexOf(a.me)
  if(pauseChange)pausePanel()
 }else if(net&&host()&&game&&p.type==='g35key'&&p.id===game.id&&d.from!==a.me&&game.owners.includes(d.from)){
  const q=p.u,old=remote.get(d.from)
  if(!q||![q.x,q.s].every(Number.isFinite)||Math.hypot(q.x,q.s)>1.002||!['stop','line','call','jump'].every(k=>typeof q[k]==='boolean'))return
  const now=performance.now()
  if(old&&now-old.ms<22)return
  remote.set(d.from,{...q,call:q.call||!!old?.call,line:q.line||!!old?.line,jump:q.jump||!!old?.jump,ms:now})
 }
})
window.EWMatch={get ready(){return ready},start(){rematch=0;start(true)}}
function update(now,dt){
 controls()
 if(net&&!host()){
  if(now-lastInput>=78&&state().connected&&!game.done){
   ep.send({type:'g35key',id:game.id,u:input});lastInput=now;input.jump=input.line=input.call=false
  }
 }else{
  const k=game.owners.map((id,i)=>i===role?input:id&&now-remote.get(id)?.ms<450?remote.get(id):null)
  while(dt>.00001){const step=Math.min(1/60,dt);tick(game,k,step);dt-=step}
  if(net&&(now-lastSend>=(game.done?640:78)||game.done&&!results))send()
 }
 if(seq!==game.seq){seq=game.seq;sfx(game.event,Math.max(0,game.p.findIndex(p=>p.call>.2)))}
 if(game.done){end();return}
 if(game.paused)return
 const g=game,cmd=command(g,role),o=target(g)
 const jump=g.p[role].cool||0
 $('jump').style.setProperty('--ready',Math.round((1-jump/1.46)*100)+'%');$('jump').classList.toggle('wait',jump>0)
 if((g.green||o.kind!=='cross')&&voiceIndex===0){silence();voiceIndex=-1}
 if(o.kind==='cross'&&g.near>0&&!g.green&&voiceIndex!==0)say(0)
 if(o.kind==='bridge'&&o.s-g.p[0].s<6&&voiceIndex!==1)say(1)
 if(o.kind==='chick')voiceIndex=-1
 txt('role',t('Ty · ','You · ')+names[role])
 txt('tally',t('Pisklęta ','Goslings ')+g.flock+'/'+(g.level+3)+'   ✿ '+g.flowers)
 txt('total',reward(g));txt('feathers',count(g.plumes)+'/'+course(g).feathers.length)
 const trail=$('trail'),nextGoal=goalFor(g,role)
 for(let j=0;j<g.layout.length;j++){
  const q=g.layout[j],el=trail.children[j]
  el.classList.toggle('got',q.kind==='chick'?!!q.saved:g.k>j)
  el.classList.toggle('here',nextGoal===q)
 }
 const both=g.t-g.lastHop<.54&&g.t-g.lastPlume<.54||Math.abs(g.lastHop-g.lastPlume)<.38&&g.t-Math.max(g.lastHop,g.lastPlume)<1.17
 const paired=t('Skok i pióro','Jump + feather')+'  +'+(35+g.combo*15)
 notes.hop=both?paired:t('Przeskok!  +35','Great jump!  +35')
 notes.plume=both?paired:t('Pióro','Feather')+'  ×'+g.combo+'   +'+(g.combo*15)
 txt('goal',prompts[cmd])
 txt('callout',net&&!state().connected?t('Łączę ponownie…','Reconnecting…'):g.t-g.at<1.17&&notes[g.event]?notes[g.event]:now<showRoleUntil?traits[role]:'')
 $('meter').firstElementChild.style.width=100*clamp(cmd==='stop'?g.wait/.48:g.p[0].s/g.layout.at(-1).s,0,1)+'%'
 for(const [id,act] of [['jump','jump'],['brake','stop'],['call','call'],['line','line']])$(id).classList.toggle('cue',cmd===act||act==='jump'&&cmd==='ready')
 $('brake').classList.toggle('down',g.brake);$('line').classList.toggle('active',g.line)
 const step=Math.floor(g.p[role].walk/.341)
 if(lastSound!==step){if(!ac&&step%2===0)sample('step');else tone(g.line?210:143,61,.071,'triangle',0,.19);lastSound=step}
}
let last=0,startTime=0
function frame(now){
 const elapsed=Math.max(0,(now-last)/1000),dt=Math.min(.18,elapsed)
 last=now
 if(game)update(now,dt)
 if(!game?.paused)view.render(game,role,level,book.hat,dt,(now-startTime)/1000)
 requestAnimationFrame(frame)
}
try{
 view=await makeView($('world'))
 const proof=qs.has('proof')
 if(proof)show('ui',false)
 await document.fonts.ready
 startTime=last=performance.now()
 view.render(null,0,level,book.hat,.016,0)
 show('loading',false);ready=true;$('solo').disabled=false;$('online').disabled=!ep
 if(!proof)requestAnimationFrame(frame)
}catch(e){
 console.error(e);$('loading').innerHTML='<button onclick="location.reload()">'+t('Potrzebny WebGL2. Spróbuj ponownie','WebGL2 required. Retry')+'</button>'
}

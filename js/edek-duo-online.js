(()=>{
'use strict'
// EDEK World: zdalna wersja gry „we dwoje na jednym ekranie” (Turbo Deska: „2 graczy • Kto dalej?”).
// Gra udostępnia w torze-ramce window.duoLane = {start(seed), step(ms) -> [metry, koniec], move(-1|0|1), pause(), resume()}.
// Trasa wynika z ziarna, a jazda z ruchów, więc tor kolegi odtwarzamy z jego ruchów (sprawdzone: te same metry).
// Dwa tryby:
//  - online (pokój EdekParty): każdy jedzie u siebie, obok widać na żywo tor kolegi, wynik z metrów kolegi;
//  - duch (EdekGhost): „Wyzwij znajomego” zapisuje ziarno i ruchy na serwerze, znajomy z linku /graj/#duch=KOD
//    jedzie obok odtwarzanego przejazdu, a potem może odesłać własny.
// Przez sieć idą tylko liczby: ziarno, czas, kierunek ruchu, metry. Bez tekstu.
if(window!==parent||window.EdekDuoOnline)return
const P=window.EdekParty,G=window.EdekGhost
const GAME='turbo-deska'
if(!document.getElementById('duo'))return
const net=!!P?.online,ghosts=!!G?.available
if(!net&&!ghosts)return
const TAG='duo1',BUFFER=300
const en=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang)==='en'
const t=(a,b)=>en?b:a
let lanes=[],state='off',mode='net',round=0,seed=0,peerReady=false,meReady=false,countTimer=0,frame=0,last=0,acc=0,clock=0,sendTimer=0
let remote={events:[],t:0,at:0,rc:0,m:0,done:false},local={m:0,done:false},moves=[],ghost=null,saved=null
const box=document.createElement('div');box.id='netRace';box.hidden=true
box.innerHTML=`<style>
#netRace{position:fixed;inset:0;z-index:9998;background:#071337;color:#fff;display:grid;grid-template-columns:1fr 1fr;gap:3px;touch-action:none;font:900 clamp(14px,2vw,22px) nunito,sans-serif}
#netRace.single{grid-template-columns:1fr}
#netRace[hidden],#netRace [hidden]{display:none}
#netRace section{position:relative;min-width:0;display:grid;grid-template-rows:auto 1fr auto;text-align:center;background:#102552;--tone:#55faff}
#netRace section+section{--tone:#ffda50;background:#351f54}
#netRace header{color:var(--tone);padding:8px 0;border-bottom:3px solid}
#netRace output{display:block;color:#fff;font-size:1.35em}
#netRace iframe{width:100%;height:100%;min-height:0;border:none;pointer-events:none}
#netRace footer{display:flex;justify-content:center;gap:3px;padding:5px 0 max(6px,env(safe-area-inset-bottom));min-height:54px}
#netRace button{background:#243967;color:#fff;border:0;border-radius:16px;padding:10px 16px;min-height:44px;font:inherit;cursor:pointer}
#netRace footer button{background:var(--tone);color:#091638;width:30%;max-width:90px;padding:0;font-size:1.4em;touch-action:none}
#netRace aside{position:absolute;inset:0;background:#071337cf;display:grid;place-content:center;text-align:center;justify-items:center;gap:14px;padding:14px}
#netRace strong{font:italic 900 clamp(30px,6vw,72px) exo-2,sans-serif;color:#ffda50}
#netRace .go{background:#ffda50;color:#101941}
#netRace .link{font-size:.8em;opacity:.85;word-break:break-all;max-width:90vw;user-select:all}
#netRace .ghost iframe{opacity:.55}
#netRace .out iframe{opacity:.42}
</style><aside><strong></strong><div class="rules"></div><div class="link" hidden></div><button class="go"></button><button class="again" hidden></button><button class="menu">${t('Menu','Menu')}</button></aside>`
const panel=box.querySelector('aside'),title=panel.querySelector('strong'),rules=panel.querySelector('.rules'),go=panel.querySelector('.go'),again=panel.querySelector('.again'),linkBox=panel.querySelector('.link')
// Przyciski wyglądają jak przycisk trybu na jednym ekranie (gra stylizuje go po identyfikatorze).
const look=getComputedStyle(document.getElementById('duo'))
function extra(id,label,colour){
 const b=document.createElement('button');b.id=id;b.type='button';b.textContent=label
 for(const k of ['display','marginTop','marginLeft','marginRight','background','color','borderRadius','padding','minHeight','font','alignItems','cursor'])b.style[k]=look[k]
 b.style.border='2px solid '+colour
 return b
}
const after=[]
const netButton=net?extra('duoNet',t('Online • z kolegą','Online • with a friend'),'#ffda50'):null
const ghostButton=ghosts?extra('duoGhost',t('Wyzwij znajomego','Challenge a friend'),'#7dff9b'):null
for(const b of [netButton,ghostButton])if(b)after.push(b)
document.getElementById('duo').after(...after)
document.body.append(box)

const st=()=>P?.state||{players:[],connected:false}
const peer=()=>st().players.find(id=>id!==st().me)
const isHost=()=>st().me===st().host
const peerName=()=>P?.nameOf(peer())||t('Kolega','Friend')
const ghostName=()=>(ghost?.nick&&P?.nickName?.(ghost.nick))||t('Duch','Ghost')
const send=m=>mode==='net'&&P.send({tag:TAG,round,...m})
function dialog(head,text,action,fn,second,fn2){
 panel.hidden=false;title.textContent=head;rules.textContent=text||'';linkBox.hidden=true
 go.hidden=!action;go.disabled=false;go.textContent=action||'';go.onclick=fn||null
 again.hidden=!second;again.textContent=second||'';again.onclick=fn2||null
}
function freeze(on){for(const id of ['brand','start','tools'])document.getElementById(id)&&(document.getElementById(id).inert=on)}
function lane(i,mine){
 const sec=document.createElement('section')
 sec.innerHTML=`<header></header><iframe tabindex="-1"></iframe><footer></footer>`
 const head=sec.querySelector('header'),out=document.createElement('output');out.textContent='0 m'
 const f=sec.querySelector('iframe')
 const L={sec,head,out,f,api:null}
 const label=()=>{head.textContent=mine?t('Ty','You'):mode==='ghost'?'👻 '+ghostName():peerName();head.append(out)}
 label();L.label=label
 if(!mine&&mode==='ghost')sec.classList.add('ghost')
 if(mine)['←','↑','→'].forEach((s,j)=>{
  const b=document.createElement('button');b.textContent=s;b.setAttribute('aria-label',s)
  b.onpointerdown=e=>{e.preventDefault();input(j-1)}
  b.onclick=e=>{if(!e.detail)input(j-1)}
  sec.querySelector('footer').append(b)
 })
 // Tor to kopia tej samej strony w ramce, tak jak w trybie na jednym ekranie (bez skryptów zewnętrznych).
 f.name='edekDuo-'+i
 const copy=document.documentElement.cloneNode(true)
 copy.querySelector('#race')?.replaceChildren()
 for(const sel of ['#netRace','#ew-party','#duoNet','#duoGhost'])copy.querySelector(sel)?.remove()
 copy.querySelectorAll('script[src],iframe').forEach(n=>n.remove())
 copy.querySelector('#view')?.removeAttribute('style')
 f.srcdoc='<!doctype html>'+copy.outerHTML
 f.onload=()=>{
  if(!lanes.includes(L))return
  L.api=f.contentWindow.duoLane
  if(!L.api)return dialog(t('Błąd toru','Track error'),t('Spróbuj ponownie w menu.','Try again from the menu.'))
  if(lanes.every(x=>x.api))loaded()
 }
 box.insertBefore(sec,panel)
 return L
}
function open(kind){
 if(state!=='off')return
 mode=kind;state='loading';freeze(true);box.hidden=false
 const two=kind==='net'||!!ghost
 box.classList.toggle('single',!two)
 dialog(kind==='net'?t('Wyścig online','Online race'):t('Wyzwanie','Challenge'),t('Ładuję tory…','Loading tracks…'))
 lanes=two?[lane(0,true),lane(1,false)]:[lane(0,true)]
}
function loaded(){
 if(mode==='net'){meReady=true;send({op:'ready'});return lobby()}
 state='ready'
 if(ghost)dialog(ghostName()+': '+ghost.m+' m',t('Jedziesz po tej samej trasie obok ducha. Dasz radę dalej? Sterowanie: ← ↑ → albo A W D.','You ride the same track next to the ghost. Can you go further? Controls: ← ↑ → or A W D.'),t('Start','Start'),start)
 else dialog(t('Wyzwij znajomego','Challenge a friend'),t('Przejedź trasę jak najdalej. Potem wyślij znajomemu link: pojedzie obok Twojego ducha.','Ride as far as you can. Then send your friend a link: they will race your ghost.'),t('Start','Start'),start)
}
function close(){
 if(mode==='net')P?.hideResults?.()
 clearInterval(countTimer);clearInterval(sendTimer);cancelAnimationFrame(frame)
 lanes.forEach(L=>L.sec.remove());lanes=[];state='off';meReady=peerReady=false
 box.hidden=true;freeze(false)
}
function lobby(){
 if(mode!=='net'||state==='play'||state==='count')return
 state='ready'
 lanes[1]?.label()
 if(st().players.length<2)return dialog(t('Wyścig online','Online race'),t('Kolega wyszedł z pokoju.','Your friend left the room.'))
 if(isHost())dialog(t('Kto dalej?','Distance race'),t('Ty i ','You and ')+peerName()+t(' jedziecie po tej samej trasie, każdy na swoim urządzeniu.',' ride the same track, each on your own device.'),
  peerReady?t('Start razem','Start together'):t('Czekam na kolegę…','Waiting for your friend…'),peerReady?start:null)
 else dialog(t('Kto dalej?','Distance race'),t('Gospodarz zaraz wystartuje. Sterowanie: ← ↑ → albo A W D.','The host starts the race. Controls: ← ↑ → or A W D.'))
 go.disabled=isHost()&&!peerReady
}
function start(){
 if(state!=='ready'&&state!=='over')return
 if(mode==='net'){
  if(!isHost()||!peerReady)return
  round++;seed=crypto.getRandomValues(new Uint32Array(1))[0]||1
  send({op:'start',seed})
 }else seed=ghost?ghost.seed:1+crypto.getRandomValues(new Uint16Array(1))[0]%999
 begin()
}
function begin(){
 if(mode==='net')P?.hideResults?.()
 remote={events:mode==='ghost'&&ghost?ghost.moves.slice():[],t:0,at:performance.now(),rc:0,m:0,done:false,ended:false};local={m:0,done:false};clock=0;acc=0;moves=[];saved=null
 for(const L of lanes){L.sec.classList.remove('out');L.out.textContent='0 m';L.api.start(seed)}
 if(mode==='net'&&P?.justStarted)return play()
 state='count';let n=3;dialog('3',t('Sterowanie: ← ↑ → albo A W D','Controls: ← ↑ → or A W D'))
 countTimer=setInterval(()=>{if(--n)title.textContent=n;else{clearInterval(countTimer);play()}},850)
}
function play(){
 state='play';panel.hidden=true;last=performance.now()
 if(mode==='net')sendTimer=setInterval(()=>send({op:'m',t:clock,m:local.m,done:local.done}),250)
 frame=requestAnimationFrame(tick)
}
function input(d){
 if(state!=='play'||local.done)return
 lanes[0].api.move(d)
 moves.push({t:clock,d})
 send({op:'in',t:clock,d})
}
function tick(now){
 if(state!=='play')return
 // Zegar w pełnych milisekundach: ruch zapisany z czasem da się potem odtworzyć co do kroku.
 acc+=Math.min(100,now-last);last=now
 const delta=Math.floor(acc);acc-=delta
 if(!local.done&&delta>0){
  clock+=delta
  const [m,done]=lanes[0].api.step(delta)
  local.m=m;local.done=done;lanes[0].out.textContent=m+' m'+(done?t(' • Meta',' • Finish'):'')
  if(done){lanes[0].sec.classList.add('out');send({op:'m',t:clock,m,done:true})}
 }
 if(lanes[1])mode==='ghost'?replayGhost():replay(now)
 if(local.done&&(remote.done||mode==='ghost'))return finish()
 frame=requestAnimationFrame(tick)
}
// Kroki toru-odtworzenia aż do chwili `target` (ms od startu), z ruchami w dokładnych chwilach.
function follow(target){
 const R=remote,L=lanes[1]
 while(!R.ended&&R.events.length&&R.events[0].t<=target){
  const e=R.events.shift()
  if(e.t>R.rc){const [m,end]=L.api.step(e.t-R.rc);R.rc=e.t;R.seen=m;if(end){R.ended=true;break}}
  L.api.move(e.d)
 }
 while(!R.ended&&target>R.rc){const d=Math.min(100,target-R.rc);const [m,end]=L.api.step(d);R.rc+=d;R.seen=m;if(end)R.ended=true}
}
// Online: tor kolegi z opóźnieniem BUFFER ms względem jego zegara.
function replay(now){
 const R=remote,L=lanes[1]
 follow(Math.max(0,R.t+(now-R.at)-BUFFER))
 L.out.textContent=R.m+' m'+(R.done?t(' • Meta',' • Finish'):'')
 if(R.done)L.sec.classList.add('out')
}
// Duch: ten sam zegar co gracz; licznik pokazuje odtwarzane metry, a na końcu zapisany wynik.
function replayGhost(){
 const R=remote,L=lanes[1]
 follow(Math.min(clock,ghost.ms))
 if(R.ended||clock>=ghost.ms){R.done=true;R.m=ghost.m}else R.m=R.seen||0
 L.out.textContent=R.m+' m'+(R.done?t(' • Meta',' • Finish'):'')
 if(R.done)L.sec.classList.add('out')
}
function finish(){
 state='over';clearInterval(sendTimer);cancelAnimationFrame(frame)
 const a=local.m
 if(mode==='net'){
  const b=remote.m
  if(P.showResults?.([{id:st().me,score:a},{id:peer(),score:b}],{
   unit:'m',rematch:()=>{state='ready';start()}
  }))return
  dialog(a===b?t('Remis!','Draw!'):a>b?t('Wygrywasz!','You win!'):t('Wygrywa ','Winner: ')+peerName()+'!',
   t('Ty','You')+' · '+a+' m   /   '+peerName()+' · '+b+' m',isHost()?t('Rewanż','Rematch'):'',()=>{state='ready';start()})
  if(!isHost())rules.textContent+='   •   '+t('Rewanż włącza gospodarz.','The host starts the rematch.')
  return
 }
 const b=ghost?ghost.m:null
 const head=b===null?a+' m!':a===b?t('Remis!','Draw!'):a>b?t('Wygrywasz!','You win!'):t('Wygrywa ','Winner: ')+ghostName()+'!'
 const text=b===null?t('Wyślij znajomemu link, niech spróbuje Cię pobić.','Send your friend a link and let them try to beat you.'):t('Ty','You')+' · '+a+' m   /   '+ghostName()+' · '+b+' m'
 dialog(head,text,t('Wyzwij znajomego','Challenge a friend'),challenge,ghost?t('Rewanż','Rematch'):t('Jeszcze raz','Again'),()=>{state='ready';start()})
}
// Zapis przejazdu: [0,-9] znacznik startu, [t,kierunek] ruchy, [t,metry,1] koniec. Trasa = ziarno (1-999).
async function challenge(){
 if(saved)return share(saved)
 go.disabled=true;go.textContent=t('Zapisuję…','Saving…')
 try{
  const frames=[[0,-9],...moves.map(e=>[e.t,e.d]),[clock,local.m,1]]
  saved=await G.save({game:GAME,track:seed,ms:Math.max(1000,clock),hz:10,frames})
  share(saved)
 }catch{
  go.disabled=false;go.textContent=t('Wyzwij znajomego','Challenge a friend')
  rules.textContent=t('Nie udało się zapisać przejazdu. Sprawdź internet i spróbuj jeszcze raz.','Could not save the ride. Check the connection and try again.')
 }
}
async function share(s){
 go.disabled=false;go.textContent=t('Udostępnij link','Share the link');go.onclick=()=>share(s)
 linkBox.hidden=false;linkBox.textContent=s.link
 try{
  if(navigator.share){await navigator.share({url:s.link});return}
  await navigator.clipboard.writeText(s.link)
  rules.textContent=t('Link skopiowany. Wyślij go znajomemu.','Link copied. Send it to your friend.')
 }catch{rules.textContent=t('Skopiuj link poniżej i wyślij go znajomemu.','Copy the link below and send it to your friend.')}
}
function parse(run){
 if(run?.game!==GAME||!Number.isInteger(run.track)||run.track<1||!Array.isArray(run.f))return null
 const moves=[];let end=null,prev=0
 for(const f of run.f){
  if(f.length===2&&[-1,0,1].includes(f[1])&&f[0]>=prev){moves.push({t:f[0],d:f[1]});prev=f[0]}
  if(f.length===3&&f[2]===1)end={ms:f[0],m:f[1]}
 }
 if(!end||end.m<0)return null
 return {seed:run.track,moves,ms:end.ms,m:end.m,nick:run.nick}
}
if(P)window.addEventListener('edek:party',e=>{
 const d=e.detail
 if(d.type==='state'){
  const s=d.state
  if(mode!=='net'&&state!=='off')return
  if(!s.connected||s.players.length<2){
   if(state==='play'||state==='count'){clearInterval(countTimer);clearInterval(sendTimer);cancelAnimationFrame(frame);state='ready'}
   peerReady=false;if(state!=='off')lobby();return
  }
  if(state==='off'&&s.game===GAME&&s.players.length===2){P.close();open('net')}
  else if(state==='ready'){if(meReady)send({op:'ready'});lobby()}
  return
 }
 if(mode!=='net'||d.type!=='message'||d.from!==peer())return
 const m=d.payload
 if(m?.tag!==TAG||!Number.isInteger(m.round))return
 if(m.op==='ready'){if(!peerReady){peerReady=true;if(meReady)send({op:'ready'})}if(state==='ready')lobby();return}
 if(m.op==='start'&&!isHost()&&Number.isInteger(m.seed)&&m.seed>0&&['ready','over'].includes(state)){round=m.round;seed=m.seed;begin();return}
 if(m.round!==round)return
 const now=performance.now()
 if(m.op==='in'&&Number.isFinite(m.t)&&[-1,0,1].includes(m.d)){remote.events.push({t:m.t,d:m.d});if(m.t>remote.t){remote.t=m.t;remote.at=now}}
 if(m.op==='m'&&Number.isFinite(m.t)&&Number.isInteger(m.m)&&m.m>=0){
  if(m.t>=remote.t){remote.t=m.t;remote.at=now}
  remote.m=Math.max(remote.m,m.m);if(m.done===true)remote.done=true
  if(state==='play'&&local.done&&remote.done)finish()
 }
})
if(netButton)netButton.onclick=()=>{
 const s=st()
 if(s.connected&&s.players.length===2)return open('net')
 if(!s.connected)P.create()
 P.open()
}
if(ghostButton)ghostButton.onclick=()=>{ghost=null;open('ghost')}
panel.querySelector('.menu').onclick=()=>{close()}
const keys={KeyA:-1,KeyW:0,KeyD:1,ArrowLeft:-1,ArrowUp:0,ArrowRight:1,Space:0}
addEventListener('keydown',e=>{
 if(state==='off'||e.ctrlKey||e.metaKey||e.altKey||P?.isOpen)return
 if(e.code==='Tab'||e.code==='Enter')return
 e.preventDefault();e.stopImmediatePropagation()
 if(!e.repeat&&e.code in keys)input(keys[e.code])
},true)
// Link od znajomego: /gry/turbo-deska/#duch=KOD otwiera wyścig z jego duchem.
const code=ghosts?G.incoming():''
if(code)G.load(code).then(run=>{
 const g=parse(run)
 if(!g)return
 history.replaceState(null,'',location.pathname+location.search)
 ghost=g;if(state==='off')open('ghost')
}).catch(()=>{})
window.EdekDuoOnline=Object.freeze({get state(){return state},get mode(){return mode},get meters(){return [local.m,remote.m]},get saved(){return saved}})
})()

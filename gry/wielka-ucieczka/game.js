import {nav,decorate,hud} from './hud.js?v=0c06b556e4'
import {game,tick,clamp,goal,gates,starts,camps,player,route} from './sim.js?v=234740ec8f'
import {makeView,colors} from './room.js?v=a0331f94c8'
const $=s=>document.querySelector('#'+s),party=window.EdekParty
const load=(key,alt='')=>{try{return localStorage.getItem(key)||alt}catch{return alt}}
function save(key,v){try{localStorage.setItem(key,v)}catch{}}
let lang=new URLSearchParams(location.search).get('lang')||load('edek.lang','pl')
if(lang!=='en')lang='pl'
save('edek.lang',lang)
let pl=lang==='pl',T=(a,b)=>pl?a:b,ready=false,playing=false,online=false,frozen=false,finished=false,g=game(),id='solo',view,prev=0,net=0,now=0,lastShot=0,snapshot,stamp=0,seen=-1,previousJump=0,lastHit=0,lastStep=-1,playedHop=false,modal='',record=+load('great.record',0),unlocked=+load('great.level',0),mute=load('great.mute')==='1'
let map=$('trail').getContext('2d'),inputs=new Map(),seq=0,lastSeq=new Map(),keys=new Set(),stick={x:0,z:0},tapJ=0,tapB=0,holdQ=false
const room=()=>party?.state||{},lead=()=>!online||room().me===room().host
const my=()=>g.p.find(p=>p.id===id)||g.p[0]
document.documentElement.lang=lang
let AC,mixBus,voice=new Audio(),song=0,noteIndex=0,currentVoice,hum,captionLeft=0,waiting=0,voiceSerial=0,retry=false
// Layer a low motor, the fan's blade tone and filtered airflow. All share one gain.
let fan,blade,air,pan,nextMix=0
function vacuumAudio(){
 hum=AC.createGain();hum.gain.value=0
 if(AC.createStereoPanner){
  pan=AC.createStereoPanner();hum.connect(pan).connect(mixBus)
 }else hum.connect(mixBus)
 function motor(hz,level,type){
  let o=AC.createOscillator(),v=AC.createGain()
  o.type=type;o.frequency.value=hz;v.gain.value=level
  o.connect(v).connect(hum);o.start();return o
 }
 fan=motor(114,.48,'triangle');blade=motor(341,.142,'sine')
 let buf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 let flow=AC.createBufferSource(),boost=AC.createGain()
 flow.buffer=buf;flow.loop=true;boost.gain.value=2.2
 air=AC.createBiquadFilter();air.type='bandpass';air.frequency.value=675;air.Q.value=.74
 flow.connect(air).connect(boost).connect(hum);flow.start()
}
function approach(p){
 if(!hum||AC.currentTime<nextMix)return
 let t=AC.currentTime;nextMix=t+.042
 let dx=g.vc[0]-p.x,dz=g.vc[1]-p.z,d=Math.hypot(dx,dz)
 let near=clamp(1-d/6.4,0,1),pursuit=g.orb?.age>.28?1:0
 let hz=104+near*14+13*pursuit+1.6*Math.sin(g.t*7)
 if(pan)pan.pan.setTargetAtTime(clamp(dx*.32,-.78,.78),t,.078)
 fan.frequency.setTargetAtTime(hz,t,.13)
 blade.frequency.setTargetAtTime(hz*3.018,t,.135)
 air.frequency.setTargetAtTime(575+near*385+pursuit*155,t,.1)
 hum.gain.setTargetAtTime(.184*near*near*(p.safe?.48:1),t,.075)
}
function unlock(){
 if(!AC){
  const AudioAPI=window.AudioContext||window.webkitAudioContext;if(!AudioAPI)return
  AC=new AudioAPI()
  mixBus=AC.createGain();mixBus.gain.value=mute?0:.46;mixBus.connect(AC.destination)
  vacuumAudio()

 }
 if(AC.state==='suspended'&&!frozen)AC.resume()?.catch(()=>{})
}
addEventListener('pointerdown',unlock,{passive:true});addEventListener('keydown',unlock)
function sound(f=468,d=.16,v=.12,type='sine',end=f,delay=0){
 if(!AC||mute)return
 const osc=AC.createOscillator(),gain=AC.createGain(),t=AC.currentTime+delay
 osc.type=type;osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(end,t+d*.8)
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(v,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+d)
 osc.connect(gain).connect(mixBus);osc.start(t);osc.stop(t+d+.03)
}
function speak(k){
 const serial=++voiceSerial
 currentVoice=k;voice.pause();voice.muted=mute;retry=false
 captionLeft=k==='hop'?.92:2.6;waiting=mute?0:1.75
 $('sub').hidden=false
 $('sub span').textContent=k==='hop'?'Hop!':T('Brawo!','We made it! Well done!')
 $('sub button').hidden=true
 $('sub button').ariaLabel=T('Odtwórz ponownie','Play again')
 if(mute)return
 voice.src=lang+'-'+k+'.mp3'
 voice.onerror=()=>{if(serial===voiceSerial)failedVoice()}
 voice.onplaying=()=>{if(serial===voiceSerial)waiting=0}
 if(!frozen)voice.play().catch(()=>{if(serial===voiceSerial&&!frozen)failedVoice()})
}
function failedVoice(){
 if(!currentVoice||mute)return
 waiting=0;retry=true;voice.pause();$('sub button').hidden=false
}
function updateVoice(dt){
 if(!currentVoice||frozen||retry)return
 if(waiting>0){
  if(voice.currentTime>0||voice.ended)waiting=0
  else if((waiting-=dt)<=0)failedVoice()
  return
 }
 if((captionLeft-=dt)<=0){$('sub').hidden=true;$('sub span').textContent='';currentVoice=''}
}
function silence(){voiceSerial++;voice.pause();currentVoice='';waiting=0;retry=false;$('sub').hidden=true;$('sub span').textContent='';$('sub button').hidden=true;if(hum){hum.gain.cancelScheduledValues(AC.currentTime);hum.gain.setTargetAtTime(0,AC.currentTime,.021);nextMix=0}}
$('sub button').onclick=()=>speak(currentVoice)
function icon(){
 $('sound').innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(mute?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8m3-11q7 7 0 14')+'"/></svg>'
 $('sound').ariaLabel=mute?T('Włącz dźwięk','Unmute'):T('Wycisz','Mute')
}
$('sound').onclick=()=>{mute=!mute;voice.muted=mute;if(mute){waiting=0;retry=false;$('sub button').hidden=true}if(mixBus)mixBus.gain.value=mute?0:.46;save('great.mute',mute?1:0);icon();sound()}
function labels(){
 document.title=T('Wielka ucieczka','The Great Escape')+' | EDEK World'
 $('title').src='logo-'+lang+'.svg';$('title').alt=document.title.split(' |')[0]
 $('lang').textContent=pl?'EN':'PL'
 nav(T,record)
 $('rules').ariaLabel=T('Jak grać?','How to play')
 $('pause').ariaLabel=T('Pauza','Pause')
 icon()
}
$('lang').onclick=()=>{
 const next=pl?'en':'pl';save('edek.lang',next)
 if(!playing&&!room().connected){let u=new URL(location.href);u.searchParams.set('lang',next);location.href=u.href;return}
 lang=next;pl=!pl;document.documentElement.lang=lang
 let u=new URL(location.href);u.searchParams.set('lang',next);history.replaceState(null,'',u)
 const k=currentVoice;silence();labels();if(k)speak(k)
 if(modal)panel(modal)
}
function panel(k){
 modal=k;$('sheet').hidden=!k;$('sub').classList.toggle('paused',k==='pause'||k==='remote');$('sub').classList.toggle('overSheet',k==='end'||k==='pause'||k==='remote')
 $('choices').replaceChildren()
 if(!k)return
 let head='',body=''
 const choice=(txt,fn)=>{let b=document.createElement('button');b.textContent=txt;b.onclick=fn;$('choices').append(b)}
 if(k==='help'){head=T('Plan ucieczki','Escape plan');body='';choice(T('Rozumiem','Got it'),()=>panel(''));if(unlocked>=1)choice(T('Ćwicz bramę 2','Practise gate 2'),()=>begin(false,1));if(unlocked>=2)choice(T('Ćwicz bramę 3','Practise gate 3'),()=>begin(false,2))}
 if(k==='pause'){
  head=online&&!lead()?T('Drużyna gra dalej','Your team is playing'):T('Przerwa','Paused')
  body=T('Omijaj pomarańczowy krąg. Kłębek odciąga kota i odkurzacz.','Avoid the orange circle. Yarn distracts both the cat and vacuum.')
  choice(T('Wznów','Resume'),pause)
  if(online)choice(T('Pokój','Room'),()=>{pause();party.open()})
  else choice(T('Od początku','Restart'),()=>begin(false))
  choice(online?T('Opuść grę','Leave game'):T('Menu','Menu'),home)
 }
 if(k==='end'){
  head=g.won===1?T('Piątka na wolności!','Five made it out!'):T('Wstało słońce!','Sunrise!')
  body=g.practice?T('Trening bez zmiany rekordu','Practice • Best score unchanged'):g.won===1?T('Złoty szlak odblokowany!','Golden trail unlocked!'):T('Otwórz trzy bramy przed świtem.','Open three gates before dawn.')
  if(lead())choice(T('Rewanż','Rematch'),()=>{if(online&&room().players.length<2){party.open();return}begin(online,g.practice||0)})
  else body+='\n'+T('Gospodarz wybiera rewanż.','The host can start a rematch.')
  if(online&&lead())choice(T('Wróć do pokoju','Back to room'),()=>party.returnToRoom()||party.open())
  choice(T('Menu','Menu'),home)
 }
 if(k==='remote'){head=T('Przerwa drużyny','Team break');body=T('Gospodarz wznowi grę.','The host will resume the game.');choice(T('Opuść grę','Leave game'),home)}
 if(k==='lost'){head=T('Przerwano połączenie','Connection lost');body=T('Czekamy na powrót do pokoju.','Waiting to reconnect to the room.');choice(T('Menu','Menu'),home)}
 $('sheet h1').textContent=head;$('sheet p').textContent=body;decorate(k,g,T,record,lead())
}
function clear(){keys.clear();stick={x:0,z:0};tapJ=tapB=0;holdQ=false;$('stick i').style.transform='none';inputs.clear()}
function home(){
 if(online){online=false;party.leave()}
 frozen=playing=finished=false;silence();panel('');clear();g=game();id='solo';show();AC?.resume()
}
function pause(){
 if(!playing||finished||!['pause',''].includes(modal))return
 frozen=!frozen;clear()
 if(frozen){voice.pause();AC?.suspend()}else {AC?.resume();if(currentVoice&&!mute&&!retry&&!voice.ended&&$('sub span').textContent)voice.play().catch(failedVoice)}
 panel(frozen?'pause':'')
}
function show(){
 $('menu').hidden=playing;$('hud').hidden=!playing||finished
 $('pause').hidden=!playing||finished;labels()
}
function startState(state){
 playing=true;frozen=false;finished=false;seen=-1;playedHop=false;previousJump=0;lastStep=0;net=0;lastHit=0;stamp=state.seed;seq=0;lastSeq.clear();g=state
 AC?.resume();clear();silence();panel('');show();sound(330,.43);sound(493,.4,.14,'sine',493,.12)
}
function begin(multi,l=0){
 if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
 if(!ready||multi&&(!room().connected||room().host!==room().me||room().players.length<2))return
 online=multi;id=online?room().me:'solo'
 const ids=online?[id,...room().players.filter(v=>v!==id)]:[id]
 let state=game(ids,crypto.getRandomValues(new Uint32Array(1))[0]);if(!multi&&l>0){
  state.level=l;state.practice=l;state.vc=[starts[l]+8,route(l,starts[l]+8),1,0];state.cat=[starts[l]+6,0,0,starts[l]+6]
  state.p=[player(id,0,l)]
 }
 startState(state)
 if(online)sendState()
}
$('solo').onclick=()=>begin(false)
$('online').onclick=()=>party?.open()
$('rules').onclick=()=>panel('help')
$('pause').onclick=pause
function end(){
 finished=true;silence()
 if(g.won===1){
  if(!g.practice){record=Math.max(record,g.score);save('great.record',record);view.gold()}
  speak('win');[523,659,784,1046].forEach((f,i)=>sound(f,.65,.14,'sine',f,.2*i))
 }else sound(278,.65,.17,'triangle',123)
 panel('end');show()
}
addEventListener('keydown',e=>{
 if(!playing&&!modal&&!party?.isOpen&&ready&&e.code==='Enter'&&document.activeElement===document.body){e.preventDefault();begin(false);return}
 if((!playing||modal)&&!party?.isOpen&&['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.code)){
  const modes=[...document.querySelectorAll(modal?'#choices button':'#map button:not(:disabled)')]
  if(modes.length){
   e.preventDefault()
   const i=modes.indexOf(document.activeElement)
   modes[i<0?0:(i+(e.code==='ArrowRight'||e.code==='ArrowDown'?1:-1)+modes.length)%modes.length].focus()
  }
  return
 }
 if(e.code==='Escape'&&!e.repeat){if(modal==='help')panel('');else pause();return}
 if(!playing||modal||finished||party?.isOpen)return
 if(e.code==='Space'&&document.activeElement?.tagName==='BUTTON')document.activeElement.blur()
 if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
 keys.add(e.code);if(!e.repeat&&e.code==='Space')tapJ=performance.now()+178
 if(!e.repeat&&e.code==='KeyE')tapB=performance.now()+160
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',clear)
addEventListener('resize',()=>{
 if(frozen&&view)requestAnimationFrame(()=>{
  if(!frozen)return
  view.draw(g,id,.001,now,false)
 })
})
document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();if(!online&&playing&&!frozen&&!finished)pause()}})
let finger=null
function joystick(e){
 if(finger!==e.pointerId)return
 let r=$('stick').getBoundingClientRect(),x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2,f=Math.max(Math.hypot(x,z),r.width*.31)
 stick.x=x/f;stick.z=z/f;$('stick i').style.transform='translate('+stick.x*r.width*.31+'px,'+stick.z*r.width*.31+'px)'
}
$('stick').onpointerdown=e=>{finger=e.pointerId;$('stick').setPointerCapture(finger);joystick(e)}
$('stick').onpointermove=joystick
$('stick').onlostpointercapture=()=>{finger=null;stick={x:0,z:0};$('stick i').style.transform='none'}
$('jump').onpointerdown=()=>tapJ=performance.now()+205
$('throw').onpointerdown=()=>tapB=performance.now()+200
$('sneak').onpointerdown=e=>{$('sneak').setPointerCapture(e.pointerId);holdQ=true}
$('sneak').onlostpointercapture=()=>holdQ=false
function read(){
 if(frozen||party?.isOpen||finished)return {x:0,z:0}
 const k=(a,b)=>Number(keys.has(a)||keys.has(b))
 return {x:clamp(k('ArrowRight','KeyD')-k('ArrowLeft','KeyA')+stick.x,-1,1),z:clamp(k('ArrowDown','KeyS')-k('ArrowUp','KeyW')+stick.z,-1,1),q:holdQ||!!k('ShiftLeft','ShiftRight'),j:performance.now()<tapJ,b:performance.now()<tapB}
}
function sendState(){
 if(!online||!lead()||!room().connected)return
 party.send({k:'escape',s:stamp,n:++seq,f:frozen,g:JSON.parse(JSON.stringify(g,(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v))})
}
function valid(s){
 return s&&[0,1,2].includes(s.level)&&[0,1,-1].includes(s.won)&&Number.isFinite(s.t)&&Number.isInteger(s.seed)&&s.p?.length>=1&&s.p.length<=5&&s.p.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.y)&&p.i>=0&&p.i<5&&Number.isInteger(p.i))&&s.p.some(p=>p.id===room().me)&&Array.isArray(s.vc)&&Array.isArray(s.cat)&&Array.isArray(s.order)&&s.order.length===3&&s.order.every(i=>[0,1,2].includes(i))&&Number.isInteger(s.pads)&&s.pads>=0&&s.pads<=s.level+Number(s.open)
}
window.addEventListener('edek:party',({detail:e})=>{
 const r=room()
 if(e.type==='state'&&online){
  if(!r.connected){clear();panel('lost');return}
  if(modal==='lost'){panel('');queueMicrotask(()=>party.close())}
  if(lead()){
   g.p=g.p.filter(p=>r.players.includes(p.id));g.ids=r.players.slice()
   for(let peer of r.players)if(!g.p.some(p=>p.id===peer)){
    let slot=[0,1,2,3,4].find(i=>g.p.every(p=>p.i!==i));if(slot!==undefined)g.p.push(player(peer,slot,g.level))
   }
   if(modal==='remote')panel('')
   if(r.players.length<2){frozen=false;panel('');queueMicrotask(()=>party.close())}
  }
 }
 if(e.type!=='message'||!r.players.includes(e.from)||e.from===r.me)return
 let a=e.payload
 if(!a||!Number.isInteger(a.n))return
 if(a.k==='stick'&&online&&lead()&&a.s===stamp){
  if(!Number.isFinite(a.x)||!Number.isFinite(a.z)||a.n<=(lastSeq.get(e.from)||0))return
  lastSeq.set(e.from,a.n)
  inputs.set(e.from,{x:clamp(a.x,-1,1),z:clamp(a.z,-1,1),j:a.j===true,b:a.b===true,q:a.q===true,ts:performance.now()})
 }else if(a.k==='escape'&&e.from===r.host&&r.host!==r.me&&a.s===a.g?.seed&&valid(a.g)){
  if(!ready){snapshot=a;return}
  if(!online||stamp!==a.s){online=true;id=r.me;startState(a.g);lastShot=0}
  if(a.n<=lastShot)return
  lastShot=a.n;g=a.g
  if(a.f&&modal!=='remote')panel('remote')
  if(!a.f&&modal==='remote')panel('')
  if(party.isOpen&&modal==='lost'){party.close();panel('')}
 }
})
window.EWMatch={get ready(){return ready},start(){begin(true)}}
let lastMap=-1
function minimap(){
 if(now-lastMap<.04)return
 lastMap=now
 const L=starts[g.level]-1,R=gates[g.level],X=x=>42+580*(x-L)/(R-L),Z=z=>73+z*18,m=map
 m.clearRect(0,0,660,148)
 const path=(a,color,w=6,fill=false)=>{
  m.beginPath();for(let [x,z] of a)m.lineTo(x,z)
  m.lineJoin=m.lineCap='round'
  if(fill){m.closePath();m.fillStyle=color;m.fill()}
  else{m.lineWidth=w;m.strokeStyle=color;m.stroke()}
 }
 const mark=(x,z,c,r,weight=4)=>{
  m.beginPath();m.arc(x,z,r,0,Math.PI*2);m.fillStyle=c;m.fill()
  m.lineWidth=weight;m.strokeStyle='#282043';m.stroke()
 }
 const paper=[[13,19],[203,7],[227,13],[391,8],[414,14],[643,7],[652,121],[527,135],[258,128],[23,138]]
 path([...paper,paper[0]],'#2a1e45',15);path(paper,'#ffecbe',1,true)
 for(let y of [44,73,102])path([[26,y+3],[643,y-3]],'#946c4935',2)
 for(let i=0;i<2;i++){
  const dz=i?12:-12,xx=i?589:58
  path([[xx-28,10-dz],[xx+28,10+dz],[xx+28,31+dz],[xx-28,31-dz]],'#eca46aab',1,true)
 }
 const [gx,gz]=goal(g)
 m.setLineDash([12,14]);path([[X(L),73],[X(gx),Z(gz)],[X(R),73]],'#b6654a',6);m.setLineDash([])
 for(let [x,z] of camps)if(x>L&&x<R){
  const a=X(x),b=Z(z)
  path([[a-16,b+11],[a,b-11],[a+16,b+11]],'#35839e',7)
 }
 if(g.cat[2]){
  m.fillStyle='#ff952e70';m.beginPath();m.ellipse(X(g.cat[0]),Z(g.cat[1]),55,31,0,0,Math.PI*2);m.fill()
 }
 const v=X(g.vc[0]),h=Z(g.vc[1])
 mark(v,h,'#fa695b',15);path([[v-6,h],[v+6,h]],'#fff9e4',5)
 const star=Array.from({length:11},(_,i)=>{let r=i%2?10:21;return [X(gx)+r*Math.sin(i*Math.PI/5),Z(gz)-r*Math.cos(i*Math.PI/5)]})
 path(star,'#672b44',7);path(star,'#ffbf35',1,true)
 for(let p of g.p.slice().sort((a,b)=>Number(a.id===id)-Number(b.id===id))){
  let x=X(p.x),z=Z(p.z)
  mark(x,z,colors[p.i],p.id===id?19:12,5)
  if(p.id===id)mark(x,z,'#fff',6,2)
 }
}
const notes={
 open:['Brama otwarta!','Gate open!'],unlocked:['Masz kłębek!','Yarn unlocked!'],melody:['Zagraj melodię','Play the tune'],swept:['Odkurzacz!  −3 s','Vacuum!  −3 s'],caught:['Kot cię złapał!  −3 s','Cat caught you!  −3 s'],yarn:['Kot goni kłębek','The cat is chasing the yarn'],chime:['Dobra nuta!','Right note!'],late:['Spróbuj od nowa','Try again']
}
function ui(at,dt){
 let p=my(),l=g.level,o=goal(g),r=g.open
 if(!p||finished)return
 hud(g,p,T,at)
 const dir=o[0]>p.x?'→':'←'
 $('task b').textContent=(r?T('Do bramy!','To the gate!'):l===0?T('Wskocz po gwiazdkę','Jump for the star'):l===1?T('Włącz oba pola','Light both pads')+'  '+g.pads+'/2':T('Zagraj melodię','Play the tune')+'  '+g.pads+'/3')
 let side=o[1]-p.z
 $('task small').textContent=p.wait?T('Czekaj na resztę drużyny','Wait for the team'):r?T('Wszyscy w prawo','Everyone head right')+' →':(Math.abs(o[0]-p.x)>.68?dir+'  ':'')+(Math.abs(side)>.61?(side>0?T('Bliżej ekranu ↓','Towards you ↓'):T('W głąb pokoju ↑','Into the room ↑')):l===1?T('Stań na polu','Step on the pad'):T('Skok na ','Jump on the ')+[T('książki','books'),T('bęben','drum'),T('klocek','block')][l===0?0:g.order[g.pads]])+(g.limit>0?'  '+Math.ceil(g.limit)+' s':'')
 $('time').textContent=Math.floor(Math.ceil(g.left)/60)+':'+String(Math.ceil(g.left)%60).padStart(2,'0')
 $('warn').textContent=p.safe?T('W ukryciu','Hidden'):p.heat>.06?T('Stój! Kot patrzy','Freeze! Cat watching'):p.quiet?T('Ciche kroki','Quiet steps'):''
 $('feedback').textContent=g.ev>0&&notes[g.event]?g.event==='chime'&&g.level===1?T('Pierwsze pole!','First pad lit!'):T(...notes[g.event]):''
 if(g.level>unlocked){unlocked=g.level;save('great.level',unlocked)}
 if(p.jump!==previousJump){
  if(p.jump>previousJump){sound(258,.17,.19,'triangle',610);if(!playedHop){speak('hop');playedHop=true}}
  previousJump=p.jump
 }
 if(g.serial!==seen){
  seen=g.serial
  if(g.event==='open'||g.event==='chime'){let f=[440,554,659,880][g.pads];sound(f,.49,.21);sound(f*1.5,.57,.11,'sine',f*1.5,.068)}
  if(g.event==='yarn')sound(870,.65,.13,'sine',245)
  if(g.hits!==lastHit){sound(330,.43,.21,'triangle',64);lastHit=g.hits}
 }
 if(!p.air&&Math.floor(p.step/.51)!==lastStep){lastStep=Math.floor(p.step/.51);sound(p.y?276:164,.071,p.quiet?.019:.081,'triangle',62)}
 approach(p)
 if(now>song){song=now+.52;sound([392,493,587,784,659,587,493,330,294,392,493,587,440,392,330,247][noteIndex++%16],.62,.043);if(!(noteIndex%4))sound(noteIndex%8?98:147,1.42,.09)}
 minimap()
}
function frame(t){
 // Avoid drawing duplicate frames on uncapped monitors or when the menu is idle.
 if(prev&&t-prev<(playing&&!finished?11.8:23)){requestAnimationFrame(frame);return}
 let dt=prev?Math.min(.15,(t-prev)/1000):.016;prev=t;now=t/1000
 updateVoice(dt)
 if(playing){
  let a=read()
  if(lead()&&!frozen&&!finished&&(!online||room().connected)){
   inputs.set(id,a)
   for(let [k,u] of inputs)if(u.ts&&t-u.ts>420)inputs.delete(k)
   for(let remain=dt;remain>1e-6;remain-=1/100)tick(g,inputs,Math.min(.01,remain))
  }
  if(online&&now>=net){
   net=now+(finished?.66:.072)
   if(lead())sendState()
   else party.send({k:'stick',s:stamp,n:++seq,...a})
  }
  if(g.won&&!finished)end()
 }
 if((!frozen||online)||!playing){
  let at=view.draw(g,id,dt,now,!playing)
  if(playing&&!finished)ui(at,dt)
 }
 requestAnimationFrame(frame)
}
labels()
makeView($('room')).then(async v=>{
 await v.warm()
 view=v
 if(record>0)view.gold()
 view.draw(g,id,.02,0,true)
 $('loading').hidden=true;$('solo').disabled=$('online').disabled=false
 ready=true
 if(snapshot){online=true;id=room().me;startState(snapshot.g)}
 requestAnimationFrame(frame)
}).catch(e=>{console.error(e);$('loading').textContent=T('Nie udało się wczytać pokoju. Dotknij, aby ponowić.','Room failed to load. Tap to retry.');$('loading').onclick=()=>location.reload()})

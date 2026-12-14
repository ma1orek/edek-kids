import {Machine,levels,DT,clamp} from './physics.js'
import {makeView,palette} from './atelier.js?v=neon4'
import {setup} from './sync.js'
import {logo} from './logo.js?v=neon4'
const $=s=>document.getElementById(s)
const get=(k,f)=>{try{return JSON.parse(localStorage.getItem('mf39.'+k))??f}catch{return f}}
const put=(k,v)=>{try{localStorage.setItem('mf39.'+k,JSON.stringify(v))}catch{}}
const args=new URLSearchParams(location.search)
let lang=args.get('lang')||get('lang','pl')
if(lang!=='en')lang='pl'
put('lang',lang)
const pl=lang==='pl',t=(a,b)=>pl?a:b
document.documentElement.lang=lang;document.title=t('Kolorowe kulki','Marble Falls')+' | EDEK World';$('load').querySelector('b').textContent=document.title.split(' |')[0]
const paths={layers:'M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17',lock:'M6 10H18Q20 10 20 12V19Q20 21 18 21H6Q4 21 4 19V12Q4 10 6 10 M7 10V7A5 5 0 0 1 17 7V10 M12 14V17',prev:'M15 5L8 12L15 19',next:'M9 5L16 12L9 19',star:'M12 2L15.2 8.3L22 9.2L17 14.2L18.3 21L12 17.8L5.7 21L7 14.2L2 9.2L8.8 8.3Z',home:'M2 11L12 3L22 11 M5 10V21H10V14H14V21H19V10',play:'M6 4L20 12 6 20Z',ppl:'M4 20V18C4 12 15 12 15 18V20M18 20V17Q18 14 16 13M13 8A3.5 3.5 0 1 1 6 8A3.5 3.5 0 1 1 13 8M16 5Q21 8 16 11',sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18',mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',pause:'M8 5V19M16 5V19',dig:'M5 4L9 8L12 5L8 1ZM8 6L16 15M11 16L17 10Q23 15 21 21Q14 22 11 16Z',fill:'M3 18H21V21H3ZM5 16L10 9Q12 6 15 11L19 16M14 4H15M8 5H9',reset:'M4 9A9 9 0 1 1 4 16M4 3V9H10',valve:'M5 7L12 14L19 7M5 13L12 20L19 13',closed:'M6 7H18V17H6Z',tilt:'M3 16L21 8M7 6H2L4 2M17 18H22L20 22'}
const icon=(n)=>'<svg viewBox="0 0 24 24" fill="'+(['play','closed','star'].includes(n)?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(n==='pause'?4:2.2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
const number=n=>String(n+1).padStart(2,'0')
const gem=c=>'<i class="gem" style="--c:'+palette[c]+'"></i>'
const label=(el,s)=>{el.title=s;el.setAttribute('aria-label',s)}
let view,m,menu=true,selected=clamp(+get('selected',0)||0,0,6),unlocked=clamp(+get('unlocked',0)||0,0,6),records=get('records',{}),tool=0,ended=false,paused=false,modal='',sim=0,prev=0,beginAt=0,gateEls=[],meters=[],pivots=[],trail={},hint='',lastHits=0,incoming=0,lastSlosh=0,firstStroke=false,played=false
let ctx,muted=get('mute',false),audio=null,speechTimeout=0,lastVoice=''
const colors=['#ffffee','#72ffdd','#ff97e0','#ffd767','#b8a4ff']
const channel=setup({ready:()=>!!view,model:()=>m,level:()=>selected,begin,apply,stop:disconnect,hold(value){
 if(value){paused=true;dialog('wait')}else if(modal==='wait'){closeSheet();paused=false}
}})
function arm(){try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume()}catch{}}
addEventListener('pointerdown',arm,{capture:true});addEventListener('keydown',arm,{capture:true})
function ping(f,d=.17,g=.052,del=0,ratio=.96){
 if(muted||!ctx)return
 const a=ctx.createOscillator(),k=ctx.createGain(),now=ctx.currentTime+del
 a.type='sine';a.frequency.setValueAtTime(f,now);a.frequency.exponentialRampToValueAtTime(f*ratio,now+d)
 k.gain.setValueAtTime(.0001,now);k.gain.exponentialRampToValueAtTime(g,now+.006);k.gain.exponentialRampToValueAtTime(.0001,now+d)
 a.connect(k);k.connect(ctx.destination);a.start(now);a.stop(now+d+.01)
}
function silence(){
 clearTimeout(speechTimeout);$('speech').hidden=true
 if(audio){audio.onended=audio.onerror=null;audio.pause();audio=null}
}
function speak(key){
 silence()
 const message={joy:t('Ooo, kolorowo!','Look at those colours!'),end:t('Brawo!','Well done!'),again:t('Spróbuj jeszcze raz.','Try again.')}[key]
 lastVoice=key;const el=$('speech');el.textContent=message;el.hidden=false
 const hide=()=>{speechTimeout=setTimeout(()=>el.hidden=true,1400)}
 if(muted){hide();return}
 let a=audio=new Audio(lang+'-'+key+'.mp3');a.volume=.79
 a.onended=hide
 function fail(){
  if(audio!==a||el.querySelector('button'))return
  const b=document.createElement('button');b.textContent=t('Powtórz','Replay');b.onclick=()=>speak(key);el.append(b)
 }
 a.onerror=fail;a.play().catch(fail)
}
function soundUI(){
 $('mute').innerHTML=icon(muted?'mute':'sound');label($('mute'),muted?t('Włącz dźwięk','Unmute'):t('Wycisz','Mute'))
}
$('mute').onclick=()=>{muted=!muted;put('mute',muted);silence();soundUI();ping(650)}
$('lang').textContent=pl?'EN':'PL';$('lang').onclick=()=>{silence();let url=new URL(location.href);url.searchParams.set('lang',pl?'en':'pl');location.replace(url)}
$('sign').innerHTML=logo(pl)
const action=(id,key,name,tag)=>{
 const b=$(id)
 b.innerHTML='<i>'+icon(key)+'</i><span>'+name+'<small>'+tag+'</small></span>'
 label(b,name)
}
action('play','play',t('Zagraj','Play solo'),t('1 GRACZ','1 PLAYER'))
action('online','ppl',t('Zagraj online','Play online'),t('2–5 GRACZY','2–5 PLAYERS'))
$('prev').innerHTML=icon('prev');$('next').innerHTML=icon('next')
$('pause').innerHTML=icon('pause');label($('pause'),t('Pauza','Pause'));label($('help'),t('Jak grać?','How to play'))
$('dig').innerHTML=icon('dig')+t('Kop','Dig');$('fill').innerHTML=icon('fill')+t('Dosyp','Fill')
$('reset').innerHTML=icon('reset');label($('reset'),t('Od nowa','Restart'));$('invite').innerHTML=icon('ppl');label($('invite'),t('Pokój','Room'))
label($('prev'),t('Poprzedni etap','Previous level'));label($('next'),t('Następny etap','Next level'))
$('play').onclick=()=>begin(selected,crypto.getRandomValues(new Uint32Array(1))[0])
$('online').onclick=()=>{if(window.EdekParty?.available)EdekParty.open();else dialog('offline')}
$('pause').onclick=()=>dialog('pause')
$('help').onclick=()=>dialog('help')
$('reset').onclick=()=>dialog('retry')
$('invite').onclick=()=>EdekParty.open()
$('dig').onclick=()=>pick(0);$('fill').onclick=()=>pick(1)
$('level').onclick=()=>dialog('choose');$('prev').onclick=()=>choose(selected-1);$('next').onclick=()=>selected<unlocked?choose(selected+1):dialog('choose')
function choose(n){
 selected=clamp(n,0,unlocked);put('selected',selected);closeSheet()
 const name=t(...levels[selected].name),best=records[selected]
 const top=(selected<6?t('ETAP ','LEVEL ')+number(selected)+' / 06':t('BEZ LIMITU','UNLIMITED'))+(best?' · ★ '+best.score:'')
 $('level').innerHTML='<small>'+top+'</small><span>'+name+'</span>'
 label($('level'),t('Wybierz etap','Choose a level')+' · '+name)
 $('prev').disabled=!selected;$('next').innerHTML=icon(selected<unlocked?'next':'layers')
 label($('next'),selected<unlocked?t('Następny etap','Next level'):t('Wybierz etap','Choose a level'))
}
function pick(n){
 if(n&&m.level===0)return
 tool=n;$('dig').classList.toggle('active',!n);$('fill').classList.toggle('active',!!n)
}
function piece(n,txt,fn,primary=false){
 const el=document.createElement('button');el.id=n;el.innerHTML=txt;el.onclick=fn;if(primary)el.className='primary';$('sheet').append(el);return el
}
function closeSheet(restarting=false){
 $('shade').hidden=true;modal='';paused=false
 if(restarting!==true&&channel.active&&channel.host)channel.pause(false)
 if(audio?.paused&&!muted&&!audio.ended)audio.play().catch(()=>{})
}
function dialog(type){
 modal=type;$('shade').hidden=false
 if(!menu&&!ended&&!channel.peer){paused=true;channel.pause(true);audio?.pause()}
 const el=$('sheet')
 let title={help:t('Jak grać?','How to play'),pause:t('Pauza','Paused'),offline:t('Pokój niedostępny','Room unavailable'),choose:t('Wybierz etap','Choose a level'),wait:t('Wspólna pauza','Game paused'),retry:t('Zacząć od nowa?','Start over?'),end:m?.won?t('Kaskada gotowa!','Cascade complete!'):t('Zabrakło kulek','Out of marbles')}[type]
 el.dataset.mode=type;el.scrollTop=0
 el.innerHTML='<h2 id="modal-title">'+title+'</h2>'
 el.setAttribute('aria-labelledby','modal-title')
 if(type==='offline')el.innerHTML+='<p>'+t('Uruchom grę w EDEK World, żeby zaprosić znajomych.','Open the game in EDEK World to invite friends.')+'</p>'
 if(type==='choose'){
  let list=document.createElement('div');list.id='list';el.append(list)
  levels.forEach((v,i)=>{
   const rec=records[i],locked=i>unlocked,active=i===selected
   const iconText=locked?icon('lock'):rec?'★'.repeat(rec.stars)+' '+rec.score:icon('next')
   const b=piece('pick'+i,'<i>'+(i<6?number(i):'∞')+'</i><span>'+t(...v.name)+'</span><strong>'+iconText+'</strong>',()=>choose(i))
   b.disabled=locked;b.classList.toggle('selected',active)
   if(locked)label(b,t(...v.name)+t(' · Po etapie ',' · After level ')+i)
   list.append(b)
  })
 }
 if(type==='help'){
  el.innerHTML+='<div class="how"><p>1. '+t('Przeciągnij palcem po piasku od zapory do słoika. Poszerz tunel w miejscu zatoru.','Drag through the sand from a gate to a jar. Widen any bottlenecks.')+'</p><p>2. '+t('Naciśnij kolorową strzałkę, by otworzyć albo zamknąć zaporę. Zbierz wskazane kolory.','Tap a coloured arrow to open or close a gate. Collect each colour shown.')+'</p><p>3. '+t('Od drugiego etapu możesz dosypać piasku. Od czwartego dotykaj osi rynien.','Add sand from level two. Tap chute pivots from level four.')+'</p><p><strong>'+t('Gwiazdy','Stars')+'</strong> · '+t('Ukończ etap. Skieruj mniej niż 40 kulek do złych słoików. Usuń i dosyp łącznie mniej niż 39% piasku.','Complete the level. Misroute fewer than 40 marbles. Move less than 39% of the sand.')+'</p><small>'+t('Strzałki i spacja kopią. 1, 2, 3 sterują zaporami. Q, W, E obracają rynny. F zmienia narzędzie. Esc otwiera pauzę.','Arrows and Space dig. 1, 2, 3 control gates. Q, W, E tilt chutes. F switches tools. Esc pauses.')+'</small></div>'
 }
 if(type==='wait'){el.innerHTML+='<p>'+t('Prowadzący zatrzymał kulki.','The host paused the marbles.')+'</p>';return}
 if(type==='retry')piece('confirm',t('Od nowa','Restart'),()=>restart(m.level),true)
 if(type==='end'){
  if(m.won)el.innerHTML+='<div class="medals" aria-label="'+m.stars+'/3">'+[0,1,2].map(j=>'<i class="'+(j<m.stars?'earned':'')+'">'+icon('star')+'</i>').join('')+'</div>'
  el.innerHTML+='<div class="points"><b>'+m.score+'</b> '+t('pkt','pts')+'<small>'+t('Rekord','Best')+' '+(records[m.level]?.score||0)+'</small></div><div class="tally"><span><b>'+m.hits+'</b>'+t('Trafienia','Matched')+'</span><span><b>'+m.wrong+'</b>'+t('Pomyłki','Misses')+'</span><span><b>'+Math.round(m.cuts/102.4)+'%</b>'+t('Ruch piasku','Sand moved')+'</span></div><p>'+(!m.won?t(...m.def.hint):[t('Masz narzędzie do dosypywania piasku.','You can now add sand.'),t('Teraz możesz mieszać kolory.','You can now mix colours.'),t('Odblokowano ruchome rynny.','Tilting chutes unlocked.'),t('Czas na trzy odnogi.','Try a three-way split.'),t('Przed tobą wielka kaskada.','The grand cascade awaits.'),t('Wszystkie etapy ukończone. Pracownia jest twoja!','All levels complete. The workshop is yours!')][m.level])+'</p>'
  if(!channel.peer){
   if(m.won)piece('advance',m.level===5?t('Pracownia','Free build'):t('Dalej','Next'),()=>restart(m.level+1),true)
   piece('again',t('Rewanż','Play again'),()=>restart(m.level),!m.won)
  }else el.insertAdjacentHTML('beforeend','<small>'+t('Prowadzący wybiera kolejny etap.','The host chooses the next level.')+'</small><br>')
 }else piece('back',type==='pause'?t('Graj dalej','Resume'):t('Wróć','Back'),closeSheet,true)
 if((type==='pause'||type==='end')){
  if(channel.active)piece('room',t('Pokój','Room'),()=>channel.room())
  else piece('home',t('Menu','Menu'),home)
 }
 if(!menu&&['pause','end'].includes(type))piece('repeat',icon('sound')+t('Powtórz głos','Replay voice'),()=>speak(lastVoice||'joy'))
}
function restart(n){if(channel.active)channel.begin(n);else begin(n,crypto.getRandomValues(new Uint32Array(1))[0])}
function finish(){
 ended=true;paused=true
 if(m.won){
  unlocked=Math.max(unlocked,Math.min(6,m.level+1));put('unlocked',unlocked)
  const r=records[m.level]||{}
  records[m.level]={score:Math.max(r.score||0,m.score),stars:Math.max(r.stars||0,m.stars)}
  put('records',records)
  ;[523,659,784,1047].forEach((f,i)=>ping(f,.45,.055,i*.1,1))
 }
 speak(m.won?'end':'again')
 if(m.won)for(let i=-1;i<=1;i++)view.puff(i*4,-3.55,32,palette[i+1])
 dialog('end')
}
function disconnect(){silence();home();$('online').focus()}
function preview(){
 m=new Machine(6,4863)
 for(let i=0;i<3;i++){
  const x=i*4-4,d=i===1?1.7:i===0?-1.4:1.55
  m.draw(x,2.4,x+d,.35,false,.74);m.draw(x+d,.35,x-d*.46,-2.62,false,.71);m.act([2,i])
 }
 for(let i=0;i<52;i++)m.step()
}
function home(){
 silence();closeSheet();menu=true;ended=false;paused=false;sim=0;preview()
 document.body.classList.remove('joined');$('menu').hidden=$('brand').hidden=$('lang').hidden=false;$('game').hidden=$('stage').hidden=$('pause').hidden=true
 choose(selected);$('tracks').replaceChildren();trail={}
}
function begin(n,seed){
 silence();closeSheet(true);menu=false;selected=n;perf.steps=[];perf.frames=[];ended=paused=false;sim=0;beginAt=performance.now();lastHits=0;firstStroke=played=false
 m=new Machine(n,seed);pick(0);pointer=null;point.x=-4;point.y=2.14
 $('brand').hidden=$('menu').hidden=$('lang').hidden=true
 $('game').hidden=$('stage').hidden=false;document.body.classList.toggle('joined',channel.active);$('pause').hidden=channel.peer;$('reset').hidden=channel.peer;$('invite').hidden=!channel.active
 $('stage').innerHTML='<b>'+(n<6?number(n):'∞')+'</b><span>'+t(...m.def.name)+'</span>'
 $('fill').hidden=!n
 for(const el of ['gates','meters','tracks','chutes'])$(el).replaceChildren()
 trail={};meters=[];gateEls=[];pivots=[]
 for(let i=0;i<3;i++){
  const a=document.createElement('button');a.id='gate'+i;a.className='valve floating';a.style.setProperty('--c',palette[i]);a.onclick=()=>channel.push([2,i])
  $('gates').append(a);gateEls.push(a);dragHandle(a)
  let b=document.createElement('div');b.className='meter';$('meters').append(b);meters.push(b)
 }
 m.ch.forEach((p,i)=>{
  const a=document.createElement('button');a.id='chute'+i;a.className='pivot floating';a.innerHTML='<i>'+icon('tilt')+'</i>';a.onclick=()=>channel.push([3,i])
  label(a,t('Przechyl rynnę ','Tilt chute ')+(i+1));$('chutes').append(a);pivots.push(a);dragHandle(a)
 })
 status();ping(440);ping(660,.25,.04,.12)
}
function apply(a,who){
 if(menu||ended||paused&&!channel.peer)return
 m.act(a)
 let [op,i,j,x,y]=a
 if(op<2){
  if(op===0&&m.cuts>95)firstStroke=true
  mark(who,x/100,y/100)
  view.puff(x/100,y/100,11)
  if(performance.now()-lastSlosh>90){ping(210+Math.random()*110,.061,.023,0,.4);lastSlosh=performance.now()}
 }else{
  if(op===2){mark(who,(i-1)*4,2.5);ping([523,660,784][i],.23,.075,0,m.gates[i]?1.45:.61)}
  else if(m.ch[i]){mark(who,m.ch[i].x,m.ch[i].y);ping(335,.13,.06,0,1.3)}
 }
 status()
}
const setPos=(el,x,y,z=.4)=>{
 const [a,b]=view.project(x,y,z);el.style.left=a.toFixed(1)+'px';el.style.top=b.toFixed(1)+'px'
}
function mark(id,x,y,keep=800){
 if(!trail[id]){
  const el=document.createElement('div');el.className='trail';el.style.setProperty('--p',colors[id]);$('tracks').append(el)
  if(channel.active){const b=document.createElement('b');b.textContent=EdekParty.nameOf(channel.state.players[id])||('P'+(id+1));el.append(b)}
  trail[id]={el}
 }
 Object.assign(trail[id],{x,y,until:performance.now()+keep})
}
function status(){
 let text=channel.waiting?t('Wznawiamy połączenie…','Reconnecting…'):!firstStroke&&m.level===0?t('Wykop tunel od strzałki do słoika.','Dig from the arrow to the jar.'):!m.lit.includes(1)&&firstStroke?t('Naciśnij kolorową strzałkę.','Tap a coloured arrow.'):t(...m.def.hint)
 if(text!==hint){$('info').textContent=hint=text}
 const guide=$('guide')
 guide.hidden=firstStroke||m.level!==0
 if(!guide.hidden){
  let [x,y]=view.project(-4,1.93),h=view.project(-4,-2.52)[1]-y
  Object.assign(guide.style,{left:x+'px',top:y+'px',height:h+'px',width:h/2+'px'})
 }
 gateEls.forEach((a,i)=>{
  if(a.dataset.on!=m.gates[i]){
   a.dataset.on=m.gates[i];a.classList.toggle('open',!!m.gates[i]);a.innerHTML='<i>'+icon(m.gates[i]?'closed':'valve')+'</i>'
   label(a,(m.gates[i]?t('Zamknij','Close'):t('Otwórz','Open'))+t(' zaporę ',' gate ')+(i+1))
  }
  setPos(a,(i-1)*4,innerWidth<innerHeight?2.99:2.64,.61)
  let html=m.def.need[i].map(c=>{
   let count=m.bins[i*3+c],q=m.def.quota,ok=count>=q&&!m.def.free
   return '<div class="reading '+(ok?'done':'')+'" style="--ink:'+palette[c]+';--v:'+(m.def.free?0:Math.min(count/q,1)*100)+'%">'+gem(c)+count+(m.def.free?'':ok?' ✓':'<small>/'+q+'</small>')+'</div>'
  }).join('')
  let b=meters[i];if(b.dataset.v!==html){b.innerHTML=html;b.dataset.v=html}
  setPos(b,(i-1)*4,-4.59,.66)
 })
 pivots.forEach((a,i)=>setPos(a,m.ch[i].x,m.ch[i].y,.61))
 for(let a of Object.values(trail)){a.el.hidden=a.until<performance.now();if(!a.el.hidden)setPos(a.el,a.x,a.y)}
 if(m.hits>lastHits&&!ended){
  let now=performance.now()
  if(now-incoming>85){ping(780+110*(m.hits%6),.15,.036);incoming=now}
  if(!played&&m.hits>=18&&!m.won){speak('joy');played=true}
  m.def.need.forEach((need,b)=>{if(need.some(c=>m.bins[b*3+c]>0&&m.bins[b*3+c]<=m.def.quota))view.puff((b-1)*4,-3.6,1,palette[need[0]])})
  lastHits=m.hits
 }
}
// A drag may start on a valve. A short press still toggles it.
function dragHandle(a){
 let gesture=null,skip=false
 a.onpointerdown=e=>{
  if(paused||modal)return
  skip=false;gesture={x:e.clientX,y:e.clientY,id:e.pointerId}
  a.setPointerCapture(e.pointerId)
 }
 a.onpointermove=e=>{
  if(gesture?.id!==e.pointerId||paused||modal)return
  if(!skip&&Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)<5)return
  let start=pos({clientX:gesture.x,clientY:gesture.y}),end=pos(e)
  stroke(start.x,start.y,end.x,end.y)
  gesture.x=e.clientX;gesture.y=e.clientY;skip=true
 }
 // Handle touch directly even if a browser suppresses the click after a drag.
 a.onpointerup=e=>{
  if(gesture?.id!==e.pointerId)return
  gesture=null
  if(e.pointerType==='touch'&&!skip&&!paused&&!modal){
   skip=true
   a.onclick(e)
  }
 }
 a.onlostpointercapture=a.onpointercancel=()=>gesture=null
 a.addEventListener('click',e=>{
  if(skip&&(e.detail!==0||e.pointerType==='touch')){e.stopImmediatePropagation();e.preventDefault()}
 },true)
}
let pointer=null,point={x:-4,y:2.14},keys=new Set()
function stroke(x,y,u,v){channel.push([tool,...[x,y,u,v].map(z=>Math.round(z*100))])}
function pos(e){
 let [x,y]=view.unproject(e.clientX,e.clientY)
 return {x:clamp(x,-6,6),y:clamp(y,-2.75,2.4)}
}
const world=$('world')
world.onpointerdown=e=>{
 if(menu||paused||modal||pointer)return
 const [x,y]=view.unproject(e.clientX,e.clientY)
 if(Math.abs(x)>6.35||y>2.6||y< -3)return
 world.setPointerCapture(e.pointerId);pointer={id:e.pointerId,...pos(e)}
 stroke(pointer.x,pointer.y,pointer.x,pointer.y)
}
world.onpointermove=e=>{
 if(!pointer||e.pointerId!==pointer.id||paused||modal)return
 let {x,y}=pos(e)
 if((x-pointer.x)**2+(y-pointer.y)**2<.002)return
 stroke(pointer.x,pointer.y,x,y);Object.assign(pointer,{x,y})
}
world.onlostpointercapture=world.onpointercancel=world.onpointerup=e=>{if(pointer?.id===e.pointerId)pointer=null}
addEventListener('blur',()=>{keys.clear();pointer=null})
addEventListener('keydown',e=>{
 if(window.EdekParty?.isOpen)return
 if(e.key==='Escape'){
  if(modal&&!['wait','end'].includes(modal))closeSheet()
  else if(!menu&&!ended&&!channel.peer&&!modal)dialog('pause')
  return
 }
 if(modal)return
 if(menu){if(e.key==='Enter'&&e.target===document.body)$('play').click();return}
 if(e.key.startsWith('Arrow')||e.code==='Space'){e.preventDefault();keys.add(e.code);return}
 if(e.repeat)return
 if(['1','2','3'].includes(e.key))channel.push([2,+e.key-1])
 if(e.code==='KeyF')pick(1-tool)
 let k=['KeyQ','KeyW','KeyE'].indexOf(e.code)
 if(m.ch[k])channel.push([3,k])
})
addEventListener('keyup',e=>keys.delete(e.code))
function keyboard(dt){
 if(!keys.size||modal||paused)return
 let x=point.x,y=point.y
 point.x=clamp(x+dt*5*(keys.has('ArrowRight')-keys.has('ArrowLeft')),-6,6)
 point.y=clamp(y+dt*5*(keys.has('ArrowUp')-keys.has('ArrowDown')),-2.7,2.32)
 if(keys.has('Space'))stroke(x,y,point.x,point.y)
 mark(channel.active?channel.state.players.indexOf(channel.state.me):0,point.x,point.y,2000)
}
let audit=0,perf={steps:[],frames:[]}
function frame(ms){
 if(ms-prev<15.4){requestAnimationFrame(frame);return}
 const dt=clamp((ms-(prev||ms-16))*.001,0,.12)
 if(!menu&&!paused){perf.frames.push(ms-prev);if(perf.frames.length>650)perf.frames.shift()}
 prev=ms
 if(menu){
  sim+=dt*.26
  while(sim>DT){m.step();sim-=DT}
  if(m.tick>225)preview()
 }else{
  keyboard(dt)
  if(channel.peer)channel.peerAdvance(dt)
  else if(!paused){
   sim+=dt*.82
   while(sim>=DT&&!m.won&&!m.lost){
    let a=performance.now();m.step();if(m.released){perf.steps.push(performance.now()-a);if(perf.steps.length>600)perf.steps.shift()}
    sim-=DT
   }
  }
  if(!ended&&(m.won||m.lost))finish()
 }
 view.paint(m,menu,ms*.001,dt,audit)
 if(!menu)status()
 requestAnimationFrame(frame)
}
async function boot(){
 view=await makeView(world)
 soundUI();home();$('load').hidden=true;$('top').hidden=false
 if(audit){$('ui').hidden=true}
 window.MarbleStats={get model(){return m},get view(){return view},get perf(){return perf},get mode(){return menu?'menu':ended?'end':paused?'pause':'game'}}
 requestAnimationFrame(frame)
}
boot().catch(err=>{console.error(err);$('error').textContent=t('Sprawdź WebGL2 i pliki gry. ','Check WebGL2 and game files. ')+err.message})

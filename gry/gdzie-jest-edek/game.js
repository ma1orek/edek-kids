import { Stage } from './scene.js'

const $=id=>document.getElementById(id)
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem('atlas9.'+k);localStorage.setItem('atlas9.'+k,v)}catch{}}
const qs=new URLSearchParams(location.search)
let lang=qs.get('lang')||store('lang')||'pl'
lang=lang==='en'?'en':'pl';store('lang',lang)
const t=(a,b)=>lang==='en'?b:a
document.documentElement.lang=lang;document.title=t('Gdzie jest Edek?','Where is Edek?')
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h))
const rand=()=>crypto.getRandomValues(new Uint32Array(1))[0]
const icon=id=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#'+id+'"/></svg>'
const btn=(id,fn,label,title)=>{let b=$(id);if(label)b.innerHTML=label;if(title){b.title=title;b.setAttribute('aria-label',title)}b.onclick=()=>{wake();fn()}}
const P=window.EdekParty,room=()=>P?.state||{},isHost=()=>!!room().connected&&room().host===room().me,id=()=>net?room().me:'solo'
const palette=['#ffcf6a','#63e9dc','#ffa7bd','#c7b1ff','#adf37c']
const names=t(['Rynek pod zegarem','Festyn w parku','Port latarnika'],['Clock Square','Park Festival','Beacon Harbour'])
const modes=t(['Współpraca','Wyścig'],['Co-op','Race'])
let muted=store('muted')==='1',mode=Number(store('mode'))===1?1:0,chapter=0,unlocked=clamp(Number(store('level'))||0,0,2)
let stage,ready=false,net=false,match=null,shown='',paused=false,flight=null,record=false,partStart=0,lastSync=0
let keys=new Set(),points=new Map(),pins=new Map(),pinch=null,drag=false,prevTap=0,waiting=null
let missTimer=0,compassUntil=0;let signalUntil=0,lessonUntil=0,lastPoint=0,limit=new Map(),lastAction=0
const now=()=>performance.now()
const voice=new Audio(),texts={
 look:t('Patrz uważnie!','Look closely!'),hint:t('Patrz uważnie. Teraz!','Watch. Now!'),
 close:t('Lecimy bliżej...','Let’s fly closer!'),record:t('Mamy nowy rekord!','A new record!')}
let actx,clip='',spoken=false,captionEnd=0
function wake(){
 if(muted)return
 try{actx??=new AudioContext();if(actx.state==='suspended')actx.resume().catch(()=>{})}catch{}
}
function chime(notes,vol=.049){
 if(!actx||muted)return
 notes.forEach((v,i)=>{
  const at=actx.currentTime+.084*i,o=actx.createOscillator(),g=actx.createGain()
  o.type=i%2?'sine':'triangle';o.frequency.value=v;o.frequency.exponentialRampToValueAtTime(v*1.03,at+.08)
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.009);g.gain.exponentialRampToValueAtTime(.0001,at+.38)
  o.connect(g);g.connect(actx.destination);o.start(at);o.stop(at+.4)
 })
}
let pending='',speaking=false,turn=0
function silence(finish=false){
 pending=''
 if(finish&&speaking&&!voice.paused)return
 ++turn;voice.onended=null;voice.pause();$('caption').hidden=true
 spoken=speaking=false;captionEnd=0
}
function say(key){
 // Keep the latest clue. Starting a new clip must not cut through speech.
 if(speaking&&!muted){pending=key;return}
 silence();clip=key
 const pass=turn
 $('caption').textContent=texts[key];$('caption').hidden=false;captionEnd=now()+2350
 if(muted)return
 speaking=true
 voice.onended=()=>{
  if(turn!==pass)return
  speaking=spoken=false
  if(pending&&!paused&&!muted&&match?.phase==='play')say(pending)
 }
 voice.src='voice/'+lang+'-'+key+'.mp3';voice.volume=.76
 voice.play().then(()=>{if(turn===pass)spoken=true}).catch(()=>{
  if(turn!==pass)return
  speaking=spoken=false
  if(!paused&&!muted){$('caption').textContent=texts[key]+' ↻';captionEnd=now()+5500}
 })
}
function soundIcon(){
 $('mute').innerHTML=icon(muted?'quiet':'vol')
 $('mute').setAttribute('aria-label',muted?t('Włącz dźwięk','Sound on'):t('Wycisz','Mute'))
}
function info(txt,ms=2200){$('signal').textContent=txt;$('signal').hidden=false;signalUntil=now()+ms}
function sheet(head,words,choices){
 $('heading').textContent=head;$('message').textContent=words
 $('buttons').replaceChildren()
 for(let [label,action] of choices){
  const b=document.createElement('button');b.textContent=label;b.onclick=()=>{wake();action()}
  $('buttons').append(b)
 }
 $('sheet').classList.toggle('result',match?.phase==='end')
 $('sheet').classList.toggle('network',net)
 if(paused)$('caption').hidden=true
 else if(match?.phase==='end'&&innerHeight<600)$('buttons').before($('caption'))
 $('sheet').hidden=false;$('buttons').firstChild?.focus({preventScroll:true})
}
function closeSheet(){if($('caption').closest('article'))$('sheet').before($('caption'));$('sheet').hidden=true;document.activeElement?.blur()}
function rules(){
 sheet(t('Szukaj czarnego hełmu','Look for a black helmet'),t(
 'Dotknij Edka z napisem EDEK na piersi. Przesuń mapę palcem, rozsuń dwa palce, by powiększyć.\n\nUżyj myszy i kółka lub strzałek i klawiszy + i −. Spacja wybiera cel, H daje trop, Esc wstrzymuje grę.\n\nWspółpraca daje wspólny wynik. W wyścigu liczy się pierwsze trafienie na każdej z trzech map.',
 'Tap Edek. Look for EDEK on his chest. Drag to move and pinch to zoom.\n\nUse the mouse wheel or arrow keys and + or −. Space selects, H gives a clue and Esc pauses.\n\nShare a score in co-op. Win the race by finding Edek first on more maps.'),[[t('Rozumiem','Got it'),closeSheet]])
}
function chooseMode(i){
 mode=i;store('mode',i)
 ;['coop','race'].forEach((k,j)=>$(k).setAttribute('aria-pressed',j===i))
}
function chapterText(){
 const desc=t(['Pierwsza wyprawa','Duże mapy','Wielki atlas'],['First trip','Large maps','Grand atlas'])[chapter]
 $('chapter').innerHTML=icon('book')+'<span>'+desc+'</span><b>'+t('Rekord ','Best ')+(Number(store('best'+chapter))||0)+'</b>'+icon('chev')
}
function chapters(){
 const labels=t(['Pierwsza wyprawa','Duże mapy','Wielki atlas'],['First trip','Large maps','Grand atlas'])
 sheet(t('Mój atlas','My atlas'),t('Ukończ trzy mapy, by odkryć większy obszar. Za pierwsze trafienie bez tropu otrzymasz kompas.','Finish three maps to open a larger area. Find Edek without clues to earn a compass.')+'\n\n'+t('Odkryte poziomy ','Levels open ')+(unlocked+1)+'/3'+(store('compass')?' · '+t('Kompas','Compass'):''),labels.slice(0,unlocked+1).map((l,i)=>[l,()=>{chapter=i;chapterText();closeSheet()}]))
}
function resetInput(){
 keys.clear();points.clear();pinch=null;flight=null;drag=false;clearTimeout(missTimer);prevTap=0;compassUntil=0;$('needle').hidden=true
 $('hair').hidden=true;$('fog').hidden=true;$('signal').hidden=true
 for(const p of pins.values())p.el.remove();pins.clear()
}
function title(){
 silence();closeSheet();resetInput();match=null;net=false;paused=false;shown=''
 $('home').hidden=false;$('hud').hidden=true;$('tools').hidden=false;$('help').hidden=$('lang').hidden=false
 if(!stage.menu)stage.build(7618,0,0,true)
 chapterText()
}
function leave(){
 if(net)P.leave();title()
}
function showPause(){
 if(!match||match.phase!=='play')return
 if(paused){resume();return}
 paused=true;resetInput();voice.pause()
 if(captionEnd)captionEnd=$('caption').hidden?0:Math.max(300,captionEnd-now())
 let text=t('Powiększ mapę i dotknij Edka.','Zoom in and tap Edek.')
 if(net)text=t('Pozostali gracze nadal szukają.','The other players are still looking.')+'\n'+match.roster.map((p,i)=>(p===id()?'◆ ':'')+player(p)+'  '+match.points[i]).join('\n')
 sheet(t('Przerwa','Paused'),text,[[t('Wróć do gry','Resume'),resume],...(net?[[t('Pokój','Room'),()=>{resume();P.open()}]]:[]),[net?t('Opuść pokój','Leave room'):t('Menu','Menu'),leave]])
}
function resume(){
 paused=false;closeSheet()
 if(captionEnd){$('caption').hidden=false;captionEnd=now()+captionEnd;if(!muted&&spoken&&!voice.ended)voice.play().catch(()=>{})}
}
function start(online){
 net=online
 const roster=net?room().players.slice(0,5):['solo']
 match={seed:rand(),phase:'play',area:0,chapter,mode:online?mode:0,roster,points:roster.map(()=>0),clock:0,hints:0,miss:0,marks:0,wasClean:0,found:'',delay:0,earned:0,rev:0,times:[],finds:[]}
 shown='';limit.clear();record=false;project();sync()
}
const score=()=>match.finds.reduce((sum,row)=>sum+row[1],0)
const clockStr=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
function player(p){return p==='solo'?t('Ty','You'):P.nameOf(p)||t('Gracz','Player')}
function crew(){
 $('crew').replaceChildren()
 if(!net)return
 match.roster.forEach((p,i)=>{
  const b=document.createElement('span')
  b.style.setProperty('--t',palette[i])
  const who=document.createElement('span')
  who.textContent=player(p)+'  '
  b.title=who.textContent+match.points[i]
  b.append(p===id()?'◆ ':'',who,''+match.points[i])
  $('crew').append(b)
 })
}
function result(){
 silence()
 const total=score(),m=match,rank=net&&m.mode
 let head=t('Atlas kompletny!','Atlas complete!')
 if(rank){
  const best=Math.max(...m.points),winners=m.roster.filter((p,i)=>m.points[i]===best)
  head=winners.length===1?t('Wygrywa ','Winner · ')+player(winners[0]):t('Remis','Draw')
 }
 const next=Math.min(2,m.chapter+1)
 let label=''
 if(!net&&next>unlocked){
  unlocked=next;store('level',next);label='\n'+t('Odkrywasz większe mapy!','Larger maps unlocked!')
 }
 if(!net&&total>Number(store('best'+m.chapter)||0)){
  record=true;store('best'+m.chapter,total);say('record')
 }
 const summary=(rank?m.roster.map((p,i)=>player(p)+'  '+m.points[i]).join('\n'):(record?t('Nowy rekord! ','New record! '):net?t('Razem ','Together '):'')+total+t(' pkt',' pts'))+
 '\n'+t('Bez tropów ','Unaided ')+m.wasClean+'/3   ·   '+t('Pomyłki ','Misses ')+m.miss+
 '\n'+t('Czas na każdej mapie','Time per map')+'\n'+m.times.map(s=>s.toFixed(1).replace('.',t(',','.'))+' s').join('   ·   ')+label
 const buttons=[]
 if(!net||isHost()){
  buttons.push([t('Rewanż','Rematch'),()=>start(net)])
  if(!net&&m.chapter<2)buttons.push([t('Większe mapy','Larger maps'),()=>{chapter=next;start(false)}])
  if(net)buttons.push([t('Do pokoju','Back to room'),()=>{if(!P.returnToRoom())P.open()}])
 }
 buttons.push([net?t('Opuść pokój','Leave room'):t('Menu','Menu'),leave])
 sheet(head,summary+(net&&!isHost()?'\n'+t('Gospodarz wybiera rewanż.','The host can start a rematch.') : ''),buttons)
 chime([392,494,587,784,988])
}
function project(){
 const m=match
 if(!m)return
 let token=[m.seed,m.area,m.phase].join('/')
 if(token===shown)return
 const newMap=shown.split('/').slice(0,2).join('/')!==[m.seed,m.area].join('/')
 shown=token;paused=false;closeSheet();resetInput();silence(m.phase==='found')
 $('hud').hidden=false;$('home').hidden=true;$('tools').hidden=false;$('help').hidden=$('lang').hidden=true
 if(newMap){
  stage.build(m.seed,m.area,m.chapter)
  if(net&&innerWidth<innerHeight*.78)overview(true)
  partStart=now();say('look')
  $('tutorial').textContent=t('Przesuń, powiększ i dotknij Edka','Drag, zoom and tap Edek')
  $('hit').classList.remove('success');$('hit').hidden=true;$('tutorial').hidden=m.area!==0;lessonUntil=now()+5400
  $('step').textContent=(m.area+1)+'/3';$('loc').textContent=names[m.area]
  $('tip').hidden=!!m.mode
  $('tip').innerHTML=icon(store('compass')?'comp':'bulb')+t('Trop','Clue')
 }
 crew()
 if(m.phase==='found'){
  stage.winNow();$('hit').hidden=false
  $('hit').classList.add('success')
  $('hit').getAnimations().forEach(a=>{a.cancel();a.play()})
  $('tutorial').hidden=true
  let reward=net?player(m.found):t('Jest Edek!','Found Edek!')
  if(m.hints===0&&!store('compass')){store('compass',1);reward+=' · '+t('Masz kompas!','Compass earned!')}
  info(reward+'  +'+m.earned,2650);chime([523,659,784,1046])
 }
 if(m.phase==='end')result()
}
function advance(){
 const m=match
 if(m.area===2){m.phase='end'}else{
  m.area++;m.phase='play';m.found='';m.delay=0;m.clock=0;m.hints=0;m.marks=0
 }
 project();sync()
}
function sync(){
 if(!net||!isHost()||!match)return
 match.rev++;lastSync=now()
 P.send({atlas:1,op:'state',data:match})
}
function action(from,op,x,z){
 const m=match
 if(!m||m.phase!=='play'||!m.roster.includes(from)||net&&!isHost())return
 if(op==='help'){
  if(m.hints>=3)return
  m.hints++;hint();sync();return
 }
 if(op!=='pick'||!Number.isFinite(x)||!Number.isFinite(z))return
 const stamp=now()
 if(stamp-(limit.get(from)||-200)<150)return
 limit.set(from,stamp)
 const target=stage.l.target
 if(Math.hypot(x-target.x,z-target.z)>.02){
  m.miss++;m.marks++;sync();return
 }
 m.found=from;m.phase='found';m.delay=0;m.times.push(Math.round(m.clock*10)/10)
 if(!m.hints)m.wasClean++
 m.earned=m.mode?1:Math.max(20,130-20*m.hints-4*m.marks-Math.floor(m.clock*.68))
 m.finds.push([from,m.earned]);m.points[m.roster.indexOf(from)]+=m.earned
 project();sync()
}
function sendAction(op,x,z){
 if(!match||match.phase!=='play'||paused)return
 if(net&&!room().connected){info(t('Czekam na połączenie…','Reconnecting…'));return}
 if(net&&!isHost())P.send({atlas:1,op,x,z,area:match.area,seed:match.seed})
 else action(id(),op,x,z)
}
function hint(){
 const l=stage.l,h=match.hints,target=l.target
 let lr=target.x<-l.width/6?t('po lewej','on the left'):target.x>l.width/6?t('po prawej','on the right'):t('pośrodku','in the middle')
 let fb=target.z>0?t('z przodu','near the front'):t('w głębi','near the back')
 let where=lr+', '+fb
 if(store('compass')&&!match.mode){compassUntil=now()+4800;$('needle').hidden=false}
 if(h>=2){
  const place={cart:t('Przy wózku','By a cart'),crane:t('Przy dźwigu','By the crane'),shore:t('Przy brzegu','By the shore'),flowers:t('Przy kwiatach','Near flowers'),circus:t('Przy namiocie','By a tent'),cargo:t('Przy skrzyniach','By the crates'),tower:t('Przy latarni morskiej','By the lighthouse'),fair:t('Przy diabelskim młynie','By the big wheel'),home:t('Przed kamienicą','In front of a townhouse'),tree:t('Pod drzewem','Near a tree'),spring:t('Przy fontannie','By a fountain'),lamp:t('Obok lampy','By a streetlight'),stall:t('Koło kramu','Next to a stall'),clock:t('Pod zegarem','By the clock'),keg:t('Koło beczki','Next to a barrel'),bench:t('Przy ławce','Near a bench'),cafe:t('Przy parasolu','Near a parasol')}
  where=target.near==='shore0'?t('Przy kamieniach','By the stones'):target.near.startsWith('shore')?place.flowers:place[target.near.replace(/\d+$/,'')]||where
  focus(h===3?l.tx:l.tx*.84,h===3?l.ty:l.ty*.73,h===3?Math.min(stage.limit,4.2):2.12)
 }
 info((h<2?t('Szukaj ','Look '):'')+where,4300);say(h===2?'close':'hint')
 if(h===3)$('fog').hidden=false
}
function clue(){
 if(!match||match.phase!=='play'||paused)return
 if(net&&match.mode){info(t('Wyścig bez tropów','No clues during a race'));return}
 if(match.hints>=3)hint();else sendAction('help')
}
function pin(from,x,z){
 if(from===id()||!match?.roster.includes(from))return
 let p=pins.get(from)
 if(!p){
  let el=document.createElement('div'),lab=document.createElement('i');el.className='pin'
  el.style.setProperty('--t',palette[match.roster.indexOf(from)]);lab.textContent=player(from);el.append(lab);$('tags').append(el)
  p={x,z,el};pins.set(from,p)
 }
 p.tx=x;p.tz=z;p.last=now()
}
function point(x,y,force=false){
 if(!net||!match||match.phase!=='play'||paused||(!force&&now()-lastPoint<108))return
 lastPoint=now()
 const [a,b]=stage.ground(x,y)
 P.send({atlas:1,op:'point',x:+a.toFixed(3),z:+b.toFixed(3),area:match.area,seed:match.seed})
}
function receive(from,p){
 const r=room()
 if(!p||p.atlas!==1||!r.players.includes(from)||from===r.me)return
 if(p.op==='state'&&from===r.host){
  let m=p.data
  if(!m||!Number.isInteger(m.seed)||m.seed<0||m.seed>4294967295||![0,1,2].includes(m.area)||![0,1,2].includes(m.chapter)||![0,1].includes(m.mode)||!['play','found','end'].includes(m.phase)||!Array.isArray(m.roster)||!m.roster.includes(r.me)||m.roster.length>5||!m.roster.every(x=>typeof x==='string')||!Array.isArray(m.points)||m.points.length!==m.roster.length||!m.points.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=390)||!Array.isArray(m.finds)||m.finds.length>3||!m.finds.every(e=>Array.isArray(e)&&e.length===2&&typeof e[0]==='string'&&Number.isInteger(e[1])&&e[1]>0&&e[1]<=130)||!Array.isArray(m.times)||m.times.length>3||!m.times.every(Number.isFinite)||![m.clock,m.rev,m.delay,m.hints,m.miss,m.wasClean,m.earned,m.marks].every(Number.isFinite))return
  if(!ready){waiting=[from,p];return}
  if(match?.seed===m.seed&&m.rev<=match.rev)return
  const old=match?.hints||0,wasFinal=match?.phase==='end'&&match.seed===m.seed
  net=true;match=m;project();crew();if(wasFinal&&m.phase==='end')result()
  if(m.hints>old&&m.phase==='play')hint()
  return
 }
 if(!net||!match||!ready||!match.roster.includes(from))return
 if(p.op==='hello'&&isHost()){sync();return}
 if(p.seed!==match.seed||p.area!==match.area||match.phase!=='play')return
 if(p.op==='point'&&[p.x,p.z].every(u=>Number.isFinite(u)&&Math.abs(u)<100)){pin(from,p.x,p.z);return}
 if(isHost()&&!(p.op==='help'&&match.mode))action(from,p.op,p.x,p.z)
}
let prevHost='',prevRoster=''
window.addEventListener('edek:party',({detail:e})=>{
 if(e.type==='message')receive(e.from,e.payload)
 if(e.type!=='state')return
 const r=e.state
 if(!r.connected){
  if(net){info(t('Wznawiam połączenie…','Reconnecting…'),4500);if(!r.room)title()}
  return
 }
 if(r.game!=='gdzie-jest-edek')return
 if(net&&match){
  const active=r.players
  if(isHost()&&(prevRoster!==active.join()||prevHost!==r.host)){
   // Preserve each find across a brief disconnect or host migration.
   match.points=active.map(p=>match.finds.reduce((s,[u,reward])=>s+(p===u?reward:0),0));match.roster=active.slice()
   if(active.length===1)info(t('Drugi gracz wyszedł. Możesz dokończyć.','Partner left. You can finish.'))
   if(match.phase==='end')result()
   crew();sync()
  }else if(!isHost())P.send({atlas:1,op:'hello'})
 }
 prevHost=r.host;prevRoster=r.players.join()
})
window.EWMatch={get ready(){return ready},start(){if(ready&&isHost()&&room().players.length>1)start(true)}}

// The room controls occupy a fixed strip at the left of tall phone screens.
function overview(instant=false){
 const spare=net&&innerWidth<innerHeight*.78?Math.min(102,innerWidth*.32):0
 const zoom=1-spare/innerWidth
 const u=-spare*.5/(stage.unit*zoom)
 if(!instant){focus(u,-2.44,zoom);return}
 stage.zoom=zoom;stage.u=u;stage.v=-2.44;stage.bound();stage.camera()
}
function focus(x,y,z){
 flight={x,y,z,at:now(),u:stage.u,v:stage.v,k:stage.zoom}
}
function magnify(rate,x=innerWidth*.5,y=innerHeight*.5){
 if(!match||paused||match.phase!=='play')return
 flight=null
 let prev=stage.zoom;stage.zoom*=rate;stage.bound()
 const d=(1/prev-1/stage.zoom)/stage.unit
 stage.u+=(x-innerWidth*.5)*d;stage.v+=(y-innerHeight*.5)*d;stage.bound();stage.camera()
}
function tap(x,y,touch){
 if(!match||paused||match.phase!=='play'||now()-partStart<300||now()-lastAction<110)return
 lastAction=now();point(x,y,true);$('tutorial').hidden=true
 let target=stage.l.target,yes=stage.hit(x,y,touch),[a,b]=stage.ground(x,y)
 if(yes){clearTimeout(missTimer);a=target.x;b=target.z}
 else{
  // Reject a water/ground miss even if the ray grazes the sole.
  if(Math.hypot(a-target.x,b-target.z)<.03)a+=.13
  stage.prod(x,y);chime([320,239],.034)
  const el=$('hit');el.hidden=false;el.style.left=x+'px';el.style.top=y+'px'
  el.getAnimations().forEach(a=>{a.cancel();a.play()})
  if(prevTap&&now()-prevTap<340){
   clearTimeout(missTimer);prevTap=0;magnify(1.58,x,y);return
  }
  prevTap=now();missTimer=setTimeout(()=>sendAction('pick',a,b),345);return
 }
 sendAction('pick',a,b)
}
function measure(){
 const [a,b]=Array.from(points.values())
 return {d:Math.max(3,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)*.5,y:(a.y+b.y)*.5}
}
const canvas=$('view')
canvas.onpointerdown=e=>{
 if(!match||paused||match.phase!=='play'||e.button!==0)return
 wake();flight=null;canvas.setPointerCapture(e.pointerId)
 const x=e.clientX,y=e.clientY
 if(e.pointerType==='touch')point(x,y,true)
 points.set(e.pointerId,{x,y,x0:x,y0:y})
 $('hair').hidden=true
 if(points.size===1)drag=false
 else {drag=true;pinch=measure()}
}
canvas.onpointermove=e=>{
 const x=e.clientX,y=e.clientY,p=points.get(e.pointerId)
 if(!p){if(e.pointerType==='mouse')point(x,y);return}
 let dx=x-p.x,dy=y-p.y;p.x=x;p.y=y
 if(points.size>1){
  const next=measure()
  magnify(next.d/pinch.d,pinch.x,pinch.y)
  dx=next.x-pinch.x;dy=next.y-pinch.y;pinch=next
 }else if(!drag&&Math.hypot(p.x0-x,p.y0-y)>6){drag=true;dx=x-p.x0;dy=y-p.y0}
 if(drag){
  $('tutorial').hidden=true
  stage.u-=dx/stage.ppu;stage.v-=dy/stage.ppu;stage.bound();stage.camera()
  point(x,y)
 }
}
canvas.onpointercancel=canvas.onlostpointercapture=e=>{points.delete(e.pointerId);if(points.size<2)pinch=null}
canvas.onpointerup=e=>{
 if(!points.has(e.pointerId))return
 points.delete(e.pointerId)
 if(!points.size&&!drag)tap(e.clientX,e.clientY,e.pointerType!=='mouse')
 if(points.size<2)pinch=null
}
canvas.addEventListener('wheel',e=>{
 e.preventDefault();magnify(Math.exp(-clamp(e.deltaY*(e.deltaMode?12:1),-520,520)*.0023),e.clientX,e.clientY)
},{passive:false})
window.addEventListener('keydown',e=>{
 if(!ready||P?.isOpen)return
 if(e.code==='Escape'){
  if(!match)closeSheet()
  else if(match.phase==='play')showPause()
  return
 }
 if(!$('sheet').hidden)return
 if(!match){
  if(e.code==='Enter'&&document.activeElement===document.body)$('solo').click()
  return
 }
 if(paused||match.phase!=='play')return
 if(e.key==='Tab')return
 if((e.key===' '||e.key==='Enter')&&document.activeElement?.tagName==='BUTTON')return
 if(['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','KeyA','KeyS','KeyD','KeyW','Space','Enter','KeyH','Equal','NumpadAdd','NumpadSubtract','Minus','Digit0'].includes(e.code)){
  e.preventDefault();keys.add(e.code);$('hair').hidden=false;flight=null
  if(e.repeat)return
  if(e.code==='Space'||e.code==='Enter')tap(innerWidth/2,innerHeight/2,false)
  if(e.code==='KeyH')clue()
  if(e.code==='Digit0')overview()
  if(['Equal','NumpadAdd'].includes(e.code))magnify(1.35)
  if(['Minus','NumpadSubtract'].includes(e.code))magnify(1/1.35)
 }
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',()=>{keys.clear();points.clear()})
window.addEventListener('resize',()=>{if(ready){stage.fit();if(net&&match?.phase==='play'&&stage.zoom<=1)overview(true);stage.camera();stage.draw(0)}})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&match&&!net&&match.phase==='play'&&!paused)showPause()
})
function update(dt){
 let m=match
 if(!m)return
 if(m.phase==='play'&&(!paused||net)){
  if(!net||room().connected)m.clock+=dt
  if(flight){
   let a=clamp((now()-flight.at)/650,0,1),k=1-Math.pow(1-a,3)
   stage.u=flight.u+(flight.x-flight.u)*k;stage.v=flight.v+(flight.y-flight.v)*k
   stage.zoom=flight.k+(flight.z-flight.k)*k;stage.bound()
   if(a===1)flight=null
  }
  if(keys.size){
   let step=dt*Math.min(innerWidth,innerHeight)*.48/stage.ppu
   if(keys.has('ArrowLeft')||keys.has('KeyA'))stage.u-=step
   if(keys.has('ArrowRight')||keys.has('KeyD'))stage.u+=step
   if(keys.has('ArrowUp')||keys.has('KeyW'))stage.v-=step
   if(keys.has('ArrowDown')||keys.has('KeyS'))stage.v+=step
   stage.bound();point(innerWidth*.5,innerHeight*.5)
  }
  for(const [p,a] of pins){
   if(now()-a.last>2300){pins.delete(p);a.el.remove();continue}
   const k=1-Math.exp(-dt*20)
   a.x+=(a.tx-a.x)*k;a.z+=(a.tz-a.z)*k
   let [x,y]=stage.point(a.x,a.z)
   a.el.classList.toggle('under',y<170)
   a.el.style.setProperty('--shift',Math.max(0,77-x)+Math.min(0,innerWidth-x-77)+'px')
   a.el.style.left=x+'px';a.el.style.top=y+'px'
  }
  if(compassUntil){
   if(now()>compassUntil)compassUntil=0
   const [cx,cy]=stage.point(stage.l.target.x,stage.l.target.z,stage.l.size*.57)
   const d=Math.hypot(cy-innerHeight*.5,cx-innerWidth*.5)
   $('needle').hidden=!compassUntil||d<97+stage.ppu*stage.l.size*.7
   $('needle').style.rotate=Math.atan2(cy-innerHeight*.5,cx-innerWidth*.5)+'rad'
  }
  if(!$('fog').hidden){
   let [x,y]=stage.point(stage.l.target.x,stage.l.target.z,stage.l.size*.57)
   $('fog').style.background='radial-gradient(circle at '+x+'px '+y+'px,transparent 45px,#fdd98942 58px,#11283964 81px)'
  }
 }else if(m.phase==='found'&&(!net||isHost())){
  m.delay+=dt
  if(m.delay>=2.83)advance()
 }
 if(m.phase==='found'){
  const [x,y]=stage.point(stage.l.target.x,stage.l.target.z,stage.l.size*.57)
  let d=Math.max(65,stage.ppu*stage.l.size*1.12)
  Object.assign($('hit').style,{left:x+'px',top:y+'px',width:d+'px',height:d+'px'})
 }else{$('hit').style.width='';$('hit').style.height=''}
 if(net&&isHost()&&m.phase!=='end'&&now()-lastSync>630)sync()
 $('watch').textContent=clockStr(m.clock)
 $('score').textContent=net?modes[m.mode]+' · '+score():score()+t(' pkt',' pts')
}
let tick=0
function loop(stamp){
 requestAnimationFrame(loop)
 let dt=Math.min(.25,(stamp-tick)/1000)
 if(dt<.012||(!match&&dt<.025))return
 tick=stamp
 if(!paused||net)update(dt)
 if(!paused&&(!match||match.phase!=='end'))stage.draw(dt)
 if(!paused&&!speaking&&captionEnd&&now()>captionEnd)$('caption').hidden=true
 if(now()>signalUntil)$('signal').hidden=true
 if(now()>lessonUntil)$('tutorial').hidden=true
}
$('wordmark').src=t('title.svg','title-en.svg')
$('wordmark').alt=t('Gdzie jest Edek?','Where is Edek?')
btn('mute',()=>{muted=!muted;store('muted',+muted);if(muted){silence();actx?.suspend().catch(()=>{})}else{wake();chime([440,660])}soundIcon()})
soundIcon()
btn('lang',()=>{silence();let u=new URL(location);u.searchParams.set('lang',t('en','pl'));location.replace(u.href)},t('EN','PL'),t('English','Polski'))
btn('solo',()=>{chime([330,493]);start(false)},icon('play')+t('Solo','Solo'))
btn('online',()=>{if(P?.available)P.open();else sheet('Online',t('Serwer pokoi jest niedostępny.','The room server is unavailable.'),[[t('Wróć','Back'),closeSheet]])},icon('people')+'Online',t('Zagraj online','Play online'))
btn('coop',()=>chooseMode(0),modes[0]);btn('race',()=>chooseMode(1),modes[1]);chooseMode(mode)
btn('help',rules,null,t('Jak grać','How to play'));btn('chapter',chapters)
btn('fit',()=>overview(),icon('map'),t('Cała mapa','Full map'))
btn('plus',()=>magnify(1.42),null,t('Powiększ','Zoom in'));btn('minus',()=>magnify(1/1.42),null,t('Pomniejsz','Zoom out'))
btn('tip',clue);btn('break',showPause,icon('pause'),t('Pauza','Pause'))
btn('caption',()=>{if(!speaking&&!paused)say(clip)})
window.addEventListener('pointerdown',wake,{once:true,capture:true})
try{
 stage=new Stage(canvas);await stage.load()
 title();ready=true;$('load').hidden=true
 if(waiting)receive(...waiting)
 if(room().connected)P.send({atlas:1,op:'hello'})
 if(qs.has('review')&&['127.0.0.1','localhost'].includes(location.hostname)){
  Object.defineProperty(window,'inspection',{value:{stage,get match(){return match},get count(){return pins.size}}})
 }
 tick=now();requestAnimationFrame(loop)
}catch(e){
 console.error(e)
 $('load').textContent=t('Nie udało się otworzyć atlasu. Sprawdź WebGL2.','Could not open the atlas. Check WebGL2.')
 const retry=document.createElement('button');retry.textContent=t('Spróbuj ponownie','Retry');retry.onclick=()=>location.reload();$('load').append(retry)
}

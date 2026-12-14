import {makeView} from './world.js'
import {seedGame,tick,rank,pack,unpack,duration,finalTime,colors,clamp} from './game.js'
import {studio} from './music.js'
const $=id=>document.getElementById(id),P=window.EdekParty
const state=()=>P?.state||{},host=()=>state().connected&&state().host===state().me
function read(key,fallback){try{return localStorage.getItem(key)||fallback}catch{return fallback}}
function write(key,val){try{localStorage.setItem(key,val)}catch{}}
let lang=new URLSearchParams(location.search).get('lang')||read('edek.lang','pl')
if(lang!=='en')lang='pl'
const t=(pl,en)=>lang==='en'?en:pl
let muted=read('KKmute','0')==='1'
let data={stage:0,thread:0,level:0,best:[0,0,0],chain:0,online:0}
try{Object.assign(data,JSON.parse(read('KK34','{}')))}catch{}
const save=()=>write('KK34',JSON.stringify(data))
const audio=studio($('caption'),t,muted)
const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
let view,game,mode='menu',paused=false,me=0,local=0,ready=false,match=0,eventId=0,away=false,finished=false,old=null,arrival=0,lastSent=0,frames=0
let pending={},expiry={},seq=0,pulses={},now=0,acc=0,wasHost=false,boxMode='',announce=0,silentTill=0
const keys=new Set(),vector=[0,0],taps=[false,false]
const modes=()=>[t('Pierwszy skok','First bounce'),t('Kołysanka','Rock & roll'),t('Burza puchu','Feather storm')]
// Both sides quantize to packet milliseconds before displaying tenths.
const sec=x=>(Math.round(Math.round(x*1000)/100)/10).toFixed(1).replace('.',t(',','.'))+' s'
const whose=i=>game.players[i].id
const human=i=>mode==='online'?(P.nameOf(whose(i))||'#'+(i+1)):local===2&&i<2?t('Gracz ','Player ')+(i+1):i===me?t('Ty','You'):['','Fika','Pikuś','Koko','Pixel','Ada','Max','Jo','Niko','Lola'][i]
function translate(){
 document.documentElement.lang=lang
 document.title=$('title').alt=t('Król Kanapy','Sofa King')
 $('title').src='logo-'+lang+'.svg';$('duet').textContent=t('W duecie','Local duo');$('online').textContent=t('Zagraj online','Play online')
 $('promise').textContent=t('Zajmij złote koło i nie spadnij w finale!','Hold the gold circle and survive the final!')
 $('lang').textContent=t('EN','PL');$('lang').ariaLabel=t('English','Polski')
 $('help').ariaLabel=t('Jak grać?','How to play');$('pause').ariaLabel=t('Pauza','Pause')
 $('sound').ariaLabel=muted?t('Włącz dźwięk','Unmute'):t('Wycisz','Mute')
 $('sound').classList.toggle('off',muted)
 $('stage').textContent='‹ '+(data.stage+1)+' · '+modes()[data.stage]+' ›'
 $('thread').querySelector('i').style.background=colors[data.thread*2]
 $('thread').querySelector('span').textContent=t('Opaska','Band')
 $('stitch').textContent=t('Pikuję kanapę…','Stitching the sofa…')
}
function flash(text,ms=2000){
 $('status').textContent=text;$('status').hidden=false;clearTimeout(flash.timeout)
 flash.timeout=setTimeout(()=>$('status').hidden=true,ms)
}
function message(text,seconds=1.6){
 $('broadcast').textContent=text;announce=performance.now()+seconds*1000
}
let podium=null
function hideBox(){
 $('box').hidden=true;boxMode='';podium=null
 $('ceremony').hidden=true
 document.body.classList.remove('awarding')
}
function panel(kind,title,html,options){
 boxMode=kind;$('box').classList.toggle('result',kind==='end');$('box').hidden=false;$('heading').textContent=title;$('details').innerHTML=html
 const a=$('actions');a.replaceChildren()
 for(const [text,fn] of options){
  let b=document.createElement('button');b.textContent=text;b.onclick=()=>{audio.init();audio.fx('ui');fn()};a.append(b)
 }
 $('box').querySelector('section').scrollTop=$('details').scrollTop=0
 if(kind==='end'){
  $('ceremony').hidden=false
  document.body.classList.add('awarding')
  $('hud').hidden=true;$('marks').hidden=true;$('pause').hidden=true
  $('details').setAttribute('tabindex','0')
 }else $('details').removeAttribute('tabindex')
}
function rules(){
 const s=touch?t('Przeciągnij kciukiem po kółku. Dotknij „Skok”, a w locie „Fala”.','Drag the stick. Tap Jump, then Pulse in midair.'):t('Ruszaj się strzałkami lub WASD. Spacja wybija. W locie naciśnij ją drugi raz.','Move with the arrows or WASD. Space jumps. Press it again in the air.')
 panel('info',t('Jak zdobyć koronę?','How do I win?'),'<p>'+t('Stań jak najbliżej środka złotego koła. Kto jest bliżej, ten zbiera sekundy.','Get to the gold circle. The closest player on the cushion earns time.')+'</p><p><strong>'+s+'</strong></p><p>'+t('Fala odpycha sąsiadów. Przeskocz cudzą falę. Czerwone poduszki wybijają w górę.','A pulse pushes rivals away. Jump over their pulses. Red pillows launch you.')+'</p><p>'+t('Po upadku wracasz. W ostatnich 8 s odpadasz. Wygrywa gracz na kanapie z najdłuższym czasem pod koroną.','Falls bring you back until the last 8 s. The survivor with the most crown time wins.')+'</p><p>'+progress()+'</p>',[[t('Rozumiem','Got it'),hideBox]])
}
function progress(){
 return t('Rekord etapu ','Stage best ')+sec(data.best[data.stage])+' · '+t('Seria ','Streak ')+sec(data.chain)+'<br>'+[t('Zdobądź 3 s w rundzie solo, aby odblokować drugi etap i fioletową opaskę.','Earn 3 s in one solo round for stage two and the violet band.'),t('Na drugim etapie utrzymaj koronę przez 2 s bez przerwy. Zyskasz trzeci etap i złotą opaskę.','Keep the crown for 2 s straight on stage two for stage three and the gold band.'),t('Wszystkie etapy i opaski są dostępne.','All stages and bands unlocked.')][data.level]
}
function resetInput(){keys.clear();vector.fill(0);taps.fill(false);$('nub').style.transform='none';pointer=null}
function menu(){
 mode='menu';paused=finished=false;hideBox();resetInput();audio.stop();audio.pause(false)
 $('menu').hidden=false;$('hud').hidden=true;$('pause').hidden=true;$('lang').hidden=$('help').hidden=false
 $('marks').replaceChildren();game=seedGame(['mine'])
 Object.assign(game.players[0],{x:0,z:0,dip:.11,skin:data.thread*2})
 game.pads.forEach((p,i)=>{p.x=(i?1:-1)*1.99;p.z=.29})
 game.king=0;translate()
}
function startLocal(n){
 if(!ready||state().connected)return
 let g=seedGame(Array.from({length:n===2?2:[3,4,6][data.stage]},(_,i)=>'p'+i),n===2?1:data.stage,Math.floor(Math.random()*1e6),n)
 g.players[0].skin=data.thread*2;begin(g,n,0)
}
function begin(g,n,id){
 resetInput();hideBox();audio.stop();audio.pause(false)
 local=n;mode=n?(n===1?'solo':'duo'):'online';match=id;me=n?0:g.players.findIndex(p=>p.id===state().me)
 game=g;wasHost=host();away=finished=paused=false;old=null;arrival=performance.now()
 eventId=g.burst;acc=0;lastSent=0;pending={};pulses={};expiry={};seq=0
 $('menu').hidden=true;$('marks').hidden=false;$('hud').hidden=false;$('pause').hidden=!n;$('help').hidden=$('lang').hidden=true
 $('touch').hidden=!touch||local===2;$('status').hidden=true
 $('marks').replaceChildren()
 for(let i=0;i<g.players.length;i++){
  const m=document.createElement('label')
  m.append(document.createElement('span'));$('marks').append(m)
  m.classList.toggle('mine',i===me||n===2)
  m.firstChild.textContent=n===2?''+(i+1):i===me?t('TY','YOU'):''+(i+1)
 }
 $('broadcast').textContent='';if(g.t<2)audio.voice(1)
 if(n===2)message(t('1 · WASD + F    /    2 · Strzałki + Enter','1 · WASD + F    /    2 · Arrows + Enter'),3)
 last=performance.now()
}
const placed=[]
function mark(i,x,y,on){
 if(!i)placed.length=0
 if(on){
  const gap=innerWidth<600?23:31
  const mx=x,my=y
  const headroom=(xx)=>Math.abs(xx-innerWidth/2)<82&&innerWidth>innerHeight?83:36
  // Resolve the collision after clamping so the clock cannot push two names into one.
  for(const [dx,dy] of [[0,0],[0,-26],[1,-10],[-1,-10],[1,-35],[-1,-35],[2,0],[-2,0],[0,-54],[2,-29],[-2,-29]]){
   x=clamp(mx+dx*gap,20,innerWidth-20);y=clamp(my+dy,headroom(x)+5,innerHeight-30)
   if(!placed.some(([a,b])=>Math.abs(a-x)<gap&&Math.abs(b-y)<24))break
  }
  placed.push([x,y])
 }
 const m=$('marks').children[i];if(!m)return
 m.hidden=!on||finished
 m.style.transform='translate('+x.toFixed(1)+'px,'+clamp(y-5,Math.abs(x-innerWidth/2)<82&&innerWidth>innerHeight?83:36,innerHeight-30).toFixed(1)+'px)'
 m.style.setProperty('--dye',colors[(i+game.players[i].skin)%10])
}
function pause(){
 if(!local||mode==='menu'||finished)return
 paused=!paused;resetInput();audio.pause(paused)
 if(!paused){hideBox();last=performance.now();return}
 panel('pause',t('Przerwa','Time out'),'<p>'+t('Twój czas z koroną ','Your crown time is ')+sec(game.players[me].score)+'</p>',[[t('Graj dalej','Resume'),pause],[t('Od nowa','Restart'),()=>startLocal(local)],['Menu',menu]])
}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const rematch=()=>t('Rewanż','Rematch')
function result(){
 if(finished)return
 finished=true;resetInput()
 const list=rank(game),winner=list[0],p=game.players[me],success=winner===me,prev=data.level
 let record=false,before=0
 if(local===1){
  before=data.best[game.level]
  data.best[game.level]=Math.max(before,p.score);record=p.score>before
  if(game.level===0&&p.score>=3)data.level=Math.max(data.level,1)
  if(game.level===1&&p.streak>=2)data.level=2
  data.chain=Math.max(data.chain,p.streak)
 }else if(!local){before=data.online;record=p.score>before;data.online=Math.max(before,p.score)}
 save();audio.stop();audio.fx('end');if(success||local===2)audio.voice(5)
 const mine=local!==2,place=list.indexOf(me)+1,best=game.players[winner]
 const win=success&&mine
 const dye=i=>colors[(i+game.players[i].skin)%10]
 // The celebration is a separate pose, never part of a host snapshot.
 podium=seedGame(['winner'])
 Object.assign(podium.players[0],{x:0,z:0,dip:.10,skin:(winner+best.skin)%10})
 podium.king=0;podium.over=1
 podium.pads.forEach((pad,i)=>{pad.x=(i?1:-1)*2.34;pad.z=.45})
 const badge=$('champ')
 badge.children[0].textContent=win?t('Zwycięstwo!','Victory!'):t('Wygrywa','Winner')
 badge.children[1].textContent=win?t('Masz koronę!','You win!'):human(winner)
 badge.children[2].textContent=best.score<.05&&list.slice(1).every(i=>game.players[i].out||game.players[i].off)?t('Ostatni na kanapie','Last one standing'):sec(best.score)+t(' z koroną',' with the crown')
 $('box').classList.toggle('many',list.length>5)
 $('box').classList.toggle('net',!local)
 $('box').classList.toggle('duo',!mine)
 let content='<div id="ranks" aria-label="'+t('Czas z koroną','Crown time')+'">'
 for(const [k,i] of list.entries()){
  const a=game.players[i],self=i===me&&mine,person=esc(human(i))
  const status=a.off?t('Rozłączono','Left'):a.out?t('Poza grą','Out'):''
  content+='<div class="standing'+(self?' current':'')+(k===0?' first':'')+(status?' eliminated':'')+'" style="--player:'+dye(i)+'">'+
    '<span class="rank">'+(k+1)+'</span><i></i><span class="name">'+person+'</span>'+
    (self&&!local?'<em>'+t('Ty','You')+'</em>':'')+(status?'<small>'+status+'</small>':'')+
    '<b>'+sec(a.score)+'</b></div>'
 }
 content+='</div>'
 if(mine){
  const stats=[[t('Seria','Streak'),sec(p.streak)],[t('Upadki','Falls'),p.falls],[record?t('Nowy rekord!','New best!'):t('Rekord','Best'),sec(Math.max(before,p.score))]]
  content+='<div class="stripes">'+stats.map(([label,value])=>'<span>'+label+'<strong>'+value+'</strong></span>').join('')+'</div>'
 }
 let tip=''
 if(p.out&&mine)tip=t('Upadek w finale. W ostatnich 8 s nie ma powrotów.','You fell in the final. No returns in the last 8 s.')
 else if(list.some(i=>game.players[i].out))tip=t('Kto spadł w finale, odpada niezależnie od czasu.','A fall in the final knocks you out, regardless of time.')
 else if(list.length>1&&Math.round(best.score*1000)===Math.round(game.players[list[1]].score*1000)){
  const next=game.players[list[1]]
  tip=best.falls!==next.falls?t('Remis na czas. Decyduje mniej upadków.','Time tied. Fewer falls win.'):Math.round(best.streak*1000)!==Math.round(next.streak*1000)?t('Remis na czas i upadki. Decyduje dłuższa seria.','Time and falls tied. The longer streak wins.'):t('Pełny remis. Decyduje kolejność startowa.','All stats tied. Starting order breaks the tie.')
 }
 if(tip)content+='<p class="why">'+tip+'</p>'
 if(local===1){
  if(prev<data.level)content+='<p class="prize">'+t('Nowy etap','New stage')+' · '+modes()[data.level]+t(' i nowa opaska!',' and a new band!')+'</p>'
  else if(data.level<2&&data.level===game.level){
   const goal=data.level?2:3,value=data.level?p.streak:p.score
   content+='<div class="goal"><span>'+ (data.level?t('Seria do 3. etapu','Streak for stage 3'):t('Czas do 2. etapu','Time for stage 2'))+
    '</span><strong>'+sec(value)+' / '+goal+' s</strong><progress value="'+Math.min(goal,value)+'" max="'+goal+'"></progress></div>'
  }
 }
 const opts=local?[[rematch(),()=>startLocal(local)],['Menu',menu]]:host()?[[rematch(),()=>P.returnToRoom()],[t('Pokój','Room'),()=>P.open()]]:[[t('Wróć do pokoju','Show room'),()=>P.open()]]
 if(local===1&&prev<data.level)opts.unshift([t('Dalej','Next'),()=>{data.stage=data.level;data.thread=data.level;save();startLocal(1)}])
 panel('end',mine?(win?t('Pierwsze miejsce','First place'):t('Twoje miejsce','Your place')+' · '+place+'/'+list.length):t('Wyniki duetu','Duo results'),content,opts)
 $('actions').children[0].className='patch'
 $('actions').children[0].focus({preventScroll:true})
}
$('stage').onclick=()=>{
 if(!data.level)return rules()
 data.stage=(data.stage+1)%(data.level+1);save();translate();flash(t('Rekord ','Best ')+sec(data.best[data.stage]))
}
$('thread').onclick=()=>{
 if(!data.level)return flash(t('Zdobądź 3 s z koroną w rundzie solo.','Earn 3 s of crown time in a solo round.'))
 data.thread=(data.thread+1)%(data.level+1);game.players[0].skin=data.thread*2;save();translate()
}
$('lang').onclick=()=>{lang=t('en','pl');write('edek.lang',lang);let u=new URL(location);u.searchParams.set('lang',lang);location.replace(u.href)}
$('sound').onclick=()=>{muted=!muted;audio.mute(muted);write('KKmute',+muted);translate();if(!muted)audio.fx('ui')}
$('help').onclick=rules;$('pause').onclick=pause
$('solo').onclick=()=>startLocal(1)
$('duet').onclick=()=>panel('duo',t('Dwie osoby','Two players'),'<p>'+t('Jedna klawiatura. Pierwszy gracz używa WASD i F, drugi strzałek i Enter.','One keyboard. Player one uses WASD and F. Player two uses the arrows and Enter.')+'</p><p>'+t('Na dwóch telefonach wybierz „Zagraj online”.','On two phones choose Play online.')+'</p>',[[t('Zaczynamy','Start'),()=>startLocal(2)],['Menu',hideBox]])
$('online').onclick=()=>P?P.open():flash(t('Pokój jest niedostępny.','Room unavailable.'))
let pointer=null
addEventListener('pointerdown',()=>audio.init(),{capture:true})
function steer(e){
 if(pointer!==e.pointerId)return
 const b=$('pad').getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2
 const factor=Math.max(b.width*.31,Math.hypot(x,y))
 vector[0]=x/factor;vector[1]=y/factor
 $('nub').style.transform='translate('+vector[0]*65+'%,'+vector[1]*65+'%)'
}
$('pad').onpointerdown=e=>{if(pointer===null){pointer=e.pointerId;$('pad').setPointerCapture(pointer);steer(e)}}
$('pad').onpointermove=steer
$('pad').onlostpointercapture=()=>{pointer=null;vector.fill(0);$('nub').style.transform='none'}
$('action').onpointerdown=()=>{taps[0]=true}
addEventListener('keydown',e=>{
 if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||P?.isOpen)return
 audio.init()
 const k=e.code
 if(k==='Escape'){if(boxMode==='info'||boxMode==='duo')hideBox();else pause();return}
 if(mode==='menu'||paused||finished)return
 if(k.startsWith('Arrow')||k==='Space'||k==='Enter')e.preventDefault()
 keys.add(k)
 if(k==='Space'||k==='KeyF')taps[0]=true
 if(k==='Enter')taps[local===2?1:0]=true
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',resetInput)
document.addEventListener('visibilitychange',()=>{resetInput();if(document.hidden&&local&&!paused&&mode!=='menu')pause()})
function control(i){
 const axis=(a,b)=>+keys.has(a)-keys.has(b)
 const dx=(!i?axis('KeyD','KeyA')+vector[0]:0)+(i||local!==2?axis('ArrowRight','ArrowLeft'):0)
 const dz=(!i?axis('KeyS','KeyW')+vector[1]:0)+(i||local!==2?axis('ArrowDown','ArrowUp'):0)
 let c=[clamp(dx,-1,1),clamp(dz,-1,1),+taps[i]]
 taps[i]=false;return c
}
function sync(){
 const st=state()
 if(mode!=='online')return
 if(!st.room){menu();return}
 away=!st.connected
 if(away){flash(t('Odnawiam połączenie…','Reconnecting…'));resetInput();return}
 if(!game.players.some(p=>p.id===st.me)){menu();return}
 if(host()){
  if(!wasHost){old=null;lastSent=0;message(t('Przejmujesz prowadzenie pokoju','You are hosting now'))}
  for(let p of game.players)p.off=+!st.players.includes(p.id)
  if(st.players.length<2&&!finished)flash(t('Czekam na drugiego gracza','Waiting for another player'),3500)
 }
 wasHost=host()
}
window.EWMatch={get ready(){return ready},start(){
 if(!ready||!host()||state().players.length<2||state().players.length>10)return
 begin(seedGame(state().players,1,Math.floor(Math.random()*1000000)),0,Date.now())
 P.send(pack(game,match));lastSent=performance.now()
}}
addEventListener('edek:party',({detail:m})=>{
 if(m.type==='state')return sync()
 if(m.type!=='message'||!ready||!state().connected||!state().players.includes(m.from))return
 const a=m.payload
 if(a?.k==='input'&&host()&&mode==='online'&&a.m===match&&m.from!==state().me){
  if(!Number.isInteger(a.q)||!Number.isFinite(a.x)||!Number.isFinite(a.z)||Math.abs(a.x)>1||Math.abs(a.z)>1)return
  pending[m.from]=[a.x,a.z,+(a.q!==pulses[m.from]&&a.q>0||pending[m.from]?.[2]===1)]
  pulses[m.from]=a.q;expiry[m.from]=performance.now()+410
 }else if(a?.k==='royal'&&m.from===state().host&&!host()){
  const g=unpack(a)
  if(!g||!g.players.find(p=>p.id===state().me)||!g.players.find(p=>p.id===m.from))return
  if(mode!=='online'||match!==a.m){begin(g,0,a.m);P.resumeMatch?.(m.from)}
  else if(g.t>=game.t){old=game;game=g}
  arrival=performance.now();away=false
  if(game.over)result()
 }
})
function interpolate(g,f){
 if(!old||local||host()||g.over)return g
 const blend=(a,b,fields)=>{
  let v={...b};for(const k of fields)v[k]=a[k]+(b[k]-a[k])*f;return v
 }
 let v=blend(old,g,['cx','cz','tilt','nod'])
 v.players=g.players.map((p,i)=>blend(old.players[i]||p,p,['x','y','z','dip','step']))
 return v
}
function advance(dt){
 if(mode==='menu'||paused||away)return
 if(mode==='online'&&!state().connected)return
 if(game.over){
  if(!local&&host()&&now-lastSent>520){P.send(pack(game,match));lastSent=now}
  if(!finished)result()
  return
 }
 if(!local&&!host()){
  if(now-lastSent>=75){
   const [x,z,a]=control(0)
   if(a)seq++
   P.send({k:'input',m:match,x,z,q:seq});lastSent=now
  }
  if(now-arrival>2300&&now-silentTill>2500){silentTill=now;flash(t('Czekam na gospodarza…','Waiting for host…'))}
 }else{
  if(!local&&state().players.length<2)return
  acc+=dt
  while(acc>=1/60){
   pending[whose(me)]=control(0)
   if(local===2)pending[whose(1)]=control(1)
   for(let id in expiry)if(now>expiry[id])delete pending[id]
   tick(game,pending)
   for(let id in pending)pending[id][2]=0
   acc-=1/60
  }
  if(!local&&(now-lastSent>=73||game.over)){P.send(pack(game,match));lastSent=now}
 }
 for(const [id,type,x,z,i] of game.events){
  if(id<=eventId)continue
  eventId=id;view.trigger(type,x,z,i)
  if(type!=='end'&&(!['take','land','jump'].includes(type)||i===me))audio.fx(type)
  if(type==='final')message(t('Finał! Nie spadnij!','Final! Stay on!'))
  if(type==='fall'&&i===me)message(game.players[i].out?t('Obserwujesz finał','Watching the final'):t('Wracasz za chwilę','Back in a moment'),1.27)
 }
 if(game.over)result()
}
function hud(){
 let left=duration-game.t,fin=left<=finalTime,p=game.players[me]
 $('timer').textContent=Math.max(0,Math.ceil(left))+' s';$('watch').classList.toggle('final',fin)
 $('phase').textContent=fin?t('Finał','Final'):t('Do końca','Left')
 if(now>=announce)$('broadcast').textContent=''
 const line=i=>'<span><i style="background:'+colors[(i+game.players[i].skin)%10]+'"></i>'+(local===2?human(i):i===me?t('Ty','You'):'#'+(i+1))+' '+sec(game.players[i].score)+'</span>'
 const rival=local===2?1:rank(game).find(i=>i!==me)
 $('score').innerHTML=line(me)+(rival!==undefined?line(rival):'')
 $('action').textContent=p.y>.18&&!p.cool?t('Fala','Pulse'):t('Skok','Jump')
 $('tips').textContent=p.out?t('Obserwujesz finał','Watching the final'):fin?t('Zostań na kanapie!','Stay on the sofa!'):game.t<6?(local===2?t('WASD + F    •    Strzałki + Enter','WASD + F    •    Arrows + Enter'):touch?t('Kółko do ruchu. Skocz i stuknij jeszcze raz.','Drag to move. Jump and tap again.'):t('WASD lub strzałki   •   Spacja skacze   •   Drugi raz w locie wywołuje falę','WASD or arrows   •   Space to jump   •   Again in the air to pulse')):game.move>.18?t('Korona zmienia miejsce!','The crown is moving!'):game.king===me?t('Trzymasz koronę! Seria ','You hold the crown! Streak ')+sec(p.chain):p.cool?t('Fala za ','Pulse in ')+sec(p.cool):t('Stań w środku złotego koła','Stand in the middle of the gold circle')
}
let last=performance.now()
function loop(time){
 // Limit expensive 3D work on uncapped monitors. The simulation always uses 60 Hz.
 if(time-last<14&&time>=last){requestAnimationFrame(loop);return}
 now=time;let dt=clamp((time-last)/1000,0,.25);last=time
 advance(dt)
 if(mode!=='menu'&&!finished&&!paused)hud()
 if(finished&&podium&&!$('box').hidden){
  podium.t+=dt
  view.render(podium,Math.min(.075,dt),'award',0,()=>{})
 }else if(!paused&&!finished&&!away){
  if(mode==='menu'){game.t+=dt;game.tilt=.023*Math.sin(game.t*1.35);game.nod=.015*Math.sin(game.t*1.28)}
  view.render(interpolate(game,clamp((time-arrival)/83,0,1)),Math.min(.09,dt),mode,me,mark)
  frames++
 }
 requestAnimationFrame(loop)
}
translate();write('edek.lang',lang)
try{
 view=await makeView($('canvas'));menu()
 view.render(game,0,'menu',0,mark)
 $('load').hidden=true;ready=true
 if(new URLSearchParams(location.search).get('gracze')==='2'&&!location.hash&&!state().connected)$('duet').click()
 last=performance.now();requestAnimationFrame(loop)
}catch(e){console.error(e);$('stitch').textContent=t('Sprawdź WebGL2 i odśwież stronę.','Check WebGL2 and reload.')}

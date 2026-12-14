import * as K from './kitchen.mjs'
import * as world from './view.js'
import * as fx from './sound.js'
const $=id=>document.getElementById(id)
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{}}
let lang=new URLSearchParams(location.search).get('lang')||store('edek.lang')||'pl'
lang=lang==='en'?'en':'pl'
let on=store('bistroSound')!=='0',level=K.clamp(Number(store('bistroStage'))||1,1,3),up=K.clamp(Number(store('bistroTool'))||0,0,2)
const t=(pl,en)=>lang==='en'?en:pl,word=o=>o?t(...o):''
const paceName=d=>[t('Łatwy','Easy'),t('Normalny','Normal'),t('Trudny','Hard')][d]
const bestKey=d=>d===1?'bistroTop':'babciaBest'+d
let difficulty=Number(store('babciaDifficulty')??1)
if(![0,1,2].includes(difficulty))difficulty=1
const secondsLabel=n=>String(n).replace('.',t(',','.'))+' s'
const phases={heat:['Smażenie','Cooking'],flip:['Przewróć!','Flip!'],get:['Zdejmij!','Lift!'],burn:['Wyczyść','Clean'],empty:['Patelnia','Pan']}
const names=[[],['Ciasto','Batter'],['Racuch','Pancake'],['Gofr','Waffle'],['Truskawki','Berries'],['Jabłka','Apples'],['Stolik 1','Table 1'],['Taca','Tray'],['Kompot','Juice'],['Stolik 2','Table 2']]
const guides=[[],['Weź ciasto z miski','Take batter from the bowl'],['Usmaż racuch na patelni','Pour batter into the pan'],['Wlej ciasto do gofrownicy','Fill the waffle iron'],['Dodaj truskawki','Add berries'],['Dodaj jabłka','Add apples'],['Podaj liskowi przy stoliku 1','Serve the fox at table 1'],['Odbierz z tacy','Pick up from tray'],['Dolej kompot wiśniowy','Add cherry juice'],['Podaj zajączkowi przy stoliku 2','Serve the bunny at table 2']]
const messages={
 full:['Masz już porcję','Hands full'],need:['Najpierw weź ciasto','Take batter first'],free:['Odłóż porcję na tacę','Leave your plate on the tray'],wait:['Jeszcze chwila…','A little longer…'],great:['Idealny obrót!','Perfect flip!'],turned:['Teraz druga strona','Now the other side'],cake:['Najpierw przygotuj danie','Cook the dish first'],already:['Już dodano','Already added'],wrong:['Sprawdź dodatki na bonie','Check the extras on the ticket'],share:['Tu możesz zostawić porcję dla zespołu','Leave food here for your team'],left:['Porcja czeka na tacy','Food is on the tray'],check:['Sprawdź bon i numer stolika','Check the ticket and table'],served:['Smacznego!','Enjoy!'],closer:['Podejdź do stanowiska','Move closer to a station'],clean:['Możesz smażyć','Pan cleaned'],cleared:['Ręce wolne','Hands free']
}
const P=window.EdekParty
let g=null,mode='home',online=false,loaded=false,lastSeq=0,local='solo',serial=0,netTime=0,prev=0,screen='',levelWon=false,newBest=false,announced=false,keyTime=0,wasMoving=false,stale=false
const keys=new Set(),lastInput=new Map(),isHost=()=>!online||P.state.me===P.state.host
const me=()=>g?.players.find(p=>p.id===local)
function label(id,str){const el=$(id);if(el.textContent!==str)el.textContent=str}
function song(){
 fx.options(on,lang)
 $('audio').innerHTML='<svg viewBox="0 0 24 24"><path d="M2 9h4l6-5v16l-6-5H2z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="'+(on?'M15 8q5 4 0 8M18 5q8 7 0 14':'M15 9l6 6M21 9l-6 6')+'"/></svg>'
 $('audio').ariaLabel=on?t('Wycisz','Mute'):t('Włącz dźwięk','Sound on')
}
function translate(){
 document.documentElement.lang=lang;store('edek.lang',lang)
 $('logo').src='logo-'+lang+'.svg';$('logo').alt=t('Restauracja Babci','Grandma’s Restaurant')
 document.title=$('logo').alt+' | Edek World'
 label('best',t('Rekord ','Best ')+(store(bestKey(difficulty))||0))
 const d=$('difficulty')
 d.hidden=mode!=='home'
 d.dataset.idx=difficulty;d.ariaLabel=t('Poziom trudności','Difficulty')+' · '+paceName(difficulty)
 d.innerHTML='<small>'+t('Poziom','Difficulty')+'</small>'+paceName(difficulty)
 if(g)label('pace',paceName(g.difficulty))
 label('lang',lang==='en'?'PL':'EN')
 label('solo',t('Graj solo','Play solo'));label('party',t('Zagraj online','Play online'));label('guide',t('Jak grać?','How to play'))
 label('clear',t('Usuń ×','Discard ×'));label('keys',t('1–9  •  WASD + spacja','1–9  •  WASD + space'))
 $('pause').ariaLabel=t('Pauza','Pause')
 song();if(screen)dialog(screen)
}
function btn(id,str,fn){
 const b=document.createElement('button');b.textContent=str;b.id=id;b.onclick=fn;$('paper').appendChild(b);return b
}
function dialog(type){
 screen=type;$('popup').hidden=!type
 $('popup').classList.toggle('team',online)
 if(!type)return
 const paper=$('paper')
 function title(str){paper.innerHTML='<h1 id="dialogTitle">'+str+'</h1>';paper.dataset.dialog=type;paper.scrollTop=0}
 function para(str){const p=document.createElement('p');p.textContent=str;paper.append(p)}
 const home=()=>btn('back',online?t('Wróć do pokoju','Back to room'):t('Menu','Menu'),exit)
 if(type==='difficulty'){
  title(t('Poziom trudności','Difficulty'))
  para(t('Czas na śniadanie solo i na obrót przed przypaleniem. Online decyduje gospodarz.','Solo breakfast time and time to flip before burning. The host chooses online.'))
  K.tempos.forEach((v,i)=>{
   const b=btn('pace'+i,paceName(i),()=>{
    difficulty=i;store('babciaDifficulty',i);dialog('');translate();$('difficulty').focus()
   })
   b.className='recipe';b.setAttribute('aria-pressed',String(i===difficulty))
   const detail=document.createElement('span')
   detail.textContent=secondsLabel(v.base)+'  ·  '+secondsLabel(v.react)
   b.append(detail)
  })
  btn('back',t('Wróć','Back'),()=>{dialog('');$('difficulty').focus()})
  $('pace'+difficulty).focus({preventScroll:true});return
 }
 if(type==='help'){
  title(t('Kuchnia Babci','Grandma’s kitchen'))
  para(t('Dotknij miski. Racuchy smaż po lewej, gofry piecz po prawej. Zielony napis to sygnał do przewrócenia, a potem do zdjęcia.','Tap the bowl. Make pancakes on the left and waffles on the right. Green means flip, then lift.'))
  para(t('Z bonu odczytaj owoce i kompot. Zanieś danie do wskazanego stolika. Dwie szybkie porcje dają 11 sekund szybszego biegu i 35 pkt premii za danie.','Check each ticket for fruit and juice. Deliver to the right table. Two quick orders give you 11 seconds of faster running and 35 extra points per dish.'))
  para(t('Dotknij stanowiska lub wskazówki u dołu. Klawisze 1–9 wybierają cel. WASD lub strzałki i spacja obsługują ruch i akcję. X zwalnia ręce. Przekazujcie dania przez tacę.','Tap a station or the hint below. Press 1–9 or move with WASD or arrows and interact with space. X clears your hands. Share dishes via the tray.'))
  btn('ok',t('Rozumiem','Got it'),()=>dialog(''));return
 }
 if(type==='choose'){
  title(t('Wybierz zmianę','Choose a shift'))
  para(t('Poziom','Difficulty')+' · '+paceName(difficulty))
  for(let i=1;i<=level;i++)btn('day'+i,[t('1 • Śniadanie','1 • Breakfast'),t('2 • Brunch','2 • Brunch'),t('3 • Uczta','3 • Feast')][i-1],()=>start(false,i))
  para(t('Ulepszenie kuchni','Kitchen upgrade'))
  tools();home();return
 }
 if(type==='pause'){
  title(t('Przerwa','Kitchen break'))
  para(paceName(g.difficulty)+'  •  '+t('Do końca zmiany','Shift remaining')+'  '+time())
  if(isHost()){btn('resume',t('Wracamy','Resume'),pause);home()}
  else para(t('Gospodarz wznowi zmianę.','The host can resume the shift.'))
  return
 }
 if(type==='offline'){
  title(t('Utracono połączenie','Connection lost'))
  para(t('Czekam na pokój…','Waiting for the room…'));btn('back',t('Menu','Menu'),()=>{P?.leave();reset()});return
 }
 if(type==='end'){
  title(levelWon?t('Wydano wszystkie porcje!','All orders served!'):t('Koniec zmiany','Shift over'))
  para((newBest?t('Nowy rekord! ','New best! '):t('Wynik ','Score '))+g.score+'   •   '+t('Rekord ','Best ')+store(bestKey(g.difficulty)))
  para(t('Porcje ','Served ')+g.done+'/'+g.goal+t('   •   Idealne ','   •   Perfect ')+g.perfect+t('   •   Przypalone ','   •   Burnt ')+g.burns)
  para(paceName(g.difficulty)+'  •  '+t('Najlepsza seria ','Best streak ')+g.topRun)
  if(online){
   const list=document.createElement('div');list.className='ledger'
   for(const p of g.players){
    const row=document.createElement('div'),chef=document.createElement('b'),count=document.createElement('span')
    chef.textContent=P.nameOf(p.id);count.textContent=p.flips+' ↻  ·  '+p.plates+' ✓'
    row.append(chef,count);list.append(row)
   }
   paper.append(list)
  }
  if(levelWon)para([null,t('Odblokowano brunch, podwójne owoce i termostat.','Brunch, mixed fruit and thermostat unlocked.'),t('Odblokowano ucztę i palnik turbo.','Feast and turbo burner unlocked.'),t('Mistrz kuchni Babci!','Grandma’s star chef!')][g.level])
  if(isHost()){
   if(levelWon&&g.level<3)btn('next',t('Następna zmiana','Next shift'),()=>start(online,g.level+1))
   btn('again',t('Rewanż','Rematch'),()=>start(online,g.level));home()
   if(level>1)tools()
  }else para(t('Gospodarz wybierze kolejną zmianę.','The host chooses the next shift.'))
 }
}
function tools(){
 if(level<2)return
 const cycle=()=>{up=(up+1)%level;store('bistroTool',up);dialog(screen)}
 btn('tool',[t('Zwykły palnik','Standard burner'),t('Termostat • ','Thermostat • ')+secondsLabel(K.tempos[g?.difficulty??difficulty].safe)+t(' na reakcję',' to react'),t('Turbo • 29% szybciej','Turbo • 29% faster')][up]+'  ↻',cycle)
}
function time(){const s=Math.ceil(Math.max(0,g.time-g.t));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function reset(){
 g=null;online=false;mode='home';local='solo';keys.clear()
 $('home').hidden=false
 $('shift').hidden=$('network').hidden=$('pause').hidden=true
 dialog('');fx.stop();fx.pause(false);translate()
}
function exit(){if(online&&P.returnToRoom())return;if(online)P.leave();reset()}
function enter(net,s){
 online=net;g=s;mode='play';local=online?P.state.me:'solo';serial=0;announced=false;newBest=false
 lastInput.clear();keys.clear();netTime=performance.now();stale=false;dialog('')
 $('difficulty').hidden=true;label('pace',paceName(s.difficulty));$('home').hidden=true;$('shift').hidden=false;$('network').hidden=true;$('pause').hidden=!isHost()
 fx.pause(false);fx.unlock();fx.say('hi')
}
function start(net,l=1){
 if(net&&(!P?.state.connected||P.state.host!==P.state.me||P.state.players.length<2))return
 const seed=crypto.getRandomValues(new Uint32Array(1))[0]
 enter(net,K.create(net?P.state.players:['solo'],l,seed,up,g?.difficulty??difficulty))
 if(net)broadcast()
}
function finish(){
 if(mode==='end')return
 mode='end';levelWon=g.done===g.goal;keys.clear();$('pause').hidden=true
 if(levelWon&&g.level>=level&&level<3){level++;up=level-1;store('bistroStage',level);store('bistroTool',up)}
 const key=bestKey(g.difficulty),best=Number(store(key)||0)
 newBest=g.score>best;store(key,Math.max(g.score,best))
 dialog('end');fx.sound(levelWon?'win':'ding')
 if(newBest)fx.say('record')
}
function pause(){
 if(!g||mode!=='play'||!isHost()||stale)return
 g.paused=!g.paused;keys.clear();fx.pause(g.paused);dialog(g.paused?'pause':'')
 if(online)broadcast()
}
function input(c){
 if(!g||!c||mode!=='play'||g.paused||stale||P?.isOpen)return
 if(isHost())K.command(g,me(),c)
 else P.send({k:'key',seed:g.seed,c})
}
function broadcast(){
 if(!online||!g||!isHost()||!P.state.connected)return
 const json=JSON.stringify(g,(_,v)=>typeof v==='number'&&!Number.isInteger(v)?Math.round(v*1000)/1000:v)
 if(json.length<6800)P.send({k:'game',v:JSON.parse(json)})
}
function valid(s,roster){
 return !!s&&Number.isInteger(s.seed)&&s.t>=0&&s.t<201&&[0,1,2].includes(s.difficulty)&&[1,2,3].includes(s.level)&&Number.isFinite(s.score)&&Array.isArray(s.players)&&s.players.length<=4&&s.players.some(p=>p?.id===P.state.me)&&s.players.every(p=>p&&roster.includes(p.id)&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.yaw)&&Number.isInteger(p.i)&&p.i>=0&&p.i<4)&&Array.isArray(s.pans)&&s.pans.length===2&&s.pans.every(q=>q&&[0,1,2].includes(q.stage)&&Number.isFinite(q.age))&&Array.isArray(s.orders)&&s.orders.length<=2&&s.orders.every(o=>o&&[1,2,3].includes(o.mask)&&Number.isInteger(o.no)&&[0,1].includes(o.table)&&typeof o.drink==='boolean'&&typeof o.waffle==='boolean')&&Array.isArray(s.times)&&s.times.length===2&&s.times.every(Number.isFinite)&&Array.isArray(s.dishes)&&s.dishes.length===2&&s.dishes.every(Number.isInteger)&&Array.isArray(s.events)&&s.events.every(e=>Array.isArray(e)&&typeof e[2]==='string')
}
function reconcile(){
 if(!online||!g)return
 const s=P.state
 if(!s.connected){if(!s.room){reset();return}stale=true;dialog('offline');return}
 if(s.game!=='restauracja')return
 if(isHost()){
  g.players=g.players.filter(p=>s.players.includes(p.id))
  for(const id of s.players)if(!g.players.find(p=>p.id===id))g.players.push(K.player(id,[0,1,2,3].find(i=>!g.players.some(p=>p.i===i))))
  if(stale){stale=false;dialog(g.end?'end':g.paused?'pause':'')}
  broadcast()
 }
 $('pause').hidden=!isHost()||g.end
}
window.addEventListener('edek:party',({detail:d})=>{
 if(!P||!d)return
 if(d.type==='state')return reconcile()
 if(d.type!=='message'||!d.payload||P.state.game!=='restauracja'||!P.state.connected||!P.state.players.includes(d.from))return
 const {from,payload:m}=d
 if(m.k==='key'&&online&&isHost()&&m.seed===g.seed&&from!==local&&Array.isArray(m.c)&&m.c.length<=3){
  const n=performance.now()
  if(n-(lastInput.get(from)||0)<16)return
  lastInput.set(from,n);K.command(g,g.players.find(p=>p.id===from),m.c)
 }
 if(m.k==='game'&&from===P.state.host&&from!==P.state.me&&valid(m.v,P.state.players)&&loaded){
  if(!online||m.v.seed!==g.seed){enter(true,m.v);P.resumeMatch?.(from)}
  else{
   const paused=g.paused;g=m.v
   if(stale||paused!==g.paused){fx.pause(g.paused);dialog(g.end?'end':g.paused?'pause':'');P.resumeMatch?.(from)}
  }
  netTime=performance.now();stale=false
  if(g.end)finish()
 }
})
window.EWMatch={get ready(){return loaded},start(){start(true,level)}}
const fruitSymbols=[
 '<svg class="fruit" viewBox="0 0 32 32"><path fill="#d92a35" d="M4 13Q4 5 16 7Q28 5 28 13C28 19 20 30 16 30S4 19 4 13Z"/><path fill="#368455" d="m16 6-7-5 1 5-7 3 10 1 3 5 3-5 10-1-8-4 3-4z"/><path stroke="#ffe096" stroke-width="2.1" stroke-linecap="round" d="m10 14 1 1m2 5 1 1m5-4 1 1m1-5 1 1m-6 10 .8.8"/></svg>',
 '<svg class="fruit" viewBox="0 0 32 32"><path fill="#87b434" stroke="#54872c" stroke-width="1.4" d="M16 10C-2 2 3 32 13 29Q16 28 19 29C29 32 34 2 16 10Z"/><path fill="none" stroke="#744128" stroke-width="2.5" d="M16 11Q16 6 13 2"/><path fill="#237a46" d="M16 7Q17 0 26 2Q24 9 16 7"/><path stroke="#fffacc" stroke-width="2" fill="none" stroke-linecap="round" d="M9 13Q7 17 10 21"/></svg>'
]
const tags=places(),nicks=[]
function places(){
 return K.places.map((a,i)=>{
  if(!i)return
  const b=document.createElement('button');b.className='tag';b.id='s'+i
  b.onclick=()=>input(['go',i]);$('hotspots').appendChild(b);return b
 })
}
const position=(b,x,y)=>{b.style.left=Math.round(x)+'px';b.style.top=Math.round(y)+'px'}
let beat=-1,foot=-1,sprint=false
function hud(){
 const p=me();if(!p)return
 const target=K.suggest(g,p)
 label('timer',time());label('counter',g.done+' / '+g.goal);label('score',g.score+t(' pkt',' pts'))
 $('clear').hidden=!p.hand
 if(!g.paused&&mode==='play'&&!announced&&g.pans.some(q=>q.stage===1&&q.age>.49)){announced=true;fx.say('look')}
 for(const [seq,id,s] of g.events)if(seq>serial){serial=seq;fx.sound(s)}
 if(!g.paused&&!g.end&&!stale){
  const high=K.rush(g),pulse=Math.floor(g.t*(3.74+.28*g.level)),stride=Math.floor(p.walk/.77)
  if(pulse!==beat&&g.t>1.31)fx.sound('polka/'+(pulse%128)+'/'+Number(high))
  if(stride!==foot&&p.walk>.34)fx.sound('step')
  if(high&&!sprint)fx.sound('combo')
  beat=pulse;foot=stride;sprint=high
 }
 const box=$('tickets')
 while(box.children.length>g.orders.length)box.lastChild.remove()
 for(const [j,o] of g.orders.entries()){
  let line=box.children[j]
  if(!line){line=document.createElement('div');line.className='ticket';line.innerHTML='<span></span><b></b><i></i>';box.append(line)}
  const [stamp,fruit,bar]=line.children
  line.dataset.table=o.table
  line.classList.toggle('live',K.ready(o,p.hand))
  if(fruit.dataset.id!==[o.no,o.mask,o.table,o.waffle,o.drink,lang,p.hand].join('/')){
   fruit.dataset.id=[o.no,o.mask,o.table,o.waffle,o.drink,lang,p.hand].join('/')
   stamp.textContent=t('STOLIK ','TABLE ')+(o.table?'2':'1')+'  •  '+String(o.no).padStart(2,'0')
   const cup='<svg viewBox="0 0 24 28" class="fruit"><path d="M4 5L6 25H18L20 5Z" fill="#b51337" stroke="#8c2c39" stroke-width="2"/><path d="M8 8L9 20" fill="none" stroke="#ff9d9a" stroke-width="2"/><path d="M14 13L16 2H23" fill="none" stroke="#dc821e" stroke-width="3"/></svg>'
   const checked=(img,flag)=>'<span class="foodIcon'+(K.match(o,p.hand)&&(p.hand&flag)?' done':'')+'">'+img+'</span>'
   fruit.innerHTML=(o.waffle?t('Gofr','Waffle'):t('Racuch','Pancake'))+(o.mask&1?checked(fruitSymbols[0],4):'')+(o.mask&2?checked(fruitSymbols[1],8):'')+(o.drink?checked(cup,64):'')
   line.title=(o.waffle?t('Gofr','Waffle'):t('Racuch','Pancake'))+(o.mask&1?t(' • truskawki',' • berries'):'')+(o.mask&2?t(' • jabłka',' • apples'):'')+(o.drink?t(' • kompot',' • juice'):'')
  }
  bar.style.transform='scaleX('+K.clamp(1-(g.t-o.since)/K.freshFor(g),0,1)+')'
 }
 const narrow=innerWidth/innerHeight<.95
 const little=innerHeight<540
 let guide=word(guides[target])
 $('rush').hidden=!(g.streak&&K.rush(g))
 if(!$('rush').hidden)label('rush',t('Seria ×','Combo ×')+g.streak+'  •  +35  •  '+Math.ceil(g.boost-g.t)+' s')
 for(let i=1;i<=9;i++){
  const b=tags[i],[,,x,z,h]=K.places[i]
  let name=word(names[i]),style='tag'+(i===target?' go':''),bar=''
  const customer=i===6||i===9,pan=i===2||i===3
  b.hidden=customer&&!g.orders.some(o=>K.servedAt(o)===i)
  if(b.hidden){b.className='tag';continue}
  if(customer)style+=' customer'
  if(pan){
   const q=g.pans[i-2],st=K.phase(g,q),dur=K.duration(g,q)
   name=st==='empty'?word(names[i]):word(phases[st]);if(st==='heat')name=t('Strona ','Side ')+q.stage
   if(st==='flip'||st==='get')style+=' ready'
   if(st==='burn')style+=' bad'
   if(q.stage&&st!=='burn'){
    style+=' busy'
    const k=st==='heat'?q.age/dur:1-(q.age-dur)/K.limit(g)
    bar='<i style="transform:scaleX('+K.clamp(k,0,1).toFixed(2)+')"></i>'
   }
   if(i===target&&st!=='empty')guide=st==='heat'?t('Poczekaj na zielony napis','Wait for the green label'):word(phases[st])
  }
  if(i===7&&g.tray)name=t('Odbierz','Pick up')
  const txt='<b>'+i+'</b><em>'+name+'</em>'+bar
  if(b.dataset.txt!==txt){b.innerHTML=txt;b.dataset.txt=txt;b.setAttribute('aria-label',name)}
  if(b.className!==style)b.className=style
  const [sx,sy]=world.project(x,h,z)
  let dx=0,dy=narrow?-23:-30
  if(pan){
   dx=(i===2?-1:1)*Math.min(innerWidth*(narrow?.101:.073),innerHeight*.149)
   dy=(narrow?-43:-22)
  }else if(customer){
   dy=narrow?38:Math.max(33,Math.min(52,innerHeight*.066))
  }else if(i===7||i===5)dy=narrow?26:31
  else if(i===1||i===8)dy=narrow?-14:-33
  if(online&&narrow&&i===7)dy=Math.max(dy,innerHeight*.5+116-sy)
  if(online&&narrow&&i===1)dy=Math.min(dy,innerHeight*.5-108-sy)
  const left=online&&!narrow&&Math.abs(sy+dy-innerHeight*.5)<92?114+b.offsetWidth/2:b.offsetWidth/2+5
  const upper=narrow?Math.min(184,innerHeight*.27):little?58:85
  position(b,K.clamp(sx+dx,left,innerWidth-b.offsetWidth/2-5),K.clamp(sy+dy,upper,innerHeight-(narrow?113:little?52:80)))
 }
 if(target===7&&p.hand)guide=g.tray?t('Zamień porcje na tacy','Swap dishes on the tray'):t('Odłóż na tacę','Leave on the tray')
 if(!target&&p.hand)guide=t('Brak wolnego miejsca. Użyj „Usuń ×”','No space left. Use Discard ×')
 label('hint',g.t<p.until&&messages[p.info]?word(messages[p.info]):guide)
 const r=$('reward'),age=g.t-g.last
 r.hidden=age<.32||age>1.3;if(!r.hidden){r.textContent='+'+g.award;position(r,...world.project((g.table?-1:1)*1.75,2.1+age*.64,3.54));r.style.opacity=String(Math.min(1,(1.3-age)*3))}

 $('avatars').hidden=!online
 if(online){
  for(const n of nicks)if(n)n.hidden=true
  const obstacles=tags.filter(Boolean).map(b=>[b.offsetLeft,b.offsetTop,b.offsetWidth,b.offsetHeight])
  const taken=[]
  for(const a of g.players){
   let n=nicks[a.i]
   if(!n){n=document.createElement('span');n.className='nick';$('avatars').append(n);nicks[a.i]=n}
   n.hidden=false;n.textContent=a.id===local?t('Ty','You'):(narrow?(a.i+1)+' · '+P.nameOf(a.id).trim().split(' ').pop().replace(/^(.{8}).{2,}$/u,'$1…'):P.nameOf(a.id))
   n.style.background=['#41ecff','#ff86a4','#fece44','#97f575'][a.i]
   const [cx,cy]=world.project(a.x,2.24,a.z)
   const [,base]=world.project(a.x,0,a.z)
   const w=n.offsetWidth,h=n.offsetHeight
   let nx=cx,ny=cy,min=Infinity
   // Leave the room controls, the pan and the other chefs' names readable.
   const besidePan=a.z<-1.13&&Math.abs(a.x)<2.06
   const candidates=besidePan?[base+14,base+35,base+55]:[cy,base+12,cy-22,base+34]
   for(const [j,y] of candidates.entries()){
    if(y<55||y>innerHeight-57)continue
    for(const delta of [0,22,-22,46,-46]){
     const away=y-innerHeight*.5, left=Math.abs(away)<86?(narrow?99:114):3
     const x=K.clamp(cx+delta,left+w/2,innerWidth-w/2-4)
     let cost=j*13+Math.abs(x-cx)*1.48
     for(const [u,v,width] of taken)if(Math.abs(x-u)<(width+w)/2+2&&Math.abs(y-v)<h+2)cost+=360
     for(const [bx,by,bw,bh] of obstacles)if(Math.abs(x-bx)<(w+bw)/2+2&&Math.abs(y-by)<(h+bh)/2+1)cost+=190
     if(cost<min){nx=x;ny=y;min=cost}
    }
   }
   const bx=Number(n.dataset.x||nx),by=Number(n.dataset.y||ny)
   if(Math.abs(nx-bx)<44&&Math.abs(ny-by)<34&&nx>120){nx=bx*.65+nx*.35;ny=by*.65+ny*.35}
   n.dataset.x=nx;n.dataset.y=ny;taken.push([nx,ny,w]);position(n,nx-w*.5,ny-h*.5)
   const side=Math.abs(cx-nx)>w*.5+9?Math.sign(cx-nx):0
   const offX=cx-nx-side*(w*.5+5),offY=(side?base-14:base+2)-ny
   const gap=Math.hypot(offX,offY)
   n.classList.toggle('joined',side!==0||ny>base+26)
   if(n.classList.contains('joined')){
    n.style.setProperty('--pin',side<0?'0%':side>0?'100%':'50%')
    n.style.setProperty('--trim',side?'0px':(h*.5-1)+'px')
    n.style.setProperty('--reach',gap+'px')
    n.style.setProperty('--angle',Math.atan2(offY,offX)+'rad')
   }
  }
 }
}
$('difficulty').onclick=()=>dialog('difficulty')
$('solo').onclick=()=>level>1?dialog('choose'):start(false)
$('party').onclick=()=>{if(P)P.open();else{$('network').hidden=false;label('network',t('Pokój niedostępny','Room offline'))}}
$('guide').onclick=()=>dialog('help')
$('audio').onclick=()=>{on=!on;store('bistroSound',Number(on));song();fx.unlock();fx.sound('tap')}
$('lang').onclick=()=>{lang=lang==='pl'?'en':'pl';let url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);translate()}
$('pause').onclick=pause;$('clear').onclick=()=>input(['clear'])
$('hint').onclick=()=>{if(me())input(['go',K.suggest(g,me())])}
$('kitchen').onpointerdown=e=>{if(e.isPrimary&&e.button===0)input(world.pick(e.clientX,e.clientY))}
window.addEventListener('pointerdown',fx.unlock,{capture:true,once:true})
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||P?.isOpen||e.repeat)return
 if(e.code==='Escape'){if(screen==='help'||screen==='choose'||screen==='difficulty')dialog('');else pause();return}
 if(mode!=='play'||screen)return
 const k=e.code;keys.add(k)
 if(k==='Space'){e.preventDefault();input(['use'])}
 if(k==='KeyX')input(['clear'])
 if(/^Digit[1-9]$/.test(k))input(['go',+k.slice(-1)])
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',()=>keys.clear())
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!online&&g&&!g.end&&!g.paused)pause()})
function keysTick(now){
 const held=(a,b)=>Number(keys.has(a)||keys.has(b))
 const x=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),z=held('KeyS','ArrowDown')-held('KeyW','ArrowUp')
 if(x||z||wasMoving){
  if(now>keyTime||!(x||z)){
   input(['walk',x,z]);keyTime=now+95;wasMoving=!!(x||z)
  }
 }
}
function tick(now){
 const dt=Math.min(.18,Math.max(0,(now-prev)/1000));prev=now
 if(g){
  if(mode==='play'&&!g.paused){
   keysTick(now)
   if(isHost()&&!stale){let rest=dt;while(rest>0){const step=Math.min(1/60,rest);K.advance(g,step);rest-=step}}
  }
  if(g.end&&mode!=='end'){finish();broadcast()}
  if(online&&!isHost()){
   const lost=now-netTime>2600
   $('network').hidden=!lost&&g.players.length>1
   label('network',lost?t('Łączenie…','Reconnecting…'):t('Grasz solo','Playing alone'))
   if(now-netTime>8500&&!stale){stale=true;dialog('offline')}
  }else if(online){
   $('network').hidden=g.players.length>1;label('network',t('Partner rozłączony. Możesz grać dalej.','Partner offline. You can keep playing.'))
  }
 }
 world.frame(g,dt,me());if(g)hud()
 requestAnimationFrame(tick)
}
setInterval(()=>{if(online&&isHost()&&(!g.end&&!g.paused||++lastSeq%9===0))broadcast()},80)
translate()
try{
 await world.init($('kitchen'));loaded=true;$('load').hidden=true;$('ui').hidden=false
 requestAnimationFrame(tick)
}catch(e){
 console.error(e);$('load').textContent=t('Nie udało się otworzyć kuchni. Odśwież stronę.','Unable to open the kitchen. Reload to try again.')
}
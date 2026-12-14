import {art,names,titleScreen,gauges,precision,rating,medal} from './workshop.js'
import {makeLab,paint} from './lab.js'
import {stages,poses,rest,pattern,simulate,score,valid,create,clamp} from './servo.mjs'
import {audio,halt,mute,say,translate,stopVoice,effect,captions} from './sound.js'
const $=q=>document.querySelector(q), ui=$('#ui'),modal=$('#modal'),canvas=$('#scene')
const party=window.EdekParty,state=()=>party?.state||{},lead=()=>state().me===state().host
const storage=(key,value)=>{try{if(value===undefined)return localStorage.getItem(key);localStorage.setItem(key,value)}catch{}}
const loc=new URL(location.href),l=loc.searchParams.get('lang')||storage('edek.lang')
let lang=l==='en'?'en':'pl',quiet=storage('f44.mute')==='1'
let progress
try{progress=JSON.parse(storage('f44.save')||'{}')}catch{}
if(!Array.isArray(progress?.best)||progress.best.length!==4)progress={best:[0,0,0,0],unlocked:0}
const t=(pl,en)=>lang==='pl'?pl:en
const now=()=>performance.now()
const arrows=['←','↑','→','↓']
const iconMap={
 speaker:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q6 7 0 14',
 silent:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',
 play:'M6 3l14 9L6 21z',online:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M3 12h18 M12 3q-8 9 0 18 8-9 0-18',
 pause:'M7 5h3v14H7z M15 5h3v14h-3z',next:'M5 12h14m-6-6 6 6-6 6',
 undo:'M9 5l-6 6 6 6m-6-6h10q7 0 7 9',loop:'M20 5v6h-6 M20 11a8 8 0 1 0-1 6',
 levels:'M4 5h16M4 12h16M4 19h16 M9 3v4m6 3v4m-6 3v4',bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
 help:'M9 8a3.3 3.3 0 1 1 5 3c-2 1-2 2-2 3M12 18v.1 M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0'
}
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+iconMap[n]+'"/></svg>'
const btn=(a,html,c='',label='',dis=false)=>'<button data-act="'+a+'" class="'+c+'" '+(dis?'disabled ':'')+(label?'aria-label="'+label+'" title="'+label+'"':'')+'>'+html+'</button>'
let tint=clamp(parseInt(storage('f44.paint')||'0',10)||0,0,progress.unlocked>=3?5:4),spinStart=0,paintedAt=-2000
let level=0,st=stages[level],seq=[],me='solo',players={},ids=[],match=0,net=false,lab=null
let mode='menu',time=0,block=false,pausedAt=0,live=0,start=0,lastBeat=-1,tickSound=-1,view=0,spin=0,zoom=1,demo=0,showAt=0,guide=-1,pulse=0,pulseNote='',best=false,wonNew=false
let changed=false,sendAt=0,lastNet=0,stamp=0,stored=false,trial=0,focus=0
let self=create(),cache=new Map()
self.paint=tint
const list=()=>ids.map(id=>players[id])
const name=id=>id==='solo'?t('Ty','You'):party.nameOf(id)
const clean=s=>String(s).replace(/[&<>"']/g,'')
function trajectory(p){
 const key=[level,seq,p.motor,p.arm,p.tune,p.code].join(':')
 if(!cache.has(key)){if(cache.size>120)cache.clear();cache.set(key,simulate(p,level,seq))}
 return cache.get(key)
}
function total(p){return score(p,trajectory(p))}
function truss(){
 const isMenu=mode==='menu'
 document.documentElement.lang=lang;document.body.dataset.mode=mode
 document.title=t('Fabryka Robotów','Robot Factory')+' | EDEK World'
 $('#controls').innerHTML=btn('language',lang==='pl'?'EN':'PL','',t('English','Polski'))+
 btn('sound',icon(quiet?'silent':'speaker'),'',quiet?t('Włącz dźwięk','Unmute'):t('Wycisz','Mute'))+
 (isMenu?'':btn('pause',icon(net?'help':'pause'),'',net?t('Pomoc','Help'):t('Pauza','Pause')))
}
const ribbon=(head,main,line='')=>'<section class="readout"><small>'+head+'</small><h2>'+main+'</h2>'+line+'</section>'
function tape(run=false){
 return '<div class="tape">'+seq.map((v,i)=>{
  const a=self.code[i],current=run?lastBeat:self.code.length
  return '<i data-move="'+v+'" class="'+(current===i?'now':a===undefined||run&&i>current?'':a===v?'ok':'err')+'">'+arrows[v]+'</i>'
 }).join('')+'</div>'
}
function draw(){
 truss()
 const lvl='0'+(level+1)+' / 04  ·  '+st[lang]
 const undo=btn('undo',icon('undo'),'secondary',t('Cofnij gest','Undo gesture'),!self.code.length)
 const motor=[t('Sprint','Sprint'),t('Siłowy','Torque'),t('Hybryda','Hybrid')][self.motor]
 const arm=[t('Krótkie','Short'),t('Długie','Long'),t('Węglowe','Carbon')][self.arm]
 const full=self.code.length===st.n
 const parts=(a,b,c)=>'<div class="part '+a+'"><small>'+b+'</small>'+btn(a,(a==='paint'?'':art(a==='eye'&&self.eye?'mono':a))+c+(a==='paint'?'':icon('loop')),'',b+' · '+(a==='paint'?t(...names[self.paint]):c))+'</div>'
 const run=mode==='run'
 let html=''
 if(mode==='menu'){
 html=titleScreen({btn,icon,t,paint,progress,tint})
 }else if(mode==='build'){
 html=ribbon(lvl,t('Dopasuj części i moc','Fit parts and set power'),gauges(st,t,self.arm))+
 '<div class="console build">'+parts('motor',t('Silnik','Motor'),motor)+parts('arm',t('Ramiona','Arms')+' '+[85,104,95][self.arm]+' cm',arm)+
 parts('eye',t('Głowica','Head'),self.eye?'Mono':'Duo')+parts('paint',t('Lakier','Paint'),'<i class="dot" style="color:'+paint[self.paint]+'">'+art('ink')+'</i>')+
 '<div class="part adjust"><label for="power">'+t('Moc','Power')+' <output>'+self.tune+'%</output></label><input id="power" type="range" min="10" max="100" step="1" value="'+self.tune+'"></div>'+
 precision(quality(),t)+btn('teach',t('Ucz gestów','Teach moves')+icon('next'),'go')+'</div>'
 }else if(mode==='teach'){
 html=ribbon(t('Program','Program')+'  '+self.code.length+' / '+seq.length+' · '+st[lang],full?(self.code.every((v,i)=>v===seq[i])?t('Program zgodny','Sequence matched'):t('Popraw czerwone gesty','Fix red moves')):showAt?t('Edek pokazuje gesty','Watch Edek’s moves'):t('Powtórz gesty po Edku','Copy Edek’s moves'),tape()+'<p>'+(full?(self.code.every((v,i)=>v===seq[i])?t('Wybierz „Zawody”','Select Compete'):t('Cofnij gest lub wybierz „Zawody”','Undo or select Compete')):showAt?t('Strzałka przerywa pokaz','Tap an arrow to take over'):t('Przesuń palcem lub wybierz strzałkę','Swipe or tap an arrow'))+'</p>')+
 '<div class="console learn">'+btn('back',icon('levels')+t('Montaż','Parts'),'secondary')+
 btn('show',icon('loop')+t('Pokaż','Show'),'secondary')+
 '<div class="keys">'+arrows.map((v,i)=>btn('g'+i,v,'g'+i,[t('Lewo','Left'),t('Góra','Up'),t('Prawo','Right'),t('Dół','Down')][i],full)).join('')+'</div>'+undo+
 (full?btn('launch',t('Zawody','Compete')+icon('play'),'go'):'')+'</div>'
 }else if(mode==='ready'){
 html=ribbon(lvl,t('Czekamy na pozostałych','Waiting for teammates'),'<p>'+list().filter(p=>p.phase==='ready').length+' / '+ids.length+'</p>')+'<div class="console">'+btn('edit',t('Zmień program','Edit sequence'))+'</div>'
 }else if(run){
 html=ribbon(lvl,'<span id="beatTitle">'+(live<0?t('Przygotuj się','Get ready'):t('Wciśnij impuls na zielonym polu','Pulse in the green zone'))+'</span>',tape(true))+
 '<div class="console run"><div class="part"><small id="response">'+t('Rytm','Rhythm')+'</small><div class="track"><div id="needle"></div></div></div>'+
 btn('pulse',icon('bolt')+t('Impuls','Pulse'),'go')+'<div class="fit"><strong id="score">0</strong></div></div>'
 }else if(mode==='result'){
 const mine=total(self),rank=ids.slice().sort((a,b)=>total(players[b])-total(players[a]))
 let got=mine>=st.pass,hit=self.hits.filter(v=>v>0).length
 html=ribbon(net?t('Wyniki zawodów','Standings'):lvl,net?rank.map(id=>clean(name(id))+' '+total(players[id])).join(' · '):got?t('Próba zaliczona','Trial passed'):t('Spróbuj ponownie','Try again'))+
 medal(got,quality(),hit,st.n)+'<div class="result'+(got?' success':'')+'"><strong>'+art('trophy')+mine+' / 1000  ·  '+(best?t('Nowy rekord!','New record!'):t('Rekord ','Best ')+progress.best[level])+'</strong><p>'+
 t('Gesty ','Moves ')+trajectory(self).rounds.filter(o=>o.exact).length+'/'+st.n+'  ·  '+t('Impulsy ','Pulses ')+hit+'/'+st.n+'  ·  '+t('Precyzja ','Precision ')+quality()+'%</p>'+
 (wonNew?'<p>'+reward()+'</p>':!got?'<p>'+tip()+'</p>':level===3?'<p>'+t('Gratulacje! To finał fabryki.','Congratulations! Factory complete.')+'</p>':'')+
 (net&&!lead()?'<p>'+t('Gospodarz wybiera rewanż lub powrót.','The host chooses a rematch or lobby.')+'</p>':btn('again',icon('loop')+t('Rewanż','Rematch'),'blue')+
 (got&&level<3&&(!net||list().every(p=>total(p)>=st.pass))?btn('next',t('Dalej','Next')+icon('next'),'go'):'')+
 btn('home',net?t('Pokój','Room'):t('Menu','Menu')))+'</div>'
 }
 ui.innerHTML=html;ui.dataset.phase=mode
 if(mode==='build')$('#power').style.setProperty('--level',self.tune+'%')
 if(mode==='build')$('#power').oninput=e=>{self.tune=+e.target.value;changed=true;$('output').textContent=self.tune+'%';rating(quality());e.target.style.setProperty('--level',self.tune+'%')}
}
function quality(){const a=trajectory(self);return Math.round(100*a.rounds.reduce((sum,z)=>sum+z.quality,0)/a.rounds.length)}
function reward(){return [t('Odblokowano etap „Daleki zasięg” i silnik hybrydowy.','Long reach and hybrid motor unlocked.'),t('Nowa próba z ładunkiem i ramiona węglowe.','Heavy lift and carbon arms unlocked.'),t('Odblokowano finał i lakier perłowy.','Final and pearl paint unlocked.'),t('Wszystkie próby ukończone.','All trials complete.')][level]}
function tip(){
 if(self.code.some((v,i)=>v!==seq[i]))return t('Powtórz sekwencję od lewej do prawej.','Copy the sequence from left to right.')
 if(quality()<70)return t('Dopasuj zasięg ramion i wypróbuj inny silnik.','Match the reach and try another motor.')
 return t('Podaj impuls, gdy kreska jest na środku zielonego pola.','Pulse when the line is in the middle of the green zone.')
}
function popup(kind){
 modal.dataset.kind=kind
 const levels=stages.map((s,i)=>btn('level'+i,'0'+(i+1)+'  '+s[lang]+'<small>'+(i>progress.unlocked?t('Blokada','Locked'):progress.best[i]+' / 1000')+'</small>','level','',i>progress.unlocked)).join('')
 const help='<p><b>1. '+t('Montaż','Assembly')+'</b> '+t('Dotknij silnika i ramion, aby je wymienić. Dobierz zasięg do celu. Suwakiem znajdź najwyższą precyzję. Przeciągnij robota, aby go obrócić.','Tap the motor and arms to switch parts. Match the reach. Slide the power control to improve precision. Drag to turn the robot.')+'</p>'+
 '<p><b>2. '+t('Nauka','Teaching')+'</b> '+t('Pokaż robotowi gesty w kolejności z taśmy. Użyj strzałek lub przeciągnij palcem po ekranie. Gest w dół oznacza ukłon. Cofnij pomyłkę.','Teach the moves on the strip with arrows or swipes. Down means bow. Undo mistakes.')+'</p>'+
 '<p><b>3. '+t('Zawody','Competition')+'</b> '+t('Robot odtwarza program. W każdym takcie naciśnij Impuls lub spację, gdy kreska jest na zielonym polu. Za gesty zdobędziesz do 390 punktów, za precyzję do 410, za rytm do 200.','The robot plays its routine. Press Pulse or Space once per beat in the green zone. Earn up to 390 for moves, 410 for precision and 200 for rhythm.')+'</p>'+
 '<small>'+t('M silnik · R ramiona · K kolor · Enter dalej · Esc pauza','M motor · R arms · C colour · Enter next · Esc pause')+'</small><p>'+t('Nowe części i etapy zdobywasz po osiągnięciu celu.','Reach the target to unlock new parts and trials.')+'</p>'
 modal.innerHTML='<h2>'+(kind==='levels'?t('Wybierz próbę','Select a trial'):kind==='pause'?t('Pauza','Paused'):t('Jak grać','How to play'))+'</h2>'+(kind==='levels'?levels:help)+
 btn('close',kind==='pause'?t('Wznów','Resume'):t('Zamknij','Close'),'go')+(kind==='pause'?btn('home','Menu'):'')
 if(!modal.open)modal.showModal()
 if(!net&&mode!=='menu'&&!block){block=true;pausedAt=now();halt(true)}
}
function close(){
 modal.close();modal.replaceChildren()
 if(block){const off=now()-pausedAt;start+=off;if(showAt)showAt+=off;view+=off;block=false;halt(false)}
}
modal.oncancel=e=>{e.preventDefault();close()}

function begin(lv,online=false,seed=crypto.getRandomValues(new Uint32Array(1))[0],group=null){
 close();stopVoice();net=online;me=net?state().me:'solo'
 level=lv;st=stages[level];seq=pattern(seed,level);match=seed
 ids=group||[me];players=Object.create(null)
 ids.forEach((id,i)=>players[id]=create(i));self=players[me]
 if(!net)self.paint=tint
 spinStart=0
 cache.clear();start=0;lastBeat=-1;live=0;showAt=0;spin=0;zoom=1;view=now();mode='build';wonNew=best=stored=false
 stamp=0;trial++;lastNet=0;changed=true;guide=-1;draw();effect('bolt')
 if(net&&lead())broadcast()
}
function run(offset=-1400){
 mode='run';start=now()-offset;lastBeat=-1;tickSound=-1;pulse=0;pulseNote='';live=offset
 for(const p of list())p.phase='run'
 showAt=0;guide=-1;draw();stopVoice()
}
function end(){
 if(stored)return
 ui.classList.remove('strike','green');mode='result';self.phase='result';stored=true
 let mine=total(self);best=mine>progress.best[level]
 progress.best[level]=Math.max(progress.best[level],mine)
 if(mine>=st.pass&&progress.unlocked===level){progress.unlocked=level+1;wonNew=true}
 storage('f44.save',JSON.stringify(progress))
 draw();effect(mine>=st.pass?'win':'no')
 if(best)say('record',lang)
 if(net&&lead())broadcast()
}
function home(){
 close();stopVoice();if(net){if(lead()&&party.returnToRoom())return;party.open();return}
 mode='menu';self=create();self.paint=tint;spinStart=0;spin=0;zoom=1;showAt=0;draw()
}
function playDemo(){
 showAt=now()+550;demo=-1;guide=-1;say('look',lang)
}
function move(n){
 if(mode!=='teach'||self.code.length>=st.n)return
 showAt=0;guide=-1;stopVoice()
 const good=seq[self.code.length]===n
 self.code.push(n);effect(good?'gesture':'no',n);view=now();changed=true;draw()
}
function handlePulse(){
 const ms=now()-start,i=Math.floor(ms/st.beat)
 if(i<0||i>=st.n||self.hits[i]!==undefined)return
 while(self.hits.length<i)self.hits.push(0)
 const err=Math.abs(ms/st.beat-i-.57),strength=Math.round(100*clamp(1-err/.245))
 self.hits.push(strength);pulse=now();changed=true
 pulseNote=strength>85?t('Idealnie!','Perfect!'):strength>0?'+'+strength+'%':t('Poza rytmem','Off beat')
 effect(strength>0?'yes':'no')
}
function act(a){
 audio()
 if(a==='sound'){quiet=!quiet;mute(quiet);storage('f44.mute',quiet?'1':'0');truss();effect('tap');return}
 if(a==='language'){
  lang=lang==='pl'?'en':'pl';storage('edek.lang',lang);const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);draw();translate(lang)
  if(!net&&mode==='menu'&&!state().connected)location.reload()
  return
 }
 if(a==='pulse'){if(mode==='run')handlePulse();return}
 if(a[0]==='g'){move(+a[1]);return}
 effect('tap')
 if(mode==='menu'&&a.startsWith('tint')){
  const index=Number(a.slice(4))
  if(!Number.isInteger(index)||index<0||index>(progress.unlocked>=3?5:4))return
  tint=self.paint=index;storage('f44.paint',String(tint));paintedAt=now()
  document.querySelectorAll('.swatch').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===tint)))
  effect('gesture',index%4);return
 }
 if(a==='turn'&&mode==='menu'){spinStart=now();spin=0;effect('bolt');return}
 if(a==='solo'){if(!progress.unlocked)begin(0);else popup('levels');return}
 if(a.startsWith('level')){const i=+a.slice(5);if(i<=progress.unlocked&&i<4)begin(i);return}
 if(a==='online'){party?.open();return}
 if(a==='pause'||a==='help'){popup(a==='pause'&&!net?'pause':'help');return}
 if(a==='close'){close();return}
 if(a==='home'){home();return}
 if(a==='again'||a==='next'){
  if(!net||lead())begin(a==='next'?level+1:level,net,undefined,net?[...state().players]:null)
  return
 }
 const unlock=net?level:progress.unlocked
 if(a==='motor'){self.motor=(self.motor+1)%(unlock>=1?3:2);effect('bolt')}
 if(a==='arm'){self.arm=(self.arm+1)%(unlock>=2?3:2);effect('bolt')}
 if(a==='eye'){self.eye=1-self.eye;effect('bolt')}
 if(a==='paint'){
  self.paint=(self.paint+1)%(unlock>=3?6:5);paintedAt=now()
  if(!net){tint=self.paint;storage('f44.paint',String(tint))}
 }
 if(a==='teach'){self.phase=mode='teach';spin=0;zoom=1;playDemo()}
 if(a==='show')playDemo()
 if(a==='undo'){self.code.pop();guide=-1;showAt=0;view=now()}
 if(a==='back'){self.phase=mode='build';self.code=[];showAt=0;stopVoice();view=now()}
 if(a==='edit'&&mode==='ready')self.phase=mode='teach'
 if(a==='launch'&&mode==='teach'&&self.code.length===st.n){
  if(!net){run();return}
  self.phase=mode='ready';showAt=0;guide=-1
 }
 changed=true;draw()
 if(mode==='build'&&['paint','arm','eye','motor'].includes(a)){
  const b=ui.querySelector('[data-act="'+a+'"]')
  b?.classList.add('installed')
 }
}
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('[data-act]')
 if(e.pointerType==='touch'&&b&&!b.disabled&&/^g[0-3]$/.test(b.dataset.act)){
  e.preventDefault();act(b.dataset.act)
 }
})
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return
 if((e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents)&&/^g[0-3]$/.test(b.dataset.act))return
 act(b.dataset.act)
})
document.addEventListener('pointerdown',audio,{once:true})
document.addEventListener('keydown',e=>{
 if(e.repeat||e.target.getRootNode()!==document||document.activeElement?.shadowRoot?.querySelector('dialog[open]'))return
 if(e.key==='Escape'){if(!modal.open&&mode!=='menu')act('pause');return}
 if(modal.open)return
 if(e.key===' '&&mode==='run'){e.preventDefault();act('pulse');return}
 if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){
  const a=({menu:'solo',build:'teach',teach:self.code.length===st.n?'launch':'show',result:'again'})[mode]
  if(a){e.preventDefault();act(a)}
 }
 const n=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].indexOf(e.key)
 if(mode==='teach'&&n>=0){e.preventDefault();move(n)}
 if(mode==='teach'&&e.key==='Backspace'){e.preventDefault();act('undo')}
 if(mode==='build'){
  const a=({m:'motor',r:'arm',h:'eye',k:'paint',c:'paint'})[e.key.toLowerCase()]
  if(a)act(a)
  if(n>=0&&e.target.tagName!=='INPUT'){e.preventDefault();const p=$('#power');p.value=self.tune+([0,3].includes(n)?-5:5);p.dispatchEvent(new Event('input'))}
 }
})
let drag
canvas.onpointerdown=e=>{
 if(mode==='run'){act('pulse');return}
 canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,spin]
}
canvas.onpointermove=e=>{if(drag&&['menu','build','result'].includes(mode)){spinStart=0;spin=drag[2]+(e.clientX-drag[0])*.012}}
canvas.onpointercancel=()=>drag=null
canvas.onpointerup=e=>{
 if(!drag)return
 const x=e.clientX-drag[0],y=e.clientY-drag[1];drag=null
 if(mode==='menu'&&Math.hypot(x,y)<9)act('turn')
 if(mode==='teach'&&Math.hypot(x,y)>19)move(Math.abs(x)>Math.abs(y)?x>0?2:0:y>0?3:1)
}
canvas.onwheel=e=>{if(!net&&['menu','build'].includes(mode)){e.preventDefault();zoom=clamp(zoom-e.deltaY*.00074,.82,1.48)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!net&&mode!=='menu'&&mode!=='result'&&!modal.open)popup('pause')})
// Host keeps the roster and shared clock. Guests can only change their own settings and pulse input.
const pack=p=>({motor:p.motor,arm:p.arm,tune:p.tune,paint:p.paint,eye:p.eye,code:p.code.slice(),hits:p.hits.slice(),phase:p.phase})
function broadcast(){
 if(!net||!lead()||!state().connected)return
 party.send({f44:1,match,serial:++stamp,level,ids,all:list().map(pack),stage:mode==='result'?2:mode==='run'?1:0,elapsed:start?Math.round(now()-start):0})
 lastNet=now();changed=false
}
function receive(from,m){
 const s=state()
 if(!lab||!m||!s.connected||!s.players.includes(from)||from===s.me||!Number.isInteger(m.match))return
 if(m.f44===1&&from===s.host&&!lead()){
  if(!Number.isInteger(m.level)||!stages[m.level]||!Array.isArray(m.ids)||!m.ids.includes(s.me)||m.ids.length>5||new Set(m.ids).size!==m.ids.length||m.ids.some(id=>!s.players.includes(id)))return
  if(!Array.isArray(m.all)||m.all.length!==m.ids.length||!m.all.every(p=>valid(p,stages[m.level]))||![0,1,2].includes(m.stage)||!Number.isInteger(m.serial)||!Number.isFinite(m.elapsed))return
  if(m.stage&&m.all.some(p=>p.code.length!==stages[m.level].n))return
  const fresh=!net||m.match!==match
  if(fresh)begin(m.level,true,m.match,m.ids)
  if(m.serial<stamp||m.level!==level)return
  stamp=m.serial;ids=m.ids
  for(let i=0;i<ids.length;i++)if(ids[i]!==me||fresh||m.stage===2)players[ids[i]]=pack(m.all[i])
  self=players[me]
  if(m.stage===1&&mode!=='result'){
   if(mode!=='run'){self.code=m.all[ids.indexOf(me)].code;run(m.elapsed)}
   else if(Math.abs(now()-start-m.elapsed)>130)start=now()-m.elapsed
  }
  if(m.stage===2)end()
  if(mode==='ready')draw()
 }else if(m.f44===2&&net&&lead()&&m.match===match&&ids.includes(from)&&valid(m.p,st)){
  let q=players[from]
  if(mode==='run'){
   const allowed=Math.max(0,Math.floor((now()-start+200)/st.beat)+1)
   if(m.p.hits.length<=allowed&&m.p.hits.length>=q.hits.length&&q.hits.every((a,k)=>a===m.p.hits[k]))q.hits=m.p.hits.slice()
  }else if(mode!=='result'&&['build','teach','ready'].includes(m.p.phase)&&!m.p.hits.length&&m.p.motor<=(level?2:1)&&m.p.arm<=(level>=2?2:1)&&m.p.paint<=(level>=3?5:4)){
   players[from]=pack(m.p)
  }
  changed=true;if(mode==='ready')draw()
 }
}
window.addEventListener('edek:party',({detail:d})=>{
 if(d.type==='message')receive(d.from,d.payload)
 if(d.type==='state'&&net){
  const s=d.state
  if(!s.room||s.game!=='fabryka-robotow'){net=false;home();return}
  if(!s.connected)return
  if(s.players.length<2){net=false;home();return}
  if(lead()){
   stamp+=3
   ids=ids.filter(id=>s.players.includes(id))
   if(mode!=='run'&&mode!=='result')for(const id of s.players)if(!ids.includes(id)){players[id]=create(ids.length);ids.push(id)}
   broadcast()
  }
  if(mode==='ready'||mode==='result')draw()
 }
})
window.EWMatch={get ready(){return !!lab},start(){
 if(!lead()||state().players.length<2||state().players.length>5)return
 begin(0,true,undefined,[...state().players])
}}
function network(ms){
 if(!net||!state().connected)return
 if(lead()){
  if(mode==='ready'&&list().every(p=>p.phase==='ready')){run();broadcast()}
  else if(ms-lastNet>(changed?85:mode==='result'?1100:350))broadcast()
 }else if(changed&&ms-sendAt>=77){
  if(party.send({f44:2,match,p:pack(self)})){sendAt=ms;changed=false}
 }
}
setInterval(()=>network(now()),45)
function update(ms){
 if(mode==='teach'&&showAt){
  const i=Math.floor((ms-showAt)/895)
  if(i>=seq.length){showAt=0;guide=-1}
  else if(i>=0&&demo!==i){demo=i;guide=seq[i];effect('gesture',guide);document.querySelectorAll('.tape i').forEach((el,k)=>el.classList.toggle('now',k===i))}
  if(!showAt)draw()
 }
 if(mode!=='run')return
 live=ms-start
 const i=Math.floor(live/st.beat),part=live/st.beat-i
 if(i>=st.n){if((!net||lead())&&live>=st.n*st.beat+(net?600:100))end();return}
 if(i!==lastBeat){

  if(i>=0)effect('gesture',self.code[i])
  lastBeat=i;draw()
 }
 if(i>=0&&i!==tickSound&&part>=.44){tickSound=i;effect('beat')}
 const needle=$('#needle')
 if(needle){
  ui.classList.toggle('green',i>=0&&part>=.44&&part<.70&&self.hits[i]===undefined)
  ui.classList.toggle('strike',i>=0&&ms-pulse<360&&self.hits[i]>0)
  needle.style.left=(i<0?0:part*99)+'%';needle.className=self.hits[i]!==undefined?'hit':''
  $('#response').textContent=i<0?'3 · 2 · 1'.slice(0,1+4*Math.floor(clamp((live+1400)/1400,0,.99)*3)):ms-pulse<480?pulseNote:t('Takt ','Beat ')+(i+1)+' / '+st.n
  $('#score').textContent=score(self,trajectory(self),Math.max(0,i+(part>.57)))
 }
}
function visual(p,id,i,ms){
 let q,direct=false,flash=0,detail=''
 if(mode==='menu'){const n=[0,1,2,3][Math.floor(time/2.1)%4];q=[...poses[n],n]}
 else if(p.phase==='run'||mode==='result'){
  if(mode==='result')q=[...poses[1],1]
  else if(live>=0){
   const sim=trajectory(p),f=clamp(Math.floor(live/st.beat*sim.ticks),0,sim.frames.length-1)
   q=sim.frames[f];direct=true;flash=clamp(1-(live%st.beat)/258)
  }
  detail=mode==='result'?total(p):score(p,trajectory(p),Math.max(0,lastBeat+(live%st.beat/st.beat>.57)))
 }else if(p.phase==='build'){
  const sim=trajectory(p),u=ms-view,j=Math.floor(u/1740)%st.n
  const f=clamp(Math.floor((u%1740)*.12),0,sim.ticks-1)
  q=sim.frames[j*sim.ticks+f];detail=[85,104,95][p.arm]+' cm'
 }else{
  const k=p.code.at(-1)
  if(k!==undefined)q=[...poses[k],k]
  detail=p.phase==='ready'?'✓':p.code.length+'/'+st.n
 }
 if(id===me&&ms-paintedAt<450)flash+=clamp(1-(ms-paintedAt)/450)
 if(mode==="run"&&id===me&&ms-pulse<360)flash+=clamp(1-(ms-pulse)/360)
 return {...p,q,direct,hit:id===me?ms-pulse<360:p.hits?.[lastBeat]>0,mass:mode==="menu"?0:st.mass,flash,name:net?(id===me?t('Ty','You'):name(id)):'',detail,self:id===me}
}
let last=now(),frames=0
function animate(ms){
 requestAnimationFrame(animate)
 if(frames>0&&ms-last<14)return
 const dt=clamp((ms-last)/1000,0,.09);last=ms
 if(block)return
 time+=dt;update(ms)
 if(spinStart&&mode==='menu'){
  const u=clamp((ms-spinStart)/1050)
  spin=Math.PI*(1-Math.cos(Math.PI*u))
  if(u===1){spinStart=0;spin=0}
 }
 const roster=mode==='menu'?[visual(self,me,0,ms)]:ids.map((id,i)=>visual(players[id],id,i,ms))
 lab.frame({time,dt,players:roster,mode,mentor:mode==='menu'?2:mode==='teach'?guide:mode==='run'?seq[lastBeat]:mode==='result'?1:-1,spin,zoom,clock:live/1000,inspect:focus})
 frames++
}
mute(quiet)
storage('edek.lang',lang)
$('#loader').textContent=t('Uruchamiam stanowisko','Starting workbench')+' 44'
try{
 await captions()
 lab=await makeLab(canvas)
 draw();animate(now());$('#loading').hidden=true
 if(['127.0.0.1','localhost'].includes(location.hostname)&&loc.searchParams.has('qa')){
  window.lab44={get status(){return {mode,level,seq,me,ids,net,live,st,players,match,frames,stats:lab.stats(),best:progress,block,score:ids.map(id=>total(players[id]))}},inspect(n){focus=n;$('#ui').hidden=!!n;$('header').hidden=!!n}}
 }
}catch(e){
 console.error(e);lab=null
 $('#loader').textContent=t('Nie udało się uruchomić WebGL2.','Could not start WebGL2.')
 $('#loading').appendChild(Object.assign(document.createElement('button'),{textContent:t('Ponów','Retry'),onclick:()=>location.reload()}))
}

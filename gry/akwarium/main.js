import {makeView} from './reef.js?v=c7ed3c9d48'
import {boot,player,mission,act,step,eco,distance,clamp,speciesOrder,unlockAt,unlocked,fishCount} from './ocean.js?v=383845a81c'
import {art} from './art.js?v=43181809e4'
import {fishName,fishNote,lesson,plants,suggest} from './guide.js?v=c6dffb3c2c'
const $=id=>document.getElementById(id)
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem('aq43.'+k);localStorage.setItem('aq43.'+k,v)}catch{}}
let en=(new URLSearchParams(location.search).get('lang')||store('lang')||'pl')==='en'
const t=(a,b)=>en?b:a,txt=(id,s)=>{if($(id).textContent!==String(s))$(id).textContent=s}
const party=()=>window.EdekParty,room=()=>party()?.state,host=()=>!net||room()?.me===room()?.host
let view,g=boot(43),menu=true,net=false,ready=false,paused=false,mode='',cursor=null,tool=0,keys=new Set(),me='solo',serial=0
let muted=store('mute')==='1',voice=null,music=new Audio('reef.mp3'),playing=false,vo='',toastId,saveTime=0
let p=player(g,me),score=Number(store('record'))||0,waiting=false
const paths={
 solo:'M6 17c0-7 12-7 12 0v3H6z M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 online:'M3 19v-2c0-6 12-6 12 0v2z M12 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M16 4q6 3 0 6 M17 13q5 0 5 6h-4',
 sound:'M3 10h4l5-5v14l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
 silent:'M3 10h4l5-5v14l-5-5H3z M16 9l6 6m-6 0 6-6',
 pause:'M8 5v14 M16 5v14',
 up:'M3 20q3-3 6 0t6 0t6 0 M12 15V3L6 9m6-6 6 6',
 sonar:'M14 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0 M7 7q-5 5 0 10 M17 7q5 5 0 10 M4 4q-8 8 0 16 M20 4q8 8 0 16'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
const button=(id,k,name,only=false)=>{let b=$(id);b.innerHTML=icon(k)+(only?'':name);b.setAttribute('aria-label',name);b.title=name}
function soundUI(){button('audio',muted?'silent':'sound',muted?t('Włącz dźwięk','Unmute'):t('Wycisz','Mute'),true)}
music.loop=true;music.volume=.42
function playMusic(){if(!muted&&!paused){music.play().catch(()=>{});playing=true}}
function fx(file){if(!muted&&!paused){let a=new Audio(file+'.mp3');a.volume=.64;a.play().catch(()=>{})}}
const quotes={look:['Patrz uważnie!','Look closely!'],hit:['Brawo! Jak blisko!','Wow! So close!'],record:['Mamy nowy rekord!','A new record!']}
function say(k){
 voice?.pause();vo=k
 let a=voice=new Audio(t('pl-','en-')+k+'.mp3')
 a.volume=.85
 let label=t(...quotes[k]);txt('caption',label);$('caption').hidden=false
 const stop=()=>{if(voice===a){$('caption').hidden=true;vo=''}}
 const retry=()=>{if(voice===a){txt('caption',label+'  ↻');setTimeout(stop,6500)}}
 a.onended=stop;a.onerror=retry
 if(!muted&&!paused)a.play().catch(retry)
 else setTimeout(stop,2400)
}
$('caption').onclick=()=>vo&&say(vo)
$('audio').onclick=()=>{
 muted=!muted;store('mute',+muted);soundUI()
 if(muted){music.pause();voice?.pause()}else{playMusic();if(vo)say(vo)}
}
function note(msg){if(!msg)return;txt('toast',msg);$('toast').hidden=false;clearTimeout(toastId);toastId=setTimeout(()=>$('toast').hidden=true,2400)}
const labels=()=>[t('Trawa','Grass'),t('Róża','Rose'),t('Listki','Kelp'),t('Koral','Coral'),t('Ryby','Fish'),t('Ryby','Fish'),t('Ryby','Fish'),t('Usuń','Erase')]
let species=0,lessonIndex=0,preview=0,hint=null,hintKey='',lastGoal='',choiceKey=''
const titleOf=v=>fishName(v,t)
const artLabel=(id,sym,label)=>{$(id).innerHTML=art(sym)+'<span>'+label+'</span>';$(id).ariaLabel=label;$(id).title=label}
function words(){
 document.documentElement.lang=t('pl','en');store('lang',t('pl','en'))
 try{localStorage.setItem('edek.lang',t('pl','en'))}catch{}
 const title=t('Akwarium','Aquarium');$('load').querySelector('strong').textContent=title.toUpperCase();$('ocean').ariaLabel=title+' 3D';document.title=title+' • EDEK World';document.querySelector('h1').textContent=title
 txt('lang',t('EN','PL'));soundUI()
 txt('slogan',t('Symulator podwodnego ogrodu','Underwater garden simulator'))
 button('solo','solo',t('Graj solo','Play solo'));button('online','online',t('Zagraj online','Play online'))
 txt('restore',t('Wróć do rafy','Resume reef'))
 $('restore').hidden=!store('garden')
 txt('best',score?t('Rekord ','Best ')+score:t('1 gracz lub 2 do 5 online','1 player or 2 to 5 online'))
 artLabel('dive','mask',t('Nurkuj','Dive'));artLabel('pulse','sonar','Sonar')
 artLabel('atlas',3,t('Atlas ryb','Fish guide'));artLabel('info','book',t('Jak grać','How to play'))
 $('oIcon').innerHTML=art('oxygen');$('pIcon').innerHTML=art('shell')
 $('dismiss').ariaLabel=t('Zamknij','Close')
 button('return','up',t('Ogród','Garden'));button('pause','pause',t('Pauza','Pause'),true)
 $('rise').ariaLabel=t('W górę','Ascend');$('sink').ariaLabel=t('W dół','Descend')
 $('info').ariaLabel=t('Jak grać','How to play')
 palette()
}
$('lang').onclick=()=>{
 en=!en
 let u=new URL(location.href);u.searchParams.set('lang',t('pl','en'));history.replaceState(null,'',u)
 words();if(vo)say(vo)
 if(menu&&!room()?.connected)location.reload()
}
function items(){
 let n=Math.min(2,g.stage)
 return [0,...(n?[1]:[]),...(n===2?[2]:[]),...(n?[3]:[]),g.free?4:4+n,7]
}
const isFish=k=>k>=4&&k<=6
function palette(){
 $('palette').replaceChildren()
 for(let n of items()){
  let b=document.createElement('button');b.dataset.k=n;b.classList.toggle('sel',tool===n)
  b.setAttribute('aria-pressed',String(tool===n))
  const sym=isFish(n)?species:n===7?'spade':plants[n]
  const label=labels()[n]
  b.innerHTML=art(sym)+'<span>'+label+'</span>'
  if(isFish(n)){
   b.classList.add('species')
   b.title=t('Wybierz gatunek','Choose a species')+' · '+titleOf(species)
   b.ariaLabel=b.title
  }
  b.onclick=()=>{select(n);if(isFish(n))atlas(species);else fx('germ')}
  $('palette').append(b)
 }
}
function select(n){
 if(!items().includes(n))return
 tool=n
 palette();if(cursor)cursor.k=n
}
function recommend(){
 let a=mission(g),n=Math.min(g.stage,2)
 if(a==='plant'||a==='air')select(n)
 if(a==='home')select(suggest(g,n)?.kind??n)
 if(a==='reef')select(3)
 if(a==='school')select(n+4)
}
function choose(v){
 if(!unlocked(g,v))return
 species=v
 if(!menu&&!p.d&&(g.free||mission(g)==='school'))select(g.free?4:4+g.stage)
 else palette()
 renderUI()
 fx('germ')
}
function schoolBar(){
 const key=[tool,g.free,g.stage,en,species,mission(g),p.d].join()
 if(key===choiceKey)return
 choiceKey=key
 const box=$('choices')
 box.hidden=p.d||(g.free?!isFish(tool):mission(g)!=='school')
 box.replaceChildren()
 if(box.hidden)return
 const open=document.createElement('button')
 open.id='browse'
 open.innerHTML='<span>'+t('Atlas ryb','Fish guide')+'</span><b>'+titleOf(species)+' ›</b>'
 open.onclick=()=>atlas(species)
 box.append(open)
 for(const i of speciesOrder.filter(v=>unlocked(g,v))){
  const b=document.createElement('button')
  b.dataset.fish=i;b.innerHTML=art(i)
  b.ariaLabel=b.title=titleOf(i);b.setAttribute('aria-pressed',String(i===species))
  b.onclick=()=>choose(i);box.append(b)
 }
}
function error(k){
 let m={
  outside:t('Wskaż piasek w środku akwarium','Aim at the sand inside the tank'),
  space:t('Zostaw trochę miejsca na wzrost','Leave some room to grow'),
  erase:t('Dotknij rośliny lub korala','Tap a plant or coral'),
  other:t('Najpierw odwiedź ławicę pod wodą','Visit the school underwater first'),
  near:t('Połóż bliżej rośliny','Move closer to the plant')+' • '+labels()[Math.min(tool-4,2)],
  shelter:t('Ryby potrzebują korala obok rośliny','Keep coral near the plant'),
  more:t('Posadź więcej roślin dla tlenu','Plant more to add oxygen'),
  apart:t('Wybierz miejsce dalej od innej ławicy','Choose a spot away from other schools'),
  full:t('Brak miejsca w akwarium','Aquarium full'),
  first:t('Najpierw przygotuj ogród','Prepare the garden first'),
  closer:t('Podpłyń bliżej złotej muszli','Swim closer to the golden shell'),
  wait:t('Poczekaj chwilę','One moment'),
  locked:t('Ukończ etap, by odblokować','Finish this stage to unlock')
 }
 note(m[k])
}
const dlg=$('dialog')
function stopKeys(){keys.clear();stickU=stickV=depth=0;$('stick').firstChild.style.transform=''}
function close(){
 if(dlg.open)dlg.close()
 mode='';paused=false
 if(playing)playMusic()
 if(voice&&!voice.ended&&!muted&&vo)voice.play().catch(()=>{})
}
function panel(type,tag,title,body,options){
 mode=type;paused=!net&&!menu;stopKeys()
 dlg.dataset.mode=type
 $('picture').replaceChildren();$('detail').replaceChildren()
 $('dismiss').hidden=!['atlas','help'].includes(type)
 if(paused){music.pause();voice?.pause()}
 txt('tag',tag);dlg.querySelector('h2').textContent=title;dlg.querySelector('p').textContent=body
 $('options').replaceChildren()
 for(let [label,fn] of options){
  let b=document.createElement('button');b.textContent=label;b.onclick=()=>{close();fn?.()};$('options').append(b)
 }
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
dlg.oncancel=e=>{e.preventDefault();if(mode!=='end')close()}
$('dismiss').onclick=close
function help(i=0){
 lessonIndex=i
 const page=lesson(i,t)
 const options=[[i===4?t('Rozumiem','Got it'):t('Dalej','Next')+' ›',i===4?null:()=>help(i+1)]]
 if(i>0)options.push(['‹ '+t('Wstecz','Back'),()=>help(i-1)])
 panel('help',t('Jak grać','How to play')+'  ·  '+(i+1)+' / 5',page.title,page.text,options)
 $('picture').innerHTML=page.scene
 $('detail').textContent=page.caption
}
$('info').onclick=()=>help()
$('atlas').onclick=()=>atlas(species)
function atlas(i){
 preview=i
 const available=unlocked(g,i),pos=speciesOrder.indexOf(i)
 const title=titleOf(i)
 let action=available?[[t('Wybieram','Choose')+'  ✓',()=>choose(i)]]:[[t('Wróć','Back')]]
 panel('atlas',t('Atlas ryb','Fish guide')+'   ·   0'+(pos+1)+' / 06',title,fishNote(i,t),action)
 const img=document.createElement('img');img.alt=title;img.src=view.portrait(i)
 $('picture').append(img)
 $('picture').insertAdjacentHTML('beforeend','<span class="bubble"></span><span class="bubble"></span><span class="bubble"></span>')
 const el=$('detail')
 let info=document.createElement('strong')
 info.innerHTML=available?t('Ławica','School')+' × '+fishCount[i]+'  ·  −24% O₂':art('lock')+t('Odblokujesz po etapie ','Unlock after stage ')+unlockAt[i]
 el.append(info)
 const nav=document.createElement('div')
 for(let v of speciesOrder){
  const b=document.createElement('button')
  b.dataset.preview=v;b.ariaLabel=b.title=titleOf(v);b.innerHTML=art(v)
  b.setAttribute('aria-pressed',String(i===v))
  if(!unlocked(g,v))b.innerHTML+='<i>'+art('lock')+'</i>'
  b.onclick=()=>atlas(v)
  nav.append(b)
 }
 el.append(nav)
}
let gesture=0
$('picture').onpointerdown=e=>{gesture=e.clientX;$('picture').setPointerCapture(e.pointerId)}
$('picture').onpointerup=e=>{const dx=gesture-e.clientX;if(Math.abs(dx)>32)turnPage(Math.sign(dx))}
function turnPage(dir){
 if(mode==='atlas')atlas(speciesOrder[(speciesOrder.indexOf(preview)+dir+6)%6])
 if(mode==='help')help(clamp(lessonIndex+dir,0,4))
}
dlg.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turnPage(e.key==='ArrowRight'?1:-1)}
})
function home(){
 species=0
 if(net){if(host()&&party()?.returnToRoom())return;party()?.leave()}
 net=false;menu=true;me='solo';g=boot(43);p=player(g,me);cursor=null;stopKeys();voice?.pause();vo='';$('caption').hidden=true;$('toast').hidden=true;renderUI();words()
}
$('pause').onclick=()=>panel('pause',net?t('Gra trwa u znajomych','Friends keep playing'):t('Pauza','Paused'),t('Podwodny ogród','Underwater garden'),t('Wynik ','Score ')+g.score,[[t('Wznów','Resume')],[t('Jak grać','How to play'),()=>help()],[!net?t('Menu','Menu'):host()?t('Do pokoju','Room'):t('Opuść','Leave'),home]])
function result(){
 let rec=g.score>score;score=Math.max(score,g.score);store('record',score)
 fx('rise')
 let options=[]
 if(host())options.push([t('Jeszcze raz','Play again'),()=>start(net)],[t('Swobodna gra','Free play'),()=>{g.done=false;g.free=true;p.d=false;tool=0;palette();save();sendState()}])
 options.push([net?(host()?t('Do pokoju','Room'):t('Opuść','Leave')):'Menu',home])
 panel('end',t('3 z 3 • Mistrz rafy','3 of 3 • Reef keeper'),t('Rafa rozkwitła!','The reef is thriving!'),t('Trzy ławice i dziewięć młodych.','Three schools and nine new fry.')+'\n'+t('Wynik ','Score ')+g.score+'   •   '+t('Rekord ','Best ')+score+(net&&!host()?t('\nGospodarz wybiera kolejną rundę.','\nThe host chooses the next round.'):'')+(rec?'\n'+t(...quotes.record):''),options)
 $('picture').innerHTML=g.shoals.map(f=>art(f.species??f.k)).join('')
 if(rec){paused=false;say('record');music.pause();paused=!net}
}
function save(){
 if(net||menu)return
 let copy=JSON.parse(JSON.stringify(g));copy.done=false;if(copy.stage===3)copy.free=true
 store('garden',JSON.stringify(copy))
}
function start(online,resume=false){
 close();net=online;menu=false;me=net?room().me:'solo'
 g=boot();if(resume)try{g=JSON.parse(store('garden'))}catch{}
 if(net)room().players.forEach(id=>player(g,id))
 p=player(g,me);p.d=false;p.u=p.v=p.w=0
 if(!unlocked(g,species))species=0

 waiting=false;stopKeys();cursor=null;tool=0;recommend();palette();renderUI();playMusic();fx('drop')
 sendState()
}
$('solo').onclick=()=>start(false)
$('restore').onclick=()=>start(false,true)
$('online').onclick=()=>{if(party())party().open();else note(t('Pokój jest niedostępny','Room unavailable'))}
function changed(before,oldHit,oldStage,prevD){
 if(oldStage!==g.stage){
  tool=species=Math.min(2,g.stage);palette();recommend();fx('ping')
  if(!g.done){
   note(g.stage===1?t('Odblokowano różę, koral, motylka i pokolca!','Rose, coral, butterflyfish and blue tang unlocked!'):t('Odblokowano listki i skalara!','Kelp and angelfish unlocked!'))
   if(g.stage===1)say('hit')
  }
 }
 if(g.hit!==oldHit){fx('germ');if(mission(g)==='swim'&&isFish(tool))cursor=null}
 if(mission(g)!==before)recommend()
 if(mode==='atlas'&&g.stage!==oldStage)close()
 if(prevD!==p.d){fx('drop');if(p.d&&g.stage===0)say('look')}
 if(g.done&&mode!=='end')result()
 renderUI()
}
function apply(id,m){
 const prev=[mission(g),g.hit,g.stage,p.d]
 let fail=act(g,id,m)
 if(fail){if(id===me)error(fail);else party()?.send({aq:3,id,fail});return}
 if(m.op!=='move'){changed(...prev);save();sendState()}
}
function input(m){
 if(menu||g.done||waiting)return
 if(host())apply(me,m)
 else party()?.send({aq:2,seed:g.seed,m})
}
function dive(){stopKeys();cursor=null;input({op:'dive',d:!p.d})}
function sonar(){input({op:'pulse'});fx('ping')}
$('dive').onclick=$('return').onclick=dive
$('pulse').onclick=sonar
function place(a){if(!a)return;input({op:'build',k:tool,species,x:a.x,z:a.z});if(mission(g)==='swim'&&isFish(tool))cursor=null}
function sendState(){
 if(!net||!host()||!room().connected)return
 party().send({aq:1,g,seq:++serial})
}
let lastSeq=0,leader='',lastAction=new Map()
window.EWMatch={get ready(){return ready},start(){if(room()?.connected&&room().host===room().me)start(true)}}
addEventListener('edek:party',({detail:e})=>{
 const r=room()
 if(!r)return
 if(e.type==='state'){
  if(!net)return
  waiting=!r.connected
  if(waiting){note(t('Odnawiam połączenie…','Reconnecting…'));return}
  if(host()){
   g.divers=g.divers.filter(b=>r.players.includes(b.id))
   for(let id of r.players)player(g,id)
   p=player(g,r.me);me=r.me;sendState()
   if(g.done)result()
  }
  return
 }
 if(e.type!=='message'||!r.players.includes(e.from)||!ready)return
 let a=e.payload
 if(!a||typeof a!=='object')return
 if(e.from===r.host&&r.me!==r.host){
  if(a.aq===3&&a.id===r.me){error(a.fail);return}
  const b=a.g
  if(a.aq!==1||!Number.isSafeInteger(a.seq)||!b||!Number.isSafeInteger(b.seed)||!Number.isFinite(b.t)||!Number.isInteger(b.stage)||b.stage<0||b.stage>3||!Number.isFinite(b.score))return
  const valid=(arr,max)=>Array.isArray(arr)&&arr.length<=max&&arr.every(x=>x&&Number.isFinite(x.x)&&Number.isFinite(x.z)&&Math.abs(x.x)<=10&&Math.abs(x.z)<=6)
  if(!valid(b.divers,5)||!valid(b.items,28)||!valid(b.shoals,6)||!b.divers.every(x=>Number.isInteger(x.n)&&x.n>=0&&x.n<=4&&[x.a,x.y,x.u,x.v,x.w].every(Number.isFinite)&&r.players.includes(x.id))||![...b.items,...b.shoals].every(o=>Number.isInteger(o.k)&&o.k>=0&&o.k<4)||!b.shoals.every(o=>o.k<=2&&unlocked(b,o.species??o.k)&&Number.isInteger(o.b)&&o.b>=0&&o.b<=5))return
  const mine=b.divers.find(p=>p.id===r.me)
  if(!mine||leader===e.from&&a.seq<=lastSeq&&net&&g.seed===b.seed)return
  lastSeq=a.seq;leader=e.from
  let prev=[mission(g),g.hit,g.stage,p.d],fresh=menu||b.seed!==g.seed
  net=true;waiting=false;menu=false;me=r.me;g=b;p=mine
  if(fresh||mode==='end'&&!g.done){if(!unlocked(g,species))species=0;close();playMusic();tool=0;recommend();palette();cursor=null;stopKeys()}
  changed(...prev)
 }else if(net&&host()&&a.aq===2&&a.seed===g.seed&&a.m&&typeof a.m==='object'){
  if(a.m.op!=='move'){
   const now=performance.now()
   if(!['dive','pulse','build'].includes(a.m.op))return
   let recent=(lastAction.get(e.from)||[]).filter(ts=>now-ts<1000)
   if(recent.length>=10)return
   recent.push(now);lastAction.set(e.from,recent)
  }
  apply(e.from,a.m)
 }
})

function objective(){
 let n=Math.min(2,g.stage),a=mission(g),{plants:green,air}=eco(g)
 if(waiting)return ['oxygen',t('Odnawiam połączenie…','Reconnecting…'),'']
 if(a==='end')return ['shell',t('Rafa rozkwitła!','The reef is thriving!'),'']
 if(a==='free')return [species,t('Swobodna hodowla','Build your own reef'),p.d?t('Użyj sonaru przy rybach','Pulse sonar near fish'):isFish(tool)?titleOf(species)+t(' · obok rośliny',' · by a plant'):t('Urządzaj ogród i dodawaj ławice','Decorate the garden and add schools')]
 if(p.d&&a!=='swim')return ['mask',t('Wróć do ogrodu','Return to the garden'),t('Przygotuj dom dla nowej ławicy','Build a home for the next school')]
 if(tool===7&&!p.d)return ['spade',t('Dotknij rośliny lub korala','Tap a plant or coral'),t('Aby zakończyć, wybierz inne narzędzie','Choose another tool to finish')]
 if(a==='plant'){
  let msg=[t('Posadź dwie trawy','Plant two grasses')+'  '+Math.min(2,green.length)+'/2',t('Posadź różę w nowym miejscu','Plant a rose in a new spot'),t('Posadź niebieskie listki','Plant blue kelp')][n]
  if(n&&green.some(o=>o.k===n))msg=t('Posadź jeszcze jedną roślinę','Plant one more plant')
  return [plants[n],msg,t('Dotknij piasku  ·  +18% tlenu  ·  cel 64%','Tap sand  ·  +18% oxygen  ·  goal 64%')]
 }
 if(a==='reef')return ['coral',n===1?t('Postaw koral przy róży','Place coral by the rose'):t('Postaw koral przy listkach','Place coral by the kelp'),t('Ryby potrzebują schronienia','Fish need shelter')]
 if(a==='school'){
  const where=[t('Dotknij piasku obok trawy','Tap sand by the grass'),t('Dotknij piasku przy róży i koralu','Tap sand by the rose and coral'),t('Dotknij piasku przy listkach i koralu','Tap sand by kelp and coral')][n]
  return [species,t('Wybierz ryby na pasku','Pick fish on the bar'),where+'  ·  −24% O₂']
 }
 if(a==='air')return ['oxygen',t('Posadź roślinę dla tlenu','Plant for oxygen'),t('Do wyklucia potrzeba 40%','Hatching needs 40%')]
 if(a==='home')return ['coral',t('Odtwórz dom przy muszli','Restore shelter by the shell'),labels()[n]+(n?' + '+labels()[3]:'')]
 if(!p.d)return ['mask',t('Nurkuj do złotej muszli','Dive to the gold shell'),titleOf(g.shoals[n].species??n)+'  × '+fishCount[g.shoals[n].species??n]+'   ·   '+t('Tlen','Oxygen')+' '+air+'%']
 if(distance(p,g.shoals[n])<=2.25)return ['sonar',t('Naciśnij Sonar','Press Sonar'),t('Wyklują się trzy młode!','Hatch three fry!')]
 return ['shell',t('Podpłyń do muszli','Swim to the shell'),t('Użyj drążka lub strzałek  ·  cel 2,25 m','Use stick or arrows  ·  get within 2.25 m')]
}
function guide(){
 const key=[g.seed,g.hit,g.stage,g.free,g.edits,tool,p.d].join()
 if(hintKey!==key){
  hintKey=key;hint=p.d?null:suggest(g,tool)
 }
 const show=Number.isFinite(hint?.x)
 $('spot').hidden=!show||water>0
 if(show){
  const pt=view.project(hint.x,.27,hint.z)
  $('spot').style.left=pt.x+'px';$('spot').style.top=pt.y+'px'
 }
 let [pic,goal,detail]=objective()
 if(hint?.kind!=null&&hint.kind!==tool&&tool!==7)detail=hint.kind>=4?t('Dotknij ryby, a potem piasku obok rośliny','Tap a fish, then tap sand by a plant'):t('Wybierz na pasku  ·  ','Select on the bar  ·  ')+labels()[hint.kind]
 if(hint?.missing)detail=t('Spróbuj dodać roślinę i koral dalej od ryb','Add a plant and coral further from other fish')
 const sig=[pic,goal,detail,tool].join()
 if(lastGoal!==sig){
  lastGoal=sig
  $('stepArt').innerHTML=art(pic);txt('action',goal);txt('why',detail)
  $('dive').classList.toggle('call',mission(g)==='swim')
  $('return').classList.toggle('call',mission(g)!=='swim'&&!g.free)
  for(const b of $('palette').children)b.classList.toggle('hint',hint?.kind===+b.dataset.k&&hint.kind!==tool)
 }
 schoolBar()
}
let screen=''
function renderUI(){
 const sig=[menu,p.d,en,net].join()
 if(sig!==screen){
  screen=sig;$('menu').hidden=!menu;$('game').hidden=menu
  $('atlas').hidden=!menu;$('instruments').hidden=$('pause').hidden=menu;$('brand').hidden=!menu
  $('tools').hidden=p.d;$('swim').hidden=!p.d
  $('ocean').style.cursor=menu||p.d?'default':'crosshair'
 }
 if(menu)return
 const {air}=eco(g)
 txt('oxygen','O₂ '+air+'%');$('oxygen').style.color=air<40?'#ffb986':''
 $('airTrack').firstChild.style.width=air+'%';$('airTrack').classList.toggle('low',air<40);txt('score',g.score)
 txt('phase',g.free?t('Swobodna gra','Free play'):(Math.min(3,g.stage+1))+' / 3  ·  '+[t('Łąka','Meadow'),t('Ogród róż','Rose garden'),t('Błękitna rafa','Blue reef')][Math.min(2,g.stage)])
 guide()
 let s=g.shoals[g.stage]
 const track=$('pointer')
 track.hidden=!s||!p.d
 $('pulse').classList.toggle('ready',!!s&&p.d&&distance(p,s)<=2.25&&mission(g)==='swim')
 if(s&&p.d){
  const r=distance(p,s),theta=Math.atan2(s.z-p.z,s.x-p.x)
  const arrow=r<=2.25?'✓':['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(theta*4/Math.PI)+8)%8]
  txt('pointer',arrow+' '+r.toFixed(1).replace('.',en?'.':',')+' m')
  track.classList.toggle('within',r<=2.25)
 }
 const players=g.divers.filter(b=>b.d&&b.id!==me)
 const names=$('names')
 while(names.children.length>players.length)names.lastChild.remove()
 players.forEach((b,j)=>{
  let o=names.children[j]
  if(!o){o=document.createElement('span');o.className='name';names.append(o)}
  let pt=view.project(b.x,b.y+1.12,b.z)
  let off=pt.behind||pt.x<0||pt.x>innerWidth||pt.y<106||pt.y>innerHeight-70
  let nick=party()?.nameOf(b.id)||'Edek '+(b.n+1)
  o.hidden=false
  if(off){
   const angle=Math.atan2(b.z-p.z,b.x-p.x)
   o.textContent=['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(angle*4/Math.PI)+8)%8]+' '+nick
   o.style.left=(innerWidth/2)+'px';o.style.top=(innerWidth<760?128+j*24:96+j*25)+'px'
  }else{
   o.textContent=nick
   let x=clamp(pt.x,70,innerWidth-70)
   const dodge=x<154&&Math.abs(pt.y-innerHeight/2)<121
   o.style.left=x+'px';o.style.top=(dodge?Math.max(innerHeight/2-116,127):pt.y)+'px'
  }
 })
}
let stickU=0,stickV=0,depth=0,stickID=null
const stick=$('stick')
function stickMove(e){
 if(stickID!==e.pointerId)return
 const r=stick.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2
 let u=Math.max(r.width*.3,Math.hypot(dx,dy))
 stickU=dx/u;stickV=dy/u
 stick.firstChild.style.transform='translate('+stickU*r.width*.29+'px,'+stickV*r.width*.29+'px)'
}
stick.onpointerdown=e=>{stickID=e.pointerId;stick.setPointerCapture(stickID);stickMove(e)}
stick.onpointermove=stickMove
stick.onlostpointercapture=()=>{stickID=null;stickU=stickV=0;stick.firstChild.style.transform=''}
for(let [id,v] of [['rise',1],['sink',-1]]){
 $(id).onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);depth=v}
 $(id).onlostpointercapture=()=>depth=0
}
function aim(e){
 if(menu||p.d||paused||!view)return
 const a=view.pick(e.clientX,e.clientY)
 if(a)cursor={x:a.x,z:a.z,k:tool}
}
$('ocean').onpointermove=aim
$('ocean').onpointerdown=e=>{if(!menu&&!p.d){aim(e);$('ocean').setPointerCapture(e.pointerId)}}
$('ocean').onpointerup=e=>{if(!menu&&!p.d&&e.button===0){aim(e);place(cursor)}}
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||dlg.open||document.querySelector('#ew-party')?.shadowRoot?.querySelector('dialog[open]'))return
 if(e.code==='KeyF'&&ready&&!p.d){e.preventDefault();if(!e.repeat)atlas(species);return}
 if(menu){if(e.code==='Enter'&&document.activeElement===document.body&&ready){e.preventDefault();start(false)}return}
 if(!/^(Arrow(Left|Right|Down|Up)|Key[WASDQE]|Digit[1-7]|Space|Enter|Escape)$/.test(e.code))return
 e.preventDefault();if(e.repeat)return
 keys.add(e.code)
 if(e.code==='Escape')$('pause').click()
 if(e.code==='Enter')dive()
 if(e.code==='Space'){if(p.d)sonar();else place(cursor||(Number.isFinite(hint?.x)?hint:{x:0,z:0}))}
 if(e.code.startsWith('Digit'))select(items()[+e.code.slice(-1)-1])
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',stopKeys)
addEventListener('pagehide',save)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopKeys();music.pause();voice?.pause();save();if(!menu&&!net&&!dlg.open)$('pause').click()}
 else if(playing&&!paused)playMusic()
})
const has=(...c)=>c.some(x=>keys.has(x))?1:0
let last=0,frameCounter=0,lastDraw=0,lastNet=0,lastMove=0,lastInput='',water=0,auto=0
function logic(){
 let now=performance.now(),dt=Math.min(.13,(now-last)/1000);last=now
 if(menu||paused||g.done||waiting)return
 let u=clamp(stickU+has('KeyD','ArrowRight')-has('KeyA','ArrowLeft'),-1,1),v=clamp(stickV+has('KeyS','ArrowDown')-has('KeyW','ArrowUp'),-1,1),w=depth+has('KeyE')-has('KeyQ')
 if(p.d){
  let sig=[u,v,w].join()
  if(now-lastMove>=70&&(sig!==lastInput||now-lastMove>340)){
   input({op:'move',u,v,w});lastInput=sig;lastMove=now
  }
 }else if(u||v){
  cursor??={x:0,z:0,k:tool}
  let vertical=innerWidth/innerHeight<.88
  cursor.x=clamp(cursor.x+dt*(vertical?v:u)*6,-8.89,8.89);cursor.z=clamp(cursor.z+dt*(vertical?-u:v)*6,-4.89,4.89)
 }
 if(host()){
  step(g,dt)
  if(net&&now-lastNet>=90){sendState();lastNet=now}
 }
}
let tickDraw=-1
function draw(now=0){
 if(now-tickDraw<15){requestAnimationFrame(draw);return}tickDraw=now
 if(!net)logic()
 let r=view.render(g,p,menu,en,cursor,null,paused)
 if(!menu&&performance.now()-lastDraw>70){renderUI();lastDraw=performance.now()}
 if(!menu&&water!==+(r.wet>.5)){water=+(r.wet>.5);music.volume=water?.65:.42;if(water)fx('drop')}
 frameCounter++
 requestAnimationFrame(draw)
}
words()
try{
 view=await makeView($('ocean'))
 view.render(g,p,true,en,null)
 ready=true;$('top').hidden=false;$('load').hidden=true
 renderUI()
 setInterval(()=>{if(net)logic()},34)
 draw()
}catch(e){console.error(e);$('load').textContent=t('Nie udało się otworzyć akwarium. Sprawdź WebGL2 i odśwież stronę.','Could not open the aquarium. Check WebGL2 and reload.')}

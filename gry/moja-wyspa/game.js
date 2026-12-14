import * as C from './camp.js'
import {art,iconsByType,tools} from './icons.js'
import * as R from './rules.js'
import {makeView} from './lagoon.js'
const $=id=>document.getElementById(id),P=window.EdekParty
const read=(k,f=null)=>{try{return JSON.parse(localStorage.getItem('mw41.'+k))??f}catch{return f}}
const store=(k,x)=>{try{localStorage.setItem('mw41.'+k,JSON.stringify(x));return true}catch{return false}}
let lang=new URLSearchParams(location.search).get('lang')
if(!['pl','en'].includes(lang))lang=read('language',navigator.language.startsWith('pl')?'pl':'en')
const tr=(a,b)=>lang==='pl'?a:b
const weight=value=>(value/10).toFixed(1).replace('.',tr(',','.'))+' kg'
const st=()=>P?.state||{},lead=()=>st().me===st().host
let view,game=R.fresh(),mode='menu',online=false,uid='solo',panel='',saved=C.prepare(read('world')),muted=read('muted',false),voiced=read('voiced',true),unwritable=false
let inputs={},seen={},lastInput={},lastSent=-1,sendSeq=0,accepted=-1,remoteAct={},lastSeq=-1,lastBell=0
let keys=new Set,stick=[0,0],steer=0,voiceTimer,ctx,hiss,vol,current,soundLine='',hud='',lastRecord=0,starStep=0
const icons={
 sail:'<path d="M12 2v14H3L12 2ZM15 6l6 10h-6zM2 19q8 4 20 0l-3 3H6z"/>',
 crew:'<circle cx="8" cy="7" r="4"/><circle cx="18" cy="8" r="3"/><path d="M1 21v-4c0-6 14-6 14 0v4zM16 14q7-2 7 4v3h-5z"/>',
 map:'<path d="M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3zM8 2v17M16 5v17"/>',
 wood:'<g fill="#e9934c"><path d="M4 13L16 3q7-1 6 6L10 20z"/><ellipse cx="7" cy="17" rx="5" ry="4.3" fill="#ffce78"/><circle cx="7" cy="17" r="1.5"/></g>',
 rock:'<path fill="#94acbc" d="M2 16l3-9 9-4 6 5 2 9-7 4H7z"/><path d="M5 7l7 3 3 11m-3-11 8-2"/>',
 shell:'<path fill="#fcb598" d="M11 21Q-6 7 7 5q5-6 11 0 11 4-5 16zm-4-16 5 15 6-15m-6-3v18"/>',
 coral:'<path stroke="#e35735" stroke-width="4" d="M12 21V5M4 9q0 7 8 7 8-2 8-11M8 5l4 4"/>',
 house:'<path d="M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7"/>',
 star:'<path fill="#ffc549" d="M12 1l3 7 8 1-6 6 1 7-6-4-7 4 2-8-6-5 8-1z"/>',
 mute:'<path d="M2 9h4l6-5v16l-6-5H2zm14 0 6 6m0-6-6 6"/>',
 sound:'<path d="M2 9h4l6-5v16l-6-5H2zm14-1q4 4 0 8m3-11q7 7 0 14"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>'
}
const ic=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+icons[n]+'</svg>'
Object.assign(icons,art)
const resources=iconsByType
let promptFire=false,plan=null,tab='build',detail=-1,stash=false,zoom=read('zoom',1),flashID=0,drawState='',follow=-1,focusHome=0,toastTimer,latestFish=0
const me=()=>game.crew[uid],isle=()=>R.isle(game),title=n=>tr(...C.recipes[n].slice(0,2)),itemName=n=>tr(...C.labels[n])
const line=(name,text)=>ic(name)+'<span>'+text+'</span>'
const msg=(str,icon='tick',ms=2250)=>{
 clearTimeout(toastTimer)
 $('toast').innerHTML=line(icon,str);$('toast').hidden=false
 toastTimer=setTimeout(()=>$('toast').hidden=true,ms)
}
const canAct=()=>{
 if(!me()||me().busy>0||game.delay>0){msg(tr('Jeszcze chwila…','One moment…'),'sun',780);return false}
 return !game.sea
}
const left=()=>Math.max(0,Math.ceil(game.hearth[isle()]-game.time))
function materials(cost){
 return Object.entries(cost).map(([v,n])=>'<span class="req '+(game.bag[v]>=n?'ok':'need')+'">'+ic(resources[v])+itemName(+v)+' <b>'+Math.min(game.bag[v],n)+'/'+n+'</b></span>').join('')
}
function collect(n){
 const index=R.find(game,me(),n)
 if(index<0){
  const msgText=n===2&&isle()!==1?tr('Muszle są na Muszlowej','Find shells on Shell Cay'):n===3&&isle()!==2?tr('Koral jest w Ogrodach Rafy','Look in Reef Gardens'):tr('Nowe zbiory za ','More supplies in ')+Math.ceil(C.dayLen/4-game.clock%(C.dayLen/4))+' s'
  close();msg(msgText,resources[n]);return
 }
 close();follow=n;act([1,index]);msg(itemName(n),resources[n],1150)
}
function chop(i){
 if(!(game.tools&1)){showCamp('craft',0);return}
 const tree=i??C.nearestTree(game,isle(),me())?.[2]
 if(tree===undefined){showCamp('build',17);return}
 close();act([11,tree]);msg(tr('Ścinanie palmy','Cutting a palm'),'saw',1100)
}
let rodRequestedUntil=0,castOnReady=false
function fish(){
 if(!(game.tools&2)){
  if(online&&!lead()&&performance.now()<rodRequestedUntil){castOnReady=true;msg(tr('Przygotowuję wędkę…','Getting the rod ready…'),'rod',900);return}
  showCamp('craft',1);return
 }
 close();act([16])
}
function primary(){
 const p=me()
 if(!p||panel||mode!=='play')return
 if(plan){commitPlan();return}
 if(p.inside){act([18]);return}
 if(p.fishing){act([16]);return}
 if(!canAct())return
 if(p.target){act([22]);return}
 if(R.isHome(game.stage)&&R.ready(game)){openPlan(6);return}
 if(R.next(game,p)<0){showCamp('pack');return}
 act([0])
}
const recipesHelp=()=>[
 tr('Ścinaj palmy. Jedna daje 4 drewna, 2 włókna i kokos.','Cut a palm for 4 wood, 2 fibre and a coconut.'),
 tr('Podejdź do wody i zarzuć wędkę. Zatnij, gdy spławik zadrży.','Cast from shore. Reel in when the float shakes.'),
 tr('Wybierz miejsce. Po ustawieniu dołóż drewno i rozpal ogień.','Choose a spot. Add firewood to light it.'),
 tr('Pozwala ciąć drewno na deski.','Turn wood into boards.'),
 tr('Z gliny wypalisz cegły. Z rudy i węgla wytopisz żelazo.','Fire clay into bricks. Smelt ore with charcoal to make iron.'),
 tr('Przetwarza 2 drewna na 7 desek w 12 sekund.','Turns 2 wood into 7 boards in 12 seconds.'),
 tr('Wybierz miejsce, obróć dom i dobierz dach. W środku możesz spać.','Pick a spot, turn the house and choose a roof. Sleep indoors.'),
 tr('Odsłoń nowy ląd, palmy i zasoby.','Reveal new land, palms and supplies.'),
 tr('Plecionka do lamp i skrzyń.','Braid fibre for lamps and crates.'),
 tr('Deski przydadzą się do rozbudowy.','Make boards for expansion.'),
 tr('Paliwo do wytopu żelaza.','Fuel for smelting iron.'),
 tr('Użyjesz ich do budowy tartaku.','Use these for a sawmill.'),
 tr('Metal na części tartaku.','Metal for the sawmill.'),
 tr('Posiłek dodaje 68 energii.','This meal gives 68 energy.'),
 tr('Posiłek dodaje 84 energii.','This meal gives 84 energy.'),
 tr('Oświetl drogę do domu.','Light a path home.'),
 tr('Przechowuj zapasy całej załogi.','Store supplies for the crew.'),
 tr('Wyhoduj palmę z kokosa.','Grow a palm from a coconut.')]
function showCamp(t='build',n=-1,storage=false,code=0){
 if(!me()||game.sea)return
 if(plan)cancelPlan()
 tab=t;detail=n;stash=storage;focusHome=code
 show('camp')
}
function drawCamp(){
 const k=isle(),p=me(),el=$('paper')
 if(!p)return
 const scroll=el.scrollTop
 const inside=!!p.inside
 const tabs=[['pack','pack',tr('Plecak','Pack')],['craft','craft',tr('Wytwarzaj','Craft')],['build','house',tr('Buduj','Build')],['life','fire',tr('Obóz','Camp')]]
 const buttons=[],b=(str,fn,cls='',attrs='')=>{let i=buttons.push(fn)-1;return '<button class="'+cls+'" data-ui="'+i+'" '+attrs+'>'+str+'</button>'}
 const wide=(icon,txt,fn,attr='',cls='hot')=>b(line(icon,txt),fn,'wide '+cls,attr)
 const info=str=>'<p class="hint">'+str+'</p>'
 const head=str=>'<h2>'+str+'</h2>'
 const go=(cmd)=>{close();if(canAct())act(cmd)}
 const houses=R.structures(game,k).filter(a=>a[3]===6)
 let out='<div class="camphead">'+b(ic('x'),close,'exit','aria-label="'+tr('Zamknij','Close')+'"')
 out+='<nav>'+tabs.map(([t,icon,str])=>b(line(icon,str),()=>showCamp(t),t===tab?'sel':'','data-tab="'+t+'"')).join('')+'</nav></div><div class="campbody">'
 if(tab==='life'){
  out+=head(islands()[k])+'<div class="totals">'+line('sun',tr('Dzień ','Day ')+C.day(game))+line('house',String(houses.length))+line('expand',game.size[k]+'/3')+line('fish',game.fish.reduce((a,b)=>a+b,0))+'</div>'
  if(!inside){
   if(houses.length){
    const target=houses.find(a=>a[4]===focusHome)||houses[0]
    out+='<div class="homerow">'+houses.map((a,i)=>b(ic('house')+(i+1),()=>showCamp('life',-1,false,a[4]),target===a?'sel':'')).join('')+'</div>'
    out+=wide('house',tr('Wejdź do domu','Go indoors'),()=>go([17,target[4]]),'id="enterHome"')
    out+=wide('rotate',tr('Przenieś lub zmień dach','Move or change roof'),()=>openPlan(6,target[4]),'id="relocate"','sub')
   }else out+=wide('house',title(6),()=>showCamp('build',6))
   if(C.has(game,k,2)){
    out+=wide('fire',(C.lit(game,k)?tr('Dołóż drewna','Add fuel')+' · '+left()+' s':tr('Rozpal ognisko','Light fire'))+' · 1 '+itemName(0),()=>game.bag[0]?go([15]):collect(0),'id="ignite"')
    out+=info(tr('Jedna porcja pali się 96 s. Przy ogniu nocą wraca energia.','One log burns for 96 s. Warm up at night to regain energy.'))
    out+=b(line('grill',title(13)),()=>showCamp('craft',13))+b(line('soup',title(14)),()=>showCamp('craft',14))
   }else out+=wide('fire',tr('Zbuduj ognisko','Build a campfire'),()=>showCamp('build',2),'','sub')
   if(C.has(game,k,5))out+=wide('mill',game.mills[k]?tr('Tartak pracuje','Sawmill running'):tr('2 drewna na 7 desek','2 wood for 7 boards'),()=>game.bag[0]>=2?go([20]):collect(0),'id="runMill"')
   if(C.has(game,k,16))out+=wide('bin',tr('Otwórz skrzynię','Open crate'),()=>showCamp('pack',-1,true),'','sub')
   out+=wide('saw',game.tools&1?tr('Ścinaj najbliższą palmę','Cut nearest palm'):title(0),()=>chop(),'id="chopTree"','sub')
  }else{
   out+=wide('bed',tr('Śpij do rana','Sleep until dawn'),()=>go([19]),'id="sleepInside"')
   out+=wide('return',tr('Wyjdź na zewnątrz','Go outside'),()=>go([18]),'','sub')
  }
  out+=info(tr('Złowione ryby','Fish caught')+' · '+tr('Rekord ','Best ')+weight(game.best))
  out+='<div class="totals">'+C.fish.map(([pl,en],i)=>'<span>'+tr(pl,en)+' '+game.fish[i]+'</span>').join('')+'</div>'
 }else if(tab==='pack'){
  const n=detail
  out+=head(stash?tr('Skrzynia załogi','Crew storage'):tr('Zapasy','Supplies'))
  if(n<0)out+=info(tr('Wybierz surowiec, żeby go zebrać lub wytworzyć.','Pick a supply to gather or craft.'))
  const list=C.labels.map((_,i)=>b(ic(resources[i])+'<span>'+itemName(i)+'</span><b>'+game.bag[i]+(stash?' / '+(game.stock[i]||0):'')+'</b>',()=>showCamp('pack',i,stash),i===n?'chosen':'','data-item="'+i+'"')).join('')
  if(n>=0){
   out+='<div class="selected">'+ic(resources[n])+'<b>'+itemName(n)+' × '+game.bag[n]+'</b></div>'
   if(stash){
    out+=b(tr('Odłóż 1','Store 1'),()=>act([21,n,1]),'','id="deposit"')+b(tr('Wyjmij 1','Take 1'),()=>act([21,n,-1]),'','id="withdraw"')
   }else{
    if(C.food[n]&&game.bag[n])out+=wide('bolt',tr('Zjedz','Eat')+'  +'+C.food[n],()=>go([14,n]),'id="eat"')
    if(!inside)out+=n<10?wide('leaf',tr('Idź po surowiec','Gather supply'),()=>collect(n),'id="gather"','sub'):n===15?wide('fish',tr('Złów rybę','Go fishing'),fish):wide('craft',tr('Pokaż przepis','See recipe'),()=>showCamp('craft',C.recipes.findIndex(a=>a[5]===n)))
   }
  }
  out+='<div class="inventory">'+list+'</div>'
 }else if(inside){
  out+=info(tr('Wyjdź przed dom, aby rozpocząć pracę.','Step outside to start work.'))+wide('return',tr('Wyjdź','Go outside'),()=>go([18]))
 }else if(detail<0){
  const ids=tab==='build'?[6,7,2,3,4,5,15,16,17]:[0,1,8,9,10,11,12,13,14]
  out+='<div class="recipeList">'+ids.map(n=>{
   let why=R.reason(game,k,n),made=why===1
   const c=R.expense(game,k,n),how=Object.entries(c).map(([i,v])=>'<i>'+ic(resources[i])+v+'</i>').join('')
   return b('<em>'+ic(tools[n])+'</em><span>'+title(n)+(n===7?' '+game.size[k]+'/3':'')+'<small>'+(made?tr('Gotowe','Ready'):how)+'</small></span>'+ic(!why||made?'tick':'arrowR'),()=>showCamp(tab,n),why?'':'can','data-recipe="'+n+'"')
  }).join('')+'</div>'
 }else{
  const n=detail,why=R.reason(game,k,n),cost=R.expense(game,k,n),r=C.recipes[n],req=r[6]
  out+='<div class="bigicon">'+ic(tools[n])+'</div>'+head(title(n)+(n===7?'  '+game.size[k]+'/3':''))+info(recipesHelp()[n])
  if(why!==1&&why!==2)out+='<div class="materials">'+materials(cost)+'</div>'
  if(why===1){
   if(n===0)out+=wide('saw',tr('Ścinaj palmę','Cut a palm'),()=>chop(),'id="useSaw"')
   else if(n===1)out+=wide('rod',tr('Zarzuć wędkę','Cast line'),fish)
   else if([3,4].includes(n))out+=wide('craft',tr('Wytwarzaj','Craft'),()=>showCamp('craft'))
   else out+=wide('fire',tr('Zarządzaj obozem','Camp controls'),()=>showCamp('life'))
  }else if(why===2)out+=info(tr('Osiągnięto limit na tej wyspie.','Island limit reached.'))
  else if(why===3)out+=wide(tools[req],tr('Potrzebujesz','Requires')+' · '+title(req),()=>showCamp(req===2&&C.has(game,k,2)?'life':'build',req),'id="missingStation"')
  else if(why===4){
   for(const [i,count] of Object.entries(cost))if(game.bag[i]<count){
    const a=+i
    out+=wide(resources[i],(a<10?tr('Zbierz ','Gather '):a===15?tr('Złów ','Catch '):tr('Wytwórz ','Craft '))+itemName(a).toLowerCase(),()=>a<10?collect(a):a===15?fish():showCamp('craft',C.recipes.findIndex(r=>r[5]===a)),'data-missing="'+a+'"','sub')
   }
  }else out+=wide(r[3]?'house':'tick',r[3]?tr('Wybierz miejsce','Pick a spot'):n===7?title(7):tr('Wytwórz','Craft'),()=>r[3]?openPlan(n):go([13,n]),'id="produce"')
  out+=b(tr('Wróć do listy','Back to list'),()=>showCamp(tab),'plain')
 }
 el.innerHTML=out+'</div>'
 el.querySelectorAll('button[data-ui]').forEach(o=>o.onclick=buttons[+o.dataset.ui])
 el.scrollTop=scroll
}
function openPlan(n,move=0){
 if(!canAct()||me().inside)return
 if(!move&&R.reason(game,isle(),n)){showCamp('build',n);return}
 const [x,z,ang,roof]=R.suggested(game,n,move)
 close();act([22]);plan={n,x,z,ang,roof,move,k:isle(),stage:game.stage}
 $('play').classList.add('planning');$('blueprint').hidden=false
 planUI()
}
function cancelPlan(){
 plan=null;$('play').classList.remove('planning');$('blueprint').hidden=true;hud=''
}
function planUI(){
 if(!plan)return
 const {n,x,z,ang,roof,move}=plan
 const why=R.check(game,isle(),n,x,z,ang,move)
 $('placeInfo').innerText=[tr('Wskaż miejsce na wyspie','Pick a spot on the island'),tr('Za blisko wody','Too close to water'),tr('Zostaw miejsce na port i latarnię','Keep the harbour and beacon clear'),tr('Miejsce zajęte','This spot is taken'),tr('Zostaw przejście przed drzwiami','Keep the doorway clear')][why]
 $('placeInfo').className=why?'bad':''
 $('placeName').textContent=title(n)
 $('swatches').hidden=n!==6
 $('swatches').innerHTML=['#ee562f','#18ab9e','#f7a922'].map((col,i)=>'<button data-roof="'+i+'" aria-label="'+tr('Dach ','Roof ')+(i+1)+'" style="background:'+col+'">'+(roof===i?ic('tick'):'')+'</button>').join('')
 for(const el of $('swatches').children)el.onclick=()=>{plan.roof=+el.dataset.roof;planUI()}
 $('confirm').disabled=!!why
 $('confirm').innerHTML=ic('tick')+tr('Postaw','Place')
}
function commitPlan(){
 if(!plan||$('confirm').disabled)return
 const {n,x,z,ang,roof,move}=plan
 if(!move&&R.reason(game,isle(),n)){cancelPlan();showCamp('build',n);return}
 cancelPlan();act([10,n,x,z,ang,roof,move])
}
function changeZoom(f){
 zoom=R.limit(zoom*f,.68,2.52);store('zoom',zoom)
}
function gearHUD(){
 for(const [id,n,pl,en] of [['pack','pack','Plecak','Pack'],['craft','craft','Wytwarzaj','Craft'],['build','house','Buduj','Build'],['fish','fish','Łów','Fish'],['life','fire','Obóz','Camp']]){
  $(id).innerHTML=line(n,tr(pl,en));$(id).onclick=()=>id==='fish'?fish():showCamp(id)
 }
 $('closer').innerHTML=ic('plus');$('wider').innerHTML=ic('minus')
 $('closer').onclick=()=>changeZoom(.82);$('wider').onclick=()=>changeZoom(1.22)
 $('pause').innerHTML=ic('pause')
 $('stopPlan').innerHTML=ic('x');$('stopPlan').onclick=cancelPlan
 $('rotate').innerHTML=ic('rotate');$('rotate').onclick=()=>{plan.ang=(plan.ang+Math.PI/4)%(2*Math.PI);planUI()}
 $('confirm').onclick=commitPlan
 $('leaveFish').textContent=tr('Zwiń wędkę','Stop fishing');$('leaveFish').onclick=()=>act([22])
 $('rest').innerHTML=line('bed',tr('Śpij do rana','Sleep until dawn'));$('rest').onclick=()=>act([19])
 $('vitals').onclick=()=>showCamp('pack')
 $('task').onclick=()=>show('atlas')
}
function campFrame(p,k,sea){
 if(castOnReady){
  if(panel||sea||p.inside||lost||performance.now()>=rodRequestedUntil)castOnReady=false
  else if(game.tools&2){castOnReady=false;fish()}
 }
 if(plan&&(game.stage!==plan.stage||isle()!==plan.k||sea||p.inside))cancelPlan()
 if(promptFire&&!game.delay&&!panel&&!p.busy){promptFire=false;showCamp('life')}
 const hour=C.hour(game),night=C.light(game)<.42,f=!!p.fishing
 const time=new Date(Math.floor(hour*12)*300000).toISOString().slice(11,16)
 const key=[C.day(game),time,Math.floor(p.energy),!!p.inside,night,sea,f,C.bite(p),C.lit(game,k),lang,game.seq].join('.')
 if(drawState!==key){
  drawState=key
  $('vitals').innerHTML='<div>'+ic(night?'moon':'sun')+'<span>'+tr('Dzień ','Day ')+C.day(game)+'<b>'+time+'</b></span></div><div class="energy">'+ic('bolt')+'<i><u style="width:'+p.energy+'%"></u></i><b>'+Math.floor(p.energy)+'</b></div>'
  $('vitals').classList.toggle('low',p.energy<20)
  $('bar').hidden=$('zoom').hidden=sea||f||!!p.inside
  $('vitals').disabled=sea
  $('rest').hidden=!p.inside
  $('leaveFish').hidden=!f
  $('play').classList.toggle('indoor',!!p.inside)
  $('play').classList.toggle('angling',f)
  $('life').classList.toggle('lit',C.lit(game,k))
  if(panel==='camp')drawCamp()
  if(f&&C.bite(p)&&latestFish!==1)chime([722,1040])
  latestFish=+!!(f&&C.bite(p))
 }
 if(f||p.inside){
  $('pin').hidden=true
  $('task').querySelector('small').textContent=p.inside?islands()[k]:tr('Wędka','Fishing')
  $('task').querySelector('b').textContent=p.inside?tr('W domu','Indoors'):C.bite(p)?tr('Bierze!','A bite!'):tr('Obserwuj spławik','Watch the float')
  $('stock').innerHTML=p.inside?line('bolt',tr('Odpoczynek','Resting')):line('fish',game.bag[15]+' · '+weight(game.best))
  $('act').innerHTML=p.inside?line('return',tr('Wyjdź','Leave')):line('fish',C.bite(p)?tr('Zatnij!','Reel in!'):tr('Czekaj…','Wait…'))
 }
 $('act').classList.toggle('bite',f&&C.bite(p))
}
function feedback(e){
 if(panel==='camp')drawCamp()
 if(e.id!==uid&&e.id!=='')return
 const n=e.n
 if(e.type==='get')msg('+'+([4,6,8].includes(n)?2:1)+' '+itemName(n),resources[n],1130)
 if(e.type==='catch'){msg(tr(...C.fish[n])+' · '+weight(me().weight),'fish');chime([523,660,784,1046]);say('super')}
 if(e.type==='miss')msg(tr('Poczekaj na branie','Wait for the bite'),'fish',1200)
 if(e.type==='timber'){msg(tr('+4 drewna · +2 włókna · +1 kokos','+4 wood · +2 fibre · +1 coconut'),'tree');thump(148,.46,.54)}
 if(e.type==='made'){msg(title(n),tools[n]);chime([440,660,880])}
 if(e.type==='grow'){msg(tr('Wyspa powiększona','Island expanded')+' · '+game.size[isle()]+'/3','expand');changeZoom(Math.max(1,1.79/zoom));chime([330,554,880]);say('super')}
 if(e.type==='place'){chime([440,660,880]);if(game.builds[n]?.[3]===2){msg(tr('Obóz → Rozpal ognisko','Camp → Light fire'),'fire',2700);promptFire=true}else msg(tr('Gotowe!','Done!'),'tick')}
 if(e.type==='ignite'){msg(tr('Ognisko płonie','The fire is lit'),'fire');thump(300,.32,.4)}
 if(e.type==='mill')msg(tr('Tartak pracuje · 12 s','Sawmill running · 12 s'),'mill')
 if(e.type==='boards')msg(tr('+7 desek','+7 boards'),'board')
 if(e.type==='sleep'){msg(tr('Nowy poranek','A new morning'),'sun');chime([523,783,1046])}
 if(e.type==='eat')msg(tr('Energia +','Energy +')+C.food[n],'bolt')
}

const islands=()=>tr(['Laguna','Muszlowa','Ogrody Rafy'],['Lagoon','Shell Cay','Reef Gardens'])
const levels=()=>tr(['Dom pod palmą','Przystań','Rejs na Muszlową','Dom gościnny','Rejs na rafę','Dom koralowy','Powrót do Laguny','Dom sąsiadów','Latarnia','Święto wysp'],['Palm cottage','Boat dock','Sail to Shell Cay','Guest house','Sail to the reef','Coral lodge','Return to Lagoon','Neighbour’s house','Beacon','Island festival'])
function audioStart(){
 if(muted)return
 try{
  if(!ctx){
   ctx=new AudioContext;vol=ctx.createGain();vol.gain.value=.5;vol.connect(ctx.destination)
   const buf=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(.35-.2*Math.cos(i/d.length*2*Math.PI))
   const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter();hiss=ctx.createGain();filter.frequency.value=690;hiss.gain.value=.19
   source.buffer=buf;source.loop=true;source.connect(filter).connect(hiss).connect(vol);source.start()
  }
  ctx.resume().catch(()=>{})
 }catch{}
}
function chime(notes,gain=.21){
 if(!ctx||muted)return
 notes.forEach((v,i)=>{
  const o=ctx.createOscillator(),e=ctx.createGain(),t=ctx.currentTime+i*.088
  o.type='sine';o.frequency.setValueAtTime(v,t);o.frequency.exponentialRampToValueAtTime(v*.984,t+.18)
  e.gain.setValueAtTime(.001,t);e.gain.linearRampToValueAtTime(gain,t+.009);e.gain.exponentialRampToValueAtTime(.0001,t+.55)
  o.connect(e).connect(vol);o.start(t);o.stop(t+.6)
 })
}
function stopVoice(){current?.pause();clearTimeout(voiceTimer);$('voice').hidden=true}
function say(which){
 stopVoice();soundLine=which
 const v=$('voice');v.textContent=which==='super'?tr('Świetnie!','Great job!'):tr('Brawo!','Well done!');v.hidden=false
 voiceTimer=setTimeout(()=>v.hidden=true,1700)
 if(muted||!voiced)return
 current=new Audio(lang+'-'+which+'.mp3');current.volume=.72
 current.play().catch(e=>{if(e.name==='AbortError')return;clearTimeout(voiceTimer);v.innerHTML+=' <button>'+tr('Powtórz','Replay')+'</button>';v.querySelector('button').onclick=()=>say(which)})
}
function thump(f,length,level){
 if(!ctx||muted||ctx.state!=='running')return
 let o=ctx.createOscillator(),e=ctx.createGain(),t=ctx.currentTime
 o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.29,t+length)
 e.gain.setValueAtTime(level,t);e.gain.exponentialRampToValueAtTime(.0001,t+length)
 o.connect(e).connect(vol);o.start();o.stop(t+length+.01)
}
function soundToggle(){
 muted=!muted;store('muted',muted);stopVoice()
 if(muted)ctx?.suspend()
 else{audioStart();chime([523,784])}
 labels();if(panel)show(panel)
}
function labels(){
 gearHUD()
 document.documentElement.lang=lang;document.title=tr('Rozbitkowie','Castaways')+' • EDEK World'
 $('sign').src='logo-'+lang+'.svg';$('sign').alt=tr('Rozbitkowie','Castaways');$('lang').textContent=tr('EN','PL')
 $('audio').innerHTML=ic(muted?'mute':'sound');$('audio').ariaLabel=tr('Dźwięk','Audio');$('help').ariaLabel=tr('Zasady','How to play')
 $('solo').innerHTML=ic('sail')+'<b>'+(saved?tr('Kontynuuj','Continue'):tr('Graj solo','Play solo'))+'</b><small>'+(saved?islands()[R.isle(saved)]+' · '+Math.min(saved.stage+1,9)+'/9':tr('Nowa osada','New settlement'))+'</small>'
 $('online').innerHTML=ic('crew')+'<b>'+tr('Zagraj online','Play online')+'</b><small>'+tr('2 do 5 graczy','2 to 5 players')+'</small>'
 $('pause').ariaLabel=tr('Pauza','Pause');$('book').innerHTML=ic('map')+'Atlas';$('book').ariaLabel='Atlas'
 $('left').ariaLabel=tr('W lewo','Left');$('right').ariaLabel=tr('W prawo','Right');hud=''
}
function resetInput(){keys.clear();stick=[0,0];steer=0;$('stick').firstChild.style.transform=''}
function save(){
 if(online||mode==='menu'||!R.valid(game))return
 saved=structuredClone(game);unwritable=!store('world',saved)
}
function close(){
 if(!online&&!muted)ctx?.resume().catch(()=>{})
 if(muted)ctx?.suspend()
 $('overlay').hidden=true;panel='';resetInput()
}
function start(data=null,net=false){
 cancelPlan();promptFire=false;castOnReady=false;rodRequestedUntil=0;$('toast').hidden=true;drawState='';pending=[]
 online=net;uid=net?st().me:'solo'
 game=data||R.fresh(crypto.getRandomValues(new Uint32Array(1))[0])
 if(!net&&!game.crew.solo)game.crew.solo=R.newPlayer()
 if(!net)R.resettle(game)
 inputs={};lastInput={};remoteAct={};seen={};lastSeq=game.seq;lastBell=game.crew[uid]?.bell||0
 accepted=-1;sendSeq=0;lastSent=-1;hud='';mode='play';starStep=0
 $('menu').hidden=true;document.querySelector('header').hidden=true;$('play').hidden=false
 close();audioStart();chime([330,494,659]);if(!online)save()
}
function home(){
 cancelPlan();promptFire=false;castOnReady=false;rodRequestedUntil=0;$('toast').hidden=true
 if(online){online=false;P?.leave()}
 else save()
 mode='menu';online=false;uid='solo';game=R.fresh()
 close();stopVoice();$('menu').hidden=false;document.querySelector('header').hidden=false;$('play').hidden=true;labels()
}
function atlas(){
 const k=R.isle(game)
 let path='<svg class="map" viewBox="0 0 440 165"><rect width="440" height="165" rx="12" fill="#addfdc"/><g fill="none" stroke="#1b6772" opacity=".27">'
 for(let i=0;i<11;i++)path+='<path d="M0 '+i*17+'q20 -7 40 0'+('t40 0'.repeat(10))+'"/>'
 path+='</g><path d="M70 97Q126 -3 219 59T371 90Q201 162 70 97" fill="none" stroke="#14516c" stroke-dasharray="7 6" stroke-width="2.5"/>'
 islands().forEach((n,j)=>{
  let x=72+149*j,y=[89,50,82][j]
  path+='<g transform="translate('+x+' '+y+')"><path d="M-40 1Q-37 -29 -9 -24Q16 -39 31 -14T26 14Q-39 36 -40 1" fill="'+(game.stage>=[0,3,5][j]?'#82b946':'#85acaa')+'" stroke="#fff1ba" stroke-width="6"/><path d="M-10 5q6 -26 18 -13M-10 5v-17q-7 -13 -14 2m14 -1q8 -20 16 -9" fill="none" stroke="#215947" stroke-width="4"/><text y="47" text-anchor="middle" fill="#0c4055" font-size="16">'+n+'</text>'+(j===k?'<circle cx="18" cy="-9" r="9" fill="#e54a23" stroke="white" stroke-width="3"/>':'')+'</g>'
 })
 return path+'</svg>'
}
function show(kind){
 if(plan)cancelPlan()
 panel=kind;resetInput();stopVoice()
 if(!online&&mode!=='menu')ctx?.suspend()
 const paper=$('paper');paper.scrollTop=0;paper.className=kind;paper.innerHTML=''
 const html=v=>paper.insertAdjacentHTML('beforeend',v)
 const head=v=>html('<small>'+tr('Dziennik podróży','Travel journal')+'</small><h2>'+v+'</h2>')
 const para=v=>html('<p>'+v+'</p>')
 function btn(str,fn,cls=''){
  let b=document.createElement('button');b.innerHTML=str;b.className=cls;b.onclick=fn;paper.append(b);return b
 }
 const audioBtns=()=>{
  btn(ic(muted?'mute':'sound')+tr('Dźwięk','Sound'),soundToggle)
  btn(tr('Głos ','Voice ')+(voiced?tr('wł.','on'):tr('wył.','off')),()=>{voiced=!voiced;store('voiced',voiced);show(kind)})
  btn(tr('English','Polski'),toggleLang)
  if(soundLine)btn(tr('Powtórz','Replay'),()=>{audioStart();say(soundLine)})
 }
 if(kind==='camp'){drawCamp();$('overlay').hidden=false;return}
 if(kind==='help'){
  head(tr('Pierwszy dzień','Your first day'))
  para(tr('Zacznij od plecaka. Wybierz drewno i kamień, a potem wytwórz piłę. Dotknij palmy, by zdobyć więcej drewna, kokos i włókna.','Open the pack. Gather wood and stone and craft a saw. Tap a palm for more wood, a coconut and fibre.'))
  para(tr('Buduj otwiera plan wyspy. Wybierz miejsce dotykiem, obróć dom i zatwierdź. W zakładce Obóz możesz go przenieść lub wejść do środka.','Build opens an island plan. Tap a spot, turn the house and confirm. Use Camp to move it or go inside.'))
  para(tr('Z włókna i drewna zrób wędkę. Wybierz Łów i zatnij przy braniu. O zmroku rozpal ognisko w Obozie, zjedz coś z plecaka albo prześpij noc w domu.','Make a rod from fibre and wood. Pick Fish and reel in at a bite. At dusk light a fire from Camp, eat from your pack or sleep indoors.'))
  para(tr('Kółko myszy lub dwa palce zmieniają zbliżenie. B otwiera budowę, C przepisy, I plecak, F wędkę, T piłę, M atlas.','Zoom with the mouse wheel or two fingers. B builds, C crafts, I opens your pack, F fishes, T cuts palms, M shows the atlas.'))
  para(tr('Dotknij drewna lub kamieni. Edek podejdzie i podniesie wybrany przedmiot. Przycisk ze znakiem surowca prowadzi do najbliższego znaleziska.','Tap logs or stones. Edek walks over and picks them up. The resource button leads to the nearest useful find.'))
  para(tr('Ruszaj się drążkiem lub WASD. Spacja zbiera i buduje. Na wodzie skręcaj strzałkami. Za każdy złoty krąg dostajesz 25 pkt.','Use the stick or WASD to move. Space gathers and builds. Steer with the arrows at sea. Each golden ring earns 25 points.'))
  para(tr('Wspólnie gracie z jednym zapasem i wynikiem. Każdy steruje własną łodzią. Gra solo zapisuje się na tym urządzeniu.','Share materials and scores online. Everyone steers their own boat. Solo progress is saved on this device.'))
  btn(tr('Rozumiem','Got it'),close,'hot');if(mode!=='menu')btn('Atlas',()=>show('atlas'))
  html('<hr>');audioBtns()
 }else if(kind==='atlas'){
  head(tr('Atlas archipelagu','Island atlas'));html(atlas())
  para((R.touring(game)?tr('Zwiedzanie','Tour'):((game.stage+1)+'/9 · '+levels()[game.stage]))+' · '+game.score+' '+tr('pkt','pts'))
  para(tr('Złote kręgi','Golden rings')+' · '+(game.crew[uid]?.stars||0)+'/12')
  if(!game.sea&&!me().inside)btn(ic('expand')+title(7)+' · '+game.size[isle()]+'/3',()=>showCamp('build',7))
  para(tr('Zdobądź 2 kręgi, żeby zapalić lampy w Lagunie. Przy 4 pojawią się proporczyki. Na kolejnych wyspach progi rosną o 4.','Earn 2 rings to light up the Lagoon and 4 for bunting. The next islands add 4 to each goal.'))
  html('<hr>');btn(tr('Wracaj na wyspę','Back to play'),close,'hot');btn(tr('Zasady','Guide'),()=>show('help'))
 }else if(kind==='pause'){
  head(online?tr('Załoga gra dalej','Crew still playing'):tr('Przystanek','Take a break'))
  para((unwritable?tr('Brak zapisu','Save unavailable'):online?islands()[R.isle(game)]:tr('Zapisano na tym urządzeniu','Saved on this device'))+' · '+game.score+' '+tr('pkt','pts'))
  btn(tr('Graj dalej','Resume'),close,'hot');btn('Atlas',()=>show('atlas'))
  btn(tr('Zasady','Guide'),()=>show('help'));html('<hr>');audioBtns();html('<hr>')
  if(online)btn(tr('Zaproś znajomych','Invite friends'),()=>{close();P.open()})
  else btn(tr('Nowa osada','New settlement'),()=>show('reset'))
  btn(online?tr('Opuść pokój','Leave room'):'Menu',home)
 }else if(kind==='reset'){
  head(tr('Nowa osada?','New settlement?'));para(tr('Nowa podróż zastąpi zapis tej wyspy. Rekord zostaje.','This journey replaces your saved island. Your record stays.'))
  btn(tr('Wróć','Back'),close);btn(tr('Zaczynam od nowa','Start over'),()=>start(),'hot')
 }else{
  head(tr('Latarnia świeci!','The beacon shines!'))
  html('<strong>'+game.score+' '+tr('pkt','pts')+'</strong>')
  para(tr('Trzy wyspy łączą się w osadę.','Three islands, one settlement.')+'<br>'+tr('Twój slalom','Your slalom')+' · '+(game.crew[uid]?.stars||0)+'/12 '+ic('star')+'<br>'+tr('Rekord','Best')+' · '+lastRecord)
  if(!online||lead())btn(tr('Zwiedzaj dalej','Explore'),()=>{R.command(game,uid,[4]);mode='play';close();save();if(online)broadcast()})
  if(!online)btn(tr('Jeszcze raz','Play again'),()=>start(),'hot')
  else if(lead()){
   btn(tr('Rewanż','Rematch'),hostStart,'hot')
   btn(tr('Do pokoju','Back to room'),()=>P.returnToRoom())
  }else para(tr('Gospodarz wybiera rewanż.','The host can start a rematch.'))
  btn(online?tr('Opuść pokój','Leave room'):'Menu',home)
 }
 $('overlay').hidden=false
}
function toggleLang(){
 stopVoice();lang=tr('en','pl');store('language',lang)
 try{localStorage.setItem('edek.lang',lang)}catch{}
 const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);labels();if(panel)show(panel)
}
if(!R.valid(saved)||!saved.crew.solo)saved=null
$('solo').onclick=()=>start(saved?structuredClone(saved):null)
$('online').onclick=()=>{audioStart();P?.open()}
$('lang').onclick=toggleLang;$('help').onclick=()=>show('help');$('audio').onclick=soundToggle
$('book').onclick=()=>show('atlas');$('pause').onclick=()=>{save();show('pause')}
$('act').onclick=$('pin').onclick=primary
labels();$('load').querySelector('span').textContent=tr('Rozbitkowie','Castaways')
function roster(){
 const ids=st().players
 for(const key of Object.keys(game.crew))if(!ids.includes(key)){delete game.crew[key];delete inputs[key]}
 for(const id of ids)if(!Object.hasOwn(game.crew,id)){
  const i=[0,1,2,3,4].find(n=>!Object.values(game.crew).some(p=>p.slot===n))
  if(i==null)break
  let p=R.newPlayer(i);if(R.isle(game))p.z=4.8
  game.crew[id]=p;R.resettle(game)
 }
}
function broadcast(){P.send({isles:1,op:'tide',n:++sendSeq,s:game})}
function hostStart(){
 if(!view||!st().connected||!lead())return
 start(null,true);roster();broadcast()
}
window.EWMatch={get ready(){return !!view},start:hostStart}
let pending=[],lost=false
addEventListener('edek:party',({detail:e})=>{
 if(e.type==='state'){
  if(!online)return
  if(!e.state.connected){
   lost=true;resetInput()
   if(!e.state.room){online=false;mode='menu';home()}
   return
  }
  lost=false
  if(lead()){roster();sendSeq=Math.max(sendSeq,accepted+1);broadcast()}
  else accepted=-1
  return
 }
 if(e.type!=='message'||!view||!st().connected||e.payload?.isles!==1||!st().players.includes(e.from))return
 const m=e.payload,from=e.from
 if(m.op==='tide'&&!lead()&&from===st().host&&R.valid(m.s)&&Number.isSafeInteger(m.n)&&m.s.crew[st().me]&&Object.keys(m.s.crew).every(x=>st().players.includes(x))){
  if(!online||game.seed!==m.s.seed){start(m.s,true);pending=[]}
  if(m.n<=accepted)return
  let redraw=panel==='atlas'&&(game.roof!==m.s.roof||game.plot!==m.s.plot||game.stage!==m.s.stage);accepted=m.n;game=m.s;lost=false;if(redraw)show('atlas');if(mode==='result'&&R.touring(game)){mode='play';close()}P.resumeMatch?.(from)
 }else if(m.op==='pad'&&online&&lead()&&m.seed===game.seed&&Object.hasOwn(game.crew,from)){
  if(!Array.isArray(m.axes)||m.axes.length!==2||!m.axes.every(v=>Number.isFinite(v)&&Math.abs(v)<=1))return
  inputs[from]=m.axes;lastInput[from]=performance.now()
  if(Array.isArray(m.a)&&m.a.length<=7&&m.a.every(Number.isFinite)&&m.a.length&&Number.isInteger(m.i)&&m.i!==(remoteAct[from]||0)){
   remoteAct[from]=m.i;R.command(game,from,m.a)
  }
 }
})
let cmdId=0
function act(c){
 if(mode!=='play'||(panel&&![3,5,21].includes(c[0]))||lost||(game.stage>=9&&!R.touring(game)))return
 audioStart()
 if(online&&!lead()){
  castOnReady=false
  rodRequestedUntil=c[0]===13&&c[1]===1?performance.now()+2400:0
  pending=c;cmdId++;lastSent=-1
 }
 else{R.command(game,uid,c);if(c[0]===21){drawCamp();save()}else if([10,13,14,15,18,19,20].includes(c[0]))save()}
}
function direction(){
 const v=(a,b)=>+(keys.has(a)||keys.has(b))
 if(panel||plan||P?.isOpen||document.hidden)return [0,0]
 return [R.limit(v('KeyD','ArrowRight')-v('KeyA','ArrowLeft')+stick[0]+steer,-1,1),R.limit(v('KeyS','ArrowDown')-v('KeyW','ArrowUp')+stick[1],-1,1)]
}
addEventListener('keydown',e=>{
 if(e.repeat||mode!=='play'||P?.isOpen)return
 if(plan){
  if(e.code==='Escape')cancelPlan()
  else if(e.code==='KeyR')$('rotate').click()
  else if(e.code==='Enter'||e.code==='Space'){e.preventDefault();commitPlan()}
  else if(e.code.startsWith('Arrow')){
   plan.x+=.22*((e.code==='ArrowRight')-(e.code==='ArrowLeft'));plan.z+=.22*((e.code==='ArrowDown')-(e.code==='ArrowUp'));planUI()
  }
  return
 }
 if(e.code==='Escape'||e.code==='KeyP'){panel?close():show('pause');return}
 if(panel)return
 if(!game.sea){
  const t={KeyB:'build',KeyC:'craft',KeyI:'pack',KeyH:'life'}[e.code]
  if(t){showCamp(t);return}
  if(e.code==='KeyF'&&!me().inside){fish();return}
  if(e.code==='KeyT'&&!me().inside){chop();return}
  if(e.key==='+'||e.key==='=')changeZoom(.84)
  if(e.key==='-')changeZoom(1.2)
 }
 if(e.code==='KeyM'){show('atlas');return}
 if(e.code==='Space'||e.code==='KeyE'){e.preventDefault();primary();return}
 keys.add(e.code)
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',resetInput)
addEventListener('pagehide',save)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){save();resetInput();ctx?.suspend();current?.pause()}
 else if(!muted&&(!panel||online))ctx?.resume().catch(()=>{})
})
const joy=$('stick')
function drag(e){
 const b=joy.getBoundingClientRect()
 const x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,d=Math.max(b.width*.32,Math.hypot(x,y))
 stick=[x/d,y/d];joy.firstChild.style.transform='translate('+x/d*b.width*.27+'px,'+y/d*b.height*.27+'px)'
}
joy.onpointerdown=e=>{audioStart();joy.setPointerCapture(e.pointerId);drag(e)}
joy.onpointermove=e=>{if(joy.hasPointerCapture(e.pointerId))drag(e)}
joy.onlostpointercapture=resetInput
for(let n of ['left','right']){
 let el=$(n);el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);steer=n==='left'?-1:1}
 el.onlostpointercapture=()=>steer=0
}
const world=$('world'),touches=new Map()
let pinchStart=0,zStart=1,dragging=false
const spread=()=>{const [a,b]=[...touches.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])}
function position(e){
 const pt=view.point(e.clientX,e.clientY)
 if(pt&&plan){
  plan.x=Math.round(pt[0]*20)/20;plan.z=Math.round(pt[1]*20)/20;planUI()
 }
}
world.addEventListener('wheel',e=>{
 if(mode==='play'&&!panel&&!game.sea&&!plan){e.preventDefault();changeZoom(e.deltaY>0?1.13:.88)}
},{passive:false})
world.onpointerdown=e=>{
 if(mode!=='play'||panel)return
 world.setPointerCapture(e.pointerId)
 if(game.sea){steer=e.clientX<innerWidth*.5?-1:1;return}
 if(plan){position(e);return}
 touches.set(e.pointerId,[e.clientX,e.clientY])
 if(touches.size===2){pinchStart=spread();zStart=zoom;dragging=true}
}
world.onpointermove=e=>{
 if(plan&&world.hasPointerCapture(e.pointerId)){position(e);return}
 if(!touches.has(e.pointerId))return
 touches.set(e.pointerId,[e.clientX,e.clientY])
 if(touches.size===2&&pinchStart>0){zoom=R.limit(zStart*pinchStart/Math.max(1,spread()),.68,2.52)}
}
world.onpointerup=e=>{
 const tapped=touches.delete(e.pointerId)
 if(dragging){if(!touches.size){dragging=false;store('zoom',zoom)}return}
 if(!tapped||mode!=='play'||panel||plan||game.sea)return
 if(me()?.inside){
  const [x,z]=view.roomPoint(e.clientX,e.clientY)||[0,0]
  if(x< -1.32&&x> -3.2&&z<.35){act([19]);return}
  if(z>2.3){act([18]);return}
  act([23,x,z]);return
 }
 if(me()?.fishing){primary();return}
 let c=view.tap(e.clientX,e.clientY)
 if(!c)return
 if(c[0]===11){chop(c[1]);return}
 if(c[0]===16){fish();return}
 if(c[0]===98){
  const [,code,t]=c
  if(t===3||t===4)showCamp('craft')
  else if(t===16)showCamp('pack',-1,true)
  else if(t===6)act([17,code])
  else showCamp('life')
  return
 }
 act(c)
}
world.onlostpointercapture=e=>{steer=0;touches.delete(e.pointerId);if(!touches.size)dragging=false}
function onGameEvent(){
 let e=game.event
 if(game.seq!==lastSeq&&e){
  lastSeq=game.seq;save();feedback(e)
  if(e.type==='get'){thump(400,.14,.25);chime([392+55*e.n,659+55*e.n])}
  if(e.type==='build'){chime([330,494,659,988]);say('bravo')}
  if(e.type==='sail')chime([247,370,494])
  if(e.type==='arrive'){chime([440,554,659]);say('super')}
 }
 const b=game.crew[uid]?.bell||0
 if(b!==lastBell){
  lastBell=b
  if(b!==0){
   const ok=b>0
   chime(ok?[550,820,1100]:[262],ok?.21:.1)
   const flash=$('flash')
   flash.hidden=false;flash.className=ok?'hit':'miss'
   flash.innerHTML=(ok?ic('star')+ (R.touring(game)?tr('Celnie!','On target!'):'+25'):tr('Obok!','Just missed!'))+' · '+Math.abs(b)+'/4'
   flash.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0',offset:.19},{opacity:1,offset:.77},{opacity:0,translate:'0 -8px'}],{duration:1200})
   clearTimeout(flash.timeout);flash.timeout=setTimeout(()=>flash.hidden=true,1200)
  }
 }
 if(game.stage===9&&!R.touring(game)&&game.delay<=0&&mode==='play'){
  save();mode='result';let k='best'+(online?Object.keys(game.crew).length:1)
  lastRecord=Math.max(read(k,0),game.score);store(k,lastRecord)
  show('result');if(!muted){ctx?.resume();chime([392,494,587,784,988]);say('bravo')}
 }
}
function update(info){
 const p=game.crew[uid],k=R.isle(game),step=game.stage,sea=game.sea>0
 if(!p)return
 let idx=R.next(game,p),r=R.items[k][idx]?.[2]
 const key=[step,game.roam,game.hits,game.bag,idx,sea,p.stars,game.score,lang,!!p.target,lost,game.delay>0,p.action,p.inside,!!p.fishing,!!C.bite(p)].join(':')
 if(hud!==key){
  hud=key
  $('task').querySelector('small').textContent=lost?tr('Łączenie…','Reconnecting…'):sea?tr('Kurs','Sailing')+' · '+islands()[(k+1)%3]:islands()[k]+' · '+Math.min(9,step+1)+'/9'
  $('task').querySelector('b').textContent=sea?tr('Trafiaj w kręgi','Aim for the rings'):R.touring(game)?tr('Rejs','Sail')+' · '+islands()[(k+1)%3]:levels()[step]
  let stock=sea?ic('star')+(R.touring(game)?game.hits:p.stars+'/12'):(R.sites[step]?.[3]||[]).map((count,i)=>count?'<span class="'+(game.bag[i]>=count?'ok':'')+'">'+ic(resources[i])+Math.min(count,game.bag[i])+'/'+count+'</span>':'').join('')
  $('stock').innerHTML=stock||ic('sail')+tr('Pomost','Boat dock')
  $('stick').hidden=sea;$('act').hidden=sea||(step===9&&!R.touring(game));$('helm').hidden=!sea
  let sail=R.site(game)?.[4]==='Launch'
  let caption=idx===99?(sail?tr('Wypłyń','Set sail'):tr('Buduj','Build')):tr(['Drewno','Kamień','Muszla','Koral'],['Wood','Stone','Shell','Coral'])[r]
  if(idx<0)caption=tr('Zapasy','Supplies')
  if(p.target)caption=tr('Zatrzymaj','Stop')
  if(p.busy>0)caption=p.action==='cut'?tr('Ścinam','Cutting'):tr('Gotowe!','Done!')
  $('act').innerHTML=ic(p.action==='cut'?'saw':p.target?'x':idx===99?sail?'sail':'house':resources[r]||'arrow')+'<span>'+caption+'<small>'+tr('Spacja','Space')+'</small></span>'
  $('pin').innerHTML=ic(idx===99?sail?'sail':'house':resources[r]||'arrow');$('pin').ariaLabel=caption
 }
 campFrame(p,k,sea)
 let pin=$('pin')
 pin.hidden=info.tags.length>=3||!info.pin||(step===9&&!R.touring(game))||!!p.target||p.busy>0||game.delay>0
 if(!pin.hidden){
  let [x,y,z]=info.pin
  const [hx,hy]=info.hero,space=innerHeight*.098/zoom
  if(Math.abs(x-hx)<38+space*.3&&Math.abs(y-hy-20)<space+24)y=hy-space-10
  pin.style.left=R.limit(x,34,innerWidth-34)+'px';pin.style.top=R.limit(y,innerHeight<480?105:145,innerHeight-115)+'px'
 }
 const holder=$('tags'),placed=[]
 if(info.tags.length!==holder.children.length)holder.replaceChildren(...info.tags.map(()=>document.createElement('span')))
 info.tags.forEach(([id,[x,y,z],col],i)=>{
  let tag=holder.children[i]
  let text=P.nameOf(id)
  if(info.tags.length>=3&&innerWidth<620){
   const last=text.split(' ').pop()
   text=info.tags.some(([other])=>other!==id&&P.nameOf(other).split(' ').pop()===last)?text:last
  }
  if(tag.textContent!==text)tag.textContent=text
  tag.hidden=z>1||x<0||x>innerWidth||y<62||y>innerHeight
  const w=Math.min(168,text.length*7+19)
  x=R.limit(x,10+w/2,innerWidth-w/2-9)
  if(tag.hidden)return
  if(innerWidth<640&&x<74+w*.5&&Math.abs(y-innerHeight*.5)<96)x=76+w*.5
  const bx=pin.hidden?0:parseFloat(pin.style.left),by=pin.hidden?0:parseFloat(pin.style.top)
  if(Math.abs(x-bx)<w/2+26&&Math.abs(y-by)<53)y=by-59
  for(let tries=0;tries<7;tries++){
   let collides=placed.some(([xx,yy,ww])=>Math.abs(x-xx)<(w+ww)*.5+6&&Math.abs(y-yy)<28)
   let head=info.tags.some(([other,[u,v]])=>other!==id&&Math.abs(x-u)<w*.5+22&&y>v-4&&y<v+94)
   const partyTools=y>innerHeight*.5-71&&y<innerHeight*.5+101&&x-w*.5<(y<innerHeight*.5-18?106:57)
   if(!collides&&!head&&!partyTools)break
   y-=29
  }
  if(y<95){tag.hidden=true;return}
  placed.push([x,y,w])
  tag.style.left=x+'px';tag.style.top=y+'px';tag.style.borderBottomColor='#'+col.toString(16).padStart(6,'0')
 })
}
let prev=0,lastSave=0,frameCount=0,metrics={},lastPing=0
function frame(now){
 if(prev&&now-prev<14){requestAnimationFrame(frame);return}
 const dt=Math.max(.001,Math.min(.125,(now-prev)/1000||.016));prev=now
 if(online&&st().connected&&now-lastPing>1000){lastPing=now;if(lead())roster()}
 if(mode==='play'&&!lost&&(!panel||online)&&(!online||st().connected)){
  inputs[uid]=direction()
  if(!online||lead()){
   for(let id in inputs)if(id!==uid&&now-(lastInput[id]||0)>420)inputs[id]=[0,0]
   let left=dt
   while(left>.00001){const d=Math.min(left,1/60);R.tick(game,inputs,d);left-=d}
  }
  const hero=game.crew[uid]
  if(hero?.walk>.1&&!game.sea){
   starStep+=dt*hero.walk
   if(starStep>.369){starStep%=.369;thump(hero.z>5.25?310:175,.094,.084)}
  }
  if(hiss&&ctx?.state==='running')hiss.gain.setTargetAtTime(game.sea?.39:.18,ctx.currentTime,.4)
  onGameEvent()
  if(!online&&now-lastSave>1650){lastSave=now;save()}
 }
 if(online&&!lost&&st().connected&&(lastSent<0||now-lastSent>=78)){
  if(lead())broadcast()
  else if(mode==='play'){P.send({isles:1,op:'pad',axes:inputs[uid]||[0,0],seed:game.seed,i:cmdId,a:pending});pending=[]}
  lastSent=now
 }
 const info=view.render(game,uid,mode,dt,zoom,plan)
 if(mode!=='menu')update(info)
 frameCount++;metrics={calls:info.draws,triangles:info.tris,frameCount}
 requestAnimationFrame(frame)
}
if(['localhost','127.0.0.1'].includes(location.hostname))Object.defineProperty(window,'islandReport',{get(){return {game:structuredClone(game),uid,mode,panel,metrics,online,muted,lang,plan:plan&&{...plan},zoom}}})
makeView($('world')).then(v=>{
 view=v;frame(performance.now());$('load').hidden=true;$('deck').hidden=false
}).catch(e=>{
 view=null;console.error(e);$('load').innerHTML='<p>'+tr('Wyspa się nie wczytała. Sprawdź WebGL2.','Could not load the island. Check WebGL2.')+'</p><button>'+tr('Spróbuj ponownie','Retry')+'</button>';$('load').querySelector('button').onclick=()=>location.reload()
})
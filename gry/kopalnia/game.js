import {H,create,control,tick,pack,unpack,miner,level,weight,cap,need,index,sites,prices,unload} from './simulation.js?v=27b'
import {art} from './art.js'
import {makeView,colors,team,playerLabel} from './view.js?v=27b'
const $=q=>document.getElementById(q),party=window.EdekParty,query=new URLSearchParams(location.search)
function read(k,d){try{return localStorage.getItem(k)??d}catch{return d}}
function write(k,v){try{localStorage.setItem(k,v)}catch{}}
let lang=query.get('lang')||read('edek.lang','pl')
if(lang!=='en')lang='pl'
const pl=lang==='pl',t=(a,b)=>pl?a:b
write('edek.lang',lang);document.documentElement.lang=lang;document.title=t('Kopalnia','Mine')+' | EDEK World'
const biomes=t(['Miedziana Sień','Błękitny Lód','Serce Magmy'],['Copper Hall','Blue Ice','Magma Heart'])
const loot=t(['Miedź','Lazuryt','Rubin'],['Copper','Azure','Ruby'])
const order=t(['Wykuj kilof II','Wykuj kilof III','Dostarcz rubiny'],['Forge pick II','Forge pick III','Deliver rubies'])
const hints={empty:t('Podejdź do skały lub rozładuj wagon.','Approach rock or unload your cart.'),edge:t('Koniec tunelu. Zmień kierunek.','Tunnel edge. Try another direction.'),full:t('Brak miejsca. Oddaj ładunek w sklepie.','Too heavy. Unload at the shop.'),gear:t('Twarda skała. Ulepsz kilof w sklepie.','Hard rock. Upgrade your pick at the shop.')}
const ore=art
const best=()=>Number(read('kopalnia.best.'+(net?'team':'solo'),0))||0
const titles={pause:t('Pauza','Pause'),sound:t('Dźwięk','Sound'),strike:t('Mocny cios','Power strike'),lang:t('Język','Language'),view:t('Szerszy widok','Wide view')}
for(const [id,title] of Object.entries(titles))$(id).setAttribute('aria-label',title)
function title(id,v){$(id).querySelector('span').textContent=v}
title('solo',t('Graj solo','Play solo'));title('party',t('Zagraj online','Play online'))
title('base',t('Sklep','Shop'));title('view',t('Skan','Scan'))
$('manual').innerHTML=art('book')+t('Jak grać?','How to play')
$('showcase').innerHTML=art('cart')+t('Sklep','Shop')
$('party').setAttribute('aria-label',t('Zagraj online','Play online'))
$('party').querySelector('span').innerHTML=t('Online','Online')+' <em>2-5</em>'
$('view').querySelector('svg').outerHTML=art('map')
$('base').querySelector('svg').outerHTML=art('cart')
$('strike').innerHTML=art('forge')+'<kbd>'+t('SPACJA','SPACE')+'</kbd>'
$('burst').setAttribute('aria-label',t('Impuls','Pulse'))
$('burst').innerHTML=art('coil')+'<kbd>R</kbd><b></b>'
$('burst').onclick=()=>{if(me.charge===100)send(13);else note(t('Kop dalej, by naładować impuls','Keep digging to charge the pulse'))}
$('lang').textContent=t('EN','PL');$('lang').onclick=()=>{let u=new URL(location.href);u.searchParams.set('lang',t('en','pl'));location.replace(u)}
$('sign').src='logo-'+lang+'.webp';$('sign').className=lang;$('sign').alt=t('Kopalnia','Mine')
$('motto').textContent=t('Serce Góry','Heart of the Mountain')
$('keys').textContent=t('WASD  Ruch     Q / E  Plany     B  Sklep     V  Skan','WASD  Move     Q / E  Layers     B  Shop     V  Scan')
for(const [i,b] of [...document.querySelectorAll('[data-dir]')].entries()){
 let k=Number(b.dataset.dir)
 const text=t(['','Lewo','Prawo','Góra','Dół','↙ Bliżej','↗ W głąb'],['','Left','Right','Up','Down','↙ Near','↗ Far'])[k]
 if(k>4)b.textContent=text
 b.setAttribute('aria-label',text)
}
let muted=read('kopalnia.mute',0)==='1',ac,mix,voice=new Audio(),subTimer,voiceKey='',retry=false
document.body.append(voice);voice.preload='auto';voice.volume=.8
const lines={yes:t('Brawo!','Nice find!'),win:t('Brawo, ale z ciebie zuch!','Wow, you did it! Great job!')}
function soundUI(){$('sound').classList.toggle('off',muted);$('sound').setAttribute('aria-pressed',String(!muted))}
soundUI()
function arm(){
 if(muted)return
 try{
  if(!ac){ac=new AudioContext();mix=ac.createGain();mix.gain.value=.5;mix.connect(ac.destination)}
  if(ac.state==='suspended')ac.resume().catch(()=>{})
 }catch{}
}
addEventListener('pointerdown',arm,true);addEventListener('keydown',arm,true)
function tone(f,end,len,vol,at=0,wave='sine'){
 if(!ac||muted||paused)return
 const g=ac.createGain(),o=ac.createOscillator(),t=ac.currentTime+at
 o.type=wave;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(g);g.connect(mix);o.start(t);o.stop(t+len+.02)
}
function sfx(k,n){
 if(k==='burst'){
  tone(155,35,.77,.62,0,'triangle');tone(1600,66,.42,.25);tone(70,260,.27,.39,.2)
 }else if(k==='core'){[330,495,660,990,1320,1660,1980].forEach((f,i)=>tone(f,f*1.03,.63,.24,.065*i))}
 else if(k==='step')tone(109,49,.108,.13)
 else if(['chip','crack','perfect'].includes(k)){
  tone(215,45,.21,.56,0,'triangle');tone(1882,688,.09,.19,0,'triangle');tone(94,35,.18,.24,.055)
  for(let i=0;i<5;i++)tone(220+Math.random()*599,115,.064,.08,.04+i*.024,'triangle')
  if(n>1&&n<5&&k!=='crack')for(let j of [0,1,2])tone(495*[1,1.25,1.5][j],505*[1,1.25,1.5][j],.38,.21,.04+j*.083)
  if(k==='perfect')tone(1410,1650,.43,.16)
 }else if(k==='bank'||k==='leave'){tone(236,389,.42,.3,0,'triangle');tone(470,589,.32,.23,.17)}
 else [330,415,495,660,830,990].slice(0,k==='win'?6:4).forEach((f,i)=>tone(f,f,.54,.24,i*.09))
}
function quiet(){voice.pause();voiceKey='';clearTimeout(subTimer);$('caption').hidden=true}
function speak(k){
 quiet();voiceKey=k;retry=false
 const el=$('caption');el.textContent=lines[k];el.hidden=false
 const close=()=>{clearTimeout(subTimer);subTimer=setTimeout(()=>{if(voiceKey===k)quiet()},450)}
 if(muted){subTimer=setTimeout(quiet,2100);return}
 voice.onended=close
 voice.volume=pl?(k==='yes'?.57:.77):.9
 voice.src=lang+'-'+k+'.mp3'
 voice.play().catch(()=>{if(voiceKey!==k||muted)return;retry=true;el.textContent=lines[k]+' · '+t('Ponów','Retry')})
}
$('caption').onclick=()=>retry?speak(voiceKey):quiet()
$('sound').onclick=()=>{muted=!muted;write('kopalnia.mute',muted?'1':'0');soundUI();if(muted){ac?.suspend();if(voiceKey)speak(voiceKey)}else{arm();tone(690,770,.2,.26)}}
const state=()=>party?.state??{},host=()=>state().me===state().host
let ready=false,net=false,s=create(['solo'],27),me=s.p[0],view,screen='menu',page='',wide=false,held=0,pressTime=0,seen=0,seq=0,recv=0,round=0,paused=false,said=false,newRecord=false,lastPanel='',offline=false
function button(id,str,cl=''){return '<button class="'+cl+'" id="'+id+'">'+str+'</button>'}
function panel(key,html){
 const prior=page===key?$('paper').scrollTop:0
 $('paper').dataset.page=key;page=key;$('mask').hidden=!key;$('paper').innerHTML=html||'';lastPanel=''
 if(key){release();$('paper').scrollTop=prior}
}
function setMode(m){
 screen=m;document.body.classList.toggle('online',net);$('menu').hidden=$('lang').hidden=m!=='menu';$('pause').hidden=$('hud').hidden=m!=='live'
 $('best').innerHTML=art('cup')+t('Rekord ','Best ')+best()
}
const lampColors=['#ffdda1','#40f7ff','#b49aff','#ff759b']
let selected=Number(read('kopalnia.tint',0)),lastBuy='',noteTimer
function tint(){view.tint(lampColors[selected]||lampColors[0])}
function award(n){write('kopalnia.medal.'+n,1)}
let coreNote='',coreUntil=0
function note(v){
 if(!v)coreUntil=0
 clearTimeout(noteTimer)
 $('burstNote').innerHTML=v
 if(v)noteTimer=setTimeout(()=>$('burstNote').innerHTML='',1550)
}
function trophies(){
 const names=t(['Bursztyn','Lodowiec','Ametyst','Malina'],['Amber','Glacier','Amethyst','Berry'])
 const tests=t(['Na start','Zdobądź pierwszy rdzeń','3 celne ciosy w jednej grze','Ukończ wyprawę'],['Starter','Find the first core','3 perfect hits in one run','Finish a run'])
 panel('trophies','<small>'+t('Rekord solo ','Solo best ')+best()+'  ·  '+t('Zespół ','Team ')+Number(read('kopalnia.best.team',0))+'</small><h1>'+t('Moja czołówka','My headlamp')+'</h1>'+lampColors.map((c,i)=>{
  const available=!i||read('kopalnia.medal.'+i,0)
  return '<button class="lamp" style="--shine:'+c+'" id="lamp'+i+'" '+(available?'':'disabled')+'><i></i><div>'+names[i]+'<small>'+tests[i]+'</small></div>'+(i===selected?'✓':available?t('Załóż','Equip'):'')+'</button>'
 }).join('')+button('back',t('Gotowe','Done'),'action'))
 lampColors.forEach((v,i)=>$('lamp'+i).onclick=()=>{selected=i;write('kopalnia.tint',i);tint();sfx('leave');trophies()})
 $('back').onclick=()=>panel('')
}
function help(){
 const guide=[
 ['core',t('Znajdź 3 rdzenie','Find 3 cores'),t('Przytrzymaj kierunek. Liczby przy strzałkach podają liczbę kroków do rdzenia. Q i E lub ↙ i ↗ zmieniają plan.','Hold a direction. The arrows show the steps to a core. Q and E or ↙ and ↗ switch layers.')],
 ['forge',t('Celuj w złoto','Hit the gold'),t('Gdy kilof rozbłyśnie, dotknij go lub naciśnij spację. Rozbijesz skałę jednym ciosem i dostaniesz 3 monety.','When the pick glows, tap it or press Space. Break rock in one swing and earn 3 coins.')],
 ['coil',t('Wyzwól impuls','Fire a pulse'),t('Naładuj go kopaniem i użyj R lub błyskawicy. Po znalezieniu rdzenia przez 12 sekund każdy blok daje 4 monety.','Dig to charge it. Press R or tap the bolt. After a core, every block pays 4 coins for 12 seconds.')],
 ['cart',t('Oddaj ładunek','Unload cargo'),t('B lub Sklep. Rdzeń i surowce otwierają kolejny poziom. Na końcu oddaj rubiny. W drużynie dzielicie sprzęt i złoto.','B or Shop. The core and ore open the next level. Finish by delivering rubies. Teams share gear and gold.')]]
 panel('help','<small>'+t('Szyb 27','Shaft 27')+'</small><h1>'+t('Serce Góry','Mountain Heart')+'</h1>'+guide.map(([k,a,b])=>'<p class="guide">'+art(k)+'<span><strong>'+a+'</strong><br>'+b+'</span></p>').join('')+button('back',t('Rozumiem','Got it'),'action'))
 $('back').onclick=()=>{panel('');if(paused)pause()}
}
$('best').onclick=trophies;$('showcase').onclick=()=>workshop(true)
function begin(game,id,online){
 quiet();note('');lastBuy='';s=game;me=s.p.find(p=>p.id===id);net=online;round=s.seed;seen=0;seq=0;held=0;said=false;wide=false;paused=false;offline=false;recv=performance.now();newRecord=false
 panel('');setMode('live');sfx('leave')
}
function solo(){begin(create(['solo'],crypto.getRandomValues(new Uint32Array(1))[0]),'solo',false)}
function menu(){
 if(net){net=false;party?.leave()}
 net=false;quiet();s=create(['solo'],27);me=s.p[0];round=0;held=0;wide=false;offline=false;paused=false;panel('');setMode('menu')
}
function pause(){
 if(screen!=='live'||s.end||me.shop)return
 paused=true;voice.pause()
 panel('pause','<small>'+t('Szyb 27','Shaft 27')+'</small><h1>'+t('Przerwa','Take a break')+'</h1><p>'+ (net?t('Pozostali gracze nadal kopią.','Your team is still mining.'):t('Wyprawa zatrzymana.','Expedition paused.'))+'</p>'+button('resume',t('Wracam','Resume'),'action')+'<div class="row">'+button('rules',t('Jak grać?','How to play'))+button('tog',t('Dźwięk','Sound'))+button('exit',net?t('Wyjdź z pokoju','Leave room'):t('Menu','Menu'))+'</div>')
 $('resume').onclick=resume;$('rules').onclick=help;$('exit').onclick=menu
 const tog=$('tog');tog.textContent+=muted?' ×':' ✓';tog.onclick=()=>{$('sound').click();tog.textContent=t('Dźwięk','Sound')+(muted?' ×':' ✓')}
}
function resume(){paused=false;panel('');if(voiceKey&&!retry&&!muted&&!voice.ended)voice.play().catch(()=>{})}
function sockets(count){
 return '<div class="sockets">'+[0,1,2].map(n=>'<i class="'+(n<count?'lit':'')+'">'+art('core')+'</i>').join('')+'</div>'
}
function workshop(preview=false){
 const key=[s.lv,s.cores,s.cart,s.motor,s.coil,s.gold,...s.stock].join()
 if(page==='shop'&&lastPanel===key)return
 let grade=s.lv
 const rows=[
 ['forge',8,t('Kilof','Pickaxe'),grade,t(['Otwiera lód od 6 m','Otwiera magmę od 12 m','Złoża rubinów otwarte'],['Opens ice at 6 m','Opens magma at 12 m','Ruby deposits open'])],
 ['cart',9,t('Wagonik','Cart'),s.cart,t(['Udźwig 6 → 12 kg','18 kg i autozwóz¹','18 kg i autozwóz¹'],['Carry 6 → 12 kg','18 kg and auto-haul¹','18 kg and auto-haul¹'])],
 ['motor',11,t('Napęd','Drive'),s.motor,t(['Ciosy szybsze o 25%','Tempo 125 → 150%','Tempo 150%'],['25% faster swings','Speed 125 → 150%','Speed 150%'])],
 ['coil',12,t('Impuls','Pulse'),s.coil,t(['Zasięg 1 → 2 pola','Zasięg 2 → 3 pola','Zasięg 3 pola'],['Range 1 → 2 blocks','Range 2 → 3 blocks','Range 3 blocks'])]
 ]
 function plan([id,cmd,label,g,notes]){
  const main=id==='forge',price=main?need(s):prices[id][g],done=g===2,got=s.cores>grade
  const can=main?s.stock[g]>=price&&got:s.gold>=price
  const cost=done?'MAX':main?art('core')+(got?'✓':'1')+' '+ore(g)+price:art('gold')+price
  const pips=[0,1].map(n=>'<i class="'+(g>n?'on':'')+'"></i>').join('')
  return '<button id="'+id+'" class="plan '+(done?'complete':can?'ready':'')+(lastBuy===id?' just':'')+'" '+(done||!can||preview?'disabled':'')+'><span class="reel">'+art(id)+'</span><span class="offer"><b>'+label+'<em>'+pips+'</em></b><small>'+notes[g]+'</small><span class="price">'+(can&&!done?t('Kup ','Buy '):'')+cost+'</span></span></button>'
 }
 const message=preview?t('Sprzęt działa do końca wyprawy.','Gear lasts until the end of the run.'):
 lastBuy?t('Ulepszono! ','Upgraded! ')+rows.find(r=>r[0]===lastBuy)[2]+' ✓':
 me.paid?t('Za dostawę ','Delivery bonus ')+art('gold')+' '+me.paid:
 s.cores===grade?t('Szukaj rdzenia w tunelu','Find a core in the mine'):t('Zebrano rdzeń','Core found')
 const html='<div class="till"><div><small>'+t('Szyb 27','Shaft 27')+'</small><h1>'+t('Sklep','Shop')+'</h1></div>'+sockets(s.cores)+'<div class="coins">'+art('gold')+s.gold+'</div></div>'+
 '<div class="receipt">'+message+'</div><div class="storage"><strong>'+t('Zapas','Stock')+'</strong>'+s.stock.map((n,i)=>'<span>'+ore(i)+'<u>'+loot[i]+'</u> '+n+'</span>').join('')+'</div>'+
 '<div class="shelves">'+rows.map(plan).join('')+'</div>'+
  (s.cart?'<div class="fine haul">'+t('¹ Sam wysyła miedź i lazuryt.','¹ Auto-hauls copper and azure.')+'</div>':'')+
 '<div class="fine">'+(grade===2?art('core')+' '+s.cores+'/3  '+ore(2)+' '+s.stock[2]+'/'+need(s):t('Za sztukę ','Per item ')+ore(0)+' 12  '+ore(1)+' 20  '+ore(2)+' 36 ' +art('gold'))+'</div>'+
 (preview?'<div class="row">'+button('back',t('Wróć','Back'))+button('lamps',t('Czołówki','Lamps'))+button('go',t('Graj solo','Play solo'),'action')+'</div>':button('down',t('Do kopalni','Back to mine')+'  ↓  '+me.d+' m','action'))
 panel(preview?'preview':'shop',html);lastPanel=key;lastBuy=''
 if(preview){$('back').onclick=()=>panel('');$('go').onclick=solo;$('lamps').onclick=()=>{trophies();$('back').onclick=()=>workshop(true)};return}
 for(const [id,cmd] of rows)$(id).onclick=()=>send(cmd)
 $('down').onclick=()=>send(7)
}
function result(refresh=false){
 if(page==='end'&&!refresh)return
 if(!refresh){
  newRecord=s.points>best();if(newRecord)write('kopalnia.best.'+(net?'team':'solo'),s.points)
 }
 paused=false;setMode('end')
 let h='<div class="victory">'+sockets(3)+'</div><small>'+t('Serce Góry   /   Rubiny w bazie','Mountain Heart   /   Rubies delivered')+'</small><h1>'+t('Wyprawa udana!','Expedition complete!')+'</h1><div class="stats"><b>'+s.points+t(' pkt',' pts')+'</b><strong>'+(newRecord?t('Nowy rekord!','New record!'):t('Rekord ','Best ')+best())+'</strong><b>'+Math.floor(s.time)+' s</b></div>'
 for(const p of s.p)h+='<p><b style="color:'+team[p.i]+'">'+(net?playerLabel(s,p,id=>party.nameOf(id)):'Edek')+'</b> · '+p.deep+' m · '+p.found+t(' szt.',p.found===1?' gem':' gems')+' · '+t('Ciosy z premią ','Bonus hits ')+p.clean+'/'+p.hits+'</p>'
 h+='<p>'+art('cup')+t(' Czołówka Malina dostępna w sklepie w menu.',' Berry headlamp available in the shop from the menu.')+'</p>'
 if(net&&host()&&state().players.length<2)h+='<p>'+t('Zaproś drugą osobę w pokoju, żeby zagrać ponownie.','Invite another player in the room to play again.')+'</p>'
 else if(!net||host())h+=button('again',t('Rewanż','Rematch'),'action')
 else h+='<p>'+t('Gospodarz wybiera rewanż.','The host can start a rematch.')+'</p>'
 h+='<div class="row">'+button('exit',t('Menu','Menu'))+(net&&host()?button('room',t('Pokój','Room')):'')+'</div>'
 panel('end',h);$('exit').onclick=menu
 if($('again'))$('again').onclick=()=>net?start():solo()
 if($('room'))$('room').onclick=()=>party.returnToRoom()
 if(!refresh)speak('win')
}
$('solo').onclick=solo;$('party').onclick=()=>party?.open();$('manual').onclick=help;$('pause').onclick=pause
let dirty=false,lastPacket=0
function publish(){
 if(!net||!host()||!state().connected)return
 party.send({k:'mine',n:++seq,s:pack(s)});lastPacket=performance.now();dirty=false
}
function start(){
 const room=state()
 if(!ready||!room.connected||!host()||room.players.length<2||room.players.length>5)return
 begin(create(room.players,crypto.getRandomValues(new Uint32Array(1))[0]),room.me,true);publish()
}
function send(cmd){
 if(!ready||screen!=='live'||offline||s.end)return
 if(!net||host()){control(s,me,cmd);dirty=true}
 else party.send({k:'move',r:round,c:cmd})
}
function sync(){
 const r=state()
 if(!net)return
 if(!r.room){net=false;menu();return}
 offline=!r.connected
 if(offline){held=0;return}
 if(!host())return
 for(const p of s.p.filter(p=>!r.players.includes(p.id)))unload(s,p)
 s.p=s.p.filter(p=>r.players.includes(p.id))
 for(const id of r.players)if(!s.p.some(p=>p.id===id)&&s.p.length<5){
  const free=[0,1,2,3,4].find(i=>!s.p.some(p=>p.i===i))
  s.p.push(miner(id,free))
 }
 me=s.p.find(p=>p.id===r.me)
 if(!me||!s.p.length){menu();return}
 if(s.end&&screen==='end')result(true)
 dirty=true
}
const rates=new Map()
window.addEventListener('edek:party',({detail})=>{
 if(detail.type==='state'){sync();return}
 const {payload:data,from}=detail,r=state()
 if(!ready||detail.type!=='message'||!r.connected||r.game!=='kopalnia'||!r.players.includes(from)||!data||r.me===from)return
 if(host()&&net&&data.k==='move'&&data.r===round&&Number.isInteger(data.c)&&data.c>=0&&data.c<=13){
  const now=performance.now(),rate=rates.get(from)??{n:0,t:now}
  if(now-rate.t>1000){rate.n=0;rate.t=now}
  if(++rate.n>28)return
  rates.set(from,rate)
  control(s,s.p.find(p=>p.id===from),data.c);dirty=true;return
 }
 if(from!==r.host||data.k!=='mine'||!Number.isInteger(data.n))return
 try{
  let next=unpack(data.s,r.players)
  if(!next||!next.p.some(p=>p.id===r.me)||data.n<=seq&&next.seed===round)return
  if(next.seed!==round||!net)begin(next,r.me,true)
  else{
   const redraw=screen==='end'&&next.end&&next.p.map(p=>p.id).join()!==s.p.map(p=>p.id).join()
   s=next;me=s.p.find(p=>p.id===r.me)
   if(redraw)result(true)
  }
  recv=performance.now();seq=data.n;offline=false;party.resumeMatch?.(from)
 }catch{}
})
window.EWMatch={get ready(){return ready},start}
const dirs={ArrowLeft:1,KeyA:1,ArrowRight:2,KeyD:2,ArrowUp:3,KeyW:3,ArrowDown:4,KeyS:4,KeyQ:5,KeyE:6}
function press(n){
 if(!n||screen!=='live'||page||party?.isOpen)return
 held=n;send(n);pressTime=performance.now();document.querySelector('[data-dir="'+n+'"]')?.classList.add('pressed')
}
function release(){
 if(held)send(0)
 held=0;document.querySelectorAll('.pressed').forEach(n=>n.classList.remove('pressed'))
}
function base(){release();send(7)}
$('base').onclick=base;$('view').onclick=()=>wide=!wide
$('strike').onpointerdown=e=>{e.preventDefault();send(10)}
$('strike').onclick=e=>{if(e.detail===0)send(10)}
for(const el of [...document.querySelectorAll('[data-dir]'),$('world')]){
 el.onpointerdown=e=>{
  if(screen!=='live'||page)return
  e.preventDefault();el.setPointerCapture(e.pointerId)
  press(+el.dataset.dir||view.direction(e.clientX,e.clientY))
 }
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=release
}
addEventListener('keydown',e=>{
 if(e.repeat||party?.isOpen||!ready||e.metaKey||e.ctrlKey||e.altKey)return
 let c=e.code
 if(c==='Escape'){
  if(['help','preview','trophies'].includes(page))$('back').click();else if(page==='pause')resume();else if(page==='shop')base();else if(!page)pause()
  return
 }
 if(c==='Enter'&&screen==='menu'&&!page&&!e.target.closest?.('button')){solo();return}
 if(screen!=='live'||page&&page!=='shop')return
 if(c==='KeyB'){base();return}
 if(page==='shop'){if(c==='Digit1')$('forge')?.click();if(c==='Digit2')$('cart')?.click();if(c==='Digit3')$('motor')?.click();if(c==='Digit4')$('coil')?.click();return}
 if(dirs[c]){e.preventDefault();release();press(dirs[c])}
 if(c==='Space'){e.preventDefault();send(10)}
 if(c==='KeyV')wide=!wide
 if(c==='KeyR')$('burst').click()
 if(c==='KeyP')pause()
})
addEventListener('keyup',e=>{if(held&&dirs[e.code]===held)release()})
addEventListener('blur',release)
addEventListener('visibilitychange',()=>{if(document.hidden){release();if(!net&&screen==='live'&&!page)pause()}})
function html(id,value){const el=$(id);if(el.dataset.value!==value){el.innerHTML=value;el.dataset.value=value}}
function updateUI(delay){
 if(screen!=='live')return
 if(s.end){result();return}
 if(me.shop){workshop();return}
 if(page==='shop')panel('')
 const l=level(me.d),n=s.lv,stock=s.stock[n],count=stock+me.b[n],full=weight(me)>=cap(s),m=me.move
 const beat=m?.type==='mine'?Math.min(1,(m.a+delay)/m.len):0
 $('strike').style.setProperty('--beat',beat*100+'%');$('strike').classList.toggle('sweet',beat>=.34&&beat<=.66)
 $('burst').style.setProperty('--charge',me.charge+'%');$('burst').classList.toggle('charged',me.charge===100)
 const energy=me.charge===100?t('Impuls','Pulse'):me.charge+'%'
 const meter=$('burst').querySelector('b');if(meter.textContent!==energy)meter.textContent=energy
 $('dial').dataset.lv=['I','II','III'][n]
 html('biome',biomes[l]);html('depth',me.d+' m · '+t('plan ','layer ')+(me.z+1)+'/3 · '+s.points+t(' pkt',' pts'))
 const lost=s.cores===n,enough=count>=need(s),goShop=full||!lost&&enough||me.until>s.time&&me.err==='full'
 let [x,d,z]=sites(s.seed)[n]
 if(!lost&&!enough){
  let nearest=100
  for(let dz=0;dz<3;dz++)for(let row=n*6;row<n*6+6;row++)for(let col=-6;col<=6;col++){
   if(s.wall[index(col,row,dz)]!==n+2)continue
   const dist=Math.abs(me.x-col)+Math.abs(me.d-row)+Math.abs(me.z-dz)*2
   if(dist<nearest){nearest=dist;x=col;d=row;z=dz}
  }
 }
 const route=(amt,a,b)=>amt?'<i>'+(amt>0?a:b)+Math.abs(amt)+'</i>':''
 const direction=route(d-me.d,'↓','↑')+route(z-me.z,'↗','↙')+route(x-me.x,'→','←')
 const aim=goShop?(enough&&!lost?order[n]:t('Oddaj ładunek','Unload cargo')):lost?t('Rdzeń ','Core ')+(s.cores+1)+'/3':loot[n]
 html('task','<div class="compass">'+(goShop?art('cart'):lost?art('core'):ore(n))+'</div><div class="aim">'+aim+'<div class="route">'+(goShop?t('↓ Sklep','↓ Shop'):direction)+'</div></div><b>'+ore(n)+Math.min(count,need(s))+'/'+need(s)+'</b>')
 html('purse',art('gold')+s.gold)
 html('rush',s.rush>s.time?art('gold')+t('+4 za blok · ','+4 per block · ')+Math.ceil(s.rush-s.time)+' s':'')
 html('bag',weight(me)+' / '+cap(s)+' kg<i style="--weight:'+weight(me)*100/cap(s)+'%"></i>')
 $('base').classList.toggle('wanted',goShop)
 $('view').classList.toggle('wanted',wide)
 let prompt=''
 if(offline||net&&!host()&&performance.now()-recv>2600)prompt=t('Wznawiamy połączenie…','Reconnecting…')
 else if(me.until>s.time&&me.err==='gear'&&lost)prompt=t('Twarda skała. Najpierw znajdź rdzeń','Hard rock. Find the core first')
 else if(me.until>s.time&&me.err==='gear'&&!enough)prompt=t('Zbierz materiał na kilof','Collect ore for your pick')
 else if(me.until>s.time)prompt=hints[me.err]||''
 else if(goShop)prompt=enough&&!lost&&n<2?t('Dostawa daje złoto i materiał do kucia','Deliveries earn gold and forging material'):n===2&&!lost&&enough?t('Wszystko gotowe! Oddaj rubiny','All set! Return the rubies'):t('Większy wagon zmieści więcej','A bigger cart carries more')
 else if(!me.hits&&!me.deep)prompt=t('Przytrzymaj ↓, żeby kopać','Hold ↓ to mine')
 else if(me.hits<4)prompt=t('Złoty błysk? Spacja lub dotknij kilofa!','Gold flash? Press Space or tap the pick!')
 else if(wide)prompt=t('Skan · cyfry oznaczają plan złoża','Scan · numbers show ore layers')
 else if(z!==me.z&&d===me.d)prompt=z>me.z?t('W głąb · E lub ↗','Go farther · E or ↗'):t('Bliżej · Q lub ↙','Go nearer · Q or ↙')
 else if(me.combo>1)prompt=t('Seria celnych ciosów ×','Precision streak ×')+me.combo
 else if(me.charge===100&&me.bursts===0)prompt=t('Użyj impulsu · R lub błyskawica','Fire a pulse · R or lightning bolt')
 html('prompt',prompt)
 $('bag').style.color=full?'#ff9868':''
}
function events(){
 for(const ev of s.pulse){
  const [id,i,k,n]=ev;if(id<=seen)continue
  seen=id
  const isMine=i===me.i,gem=n>=2&&n<=4
  const smallTeam=s.p.length>2&&innerWidth<660
  if(isMine&&gem&&smallTeam&&['perfect','chip'].includes(k)&&performance.now()>coreUntil)note(ore(n-2)+' +1 '+loot[n-2])
  view.impact(ev,!isMine||smallTeam?'':k==='perfect'?t('Celnie!','Perfect!')+(gem?' +1':''):k==='chip'&&gem?'+1 '+loot[n-2]:'')
  if(isMine||['win','upgrade','cart','motor','coil','core'].includes(k))sfx(k,n)
  if(k==='core'){
   coreNote=art('core')+t('Rdzeń ','Core ')+n+'/3  +24 '+art('gold');coreUntil=performance.now()+1420;note(coreNote)
  }
  if(isMine&&k==='burst')note(performance.now()<coreUntil?coreNote+' · '+art('coil')+' ×'+n:art('coil')+t('Impuls × ','Pulse × ')+n)
  if(['cart','motor','coil','upgrade'].includes(k)&&me.shop)lastBuy=k==='upgrade'?'forge':k
  if(k==='core'&&n===1)award(1)
  if(isMine&&k==='perfect'&&me.clean>=3)award(2)
  if(k==='win')award(3)
  if(!said&&isMine&&gem&&(k==='chip'||k==='perfect')){said=true;speak('yes')}
 }
}
let last=performance.now(),prev=last
function step(now){
 const elapsed=Math.max(0,(now-prev)/1000);prev=now
 if(screen==='live'&&(!paused||net)&&!offline&&!s.end){
  if(held&&now-pressTime>=156){send(held);pressTime=now}
  if(!net||host()){
   let dt=Math.min(.35,elapsed)
   while(dt>0){const step=Math.min(1/60,dt);tick(s,step);dt-=step}
  }
 }
 if(net&&host()&&!offline&&now-lastPacket>(s.end?680:dirty?70:82))publish()
}
function draw(now){
 if(ready&&now-last<15.2){requestAnimationFrame(draw);return}
 step(now)
 const dt=Math.max(.001,Math.min(.16,(now-last)/1000));last=now
 const delay=net&&!host()?Math.max(0,Math.min(.105,(now-recv)/1000)):0
 events();updateUI(delay)
 view.frame(s,me,dt,screen,wide,delay,id=>party?.nameOf(id)||'Edek',audit)
 requestAnimationFrame(draw)
}
// A backgrounded host must continue to process the room during tab switches.
setInterval(()=>{if(net&&document.hidden&&ready)step(performance.now())},60)
let audit=null
if(query.has('review')&&['127.0.0.1','localhost'].includes(location.hostname)){
 window.inspectMine=()=>({s:pack(s),sites:sites(s.seed),me:me.i,screen,page,held,net,offline,stats:view?.stats(),seq})
 window.compareAngle=angle=>{audit=angle==null?null:{angle}}
}
try{
 view=await makeView($('world'));tint()
 setMode('menu');last=prev=performance.now();draw(last)
 $('loader').hidden=true;ready=true
}catch(e){
 console.error(e);$('loadText').textContent=t('Nie udało się otworzyć kopalni. Sprawdź WebGL2.','Could not load the mine. Check WebGL2.')
 const again=document.createElement('button');again.textContent=t('Ponów','Retry');again.onclick=()=>location.reload();$('loader').append(again)
}

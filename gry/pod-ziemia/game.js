(() => {
'use strict'
const $=id=>document.getElementById(id), M=DigMine, A=DigArt, S=DigSound
const copy=v=>JSON.parse(JSON.stringify(v)), args=new URLSearchParams(location.search)
let writable=true
function read(k){try{return localStorage.getItem(k)}catch{writable=false;return null}}
function data(k){try{return JSON.parse(read(k))}catch{return null}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{writable=false}}
const prefix='edek.pod-ziemia.v1.',safeLang=v=>['pl','en'].includes(v)?v:null
let lang=safeLang(args.get('lang'))||safeLang(read('edek.lang'))||safeLang(data('edek.pod-ziemia.v1.lang'))||(/^pl\b/i.test(navigator.language)?'pl':'en')
const t=(pl,en)=>lang==='pl'?pl:en,pts=()=>t('pkt','pts')
const seeded=/^-?\d+$/.test(args.get('seed'))&&Number.isSafeInteger(Number(args.get('seed')))
const random=()=>Math.floor(Math.random()*2147483647)
const seed=seeded?Number(args.get('seed')):random(),key=prefix+(seeded?'seed.'+seed:'home')
let prefs={sound:true,music:true,voice:true,...data(prefix+'prefs')},best=data(prefix+'best')
if(!Array.isArray(best))best=[]
best=best.filter(o=>Number.isSafeInteger(o?.score)&&Number.isSafeInteger(o?.peak)).slice(0,5)
S.settings(prefs)
let book=data(key)
if(!M.valid(book?.m))book={m:M.fresh(seed)}
if(book.live&&(!M.valid(book.before)||!['x','y','energy','points','bag','steps','peak'].every(k=>Number.isSafeInteger(book.live[k]))||!Array.isArray(book.live.finds)))book={m:book.m}
let viewing=false,pendingCity='',mode='home',state='solo',m,e,before,result,duel,seat=0,sub='',parent='',surface=false
let rest=0,move=null,held='',queued='',lastKey='',pointer=null,clock=0,exit=0,autobase=false,tipTime=0,noteTime=0,locked=false,returnWanted=false,runActive=false
const paths={
 play:'M7 4L20 12 7 20Z',help:'M8 8a4 4 0 1 1 6 3.46Q12 12 12 15M12 19h.1',
 sound:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q6 7 0 14',mute:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m-6 0 6-6',
 pause:'M7 5h2v14H7zM15 5h2v14h-2z',close:'M5 5l14 14m-14 0L19 5',music:'M9 17V6L21 3v11M9 17a3 3 0 1 1-3-3h3m12 0a3 3 0 1 1-3-3h3',
 voice:'M8 6a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0ZM5 11a7 7 0 0 0 14 0M12 18v4',
 gem:'M2 9l5-5h10l5 5-10 12ZM2 9h20M12 4 8 9l4 12 4-12Z',
 star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 depth:'M12 3v14m-6-6 6 6 6-6M4 21h16',bag:'M9 6V3h6v3m-7 0h8q4 0 4 5v10H4V11q0-5 4-5Zm0 15v-7h8v7M9 10h6',
 scan:'M12 2v3m0 14v3M2 12h3m14 0h3m-8 0a2 2 0 1 0 2-2ZM20 12a8 8 0 1 1-8-8m3 5 5-5',
 base:'m3 11 9-8 9 8v10H3Zm6 10v-7h6v7',city:'M3 21V10h5v11m8 0V10h5v11M8 10V7q0-3 4-5 4 2 4 5v3M3 21h18m-11 0v-6a2 2 0 1 1 4 0v6',
 power:'M3 6h16v12H3Zm19 4v4M12 8l-3 4h4l-3 4',up:'M12 21V4m-7 7 7-7 7 7',down:'M12 3v17m-7-7 7 7 7-7',
 left:'M21 12H4m7 7-7-7 7-7',right:'M3 12h17m-7 7 7-7-7-7',
 tool:'M13 8a5 5 0 0 1 6-6l-4 4 3 3 4-4a5 5 0 0 1-6 6L6 21a2 2 0 0 1-3-3Z',
 drill:'m3 21 5-13 8 8Zm5-13 5-5 8 8-5 5M6 13l5 5',
 trophy:'M7 3h10v7a5 5 0 1 1-10 0ZM7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5M12 15v6m-5 0h10',
 people:'M11 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-9 12v-2q0-4 5-4t5 4v2M15 4a4 4 0 0 1 0 8m1 2q6 0 6 6',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',retry:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 share:'M12 16V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2',chest:'M3 10q0-6 5-6h8q5 0 5 6v10H3Zm0 1h7m4 0h7m-11-1h4v4h-4Z',
 fossil:'M18 18A9 9 0 1 1 21 11a7 7 0 1 1-14 0 5 5 0 0 1 10 0 3 3 0 0 1-6 0',
 lock:'M5 10h14v11H5Zm3 0V7a4 4 0 1 1 8 0v3',check:'m4 12 5 5L20 6'
}
const icon=k=>k?'<svg viewBox="0 0 24 24" fill="'+(['play','star','pause'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>':''
const btn=(a,k,label,cls='',attrs='')=>'<button data-act="'+a+'" class="'+cls+'" '+attrs+'>'+icon(k)+label+'</button>'
const circle=(a,k,label,cls='')=>btn(a,k,'','circle '+cls,'aria-label="'+label+'" title="'+label+'"')
const row=(...children)=>'<div class="row">'+children.join('')+'</div>'
const pill=(k,text)=>'<span class="pill">'+icon(k)+text+'</span>'
const line=(k,title,desc,act='')=>'<div class="line">'+icon(k)+'<div>'+title+'<small>'+desc+'</small></div>'+act+'</div>'
const brand=()=>t('Edek pod ziemią','Edek Digs Deep')
const volume=()=>circle('sound',prefs.sound?'sound':'mute',prefs.sound?t('Wycisz','Mute'):t('Włącz dźwięk','Unmute'))
const names={
 city:[['Miasto Iskier','Spark City'],['Perłowe Mosty','Pearl Bridges'],['Wieże Echa','Echo Towers'],['Ogniste Kopuły','Ember Domes'],['Serca Gwiazd','Star Hearts']],
 fossil:[['Amonit','Ammonite'],['Paproć','Fern'],['Praryba','Ancient fish'],['Łodzik','Nautilus'],['Miłorząb','Ginkgo']],
 chest:[['Kompas','Compass'],['Szklana mapa','Glass map'],['Gwiezdny klucz','Star key'],['Zegar słoneczny','Sundial'],['Księżycowy dzwon','Moon bell']]
}
const title=id=>t(...names[id.slice(0,-1)][Number(id.slice(-1))])
const layerName=z=>t(...[['Błękitna grota','Blue Grotto'],['Lodowe korytarze','Ice Tunnels'],['Las ametystów','Amethyst Forest'],['Bursztynowa kuźnia','Amber Forge'],['Jadeitowe ogrody','Jade Gardens']][z%5])
function persist(){
 if(state==='solo'&&runActive){
  book={m,live:e,before,surface}
  save(key,book)
 }
}
function release(){held=queued=lastKey='';pointer=null}
function note(msg){$('note').textContent=msg;$('note').className=msg?'active':'';noteTime=2.6}
function tip(msg,seconds=2.2){$('tip').textContent=msg;$('tip').className=msg?'active':'';tipTime=seconds}
function modal(id,text,html,close=true){
 release();sub=id
 $('shade').hidden=false
 $('panel').innerHTML='<h2 id="heading">'+text+'</h2>'+html+(close?circle('back','close',t('Zamknij','Close'),'close'):'')
 $('panel').scrollTop=0
 $('home').inert=$('play').inert=true
}
function hide(){
 sub='';$('shade').hidden=true;$('panel').replaceChildren()
 $('home').inert=$('play').inert=false
}
function home(){
 hide();release();mode='home';state='solo';m=book.m
 $('home').hidden=false;$('play').hidden=true
 document.documentElement.lang=lang;document.title=brand()+' | Edek World'
 $('nav').innerHTML=btn('language','',lang==='pl'?'EN':'PL','circle','aria-label="'+t('English','Polski')+'"')+volume()+circle('help','help',t('Jak grać','How to play'))
 $('name').dataset.type='EDEK'
 $('title').dataset.type=$('title').textContent=t('POD ZIEMIĄ','DIGS DEEP')
 const go=book.live?t('Wznów','Resume'):seeded?t('Wyzwanie','Challenge'):m.runs?t('Kop dalej','Dig deeper'):t('Graj','Play')
 $('actions').innerHTML=btn(seeded&&m.runs&&!book.live?'challenge':'go','play',go,'primary')+'<div class="minor">'+btn('work','tool',t('Warsztat','Workshop'))+btn('duo','people',t('2 graczy','2 players'))+'</div><div id="record">'+(seeded?icon('star')+t('Mapa ','Map ')+seed:m.depth?icon('trophy')+t('Rekord ','Best ')+m.depth*5+' m · '+(best[0]?.score||0)+' '+pts():icon('gem')+t('Odkryj pięć zaginionych miast','Find five lost cities'))+'</div>'
 if(!writable)note(t('Zapis jest dostępny tylko do zamknięcia gry.','Progress lasts until you close the game.'))
}
function pause(){
 if(exit||pendingCity)return
 modal('pause',t('Przerwa','Paused'),'<p>'+layerName(M.layer(e.y))+' · '+e.y*5+' m<small>'+t('Rekord głębokości ','Best depth ')+m.depth*5+' m</small></p>'+btn('resume','play',t('Wracaj do gry','Resume'),'primary')+row(btn('help','help',t('Jak grać','How to play')),btn('audio','sound',t('Dźwięk','Audio')))+row(btn('album','book',t('Album','Album')),e.points?btn('base','base',t('Do bazy','Return')):btn('cancel','left',t('Menu','Menu'))))
}
function soundPanel(){
 const labels=[[t('Dźwięk gry','Game audio'),'sound','sound'],[t('Muzyka','Music'),'music','music'],[t('Głos Edka','Edek’s voice'),'voice','voice']]
 modal('audio',t('Dźwięk','Audio'),labels.map(([label,i,k])=>line(i,label,'',btn('toggle'+k,prefs[k]?'check':'',prefs[k]?t('Tak','On'):t('Nie','Off')))).join('')+'<small>'+t('Gdy urządzenie ma polski głos offline, Edek też mówi po polsku.','Edek can speak English if your device has an offline English voice.')+'</small>')
}
function help(){
 modal('help',t('Jak grać','How to play'),
 line('drill',t('Wybierz kierunek','Pick a direction'),t('Przytrzymaj strzałkę lub jeden z klawiszy W, A, S, D. Możesz też dotknąć miejsca obok Edka. W tunelach oszczędzasz energię.','Hold an arrow key, WASD or a spot next to Edek. Tunnels take no energy.'))+
 line('city',t('Zapal słońce w mieście','Light the city sun'),t('Idź za strzałką u góry. Skaner (spacja) pokazuje skarby na 5 odwiertów.','Follow the top arrow. Scan (Space) reveals treasures for 5 digs.'))+
 line('gem',t('Łącz kryształy w serie','Chain crystals'),t('Wykop kryształy oddzielone najwyżej jedną skałą. Zdobędziesz do trzech razy więcej punktów.','Dig at most one rock between gems for up to ×3 points. Extra gems stay in the mine.'))+
 line('base',t('Wróć po premię','Return for a bonus'),t('Baza (R) lub wyjście na górę daje 25% premii. Przy pustej baterii winda zabierze cię bez premii.','Return (R) or reach the surface for 25% extra. An empty battery brings you home without the bonus.'))+
 row(btn('audio','sound',t('Dźwięk','Audio')),btn('back','check',t('Rozumiem','Got it'))))
}
function workshop(){
 const v=book.m
 let info=[
 ['drill',t('Wiertło','Drill'),t('Szybsze i oszczędniejsze','Drill faster on less energy')],
 ['scan',t('Reflektor','Headlamp'),t('Większy zasięg światła','See farther in the dark')],
 ['bag',t('Magazyn','Storage'),t('3 dodatkowe miejsca','3 more slots')],
 ['power',t('Bateria','Battery'),t('18 jednostek energii więcej','18 more energy units')]
 ]
 modal('work',t('Warsztat','Workshop'),pill('gem',t('Iskry ','Sparks ')+v.cash)+
 '<small>'+t('Za kryształy i odkrycia dostajesz iskry.','Gems and discoveries earn sparks.')+'</small>'+
 info.map(([k,a,b],i)=>{
  let level=v.up[i],cost=M.levels[i][level]
  return line(k,a+' <span class="gold">'+level+'/4</span>',level===4?t('Gotowe','Fully upgraded'):b,
  btn('up'+i,cost?'gem':'check',cost||'','',!cost||cost>v.cash||book.live?'disabled':''))
 }).join('')+(book.live?'<small>'+t('Ulepszenia po powrocie do bazy.','Upgrade after returning to base.')+'</small>':'')+
 row(btn('album','book',t('Album','Album')),btn('go','play',book.live?t('Wznów','Resume'):t('Kop dalej','Dig deeper')))+
 (v.depth&&!book.live?row(btn('surface','up',t('Start na powierzchni','Start at the surface'))):''))
}
const stories={
 city:[
 ['Na dachach zapaliły się latarnie. W ich świetle Edek dostrzegł most z lodu.','Rooftop lanterns blinked on. In their light Edek spotted a bridge of ice.'],
 ['Każda perła dzwoni inaczej. Razem zagrały melodię, a z głębi odpowiedziało echo.','Each pearl rings a different note. As they played together, an echo rose from below.'],
 ['Pod kapeluszem grzyba Edek znalazł piecyk. Ciepłe powietrze płynie tu z głębi skały.','Edek found a stove under a mushroom cap. Warm air rises through the rock.'],
 ['Złotnicy wykuli maleńkie słońce. Kiedy Edek je zapalił, pod stopami wyrosły mu liście.','The goldsmiths made a tiny sun. When Edek lit it, leaves sprouted at his feet.'],
 ['Złoty kwiat otworzył płatki. W środku błyszczy mapa tuneli Edka!','The golden flower opened. A map of Edek’s tunnels shines inside!']],
 fossil:[
 ['Ile razy skręca ta muszla? Edek wodzi palcem po spirali.','How many turns can you count? Edek traces the spiral with a finger.'],
 ['W kamieniu odcisnął się listek. Przyjrzyj się jego brzegom.','A small leaf left a mark in the rock. Look at its edges.'],
 ['Ryba w środku góry? Może kiedyś było tu morze?','A fish inside a mountain? Maybe there was a sea here once!'],
 ['Edek porównuje dwie muszle. Która ma ciaśniejszą spiralę?','Edek compares two shells. Which spiral is tighter?'],
 ['Edek znalazł w skale wachlarz. To odcisk liścia!','Edek found a fan in the stone. It’s a leaf print!']],
 chest:[
 ['Igła wskazuje słońce ukryte w najbliższym mieście.','The needle points to the hidden sun in the nearest city.'],
 ['Przez szklaną mapę Edek widzi złote ścieżki pod lodem.','Through the glass map Edek sees golden paths under the ice.'],
 ['Na kluczu widnieje gwiazda. Taką samą Edek widział na sklepieniu jaskini.','A star is carved on the key. Edek saw the same one on the cave ceiling.'],
 ['Edek świeci w zegar latarką. Cień wskazuje porę na kolejną wyprawę.','Edek shines a torch on the sundial. Time for another expedition!'],
 ['Gdy dzwon zabrzmiał, wszystkie kryształy odpowiedziały mu jednym tonem.','The bell rang. Every crystal in the cave sang back in tune.']]
}
function discovery(key,newCity=false){
 let k=key.slice(0,-1),i=+key.slice(-1),v=mode==='play'?m:book.m
 if(!v.album[key])return
 const count=Object.keys(v.album).filter(k=>k.startsWith('city')).length
 let visual=k==='city'?'<div class="cityart c'+i+'"></div>':'<div class="artifact">'+icon(k)+'</div>'
 viewing=newCity
 modal('story',title(key),visual+'<p>'+t(...stories[k][i])+'</p>'+
 (k==='city'?'<div class="gold">'+(count===5?t('Wszystkie miasta znów świecą!','All five cities shine again!'):t('Rozświetlone miasta ','Cities lit ')+count+' / 5')+'</div>':'')+
 btn('back',newCity?'play':'book',newCity?t('Kop dalej','Keep digging'):t('Album','Album'),'primary'),false)
}
function album(){
 const v=mode==='play'?m:book.m
 let a=''
 for(let i=0;i<5;i++)for(let k of ['city','fossil','chest']){
  const item=k+i,found=v.album[item]
  a+=found?btn('read'+item,k,title(item),'item found'):'<div class="item">'+icon('lock')+(i*60+5)+' m +</div>'
 }
 modal('album',t('Album odkryć','Field journal'),'<p>'+Object.keys(v.album).length+' / 15 · '+t('Miasta, skamieliny i skarby','Cities, fossils and treasures')+'</p><div class="book">'+a+'</div>'+row(btn('back','left',t('Wróć','Back'))))
}
function initHud(){
 const stat=(id,k,txt)=>'<div class="stat" id="'+id+'">'+icon(k)+'<div>'+txt+'</div></div>'
 $('hud').innerHTML='<div class="strip">'+stat('power','power','<strong id="amount"></strong><div id="bar"><i></i></div>')+stat('pack','bag','<strong id="count"></strong>')+'</div>'+
 stat('depth','depth','<small>'+t('Głębokość','Depth')+'</small><strong id="meters"></strong>')+
 '<div class="strip">'+stat('score','star','<small>'+pts()+'</small><strong id="points"></strong>')+volume()+circle('pause','pause',t('Przerwa','Pause'))+'</div>'
 $('pad').innerHTML=['up','left','down','right'].map((k,i)=>btn(k,k,'','','aria-label="'+t(...[['Góra','Up'],['Lewo','Left'],['Dół','Down'],['Prawo','Right']][i])+'"')).join('')
 $('use').innerHTML=btn('scan','scan','<span id="scanner"></span>')+btn('base','base',t('Baza','Return'))
 updateHud()
}
function updateHud(){
 const cap=M.capacity(m),power=Math.round(100*e.energy/M.maxPower(m))
 $('amount').textContent=power+'%';$('bar').firstChild.style.width=power+'%'
 $('power').classList.toggle('low',e.energy<=19)
 $('count').textContent=e.bag+'/'+cap;$('pack').classList.toggle('full',cap===e.bag)
 $('points').textContent=e.points;$('meters').textContent=e.y*5+' m'
 $('scanner').textContent=e.glow?t('Skan ','Scan ')+e.glow:e.scans?t('Kop ×','Dig ×')+e.scans:t('Skanuj','Scan')
 $('scanner').parentElement.disabled=!!(e.scans||e.glow)
 $('use').lastChild.classList.toggle('urgent',e.energy<=19||e.bag===cap)
 let c=M.target(m,e.y),ang=Math.atan2(c.y-e.y,c.x-e.x)*180/Math.PI
 $('goal').innerHTML=(state==='duo'?t('Gracz ','Player ')+seat+' · ':'')+icon('city')+title('city'+(c.n%5))+' · '+(c.y*5)+' m'+icon('right')
 $('goal').lastChild.style.transform='rotate('+ang+'deg)'
}
function start(kind='solo',fromSurface=false){
 hide();release();note('');tip('');mode='play';state=kind;exit=0;rest=0;move=null;pendingCity='';autobase=returnWanted=false
 if(kind==='solo'){
  m=book.m;surface=book.live?book.surface:fromSurface
  before=book.live?book.before:copy(m)
  e=book.live||M.expedition(m,surface)
 }else{
  if(kind==='duo'){before=M.fresh(duel.seed);surface=false}
  m=copy(before);e=M.expedition(m,surface)
 }
 A.clear();$('home').hidden=true;$('play').hidden=false
 initHud()
 runActive=true
 try{window.EdekWorld?.start()}catch{}
 persist()
 if(e.energy===0&&e.points){requestReturn();return}
 const msg=e.steps?t('Wracamy do tunelu!','Back to the tunnel!'):e.y?t('Winda na głębokości ','Lift at ')+e.y*5+' m':t('Kop w dół po kryształ!','Dig down for a crystal!')
 tip(msg,e.steps||e.y?2:6)
 S.fx('scan');S.say(e.y?t('Szukamy miasta!','Let’s find the city!'):msg,lang)
}
function scan(){
 if(e.scans||e.glow||exit)return
 e.glow=5;e.scans=8;A.scan();S.fx('scan');updateHud();persist()
 tip(t('Widać skarby! Masz 5 odwiertów.','Treasures revealed for 5 digs!'))
}
function goBack(){
 if(sub==='story'){if(viewing)hide();else album();return}
 if(sub==='pause'){hide();return}
 if(sub==='help'&&mode==='play'){pause();return}
 if(sub==='audio'){if(parent==='help')help();else pause();return}
 if(sub==='album'){if(parent==='work')workshop();else pause();return}
 if(sub==='local'||sub==='card'||sub==='work'&&mode==='result'){summary();return}
 if(mode==='result'){home();return}
 hide()
}
function finish(){
 if(!runActive)return
 runActive=false;mode='result';release();$('play').hidden=true
 result={...M.settle(m,e,autobase),peak:e.peak,gems:e.bag,finds:e.finds.length}
 const score=result.score,detail=e.peak*5+' m · '+t('Kryształy ','Gems ')+e.bag+' · '+t('Miasta ','Cities ')+e.cities
 result.detail=detail
 if(state==='solo'){book={m};save(key,book)}
 if(state==='duo')duel.scores[seat-1]=score
 best.push({score,peak:e.peak});best.sort((a,b)=>b.score-a.score);best.length=Math.min(5,best.length);save(prefix+'best',best)
 summary();S.fx('end');S.say(autobase?t('Jesteśmy w bazie!','Back at base!'):t('Brawo!','Great job!'),lang)
 try{window.EdekWorld?.finish({score,detail})}catch{}
}
function summary(){
 let duo=state==='duo',first=duo&&seat===1,done=duo&&!first
 const win=done?(duel.scores[0]===duel.scores[1]?t('Remis!','A tie!'):t('Wygrywa gracz ','Player ')+(duel.scores[0]>duel.scores[1]?1:2)+t('!',' wins!')):''
 const heading=done?win:first?t('Gracz 1','Player 1'):autobase?t('Winda ratunkowa','Rescue lift'):e.start<e.peak?t('Rekord głębokości!','New depth record!'):t('Powrót do bazy','Back at base')
 const caption=(autobase?t('Cały ładunek jest bezpieczny.','All your cargo is safe.'):t('Premia za powrót +','Return bonus +')+result.bonus)+' · '+t('Seria','Chain')+' ×'+Math.max(1,e.streak)
 const comparison=done?'<div class="match">'+duel.scores.map((n,i)=>'<div class="'+(n===Math.max(...duel.scores)?'gold':'')+'">'+t('Gracz ','Player ')+(i+1)+'<strong>'+n+'</strong>'+pts()+'</div>').join('')+'</div>':''
 modal('result',heading,(done?comparison+t('Druga wyprawa','Second expedition'):'<div class="big">'+result.score+' '+pts()+'</div>')+
 '<small>'+caption+'</small><div class="strip">'+pill('depth',e.peak*5+' m')+pill('bag',e.bag)+pill('city',e.cities)+(state==='solo'?pill('gem','+'+e.loot):'')+'</div>'+
 (e.finds.length?'<p>'+e.finds.slice(0,3).map(title).join(' · ')+'</p>':'')+
 (state==='replay'?'<small>'+t('Rewanż nie zmienia zapisanej kopalni.','Your saved mine stays the same after a rematch.')+'</small>':'')+
 btn(first?'pass':done?'retry':'go','play',first?t('Kolej gracza 2','Player 2’s turn'):done?t('Rewanż','Rematch'):t('Kop dalej','Dig deeper'),'primary')+
 (first?'':duo?'':row(btn('work','tool',t('Warsztat','Workshop')),btn('retry','retry',t('Rewanż','Rematch'))))+
 row(btn('league','trophy',t('Liga','League')),btn('share','share',t('Wynik','Share')),btn('home','base',t('Menu','Menu'))),false)
}
function requestReturn(){
 if(exit)return
 if(move){returnWanted=true;release();return}
 if(!e.points){tip(t('Najpierw przewierć skałę.','Drill through a rock first.'));return}
 release();hide();exit=.001;autobase=e.energy<=0;tip(autobase?t('Winda już jedzie!','Rescue lift on the way!'):t('Do bazy!','Going up!'));S.fx('battery')
}
const dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}
function attempt(d,repeat=false){
 if(!d||move||exit||sub||pendingCity||mode!=='play')return
 let [dx,dy]=dirs[d],x=e.x+dx,y=e.y+dy,k=M.cell(m,x,y)
 if(k==='rim'){
  if(y<0&&e.points)requestReturn()
  else if(y<0)tip(t('Kop w dół lub w bok.','Dig down or sideways.'))
  else tip(t('Tu kończy się mapa.','Edge of the mine.'))
  release();return
 }
 let solid=k!=='air'&&!M.gem(m.holes[M.id(x,y)]),duration=solid?(k==='hard'?.495:.295)/(1+m.up[0]*.15):.147
 move={x,y,dx,dy,solid,k,p:0,duration,repeat}
 if(solid)S.drill(duration*.85)
}
function arrive(){
 const {x,y,solid}=move,last=e.y,old=e.bag,prev=e.energy
 move=null;rest=solid ? .052 : .07
 let o=M.collect(m,e,x,y),k=o.k
 if(solid||o.points){
  A.boom(x,y,k,o.points,e.chain)
  S.fx(M.gem(k)?'gem':o.entry?'find':k==='battery'?'battery':'rock',e.chain)
  if(e.steps===1)tip(t('Podążaj za strzałką do miasta.','Follow the arrow to the city.'))
  if(e.chain===3&&M.gem(k))tip(t('Potrójna seria!','Triple combo!'))
  if(M.layer(y)>M.layer(last))tip(layerName(M.layer(y))+' · '+y*5+' m')
  if(k==='battery')tip(t('Bateria doładowana!','Battery boosted!'))
  if(o.entry){
   const msg=(o.burst?t('Odkrycie! ','Found! '):'')+title(o.entry)
   tip(msg+(k==='chest'?t(' · Skan gratis',' · Free scan'):''),2.7)
   S.say(k==='city'?t('Miasto znów świeci!','The city lights are back!'):title(o.entry),lang)
  }
  if(k==='city'&&o.burst&&!returnWanted){pendingCity=o.entry;release()}
  if(e.energy<=19&&prev>19){tip(t('Mało energii. Wróć do bazy po premię!','Low power. Return for a bonus!'),3.6);S.chirp(.75)}
 }
 if(o.full||(old<e.bag&&e.bag===M.capacity(m)))tip(t('Magazyn pełny. Wróć do bazy!','Storage full. Return to base!'),3)
 updateHud();persist()
 if(!e.energy||(y===0&&last>0&&e.points)||returnWanted){returnWanted=false;requestReturn()}
}
function localBoard(){
 modal('local',t('Liga na urządzeniu','Device league'),best.map((o,i)=>line('trophy',(i+1)+'. '+o.score+' '+pts(),o.peak*5+' m')).join('')+row(btn('back','left',t('Wróć','Back'))))
}
function localShare(){
 const card=brand()+' · '+result.score+' '+pts()+' · '+result.detail+' · '+t('Mapa ','Map ')+m.seed
 modal('card',t('Twój wynik','Your score'),'<p class="result">'+card+'</p><small>'+t('Zaznacz i skopiuj wynik.','Select and copy the score.')+'</small>'+row(btn('back','left',t('Wróć','Back')),btn('copy','share',t('Kopiuj','Copy'))))
}
function blocked(){return document.hidden||!!window.EdekWorld?.isOpen}
function action(a){
 if(blocked()||pendingCity&&!sub)return
 S.wake()
 if(a!=='sound')S.fx('tap')
 switch(a){
  case 'language':lang=t('en','pl');save(prefix+'lang',lang);home();break
  case 'go':start();break
  case 'challenge':before=M.fresh(seed);surface=false;start('replay');break
  case 'surface':start('solo',true);break
  case 'home':home();break
  case 'help':help();break
  case 'audio':parent=sub;soundPanel();break
  case 'sound':prefs.sound=!prefs.sound;S.settings(prefs);save(prefix+'prefs',prefs)
   if(mode==='home')home();else if(mode==='play')initHud()
   if(prefs.sound)S.fx('tap');break
  case 'pause':pause();break
  case 'resume':hide();break
  case 'back':goBack();break
  case 'cancel':
   if(state==='solo'&&!e.points){book={m};save(key,book)}
   runActive=false;home();break
  case 'work':workshop();break
  case 'album':parent=sub;album();break
  case 'base':hide();requestReturn();break
  case 'scan':scan();break
  case 'retry':
   if(state==='duo'){seat=1;duel.scores=[];start('duo')}
   else start('replay')
   break
  case 'duo':
   duel={seed:seeded?seed:random(),scores:[]};seat=1
   modal('duo',t('Dwie wyprawy','Two expeditions'),'<p>'+t('Grajcie na zmianę na tej samej mapie. Każdy ma jedną baterię. Wygrywa wyższy wynik.','Take turns on the same map with one battery each. Highest score wins.')+'</p>'+btn('one','play',t('Gracz 1','Player 1'),'primary'));break
  case 'one':start('duo');break
  case 'pass':seat=2;start('duo');break
  case 'league':if(window.EdekWorld?.open)window.EdekWorld.open('league');else localBoard();break
  case 'share':if(window.EdekWorld?.share)window.EdekWorld.share();else localShare();break
  case 'copy':
   if(navigator.clipboard?.writeText)navigator.clipboard.writeText(document.querySelector('#panel .result').textContent).then(()=>note(t('Skopiowano','Copied'))).catch(()=>note(t('Zaznacz tekst wyniku.','Select the score text.')))
   else note(t('Zaznacz tekst wyniku.','Select the score text.'));break
  default:
   if(/^read(city|chest|fossil)[0-4]$/.test(a)){discovery(a.slice(4));break}
   if(a.startsWith('toggle')){
    const name=a.slice(6);prefs[name]=!prefs[name];save(prefix+'prefs',prefs);S.settings(prefs)
    if(name==='voice'&&prefs.voice)S.say(t('Gotowy do kopania!','Ready to dig!'),lang)
    soundPanel()
   }else if(/^up[0-3]$/.test(a)){
    const i=+a[2],v=book.m,cost=M.levels[i][v.up[i]]
    if(cost&&v.cash>=cost&&!book.live){v.cash-=cost;v.up[i]++;save(key,book);S.fx('find');workshop()}
   }
 }
}
const bindings={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right'}
function stopHold(){
 held=''
 if(move?.repeat&&move.p<.29&&!queued){
  move=null
  if(returnWanted){returnWanted=false;requestReturn()}
 }
}
function press(d){
 if(move?.repeat&&move.p<.29)move=null
 held=d
 if(!move)attempt(d)
 else queued=d
}
addEventListener('keydown',ev=>{
 if(blocked()||ev.altKey||ev.ctrlKey||ev.metaKey)return
 let key=ev.code
 if(key==='Tab'&&sub){
  let b=[...$('panel').querySelectorAll('button:not(:disabled)')],i=b.indexOf(document.activeElement)
  if(b.length){ev.preventDefault();b[i<0?0:(i+(ev.shiftKey?-1:1)+b.length)%b.length].focus()}
  return
 }
 if(ev.repeat){if(bindings[key]||key==='Space')ev.preventDefault();return}
 if(key==='Escape'||key==='KeyP'&&mode==='play'){
  if(sub&&sub!=='result')goBack()
  else if(!sub&&mode==='play')pause()
  else if(sub==='result')home()
  return
 }
 if(key==='Enter'&&document.activeElement?.tagName!=='BUTTON'){
  if(mode==='home'&&!sub)$('actions').querySelector('.primary').click()
  else if(sub==='result')$('panel').querySelector('.primary').click()
  else if(sub==='pause')hide()
  return
 }
 if(mode!=='play'||sub||exit||pendingCity)return
 if(bindings[key]){ev.preventDefault();lastKey=key;press(bindings[key])}
 else if(key==='Space'||key==='KeyR'||key==='KeyM'){ev.preventDefault();action(key==='Space'?'scan':key==='KeyR'?'base':'sound')}
})
addEventListener('keyup',ev=>{if(lastKey===ev.code){stopHold();lastKey=''}})
$('game').addEventListener('click',ev=>{
 const b=ev.target.closest('button')
 if(!b||blocked())return
 let a=b.dataset.act
 if(dirs[a]){if(!ev.detail)attempt(a);return}
 action(a)
})
function pick(ev){
 const b=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('button')
 if(b)return dirs[b.dataset.act]?b.dataset.act:''
 return A.dir(ev.clientX,ev.clientY)
}
$('game').addEventListener('pointerdown',ev=>{
 if(blocked()||mode!=='play'||sub||exit||pendingCity||!ev.isPrimary||ev.button!==0)return
 let d=pick(ev)
 if(!d)return
 ev.preventDefault();S.wake();pointer=ev.pointerId
 try{$('game').setPointerCapture(pointer)}catch{}
 press(d)
})
addEventListener('pointermove',ev=>{
 if(ev.pointerId!==pointer||mode!=='play'||sub||blocked())return
 let d=pick(ev)
 if(d!==held){if(d)press(d);else held=''}
})
for(const event of ['pointerup','pointercancel','lostpointercapture'])addEventListener(event,ev=>{if(ev.pointerId===pointer){pointer=null;stopHold()}})
function suspend(){
 release();persist()
 if(mode==='play'&&!sub&&!exit&&!blocked())pause()
}
addEventListener('blur',suspend)
addEventListener('pagehide',suspend)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){suspend();S.freeze(true);if(mode==='play'&&!sub&&!exit)pause()}
 else S.freeze(!!window.EdekWorld?.isOpen)
})
let previous=performance.now(),painted=0
function frame(ts){
 requestAnimationFrame(frame)
 let dt=Math.min(.07,Math.max(0,(ts-previous)/1000));previous=ts
 if(blocked()){if(!locked){release();locked=true;S.freeze(true)}return}
 if(locked){locked=false;dt=0;S.freeze(false)}
 if(noteTime>0&&(noteTime-=dt)<=0)$('note').className=''
 if(mode==='home')clock+=dt
 if(mode==='play'&&!sub){
  clock+=dt;S.tick(e.y)
  if(tipTime>0&&(tipTime-=dt)<=0)$('tip').className=''
  if(pendingCity&&tipTime<=2.1&&!exit){discovery(pendingCity,true);pendingCity='';return}
  if(exit){exit+=dt*1.65;if(exit>=1){finish();return}}
  else{
   rest=Math.max(0,rest-dt)
   if(move){move.p+=dt/move.duration;if(move.p>=1)arrive()}
   if(!move&&!exit&&!pendingCity&&(held&&rest<=0||queued)){let d=queued||held,repeat=!queued;queued='';attempt(d,repeat)}
  }
  A.render(clock,dt,m,e,move,exit)
 }else if(ts-painted>42){
  painted=ts
  if(mode==='home'){A.home(clock)}
  else if(mode==='result')A.home(clock)
  else A.render(clock,0,m,e,move,exit)
 }
}
home()
requestAnimationFrame(frame)
})()

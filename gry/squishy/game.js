import {makeView,colors,primary,secondary} from './view.js'
import {apply,begin,depart,valid,clamp,reading,goal,own,design,extend} from './rules.js'
const $=id=>document.getElementById(id),P=window.EdekParty
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const read=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}}
const query=new URLSearchParams(location.search)
let lang=query.get('lang')
if(!['en','pl'].includes(lang))try{lang=localStorage.getItem('edek.lang')}catch{}
if(!['en','pl'].includes(lang))lang='pl'
const t=(pl,en)=>lang==='en'?en:pl
const names=()=>[
 t('Kotek|Królik|Gwiazdka|Aksolotl|Serce|Miś|Chmurka|Duszek|Kwiatek|Ośmiornica|Budyń|Dynia|Truskawka|Piesek|Żabka|Wieloryb|Tost|Motyl|Dinuś|Słońce','Kitty|Bunny|Star|Axolotl|Heart|Bear|Cloud|Ghost|Flower|Octopus|Pudding|Pumpkin|Strawberry|Puppy|Frog|Whale|Toast|Butterfly|Dino|Sun'),
 t('Syrop|Pianka|Perełki','Syrup|Foam|Beads'),
 t('Szkliwo|Zamsz|Marmurek|Brokat|Opal','Gloss|Velvet|Marble|Glitter|Opal'),
 t('Malina|Mięta|Jagoda|Mango|Niebo|Brzoskwinia|Smoczy owoc|Limonka|Laguna|Wanilia|Irys|Wiśnia|Chaber|Kakao|Wata|Śnieg','Berry|Mint|Blueberry|Mango|Sky|Peach|Dragon fruit|Lime|Lagoon|Vanilla|Iris|Cherry|Cornflower|Cocoa|Candyfloss|Snow'),
 t('Gładki|Ombre|Kropki|Fale|Polewa|Gwiazdki|Wir|Koronka|Tęcza','Plain|Ombre|Spots|Waves|Icing|Stars|Swirl|Lace|Rainbow'),
 t('Uśmiech|Mrugnięcie|Śmiech|Miłość|Zachwyt|Ojej!|Bez buzi','Smile|Wink|Giggle|Love|Sparkle|Oops!|No face'),
 t('Brak|Gwiazdka|Kokarda|Korona|Stokrotka|Serce|Okulary|Listki|Wiśnie','None|Star|Bow|Crown|Daisy|Heart|Glasses|Leaves|Cherries')
].map(list=>list.split('|'))
const labels=()=>t(['Kształt','Środek','Skórka','Kolor','Wzór','Buźka','Ozdoby','Dotyk'],['Shape','Filling','Finish','Colour','Print','Face','Extras','Feel'])
const menuToy=[0,0,0,0,1,0,1,70,0,16758700]
let free=false,swatch=0,historyStack=[],gallery=read('sq.toys',[])
if(!Array.isArray(gallery))gallery=[]
gallery=gallery.filter(d=>design(d)).slice(0,12)
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+({
 back:'M15 5L8 12L15 19', forward:'M9 5L16 12L9 19',
 undo:'M9 4L3 10L9 16M3 10H15Q21 10 21 15Q21 20 15 20',
 dice:'M3 6Q3 3 6 3H18Q21 3 21 6V18Q21 21 18 21H6Q3 21 3 18Z M7 7h.2M12 12h.2M17 17h.2M17 7h.2M7 17h.2',
 heart:'M12 21C9 18 2 14 2 8A5 5 0 0 1 12 7A5 5 0 0 1 22 8C22 14 15 18 12 21Z',
 flat:'M12 2V12M7 7L12 12L17 7M2 19C2 15 22 15 22 19Q12 23 2 19Z',
 sides:'M2 12H8L4 8M8 12L4 16M22 12H16L20 8M16 12L20 16M12 4V20',
 pull:'M12 3V21M7 8L12 3L17 8M7 16L12 21L17 16',
 squeeze:'M4 3L9 8M4 8H9V3M20 3L15 8M20 8H15V3M3 16C3 10 21 10 21 16C21 23 3 23 3 16Z',
 audio:'M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15 M19 6Q25 12 19 18',
 mute:'M3 9H7L12 5V19L7 15H3Z M16 9L22 15M16 15L22 9',
 pause:'M8 5V19M16 5V19',
 play:'M6 4Q6 2 9 4L20 11Q21 12 20 13L9 20Q6 22 6 20Z',
 group:'M2 20V18Q2 14 8 14T14 18V20 M4 8A4 4 0 1 0 12 8A4 4 0 1 0 4 8 M16 5A3 3 0 0 1 16 11 M17 14Q22 14 22 19',
 home:'M2 11L12 3L22 11 M5 10V21H19V10',
 lock:'M6 11H18V21H6Z M8 11V8A4 4 0 1 1 16 8V11',
 ok:'M4 13L10 19L21 5',spin:'M3 11C3 18 21 18 21 11C21 7 11 6 7 8M9 4L5 8L10 11'
})[n]+'"/></svg>'
const btn=(id,label,c='')=>'<button id="'+id+'" class="'+c+'">'+label+'</button>'
let view,loaded=false,state=null,net=false,me='solo',watch='',tab=0,localLevel=clamp(Math.trunc(+read('sq.level',0)||0),0,2),chosen=localLevel
let lastHTML='',lastFeedback=0,lastStage='',lastOutcome='',angle=0,manual=false,tipTimer,captionTimer,clip,audio,muted=!!read('sq.mute',false),lastSay,issue='',lastSend=0,queue=[],pending=false,previousDesign=read('sq.style',null)
let draft=null,revision=0
let touches=new Map(),pointerSerial=0
const phase=()=>state?.phase||'menu',self=()=>state&&own(state,me),isHost=()=>!net||me===P?.state.host,editable=()=>phase()==='make'&&me===watch&&!self()?.ready
const opened=()=>!$('veil').hidden
const seed=()=>Math.floor(Math.random()*999999999)
function toast(s,ms=1450){
 $('toast').textContent=s;clearTimeout(tipTimer);tipTimer=setTimeout(()=>$('toast').textContent='',ms)
}
function unlock(){
 if(muted)return
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}
}
function note(kind){
 if(!audio||muted||state?.pause)return
 const fill=target()?.d[1]||0
 let pitches=kind==='win'?[440,554,659,880]:kind==='lift'?[[227,313],[128,157],[419,590,686]][fill]:kind==='pick'?[622]:kind==='press'?[[175,105],[96],[352,594,485]][fill]:[370,277]
 pitches.forEach((f,i)=>{
  let o=audio.createOscillator(),g=audio.createGain(),now=audio.currentTime+i*(kind==='win'?.095:.043)
  o.type=kind==='press'&&fill===1?'triangle':'sine'
  o.frequency.setValueAtTime(f,now);o.frequency.exponentialRampToValueAtTime(kind==='press'?f*.51:kind==='lift'?f*(fill===1?1.13:1.55):f*1.23,now+.115)
  g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.082,now+.013);g.gain.exponentialRampToValueAtTime(.0001,now+.24)
  o.connect(g).connect(audio.destination);o.start(now);o.stop(now+.25)
 })
}
function stopSpeech(){clip?.pause();clip=null;clearTimeout(captionTimer);$('caption').hidden=true}
function capPosition(){$('caption').classList.toggle('result',phase()==='done')}
function speak(k){
 stopSpeech();lastSay=k
 capPosition();const msg=k==='record'?t('Mamy nowy rekord!','A new record!'):t('Brawo!','Well done!')
 const cap=$('caption')
 cap.textContent=msg;cap.hidden=false
 captionTimer=setTimeout(()=>cap.hidden=true,2250)
 if(muted)return
 const current=clip=new Audio('./'+lang+'-'+k+'.mp3')
 current.volume=.70
 current.play().catch(()=>{if(current!==clip)return;clearTimeout(captionTimer);cap.textContent=msg+' · '+t('Odtwórz ponownie','Replay');cap.hidden=false})
}
$('caption').onclick=()=>speak(lastSay)
function top(){
 document.documentElement.lang=lang
 $('lang').textContent=lang==='pl'?'EN':'PL'
 $('lang').title=t('English','Polski')
 $('sound').innerHTML=icon(muted?'mute':'audio')
 $('sound').ariaLabel=muted?t('Włącz dźwięk','Unmute'):t('Wycisz','Mute')
 $('help').ariaLabel=t('Jak grać','How to play')
 $('pause').innerHTML=icon('pause')
 $('pause').ariaLabel=t('Pauza','Pause')
 $('pause').hidden=!(state&&phase()!=='done'&&isHost())
}
function close(){manual=false;$('veil').hidden=true;$('sheet').innerHTML=''}
function sheet(html){if(touches.size){touches.clear();if(state)send('dots',[])}$('sheet').innerHTML=html;$('veil').hidden=false}
function help(){
 if(opened())return
 if(!net&&state){stopSpeech();send('pause')}
 manual=true
 sheet('<h2>'+t('Jak ugniatać?','How to squish')+'</h2><ol><li>'+t('Przesuwaj pasek z kształtami. Wybierz buźkę, wzór, kolory i miękkość. Serduszko otwiera kolekcję. Wybierz „Zgniataj”, by bawić się bez punktów. Przeciągaj lub ściskaj dwoma palcami.','Swipe through shapes. Choose a face, print, colours and softness. Open your collection with the heart. Tap Squish for free play. Drag or pinch with two fingers.')+'</li><li>'+t('Przytrzymaj gniotka. Puść, gdy biała kreska znajdzie się w zielonym polu. W próbie rozciągania przeciągnij palec za strzałką.','Hold your toy. Let go when the white line reaches the green band. In a stretch test, drag in the arrow direction.')+'</li><li>'+t('Im bliżej środka pola, tym więcej punktów. Zdobądź 230 z 300, żeby otworzyć kolejny etap. Próby możesz powtarzać.','Aim for the middle to earn more points. Score 230 out of 300 to unlock the next stage. Retry as often as you like.')+'</li></ol><p>'+t('W grupie każdy projektuje swojego gniotka. Dotknij imienia, by zobaczyć cudzy. Wszyscy przechodzą każdą próbę razem.','Everyone makes a toy. Tap a name to try their design. All players complete each test together.')+'</p><small>'+t('W pracowni spacja spłaszcza, S ściska z boków, W wyciąga w górę. Strzałki rozciągają. Q i E obracają. Esc włącza pauzę.','In the workshop Space flattens, S squeezes, W pulls up. Arrows stretch. Q and E turn the toy. Esc pauses.')+'</small>'+btn('ok',t('Rozumiem','Got it'),'action small'))
}
function pausePanel(){
 sheet('<h2>'+t('Przerwa','Paused')+'</h2>'+(!isHost()?'<p>'+t('Czekamy na gospodarza','Waiting for host')+'</p>':btn('resume',t('Wróć do gry','Resume'),'action small'))+btn('home',net?t('Opuść grę','Leave game'):t('Menu','Menu'),'action alt small'))
}
function start(multi=false,level=chosen){
 if(multi&&(!P?.state.connected||P.state.me!==P.state.host||P.state.players.length<2))return
 stopSpeech();net=multi;me=net?P.state.me:'solo';watch=me
 const ids=net?[me,...P.state.players.filter(id=>id!==me)]:[me]
 const prev=state;free=false;historyStack=[];swatch=0
 draft=null;state=begin(ids,seed(),level)
 if(design(prev&&own(prev,me)?.d,level))self().d=own(prev,me).d.slice()
 else if(design(previousDesign,level))self().d=previousDesign.slice()
 lastOutcome='';lastFeedback=0;lastStage='';tab=0;angle=0;pending=false;issue='';queue=[];touches.clear();close()
 lastHTML='';paint();broadcast()
}
function home(){
 const wasOnline=net;net=false;if(wasOnline)P?.leave()
 state=null;free=false;watch='';me='solo';angle=0;pending=false;touches.clear();close();stopSpeech();lastHTML='';issue='';paint()
}
function edit(d,remember=true){
 if(!editable())return
 if(!design(d,state.level)){toast(t('Otwórz następny etap','Unlock the next stage'));return}
 if(remember){historyStack.push(extend(self().d));if(historyStack.length>40)historyStack.shift()}
 send('style',d);previousDesign=d;save('sq.style',d);note('pick')
}
function choose(i){
 if(!editable())return
 let d=extend(self().d)
 if(tab===3&&swatch){d[9]=parseInt(colors[i].slice(1),16)+1;if(!d[4])d[4]=1}
 else{d[tab]=i;if(tab===3)d[8]=0}
 edit(d)
}
function lucky(){
 const roll=n=>Math.floor(Math.random()*n)
 let d
 do {d=[roll(20),roll(3),roll(5),roll(16),roll(9),roll(6),roll(9),roll(71)+30,0,parseInt(colors[roll(16)].slice(1),16)+1]}while(!design(d,state.level))
 edit(d);angle=0
}
function thumbnail(i){
 return '<i class="model" style="background-position:'+i%10*100/9+'% '+Math.floor(i/10)*100+'%"></i>'
}
function mini(d){
 const src=read('sq.photo.'+d.join(),null)
 return typeof src==='string'&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/=]+$/.test(src)?'<img alt="" src="'+src+'">':thumbnail(d[0])
}
function collection(){
 if(!editable())return
 manual=true
 const d=extend(self().d),full=gallery.length>=12
 const saved=gallery.some(a=>a.join()===d.join())
 sheet('<h2>'+t('Moje gniotki','My squishies')+'</h2><p>'+t('Zapis na tym urządzeniu','Saved on this device')+' · '+gallery.length+'/12</p>'+
 (!full&&!saved?btn('store',icon('heart')+t('Zapisz gniotka','Save toy'),'action small'):saved?'✓ '+t('Zapisano','Saved'):t('Brak miejsca','Collection full'))+
 '<div class="collection">'+gallery.map((a,i)=>'<div>'+btn('loadToy'+i,mini(a)+'<b style="background:linear-gradient(140deg,'+primary(a)+','+secondary(a)+')"></b>'+names()[0][a[0]]+'<small>'+names()[1][a[1]]+'</small>','saved')+btn('erase'+i,'×','erase')+'</div>').join('')+'</div>'+btn('ok',t('Wróć','Back'),'action alt small'))
}
function finish(){
 const key='sq.best.'+state.level
 const tests=state.book.flatMap(b=>b.scores.filter(x=>x[0]===me).map(x=>x[1]))
 const score=Math.round(tests.reduce((a,b)=>a+b,0)/Math.max(tests.length,1)*3)
 const best=Number(read(key,0)),record=tests.length>=3&&score>best
 if(record)save(key,score)
 const unlockNext=state.level===localLevel&&score>=230&&tests.length>=3&&localLevel<2
 if(unlockNext){chosen=++localLevel;save('sq.level',localLevel)}
 let msg=unlockNext?(localLevel===1?t('Nowość! Gwiazdka, marmurek i nowy kolor.','Unlocked a star, marble and a new colour!'):t('Nowość! Aksolotl i limonka.','Unlocked an axolotl and lime!')):score<230?t('Traf bliżej środka. Cel to 230 pkt.','Aim closer to the centre. Target 230.'):t('Masz wyczucie!','Great control!')
 let keyId=state.seed+':'+me
 if(lastOutcome!==keyId){
  lastOutcome=keyId;view.cheer();note('win');speak(record?'record':'good')
 }
 sheet('<h2>'+t('Próby zaliczone!','Tests complete!')+'</h2>'+(net?'<p>'+t('Razem','Team')+' · '+state.points+' '+t('pkt','pts')+'</p><small>'+t('Twoje punkty','Your points')+' · '+tests.reduce((a,b)=>a+b,0)+' / '+tests.length*100+'<br>'+t('Średnio za gniotka','Average per toy')+'</small>':'')+'<strong>'+score+' / 300</strong><p>'+t('Rekord','Best')+' '+Math.max(best,record?score:0)+'</p><p>'+msg+'</p><small>'+t('Punkty za próby','Test scores')+' · '+tests.join(' · ')+'</small>'+
 (isHost()?((state.level<localLevel?btn('next',t('Dalej','Next stage'),'action small'):'')+btn('again',t('Rewanż','Rematch'),'action small')):'<p>'+t('Gospodarz wybiera rewanż','The host can start a rematch')+'</p>')+
 (net&&isHost()?btn('room',t('Do pokoju','Room'),'action alt small'):btn('home',net?t('Wyjdź','Leave'):t('Menu','Menu'),'action alt small')))
}
function name(id){return id===me?t('Ty','You'):P?.nameOf(id)||t('Gracz','Player')}
const target=()=>state?.members[phase()==='make'?Math.max(0,state.ids.indexOf(watch)):state.turn]
function workbench(item,p,level){
 const d=extend(item.d),options=names()
 const sub=[options[0][d[0]],options[1][d[1]],options[2][d[2]]].join(' · ')
 const tip=free?t('Przytrzymaj przycisk lub przeciągnij palcem','Hold a button or drag a finger'):p.ready?t('Czekamy na innych','Waiting for friends'):watch===me?t('Ściśnij lub pociągnij','Try a squeeze or a stretch'):t('Wypróbuj gniotka','Try this toy')
 const hint='<div class="hint craft">'+tip+'<em>'+sub+'</em></div>'
 const ready=editable()?btn('ready',icon('ok')+(net?t('Gotowe','Ready'):t('Sprawdź','Test it')),'action alt small'):''
 const spin=btn('turn',icon('spin'),'bubble')
 const freeButton=btn('free',icon(free?'back':'squeeze')+(free?t('Wróć','Back'):t('Zgniataj','Squish')),'action small')
 const prev=$('strip'),offset=prev?.scrollLeft||0,same=prev?.dataset.kind===String(tab)
 let body=''
 if(free){
  const modes=t(['Spłaszcz','Ściśnij','Wyciągnij'],['Flatten','Squeeze','Stretch'])
  body='<div class="presses">'+modes.map((n,i)=>btn('press'+(i+1),icon(['flat','sides','pull'][i])+n,'push')).join('')+'</div><div class="controls">'+spin+freeButton+ready+'</div>'
 }else if(editable()){
  let row='',picker=''
  if(tab===7){
   row='<label class="softness">'+t('Jędrny','Firm')+'<input type="range" min="0" max="100" step="1" id="give" value="'+d[7]+'" aria-label="'+t('Miękkość','Softness')+'">'+t('Miękki','Soft')+' <b id="level">'+d[7]+'%</b></label>'
  }else{
   if(tab===3){
    picker='<div class="swatches">'+[t('Baza','Base'),t('Wzór','Print')].map((n,i)=>btn('sw'+i,'<i style="background:'+(i?secondary(d):primary(d))+'"></i>'+n,i===swatch?'on':'')).join('')+'<label>'+t('Własny','Custom')+'<input type="color" id="custom" value="'+(swatch?secondary(d):primary(d))+'"></label></div>'
   }
   let order=options[tab].map((_,i)=>i)
   if(tab===0)order=[0,1,4,9,14,12,17,5,8,13,16,6,7,10,11,15,18,19,2,3]
   let list=order.map(i=>{
    let n=options[tab][i],a=d.slice();a[tab]=i
    const locked=!(tab===3&&swatch)&&!design(a,state.level)
    const active=tab===3?(swatch?secondary(d):primary(d))===colors[i]:i===d[tab]
    return '<button aria-label="'+n+'" aria-pressed="'+active+'" title="'+n+'" id="opt'+i+'" class="'+(tab===3?'dye ':tab===0?'shape ':'')+(active?'on':'')+'" style="--hue:'+colors[i]+'">'+(tab===0?thumbnail(i):'')+(locked?icon('lock'):tab===3?'':n)+'</button>'
   }).join('')
   row=btn('left',icon('back'),'edge')+'<div class="strip" id="strip" data-kind="'+tab+'">'+list+'</div>'+btn('right',icon('forward'),'edge')
  }
  const tray='<div class="tray"><div class="line">'+labels().map((n,i)=>btn('tab'+i,n,i===tab?'on':'')).join('')+'</div>'+picker+'<div class="row">'+row+'</div></div>'
  body=tray+'<div class="controls"><div class="tools">'+spin+btn('dice',icon('dice'),'bubble')+btn('undo',icon('undo'),'bubble')+btn('heart',icon('heart'),'bubble')+'</div>'+freeButton+ready+'</div>'
 }else body='<div class="controls">'+freeButton+btn('mine',watch===me?t('Edytuj','Edit'):t('Mój gniotek','My toy'),'action alt small')+'</div>'
 $('ui').innerHTML=level+hint+'<div class="dock work '+(free?'playing':'')+'">'+body+'</div>'
 for(const [id,title] of Object.entries({left:t('Wstecz','Previous'),right:t('Więcej','More'),dice:t('Losuj','Shuffle'),heart:t('Moje gniotki','My squishies'),undo:t('Cofnij','Undo'),turn:t('Obróć','Turn')})){
  if($(id)){$(id).title=title;$(id).ariaLabel=title}
 }
 const strip=$('strip')
 if(strip){
  if(strip.scrollWidth<=strip.clientWidth+1){$('left').style.visibility='hidden';$('right').style.visibility='hidden'}
  strip.scrollLeft=same?offset:0
  const on=strip.querySelector('.on')
  if(on&&(!same||tab!==3))on.scrollIntoView({block:'nearest',inline:'nearest'})
  strip.onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){strip.scrollLeft+=e.deltaY;e.preventDefault()}}
 }
}
function paint(){
 if(!loaded)return
 if(state&&!self()){home();return}
 let p=self(),ph=phase(),item=target()
 let stamp=[ph,lang,net,me,state?.seed,state?.seq,state?.level,chosen,watch,tab,free,swatch,state?.pause,issue,JSON.stringify(state?.members.map(q=>[q.id,q.d,q.ready,q.passed,q.points,q.feedback]))].join('|')
 if(stamp===lastHTML)return
 lastHTML=stamp;top()
 if(!state){
  $('team').innerHTML=''
  $('ui').innerHTML='<div class="tag">'+t('Symulator gniotków','Squishy simulator')+'</div><div class="actions">'+btn('solo',icon('play')+t('Graj solo','Play solo'),'action')+btn('online',icon('group')+t('Zagraj online','Play online')+' <small>2-4</small>','action alt')+'</div>'
  view.style(design(previousDesign)?previousDesign:menuToy)
  return
 }
 if(ph!=='make')free=false
 if(lastStage!==state.seed+'-'+state.seq){
  touches.clear();angle=0;pending=false;queue=[];lastStage=state.seed+'-'+state.seq
  $('pointers').innerHTML=''
 }
 if(issue){sheet('<h2>'+issue+'</h2>'+btn('home',t('Wróć do menu','Back to menu'),'action'));return}
 if((!manual||net)&&state.pause)pausePanel()
 else if(!manual&&ph!=='done'&&opened())close()
 if(p.feedback!==lastFeedback){
  lastFeedback=p.feedback;pending=false
  if(p.gain>0){note('win');view.cheer();toast('+'+p.gain,980);if(state.round===1&&ph==='play')speak('good')}
  else{note('miss');toast(p.gain===-1?t('Jeszcze trochę!','A little more!'):t('Trochę lżej!','A little less!'),950)}
 }
 view.style(item.d)
 $('team').innerHTML=net&&ph!=='done'?state.members.map((q,i)=>btn('person'+i,'<i style="--hue:'+primary(q.d)+'"></i>'+name(q.id)+(ph==='make'?q.ready?' ✓':'':q.passed?' ✓':' '+q.points),q===item?'chosen':'')).join(''):''
 if(ph==='done'){clearTimeout(tipTimer);$('toast').textContent='';manual=false;$('ui').innerHTML='';finish();return}
 if(ph==='make'){
  let level='<div class="ribbon">'+t('Etap','Stage')+' '+[0,1,2].map(n=>btn('lvl'+n,n<=localLevel||n<=state.level?String(n+1):icon('lock'),state.level===n?'on':'')).join('')+'</div>'
  if(net)level='<div class="ribbon">'+t('Pracownia','Workshop')+' · '+state.members.filter(q=>q.ready).length+' / '+state.members.length+'</div>'
  workbench(item,p,level)
 }else{
  const g=goal(state)
  let verb=g.stretch?(g.dir===0?t('Pociągnij w górę ↑','Pull up ↑'):g.dir>0?t('Pociągnij w prawo →','Pull right →'):t('Pociągnij w lewo ←','Pull left ←')):t('Ściśnij i przytrzymaj','Press and hold')
  let sub=g.stretch?t('Przeciągnij i puść w zielonym polu','Drag and release in the green band'):t('Puść w zielonym polu','Release in the green band')
  $('ui').innerHTML='<div class="ribbon">'+(net?name(item.id):t('Etap ','Stage ')+(state.level+1))+' · '+t('Próba ','Test ')+(state.round+1)+'/3 <b>'+state.points+' '+t('pkt','pts')+'</b></div><div class="hint">'+(p.passed?t('Brawo! Teraz inni','Well done! Waiting for friends'):verb)+'<em>'+names()[1][item.d[1]]+(net?' · '+(state.turn+1)+'/'+state.members.length:'')+'</em></div><div class="meter"><label><span>'+(p.passed?t('Gotowe','Done'):sub)+'</span><span id="pct">0%</span></label><div class="track" id="track"><i id="fill"></i><span style="left:'+100*(g.center-g.width)+'%;width:'+g.width*200+'%"></span><b id="pin"></b></div></div>'
 }
}
function broadcast(){
 if(net&&isHost()&&P.state.connected)P.send({sq:40,s:state})
}
function send(op,a){
 if(!state)return
 const msg={op,a,target:watch,seq:state.seq,seed:state.seed}
 if(isHost()){apply(state,me,msg);paint()}
 else{
  if(op==='style'){msg.rev=++revision;draft=msg;self().d=a}
  if(op==='lift'&&phase()==='play')pending=true
  if(op==='dots'||op==='style')queue=queue.filter(x=>x.op!==op)
  queue.push(msg);paint()
 }
}
function transmit(){
 if(!net||!state||issue||!P?.state.connected)return
 if(isHost())broadcast()
 else if(queue.length&&P.send({sq:40,input:queue.slice(0,8)}))queue.splice(0,8)
}
setInterval(transmit,82)
window.addEventListener('edek:party',e=>{
 let {type,from,payload:m,state:r}=e.detail
 if(type==='state'&&net&&state){
  if(!r.connected){touches.clear();pending=false;issue=t('Wznawiamy połączenie…','Reconnecting…');paint();return}
  if(!r.players.includes(me)){home();return}
  issue=''
  if(r.host===me){
   for(let id of [...state.ids])if(!r.players.includes(id))depart(state,id)
   if(!own(state,watch))watch=me
   if(state.ids.length<2)issue=t('Znajomy opuścił grę','Your friend left')
  }
  paint();return
 }
 if(type!=='message'||!loaded||!m||m.sq!==40||!P?.state.connected||!P.state.players.includes(from)||from===P.state.me)return
 const room=P.state
 if(from===room.host&&valid(m.s,room.players)&&m.s.ids[0]===from&&own(m.s,room.me)){
  let fresh=!net||state?.seed!==m.s.seed
  if(!fresh&&m.s.seq<state.seq)return
  if(fresh){
   stopSpeech();free=false;historyStack=[];swatch=0;draft=null;lastFeedback=0;lastStage='';tab=0;manual=false;watch=room.me;queue=[];pending=false;close()
  }
  net=true;me=room.me;state=m.s;issue=state.members.length<2?t('Przerwano sesję','Session ended'):''
  if(!own(state,watch))watch=me
  if(draft&&state.phase==='make'&&self().rev!==draft.rev)self().d=draft.a.slice()
  else draft=null
  P.resumeMatch?.(from)
  paint()
 }else if(net&&state&&isHost()&&own(state,from)&&Array.isArray(m.input)&&m.input.length<=8){
  for(let a of m.input)apply(state,from,a)
  paint()
 }
})
window.EWMatch={get ready(){return loaded},start(){if(loaded)start(true)}}
function changeLanguage(){
 lang=t('en','pl')
 try{localStorage.setItem('edek.lang',lang)}catch{}
 const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url)
 if(!net&&!state){location.reload();return}
 stopSpeech();lastHTML='';paint()
}
function selectButton(id){
 unlock()
 if(!loaded)return
 if(id==='lang'){changeLanguage();return}
 if(id==='sound'){muted=!muted;save('sq.mute',muted);if(muted)stopSpeech();else{unlock();note('pick')}top();return}
 if(id==='help'){help();return}
 if(id==='solo'){start();note('pick');return}
 if(id==='online'){
  if(P)P.open()
  else toast(t('Brak połączenia z pokojami','Rooms are offline'))
  return
 }
 if(id==='ok'){close();if(state?.pause&&!net)send('pause');return}
 if(id==='home'){home();return}
 if(!state)return
 if(id==='pause'||id==='resume'){
  if(isHost()){stopSpeech();send('pause')}
  return
 }
 if(id==='room'&&isHost())P.returnToRoom()
 if(id==='again'&&isHost())start(net,state.level)
 if(id==='next'&&isHost())start(net,Math.min(2,state.level+1))
 if(id.startsWith('lvl')&&!net){
  let n=+id[3]
  if(n<=localLevel){chosen=n;start(false,n)}else toast(t('Zdobądź 230 pkt na niższym etapie','Score 230 in the previous stage'))
 }
 if(id==='free'&&phase()==='make'){
  touches.clear();send('dots',[]);free=!free;paint();note('pick');return
 }
 if(id==='dice'&&editable())lucky()
 if(id==='undo'&&editable()){
  if(historyStack.length)edit(historyStack.pop(),false)
  else toast(t('Brak zmian do cofnięcia','Nothing to undo'))
 }
 if(id==='heart')collection()
 if(id==='store'&&editable()&&gallery.length<12){
  try{save('sq.photo.'+extend(self().d).join(),view.photo())}catch{}
  gallery.unshift(extend(self().d));save('sq.toys',gallery);note('win');collection()
 }
 if(id.startsWith('erase')){
  const index=+id.slice(5)
  sheet('<h2>'+t('Usunąć gniotka?','Remove this toy?')+'</h2>'+btn('delete'+index,t('Usuń','Remove'),'action small')+btn('heart',t('Anuluj','Cancel'),'action alt small'))
 }
 if(id.startsWith('delete')){
  try{localStorage.removeItem('sq.photo.'+gallery[+id.slice(6)].join())}catch{}
  gallery.splice(+id.slice(6),1);save('sq.toys',gallery);collection()
 }
 if(id.startsWith('loadToy')){
  const d=gallery[+id.slice(7)]
  if(design(d,state.level)){close();edit(d);angle=0}
  else toast(t('Wybierz wyższy etap','Choose a higher stage'))
 }
 if(id==='sw0'||id==='sw1'){swatch=+id[2];paint()}
 if(id==='left'||id==='right'){
  let list=$('strip')
  list.scrollBy({left:(id==='left'?-1:1)*list.clientWidth*.8,behavior:'smooth'})
 }
 if(id==='turn'){angle+=Math.PI/2;note('pick')}
 if(id.startsWith('tab')){tab=+id.slice(3);paint();note('pick')}
 if(id.startsWith('opt'))choose(+id.slice(3))
 if(id.startsWith('person')&&phase()==='make'){
  send('dots',[]);touches.clear();angle=0;watch=state.ids[+id.slice(-1)];paint()
 }
 if(id==='mine'){if(watch===me&&self().ready)send('ready',self().d);watch=me;paint()}
 if(id==='ready'&&editable()){angle=0;free=false;touches.clear();send('dots',[]);note('pick');send('ready',self().d)}
}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(b)selectButton(b.id)})
for(const type of ['input','change'])document.addEventListener(type,e=>{
 const id=e.target.id
 if(!editable()||!['give','custom'].includes(id))return
 const d=extend(self().d)
 if(id==='give'){
  d[7]=+e.target.value;$('level').textContent=d[7]+'%'
 }else{
  d[8+swatch]=parseInt(e.target.value.slice(1),16)+1
  if(swatch&&!d[4])d[4]=1
 }
 if(type==='input')view.style(d)
 else edit(d)
})
function enabled(){return loaded&&!opened()&&!P?.isOpen&&!pending&&!self()?.passed&&phase()!=='done'}
function press(id,x,y,keyboard=false,mode=0){
 if(!enabled()||touches.size>=5)return
 let pt=keyboard?[.24,.13,.68]:view.hit(x,y)
 if(!pt)return
 unlock();note('press')
 let offset=view.plane(x,y)
 touches.set(id,{mode,offset,pt,x,y,key:++pointerSerial,at:performance.now(),dx:0,dy:0})
}
function move(id,x,y){
 let a=touches.get(id);if(!a)return
 let vec=view.plane(x,y).sub(a.offset)
 let dx=vec.x*Math.cos(view.main.children[0].rotation.y)+vec.z*Math.sin(view.main.children[0].rotation.y)
 a.x=x;a.y=y;a.dx=clamp(dx,-1.45,1.45);a.dy=clamp(vec.y,-1.45,1.45)
}
const sample=(o,now)=>{
 const q=Math.max(0,(now-o.at)*.001)
 const factor=[.62,.50,.77][target()?.d[1]??0]
 let k=(q*factor)%2
 const pressure=phase()==='play'?.115+.885*(k<1?k:2-k):clamp(.19+.81*(1-Math.exp(-q*factor*8.6)))
 return [...o.pt,o.dx,o.dy,pressure,o.mode].map(v=>Math.round(1000*v)/1000)
}
const samples=now=>[...touches.values()].map(o=>sample(o,now))
function release(id,cancel=false){
 const a=touches.get(id);if(!a)return
 const all=samples(performance.now())
 touches.delete(id)
 if(!touches.size){
  if(!cancel)note('lift')
  if(state)send(cancel?'dots':'lift',cancel?[]:all)
 }
}
const canvas=$('studio')
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);press(e.pointerId,e.clientX,e.clientY)})
canvas.addEventListener('pointermove',e=>move(e.pointerId,e.clientX,e.clientY))
canvas.addEventListener('pointerup',e=>release(e.pointerId))
canvas.addEventListener('pointercancel',e=>release(e.pointerId,true))
for(const type of ['pointerdown','pointerup','pointercancel','lostpointercapture'])document.addEventListener(type,e=>{
 const btn=e.target.closest?.('.push')
 if(!btn){
  if(type!=='pointerdown'&&touches.get(e.pointerId)?.mode)release(e.pointerId,type!=='pointerup')
  return
 }
 if(type==='pointerdown'){
  btn.setPointerCapture(e.pointerId)
  press(e.pointerId,...view.center(),true,+btn.id.slice(-1))
 }else release(e.pointerId,type!=='pointerup')
})
const keys=new Set()
addEventListener('keydown',e=>{
 if(P?.isOpen||!loaded)return
 if(e.code==='Escape'){
  if(manual)selectButton('ok')
  else if(state&&phase()!=='done'&&isHost())selectButton('pause')
  return
 }
 if(!enabled()||e.target.tagName==='INPUT')return
 if(phase()==='make'&&['KeyW','KeyS','Space'].includes(e.code)){
  if(e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.code==='Space'&&!e.target.classList.contains('push'))return
  const mode=e.target.classList?.contains('push')&&e.code==='Space'?+e.target.id.slice(-1):e.code==='Space'?1:e.code==='KeyW'?3:2
  e.preventDefault();if(!e.repeat)press('force'+e.code,...view.center(),true,mode)
  return
 }
 if(e.code==='Enter'&&document.activeElement.tagName!=='BUTTON'){
  if(!state)start()
  else if(editable())selectButton('ready')
 }
 if(e.code==='KeyQ'||e.code==='KeyE')angle+=e.code==='KeyQ'?-.53:.53
 if(e.code==='Space'||e.code.startsWith('Arrow')){
  if(e.code==='Space'&&document.activeElement.tagName==='BUTTON'&&document.activeElement.matches(':focus-visible')&&phase()!=='play')return
  e.preventDefault();keys.add(e.code)
  if(!touches.has('key'))press('key',...view.center(),true)
 }
})
addEventListener('keyup',e=>{release('force'+e.code);keys.delete(e.code);if(!keys.size)release('key')})
addEventListener('blur',()=>{keys.clear();for(let key of touches.keys())release(key,true)})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopSpeech();if(state&&!net&&!state.pause&&phase()!=='done')send('pause')}
})
let last=0,lastPressure=-1000
function draw(now){
 let dt=Math.min(.09,(now-last)/1000);last=now
 const key=touches.get('key')
 if(key){
  key.dx=clamp(key.dx+(Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft')))*dt*.76,-1.45,1.45)
  key.dy=clamp(key.dy+(Number(keys.has('ArrowUp'))-Number(keys.has('ArrowDown')))*dt*.76,-1.45,1.45)
 }
 const pts=samples(now),ph=phase(),show=[]
 if(touches.size&&state&&now-lastSend>75){send('dots',pts);lastSend=now}
 let i=0
 for(let o of touches.values())show.push([o.key,pts[i++]])
 if(net&&state)for(let q of state.members)if(q.id!==me&&(ph!=='make'||q.watch===watch)){
  q.dots.forEach((p,i)=>show.push([q.id+'_'+i,p]))
 }
 if(!state&&!touches.size){
  const cycle=(now/1000)%5.1
  if(cycle>.8&&cycle<2.1){
   const f=Math.sin((cycle-.8)*Math.PI/1.3)
   show.push(['demo',[.51,.34,.51,.22*f,-.16*f,f*.82]])
  }
 }
 view.frame(dt,free&&ph==='make'?'free':ph,show,angle,!!state?.pause)
 if(ph==='play'&&$('pin')){
  const g=goal(state),v=reading(g,pts),percent=v*100+'%'
  $('pin').style.left=$('fill').style.width=percent
  $('track').classList.toggle('ok',Math.abs(v-g.center)<=g.width)
  $('pct').textContent=Math.round(v*100)+'%'
 }
 if(show.length&&ph==='make')lastPressure=now
 document.body?.classList.toggle('pressing',ph==='make'&&now-lastPressure<520)
 const marks=[...touches.values()].filter(o=>!o.mode).map(o=>[o.x,o.y,'',view.anchor(o.pt)])
 if(net&&state)for(let [k,d] of show)if(typeof k==='string'&&!d[6]){
  marks.push([...view.anchor(d),'other'])
 }
 if(marks.length!==$('pointers').children.length)$('pointers').innerHTML=marks.map(()=>'<i></i>').join('')
 marks.forEach(([x,y,c,a],i)=>{
  let o=$('pointers').children[i];o.className='mark '+c
  const dx=(a?.[0]??x)-x,dy=(a?.[1]??y)-y
  const r=Math.max(0,Math.hypot(dx,dy)-22)
  o.style.cssText='left:'+x+'px;top:'+y+'px;--hue:#ffcf29;--tail:'+r+'px;--alpha:'+(r>5?1:0)+';--rad:'+Math.atan2(dy,dx)+'rad'
 })
 requestAnimationFrame(draw)
}
try{
 top()
 view=await makeView(canvas);loaded=true
 paint();draw(performance.now());$('load').hidden=true
}catch(e){
 console.error(e);$('load').innerHTML='<div style="font:20px Text">'+t('Nie udało się otworzyć pracowni 3D.','Could not open the 3D workshop.')+'</div>'+btn('retry',t('Spróbuj ponownie','Retry'),'action')
 $('retry').onclick=()=>location.reload()
}

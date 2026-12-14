import {setup,render,update,pick,project,inspect} from './scene.js'
import {start,types,stages,trial,X,Z,alter,turn,near} from './physics.mjs'
const $=q=>document.querySelector(q), ui=$('#ui'), paper=$('#paper'),right=$('#right'),canvas=$('#stage')
const party=window.EdekParty
const param=new URLSearchParams(location.search)
function save(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{}}
let lang=(param.get('lang')||save('edek.lang'))==='en'?1:0
let muted=save('nut-mute')==='1'
let data={best:stages.map(()=>0),level:0}
try{
 const d=JSON.parse(save('nut-12-v1'))
 if(Array.isArray(d?.best)&&Number.isInteger(d.level)&&stages[d.level]){
    data.best=stages.map((_,i)=>Math.min(100,Math.max(0,Number(d.best[i])||0)))
    data.level=d.level===5?6:d.level
 }
}catch{}
const nextLevel=i=>i===4?6:i===5||i===10?-1:i+1
const number=i=>i===5?'∞':i>5?i:i+1
const routesOrder=[0,1,2,3,4,6,7,8,9,10,5]
const partImage=n=>'<img alt="" class="model" draggable="false" src="./toy-'+n+'.webp">'
const face=n=>'<img class="face" alt="" draggable="false" src="./'+n+'.svg">'
const stageArt=i=>i>=6?'<i class="double">'+partImage(stamps[i])+partImage(i===9?'felt':i===10?'nibble':stamps[i])+'</i>':partImage(stamps[i])
const stamps=['tunnel','bridge','rock','felt','goal','turn','tunnel','bridge','rock','nibble','goal']
const styleNames=[['Słońce','Sunshine'],['Jagoda','Blueberry'],['Mandarynka','Tangerine'],['Mięta','Mint']]
let decor=Math.min(3,Math.max(0,parseInt(save('nut-room'))||0))
const dressing=()=>{if(!document.body)return;document.body.dataset.decor=decor}

let s={...start(),mode:'menu'},run,tool=0,mode=0,seed=0,session='',ready=false,online=false
let lastTime=0,sendTime=0,showTime=0,guestDelta=0,pending=0,gesture=null,view='',captionTimer=0,captionVoice=false
const text=(a,b)=>lang?b:a,locale=()=>text('pl','en'),lead=()=>!online||party.state.me===party.state.host
const list=[['Szyna','Rail'],['Tunel','Tunnel'],['Mostek','Bridge'],['Kolebka','Rocker'],['Filc','Felt']]
const parts=types
const icons={sound:'M3 10H7L12 5V19L7 14H3Z M16 9Q19 12 16 15 M19 6Q25 12 19 18',mute:'M3 10H7L12 5V19L7 14H3Z M16 9L22 15M22 9L16 15',undo:'M9 4L3 10L9 16 M4 10H15Q21 10 21 16Q21 20 15 20',pause:'M8 5V19M16 5V19',go:'M6 4L19 12L6 20Z',lock:'M6 11V8A6 6 0 0 1 18 8V11M4 11H20V21H4ZM12 15V17',camera:'M3 6H14V18H3ZM14 10L21 6V18L14 14',team:'M3 21V18Q4 14 9 14T15 18V21M13 7A4 4 0 1 0 5 7A4 4 0 1 0 13 7M17 5Q22 9 17 12M18 15Q22 16 22 20',home:'M2 12L12 3L22 12 M5 10V21H19V10',redo:'M20 5V11H14 M20 11A8 8 0 1 0 19 16'}
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>'
const btn=(id,label,c='',ic='',a='')=>'<button id="'+id+'" class="'+c+'" '+a+'>'+(ic?icon(ic):'')+label+'</button>'
const attrs=t=>'aria-label="'+t+'" title="'+t+'"'
const names=t=>list[t][lang]
let audio,clip=null,nextPaw=0,lastI=0,comparison=null,lastRatings={}
const recordings={}
async function loadSounds(){
 for(const n of ['snap','pads','felt','echo','bell','axle']){
    try{const a=await fetch('./'+n+'.wav');recordings[n]=await audio.decodeAudioData(await a.arrayBuffer())}catch{}
 }
}
function fx(n,volume=1,rate=1){
 if(!audio||muted||!recordings[n])return false
 const o=audio.createBufferSource(),g=audio.createGain()
 o.buffer=recordings[n];o.playbackRate.value=rate;g.gain.value=volume
 o.connect(g);g.connect(audio.destination);o.start();return true
}
function arm(){
 if(muted)return
 try{if(!audio){audio=new AudioContext();loadSounds()}audio.resume()}catch{}
}
function note(freq,d=.13,level=.045,type='sine',offset=0){
 if(!audio||muted)return
 const o=audio.createOscillator(),v=audio.createGain(),now=audio.currentTime+offset
 o.type=type;o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(freq*.76,now+d)
 v.gain.setValueAtTime(.0001,now);v.gain.exponentialRampToValueAtTime(level,now+.004);v.gain.exponentialRampToValueAtTime(.0001,now+d)
 o.connect(v);v.connect(audio.destination);o.start(now);o.stop(now+d+.005)
}
function clack(){if(fx("snap",.29,.94+Math.random()*.15))return;note(602,.086,.055,'triangle');note(344,.081,.061,'sine',.041)}
function tip(t,d=2200,voice=false){
 clearTimeout(captionTimer);captionVoice=voice
 const e=$('#caption');e.hidden=false;e.textContent=t
 captionTimer=setTimeout(()=>{e.hidden=true;captionVoice=false},d)
}
function silence(){clip?.pause();clip=null;if(captionVoice)$('#caption').hidden=true}
function bravo(){
 silence()
 const line=text('Edek: Brawo!','Edek: Well done!')
 tip(line,1740,true)
 if(muted)return
 clip=new Audio('./'+locale()+'.mp3');clip.volume=.74
 clip.play().catch(()=>{if(clip&&s.mode==='result'&&!muted)tip(line,2400,true)})
}
function top(){
 dressing()
 document.documentElement.lang=locale()
 document.title=text('Tor dla chomika','Hamster Run')+' | EDEK World'
 $('#brand').hidden=s.mode!=='menu'
 right.innerHTML=(s.mode==='menu'?btn('decor','<i class="swatch"></i>','round','',attrs(text('Zmień wystrój','Change decor')+' · '+styleNames[decor][lang])):'')+btn('language',locale().toUpperCase(),'round','',attrs(text('English','Polski')))+btn('sound','','round',muted?'mute':'sound',attrs(text('Dźwięk','Sound')))+(s.mode!=='menu'?btn('pause','','round','pause',attrs(text('Pauza','Pause'))):'')
}
function sheet(id,body){
 view=id;paper.hidden=!id;paper.className=id
 paper.innerHTML=id?'<section class="sheet">'+body+'</section>':''
}
const close=()=>sheet('','')
function guide(){
 const rows=[
  ['turn',text('Od chomika do flagi','Hamster to flag'),text('Prowadź palec lub mysz po strzałkach. Szyny same skręcają.','Drag along the arrows. The rails bend as you go.')],
  ['tunnel',text('Podmieniaj klocki','Swap the pieces'),text('Wybierz klocek z półki i dotknij prostej. Pasek u góry pokazuje cel trasy.','Choose a piece and tap a straight. Check the goal at the top.')],
  ['nibble',text('Zbierz smakołyki','Pick up snacks'),text('Przeprowadź tor przez wszystkie przysmaki i włącz próbę. Gwiazdka wskaże miejsce do poprawy.','Pass through every treat and start a test. A star marks where to improve.')]]
 sheet('guide','<h2>'+face('peanut')+text('Jak grać?','How to play')+'</h2>'+rows.map(([pic,title,copy])=>'<div class="lesson">'+partImage(pic)+'<div><b>'+title+'</b>'+copy+'</div></div>').join('')+'<p class="keys">'+text('Strzałki układają trasę. 1–5 wybiera klocek, Enter go podmienia, Backspace cofa. Spacja zaczyna próbę, C zmienia kamerę, Esc włącza pauzę.','Arrow keys build. 1–5 to pick a piece, Enter to swap, Backspace to undo. Space to test, C for camera, Esc to pause.')+'</p>'+btn('close',text('Zaczynamy!','Got it!'),'cta','go'))
}
function map(){
 const passed=data.best.filter((x,i)=>i!==5&&x>0).length
 sheet('map','<h2>'+face('solo')+text('Moje trasy','My tracks')+' <small>'+passed+'/10</small>'+btn('pageDown','','sec','go',attrs(text('Przewiń trasy','Scroll tracks')))+'</h2><div id="map">'+routesOrder.map(i=>{
   const g=stages[i],blocked=i>data.level
   return btn('level'+i,stageArt(i)+'<span><b>'+number(i)+' · '+g.name[lang]+'</b><small>'+(blocked?text('Do odkrycia','Locked'):data.best[i]?text('Rekord ','Best ')+data.best[i]+'/100':i===5?text('Bez ograniczeń','Free build'):text('Zbuduj tor','Build a track'))+'</small></span>'+icon(blocked?'lock':'go'),data.best[i]?'won':'','',blocked?'disabled':'')
 }).join('')+'</div>'+btn('close',text('Wróć','Back'),'sec'))
 const list=$('#map'),arrow=$('#pageDown')
 const syncArrow=()=>{
   arrow.hidden=list.scrollHeight<=list.clientHeight+3
   arrow.classList.toggle('up',list.scrollTop+list.clientHeight>=list.scrollHeight-3)
 }
 syncArrow()
 list.onscroll=syncArrow
 arrow.onclick=()=>list.scrollTo({top:arrow.classList.contains('up')?0:list.scrollTop+list.clientHeight*.8,behavior:'smooth'})

}
function pauseScreen(){
 sheet('pause','<h2>'+face('coach')+text('Przerwa','Take a break')+'</h2><p>'+text('Rekord','Best')+' '+data.best[s.level]+'/100</p><div class="buttons">'+btn('resume',text('Wznów','Resume'),'cta','go')+btn('help',text('Jak grać?','How to play?'),'sec')+(!online?btn('mapBtn',text('Trasy','Tracks'),'sec')+btn('home',text('Menu','Menu'),'sec','home'):lead()?btn('room',text('Do pokoju','Lobby'),'sec','team'):btn('leave',text('Opuść pokój','Leave room'),'sec'))+'</div>')
}
function goals(){
 const L=stages[s.level],check=ok=>ok?'✓ ':''
 return [...Array.from(new Set(L.need),n=>{const target=L.need.filter(t=>t===n).length,cnt=s.tiles.filter(t=>t===n).length;return check(cnt>=target)+names(n)+(target>1?' '+Math.min(target,cnt)+'/'+target:'')}),...(L.nuts.length?[text('Przysmaki ','Snacks ')+L.nuts.filter(n=>s.route.includes(n)).length+'/'+L.nuts.length]:[]),...(L.min?[text('Wygoda ','Comfort ')+L.min+'+']:[])].join(' · ')
}
addEventListener('resize',()=>{if(view==='map')requestAnimationFrame(()=>$('#map')?.onscroll?.())})
function advice(){
 if(run.win&&s.level===2&&run.score>=92&&run.advice==='curve')return text('Tak jest! Z kolebki prosto na miękkie łapki!','That’s it! Off the rocker and straight onto my paws!')
 if(run.advice==='perfect'){
   const cheers=[
    ['Dwa tunele i ani jednego otarcia wąsów!','Two tunnels and not a whisker out of place!'],
    ['Oba mostki zaliczone. Widziałem całe jezioro!','Both bridges crossed. I could see the whole lake!'],
    ['Dwie huśtawki i miękkie lądowanie. Jeszcze raz!','Two seesaws and a soft landing. Again!'],
    ['Wszystkie przekąski w policzkach! To był piknik!','My cheeks are full! What a picnic!'],
    ['Pięć przysmaków i taki wygodny tor! Brawo!','Five treats and such a smooth ride! Brilliant!']]
   return (cheers[s.level-6]||['Świetny tor! Przejechałbym go jeszcze raz!','What a track! Let’s go again!'])[lang]
 }
 if(run.advice==='cushion')return text('Tu przyda się filc. Łapki wylądują miękko!','A felt pad here would soften the landing!')
 const name=run.need?names(run.need):''
 const m={end:['Dociągnij tor do flagi.','Take the track all the way to the flag.'],snack:['Chcę tę przekąskę! Poprowadź tędy tor.','I want that snack! Take the track through it.'],missing:['Dodaj klocek „'+name+'” na prostej.','Add a '+(run.need===4?'felt pad':name.toLowerCase())+' on a straight.'],curve:['Tu mnie znosi! Daj mi prostą przed łukiem.','I skid here! Try a straight before this bend.'],bump:['Tu podskakuję. Przyda mi się prosta po zjeździe.','A bumpy spot! Give me a straight after the hill.'],rest:['Tu zmieści się jeszcze jeden tunel!','Another tunnel could fit here!'],nice:['Ale jazda! Łapki aż proszą o więcej.','What a run! My paws want another go.']}
 if(run.advice==='missing'&&s.tiles.includes(run.need))return text('Potrzebuję jeszcze jednego klocka „'+name+'”.','Add one more '+name.toLowerCase()+' on a straight.')
 if(run.advice==='curve'&&run.path[run.mark-1]?.kind==='flat')return text('Tu mnie znosi! Wydłuż prostą przed łukiem.','I skid here! Try a longer straight before this bend.')
 if(run.advice==='moveTunnel')return text('Przenieś tunel na inną prostą. Za kolebką zostaw szynę.','Move the tunnel to another straight. Leave a rail after the rocker.')
 if(run.advice==='landing')return text('Przyda mi się prosta tuż za kolebką.','I need a straight right after the rocker.')
 if(run.win&&run.comfort===100&&run.flow<90)return text('Miękko! Na prostej za gwiazdką łatwiej złapię rytm.','So soft! A straight by the star could help my rhythm.')
 if(run.win&&run.comfort===100&&run.fun===100)return m.nice[lang]
 return m[run.advice][lang]
}
function result(){
 const win=run.win
 const more=win&&nextLevel(s.level)>=0
 const title=win?(s.level===10?text('Mistrz toru!','Track champion!'):text('Meta!','Finish!')):text('Jeszcze próba?','Try again?')
 const stats=[text('Wygoda','Comfort'),text('Płynność','Flow'),text('Frajda','Fun')].map((n,i)=>{
   const v=[run.comfort,run.flow,run.fun][i]
   const diff=comparison?v-comparison[i]:0
   return '<div class="meter"><span>'+n+'</span><i><em style="width:'+v+'%"></em></i><span>'+v+(diff?'<small class="delta '+(diff>0?'plus':'')+'">'+(diff>0?'+':'')+diff+'</small>':'')+'</span></div>'
 }).join('')
 const reward=more?'<span class="reward">'+partImage(s.level<3?types[s.level+2]:stamps[nextLevel(s.level)])+text('Dalej · ','Next · ')+(s.level<3?names(s.level+2):stages[nextLevel(s.level)].name[lang])+'</span>':''
 return '<section id="totals" class="sheet"><h2>'+face(win?'solo':'coach')+title+' <strong>'+run.score+'<small>/100</small></strong></h2>'+stats+'<p>'+text('Rekord ','Best ')+data.best[s.level]+' · '+s.time.toFixed(1)+' s</p><p class="feedback">'+text('Fistaszek','Peanut')+' · '+advice()+'</p><p>'+reward+'</p><div class="buttons">'+btn('fix',text('Popraw','Edit'),'sec')+(more?btn('next',text('Dalej','Next'),'cta','go'):btn('again',text('Jeszcze raz','Try again'),'cta','redo'))+'</div><div class="buttons">'+(win&&s.level!==5&&s.level>=4?btn('free',text('Własny tor','Freestyle')):'')+(more?btn('again',text('Rewanż','Rematch'),'','redo'):'')+(!online?btn('home','Menu','','home'):lead()?btn('room',text('Pokój','Lobby'),'','team'):'')+btn('voice',text('Głos','Voice'),'','sound',win?'':'hidden')+'</div></section>'
}
function camLabel(){return [text('Z boku','Side view'),text('Oczami chomika','Hamster view'),text('Z góry','Overhead')][mode]}
function draw(){
 top()
 let html=''
 if(s.mode==='menu'){
    html='<img id="mark" alt="'+text('Tor dla chomika','Hamster Run')+'" src="mark-'+locale()+'.svg"><div id="dock">'+btn('solo',face('solo')+'<span>'+(data.level?text('Moje trasy','My tracks'):text('Zagraj solo','Play solo'))+'</span>','ticket')+btn('online',face('friends')+'<span>'+text('Zagraj online','Play online')+'<small>'+text('2–4 graczy','2–4 players')+'</small></span>','ticket')+btn('guide','?','','',attrs(text('Jak grać','How to play')))+'</div>'
 }else if(s.mode==='edit'){
    const L=stages[s.level],goal=goals()
    let instruction=s.route.at(-1)===L.end?text('Dotknij prostej, by zmienić klocek. Czas na próbę!','Tap a straight to change it. Ready to test!'):s.mark>=0?text('Gwiazdka wskazuje miejsce do poprawy.','The star shows where to improve.'):s.route.length<3?text('Od chomika do flagi. Dotykaj strzałek.','From hamster to flag. Tap the arrows.'):text('Przeciągnij po polach. Zakręty ułożą się same.','Drag across the rug. Turns snap into place.')
    html='<div id="ribbon">'+partImage(stamps[s.level])+'<b>'+number(s.level)+' · '+L.name[lang]+'</b><small>'+goal+'</small></div><div id="instruction" '+(s.route.length>2&&s.mark<0?'hidden':'')+'>'+instruction+'</div><div id="rack">'+parts.map((p,i)=>{
       const lock=i>s.level+1
       return btn('tool'+i,partImage(p)+(lock?icon('lock'):'')+names(i),'part','','aria-pressed="'+(tool===i)+'" '+(lock?'disabled':''))}).join('')+btn('back','','back','undo',attrs(text('Cofnij','Undo'))+(s.route.length<2?' disabled':''))+btn('test',text('Próba','Test run'),'cta','go',s.route.length<3?'disabled':'')+'</div>'
 }else if(s.mode==='run'){
    html='<div id="meter"><span></span><progress max="1"></progress></div><div id="moviebar">'+btn('cam',camLabel(),'sec','camera')+btn('stop',text('Popraw','Edit'),'sec','undo')+'</div>'
 }else html=result()
 ui.innerHTML=html+(online&&s.mode==='edit'?'<div id="crew"></div>':'')
 if($('#crew'))$('#crew').textContent=party.state.players.length+'/4 · '+(s.by?party.nameOf(s.by)+' '+text('zmienia tor','edited the track'):text('Budujemy razem','Building together'))
 if(s.pause)pauseScreen();else close()
}
function reached(){
 s.mode='result';s.time=run.duration;s.mark=run.win&&s.level===2&&run.score>=92&&run.advice==='curve'?stages[2].end:run.focus;s.seq++
 comparison=lastRatings[s.level]||null
 lastRatings[s.level]=[run.comfort,run.flow,run.fun]
 if(run.win){
    data.best[s.level]=Math.max(data.best[s.level],run.score)
    data.level=Math.max(data.level,nextLevel(s.level));save('nut-12-v1',JSON.stringify(data))
    if(!fx("bell",.19))[523,659,784,1046].forEach((n,i)=>note(n,.29,.035,'sine',i*.102))
    bravo()
 }else note(440,.3)
 window.EdekWorld?.finish?.({score:run.win?run.score:0})
 update(s);draw()
}
const feedback={next:['Zacznij od strzałki obok ostatniego klocka.','Start with an arrow by the last piece.'],fixed:['To pole jest zajęte.','This spot is taken.'],done:['Meta! Cofnij klocek lub rozpocznij próbę.','Finish reached! Undo or test your run.'],bend:['Na zakręcie zostaje łuk. Wybierz prostą.','This bend needs a curve. Pick a straight.'],tool:['Ten klocek pojawi się później.','Unlock that part in a later stage.']}
function apply(op,id,t,by){
 const args={id},last=s.mode
 if(s.pause&&op!=='resume')return
 if(op==='pause'&&!s.pause){s.pause=true;clip?.pause();audio?.suspend()}
 else if(op==='resume'&&s.pause){s.pause=false;arm();if(clip&&!muted)clip.play().catch(()=>{})}
 else if(op==='place'&&last==='edit'){
    const message=alter(s,id,t)
    if(message){if(!online||by===party.state.me)tip(feedback[message][lang],1300);else party.send({tag:'oops',session,to:by,message});return}
    clack()
 }else if(op==='undo'&&last==='edit'&&s.route.length>1){
    s.route.pop();s.tiles.pop();s.mark=-1;note(330)
 }else if(op==='test'&&last==='edit'&&s.route.length>=3){
    s.mode='run';s.time=0;s.mark=-1;run=trial(s);lastI=0;nextPaw=0
    note(782,.16);window.EdekWorld?.start?.()
 }else if(op==='fix'&&(last==='result'||last==='run')){
    s.mode='edit';s.time=0;silence()
    if(run.need)tool=run.need
 }else if(op==='free'&&last==='result'&&run.win&&s.level>=4){begin(5);return}
 else if(op==='next'&&last==='result'&&run.win&&nextLevel(s.level)>=0){
    begin(nextLevel(s.level));return
 }else if(op==='again'&&last==='result'){begin(s.level);return}
 else return
 s.by=by;s.seq++
 update(s,op==='place'?args:null);draw();send()
}
function action(op,id,t){
 if(lead())apply(op,id,t,online?party.state.me:'')
 else party.send({tag:'ask',session,op,id,t,level:s.level})
}
function begin(level){
 silence();s=start(level);tool=level?0:1;mode=0;guestDelta=0
 if(online){session=crypto.getRandomValues(new Uint32Array(2)).join('-');seed=crypto.getRandomValues(new Uint32Array(1))[0]}
 update(s);draw();send()
}
function home(){
 silence();online=false;session='';s={...start(),mode:'menu'};arm();update(s);draw()
}
function send(){
 if(!online||!lead()||!party.state.connected)return
 sendTime=performance.now()
 party.send({tag:'run12',session,seed,s})
}
function valid(b){
 if(!b||!Number.isInteger(b.level)||!stages[b.level]||!Array.isArray(b.route)||b.route.length<1||b.route.length>35||!Array.isArray(b.tiles)||b.tiles.length!==b.route.length||!['edit','run','result'].includes(b.mode)||!Number.isInteger(b.seq)||!Number.isFinite(b.time)||b.time<0||b.time>105||typeof b.pause!=='boolean'||typeof b.by!=='string')return false
 const L=stages[b.level]
 if(b.route[0]!==L.start||new Set(b.route).size!==b.route.length||b.mode!=='edit'&&b.route.length<3)return false
 return b.route.every((id,i)=>(!i||near(b.route[i-1],id))&&!L.blocks.includes(id)&&(!i||b.route[i-1]!==L.end)&&Number.isInteger(b.tiles[i])&&b.tiles[i]>=0&&b.tiles[i]<=Math.min(b.level+1,4))
}
let limits={}
addEventListener('edek:party',({detail:m})=>{
 if(!ready||!party)return
 const e=party.state
 if(m.type==='state'){
    if(online&&(!e.connected||e.game!=='tor-dla-chomika'||e.players.length<2)){
       home();tip(text('Przerwa w grze. Wróć do pokoju.','Game paused. Return to the room.'))
    }else if(online){draw();send()}
    return
 }
 const a=m.payload
 if(m.type!=='message'||!e.players.includes(m.from)||!a||typeof a!=='object'||!e.connected||e.game!=='tor-dla-chomika')return
 if(m.from===e.host&&e.me!==e.host){
    if(a.tag==='oops'&&a.to===e.me&&a.session===session&&Object.hasOwn(feedback,a.message)){tip(feedback[a.message][lang]);return}
    if(a.tag!=='run12'||typeof a.session!=='string'||a.session.length>36||!valid(a.s))return
    party.resumeMatch?.(m.from)
    const fresh=session!==a.session, b=a.s
    if(!fresh&&b.seq<s.seq)return
    if(!fresh&&b.seq===s.seq){guestDelta=b.time-s.time;return}
    if(fresh){tool=b.level?0:1;mode=0;guestDelta=0}
    const was=s,oldRun=run
    online=true;session=a.session;seed=a.seed;s=b
    if(!Number.isInteger(b.mark)||b.mark< -1||b.mark>=35)s.mark=-1
    if(s.mode!=='edit')run=trial(s)
    if(s.mode==='result'&&was.mode!=='result'){s.seq--;reached();return}
    if(s.mode==='edit'&&was.mode==='edit'&&s.route.length>was.route.length)clack()
    if(s.mode==='edit'&&was.mode!=='edit'){silence();if(!fresh&&oldRun?.need)tool=oldRun.need}
    if(s.mode==='run'&&was.mode!=='run'){nextPaw=0;lastI=0;guestDelta=0;note(782);window.EdekWorld?.start?.()}
    if(s.pause){clip?.pause();audio?.suspend()}else if(was.pause){arm();if(clip&&!muted)clip.play().catch(()=>{})}
    update(s);draw()
 }else if(online&&lead()&&a.tag==='ask'&&session===a.session&&a.level===s.level){
    const t=performance.now(),l=limits[m.from]??=[]
    while(l.length&&t-l[0]>1000)l.shift()
    if(l.length>=14)return
    l.push(t);apply(a.op,a.id,a.t,m.from)
 }
})
window.EWMatch={get ready(){return ready},start(){
 if(!party?.state.connected||party.state.host!==party.state.me||party.state.players.length<2)return
 online=true;limits={};begin(0)
}}

function place(id){
 if(id<0||s.mode!=='edit'||s.pause)return
 const selected=tool
 if(s.route.length===1&&id===s.route[0]){tip(text('Dotknij jednej ze strzałek.','Tap an arrow.'));return}
 action('place',id,selected)
 if(selected>0&&(!lead()||s.tiles.includes(selected))){tool=0;draw()}
}
function changeCam(){mode=(mode+1)%3;draw();note(605,.074)}
function togglePause(){action(s.pause?'resume':'pause')}
document.addEventListener('pointerdown',()=>{if(!s.pause)arm()},{passive:true})
// A quick swipe can cross several squares between two pointer events.
let stroke=null
function pump(line){
 if(stroke!==line||s.mode!=='edit'||s.pause||session!==line.session)return
 const cell=line.queue.shift()
 if(cell===undefined){line.sending=false;return}
 line.sending=true
 if(!s.route.includes(cell))place(cell)
 setTimeout(()=>pump(line),84)
}
function extend(e){
 const line=gesture
 if(!line||line.pid!==e.pointerId)return
 const dest=pick(e.clientX,e.clientY)
 if(dest<0||dest===line.id||line.id<0)return
 let diffX=X(dest)-X(line.id),diffZ=Z(dest)-Z(line.id)
 while(diffX||diffZ){
    if(line.id===stages[s.level].end)break
    const step=Math.abs(diffX)>=Math.abs(diffZ)?Math.sign(diffX):Math.sign(diffZ)*7
    const next=line.id+step
    if(stages[s.level].blocks.includes(next)||line.seen.has(next)||!near(line.id,next))break
    line.tap=false;line.id=next;line.seen.add(next);line.queue.push(next)
    diffX=X(dest)-X(line.id);diffZ=Z(dest)-Z(line.id)
 }
 if(!line.sending)pump(line)
}
canvas.onpointerdown=e=>{
 if(!ready||s.mode!=='edit'||s.pause||!e.isPrimary||e.button!==0)return
 canvas.setPointerCapture(e.pointerId)
 const id=pick(e.clientX,e.clientY)
 stroke=gesture={id,pid:e.pointerId,tap:id===s.route.at(-1),queue:[],seen:new Set([...s.route,id]),session,sending:false}
 if(!gesture.tap)place(id)
}
canvas.onpointermove=extend
canvas.onpointerup=e=>{
 if(gesture?.pid!==e.pointerId)return
 extend(e)
 if(gesture.tap)place(gesture.id)
 gesture=null
}
canvas.onpointercancel=()=>stroke=gesture=null
addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!ready||!b||b.disabled)return
 const k=b.id
 stroke=gesture=null
 if(k==='decor'&&s.mode==='menu'){
    decor=(decor+1)%4;save('nut-room',String(decor));dressing();update(s);top();note(500+decor*80);return
 }
 if(k==='free')action('free')
 if(k==='solo'){if(data.level)map();else begin(0)}
 if(k==='online'){if(party?.available)party.open();else tip(text('Pokoje są teraz niedostępne. Zagraj solo.','Rooms unavailable. Solo play is ready.'))}
 if(k==='room'){if(!party.returnToRoom())party.open()}
 if(k==='leave'){party.leave();home()}
 if(k==='language'){
    lang=1-lang;save('edek.lang',locale())
    const url=new URL(location);url.searchParams.set('lang',locale());history.replaceState(null,'',url)
    silence();draw()
 }
 if(k==='sound'){
    muted=!muted;save('nut-mute',muted?'1':'0')
    if(muted){silence();audio?.suspend()}else{arm();note(660)}
    top()
 }
 if(k==='guide'||k==='help')guide()
 if(k==='mapBtn')map()
 if(k.startsWith('level')&&view==='map'&&!online&&+k.slice(5)<=data.level)begin(+k.slice(5))
 if(k==='close'){if(s.pause)pauseScreen();else close()}
 if(k==='pause'||k==='resume')togglePause()
 if(k==='home')home()
 if(k==='back')action('undo')
 if(k==='cam')changeCam()
 if(k==='voice')bravo()
 if(['test','next','fix','again'].includes(k))action(k)
 if(k==='stop')action('fix')
 if(k.startsWith('tool')){tool=+k.slice(4);draw();note(515+tool*55,.09)}
})
addEventListener('keydown',e=>{
 if(!ready||party?.isOpen||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea'))return
 if(e.repeat&&!e.key.startsWith('Arrow'))return
 if(e.key==='Escape'){
    if(view==='guide'||view==='map')return $('#close').click()
    if(s.mode!=='menu')togglePause()
    return
 }
 if(view||s.pause)return
 if(e.target.matches('button')&&['Enter',' '].includes(e.key))return
 arm()
 if(s.mode==='menu'&&e.key==='Enter')return $('#solo').click()
 if(s.mode==='edit'){
    const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key]
    if(d){e.preventDefault();const n=s.route.at(-1)+d;if(n===s.route.at(-2))action('undo');else if(near(s.route.at(-1),n))place(n);return}
    if(e.key==='Enter'){let i=s.route.length-1;while(i>0&&(s.route[i]===stages[s.level].end||turn(s.route,i)))i--;place(s.route[i])}
    if(/^[1-5]$/.test(e.key))$('#tool'+(+e.key-1)).click()
    if(e.key==='Backspace'){e.preventDefault();action('undo')}
    if(e.key===' '){e.preventDefault();action('test')}
 }
 if(s.mode==='run'&&e.code==='KeyC')changeCam()
 if(s.mode==='result'&&e.key==='Enter')action(run.win&&nextLevel(s.level)>=0?'next':'fix')
})
function frame(now){
 if(lastTime&&now-lastTime<14){requestAnimationFrame(frame);return}
 const dt=lastTime?Math.min(.25,(now-lastTime)/1000):.01
 lastTime=now
 if(ready&&(!party?.isOpen||!lastDraw||now-lastDraw>450)){
    if(s.mode==='run'&&!s.pause){
       if(!lead()&&Math.abs(guestDelta)>.01){
          const q=guestDelta*Math.min(1,dt*5);s.time+=q;guestDelta-=q
       }
       s.time=Math.min(s.time+dt,run.duration+.62)
       const p=run.get(s.time)
       if(p.d>nextPaw){nextPaw=p.d+.123;const type=run.path[p.i].kind
       fx(type==='felt'?'felt':type==='tunnel'?'echo':'pads',.092,.94+Math.random()*.46)}
       if(p.i!==lastI){lastI=p.i;const k=run.path[p.i].kind;if(k==='rock')fx('axle',.12);if(k!=='flat')note(k==='tunnel'?342:k==='turn'?576:785,.18,.036,'triangle')}
       $('#meter span').textContent=(s.time>=run.duration?0:p.speed*20).toFixed(0)+' cm/s · '+Math.min(s.time,run.duration).toFixed(1)+' s'
       $('#meter progress').value=s.time/run.duration
       if(lead()&&s.time>=run.duration+.62){reached();send()}
    }
    if((!s.pause||lastDraw===0||now-lastDraw>350)&&(!online||s.mode!=='edit'||now-lastDraw>40)){render(s,run,mode,dt);lastDraw=now}
 }
 if(online&&lead()&&now-sendTime>(s.mode==='run'?250:1250))send()
 requestAnimationFrame(frame)
}
let lastDraw=0
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!online&&s.mode==='run'&&!s.pause)togglePause()})
$('#loading img').src='mark-'+locale()+'.svg'
$('#loading span').textContent=text('Układanie klocków…','Setting up the blocks…')
setup().then(()=>{
 ready=true;dressing();update(s);draw();$('#loading').hidden=true
 requestAnimationFrame(frame)
 if(['127.0.0.1','localhost'].includes(location.hostname))window.nutAudit={get state(){return s},get result(){return run&&[run.win,run.score,run.focus]},project,inspect,get mode(){return mode}}
}).catch(e=>{console.error(e);$('#loading span').textContent=text('Brakuje modeli lub WebGL 2. Odśwież stronę.','Models or WebGL 2 unavailable. Reload to try again.')})

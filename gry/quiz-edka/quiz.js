(() => {
'use strict'
const $=id=>document.getElementById(id),B=EDEK_QUIZ_BANK, main=$('main'),sheet=$('sheet')
const read=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}}
const write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const get=(k,d)=>{try{return JSON.parse(read('edek.quiz.'+k,''))??d}catch{return d}}
const set=(k,v)=>write('edek.quiz.'+k,JSON.stringify(v))
let lang=[new URLSearchParams(location.search).get('lang'),read('edek.lang'),/^pl\b/i.test(navigator.language)?'pl':'en'].find(x=>['pl','en'].includes(x))
const T=(pl,en)=>lang==='pl'?pl:en, tr=i=>B[i][T(3,4)],pts=()=>T('pkt','pts')
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${{
 sound:"M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6",
 time:"M3 11a9 9 0 1 1 1 6 M3 5v6h6 M12 7v5l3 2",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M9 9a3 3 0 1 1 5 2l-2 2v1 M12 17v.2",
 go:"M6 4Q6 2 8 3l13 8q1.5 1 0 2L8 21Q6 22 6 20z",people:"M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20a7 5 0 0 1 14 0 M17 5a3 3 0 0 1 0 6 M18 15q4 0 4 5",
 net:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M3 12h18 M12 3q7 9 0 18-7-9 0-18",x:"M6 6l12 12M6 18 18 6",
 pause:"M8 5v14M16 5v14",scan:"M3 8V4h5 M16 4h5v4M3 16v4h5M21 16v4h-5M2 12h20",
 echo:"M7 3 3 7l4 4 M3 7h11a7 7 0 1 1-6 10",next:"M3 12h17M13 5l7 7-7 7",back:"M21 12H4M11 5l-7 7 7 7",
 read:"M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4",
 league:"M7 4h10v5q0 7-5 7T7 9zM7 6H2q0 6 6 6M17 6h5q0 6-6 6 M12 16v4m-5 1h10",
 share:"M12 15V2M7 7l5-5 5 5M5 11H3v10h18V11h-2",check:"M4 13l5 5L21 6",
 home:"M2 11l10-8 10 8M5 10v11h5v-6h4v6h5V10"
}[k]}" ${k==='go'?'fill="currentColor"':''}/></svg>`
const topics={earth:['Świat','World'],wild:['Przyroda','Nature'],lab:['Nauka','Science'],art:['Sztuka','Arts'],sky:['Kosmos','Space'],math:['Liczby','Numbers'],codes:['Zagadki','Puzzles'],time:['Czas','Time'],words:['Słowa','Words'],sport:['Sport','Sports']}
const label=c=>T(...topics[c])
const art=n=>`<i aria-hidden="true" class="art i${typeof n==='number'?n:Object.keys(topics).indexOf(n)}"></i>`
const shine=document.querySelector('.sparkles')
for(let i=0;i<32;i++){
 const dot=document.createElement('i')
 dot.style.cssText=`left:${(i*179+4)%100}%;top:${(i*131+3)%76}%;--size:${2+i%4*2}px;animation-delay:${-i*.49}s`
 shine.append(dot)
}
const btn=(a,t,c='',off=false,alt='')=>`<button data-a="${a}" class="${c}" ${off?'disabled':''} ${alt?`aria-label="${alt}" title="${alt}"`:''}>${t}</button>`
const ib=(a,i,title)=>btn(a,icon(i),'',false,title)
const shuffle=a=>{a=[...a];for(let j=a.length-1;j;j--){let i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const safe=x=>String(x).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[v])
const ages=['5-7','8-10','11+'],names=[['Iskra','Spark'],['Kometa','Comet'],['Piksel','Pixel'],['Orbita','Orbit']]
const name=i=>T(...names[i])
const world=()=>window.EdekWorld,party=()=>window.EdekParty
const blocked=()=>!!world()?.isOpen||document.hidden
const sdk=(method,...args)=>{try{world()?.[method]?.(...args)}catch{}}
const steps=[50,80,120,160,220,300,400,550],familySteps=[150,300,500,930]
let view='home',age=1,levels=[1,2,0,1],n=2,M=null,P=null,modal='',muted=get('mute',false),seen=get('seen',[]),rounds=get('history',[]),last=null
if(!Array.isArray(seen))seen=[]
if(!Array.isArray(rounds))rounds=[]
let discoveries=get('discoveries',[])
if(!Array.isArray(discoveries))discoveries=[]
function collection(){
 const marks=Object.keys(topics).map(c=>[c,discoveries.filter(id=>B[id]?.[1]===c).length])
 return `<details class="collection"><summary>★ ${T('Gwiazdy wiedzy','Knowledge stars')} · ${marks.filter(row=>row[1]>=3).length}/${marks.length}</summary>
 <p class="note">${T('Zdobądź gwiazdę za trzy różne poprawne odpowiedzi w jednej kategorii.','Answer three different questions in a category correctly to earn a star.')}</p>
 <div>${marks.map(([c,n])=>`<span class="${n>=3?'lit':''}">${n>=3?'★':'☆'} ${label(c)} ${Math.min(n,3)}/3</span>`).join('')}</div></details>`
}
let toastTimer,ctx,bus,tick=0,stopped=true
const tell=s=>{$('say').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('say').textContent='',2400)}
function burst(m=28){
 $('fx').replaceChildren()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let j=0;j<m;j++){
  const el=document.createElement('i'),rand=Math.random
  el.style.cssText=`--c:${['#ffcc2d','#51ffe4','#ff64b4','#fffbea','#6295ff'][j%5]};--s:${1.05+rand()*1.75}s;--x:${view==='play'?(j%2?rand()*(innerWidth<760?8:28):95+rand()*5):rand()*100}%;--dx:${view==='play'?(j%2?-8:8):rand()*36-18}vw;animation-delay:${rand()*.32}s`
  $('fx').append(el);el.onanimationend=()=>el.remove()
 }
}
function award(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate)return
 const right=main.querySelector('.answer.right'),score=main.querySelector('.score')
 if(!right||!score)return
 const from=right.getBoundingClientRect(),to=score.getBoundingClientRect()
 const x=from.right-30,y=from.top+from.height*.5
 for(let j=0;j<3;j++){
  const star=document.createElement('span')
  star.className='art i14 flight'
  star.style.cssText=`left:${x}px;top:${y}px`
  $('fx').append(star)
  const dx=to.left-x+12,dy=to.top-y+to.height*.46
  const flight=star.animate([
   {transform:'scale(.16) rotate(-32deg)',opacity:0},
   {transform:`translate(${dx*.18-j*13}px,${dy*.28}px) scale(1.05) rotate(-20deg)`,opacity:1,offset:.29},
   {transform:`translate(${dx}px,${dy}px) scale(.38) rotate(74deg)`,opacity:.85}
  ],{duration:570,delay:j*80,easing:'ease-in',fill:'both'})
  flight.onfinish=()=>{star.remove();if(j===2&&score.isConnected)score.animate([{transform:'scale(1)'},{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:260})}
 }
}
function wake(){
 if(muted||blocked())return
 try{
  if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();bus=ctx.createGain();bus.gain.value=.29;bus.connect(ctx.destination)}
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }catch{}
}
function tone(note,len=.25,volume=.19,wait=0,type='sine'){
 if(!ctx||muted||blocked()||!bus)return
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+wait
 o.frequency.value=440*2**((note-69)/12);o.type=type
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(g);g.connect(bus);o.start(t);o.stop(t+len+.02)
}
function jingle(kind){
 const a={start:[62,69,74,78],yes:[74,78,81,86],no:[67,64],wave:[69,76],party:[62,66,69,74,78,81,86],power:[74,81,78],tap:[77]}[kind]
 a?.forEach((v,i)=>tone(v,kind==='tap'?.13:.48,.25,.085*i,'triangle'))
 if(kind!=='tap')window.studio?.react(kind)
}
function stopVoice(){try{speechSynthesis.cancel()}catch{}}
function speak(str){
 if(muted||blocked())return
 try{
  const v=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(lang))
  if(!v)throw 0
  stopVoice()
  const u=new SpeechSynthesisUtterance(str.replaceAll(' × ',T(' razy ',' times ')).replaceAll(' ÷ ',T(' podzielić przez ',' divided by ')).replaceAll(' − ',' minus '))
  u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))tell(T('Głos urządzenia jest niedostępny.','The device voice is unavailable.'))};u.lang=v.lang;u.voice=v;u.rate=.92;u.volume=.88;speechSynthesis.speak(u)
 }catch{tell(T('Brak polskiego głosu na urządzeniu.','No English voice installed on this device.'))}
}
try{speechSynthesis.getVoices()}catch{}
function audioState(){
 const halt=blocked()||sheet.open
 if(halt!==stopped){stopped=halt;window.studio?.pause(halt);if(halt)stopVoice()}
 if(bus)bus.gain.value=(halt||muted)?0:.29
}
setInterval(audioState,120)
document.addEventListener('visibilitychange',audioState)
setInterval(()=>{
 if(!ctx||muted||stopped||view!=='play')return
 const bass=[50,47,43,45][Math.floor(tick/8)%4],beat=tick%8
 if(beat%4===0)tone(bass,.87,.115,0,'triangle')
 if([0,3,5,7].includes(beat))tone(bass+[12,0,0,19,0,24,0,19][beat],.38,.054)
 if(beat===6&&M.t>=5)tone(bass+31,.29,.034)
 tick++
},285)
function tools(){
 const play=view==='play'
 $('tools').innerHTML=`<a class="brand" href="/gry/" aria-label="Gry / Games"><img src="/img/edek-world-logo.webp" alt="EDEK World"></a>`+
 (play?'':ib('history','time',T('Historia','History')))+btn('lang',lang.toUpperCase(),'',false,T('Switch to English','Zmień na polski'))+ib('mute',muted?'mute':'sound',muted?T('Włącz dźwięk','Unmute'):T('Wycisz','Mute'))+
 (play?ib('pause','pause',T('Pauza','Pause')):ib('rules','help',T('Zasady','How to play')))
}
function picker(a,key='age',lock=false){
 return `<div class="choices">${ages.map((s,i)=>btn(key+i,(view==='home'?art([1,4,10][i]):'')+s,i===a?'chosen':'',lock)).join('')}</div>`
}
const go=(a,t,off=false)=>btn(a,icon('go')+t,'go',off)
const back=()=>btn('home',icon('back')+T('Wróć','Back'))
function homepage(){
 return `<div class="home"><h1>${art(14)}${art(14)}${T('<span>Wielki</span><span>quiz Edka</span>','<span>Edek’s</span><span>Big Quiz</span>')}</h1>
 <div class="picker"><h3>${T('Wybierz wiek','Choose your age group')}</h3>${picker(age)}</div>${go('solo',T('Graj solo','Play solo'))}
 <div class="modes">${btn('family',icon('people')+T('Z rodziną','Family'))}${party()?.available?btn('online',icon('net')+T('Zagraj online','Play online')):''}</div></div>`
}
function family(){
 return `<div class="panel setup"><h2>${art(1)} ${T('Z rodziną','Family quiz')}</h2><p>${T('Grajcie na zmianę. Każdy dostaje 4 pytania.','Take turns on one device. Each player gets 4 questions.')}</p>
 <h3>${T('Ile osób gra?','How many players?')}</h3><div class="choices">${[2,3,4].map(v=>btn('count'+v,v,v===n?'chosen':'')).join('')}</div>
 <h3>${T('Wybierzcie wiek','Pick each player’s age group')}</h3>${levels.slice(0,n).map((a,i)=>`<div class="player"><b>${art([11,4,6,0][i])}${name(i)}</b>${picker(a,'p'+i)}</div>`).join('')}
 <div class="actions">${back()}${go('pass',T('Gramy','Play'))}</div></div>`
}
function lobby(){
 const ids=peers(),me=isHost()
 return `<div class="panel setup"><h2>${art(0)} ${T('Prywatny pokój','Private room')}</h2><p>${T('Odpowiadacie równocześnie. Edek pokaże rozwiązanie, gdy wszyscy wybiorą odpowiedź.','Answer at the same time. Edek reveals the solution when everyone has answered.')}</p>
 <h3>${T('Gracze','Players')} · ${ids.length}/4</h3>
 <div class="people">${ids.map((k,i)=>`<b>${name(i)} ${k===P.me?T('(Ty)','(you)'):''} ${k===P.host?'★':''}</b>`).join('')}</div>
 <h3>${T('Wiek grupy','Group age')}</h3>${picker(age,'age',!me)}
 <p>${joiningLate?T('Runda trwa. Dołączysz przy rewanżu.','Round in progress. You can play in the rematch.'):ids.length<2?T('Czekamy na drugiego gracza.','Waiting for another player.'):me?T('Możesz zacząć grę.','Ready to start.'):T('Gospodarz wybiera poziom i zaczyna grę.','The host chooses the level and starts the game.')}</p>
 <div class="actions">${ib('home','back',T('Wróć','Back'))}${btn('room',icon('net')+T('Pokój','Room'))}${me?go('startNet',T('Start','Start'),ids.length<2):''}</div></div>`
}
function draw(){
 document.documentElement.lang=lang;document.title=T('Wielki quiz Edka','Edek’s Big Quiz')
 document.body.dataset.view=view
 document.body.dataset.mood=view==='play'&&M.show?(active().pick===correct()?'win':'learn'):view==='result'?'win':''
 document.body.classList.toggle('multi',view==='play'&&M.people.length>1)
 tools()
 main.innerHTML=({home:homepage,family,lobby,play:playScreen,result:resultScreen})[view]()
}
function change(v){$('say').textContent='';$('fx').replaceChildren();stopVoice();view=v;draw();scrollTo(0,0)}


function makeDeck(levels,turns){
 const bag=[],topicsUsed=[],kinds=[],choices=shuffle([0,1,2,3,0,1,2,3,...(turns>8?[0,1,2,3]:[]),...(turns>12?[0,1,2,3]:[])])
 for(let i=0;i<turns;i++){
  const skill=levels[i%levels.length],d=skill*2+Number(i>=turns/2)
  const pool=[]
  for(let id=0;id<B.length;id++){
   if(bag.some(x=>x[0]===id))continue
   const [rank,c,k]=B[id]
   if(rank!==d)continue
   const prev=seen.indexOf(id)
   const weight=(prev===-1?0:100+prev*.45)+(topicsUsed.includes(c)?6:0)+(topicsUsed.at(-1)===c?12:0)+(k!=='facts'&&kinds.includes(k)?7:0)
   pool.push([id,weight,c])
  }
  const min=Math.min(...pool.map(v=>v[1]))
  const good=pool.filter(x=>x[1]===min)
  const category=shuffle(new Set(good.map(q=>q[2])))[0]
  const id=shuffle(good.filter(x=>x[2]===category))[0][0]
  const ord=shuffle([1,2,3]);ord.splice(choices[i],0,0)
  bag.push([id,ord]);topicsUsed.push(B[id][1]);kinds.push(B[id][2])
 }
 return bag
}
const familyMode=()=>M.mode==='family'
const net=()=>M?.mode==='online'
const seat=()=>familyMode()?M.t%M.people.length:net()?M.ids.indexOf(P.me):0
const active=()=>M.people[seat()]
const tier=()=>familyMode()?Math.floor(M.t/M.people.length):M.t
const ladder=()=>familyMode()?familySteps:steps
const correct=()=>M.deck[M.t][1].indexOf(0)
const question=()=>tr(M.deck[M.t][0])
const live=()=>M.people.map((_,i)=>i).filter(i=>!net()||peers().includes(M.ids[i]))
const player=()=>({sum:0,run:0,top:0,good:0,scan:1,echo:1,pick:-1,cut:[],armed:false,gain:0,bonus:0,scanned:0})
let started='',ended='',pending=null,joiningLate=false
function begin(mode){
 if(mode==='online'&&(!isHost()||peers().length<2))return
 const fam=mode==='family',ids=mode==='online'?peers():Array(fam?n:1).fill('')
 M={mode,rid:Date.now().toString(36)+Math.random().toString(36).slice(2,8),ids,people:ids.map(player),t:0,deck:makeDeck(fam?levels.slice(0,n):[age],fam?4*n:8),show:false,log:[],age,ver:0}
 startLocal();change('play');if(net())sync()
}
function startLocal(){
 if(started===M.rid)return
 started=M.rid;pending=null;last=null;tick=0
 sdk('start');jingle('start')
}
function move(i,action){
 if(view!=='play'||M.show||!live().includes(i)||!net()&&i!==seat())return
 let p=M.people[i],ans=correct()
 if(p.pick!==-1)return
 if(action==='scan'&&p.scan){
   p.scan=0;p.scanned=1;p.cut.push(shuffle([0,1,2,3].filter(x=>x!==ans&&!p.cut.includes(x)))[0])
 }else if(action==='echo'&&p.echo){
   p.echo=0;p.armed=true
 }else if(Number.isInteger(action)&&action>=0&&action<=3&&!p.cut.includes(action)){
   if(p.armed&&action!==ans){p.armed=false;p.cut.push(action)}
   else p.pick=action
 }else return
 checkReveal()
 if(net())sync()
}
function checkReveal(){
 if(M.show||view!=='play')return
 const list=net()?live():[seat()]
 if(!list.every(i=>M.people[i].pick!==-1)){draw();return}
 M.show=true
 const key=correct()
 for(const i of list){
  const p=M.people[i],hit=p.pick===key
  if(hit)p.good++
  p.run=hit?p.run+1:0;p.top=Math.max(p.run,p.top)
  p.bonus=hit?Math.min(60,(p.run-1)*20):0
  p.gain=hit?ladder()[tier()]+p.bonus:0;p.sum+=p.gain
 }
 const [id,order]=M.deck[M.t]
 M.log.push([id,...M.people.map((p,i)=>list.includes(i)?order[p.pick]:-1)])
 reveal()
}
function reveal(){
 const id=M.deck[M.t][0]
 seen=seen.filter(x=>x!==id);seen.push(id);set('seen',seen)
 stopVoice();draw()
 const hit=active().pick===correct()
 jingle(hit?'yes':'no');if(hit){burst(active().run>=3?16:10);award()}
}
function next(){
 if(!M.show||view!=='play'||net()&&!isHost())return
 stopVoice();$('fx').replaceChildren()
 if(M.t+1===M.deck.length){finish();if(net())sync();return}
 M.t++;M.show=false
 for(const p of M.people)Object.assign(p,{pick:-1,cut:[],armed:false,scanned:0,gain:0,bonus:0})
 jingle('wave');draw();if(net())sync()
}
function scores(){
 const arr=familyMode()?M.people:[active()]
 const good=arr.reduce((s,p)=>s+p.good,0),top=Math.max(...arr.map(p=>p.top))
 const sum=arr.reduce((s,p)=>s+p.sum,0)
 return {score:20+Math.round(sum/arr.length),top,good}
}
const modeName=mode=>({solo:'Solo',online:T('Znajomi','Friends'),family:T('Rodzina','Family')})[mode]
function finish(){
 if(ended===M.rid)return
 ended=M.rid
 let info=scores()
 const rows=M.log.map(row=>[row[0],familyMode()?row.find((v,i)=>i>0&&v>=0):row[seat()+1]])
 const oldStars=Object.keys(topics).filter(c=>discoveries.filter(id=>B[id]?.[1]===c).length>=3)
 discoveries=[...new Set([...discoveries,...rows.filter(row=>row[1]===0).map(row=>row[0])])]
 set('discoveries',discoveries)
 const stars=Object.keys(topics).filter(c=>!oldStars.includes(c)&&discoveries.filter(id=>B[id]?.[1]===c).length>=3)
 const best=get('best.'+M.mode,0)<info.score
 if(best)set('best.'+M.mode,info.score)
 last={...info,mode:M.mode,rows,at:Date.now(),best,stars}
 rounds=[last,...rounds].slice(0,20);set('history',rounds)
 change('result');jingle('party');burst(60)
 sdk('finish',{score:last.score,detail:`${modeName(M.mode)} · ${last.good}/${rows.length} · ${T('seria','streak')} ${last.top}`})
}
function board(){
 const p=active(),k=tier()
 return `<div class="track" aria-label="${T('Drabinka punktów','Point ladder')}">${ladder().map((v,i)=>{
 let ix=familyMode()?i*M.people.length+seat():i,done=M.log[ix]
 const cl=i===k?'now':done?(done[1+seat()]===0?'won':'miss'):''
 return `<span class="${cl}">${cl==='won'?icon('check'):cl==='miss'?icon('x'):''}${v}</span>`
 }).join('')}</div>`
}
function scoreboard(){
 return `<div class="people">${live().map(i=>{
 const p=M.people[i]
 return `<b class="${i===seat()?'me':''}">${art([11,4,6,0][i])}${name(i)} ${p.sum}${net()&&p.pick>=0?' ✓':''}</b>`
 }).join('')}</div>`
}
function playScreen(){
 const p=active(),q=question(),[id,ord]=M.deck[M.t],wait=!!pending||p.pick>=0,canHear=!muted&&'speechSynthesis' in window
 const final=M.t===M.deck.length-1,answer=correct(),hit=answer===p.pick
 const speech=canHear?ib('speak','read',T('Przeczytaj na głos','Read aloud')):''
 const lead=familyMode()?name(seat()):T('Pytanie','Question')
 const nextBtn=net()&&!isHost()?`<span class="waiting">${T('Czekamy na gospodarza','Waiting for host')}</span>`:btn('next',(final?T('Wynik','Results'):familyMode()?name((seat()+1)%M.people.length):T('Dalej','Next'))+icon('next'),'go')
 const summary=hit?[T('Brawo!','Great!'),T('Zgadza się!','That’s it!'),T('Świetnie!','Excellent!'),T('Tak jest!','Spot on!')][M.t%4]:T('Dobra odpowiedź','Correct answer')
 const helpText=p.echo===0&&p.armed?T('Echo działa. Możesz spróbować dwa razy.','Echo is on. You get two tries.'):p.cut.length>(p.scanned||0)?T('Echo! Spróbuj jeszcze raz.','Echo! Try again.'):p.cut.length?T('Skan usunął błędną odpowiedź.','Scan removed a wrong answer.'):''
 return `<div class="game">
 <div class="ribbon">
 <div class="round">${lead} <b>${M.t+1}<small>/${M.deck.length}</small></b></div>
 <div class="stats"><div class="streak" aria-label="${T('Seria','Streak')}">${art(11)}<span>${T('Seria','Streak')}</span> <b>×${p.run}</b></div>
 <div class="score">${art(10)}<b>${p.sum}</b> <span>${pts()}</span></div></div></div>
 ${board()}${M.people.length>1?scoreboard():''}
 <div class="question"><div class="topic">${art(B[id][1])}${label(B[id][1])}<b>+${ladder()[tier()]}</b></div>${speech}<h2 class="${q[0].length>70?'long':''}">${safe(q[0])}</h2></div>
 <div class="answers">${ord.map((opt,i)=>{
 const state=M.show?(i===answer?'right':i===p.pick?'wrong':'dim'):p.cut.includes(i)?'dim':p.pick===i?'locked':''
 return btn('a'+i,`<em>${'ABCD'[i]}</em><span${q[1+opt].length>15?' class="lengthy"':''}>${safe(q[1+opt])}</span>${state==='right'||state==='wrong'?`<strong>${icon(state==='right'?'check':'x')}</strong>`:''}`,'answer '+state,wait||p.cut.includes(i))
 }).join('')}</div>
 ${M.show?`<div class="reveal" role="status">${art(hit?14:8)}<div><strong>${summary} ${hit?'+'+p.gain+' '+pts():'· '+safe(q[1])}</strong>${p.bonus?` <small>${T('w tym','incl.')} +${p.bonus} ${T('za serię','streak')}</small>`:''}<p>${safe(q[5])}</p></div>${nextBtn}</div>`:
 wait?`<div class="waiting" role="status">${pending?T('Wysyłam…','Sending…'):T('Odpowiedź przyjęta. Czekamy na resztę.','Answer locked. Waiting for the others.')}</div>`:
 `<div class="power"><div class="pair">${btn('scan',art(12)+`<div>${T('Skan Edka','Edek Scan')}<small>${T('Skreśl złą odpowiedź','Rule one out')}</small></div>`,'',!p.scan)}${btn('echo',art(13)+`<div>Echo<small>${T('Dodatkowa próba','Extra try')}</small></div>`,'',!p.echo)}</div><p role="status">${helpText}</p></div>`}
 </div>`
}
function resultScreen(){
 const {good,rows,score,top,best}=last
 const sorted=live().sort((i,j)=>M.people[j].sum-M.people[i].sum)
 const summary=M.people.length>1?`<div class="people">${sorted.map(i=>`<b>${name(i)} ${M.people[i].sum}</b>`).join('')}</div>`:''
 return `<div class="panel final"><div class="prize">${art(14)}${art(10)}${art(14)}</div><h2>${good===rows.length?T('Bez pudła!','Perfect round!'):familyMode()?T('Wynik rodziny','Family score'):T('Twój wynik','Your score')}</h2>
 <div class="total">${score} <small>${pts()}</small></div>
 <div class="breakdown"><span>${art(14)}${good}/${rows.length} ${T('trafień','correct')}</span><span>${art(11)}${T('Seria','Streak')} ×${top}</span></div>
 ${summary}${last.stars.length?'<p class="starwin">★ '+last.stars.map(label).join(' · ')+'</p>':''}<p class="note">${familyMode()?T('Średnia punktów + 20 za finał','Average score + 20 for finishing'):T('+20 za finał','+20 for finishing')} ${best?T('· Nowy rekord!','· New record!'):''}</p>
 <div class="pair">${btn('review0',icon('time')+T('Odpowiedzi','Answers'))}${btn('league',icon('league')+T('Liga','League'))}${ib('share','share',T('Udostępnij','Share'))}</div>
 <div class="actions">${btn('home',icon('home')+T('Menu','Menu'))}${net()&&!isHost()?btn('room',icon('net')+T('Pokój','Room')):go('again',T('Jeszcze raz','Play again'))}</div>
 ${net()&&!isHost()?`<p>${T('Rewanż rozpoczyna gospodarz.','The host can start a rematch.')}</p>`:''}</div>`
}


function panel(key){
 if(key==='rules'||key==='pause')return `<h2>${key==='pause'?T('Pauza','Pause'):T('Jak grać?','How to play')}</h2>
 <p>${T('Wybierz jedną z czterech odpowiedzi. Każde następne pytanie jest warte więcej. Nie ma limitu czasu.','Choose one of four answers. Each new question is worth more. Take your time.')}</p>
 <p>${T('Drugie trafienie z rzędu daje dodatkowe 20 pkt, trzecie 40, a każde kolejne 60. Za ukończenie rundy dostajesz 20 pkt.','The second correct answer in a row adds 20 points, the third adds 40 and each one after that adds 60. Finish the round for 20 points.')}</p>
 <p>${T('Skan Edka skreśla błędną odpowiedź. Włącz Echo przed wyborem, żeby dostać drugą próbę. Każda pomoc działa raz na gracza w rundzie.','Edek Scan removes a wrong answer. Turn Echo on before answering to get a second try. Each player can use each power once per round.')}</p>
 <p>${T('W rodzinie każdy gra na swoim poziomie. Liczy się średnia punktów.','Family players choose their own levels. Your team score uses the average.')}</p>
 <p class="note">${T('Odpowiadaj klawiszami A, B, C, D lub 1, 2, 3, 4. Enter przechodzi dalej. Esc otwiera lub zamyka pauzę.','Use A, B, C, D or 1, 2, 3, 4. Press Enter to continue or Esc to pause and resume.')}</p>
 <div class="actions">${key==='pause'?btn('exit',icon('home')+T('Wyjdź','Exit')):''}${go('close',key==='pause'?T('Wróć','Resume'):T('OK','OK'))}</div>`
 if(key==='exit'&&net()&&!isHost())return `<h2>${T('Opuścić pokój?','Leave this room?')}</h2><p>${T('Otwórz pokój i wybierz opcję wyjścia.','Open room controls and choose to leave.')}</p><div class="actions">${btn('quit',T('Otwórz pokój','Open room'))}${go('close',T('Wróć','Resume'))}</div>`
 if(key==='exit')return `<h2>${T('Przerwać rundę?','End this round?')}</h2><p>${T('Wynik tej rundy się nie zapisze.','This round won’t be saved.')}</p><div class="actions">${btn('quit',T('Wyjdź','Exit'))}${go('close',T('Graj dalej','Resume'))}</div>`
 if(key==='share')return `<h2>${T('Pokaż wynik','Show your score')}</h2><p class="shareable">${safe(shareText())}</p>${btn('copy',T('Kopiuj tekst','Copy text'))}`
 if(key.startsWith('review')){
  const item=rounds[+key.slice(6)]
  return `<h2>${T('Odpowiedzi','Answers')}</h2>${item.rows.map(([id,ans],i)=>{
    const q=tr(id)
    return `<article><b>${i+1}. ${safe(q[0])}</b>${ans>0?`<p>${T('Wybór','Picked')} · ${safe(q[1+ans])}</p>`:''}<p class="green">✓ ${safe(q[1])}</p><p>${safe(q[5])}</p></article>`
  }).join('')}${btn('history',icon('back')+T('Historia','History'))}`
 }
 const sorted=rounds.map((v,i)=>[v,i]);if(key==='league')sorted.sort(([a],[b])=>b.score-a.score)
 return `<h2>${key==='league'?T('Liga na tym urządzeniu','Device league'):T('Historia gier','Game history')}</h2>
 <p>${T('Odkryte pytania','Questions seen')} · ${seen.length}/${B.length}</p>${key==='history'?collection():''}
 <p class="note">${rounds.length?T('Ostatnie 20 rund. Wybierz rundę, aby sprawdzić odpowiedzi.','Last 20 rounds. Pick one to review answers.'):T('Tu zobaczysz ukończone rundy.','Finished rounds will appear here.')}</p>
 ${sorted.map(([r,i])=>btn('review'+i,`<div>${modeName(r.mode)} · ${r.good}/${r.rows.length}<small>${new Date(r.at).toLocaleDateString(T('pl-PL','en-GB'))}</small></div><b>${r.score} ${pts()}</b>${icon('next')}`,'row')).join('')}`
}
function popup(key){
 modal=key;sheet.innerHTML=ib('close','x',T('Zamknij','Close'))+panel(key)
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0;audioState()
}
const hide=()=>{if(sheet.open)sheet.close();modal='';audioState()}
sheet.addEventListener('cancel',e=>{e.preventDefault();if(!blocked())hide()})
function shareText(){return `EDEK World · ${document.title} · ${last.score} ${pts()} · ${last.good}/${last.rows.length}${T(' poprawnych odpowiedzi',' correct answers')}`}
// Only the host applies moves. State is versioned per round; peers retry unacknowledged actions.
const connected=()=>!!P?.connected&&P.players?.includes(P.me)&&P.players.includes(P.host)
const isHost=()=>connected()&&P.me===P.host
const peers=()=>connected()?[P.host,...P.players.filter(x=>x!==P.host)].slice(0,4):[]
let lastWire=-100,queued=null,ack=[],seq=0,ignoreRoom=false,sendTimer=0,held=null
function send(packet){
 if(!connected())return
 const now=performance.now()
 if(now-lastWire<86){
  queued=packet
  clearTimeout(sendTimer)
  sendTimer=setTimeout(()=>{if(queued)send(queued)},90-(now-lastWire));return
 }
 queued=null;lastWire=now
 try{party().send({game:'edek21',room:P.room,...packet})}catch{}
}
function sync(){
 if(!isHost())return
 if(net()&&(view==='play'||view==='result')){
  M.ver++
  send({op:'sync',v:view,m:M,ack})
 }else if(view==='lobby')send({op:'lobby',age})
}
function join(state){
 const prev=P
 P=state
 if(!connected()){
  if(prev?.connected&&(view==='lobby'||net()&&view==='play')){
   hide();pending=null;M=null;change('home');tell(T('Pokój rozłączony.','Room disconnected.'))
  }
  if(view==='home')draw()
  ignoreRoom=false;return
 }
 if(prev?.room!==P.room||prev?.host!==P.host){
  joiningLate=false
  queued=pending=null;ignoreRoom=false;ack=[]
  if(net()&&view==='play'){M=null;hide();change('lobby')}
 }
 if((view==='home'||view==='lobby')&&!ignoreRoom){
  hide();change('lobby')
  if(isHost())sync();else send({op:'hello'})
 }else if(net()&&view==='play'){
  if(isHost()){checkReveal();sync()}
  else if(active())draw()
 }else if(view==='result'&&net()&&active())draw()
}
function submit(value){
 if(view!=='play'||M.show||pending||active().pick>=0)return
 wake();stopVoice()
 if(typeof value==='string')jingle('power')
 if(net()&&!isHost()){
  pending={op:'move',rid:M.rid,t:M.t,action:value,seq:++seq}
  send(pending);draw()
 }else move(seat(),value)
}
const integer=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max
function valid(m,v){
 if(!m||m.mode!=='online'||typeof m.rid!=='string'||!integer(m.age,2)||!integer(m.t,7)||!integer(m.ver,1e9)||typeof m.show!=='boolean'||!['play','result'].includes(v))return false
 if(!Array.isArray(m.ids)||m.ids[0]!==P.host||!m.ids.includes(P.me)||m.ids.length<2||m.ids.length>4||new Set(m.ids).size!==m.ids.length)return false
 if(!Array.isArray(m.deck)||m.deck.length!==8||m.deck.some(x=>!Array.isArray(x)||!integer(x[0],B.length-1)||!Array.isArray(x[1])||x[1].length!==4||!x[1].every(z=>integer(z,3))||new Set(x[1]).size!==4))return false
 if(!Array.isArray(m.people)||m.people.length!==m.ids.length||!m.people.every(p=>p&&integer(p.sum,2240)&&integer(p.run,8)&&integer(p.good,8)&&integer(p.top,8)&&integer(p.gain,610)&&integer(p.bonus,60)&&integer(p.pick+1,4)&&integer(p.scan,1)&&integer(p.echo,1)&&Array.isArray(p.cut)&&p.cut.every(z=>integer(z,3))))return false
 if(!Array.isArray(m.log)||m.log.length!==m.t+Number(m.show)||!m.log.every((r,i)=>Array.isArray(r)&&r.length===m.ids.length+1&&r[0]===m.deck[i][0]&&r.slice(1).every(u=>integer(u+1,4))))return false
 if(v==='result'&&m.log.length!==8)return false
 return true
}
function receive(from,payload){
 const x=payload
 if(!connected()||x?.game!=='edek21'||x.room!==P.room||!peers().includes(from)||from===P.me)return
 if(blocked()||sheet.open&&view==='play'){
  if(from===P.host)held={from,payload}
  return
 }
 if(isHost()){
  if(x.op==='hello'){sync();return}
  if(x.op!=='move'||view!=='play'||!net()||x.rid!==M.rid||x.t!==M.t||!integer(x.seq,1e9))return
  const i=M.ids.indexOf(from)
  if(i<1||x.seq<=(ack[i]||0)){sync();return}
  ack[i]=x.seq;move(i,x.action);return
 }
 if(from!==P.host||ignoreRoom||view==='family'||view==='play'&&!net())return
 if(x.op==='sync'&&view==='lobby'&&Array.isArray(x.m?.ids)&&!x.m.ids.includes(P.me)){joiningLate=true;draw();return}
 if(x.op==='lobby'&&integer(x.age,2)&&view==='lobby'){joiningLate=false;age=x.age;draw();return}
 if(x.op==='quit'&&view==='play'&&net()&&M.rid===x.rid){pending=null;M=null;change('lobby');return}
 if(x.op!=='sync'||!valid(x.m,x.v))return
 const m=x.m,newRound=m.rid!==started
 if(newRound&&(x.v==='result'||view==='play')||!newRound&&(!M||m.ver<=M.ver||ended===m.rid))return
 let changed=newRound||m.t!==M.t,show=m.show&&(changed||!M.show)
 M=m;age=M.age
 if(newRound){hide();startLocal()}
 if(pending&&(x.ack?.[seat()]>=pending.seq||changed||m.show))pending=null
 if(x.v==='result'){finish();return}
 if(view!=='play')change('play')
 if(show)reveal();else draw()
}
window.addEventListener('edek:party',e=>{
 const d=e.detail
 if(d?.type==='state')join(d.state)
 if(d?.type==='message')receive(d.from,d.payload)
})
setInterval(()=>{
 if(blocked()||sheet.open)return
 if(held){const event=held;held=null;receive(event.from,event.payload)}
 if(!P&&party()?.state){join(party().state);if(view==='home')draw()}
 if(pending&&net()&&view==='play')send(pending)
},600)
setInterval(()=>{
 if(blocked()||sheet.open||!connected())return
 if(view==='lobby'&&!isHost())send({op:'hello'})
 else if(view==='play'&&net()&&isHost())sync()
},2600)
function act(a){
 if(blocked()||sheet.open&&!a)return
 wake()
 if(a!=='mute')jingle('tap')
 if(a==='mute'){muted=!muted;set('mute',muted);if(muted)stopVoice();else{wake();jingle('wave')}audioState();draw();return}
 if(a==='lang'){
   stopVoice();lang=T('en','pl');write('edek.lang',lang)
   try{const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u.href)}catch{}
   draw();return
 }
 if(/^age[0-2]$/.test(a)){age=+a[3];draw();if(view==='lobby'&&isHost())sync();return}
 if(/^p\d\d$/.test(a)){levels[+a[1]]=+a[2];draw();return}
 if(a.startsWith('count')){n=+a.slice(5);draw();return}
 if(a==='family'){levels[0]=age;change('family');return}
 if(a==='online'||a==='room'){
  ignoreRoom=false
  if(a==='online'&&connected())join(P)
  party()?.open()
  return
 }
 if(a==='solo'||a==='pass'||a==='startNet'||a==='again'){
  ack=[];begin(a==='again'?M.mode:a==='pass'?'family':a==='solo'?'solo':'online');return
 }
 if(a==='home'||a==='quit'){
  if(net()&&view==='play'&&isHost())send({op:'quit',rid:M.rid})
  if(net()&&view==='play'&&!isHost()){hide();party()?.open();return}
  ignoreRoom=true;pending=null;hide();M=null;change('home');jingle('wave');return
 }
 if(a==='next'){next();return}
 if(/^a[0-3]$/.test(a)){submit(+a[1]);return}
 if(a==='scan'||a==='echo'){submit(a);return}
 if(a==='speak'){
  const q=question()
  speak(M.show?q[1]+'. '+q[5]:q[0]+' '+M.deck[M.t][1].map((j,i)=>'ABCD'[i]+'. '+q[j+1]+'.').join(' '));return
 }
 if(a==='close'){hide();return}
 if(a==='league'&&typeof world()?.open==='function'){sdk('open','league');return}
 if(a==='share'&&typeof world()?.share==='function'){sdk('share');return}
 if(a==='copy'){navigator.clipboard?.writeText(shareText()).then(()=>{hide();tell(T('Skopiowano','Copied'))}).catch(()=>{});return}
 popup(a)
}
function click(e){
 const b=e.target.closest('button[data-a]')
 if(!b||b.disabled||sheet.open&&!sheet.contains(b))return
 act(b.dataset.a)
}
$('quiz').addEventListener('click',click);sheet.addEventListener('click',click)
document.addEventListener('keydown',e=>{
 if(e.repeat||blocked()||e.ctrlKey||e.altKey||e.metaKey||sheet.open)return
 const k=e.key.toLowerCase(),a='abcd'.indexOf(k)
 if(view==='play'&&k==='escape'){e.preventDefault();popup('pause')}
 else if(view==='play'&&(a>=0||/^[1-4]$/.test(k))){e.preventDefault();submit(a>=0?a:+k-1)}
 else if(k==='enter'&&!e.target.closest('button')){
  const b=main.querySelector('button.go:enabled')
  if(b){e.preventDefault();b.click()}
 }
})
draw()
if(party())join(party().state)
burst(24)
})()


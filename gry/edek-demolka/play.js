(()=>{
'use strict'
const $=id=>document.getElementById(id),B=window.Bounce,A=window.Chimes,R=window.Park
const app=$('bounce-app'),face=$('face'),pop=$('popup'),canvas=$('park'),query=new URLSearchParams(location.search)
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function write(key,v){try{localStorage.setItem(key,v)}catch{}}
const stored=read('edek.lang'),lang=[query.get('lang'),stored].find(x=>x==='pl'||x==='en')||(/^pl(?:-|$)/i.test(navigator.language)?'pl':'en')
const pl=lang==='pl',l=(pol,eng)=>pl?pol:eng,unit=l('pkt','pts'),title=l('Edek Demolka','Edek’s Big Bounce')
document.documentElement.lang=lang;document.title=title+' | Edek World'
canvas.setAttribute('aria-label',title)
const key='edek.demolka.v1',saved=(()=>{try{return JSON.parse(read(key))||{}}catch{return {}}})()
const seedParam=query.get('seed'),assigned=seedParam!==null&&/^-?\d+$/.test(seedParam)&&Number.isSafeInteger(Number(seedParam))
let seed=assigned?Number(seedParam):24+B.clamp(Math.trunc(Number(saved.current)||0),0,11)
const records=Array.from({length:12},(_,i)=>({stars:B.clamp(parseInt(saved.board?.[i]?.stars)||0,0,3),best:B.clamp(parseInt(saved.board?.[i]?.best)||0,0,99999)}))
let sound=saved.sound!==false,music=saved.music!==false,player=1,duo=false,first=null,res=null,summary=null,prevMenu='home',inRound=false,bestNow=false
const levelId=n=>((n%12)+12)%12
const state={t:0,pl,mode:'home',motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,shake:0,ready:0,drag:null,
 safe:{top:0,bottom:0},game:null,index:levelId(seed),aim:B.aim(610,471),victory:0}
const levelTitle=()=>B.levels[state.index][pl?0:1],totalStars=()=>records.reduce((n,r)=>n+r.stars,0),best=()=>Math.max(...records.map(r=>r.best))
function store(){
 if(!assigned)saved.current=state.index
 saved.sound=sound;saved.music=music;saved.board=records;write(key,JSON.stringify(saved))
}
const icons={
 play:'<path fill="currentColor" d="M5 4Q5 1 8 3L21 11Q23 12 21 14L8 22Q5 23 5 20Z"/>',
 pause:'<path stroke-width="5" d="M7.5 5v14m9-14v14"/>',
 help:'<path d="M6.5 8a5.5 5.5 0 1 1 8.5 4.7Q12 14 12 16m0 4h.1"/>',
 music:'<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="5.6" cy="17.8" rx="3.3" ry="2.7" fill="currentColor"/><ellipse cx="17.6" cy="15.8" rx="3.3" ry="2.7" fill="currentColor"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
 two:'<circle cx="8" cy="7" r="3.3"/><path d="M2 20v-2a6 6 0 0 1 12 0v2zm13-16a3.3 3.3 0 0 1 0 6m3 3q4 1 4 7h-3"/>',
 redo:'<path d="M4 10a8.6 8.6 0 1 1 1.5 7M4 4v6h6"/>',
 next:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 map:'<path d="M2 5l7-2 6 2 7-2v16l-7 2-6-2-7 2zm7-2v16m6-14v16"/>',
 home:'<path d="M2 11 12 2l10 9M5 9v12h5v-6h4v6h5V9"/>',
 trophy:'<path d="M6 3h12v5a6 6 0 0 1-12 0ZM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 3v5m-5 1h10"/>',
 jump:'<path d="m5 17 7-6 7 6M5 10l7-6 7 6"/>',
 wave:'<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M6 4Q-2 12 6 20m12-16q8 8 0 16"/>',
 dive:'<path d="M12 2v13m-6-5 6 6 6-6M3 21h18"/>',
 share:'<path d="M8 11 16 6m-8 7 8 5"/><circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/>',
 aim:'<circle cx="12" cy="12" r="7"/><path d="M12 3v4m0 10v4M3 12h4m10 0h4"/>',
 back:'<path d="M4 12h17m-10-7-7 7 7 7"/>'
}
const svg=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+icons[id]+'</svg>'
const art=Array.from({length:7},(_,i)=>R.icon(i))
const img=(n,cl='miniIcon')=>'<img alt="" draggable="false" class="'+cl+'" src="'+art[n]+'">'
const button=(id,txt,icon,cl='')=>'<button type="button" class="'+cl+'" data-do="'+id+'">'+(icon?svg(icon):'')+txt+'</button>'
const round=(id,txt,off=false)=>'<button type="button" class="circle '+(off?'off':'')+'" title="'+txt+'" aria-label="'+txt+'" data-do="'+id+'">'+svg(id)+'</button>'
const soundControls=()=>round('sound',sound?l('Wycisz głos i efekty','Mute voice and effects'):l('Włącz głos i efekty','Enable voice and effects'),!sound)+round('music',music?l('Wycisz muzykę','Mute music'):l('Włącz muzykę','Play music'),!music)
const stars=n=>'<div class="stars" aria-label="'+n+'/3">'+[0,1,2].map(j=>img(6,n>j?'':'dim')).join('')+'</div>'
const who=p=>l('Gracz ','Player ')+p
const controls=()=>'<div class="flex">'+round('help',l('Jak grać?','How to play'))+soundControls()+'</div>'
let uiLast='',acc=0,held=new Set(),last=0,pausedByHost=false,stopped=false,hint=0
function isOpen(){try{const w=window.EdekWorld;return !!(typeof w?.isOpen==='function'?w.isOpen():w?.isOpen)}catch{return false}}
function sdk(name,data){
 try{
  const w=window.EdekWorld
  if(typeof w?.[name]!=='function')return false
  const p=data===undefined?w[name]():w[name](data);p?.catch?.(()=>{});return true
 }catch{return false}
}
function clear(){
 state.drag=null;state.ready=0;held.clear()
}
function visible(mode){
 clear();state.mode=mode;face.hidden=false;face.inert=false;pop.hidden=true;pop.innerHTML=''
 if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
}
function home(){
 visible('home');state.game=null;inRound=false;R.reset()
 let n=state.index
 face.innerHTML='<div class="bar"><div class="brand" aria-label="Edek World"><img src="logo.png" alt="Edek Kids"><b>WORLD</b></div>'+controls()+'</div>'+
 '<div class="home">'+((assigned&&seed===Number(seedParam))?'<div class="pill">'+l('Wyzwanie','Challenge')+' · '+levelTitle()+'</div>':'')+
 button('play',n&&(!assigned||seed!==Number(seedParam))?l('Graj','Play')+' · '+(n+1):l('Graj','Play'),'play','gold heroButton')+
 '<div class="flex">'+button('map',l('Plansze','Levels'),'map')+button('duo',l('2 graczy','2 players'),'two')+'</div>'+
 '<div class="stats pill">'+svg('trophy')+' '+best()+'<i></i>'+img(6)+' '+totalStars()+'/36</div></div>'
}
function panel(mode,html,cl=''){
 clear();state.mode=mode;pop.hidden=false;face.inert=true
 pop.innerHTML='<section tabindex="-1" class="panel '+cl+'" role="dialog" aria-modal="true" aria-labelledby="modalHeading">'+html.replace('<h1>','<h1 id="modalHeading">')+'</section>'
 pop.firstElementChild.focus({preventScroll:true})
}
const navHome=()=>button('home',l('Menu','Menu'),'home')
const backBtn=()=>button('back',l('Wróć','Back'),'back')
const confirmBtn=()=>button('back',l('Jasne!','Got it!'),'play','gold')
function map(){
 face.hidden=true
 panel('map','<h1>'+l('Wybierz planszę','Choose a level')+'</h1><div class="worlds">'+records.map((r,j)=>
 '<button data-do="level'+j+'" class="w'+Math.floor(j/4)+(state.index===j?' picked':'')+'"><b>'+(j+1)+'</b><small>'+B.levels[j][pl?0:1]+'</small>'+stars(r.stars)+'</button>').join('')+'</div><div class="flex actions">'+navHome()+'<div class="pill">'+img(6)+totalStars()+'/36</div></div>','map')
}
function guide(){
 prevMenu=state.mode;face.hidden=true
 const step=(sym,txt)=>'<div>'+sym+'<span>'+txt+'</span></div>'
 panel('guide','<h1>'+l('Jak grać?','How to play')+'</h1><div class="steps">'+
 step(svg('aim'),l('Wskaż klocek lub bańkę i puść. Masz trzy skoki, żeby uwolnić wszystkie pluszaki.','Aim at a block or bubble and release. You have three jumps to free all the plushies.'))+
 step(svg('wave'),l('W locie dotknij ekranu, żeby wywołać falę powietrza. Różowe klocki też robią bum!','Tap in flight for an air wave. Pink blocks set off more pops!'))+
 step(svg('dive'),l('Możesz też wybrać pikowanie. Edek zanurkuje i rozepchnie klocki przy lądowaniu. Jeden trik na skok.','Or dive to push blocks away on landing. Use one trick per jump.'))+
 step(img(6),l('Uratuj wszystkich jednym skokiem, a dostaniesz trzy gwiazdki. Każdy kolejny skok kosztuje gwiazdkę. Złap złotą w locie, żeby odzyskać jedną.','Rescue everyone in one jump for three stars. Each extra jump costs one star. Catch the floating star to earn one back.'))+
 '</div><p class="small">'+l('Strzałki celują. Spacja to skok lub fala. W locie ↓ to pikowanie. Esc zatrzymuje grę.','Arrows aim. Space jumps or makes a wave. Press ↓ in flight to dive. Esc pauses the game.')+'</p>'+confirmBtn())
}
function pause(){
 if(state.mode!=='play')return
 panel('pause','<h1>'+l('Przerwa','Paused')+'</h1><h2>'+levelTitle()+'</h2>'+controls()+'<div class="flex actions">'+navHome()+button('resume',l('Wracamy','Resume'),'play','gold')+'</div>')
}
function resume(){visible('play');hud(true)}
function meters(){
 const g=state.game
 return '<div class="pill"><div class="toys">'+g.parts.filter(b=>b.typeId==='toy').map(b=>img(b.skin,b.gone?'saved':'')).join('')+'</div>'+g.saved+'/'+g.total+'</div>'+
 '<div class="pill"><span class="score">'+g.score+'</span></div>'+
 '<div class="pill"><div class="jumpDots" aria-label="'+l('Skoki','Jumps')+'">'+[0,1,2].map(j=>'<span class="'+(g.jumps>j?'':'used')+'">'+svg('jump')+'</span>').join('')+'</div>'+g.jumps+'</div>'
}
function hud(force=false){
 const g=state.game,fly=g.phase==='fly'
 const h=[fly,g.available,g.score,g.jumps,g.saved,sound,music,!!state.drag,hint>0,g.won].join('/')
 if(!force&&uiLast===h)return
 uiLast=h
 const message=g.won?l('Wszyscy wolni!','Everyone’s free!'):fly?(g.available?l('Wybierz trik w locie','Choose a trick in flight'):l('Seria','Combo')+' ×'+g.count):
 state.drag?l('Puść, żeby skoczyć!','Release to jump!'):hint>0?l('Wypróbuj falę tuż przy wieży','Try a wave near the tower'):l('Wskaż cel i puść, żeby skoczyć','Aim and release to jump')
 const bottom=fly?(g.available?'<div class="flex">'+button('wave',l('Fala','Wave'),'wave','aqua')+button('dive',l('Pikuj','Dive'),'dive','gold')+'</div>':''):
 '<div class="flex">'+button('jump',l('Skocz!','Jump!'),'jump','gold')+'</div>'
 const heading=(duo?who(player)+' · ':'')+(state.index+1)+' / 12 · '+l('Uwolnij pluszaki!','Free the plushies!')
 if(force||!face.querySelector('.meters')){
 face.innerHTML='<div class="bar">'+round('pause',l('Przerwa','Pause'))+'<div class="flex">'+soundControls()+'</div></div>'+
 '<div class="titleStub">EDEK WORLD</div><div class="meters"></div>'+
 '<div class="nameplate"><span>'+heading+'</span><strong>'+levelTitle()+'</strong></div><div class="guideLine"></div>'
 }
 face.querySelector('.meters').innerHTML=meters()
 let lower=face.querySelector('.guideLine')
 if(lower.dataset.copy!==message){lower.innerHTML='<div class="pill">'+message+'</div>'+bottom;lower.dataset.copy=message}
}
function begin(two=false){
 duo=two;player=1;first=null;summary=null;bestNow=false
 if(two)return handover()
 start()
}
function handover(){
 face.hidden=true
 panel('handover','<h1>'+who(player)+'</h1><h2>'+levelTitle()+'</h2><p>'+(first?who(1)+' · '+first.score+' '+unit+'<br>'+l('Podaj urządzenie drugiej osobie.','Pass the device to player two.'):l('Skaczcie na zmianę na tej samej planszy. Każde z was ma trzy skoki. Wygrywa wyższy wynik.','Take turns on the same level. Each player gets three jumps. The higher score wins.'))+'</p><div class="flex actions">'+navHome()+button('start',l('Graj','Play'),'play','gold')+'</div>')
}
function start(){
 visible('play');state.shake=state.victory=hint=acc=0;R.reset()
 state.game=B.play(state.index,seed,event);state.aim=B.aim(610,471)
 if(player===1){inRound=true;sdk('start')}
 hud(true);render(0)
}
function jump(){
 if(state.mode!=='play'||state.game.phase!=='aim'||blocked())return
 clear();A.begin();hint=0;acc=0;state.game.fire(state.aim);hud()
}
function trick(type){
 if(state.mode!=='play'||blocked())return
 if(state.game.power(type))hud()
}
function event(ev,p,d){
 R.event(ev,p,d,pl,state.view?.lift);A.cue(ev,d,pl)
 if(ev==='all'){
  state.victory=.001
  const h=state.game.hero.position
  state.via={x:B.clamp(h.x,480,984),y:B.clamp(h.y,85,492)}
 }
 if(ev==='impact'||ev==='wave'||ev==='pop')state.shake=ev==='impact'?5:10
 if(ev==='ready'){hint=d===0?2.45:0}
 if(ev==='end')finish(d)
}
function finish(result){
 if(!inRound)return
 if(duo&&player===1){
  first=result;player=2;handover();return
 }
 inRound=false
 res=result
 if(duo&&first.score>result.score)res=first
 const rec=records[state.index]
 bestNow=res.score>rec.best&&res.stars>0
 rec.best=Math.max(rec.best,res.score);rec.stars=Math.max(rec.stars,res.stars,duo?first.stars:0)
 store()
 const detail=(duo?l('Pojedynek','Duel')+' · ':'')+levelTitle()+' · '+res.rescued+'/'+res.total+' '+l('pluszaków','plushies')+' · '+res.stars+'/3 ★ · ×'+res.chain
 summary={score:res.score,detail,second:result}
 resultPanel()
 sdk('finish',{score:res.score,detail})
 if(bestNow&&pl&&!duo)A.say('v14')
 else if(res.stars)A.say('laugh')
}
function resultPanel(){
 const h=duo?(first.score===summary.second.score?l('Remis!','It’s a tie!'):l('Wygrywa gracz ','Player ')+(first.score>summary.second.score?1:2)+l('!',' wins!')):res.stars?l('Pluszaki wolne!','Plushies rescued!'):l('Jeszcze raz?','Try again?')
 const stats=(t,v)=>'<div><b>'+v+'</b>'+t+'</div>'
 face.hidden=true
 panel('result','<h1>'+h+'</h1>'+stars(res.stars)+'<div class="bigScore">'+res.score+' '+unit+'</div>'+
 '<div class="details">'+(duo?stats(who(1),first.score)+stats(who(2),summary.second.score):stats(l('Pluszaki','Plushies'),res.rescued+'/'+res.total)+stats(l('Seria','Combo'),'×'+res.chain)+stats(l('Zapas skoków','Spare jumps'),3-res.shot))+'</div>'+
 '<div class="record">'+(bestNow?l('Nowy rekord planszy!','New level record!'):l('Rekord planszy','Level best')+' · '+records[state.index].best)+'</div>'+
 '<div class="flex actions">'+button('retry',l('Rewanż','Rematch'),'redo',res.stars?'':'gold')+(res.stars?button('next',l('Dalej','Next'),'next','gold'):'')+'</div>'+
 '<div class="flex links">'+navHome()+button('league',l('Liga','League'),'trophy')+button('share',l('Udostępnij','Share'),'share')+'</div>')
}
function league(){
 if(sdk('open','league'))return
 let top=records.map((r,j)=>({...r,j})).filter(x=>x.best).sort((a,b)=>b.best-a.best).slice(0,5)
 panel('league','<h1>'+l('Moja liga','My league')+'</h1><p>'+l('Rekordy na tym urządzeniu','Best scores on this device')+'</p>'+
 top.map(({j,best})=>'<div class="flex details">'+B.levels[j][pl?0:1]+' <b>'+best+'</b></div>').join('')+backBtn())
}
function share(){
 if(sdk('share'))return
 const url=new URL(location.href)
 url.search='';url.hash='';url.searchParams.set('seed',seed);url.searchParams.set('lang',lang)
 const text=title+' · '+summary.score+' '+unit+' · '+summary.detail+' · '+l('Wariant ','Seed ')+seed+
  (url.protocol==='https:'&&!['localhost','127.0.0.1'].includes(url.hostname)?' '+url.href:'')
 panel('share','<h1>'+l('Moje wyzwanie','My challenge')+'</h1><p>'+title+' · '+res.score+' '+unit+'</p><input readonly id="textToShare" aria-label="'+l('Wynik','Score')+'"><div class="flex">'+backBtn()+button('copy',l('Kopiuj','Copy'),'share','gold')+'</div><div id="copyNote" aria-live="polite"></div>')
 $('textToShare').value=text
}
async function copyResult(){
 const field=$('textToShare');field.focus();field.select();field.setSelectionRange(0,field.value.length)
 let ok=false
 try{await navigator.clipboard.writeText(field.value);ok=true}catch{try{ok=document.execCommand('copy')}catch{}}
 if($('copyNote'))$('copyNote').textContent=ok?l('Skopiowano','Copied'):l('Zaznaczony tekst możesz skopiować.','You can copy the selected text.')
}
function choose(n){
 seed=assigned&&levelId(Number(seedParam))===n?Number(seedParam):24+n
 state.index=n;store()
}
function back(){
 if(['share','league'].includes(state.mode))resultPanel()
 else if(state.mode==='guide'&&prevMenu==='pause'){visible('play');hud(true);pause()}
 else if(state.mode==='pause')resume()
 else if(state.mode!=='home')home()
}
function blocked(){return document.hidden||isOpen()}
app.addEventListener('click',e=>{
 let button=e.target.closest('button[data-do]')
 if(!button||blocked())return
 const act=button.dataset.do
 A.begin()
 if(act!=='sound'&&act!=='music')A.cue('ui')
 if(act==='sound'||act==='music'){document.activeElement?.blur?.()
  if(act==='sound')sound=!sound;else music=!music
  A.mix(sound,music);store()
  if(state.mode==='home')home()
  else if(state.mode==='pause'){visible('play');hud(true);pause()}
  else hud(true)
  return
 }
 if(act.startsWith('level')){choose(Number(act.slice(5)));begin();return}
 switch(act){
 case 'play':begin();break
 case 'duo':begin(true);break
 case 'start':start();break
 case 'jump':jump();break
 case 'wave':case 'dive':trick(act);break
 case 'map':map();break
 case 'help':guide();break
 case 'home':home();break
 case 'pause':pause();break
 case 'resume':resume();break
 case 'back':back();break
 case 'retry':begin(duo);break
 case 'next':choose((state.index+1)%12);begin(duo);break
 case 'league':league();break
 case 'share':share();break
 case 'copy':copyResult();break
 }
})
function resize(){
 let safe=getComputedStyle($('safe'))
 state.safe.top=parseFloat(safe.paddingTop)||0;state.safe.bottom=parseFloat(safe.paddingBottom)||0
 clear();R.size(canvas,Math.max(1,app.clientWidth),Math.max(1,app.clientHeight),devicePixelRatio||1)
 render(0)
}
function point(e){
 const v=state.view,d=state.drag
 const x=(e.clientX-v.x)/v.k,y=(e.clientY-v.y)/v.k
 if(d.relative)state.aim=B.aim(d.aim.x+(x-d.x)*1.25,d.aim.y+(y-d.y)*1.3)
 else state.aim=B.aim(x,y)
}
canvas.addEventListener('pointerdown',e=>{
 if(blocked()||state.mode!=='play'||e.button!==0||state.drag)return
 e.preventDefault();A.begin()
 if(state.game.phase==='fly'){trick('wave');return}
 if(state.game.phase!=='aim')return
 const v=state.view,x=(e.clientX-v.x)/v.k,y=(e.clientY-v.y)/v.k
 state.drag={id:e.pointerId,x,y,relative:x<382||y>560||y<28,aim:state.aim}
 canvas.setPointerCapture(e.pointerId);point(e);hud()
})
canvas.addEventListener('pointermove',e=>{
 if(state.drag?.id===e.pointerId&&!blocked()&&state.mode==='play')point(e)
})
canvas.addEventListener('pointerup',e=>{
 if(state.drag?.id!==e.pointerId)return
 if(blocked()){clear();return}
 point(e);jump()
})
for(let name of ['pointercancel','lostpointercapture'])canvas.addEventListener(name,e=>{if(state.drag?.id===e.pointerId)clear()})
function steer(code,ds){
 let {x,y}=state.aim
 if(code==='ArrowUp')y-=ds;if(code==='ArrowDown')y+=ds
 if(code==='ArrowLeft')x-=ds;if(code==='ArrowRight')x+=ds
 state.aim=B.aim(x,y)
}
window.addEventListener('keydown',e=>{
 if(blocked()||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT'&&e.code!=='Escape')return
 const code=e.code
 if(code==='Escape'||code==='KeyP'){e.preventDefault();if(!e.repeat){if(state.mode==='play')pause();else back()}return}
 if((code==='Space'||code==='Enter')&&e.target.closest?.('button')&&e.target.matches(':focus-visible'))return
 if(code==='Space'||code==='Enter'){
  e.preventDefault();if(e.repeat)return
  A.begin()
  switch(state.mode){
  case 'home':begin();break
  case 'play':if(state.game.phase==='fly')trick('wave');else jump();break
  case 'pause':resume();break
  case 'handover':start();break
  case 'result':begin(duo);break
  case 'guide':back();break
  }
  return
 }
 if(state.mode!=='play'||!code.startsWith('Arrow'))return
 e.preventDefault()
 if(state.game.phase==='fly'){if(!e.repeat&&code==='ArrowDown')trick('dive');return}
 if(!e.repeat){steer(code,9);held.add(code)}
})
window.addEventListener('keyup',e=>held.delete(e.code))
window.addEventListener('resize',resize)
window.addEventListener('blur',clear)
function suspend(){
 const b=blocked()
 if(b&&!pausedByHost)clear()
 pausedByHost=b
 const freeze=b||state.mode==='pause'||state.mode==='guide'&&prevMenu==='pause'
 if(stopped!==freeze){last=0;stopped=freeze;A.pause(stopped)}
 return stopped
}
document.addEventListener('visibilitychange',suspend)
function render(dt){R.frame(state,dt)}
function frame(now){
 requestAnimationFrame(frame)
 if(suspend())return
 const dt=last?Math.min(.056,(now-last)/1000):0
 if(state.mode!=='play'&&last&&dt<.032)return
 last=now;A.tick()
 if(state.motion||state.mode==='play')state.t+=dt
 if(state.mode==='play'){
  if(state.game.phase==='aim')for(const key of held)steer(key,dt*230)
  state.ready=B.clamp(state.ready+dt*(state.drag?7:-6),0,1)
  state.shake*=Math.exp(-dt*12);hint-=dt
  if(state.victory)state.victory+=dt
  acc+=dt*1000*(state.victory&&state.victory<.44?.58:1)
  while(acc>=B.step&&state.mode==='play'){
   acc-=B.step
   state.game.tick()
  }
  if(state.mode==='play')hud()
 }
 if(['play','home','guide','map'].includes(state.mode))render(dt)
}
A.mix(sound,music);home();resize()
document.fonts?.load('72px Lilita').then(()=>render(0)).catch(()=>{})
requestAnimationFrame(frame)
})()


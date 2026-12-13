'use strict';
(()=>{
const $=id=>document.getElementById(id)
const root=$('rescue'),surface=$('surface'),card=$('card'),svg=$('sketch'),P=Rescue
const read=(k)=>{try{return localStorage.getItem(k)}catch{return null}}
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const query=new URLSearchParams(location.search),supported=x=>x==='pl'||x==='en'
const lang=[query.get('lang'),read('edek.lang')].find(supported)||(/^pl(?:-|$)/i.test(navigator.language)?'pl':'en')
const pl=lang==='pl',t=(a,b)=>pl?a:b
document.documentElement.lang=lang
document.title=t('Uratuj Edka!','Save Edek!')+' | Edek Kids'
const unit=t('pkt','pts'),name=t('Uratuj Edka!','Save Edek!'),levelWord=t('Poziom','Level')
const profileKey='ew.rescue.v1'
let data
try{data=JSON.parse(read(profileKey))}catch{}
if(!data||typeof data!=='object'||!Array.isArray(data.levels))data={levels:[],best:0,next:1,sound:true}
const persist=()=>save(profileKey,JSON.stringify(data))
const S=Sounds(pl,data.sound!==false)
const ico={
  zap:'<path d="M14 2L4 14H11L9 22L20 9H13Z" fill="currentColor" stroke-width="1.25"/>',
  sound:'<path d="M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19"/>',
  mute:'<path d="M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15"/>',
  help:'<path d="M6 8C6 1 18 1 18 8Q18 11 14 12Q12 13 12 15M12 20V20.1"/>',
  pause:'<path d="M8 5V19M16 5V19" stroke-width="5"/>',
  grid:'<path d="M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z" fill="currentColor" stroke-width="1"/>',
  dice:'<g transform="rotate(-16,12,12)"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 8V8.1M16 8V8.1M12 12V12.1M8 16V16.1M16 16V16.1" stroke-width="3.3"/></g>',
  redo:'<path d="M5 10A8 8 0 1 1 5 16M4 4V10H10"/>',
  pen:'<path d="M3 21L4 15L17 2L22 7L9 20Z" fill="#ffca30" stroke="#fff4af" stroke-width="1.5"/><path d="M5 15L9 19M14 6L18 10" stroke="#ec711e" stroke-width="2"/>',
  drop:'<path d="M12 2C10 6 5 10 5 14A7 7 0 0 0 19 14C19 10 14 6 12 2Z" fill="currentColor"/><path d="M8 14Q8 17 10 17" stroke="white" stroke-width="1.6"/>',
  star:'<path d="M12 1L15.5 8L23 9L17.5 14.5L19 22L12 18.5L5 22L6.5 14.5L1 9L8.5 8Z" stroke="#473471" stroke-width="1.6" fill="currentColor"/>',
  close:'<path d="M5 5L19 19M19 5L5 19"/>',play:'<path d="M6 4V20L20 12Z" fill="currentColor"/>',
  next:'<path d="M4 12H20M13 5L20 12L13 19"/>',
  bulb:'<path d="M9 17C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 17ZM10 21H14"/>',
  league:'<path d="M6 3H18V10A6 6 0 0 1 6 10ZM6 5H2Q2 12 6 11M18 5H22Q22 12 18 11M12 16V21M8 21H16"/>',
  share:'<path d="M12 15V3M7 8L12 3L17 8M4 13V21H20V13"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7V12L15 14"/>',
  duo:'<circle cx="8" cy="8" r="4"/><path d="M1 21Q1 14 8 14Q15 14 15 21M16 5A4 4 0 0 1 16 12M18 15Q22 16 22 21"/>'
}
const icon=k=>k?'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ico[k]+'</svg>':''
function tile(id,k,label){
  const el=$(id);if(k)el.innerHTML=icon(k)
  el.title=label;el.setAttribute('aria-label',label)
}
function audioLabel(){tile('sound',S.on?'sound':'mute',S.on?t('Wycisz','Mute'):t('Włącz dźwięk','Sound on'))}
audioLabel()
tile('help','help',t('Jak grać?','How to play'))
tile('pause','pause',t('Pauza','Pause'))
tile('dice','dice',t('Nowa zagadka','New puzzle'))
tile('redo','bulb',t('Podpowiedź','Hint'))
$('bolt').innerHTML=icon('zap')
tile('map','',t('Wybierz poziom','Choose a level'))
surface.setAttribute('aria-label',t('Plansza. Użyj strzałek i spacji.','Board. Use the arrow keys and space.'))
$('gameName').innerHTML=t('Uratuj <b>Edka!</b>','Save <b>Edek!</b>')
$('grid').innerHTML=icon('grid');$('drop').innerHTML=icon('drop');$('inkTitle').textContent=t('Atrament','Ink')
const markers=[...root.querySelectorAll('.marker')]
markers.forEach(el=>el.innerHTML=icon('star'))
const atlas=new Image();atlas.src='edek.webp'
const art=Painter($('isles'),atlas),actors=Actors(art)
let g,board,modal='',pointer=null,clock=0,last=0,carry=0,duo=null,keys=new Set(),cursor=null,hint=false,noticeEnd=0
let external=false,returnFocus,previous,paintAt=-100
const hidden=()=>document.hidden||!!(window.EdekWorld?.isOpen||window.EdekParty?.isOpen)
const blocked=()=>hidden()||!!modal
const seedValid=s=>s!=null&&/^\d{1,10}$/.test(s)&&Number(s)<=4294967295
const randomSeed=()=>28+Math.floor(Math.random()*4294967268)
const label=L=>L.custom?t('Zagadka','Puzzle')+' #'+L.id:levelWord+' '+L.id
const player=n=>t('Gracz ','Player ')+n
const todaySeed=()=>{
  const d=new Date();return 10000*d.getFullYear()+100*(d.getMonth()+1)+d.getDate()
}
const chapter=theme=>[t('Podniebne wyspy','Sky islands'),t('Słoneczny kanion','Sun canyon'),t('Lodowa orbita','Frost orbit')][theme]
const goal=kind=>({
  wave:t('Narysuj tarczę nad Edkiem','Draw a shield above Edek'),
  swarm:t('Odgrodź Edka od roju','Keep the swarm away'),
  drop:t('Złap Edka w zielonej strefie','Catch Edek in the green zone')
})[kind]
function mission(){
  const {L,w}=g
  let msg=goal(L.kind)
  if(L.kind==='wave'&&L.index!==0)msg=t('Odbij kulki jedną kreską','Deflect the marbles with one line')
  if(L.boss)msg=L.boss.hp>1?t('Traf szefa dwa razy!','Hit the boss twice!'):t('Odbij kulkę w szefa!','Bounce a bot at the boss!')
  $('number').textContent=L.custom?'#'+L.id:label(L)
  $('stage').textContent=L.name[pl?0:1]
  if(g.drawing)msg=g.path.ok?t('Puść, żeby sprawdzić!','Release to test!'):t('Rysuj dalej…','Keep drawing…')
  if(w){
    const fired=w.pulseAt!==null
    msg=fired?(w.charged?t('W punkt!','Perfect timing!'):t('Trzymaj się, Edku!','Hang on, Edek!')):L.zone?t('Zwolnij tuż nad kreską','Brake just before landing'):t('Stuknij, gdy będą blisko','Pulse when they get close')
    if(L.boss)msg=t('Trafienia w szefa ','Boss hits ')+w.strikes+' / '+L.boss.hp
    $('tap').textContent=fired?(w.charged?'+'+(L.zone?120:Math.min(w.charged,5)*30)+' '+unit:t('Impuls zużyty','Pulse used')):t('Stuknij, aby użyć impulsu','Tap to pulse')
    $('pulse').disabled=fired||!!w.finish
    if(w.finish)$('tap').textContent=(g.result?.score||0)+' '+unit
  }
  if(w?.finish)msg=w.finish>0?t('Edek uratowany!','Edek is safe!'):t('Ale bęc!','Whoops!')
  if(duo&&!w)msg=player(duo.first?2:1)+' · '+msg
  $('instruction').textContent=msg
  $('pen').innerHTML=icon(w?'clock':'pen')
  $('timebar').style.display=w?'block':'none'
}
function meter(){
  const rem=P.clamp(1-(g.path?.used||0)/g.L.ink,0,1)
  $('remaining').textContent=Math.round(rem*100)+'%'
  $('fill').style.transform='scaleX('+rem+')'
  markers.forEach((v,i)=>v.classList.toggle('off',rem<[.40,.20,0][i]))
}
function resize(){
  paintAt=-100
  const width=root.clientWidth,height=root.clientHeight
  const head=$('caption').getBoundingClientRect().bottom
  const dock=$('dock').getBoundingClientRect()
  const top=head+3,side=height<=590&&width>height
  const bottom=side?height-3:dock.top-4
  const L=g.L
  const spread=Math.max(196,L.boss?Math.abs(L.boss.x-300)+109:0,Math.abs(L.x-300)+(L.zone?102:L.width+12),
    ...L.balls.map(b=>Math.abs(b.x-300)+b.r+15),...L.guide.map(p=>Math.abs(p[0]-300)+22),
    ...L.rails.flatMap(([x,y,a])=>[Math.abs(x-300)+14,Math.abs(a-300)+14]),
    L.zone?Math.abs(L.zone.x-300)+L.zone.r+23:0)
  const s=Math.max(.15,Math.min((width-10)/(2*spread),(bottom-top)/619))
  board={x:(width-600*s)/2,y:top+(bottom-top-619*s)/2,s}
  $('paper').setAttribute('transform','translate('+board.x+' '+board.y+') scale('+s+')')
  art.resize(width,height,Math.min(window.devicePixelRatio||1.25,2,Math.sqrt(3000000/(width*height))),board,g.L)
  if(modal)actors.scene(g,clock)
}
function updateInk(){
  const d=g.path?.points.length?'M'+g.path.points.map(p=>p.join(' ')).join('L'):''
  for(const p of $('ink').children)p.setAttribute('d',d)
  meter()
}
function tip(text,seconds=1.5){$('notice').textContent=text;noticeEnd=performance.now()+seconds*1000}
function refreshHint(){
  const show=hint&&!g.w&&!g.drawing
  $('hint').style.display=$('hintBack').style.display=show?'':'none'
  $('pointer').style.display=show?'':'none'
  $('cursor').style.display=cursor?'':'none'
}
function moveHints(){
  if(hint&&!g.w&&!g.drawing){
    const p=$('hint'),length=p.getTotalLength(),u=clock%3.25/3.25
    const val=p.getPointAtLength(length*P.clamp((u-.1)/.75,0,1))
    $('pointer').setAttribute('transform','translate('+val.x+' '+val.y+') scale(.91)')
    $('pointer').style.opacity=Math.min(1,(1-u)*7,.4+u*5)
  }
  if(cursor)$('cursor').setAttribute('transform','translate('+cursor.join(' ')+')')
}
function reset(id,keepDuo=false){
  if(!keepDuo)duo=null
  S.speak(null);close();keys.clear();pointer=null;carry=0;cursor=null
  const L=Isles.build(id)
  S.world(L.theme)
  g={L,w:null,path:null,fx:[],elapsed:0,drawing:false,scored:false,age:0,fired:0}
  $('shock').setAttribute('opacity',0)
  $('reward').textContent=''
  root.classList.remove('playing')
  for(const b of $('dock').querySelectorAll('button'))b.disabled=false
  $('level').textContent=t('Poziomy','Levels')
  $('map').title=t('Wybierz poziom','Choose a level')+' · '+label(L)+' · '+L.name[pl?0:1]
  $('map').setAttribute('aria-label',$('map').title)
  hint=id===1&&!duo
  const d='M'+L.guide.map(p=>p.join(' ')).join('L')
  $('hint').setAttribute('d',d);$('hintBack').setAttribute('d',d)
  tip('');mission();updateInk();refreshHint();resize()
}
function sparks(x,y,n,win=false){
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2,v=65+Math.random()*(win?460:164)
    g.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(win?180:60),age:0,rect:win,
      life:win?1.5:.28+Math.random()*.32,size:6+Math.random()*12,
      color:['#fff','#ffed45','#ff7445','#09ebff','#ff5289'][i%5]})
  }
}
function beginAt(p){
  if(g.w||blocked()||g.drawing)return false
  if(!P.legal(g.L,P.seg(p,p))){tip(t('Zacznij obok postaci.','Start away from the characters.'));return false}
  S.unlock();tip('');g.drawing=true;g.path=P.stroke(g.L,[p])
  mission();updateInk();refreshHint();return true
}
function extend(p){
  if(!g.drawing||g.locked||blocked())return
  const {path,L}=g,points=path.points,a=points[points.length-1],len=P.length(a,p),left=L.ink-path.used
  if(left<.01||len<2.8)return
  if(len>left)p=[a[0]+(p[0]-a[0])*left/len,a[1]+(p[1]-a[1])*left/len]
  if(!P.legal(L,P.seg(a,p))){
    g.locked=true
    tip(t('Omijaj postacie. Puść, żeby zacząć od nowa.','Go around characters. Release to restart.'))
    return
  }
  points.push(p)
  g.path=P.stroke(L,points)
  if(g.path.bonus&&!path.bonus){
    sparks(...L.gem,19);S.gem()
    $('reward').textContent='♦ +150 '+unit;g.rewardUntil=g.age+.98
  }
  if(Math.floor(g.path.used/38)!==Math.floor(path.used/38))S.pen(Math.floor(g.path.used/38)%12)
  if(path.ok!==g.path.ok)mission()
  if(g.path.used>=L.ink-.01)$('instruction').textContent=t('Atrament się skończył. Puść!','Out of ink. Release!')
  updateInk()
}
function cancel(){
  if(!g.drawing)return
  pointer=null;g.drawing=false;g.path=null;g.locked=false
  mission();updateInk();refreshHint()
}
function release(){
  if(!g.drawing)return
  if(blocked()||!g.path.ok||g.locked){
    if(g.locked)tip(t('Omiń Edka i jego gości!','Draw around Edek and his visitors!'))
    else if(!blocked())tip(t('Narysuj trochę dłuższą kreskę.','Draw a slightly longer line.'))
    cancel();return
  }
  pointer=null;g.drawing=false;cursor=null;keys.clear();carry=0
  g.w=P.begin(g.L,g.path)
  root.classList.add('playing')
  for(const b of $('dock').querySelectorAll('button'))b.disabled=b.id!=='pulse'
  try{window.EdekWorld?.start()}catch{}
  S.cast()
  mission();refreshHint()
}
function fire(){
  if(!blocked()&&P.pulse(g.w)){S.zap();mission()}
}
function point(e){
  return [P.clamp((e.clientX-board.x)/board.s,-58,658),P.clamp((e.clientY-board.y)/board.s,0,650)]
}
surface.addEventListener('pointerdown',e=>{
  if(e.button!==0||pointer!==null||g.drawing||blocked())return
  if(g.w){e.preventDefault();fire();return}
  e.preventDefault();cursor=null;keys.clear()
  const p=point(e)
  if(beginAt(p)){pointer=e.pointerId;surface.setPointerCapture(pointer)}
})
surface.addEventListener('pointermove',e=>{
  if(pointer!==e.pointerId||blocked())return
  const samples=e.getCoalescedEvents?.()
  if(samples?.length)for(const sample of samples)extend(point(sample))
  else extend(point(e))
})
surface.addEventListener('pointerup',e=>{if(pointer===e.pointerId){extend(point(e));release()}})
for(const ev of ['pointercancel','lostpointercapture'])surface.addEventListener(ev,e=>{if(pointer===e.pointerId)cancel()})
function keyMove(dt){
  if(!keys.size||!cursor)return
  const x=+keys.has('ArrowRight')-keys.has('ArrowLeft'),y=+keys.has('ArrowDown')-keys.has('ArrowUp')
  const s=dt*(keys.has('Shift')?63:251)/(Math.hypot(x,y)||1)
  const edge=Math.max(0,(10-board.x)/board.s)
  cursor=[P.clamp(cursor[0]+x*s,edge,600-edge),P.clamp(cursor[1]+y*s,0,614)]
  if(g.drawing)extend(cursor)
}
window.addEventListener('keydown',e=>{
  if(hidden()||e.altKey||e.ctrlKey||e.metaKey)return
  if(modal){
    if(e.key==='Escape'){e.preventDefault();if(modal==='result')return;back()}
    if(e.key==='Tab'){
      const els=[...card.querySelectorAll('button,input')],i=els.indexOf(document.activeElement)
      if((!e.shiftKey&&i===els.length-1)||(e.shiftKey&&i===0)){
        e.preventDefault();els[e.shiftKey?els.length-1:0].focus()
      }
    }
    if(e.key==='Enter'&&e.target.id==='code')action('code')
    return
  }
  if(e.key==='Escape'||e.key.toLowerCase()==='p'){if(g.drawing)cancel();else action('pause');return}
  if(e.key.toLowerCase()==='m'&&!e.repeat)action('sound')
  if(g.w&&!g.w.finish&&(e.key===' '||e.key==='Enter')&&!e.repeat){
    e.preventDefault();fire();return
  }
  if(g.w||pointer!==null)return
  if(e.key.toLowerCase()==='r'){action('restart');return}
  if(e.key.startsWith('Arrow')||e.key==='Shift'){
    e.preventDefault();surface.focus({preventScroll:true})
    if(!cursor)cursor=[150,302]
    refreshHint()
    if(!e.repeat){keys.add(e.key);keyMove(.028)}
  }
  if((e.key===' '||e.key==='Enter')&&e.target.tagName!=='BUTTON'){
    e.preventDefault();if(e.repeat)return
    if(!cursor)cursor=[150,302]
    if(g.drawing)release();else beginAt(cursor)
  }
})
window.addEventListener('keyup',e=>keys.delete(e.key))
function freeze(){keys.clear();cancel();S.update(true,false);last=0}
window.addEventListener('blur',freeze)
document.addEventListener('visibilitychange',()=>{if(document.hidden)freeze()})
window.addEventListener('resize',()=>{cancel();resize()})
function score(){
  if(g.scored)return
  g.scored=true
  const r=g.result=P.result(g.w),L=g.L
  const best=r.win&&r.score>data.best
  r.best=best
  if(r.win){
    if(!L.custom){
      const old=data.levels[L.id]||{}
      data.levels[L.id]={stars:Math.max(old.stars||0,r.stars),score:Math.max(old.score||0,r.score)}
      if(L.id===data.next&&L.id<Isles.count)data.next++
    }
    data.best=Math.max(data.best,r.score)
    if(L.id===todaySeed())data.daily={id:L.id,score:Math.max(r.score,data.daily?.id===L.id?data.daily.score:0)}
    persist()
  }
  r.detail=(L.custom?t('Zagadka','Puzzle'):label(L))+' · '+(r.win?r.stars+' ★ · '+t('Zapas ','Ink left ')+r.saved+'%':t('Próba','Attempt'))+' · #'+L.id
  S.end(r.win,best);mission()
  if(r.win)sparks(g.w.hero.x,g.w.hero.y-87,82,true)
  else sparks(g.w.hero.x,Math.min(530,g.w.hero.y-74),27)
  try{window.EdekWorld?.finish({score:r.score,detail:r.detail})}catch{}

}
function simulate(dt){
  clock+=dt;g.age+=dt;keyMove(dt)
  if(pl&&g.L.kind==='swarm'&&!g.announced&&!g.w&&g.age>.32&&S.ready){
    g.announced=true;S.speak('swarm')
  }
  if(g.rewardUntil&&g.age>=g.rewardUntil){$('reward').textContent='';g.rewardUntil=0}
  const w=g.w
  if(w){
    carry+=dt
    while(carry>=P.DT&&!w.finish){
      P.step(w);carry-=P.DT
      for(const f of w.fx){
        S.bounce(f.v);sparks(f.x,f.y,f.boss?39:9)
        if(f.boss){S.chain(w.strikes+1);mission()}
        g.fx.push({x:f.x,y:f.y,vx:0,vy:0,age:0,shock:true,life:.25})
        w.spark=Math.min(.91,f.v/540)
      }
      while(g.fired<w.bursts.length){
        const f=w.bursts[g.fired++]
        S.chain(g.fired-1);sparks(f.x,f.y,18)
        g.fx.push({x:f.x,y:f.y,vx:0,vy:0,age:0,shock:true,life:.37})
        mission()
      }
      w.spark=Math.max(0,w.spark-P.DT*4)
      if(w.finish)score()
    }
    if(w.pulseAt!==null){
      const progress=P.clamp((w.clock-w.pulseAt+g.elapsed)/.5,0,1)
      $('shock').setAttribute('opacity',.66*(1-progress))
      $('shock').setAttribute('stroke-width',30+progress*102)
    }
    $('timebar').style.width=(100*Math.max(0,1-w.clock/g.L.time))+'%'
    if(w.finish){g.elapsed+=dt;if(g.elapsed>1.16&&!modal)results()}
  }
  for(const f of g.fx)f.age+=dt
  g.fx=g.fx.filter(f=>f.age<f.life)
}
function loop(ms){
  const dt=last?Math.min(.075,(ms-last)/1000):0
  last=ms
  if(ms>noticeEnd&&$('notice').textContent)tip('')
  if(hidden()){if(!external){freeze();external=true}}
  else{
    external=false
    S.update(!!modal&&modal!=='result',!!g.w&&!g.scored)
    if(!modal){
      simulate(dt)
      if(g.w||g.drawing||cursor||ms-paintAt>=1000/32){
        paintAt=ms;actors.scene(g,clock);moveHints()
      }
    }
  }
  requestAnimationFrame(loop)
}
const btn=(a,txt,ic='',style='')=>'<button class="btn '+style+'" data-do="'+a+'">'+icon(ic)+txt+'</button>'
const row=(...s)=>'<div class="row">'+s.join('')+'</div>'
const paragraph=s=>'<p>'+s+'</p>'
const tag=s=>'<div class="tag">'+s+'</div>'
const sumStars=()=>data.levels.reduce((n,x)=>n+(x?.stars||0),0)
function close(){
  $('curtain').hidden=true
  modal='';previous=null;card.innerHTML='';card.className=''
  for(const el of [surface,$('hud'),$('dock')])el.inert=false
  if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})
  returnFocus=null;keys.clear();last=0
}
function show(mode,title,html,closeBtn=true){
  if(!modal)returnFocus=document.activeElement
  keys.clear();cancel();tip('');modal=mode
  for(const el of [surface,$('hud'),$('dock')])el.inert=true
  $('curtain').hidden=false
  card.className=mode==='levels'?'mapCard':mode+'Card'
  card.innerHTML='<h2 id="heading">'+title+'</h2>'+html+(closeBtn?'<button class="tile close" data-do="back" aria-label="'+t('Zamknij','Close')+'">'+icon('close')+'</button>':'')
  card.scrollTop=0
  ;(card.querySelector('.primary')||card.querySelector('button'))?.focus({preventScroll:true})
}
function back(){
  if(previous==='result'||g.scored&&modal!=='result'&&g.elapsed>1.16)results()
  else if(previous==='pause')pause()
  else close()
}
function help(){
  show('help',t('Jak grać?','How to play'),
    paragraph(t('Narysuj jedną kreskę i puść. Odbij kulki, odgrodź rój albo złap Edka na zielonym polu.','Draw one line and release. Bounce the marbles, block the swarm or catch Edek in the green zone.'))+
    (g.L.boss?paragraph(t('Kąt kreski decyduje, gdzie poleci kulka. Impuls podczas odbicia pomaga wycelować w szefa.','The angle of your line steers the bot. Pulse as it bounces to help aim at the boss.')):'')+
    paragraph(t('Gdy drony zbliżą się do kreski, stuknij w ekran lub naciśnij spację. Masz jeden impuls. Przy upadku użyj go tuż przed lądowaniem.','Tap or press space when the bots get close to the line. You have one pulse. If Edek falls, pulse just before landing.'))+
    paragraph(t('Poprowadź kreskę przez diament po 150 pkt. Zostaw 20% atramentu na dwie gwiazdki lub 40% na trzy.','Draw through the gem for 150 pts. Save 20% of your ink for two stars or 40% for three.'))+
    '<p class="small">'+t('Strzałki przesuwają ołówek. Spacja zaczyna i kończy kreskę. Shift spowalnia ruch. Esc anuluje rysowanie.','Move with the arrow keys. Press space to start and finish. Hold Shift to slow down. Esc cancels a stroke.')+'</p>'+
    row(...(!g.w?[btn('hint',t('Podpowiedź','Hint'),'bulb')]:[]),btn('back',t('Rozumiem','Got it'),'play','gold primary')))
}
function pause(){
  previous=null
  show('pause',t('Pauza','Paused'),tag(label(g.L))+
    paragraph(g.L.name[pl?0:1])+row(btn('back',t('Wracam','Resume'),'play','gold primary'))+
    row(btn('help',t('Jak grać?','How to play'),'help'),btn('sound',S.on?t('Wycisz','Mute'):t('Dźwięk','Sound'),S.on?'sound':'mute'))+
    (!g.w?row(btn('levels',t('Poziomy','Levels'),'grid'),btn('duo',t('Dwie osoby','Two players'),'duo')):''))
}
function levels(){
  let list=''
  for(let i=1;i<=Isles.count;i++){
    const L=Isles.build(i),n=data.levels[i]?.stars||0
    list+='<button data-id="'+i+'" class="'+(L.boss?'boss':L.kind)+(g.L.id===i?' selected':'')+'" title="'+L.name[pl?0:1]+'" aria-label="'+label(L)+' · '+L.name[pl?0:1]+' · '+n+'/3">'+(L.boss?'♛ ':'')+i+'<small>'+'★'.repeat(n)+'☆'.repeat(3-n)+'</small></button>'
  }
  show('levels',t('Poziomy','Levels'),tag('★ '+sumStars()+' / 81 · '+t('Rekord','Best')+' '+(Number(data.best)||0)+' '+unit)+
    '<div class="mapLine" style="background:linear-gradient(0deg,#001638b0,transparent),url('+['sky','reef','orbit'][g.L.theme]+'.webp) center 60%/cover">'+chapter(g.L.theme)+'<small>'+(g.L.boss?'♛ '+label(g.L):[1,9,17][g.L.theme]+'-'+[8,16,24][g.L.theme])+'</small></div>'+
    '<div id="levels">'+list+'</div>'+
    row(btn('random',t('Nowa zagadka','New puzzle'),'dice','gold'),btn('daily',t('Dziś','Today')+(data.daily?.id===todaySeed()?' ★':''),'clock'))+
    row(btn('duo',t('Pojedynek na zmianę','Pass and play'),'duo','blue'))+
    '<h3>'+t('Kod wyzwania','Challenge code')+'</h3>'+
    row('<input inputmode="numeric" id="code" maxlength="10" aria-label="'+t('Numer planszy','Puzzle number')+'" value="'+g.L.id+'">',btn('code',t('Graj','Play'),'play')))
}
function results(){
  // Leave the bottom corner clear for the host's score button on phones.
  if(window.EdekWorld?.finish)root.classList.add('hostResult')
  previous=null
  const {result:r,L}=g,passed=duo?.first,first=duo&&!passed
  const title=duo?(first?player(1):r.score===passed.score?t('Remis!','A tie!'):player(passed.score>r.score?1:2)+t(' wygrywa!',' wins!')):r.win?(L.boss?t('Szef pokonany!','Boss defeated!'):t('Edek uratowany!','Edek is safe!')):L.boss?t('Szef uciekł!','The boss got away!'):{
    wave:t('Bęc! Co za kulka!','Boing! What a bounce!'),swarm:t('Bzz! Łaskotki!','Bzz! That tickles!'),drop:t('Ale fiknąłem!','What a flip!')
  }[L.kind]
  const stars='<div class="stars">'+[1,2,3].map(i=>'<i class="'+(i>r.stars?'dim':'')+'">'+icon('star')+'</i>').join('')+'</div>'
  const breakdown=r.win?'<div class="statline">'+t('Atrament ','Ink ')+r.saved+'%'+(r.bonus?'<span>♦ +150</span>':'')+(r.power?'<span>⚡ +'+r.power+'</span>':'')+'</div>':
    L.boss?t('Zmień kąt kreski i użyj impulsu przy odbiciu.','Tilt your line and pulse as the bot bounces.'):
    {swarm:t('Domknij kreskę, żeby rój nie wleciał.','Close the gap to keep the swarm out.'),drop:t('Narysuj hamak między chorągiewkami.','Draw a hammock between the flags.'),wave:t('Spróbuj odbić kulki na boki.','Try bouncing the marbles to the sides.')}[L.kind]
  const next=btn(L.custom||L.id===Isles.count?'random':'next',L.custom||L.id===Isles.count?t('Nowa zagadka','New puzzle'):t('Dalej','Next'),'next','gold primary')
  const retry=btn('retry',t('Rewanż','Rematch'),'redo',!r.win||duo?'gold primary':'')
  show('result',title,tag(label(L)+' · '+(r.best&&!duo?t('Nowy rekord!','New best!'):L.name[pl?0:1]))+
    (passed?'':stars)+
    '<div class="record">'+(passed?player(1)+' · '+passed.score+' '+unit+' &nbsp; '+player(2)+' · '+r.score+' '+unit:'<strong class="score">'+r.score+' '+unit+'</strong>'+breakdown)+'</div>'+
    (first?paragraph(t('Przekaż urządzenie drugiej osobie.','Pass the device to player two.'))+row(btn('second',player(2),'play','gold primary')):
    row(retry,duo?btn('solo',t('Gram solo','Play solo'),'play'):r.win?next:btn('hint',t('Podpowiedź','Hint'),'bulb')))+
    row(btn('levels',t('Poziomy','Levels'),'grid'),btn('league',t('Liga','League'),'league'),btn('share',t('Wynik','Score'),'share'))+
    row(btn('challenge',t('Wyzwanie','Challenge')+' #'+L.id,'dice')),false)
}
function localLeague(){
  const sorted=data.levels.map((l,i)=>l?{i,n:l.score}:null).filter(Boolean).sort((a,b)=>b.n-a.n).slice(0,5)
  previous='result'
  show('records',t('Moje rekordy','My records'),tag(t('Na tym urządzeniu','On this device'))+
    '<div class="record"><b class="score">'+(Number(data.best)||0)+' '+unit+'</b>★ '+sumStars()+' / 81</div>'+
    sorted.map(x=>paragraph(levelWord+' '+x.i+' · '+x.n+' '+unit)).join('')+
    row(btn('back',t('Wróć','Back'),'redo','gold primary')))
}
function challenge(){
  previous='result'
  const L=g.L,r=g.result
  show('challenge',t('Wyzwanie','Challenge'),'<div class="record"><strong class="score">#'+L.id+'</strong>'+name+' · '+r.score+' '+unit+'</div>'+
    paragraph(t('Druga osoba może wpisać ten numer w menu poziomów. Zagra na identycznej planszy.','Enter this number in the levels menu to play the same puzzle.'))+
    row(btn('retry',t('Rewanż','Rematch'),'redo','gold primary'),btn('duo',t('Dwie osoby','Two players'),'duo'))+
    row(btn('back',t('Wróć do wyniku','Back to score'))))
}
function action(a){
  if(hidden())return
  if(a==='pulse'){fire();return}
  if(a==='sound'){data.sound=S.toggle();audioLabel();persist();if(modal==='pause')pause();S.tap();return}
  S.unlock();S.tap()
  if(a==='back'){back();return}
  if(a==='help'){previous=modal||null;help();return}
  if(a==='pause'){pause();return}
  if(g.w&&!g.scored)return
  const id=g.L.id
  switch(a){
    case 'levels':previous=modal||null;levels();break
    case 'code':{
      const code=$('code').value.trim()
      if(!seedValid(code)){tip(t('Wpisz numer od 0 do 4294967295.','Enter a number from 0 to 4294967295.'));return}
      reset(Number(code));break
    }
    case 'duo':
      duo={first:null};reset(id,true);break
    case 'second':
      duo.first=g.result;reset(id,true);break
    case 'solo':reset(id);break
    case 'hint':
      if(g.w){reset(id,!!duo);hint=true}
      else if(modal){close();hint=true}
      else{cancel();hint=!hint}
      refreshHint();break
    case 'retry':if(duo)duo.first=null;reset(id,!!duo);break
    case 'restart':reset(id,!!duo);break
    case 'next':reset(id+1);break
    case 'daily':reset(todaySeed());break
    case 'random':reset(randomSeed());break
    case 'league':
      if(window.EdekWorld?.open){try{window.EdekWorld.open('league');break}catch{}}
      localLeague();break
    case 'share':
      if(window.EdekWorld?.share){try{window.EdekWorld.share();break}catch{}}
      challenge();break
    case 'challenge':challenge();break
  }
}
root.addEventListener('click',e=>{
  if(hidden())return
  const b=e.target.closest('button')
  if(!b||b.disabled||(modal&&!card.contains(b)))return
  if(b.dataset.id){S.unlock();S.tap();reset(Number(b.dataset.id))}
  else action(b.dataset.do)
})
const start=seedValid(query.get('seed'))?Number(query.get('seed')):P.clamp(Number(data.next)||1,1,Isles.count)
reset(start)
document.fonts?.ready.then(resize)
requestAnimationFrame(loop)
})()

(()=>{
'use strict'
const $=id=>document.getElementById(id)
const {N,H,CAP,MAX,hues,directions,col,row,neighbours,create,bestMove}=SugarTrip
const audio=SweetSound
const qs=new URLSearchParams(location.search)
const read=(k,f)=>{try{return localStorage.getItem(k)??f}catch{return f}}
const write=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}}
const key='edek.sweet.v1',legal=l=>['pl','en'].includes(l)
let lang=[qs.get('lang'),read('edek.lang','')].find(legal)||(/^pl\b/i.test(navigator.language)?'pl':'en')
const t=(pl,en)=>lang==='pl'?pl:en
const title=()=>t('Słodka Wyprawa','Sweet Expedition')
const num=n=>n.toLocaleString(lang==='pl'?'pl-PL':'en-US'),pts=()=>t('pkt','pts')
const level=()=>t('Poziom','Level')
const names=()=>t(['Serduszko','Pączek','Gwiazdka','Trójkąt','Kostka','Księżyc','Ciastko','Lód','Babeczka'],['Heart','Donut','Star','Triangle','Cube','Moon','Cookie','Ice','Cupcake'])
const zones=()=>t(['Dolina Pianek','Malinowy Brzeg','Lodowe Progi','Waflowy Wąwóz','Miodowe Chmury','Tęczowy Szczyt'],['Marshmallow Vale','Raspberry Bay','Ice Cream Falls','Wafer Canyon','Honey Clouds','Rainbow Peak'])
const region=l=>Math.floor((l-1)/8)
const seedArg=qs.get('seed')
let challenge=seedArg!==null&&/^-?\d+$/.test(seedArg)&&Number.isSafeInteger(+seedArg)
let seed=challenge?Number(seedArg)|0:0
const seedLevel=challenge?Math.max(1,Math.min(MAX,Math.floor(+qs.get('level'))||1)):1
let save={}
try{save=JSON.parse(read(key,'{}'))||{}}catch{}
const clean=(s,max)=>Array.from({length:MAX},(_,i)=>Number.isInteger(s?.[i])&&s[i]>=0&&s[i]<=max?s[i]:0)
save={stars:clean(save.stars,3),best:clean(save.best,1e9)}
let saved=true
const first=()=>{let i=save.stars.findIndex(x=>!x);return i===-1?MAX:i+1}
let picked=challenge?seedLevel:first(),g,view,phase='map',modal='',returnTo='',lastFocus,roundDone=false,ready=false,previous=null
let portrait,scale,unit,clock=0,stamp=0,live=0,actorAt=-20,activity=0,desire=-1,ask=null,hold=false,hand=null,keyboard=false,focus=24,locked=false,step=0,queue=[],anim=null,flakes=[],lastHint=null,changed=true
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const paths={
 play:'M6 3 Q6 1 9 3 L22 11 Q24 12 22 13 L9 21 Q6 23 6 21Z',
 close:'M3 6L6 3 12 9 18 3 21 6 15 12 21 18 18 21 12 15 6 21 3 18 9 12Z',
 pause:'M5 3H10V21H5ZM14 3H19V21H14Z',
 help:'M9 10C3 10 5 1 12 1C19 1 22 9 16 13Q14 14 14 16H10Q9 12 13 10C16 8 15 5 12 5Q9 5 9 10M10 18H14V22H10Z',
 lock:'M4 10Q4 9 6 9V7A6 6 0 0 1 18 7V9Q20 9 20 10V20Q20 22 18 22H6Q4 22 4 20ZM9 9H15V7A3 3 0 0 0 9 7Z',
 audio:'M1 9H6L12 3V21L6 15H1ZM14 9L16 7Q21 12 16 17L14 15Q17 12 14 9M18 5L20 3Q28 12 20 21L18 19Q24 12 18 5',
 mute:'M1 9H6L12 3V21L6 15H1ZM14 9L16 7 19 10 22 7 24 9 21 12 24 15 22 17 19 14 16 17 14 15 17 12Z',
 arrow:'M9 2H15V12H22L12 23 2 12H9Z',
 hint:'M9 19H15V21Q12 25 9 21ZM8 17C8 14 4 13 4 8A8 8 0 0 1 20 8C20 13 16 14 16 17ZM8 9Q8 5 12 5V3Q6 3 6 9Z',
 music:'M8 5L22 2V17A4 3.5 0 1 1 19 14V8L11 10V19A4 3.5 0 1 1 8 16Z',
 burst:'M12 0L15 7 22 4 19 11 24 16 17 17 15 24 10 19 3 22 5 15 0 10 7 8Z',
 voice:'M2 3H22V18H12L6 23V18H2ZM5 9V12H8V9ZM11 9V12H14V9ZM17 9V12H20V9Z',
 repeat:'M3 2L6 5A10 10 0 1 1 2 15L6 14A6 6 0 1 0 9 8L12 11H2Z',
 gear:'M9 1H15L16 4 19 5 22 5 24 10 21 12 22 15 23 18 19 22 15 20 14 23 9 23 8 20 5 19 3 20 0 15 3 12 2 9 1 6 5 3 8 4ZM7 12A5 5 0 1 0 17 12A5 5 0 1 0 7 12',
 check:'M0 13L4 9 9 14 19 3 23 7 9 22Z',
 map:'M1 5L7 2V19L1 22ZM9 2L15 5V22L9 19ZM17 5L23 2V19L17 22Z'
}
const icon=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+paths[k]+'"/></svg>'
function art(k,more=''){
 const p=k>=9,n=p?k-9:k,s=p?4:3
 return '<i aria-hidden="true" class="art '+(p?'power ':'')+more+'" style="background-position:'+((n%s)*100/(s-1))+'% '+(Math.floor(n/s)*(p?100:50))+'%"></i>'
}
function btn(act,label,cls='btn',contents=label,id=''){
 return '<button '+(id?'id="'+id+'" ':'')+'class="'+cls+'" data-do="'+act+'" aria-label="'+label+'" title="'+label+'">'+contents+'</button>'
}
const round=(act,label,img,cls='')=>btn(act,label,'round '+cls,icon(img))
const stars=n=>[0,1,2].map(i=>art(2,n>i?'':'dim')).join('')
const badge=(n,k=2)=>btn('album',t('Odznaki i gwiazdki','Badges and stars'),'badge',art(k)+num(n))
const sum=()=>save.stars.reduce((a,b)=>a+b,0)
let team=false
const available=l=>challenge?l===seedLevel:l<=first()
const scene=l=>{
 const tint=[0,-23,18,-34,-10,26][region(l)]
 $('sky').style.filter='hue-rotate('+tint+'deg) brightness('+(phase==='map'?1:.91)+')'
}
const blocked=()=>!!(document.hidden||window.EdekWorld?.isOpen===true||(typeof window.EdekWorld?.isOpen==='function'&&window.EdekWorld.isOpen()))
function language(){
 document.documentElement.lang=lang;document.title=title()+' | Edek World'
 $('track').ariaLabel=t('Mapa wyprawy','Expedition map')
 $('title').innerHTML=title().split(' ').map(s=>'<span data-t="'+s+'">'+s+'</span>').join('')
 $('board').ariaLabel=t('Plansza. Użyj strzałek i spacji.','Board. Use arrow keys and Space.')
}
function top(){
 const opts=audio.options,muted=opts.mute||!(opts.voice||opts.music||opts.fx)
 $('top').innerHTML=(phase==='map'?badge(sum())+round('help',t('Jak grać','How to play'),'help','purple'):'')+
 round('mute',muted?t('Włącz dźwięk','Unmute'):t('Wycisz','Mute'),muted?'mute':'audio',muted?'off':'')+
 (phase==='map'?round('options',t('Ustawienia','Settings'),'gear','pink'):round('pause',t('Pauza','Pause'),'pause','pink'))
}
function dust(){
 let s=''
 for(let i=0;i<38;i++){
  const w=(i*17%22)+5
  s+='<i class="'+(i%2?'glint':'')+'" style="width:'+w+'px;height:'+w+'px;left:'+(i*61%100)+'%;top:'+(i%2?i*73%100:0)+'%;animation-delay:-'+(i*1.7%12)+'s;animation-duration:'+(i%2?2+i%4:9+i%9)+'s"></i>'
 }
 $('dust').innerHTML=s
}
let trackPoints=[]
function drawMap(center=true){
 const port=$('track'),road=$('road'),h=port.clientHeight,w=port.clientWidth
 const u=unit,dy=(portrait?91:123)*u
 const start=h*(portrait?.78:.816)
 const ys=l=>dy*(l-1+Math.floor((l-1)/8)*.85)
 const height=Math.ceil(h+ys(MAX)-h*(portrait?.38:.54))
 const cx=w*(portrait?.565:.5),amp=Math.min(w*(portrait?.233:.28),165*u)
 trackPoints=Array.from({length:MAX},(_,i)=>[Math.round(cx+amp*Math.sin((i+1-picked)*1.45+.23)),Math.round(height-h+start-ys(i+1))])
 let d=''
 trackPoints.forEach(([x,y],i)=>{
  if(!i){d='M'+x+' '+y;return}
  const [a,b]=trackPoints[i-1]
  d+=' C'+a+' '+(b+(y-b)*.47)+' '+x+' '+(y+(b-y)*.47)+' '+x+' '+y
 })
 let html='<svg aria-hidden="true" viewBox="0 0 '+w+' '+height+'" fill="none" stroke-linecap="round">'+
 [[43,'#682b6777',7],[40,'#d85279',4],[40,'#fff9ce',0],[31,'#ffb3af',0],[23,'#ffdfb6',0],[7,'#fffaf1',0,1]].map(([width,color,bump,dot])=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+(width*u)+'" transform="translate(0 '+(u*bump)+')" '+(dot?'stroke-dasharray="'+(u*4)+' '+(u*15)+'"':'')+'/>').join('')+'</svg>'
 trackPoints.forEach(([x,y],i)=>{
  const l=i+1,done=save.stars[i],locked=!available(l)
  if(i&&i%8===0)html+='<span class="sign" style="top:'+(y+.86*dy)+'px">'+zones()[region(l)]+'</span>'
  if(i%3===2){
   const a=x<cx?w*(portrait?.87:.88):w*.13
   html+='<span class="treat" style="left:'+a+'px;top:'+(y+dy*.06)+'px">'+art([8,6,9,12,1,0][(i-2)/3%6])+'</span>'
  }
  html+='<button data-level="'+l+'" class="node '+(l===picked?'active ':done?'cleared ':'')+'" aria-label="'+level()+' '+l+(locked?t(', zablokowany',', locked'):done?', '+done+' / 3':'')+'" style="top:'+y+'px;left:'+x+'px">'+l+(locked?'<span class="lock">'+icon('lock')+'</span>':done?'<small>'+stars(done)+'</small>':'')+'</button>'
 })
 road.style.cssText='height:'+height+'px;width:'+w+'px'
 road.innerHTML=html
 $('region').textContent=(team?t('W duecie','Co-op')+' · ':'')+(challenge?t('Wyzwanie','Challenge')+' · '+picked:zones()[region(picked)])
 $('go').innerHTML=btn('start',t('Graj','Play')+' · '+picked,'btn lime',icon('play')+t('Graj','Play')+' · '+picked,'start')
 if(center)port.scrollTop=Math.max(0,height-h-ys(picked))
}
function map(){
 phase='map';modal='';$('dialog').hidden=true;$('play').hidden=true;$('map').hidden=false
 document.body.classList.remove('playing')
 $('shout').className='';$('confetti')?.remove()
 hand=null;g=null;anim=null;queue=[];actorAt=clock-2
 scene(picked);top();layout()
}
function layout(){
 let w=$('sweet').clientWidth,h=$('sweet').clientHeight
 portrait=w<=h
 const padding=getComputedStyle($('play')),header=$('top').clientHeight
 const vertical=parseFloat(padding.paddingBottom)+parseFloat(getComputedStyle($('top').parentElement).top)
 const availWidth=w-parseFloat(padding.paddingLeft)-parseFloat(padding.paddingRight)
 unit=portrait?Math.min(w/395,(h-vertical)/803,1.56):Math.min(w/1110,(h-vertical)/830,1.38)
 scale=portrait?Math.min((w-15)/578,(h-header-vertical-17)/1098,1.36):Math.min((availWidth-16)/1090,(h-vertical-21)/670,1.45)
 document.documentElement.style.setProperty('--u',unit+'px')
 document.documentElement.style.setProperty('--g',scale+'px')
 document.documentElement.style.setProperty('--bar',(header+8)+'px')
 if(phase==='map')drawMap()
 else {
  let size=Math.max(32,Math.round(scale*80*Math.min(window.devicePixelRatio||1,2)))
  $('board').width=size*N;$('board').height=size*H;changed=true
 }
}
let resize=false
addEventListener('resize',()=>{if(!resize)requestAnimationFrame(()=>{resize=false;hand=null;layout()});resize=true})
function hintText(){
 if(hold)return t('Dotknij pola. Podmuch zbierze kwadrat 3 × 3 i obróci wiatr.','Tap a tile. The gust clears a 3 × 3 square and turns the wind.')
 if(ask)return ask[2]?t('Włącz podmuch i wskaż podświetlone pole.','Use Gust on the glowing tile.'):ask[0]===ask[1]?t('Dotknij bonusu dwa razy.','Tap the power-up twice.'):t('Zamień wskazane pola miejscami.','Swap the two glowing tiles.')
 if(g.level===1&&!g.used)return t('Przesuń rakietę na bączek!','Slide the rocket onto the spinning top!')
 const needs=k=>g.goals.some(o=>o.type===k&&view.progress[k]<o.n)
 if(needs(8))return t('Doprowadź babeczkę do brzegu zgodnie ze strzałką lub traf ją bonusem.','Guide the cupcake to the edge along the arrow or hit it with a power-up.')
 if(needs(6)&&needs(7))return t('Łącz słodycze obok ciastek i lodu.','Match beside cookies and ice.')
 if(needs(7))return t('Połącz słodycze obok lodu, żeby go rozbić.','Match sweets beside ice to break it.')
 if(needs(6))return t('Rozkrusz ciastka, łącząc słodycze obok nich.','Match next to cookies to crumble them.')
 if(view.charge===CAP)return t('Podmuch gotowy! Wybierz pole i obróć wiatr.','Gust ready! Pick a tile and turn the wind.')
 if(g.used===0||g.level<=2)return t('Ułóż co najmniej trzy takie same słodycze w rzędzie.','Line up three or more matching sweets.')
 return t('Połącz dwa bonusy lub ułóż kwadrat 2 × 2.','Combine two power-ups or make a 2 × 2 square.')
}
function refresh(){
 const prev=Array.from($('goals').querySelectorAll('.goal')).map(e=>e.textContent)
 const n=k=>Math.max(0,k.n-view.progress[k.type])
 $('moves').innerHTML='<span>'+t('Ruchy','Moves')+'</span><strong>'+view.left+'</strong>'
 $('goals').innerHTML='<span>'+t('Zbierz','Collect')+'</span><div class="goallist">'+g.goals.map(k=>'<div class="goal '+(n(k)?'':'done')+'" title="'+names()[k.type]+'" aria-label="'+names()[k.type]+' '+n(k)+'">'+art(k.type)+(n(k)||icon('check'))+'</div>').join('')+'</div>'
 Array.from($('goals').querySelectorAll('.goal')).forEach((el,i)=>{if(prev[i]!==el.textContent&&prev[i]!=null)el.classList.add('gain')})
 const label=team?t('Gracz ','Player ')+(1+step%2):level()+' '+picked
 $('score').innerHTML='<div class="who slot'+(team?(step%2+1):0)+'">'+label+'</div><div class="scoreValue">'+art(2)+num(view.score)+'</div>'
 const r=view.charge/CAP,wait=g.period-view.used%g.period,arrow=icon('arrow').replace('class="icon"','class="icon" style="transform:rotate('+view.dir*90+'deg)"')
 const wind=t('Wiatr','Wind'),gust=t('Podmuch','Gust'),hint=t('Wskazówka','Hint')
 $('tools').innerHTML=btn('wind',wind+' '+t(['w dół','w lewo','w górę','w prawo'],['down','left','up','right'])[view.dir],'action',arrow+'<span>'+wind+'<small>'+t('Obrót za ','Turn in ')+wait+'</small></span>','wind')+
 btn('boost',gust,'action '+(r===1?'pink ready':'purple')+(hold?' selected':''),icon('burst')+'<span>'+(hold?t('Anuluj','Cancel'):gust)+'<small>'+(r===1?t('Gotowy','Ready'):Math.floor(r*100)+'%')+'</small></span><span class="meter"><i style="width:'+r*100+'%"></i></span>','boost')+
 btn('hint',hint,'action gold',icon('hint')+'<span>'+hint+'</span>','hint')
 $('info').textContent=hintText()
 $('status').textContent=level()+' '+g.level+'. '+$('moves').innerText+' '+g.goals.map(k=>names()[k.type]+' '+n(k)).join(', ')
 changed=true
}
function start(l=picked,replay=false){
 if(!available(l))return
 if(!replay)previous=null
 picked=l;step=0;g=create(l,seed);roundDone=false
 phase='play';modal='';locked=false;hand=null;desire=-1;ask=null;hold=false;focus=24;lastHint=null
 $('dialog').hidden=true;$('map').hidden=true;$('play').hidden=false
 $('confetti')?.remove();$('shout').className=''
 document.body.classList.add('playing')
 top();layout();scene(l)
 view=g.state();queue=[];flakes=[];activity=live;actorAt=clock
 canvas.setAttribute('aria-busy','true')
 anim={type:'intro',elapsed:0,d:reduced?.1:.64,from:view,to:view}
 refresh()
 try{window.EdekWorld?.start()}catch{}
 audio.sound('start');audio.say(lang==='pl'?'10':'06',true)
 if(keyboard)$('board').focus({preventScroll:true})
}
function shout(s,short=false){
 const el=$('shout');el.textContent=s;el.className='';void el.offsetWidth;el.className='show'+(short?' short':'')
}
function fireworks(){
 if(reduced)return
 $('confetti')?.remove()
 const box=document.createElement('div');box.id='confetti'
 for(let i=0;i<56;i++){
  const c=document.createElement('i');c.style.cssText='background:'+hues[i%6]+';left:'+(Math.random()*100-4)+'%;animation-delay:'+Math.random()*.61+'s;animation-duration:'+(1.45+Math.random()*1.36)+'s'
  box.appendChild(c)
 }
 $('sweet').appendChild(box);setTimeout(()=>box.remove(),3650)
}
function finish(){
 if(roundDone)return
 roundDone=true;phase='result';view.score=g.score;refresh()
 const detail=(team?t('Duet · ','Co-op · '):'')+level()+' '+picked+' · '+(g.win?g.stars+' ★':t('Próba','Attempt'))+' · '+t('seria','chain')+' ×'+g.maxCombo
 if(!challenge){
  const i=picked-1
  save.stars[i]=Math.max(save.stars[i],g.stars)
  save.best[i]=Math.max(save.best[i],g.score)
  saved=write(key,JSON.stringify(save))
 }else{
  const k=key+'.challenge.'+seed+'.'+picked
  saved=write(k,String(Math.max(+read(k,'0')||0,g.score)))
 }
 try{window.EdekWorld?.finish({score:g.score,detail})}catch{}
 audio.sound(g.win?'win':'end')
 if(g.win){audio.say(lang==='pl'?(g.stars===3?'20':'29'):'06',true);fireworks()}
 show('result')
}




function record(){
 return challenge?+read(key+'.challenge.'+seed+'.'+picked,'0')||g.score:save.best[picked-1]
}
const p=(s,c='')=>'<p class="'+c+'">'+s+'</p>'
const rowOf=(...x)=>'<div class="row">'+x.join('')+'</div>'
const again=()=>btn('again',t('Rewanż','Rematch'),'btn pink',icon('repeat')+t('Rewanż','Rematch'))
const back=()=>btn('back',t('Wróć','Back'),'btn')
const homeLabel=()=>challenge?t('Kampania','Campaign'):t('Mapa','Map')
const exit=()=>btn('home',homeLabel(),'btn purple',icon('map')+homeLabel())
function show(name){
 if(!modal)lastFocus=document.activeElement
 if(['album','help','options','wind','league','share'].includes(name)&&modal!==name)returnTo=modal
 modal=name;hand=null;$('shout').className=''
 let heading,body
 const setup=t('Ustawienia','Settings'),help=t('Jak grać','How to play')
 const league=t('Liga','League'),share=t('Udostępnij','Share')
 if(name==='album'){
  heading=t('Odznaki Edka','Edek’s badges')
  body=p(t('Ukończ osiem poziomów w krainie, żeby zdobyć odznakę.','Finish all eight levels in a land to earn its badge.'))+
   '<div class="album">'+zones().map((zone,i)=>{
    const part=save.stars.slice(i*8,(i+1)*8),count=part.filter(Boolean).length
    return '<div class="stamp '+(count===8?'won':'')+'">'+art([8,0,1,6,9,12][i])+'<span>'+zone+'</span><small>'+count+'/8 · '+part.reduce((a,b)=>a+b,0)+'/24 ★</small></div>'
   }).join('')+'</div>'+back()
 }else if(name==='options'){
  heading=setup
  const opts=audio.options,list=[['music','music',t('Muzyka','Music')],['fx','audio',t('Efekty','Effects')],['voice','voice',t('Głos','Voice')]]
  body='<div class="switches">'+list.map(([k,a,s])=>btn('audio-'+k,s,'btn '+(opts[k]&&!opts.mute?'lime':'off'),icon(a)+s+' '+(opts[k]&&!opts.mute?'✓':'×'))).join('')+'</div>'+
  rowOf(btn('lang-pl','Polski','btn '+(lang==='pl'?'pink':'off')),btn('lang-en','English','btn '+(lang==='en'?'pink':'off')))+
  rowOf(btn('solo',t('Solo','Solo'),'btn '+(!team?'pink':'off')),btn('duo',t('W duecie','Co-op'),'btn '+(team?'pink':'off')))+
  p(t('W duecie gracie na zmianę na jednym ekranie. Wynik jest wspólny.','In co-op, take turns on one screen and share the score.'),'note')+
  p(t('Postęp w grze zapisuje się na tym urządzeniu.','Game progress is saved on this device.'))+back()
 }else if(name==='help'){
  heading=help
  body=p(t('Zamień dwa sąsiednie pola. Ułóż co najmniej trzy takie same słodycze w rzędzie lub kwadrat 2 × 2.','Swap two adjacent tiles. Line up at least three matching sweets or make a 2 × 2 square.'))+
   '<div class="guide">'+[
    [9,t('Kwadrat przywołuje pszczółkę. Trafia w trzy pola.','A square summons a bee that hits three tiles.')],
    [10,t('Czwórka daje rakietę. Zbiera cały rząd lub kolumnę.','Four in a line make a rocket. It clears a row or column.')],
    [11,t('Ułóż literę L lub T. Bączek zbierze słodycze wokół siebie.','Make an L or T. The top clears sweets around it.')],
    [12,t('Piątka daje tęczę. Przesuń ją na wybrany kolor.','Five in a line make a rainbow. Swap it with any colour.')],
    [7,t('Połącz słodycze obok lodu lub ciastek.','Match beside ice or cookies to break them.')],
    [8,t('Zsuń babeczkę z wiatrem na brzeg albo traf ją bonusem.','Let the wind carry a cupcake to the edge or hit it with a power-up.')]
   ].map(([k,s])=>art(k)+'<span>'+s+'</span>').join('')+'</div>'+
   p(t('Dotknij bonusu dwa razy lub przesuń go na drugi bonus. Mała kropka pokazuje kolor pola.','Double-tap a power-up or swap it with a second one. The small dot shows its colour.'))+
   p(t('Za każdy niewykorzystany ruch dostaniesz 260 pkt. Im mniej ruchów zużyjesz, tym więcej gwiazdek zdobędziesz.','Earn 260 points per spare move. Finish in fewer moves to earn more stars.'),'note')+
   p(t('Strzałki przesuwają kursor. Spacja lub Enter wybiera pole. H daje wskazówkę, B włącza podmuch, Esc zatrzymuje grę.','Move with arrow keys. Press Space or Enter to select, H for a hint, B for a gust and Esc to pause.'),'fine')+back()
 }else if(name==='wind'){
  heading=t('Skąd ten wiatr?','Which way?')
  body=p(t('Strzałka pokazuje, dokąd spadną słodycze i babeczki. Wiatr obraca się o ćwierć obrotu. Licznik pod strzałką wskazuje, za ile ruchów zmieni kierunek.','The arrow shows where sweets and cupcakes will fall. The counter shows how many moves until the wind turns a quarter turn.'))+
  p(t('Zbieraj słodycze, żeby naładować podmuch. Kiedy pasek się zapełni, włącz podmuch i dotknij pola. Zbierzesz kwadrat 3 × 3 i obrócisz wiatr bez utraty ruchu.','Collect sweets to charge a gust. Once the bar is full, select Gust and tap any tile. This clears a 3 × 3 area and turns the wind for free.'),'note')+back()
 }else if(name==='pause'){
  heading=t('Przerwa','Paused')
  body='<h3>'+level()+' '+picked+' · '+zones()[region(picked)]+'</h3>'+
   p(t('Zostało ruchów','Moves left')+' '+view.left+' · '+num(view.score)+' '+pts())+
   btn('resume',t('Graj dalej','Resume'),'btn lime',icon('play')+t('Graj dalej','Resume'))+
   rowOf(btn('help',help),btn('options',setup,'btn purple'))+
   rowOf(btn('reset',t('Od nowa','Restart'),'btn pink'),btn('leave',homeLabel(),'btn gold'))
 }else if(name==='reset'||name==='leave'){
  heading=name==='reset'?t('Od nowa?','Start over?'):challenge?t('Wrócić do kampanii?','Back to campaign?'):t('Wrócić na mapę?','Back to the map?')
  body=p(t('Ta próba się zakończy. Zdobyte wcześniej gwiazdki zostaną z tobą.','This attempt will end. You keep all previous stars.'))+
   rowOf(btn('pause',t('Anuluj','Cancel')),btn(name==='reset'?'start':'home',t('Tak','Yes'),'btn pink'))
 }else if(name==='result'){
  heading=g.win?(picked===MAX&&!challenge?t('Wyprawa ukończona!','Expedition complete!'):t('Brawo, udało się!','You did it!')):t('Jeszcze raz?','Try again?')
  const s=num(g.score)+' <small>'+pts()+'</small>'
  body=(g.win?'<div class="medals" aria-label="'+g.stars+' / 3">'+stars(g.stars)+'</div>':p(t('Możesz próbować tyle razy, ile chcesz.','Try as many times as you like.')))+
   '<div class="total">'+s+'</div>'+p((team?t('Duet · ','Co-op · '):'')+level()+' '+picked+' · '+t('Rekord','Best')+' '+num(record())+' · '+t('Seria','Chain')+' ×'+g.maxCombo)+
   (previous!==null?p(t('Poprzedni wynik','Previous score')+' '+num(previous)+' ('+(g.score>=previous?'+':'')+num(g.score-previous)+')','note'):
    g.win?p(t('Premia za ruchy','Moves bonus')+' +'+num(g.left*260),'note'):p(t('Spróbuj połączyć dwa bonusy.','Try swapping two power-ups.'),'note'))+
   (g.win&&!challenge&&picked%8===0?p(art([8,0,1,6,9,12][region(picked)])+' '+t('Odznaka','Badge')+' · '+zones()[region(picked)],'award'):'')+
   (!saved?p(t('Ten wynik jest dostępny do zamknięcia gry.','This result is available until the game closes.'),'fine'):'')+
   (g.win&&picked<MAX&&!challenge?btn('next',t('Następny poziom','Next level'),'btn lime',t('Następny poziom','Next level')+icon('play')):'')+
   rowOf(again(),exit())+rowOf(btn('league',league,'btn gold'),btn('share',share))
 }else if(name==='league'){
  heading=t('Twoje rekordy','Your records')
  body=p(t('Wyniki na tym urządzeniu','Results on this device'))+
   p((challenge?t('Wyzwanie','Challenge')+' · ':'')+level()+' '+picked+' · '+num(record())+' '+pts(),'note')+
   p(t('Gwiazdki w kampanii','Campaign stars')+' '+sum()+' / '+MAX*3)+
   save.best.map((score,i)=>({i,score})).filter(o=>o.score).sort((a,b)=>b.score-a.score).slice(0,5).map(o=>p(level()+' '+(o.i+1)+' · '+num(o.score)+' '+pts())).join('')+back()
 }else if(name==='share'){
  heading=t('Wyzwanie','Challenge')
  body=p(t('Skopiuj wynik i rozegrajcie tę samą planszę.','Copy the result and play the same board.'))+'<input readonly id="copy" aria-label="'+share+'">'+
   btn('copy',t('Kopiuj','Copy'),'btn lime')+p('','copyMsg')+back()
 }
 $('dialog').hidden=false
 $('paper').innerHTML='<h2 id="modalTitle">'+heading+'</h2>'+body
 $('paper').scrollTop=0
 if(name==='share'){
  let url=new URL(location.href);url.search='';url.hash='';url.searchParams.set('seed',seed);url.searchParams.set('level',picked)
  const detail=title()+' · '+level()+' '+picked+' · '+num(g.score)+' '+pts()
  $('copy').value=detail+(/^(https?:)$/.test(url.protocol)?' '+url.href:' · seed '+seed)
 }
 if(keyboard)$('paper').querySelector('button').focus({preventScroll:true})
}
function close(){
 if(modal==='result'){map();return}
 if(modal==='leave'||modal==='reset'){show('pause');return}
 if(modal!=='pause'&&returnTo){let next=returnTo;returnTo='';show(next);return}
 modal='';$('dialog').hidden=true
 if(keyboard)(phase==='play'?$('board'):lastFocus?.isConnected?lastFocus:$('start'))?.focus({preventScroll:true})
}
async function action(act){
 if(blocked()||!ready)return
 audio.init()
 if(act!=='mute')audio.sound('tap')
 if(act==='home'){
  if(challenge){
   challenge=false;seed=0
   try{let u=new URL(location.href);u.searchParams.delete('level');u.searchParams.delete('seed');history.replaceState(null,'',u.href)}catch{}
  }
  picked=first();map()
 }
 else if(act==='solo'||act==='duo'){
  team=act==='duo'
  if(g)refresh();else drawMap(false)
  show('options')
 }
 else if(act==='start')start()
 else if(act==='again'){previous=g.score;start(picked,true)}
 else if(act==='next')start(picked+1)
 else if(act==='back'||act==='resume')close()
 else if(act==='copy'){
  $('copy').select()
  let ok=false
  try{await navigator.clipboard.writeText($('copy').value);ok=true}catch{try{ok=document.execCommand('copy')}catch{}}
  const out=$('paper').querySelector('.copyMsg')
  if(out)out.textContent=ok?t('Skopiowano!','Copied!'):t('Skopiuj zaznaczony tekst.','Copy the selected text.')
 }else if(act==='league'||act==='share'){
  try{
   if(act==='league'&&window.EdekWorld?.open){await window.EdekWorld.open('league');return}
   if(act==='share'&&window.EdekWorld?.share){await window.EdekWorld.share();return}
  }catch{}
  show(act)
 }else if(act==='mute'){
  if(!audio.options.voice&&!audio.options.fx&&!audio.options.music){
   for(const k of ['voice','fx','music'])audio.toggle(k)
  }else audio.toggle('mute')
  audio.sound('tap');top()
 }else if(act.startsWith('lang-')){
  lang=act.slice(5);write('edek.lang',lang)
  try{let u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u.href)}catch{}
  language();top()
  if(g)refresh();else drawMap(false)
  show('options')
 }else if(act.startsWith('audio-')){
  const k=act.slice(6)
  if(audio.options.mute){
   for(const opt of ['music','fx','voice'])if(opt!==k&&audio.options[opt])audio.toggle(opt)
   if(!audio.options[k])audio.toggle(k)
   if(audio.options.mute)audio.toggle('mute')
  }else audio.toggle(k)
  if(k==='voice')audio.say(lang==='pl'?'29':'06',true)
  else if(k==='fx')audio.sound('pop',2)
  show('options');top()
 }else if(act==='hint'||act==='boost'){
  if(!canMove())return
  desire=-1;ask=null;activity=live
  if(act==='boost'&&g.charge<CAP){show('wind');return}
  if(act==='hint'){
   ask=!g.used&&g.level===1?[24,25]:bestMove(g);lastHint=ask;hold=false
  }else hold=!hold
  refresh()
 }else show(act)
}
$('sweet').addEventListener('click',e=>{
 const target=e.target.closest('button')
 if(!target||!ready||blocked()||modal&&!$('paper').contains(target))return
 if(target.dataset.level){
  let l=+target.dataset.level
  if(!available(l)){
   audio.sound('bad');shout(challenge?t('Wyzwanie','Challenge')+' · '+seedLevel:t('Najpierw poziom ','First play level ')+first())
   return
  }
  audio.init();start(l)
 }else if(target.dataset.do)action(target.dataset.do)
})


const images={}
const canvas=$('board'),ctx=canvas.getContext('2d',{alpha:false})
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b))
const ease=x=>1-Math.pow(1-clamp(x),3)
const curve=x=>x*x*(3-2*x)
const tau=2*Math.PI
const X=i=>col(i)+.5,Y=i=>row(i)+.5
const powerKey={bee:9,row:10,col:10,area:11,rainbow:12}
const roundRect=(x,y,w,h,r,fill,border,line=.035)=>{
 ctx.beginPath()
 if(ctx.roundRect)ctx.roundRect(x,y,w,h,r)
 else{ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r)}
 ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(border){ctx.lineWidth=line;ctx.strokeStyle=border;ctx.stroke()}
}
const circle=(x,y,r,c)=>{
 ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=c;ctx.fill()
}
let oldFrame=-1,lastPaint=0
function robot(){
 let frame=clock-actorAt<.8?24+Math.min(11,Math.floor((clock-actorAt)*15)):Math.floor(clock*9.5+3)%24
 if(reduced)frame=4
 if(frame===oldFrame&&!changed)return
 oldFrame=frame
 const c=$(phase==='map'?'guide':'pilotFace'),p=c.getContext('2d')
 p.clearRect(0,0,c.width,c.height)
 p.drawImage(images.edek,frame%6*320,Math.floor(frame/6)*320,320,320,0,0,phase==='map'?320:366,phase==='map'?320:366)
}
function sprite(k,x,y,size,rot=0){
 let pic=k>=9?images.power:images.sweets,cols=k>=9?4:3,num=k>=9?k-9:k,s=pic.width/cols
 ctx.save();ctx.translate(x,y)
 if(rot)ctx.rotate(rot)
 const source=k>=9?[num%cols*s,Math.floor(num/cols)*s,s,s]:[
  [8,25,298,275],[309,9,278,286],[593,8,298,290],[12,307,279,270],[310,305,278,274],[610,299,278,276],[8,585,288,297],[305,584,286,294],[602,577,288,318]
 ][k]
 const [sx,sy,sw,sh]=source
 let a=size/Math.max(sw,sh)
 ctx.drawImage(pic,sx,sy,sw,sh,-sw*a/2,-sh*a/2,sw*a,sh*a)
 ctx.restore()
}
function drawTile(f,x,y,s=1,angle=0){
 const k=f.p?powerKey[f.p]:f.k<0?8:f.k
 if(s<=0)return
 let size=[.817,.788,.85,.82,.74,.81,.89,.93,.92,.99,1.04,1.01,1.01][k]*s
 ctx.save();ctx.translate(x,y);ctx.rotate(angle)
 ctx.beginPath();ctx.ellipse(0,size*.35,size*.38,size*.111,0,0,tau);ctx.fillStyle='#160d3b75';ctx.fill()
 if(f.p){
  const u=.47+.03*Math.sin(live*5+f.id)
  circle(0,0,u*s,'#fff6b542')
  circle(0,0,(u-.055)*s,'#ffe4536b')
 }
 sprite(k,0,0,size,f.p==='col'?Math.PI/2:f.p==='rainbow'?live*.7:0)
 if(f.p&&f.k>=0){
  circle(.3*s,.28*s,.131*s,'#fff')
  circle(.3*s,.28*s,.102*s,hues[f.k])
 }
 ctx.restore()
}
function outline(i,c,width=.057,fill){
 roundRect(col(i)+.03,row(i)+.03,.94,.94,.21,fill,c,width)
}
function blast(f){
 if(reduced)return
 const pool=f.hit.slice(0,34)
 for(let i of pool)for(let k=0;k<4;k++){
  const theta=Math.random()*tau,s=.9+Math.random()*2.9
  flakes.push({x:X(i),y:Y(i),vx:s*Math.sin(theta),vy:s*Math.cos(theta)-1.5,c:k===2?'#fff':hues[f.old[i]?.k]||'#fff1d2',sz:.043+Math.random()*.06,age:0,life:.27+Math.random()*.29})
 }
 for(let i of f.freed)for(let k=0;k<6;k++){
  flakes.push({x:X(i),y:Y(i),vx:Math.random()*6-3,vy:-Math.random()*5,c:k%2?'#fff3c9':'#99f7ff',sz:.078,age:0,life:.5})
 }
}
function beam(x,y,r,angle){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle)
 const beam=ctx.createLinearGradient(0,-r,0,r)
 ;['#ff3e7300','#ff4187','#fffa87','#fff','#fffaa8','#ff8a45','#ff336600'].forEach((c,i)=>beam.addColorStop(i/6,c))
 ctx.fillStyle=beam;ctx.fillRect(-10,-r,20,r*2)
 ctx.restore()
}
function effects(f,v){
 for(const e of f.effects){
  const x=X(e.at),y=Y(e.at)
  ctx.save()
  ctx.globalAlpha=clamp(1.3-v*1.35)
  if(e.kind==='row'||e.kind==='col'){
   beam(x,y,.23+.08*Math.sin(v*Math.PI),e.kind==='col'?Math.PI/2:0)
  }else if(e.kind==='bee'){
   const t=ease(v)
   sprite(9,x+(X(e.to)-x)*t,y+(Y(e.to)-y)*t-Math.sin(v*Math.PI)*.68,.78,Math.sin(v*13)*.25)
  }else{
   const r=.1+ease(v)*(e.kind==='area'?(e.size||5)/2:5)
   ctx.lineWidth=.20*(1-v)+.02;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.strokeStyle='#fff9b2';ctx.stroke()
   const glow=ctx.createRadialGradient(x,y,0,x,y,r)
   glow.addColorStop(0,'#ffdea800');glow.addColorStop(.64,'#ffd85a4d');glow.addColorStop(1,e.kind==='area'?'#ff8b89d9':'#ab72ffcf')
   ctx.fillStyle=glow;ctx.fill()
  }
  ctx.restore()
 }
 if(!f.hit.length)return
 const id=f.hit[Math.floor(f.hit.length/2)]
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.font='.48px Lilita';ctx.lineWidth=.09
 const x=clamp(X(id),1.25,5.75),y=clamp(Y(id)-v*.61,.48,7.44)
 ctx.strokeStyle='#6a2441';ctx.fillStyle='#fffd9a'
 const txt='+'+num(f.gain)
 ctx.strokeText(txt,x,y);ctx.fillText(txt,x,y);ctx.restore()
}
function point(a,b){
 const s=(1+Math.sin(live*5))*.5
 outline(a,'#ffeb5f',.055+.027*s,'#ffed462e')
 if(a===b)return
 outline(b,'#fff5b4',.056,'#fff53e30')
 let x=X(a),y=Y(a),angle=Math.atan2(Y(b)-y,X(b)-x)
 ctx.save();ctx.translate(x,y);ctx.rotate(angle)
 ctx.translate(.39+.23*s,0)
 ctx.strokeStyle='#99324a';ctx.lineWidth=.083;ctx.lineJoin='round'
 let arr=new Path2D('M-.26 -.06 H0 V-.19 L.26 0 0 .19V.06H-.26Z')
 ctx.stroke(arr);ctx.fillStyle='#fff';ctx.fill(arr)
 ctx.restore()
}
function draw(){
 const px=canvas.width/N
 ctx.setTransform(px,0,0,px,0,0)
 const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#48296b');bg.addColorStop(1,'#231d49')
 ctx.fillStyle=bg;ctx.fillRect(0,0,N,H)
 const f=anim?.to||view,old=anim?.from,mode=anim?.type
 const v=anim?clamp(anim.elapsed/anim.d):1
 const [dx,dy]=directions[f.dir]
 const mask=mode==='pop'?old.layer:f.layer
 for(const i of g.open){
  const x=col(i),y=row(i)
  roundRect(x+.009,y+.009,.982,.982,.159,(x+y)%2?'#685695':'#554486','#a081c04f',.018)
  if((f.dir===0&&y===7||f.dir===1&&x===0||f.dir===2&&y===0||f.dir===3&&x===6)){
   ctx.save();ctx.translate(x+.5,y+.5);ctx.rotate(f.dir*Math.PI/2)
   ctx.fillStyle='#94faff';ctx.beginPath();ctx.moveTo(-.15,.403);ctx.lineTo(.15,.403);ctx.lineTo(0,.499);ctx.fill();ctx.restore()
  }
 }
 if(!mode){
  if(hold){
   for(let i of g.open)if(Math.abs(col(i)-col(focus))<=1&&Math.abs(row(i)-row(focus))<=1)outline(i,'#ffd657',.03,'#ffdb3d47')
  }
  if(keyboard)outline(focus,'white',.036)
  if(desire!==-1)outline(desire,'#fff35e',.058,'#fff36e3b')
 }
 for(const i of g.open){
  if(mask[i]===6){
   const out=mode==='pop'&&f.freed.includes(i)?1-ease(v):1
   if(out>0)sprite(6,X(i),Y(i),.91*out,i*.7)
  }else if(mask[i]===7)sprite(7,X(i),Y(i),.99)
 }
 let drag=null
 for(const i of g.open){
  const tile=mode==='pop'?old.tiles[i]:f.tiles[i]
  if(!tile)continue
  let x=X(i),y=Y(i),sz=1,angle=0
  if(mode==='intro'){
   const t=clamp((v-.031*col(i)-.03*row(i))/.59)
   y-=3.5*(1-ease(t))-.12*Math.sin(Math.PI*t)*t
   sz=ease(t)
  }else if(mode==='pop'&&f.hit.includes(i)){
   sz=1+.22*Math.sin(v*Math.PI*2)-curve(clamp((v-.15)/.73))
   angle=v*.43
  }else if(mode==='swap'||mode==='drop'||mode==='shuffle'){
   const j=anim.positions.get(tile.id)
   if(j!==i){
    const t=mode==='swap'?curve(v):clamp(v/.81)
    const amount=mode==='swap'?1-t:mode==='shuffle'?1-curve(t):1-t*t+.078*Math.sin(clamp((v-.81)/.19)*Math.PI)*-1
    const dist=anim.offsets[i]||1
    x+=amount*(j===undefined?-dx*dist:X(j)-x)
    y+=amount*(j===undefined?-dy*dist:Y(j)-y)
    if(j===undefined)sz=ease(t*2.35)
    if(mode==='swap')y-=.14*Math.sin(Math.PI*v)*(i===f.a?1:-1)
   }
  }else if(mode==='bad'&&(i===f.a||i===f.b)){
   let j=i===f.a?f.b:f.a
   if(neighbours(i,j)){x+=(X(j)-x)*Math.sin(v*Math.PI)*.44;y+=(Y(j)-y)*Math.sin(v*Math.PI)*.44}
   else x+=.063*Math.sin(tau*v*2)
  }else if(!mode&&desire===i){sz=1.09;y-=.018+Math.sin(live*6)*.034}
  if(!mode&&hand?.i===i&&g.free(i)&&!hold){
   drag=[tile,x+hand.dx,y+hand.dy,1.08];continue
  }
  drawTile(tile,x,y,sz,angle)
  if(mask[i]===7){
   ctx.save();ctx.globalAlpha=(mode==='pop'&&f.freed.includes(i)?1-v:1)*.44
   sprite(7,x,y,.99);ctx.restore()
  }
 }
 if(drag)drawTile(...drag)
 if(mode==='pop'){
  effects(f,v)
  if(v>.44)for(const i of f.planted)drawTile(f.tiles[i],X(i),Y(i),1.13*ease((v-.44)/.56))
 }
 if(mode==='drop')for(const e of f.exits){
  const j=anim.positions.get(e.tile.id)
  if(j===undefined)continue
  const t=curve(v)
  drawTile(e.tile,X(j)+(X(e.to)+dx-X(j))*t,Y(j)+(Y(e.to)+dy-Y(j))*t,1+.13*Math.sin(tau*t))
 }
 if(mode==='turn'){
  ctx.save();ctx.globalAlpha=.73*Math.sin(v*Math.PI)
  ctx.translate(N*.5,H*.5);ctx.rotate(f.dir*Math.PI/2-(g.flow===1?1:-1)*Math.PI/2*(1-ease(v)))
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   ctx.beginPath();ctx.moveTo(i*2-.48,j*2-.54+v);ctx.lineTo(i*2,j*2-.22+v);ctx.lineTo(i*2+.48,j*2-.54+v)
   ctx.lineWidth=.17;ctx.strokeStyle='#91ffff';ctx.stroke()
  }
  ctx.restore()
 }
 for(let b of flakes){
  ctx.save();ctx.globalAlpha=clamp(1-b.age/b.life);ctx.translate(b.x+b.age*b.vx,b.y+b.age*b.vy+5*b.age*b.age)
  ctx.rotate(b.age*14);ctx.fillStyle=b.c;ctx.fillRect(-b.sz/2,-b.sz,b.sz,2*b.sz);ctx.restore()
 }
 if(!mode&&!hand&&desire===-1){
  if(ask)point(ask[0],ask[1])
  else if(g.level===1&&!g.used&&!hold)point(24,25)
  else if(live-activity>6&&!hold){
   if(!lastHint)lastHint=g.actions().find(a=>a[0]!==a[1])||g.actions()[0]
   if(lastHint&&!lastHint[2])point(...lastHint)
  }
 }
 changed=false
}
function nextFrame(){
 if(!queue.length){
  anim=null;locked=false;activity=live;canvas.setAttribute('aria-busy','false')
  view=g.state();refresh()
  if(g.done)finish()
  return
 }
 const f=queue.shift(),from=view
 const d={swap:.17,drop:.29,pop:.32,shuffle:.48,turn:.49}[f.type]
 anim={from,to:f,elapsed:0,type:f.type,d:(reduced?.35:1)*(f.combo>2?d*.69:d),positions:new Map(),offsets:{}}
 from.tiles.forEach((v,i)=>{if(v)anim.positions.set(v.id,i)})
 if(f.type==='drop'){
  for(const lane of g.lanes[f.dir]){
   let segment=[]
   function offset(){
    let n=segment.filter(i=>!anim.positions.has(f.tiles[i]?.id)).length
    for(const i of segment)anim.offsets[i]=n
    segment=[]
   }
   for(const i of lane)if(f.layer[i])offset();else segment.push(i)
   offset()
  }
 }
 view=f
 if(f.type==='pop'){
  audio.sound('pop',f.combo)
  if(f.effects.length)audio.sound('power')
  blast(f)
  if(f.effects.length||f.combo>=2)actorAt=clock
  if(f.combo>=3||f.effects.length>=2){
   audio.say(lang==='pl'?'46':'06')
   if(f.combo===3||f.effects.length>=4)shout(f.combo>=3?t('Seria ×','Chain ×')+f.combo:t('Ale moc!','Power up!'),true)
  }
 }else if(f.type==='turn')audio.sound('turn')
 else if(f.type==='shuffle')shout(t('Mieszamy!','Shuffling!'),true)
 refresh()
}
function frame(now){
 const delta=Math.min(.06,(now-stamp)/1000);stamp=now
 const freeze=blocked()
 audio.tick(freeze||!!modal&&['pause','help','reset','leave','wind'].includes(modal))
 if(freeze)hand=null
 if(!freeze&&!modal&&ready){
  clock+=delta
  robot()
  if(phase==='play'){
   live+=delta
   flakes=flakes.filter(b=>(b.age+=delta)<b.life)
   if(anim){
    anim.elapsed+=delta
    if(anim.elapsed>=anim.d)nextFrame()
   }
   if(changed||anim||flakes.length||hand||(live-lastPaint>=.044&&(desire!==-1||ask||live-activity>6||!g.used||view.tiles.some(f=>f?.p)))){draw();lastPaint=live}
  }
 }
 requestAnimationFrame(frame)
}



function canMove(){
 return ready&&!blocked()&&!modal&&phase==='play'&&!locked&&!anim&&g&&!g.done
}
function move(a,b,mode=0){
 if(!canMove())return
 hand=null;desire=-1;ask=null;hold=false;activity=live;lastHint=null
 canvas.setAttribute('aria-busy','true')
 queue=g.frames(a,b,mode)
 if(!queue.length){
  audio.sound('bad')
  anim={type:'bad',from:view,to:{...view,a,b},elapsed:0,d:.24};refresh()
  return
 }
 step++;focus=b;locked=true;nextFrame()
}
function tap(i){
 if(!canMove())return
 activity=live
 if(hold){if(g.open.includes(i))move(i,i,1);return}
 if(!g.free(i)){
  desire=-1;audio.sound('bad');changed=true
  if(g.layer[i]||g.board[i]?.k<0)shout(hintForTile(i))
  return
 }
 if(desire!==-1){
  if(desire===i&&!g.board[i].p){desire=-1;changed=true;return}
  if(neighbours(desire,i)||desire===i){move(desire,i);return}
 }
 audio.sound('tap');desire=i;changed=true
}
function hintForTile(i){
 return g.layer[i]===7?t('Połącz obok lodu','Match beside ice'):g.layer[i]===6?t('Połącz obok ciastka','Match beside a cookie'):t('Zsuń ją z wiatrem','Follow the wind')
}
function coords(e){
 let r=canvas.getBoundingClientRect()
 return [(e.clientX-r.left)*N/r.width,(e.clientY-r.top)*H/r.height]
}
document.addEventListener('pointerdown',()=>{keyboard=false},{capture:true})
canvas.addEventListener('pointerdown',e=>{
 if(!canMove()||hand||e.button!==0)return
 e.preventDefault();audio.init();activity=live
 const [x,y]=coords(e)
 const i=Math.floor(x)+N*Math.floor(y)
 if(x<0||x>=N||y<0||y>=H)return
 focus=i;hand={id:e.pointerId,x,y,i,dx:0,dy:0}
 try{canvas.setPointerCapture(e.pointerId)}catch{}
})
canvas.addEventListener('pointermove',e=>{
 if(e.pointerId!==hand?.id||!canMove())return
 const [x,y]=coords(e),dx=x-hand.x,dy=y-hand.y
 hand.dx=Math.abs(dx)>Math.abs(dy)?clamp(dx,-.86,.86):0
 hand.dy=hand.dx===0?clamp(dy,-.86,.86):0
})
canvas.addEventListener('pointerup',e=>{
 if(hand?.id!==e.pointerId)return
 const {x,y,i}=hand;hand=null;changed=true
 if(!canMove())return
 const [ex,ey]=coords(e),dx=ex-x,dy=ey-y
 if(!hold&&Math.hypot(dx,dy)>.29){
  const j=i+(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):Math.sign(dy)*N)
  if(j>=0&&j<N*H&&neighbours(i,j))move(i,j)
  else desire=-1
 }else tap(i)
})
for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{if(hand?.id===e.pointerId){hand=null;changed=true}})
canvas.addEventListener('contextmenu',e=>e.preventDefault())
document.addEventListener('keydown',e=>{
 if(!ready||blocked()||e.altKey||e.ctrlKey||e.metaKey)return
 keyboard=true
 if(e.key==='Escape'){
  e.preventDefault()
  if(modal)close()
  else if(phase==='play'){
   if(hold||desire!==-1||ask){hold=false;desire=-1;ask=null;refresh()}
   else action('pause')
  }
  return
 }
 if(modal){
  if(e.key==='Tab'){
   const els=Array.from($('paper').querySelectorAll('button,input')),pos=els.indexOf(document.activeElement)
   e.preventDefault();els[(pos+(e.shiftKey?-1:1)+els.length)%els.length].focus()
  }
  return
 }
 if(e.target.closest('button')&&(e.key===' '||e.key==='Enter'))return
 if(phase==='map'){
  if(e.key==='Enter'||e.key===' '){e.preventDefault();action('start')}
  else if(['ArrowUp','ArrowDown'].includes(e.key)&&!challenge){
   e.preventDefault()
   picked=clamp(picked+(e.key==='ArrowUp'?1:-1),1,first())
   drawMap()
  }
  return
 }
 if(phase!=='play')return
 if(e.key==='p'||e.key==='P'){action('pause');return}
 if(!canMove())return
 let dir={ArrowUp:-N,ArrowDown:N,ArrowRight:1,ArrowLeft:-1}[e.key]
 if(dir){
  e.preventDefault();canvas.focus({preventScroll:true})
  const j=focus+dir
  if(j>=0&&j<N*H&&neighbours(j,focus)){
   if(e.shiftKey)move(focus,j)
   else focus=j
  }
  activity=live;changed=true
  const tile=g.board[focus]
  $('status').textContent=(row(focus)+1)+', '+(col(focus)+1)+' · '+(g.layer[focus]?names()[g.layer[focus]]:tile?names()[tile.k<0?8:tile.k]:'')
 }else if(e.key===' '||e.key==='Enter'){
  e.preventDefault()
  if(!e.repeat){audio.init();tap(focus)}
 }else if(e.key.toLowerCase()==='h')action('hint')
 else if(e.key.toLowerCase()==='b')action('boost')
})
function visibility(){
 if(document.hidden){hand=null;audio.tick(true)}
 stamp=performance.now()
}
document.addEventListener('visibilitychange',visibility)
window.addEventListener('pagehide',()=>audio.tick(true))
language();dust()
Promise.all(['edek','sweets','power'].map(k=>new Promise((resolve,reject)=>{
 const a=images[k]=new Image()
 a.onload=resolve;a.onerror=reject;a.src='assets/'+k+'.webp'
}))).then(()=>{
 ready=true;map();$('load').hidden=true
 requestAnimationFrame(frame)
}).catch(()=>{
 $('load').innerHTML=btn('retry',t('Odśwież grę','Reload game'),'btn pink')
 $('load').onclick=()=>location.reload()
})
})()


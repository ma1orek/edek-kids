(()=>{
'use strict'
if(window.EdekWorld)return
const data=/*CATALOG*/[["mega-magnes", "Mega Magnes", "Akcja", "pkt", 12000, "#59baff", "Zbieraj metal samodzielnie lub w duecie i zbuduj rakietę!", "🧲"]],games=Object.fromEntries(data.map(([id,title,category,unit,goal,accent,intro,item])=>[id,{id,title,category,unit,goal,accent,intro,item,art:'./cover.webp'}]))
const slug='mega-magnes',game=games[slug],classic=false,storage='mega-magnes.world.v1'
const random=n=>Math.floor(Math.random()*n),key=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('')
const first='Zwinny Bystry Wesoły Złoty Sprytny Kosmiczny Turbo Odważny Leśny Szybki'.split(' ')
const last='Lis Jeż Ryś Smok Tygrys Kot Sokół Delfin Miś Królik'.split(' ')
const alias=n=>first[n%10]+' '+last[Math.floor(n/10)%10]+' '+String(Math.floor(n/100)).padStart(4,'0')
const skins=[['Błękit','#46ebff',0],['Mango','#ffbd27',60],['Mięta','#5dfba3',90],['Malina','#ff5e8a',125],['Galaktyka','#c997ff',180],['Perła','#fcffec',250]]
const faces=['🤖','🦊','🐸','🦖','🐼','🦄','🐋','🪿','🚀']
function read(){try{return JSON.parse(localStorage.getItem(storage))}catch{}}
let p=read()||{id:key(),nick:random(1000000),avatar:0,coins:0,best:{},rounds:0,stars:[],skin:0,own:[0],shelf:[],fav:[],daily:{},joined:false,records:{}}
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Warsaw'}).format(Date.now())
const today=()=>data[((Date.parse(day())-Date.parse('2026-12-13'))/86400000%data.length+data.length)%data.length][0]
const fmt=n=>n.toLocaleString('pl-PL'),esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const unit=(id,n)=>id==='dziki-do-lasu'?n===1?'dzik':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'dziki':'dzików':games[id].unit
const result=(id,n)=>fmt(n)+' '+unit(id,n)
const stats=()=>Object.entries(p.best).reduce((s,[id,n])=>s+(games[id]?Math.min(1000,Math.round(1000*Math.sqrt(n/games[id].goal))):0),0)
let saved=true,active=false,done=false,lastResult,sessionAt=0,mini,modal,shadow,view,tab,mode,target,timer,toast,stage=0
let scope='week',board=game?slug:'all'
const local=true
function save(){
 try{localStorage.setItem(storage,JSON.stringify(p))}catch{saved=false}
 document.documentElement.style.setProperty('--ew-color',skins[p.skin][1])
 window.dispatchEvent(new CustomEvent('edek:profile',{detail:{color:skins[p.skin][1],avatar:p.avatar}}))
}
function dataForUI(){return {alias:alias(p.nick),avatar:faces[p.avatar],coins:p.coins,best:{...p.best},fav:[...p.fav],color:skins[p.skin][1],joined:p.joined,stars:p.stars.length,points:stats(),daily:p.daily[day()]||false}}
addEventListener('storage',e=>{if(e.key===storage&&e.newValue){p=read()||p;window.dispatchEvent(new Event('edek:profile'))}})
if(!read())save()
window.addEventListener('pageshow',()=>{p=read()||p;window.dispatchEvent(new Event('edek:profile'))})
function fav(id){if(!games[id])return;p.fav=p.fav.includes(id)?p.fav.filter(f=>f!==id):p.fav.concat(id);save()}
let captures=[],lastCapture=0,canvas,raf=window.requestAnimationFrame.bind(window)
function capture(t){
 if(t-lastCapture<115||document.hidden||!active||!captureEnabled)return
 lastCapture=t
 if(!canvas?.isConnected||!canvas.width||canvas.clientWidth<120){
  canvas=Array.from(document.querySelectorAll('canvas')).filter(x=>x.offsetWidth>150&&x.offsetHeight>120).sort((a,b)=>b.clientWidth*b.clientHeight-a.clientWidth*a.clientHeight)[0]
 }
 if(!canvas?.width)return
 try{
  const c=captures.length>=40?captures.shift():document.createElement('canvas')
  const k=Math.min(480/canvas.width,480/canvas.height,1)
  c.width=Math.floor(canvas.width*k);c.height=Math.floor(canvas.height*k)
  c.getContext('2d').drawImage(canvas,0,0,c.width,c.height)
  captures.push(c)
 }catch{captureEnabled=false;captures=[]}
}
let captureEnabled=p.clips!==false
if(game&&!classic)window.requestAnimationFrame=fn=>raf(t=>{fn(t);if(active)capture(t)})
function start(){
 if(!game)return
 active=true;done=false;sessionAt=performance.now();lastResult=null;captures=[];canvas=null
 if(modal?.open)modal.close()
 if(mini)mini.hidden=true
}
function finish(input){
 if(!game||done||!Number.isFinite(input?.score))return
 active=false;done=true
 let n=Math.max(0,Math.min(1e12,Math.floor(input.score))),best=n>(p.best[slug]||0)
 const valid=n>0,bonus=valid&&today()===slug&&!p.daily[day()]
 const reward=valid?(best?15:5)+(bonus?40:0):0
 if(bonus)p.daily={[day()]:slug}
 if(best)p.best[slug]=n
 if(valid){
  const k=stampLocal(),scores=p.weekBest?.[k]||{}
  scores[slug]=Math.max(n,scores[slug]||0);p.weekBest={[k]:scores}
 }
 if(valid&&!p.stars.includes(slug)){p.stars.push(slug);if(p.shelf.length<4)p.shelf.push(slug)}
 p.rounds++;p.coins+=reward
 lastResult={id:slug,n,detail:String(input.detail||'').slice(0,80),best,reward,bonus,at:Date.now()}
 if(valid)p.records[slug]=lastResult
 save()

 if(mini){
  mini.hidden=false
  mini.innerHTML=reward?'+'+reward+' 🪙 · Liga':'🏆 Liga'
  clearTimeout(timer);timer=setTimeout(()=>{if(!mini.hidden)mini.innerHTML='🏆 Liga'},5500)
 }
 if(!classic&&valid&&target!=null)notify(n>target?'Wyzwanie wygrane!':n===target?'Remis!':'Do rekordu brakuje '+fmt(target-n)+'.')
 return {best,reward,bonus}
}
function notify(text){
 if(!toast)return
 toast.textContent=text;toast.hidden=false;clearTimeout(toast.hide)
 toast.hide=setTimeout(()=>toast.hidden=true,4200)
}
const icons={x:'M6 6l12 12M6 18 18 6',trophy:'M7 3h10v7a5 5 0 0 1-10 0ZM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 3v6m-5 0h10',person:'M4 21a8 7 0 1 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',home:'m3 11 9-8 9 8V21H3ZM9 21v-7h6v7',share:'M12 16V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2',game:'M7 6H17Q21 6 22 17T16 16H8Q1 23 2 17T7 6ZM6 11H10M8 9V13M16 12h.2M18 10h.2'}
const icon=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[i]}"/></svg>`

function mount(){
 if(shadow)return
 const host=document.createElement('div')
 host.id='edek-world-ui'
 shadow=host.attachShadow({mode:'open'})
 shadow.innerHTML=`<link rel="stylesheet" href="./profile.css"><style>[hidden]{display:none!important}</style>
 <button class="mini" id="mini" aria-label="Profil i liga" hidden>🏆 Liga</button><div class="toast" hidden></div>
 <dialog aria-label="Edek World"><section><header><a href="/gry/" aria-label="Wszystkie gry"><img src="/img/edek-kids.svg" alt="Edek Kids"></a><strong id="bank"></strong><button class="cross" aria-label="Zamknij" data-act="close">${icon('x')}</button></header>
 <nav>${[['league','Liga','trophy'],['profile','Profil','person'],['room','Pokój','home'],['share','Wynik','share']].map(([id,label,i])=>`<button data-tab="${id}">${icon(i)}${label}</button>`).join('')}</nav>
 <main></main><footer><a href="/gry/">${icon('game')} Wróć do gier</a><small></small></footer></section></dialog>`
 document.body.append(host)
 modal=shadow.querySelector('dialog');view=shadow.querySelector('main');mini=shadow.querySelector('.mini');toast=shadow.querySelector('.toast')
 mini.onclick=()=>open(lastResult&&!classic?'share':'league')
 if(game&&!active&&classic)mini.hidden=false
 modal.onclick=e=>{
  if(e.target===modal){modal.close();return}
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(d.tab)return open(d.tab)
  if(d.act==='close')return modal.close()
  if(d.act==='edit')return open('profile')
  if(d.act==='roll'){p.nick=random(1e6)}
  else if(d.act==='save'){
   const f=new FormData(view.querySelector('form'))
   p.nick=+f.get('first')+10*+f.get('last')+100*(Math.floor(p.nick/100))
   p.avatar=+f.get('avatar')
  }
  else if(d.act==='clips'){captureEnabled=p.clips=!captureEnabled;captures=[]}
  else if(d.act==='equip'){
   const i=+d.i
   if(!p.own.includes(i)){
    if(p.coins<skins[i][2])return
    p.coins-=skins[i][2];p.own.push(i)
   }
   p.skin=i
  }
  else if(d.act==='shelf'){
   if(p.shelf.includes(d.id))p.shelf=p.shelf.filter(x=>x!==d.id)
   else if(p.shelf.length<4)p.shelf.push(d.id)
   else{view.querySelector('#hint').textContent='Zdejmij jedną pamiątkę, aby zrobić miejsce.';return}
  }
  else return
  const scroll=view.scrollTop
  save();open(tab);view.scrollTop=scroll
  if(d.act==='save')view.querySelector('.saved').textContent='Zapisano!'
 }
 modal.onclose=()=>{stage++;view.replaceChildren();if(!active&&game&&mini)mini.hidden=false}
 if(game&&!classic){
  const m=/^#pojedynek=(\d{1,13})$/.exec(location.hash)
  if(m){target=+m[1];notify('Wyzwanie • pobij '+result(slug,target)+'!')}
 }

 for(const k of ['keyup','keydown','keypress'])window.addEventListener(k,e=>{if(modal?.open){e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();modal.close()}}},true)
}
function open(which='league'){
 if(!document.body)return
 mount()
 if(!modal.open)modal.showModal()
 tab=['profile','room','share','league'].includes(which)?which:'league'
 stage++
 mini.hidden=true
 shadow.querySelector('#bank').textContent=fmt(p.coins)+' 🪙'
 shadow.querySelector('footer small').textContent=!saved?'Brak zapisu w przeglądarce':alias(p.nick)
 for(const b of shadow.querySelectorAll('[data-tab]'))b.classList.toggle('on',b.dataset.tab===tab)
 view.scrollTop=0
 if(tab==='profile')profile()
 if(tab==='room')room()
 if(tab==='league')league()
 if(tab==='share')sharePane()
}
function opts(arr,idx){return arr.map((label,i)=>`<option value="${i}" ${i===idx?'selected':''}>${label}</option>`).join('')}
function profile(){
 view.innerHTML=`<div class="id"><span class="avatar" style="--c:${skins[p.skin][1]}">${faces[p.avatar]}</span><div><h2>${alias(p.nick)}</h2><p>${fmt(stats())} pkt ligi • ${p.stars.length} z ${data.length} pamiątek</p></div></div>
 <form onsubmit="return false"><label>Avatar<select name="avatar">${opts(faces,p.avatar)}</select></label><label>Nick<select name="first">${opts(first,p.nick%10)}</select></label><label>Postać<select name="last">${opts(last,Math.floor(p.nick/10)%10)}</select></label></form>
 <div class="line"><button data-act="roll">Losuj nick</button><button data-act="save" class="yellow saved">Zapisz profil</button></div>
 <p>Ten profil jest zapisany na tym urządzeniu. Nie podawaj imienia ani danych osobowych.</p>
 <h3>Garaż • kolor LED</h3><div class="skins">${skins.map(([name,color,price],i)=>`<button style="--c:${color}" class="${i===p.skin?'active':''}" data-act="equip" data-i="${i}" ${!p.own.includes(i)&&price>p.coins?'disabled':''}><b></b>${name}<small>${i===p.skin?'Wybrany':p.own.includes(i)?'Wybierz':price+' 🪙'}</small></button>`).join('')}</div>
 <h3>Dzisiejsza misja</h3><a class="daily" href="./index.html"><img src="${games[today()].art}" alt=""><span>${games[today()].title}<small>${p.daily[day()]?'Ukończono • +40 🪙':'Zdobądź dodatni wynik • +40 🪙'}</small></span><b>›</b></a><p>Za rekord otrzymasz 15 monet. Każdy kolejny dodatni wynik daje 5. Monety służą tylko do zabawy.</p>
 <button data-act="clips">Powtórki z gry • ${captureEnabled?'włączone':'wyłączone'}</button><p>W nowych grach ostatnie sekundy z planszy są przechowywane w pamięci na tym urządzeniu. Udostępniasz je samodzielnie.</p>`
}
function room(){
 view.innerHTML=`<h2>Pokój Edka</h2><div class="room" style="--c:${skins[p.skin][1]}"><div class="stars"></div><div class="shelf">${[0,1,2,3].map(i=>p.shelf[i]?`<button data-act="shelf" data-id="${p.shelf[i]}" title="Zdejmij • ${games[p.shelf[i]].title}">${games[p.shelf[i]].item}</button>`:'<span>+</span>').join('')}</div><img src="./pad.webp" alt="Edek z kontrolerem"><b>${alias(p.nick)}</b></div>
 <p id="hint">Zdobądź pierwszy dodatni wynik w grze, by odblokować pamiątkę. Kliknij ją, aby postawić na półce lub zdjąć.</p>
 <div class="items">${data.map(([id,n])=>`<${p.stars.includes(id)?'button':'a'} ${p.stars.includes(id)?'data-act="shelf" data-id="'+id+'"':'href="./index.html"'} class="${p.shelf.includes(id)?'active':''}"><span>${games[id].item}</span>${n}<small>${p.shelf.includes(id)?'Na półce':p.stars.includes(id)?'Ustaw':'+ Zagraj'}</small></${p.stars.includes(id)?'button':'a'}>`).join('')}</div>`
}
function choose(options,value){return options.map(id=>`<option value="${id}" ${value===id?'selected':''}>${games[id]?.title||'Wszystkie gry'}</option>`).join('')}
function offlineBoard(){
 const current=stampLocal(),weekOnly=scope==='week'
 const best=weekOnly?p.weekBest?.[current]||{}:p.best
 const list=Object.entries(best).filter(([id,n])=>n>0&&games[id]&&(board==='all'||board===id)).map(([id,n])=>({id,n,pts:Math.min(1000,Math.round(1000*Math.sqrt(n/games[id].goal)))})).sort((a,b)=>b.pts-a.pts)
 view.innerHTML='<h2>Moja liga</h2><p>Rekordy na tym urządzeniu. Graj bez połączenia z internetem.</p>'+
 '<div class="line"><select id="board" aria-label="Wybierz grę">'+choose(['all',...Object.keys(games)],board)+'</select><select id="scope" aria-label="Okres"><option value="week">Ten tydzień</option><option value="all" '+(scope==='all'?'selected':'')+'>Od początku</option></select></div>'+
 '<h3>'+fmt(list.reduce((a,r)=>a+r.pts,0))+' pkt ligi</h3>'+
 '<div id="rows">'+(list.map((r,i)=>'<div class="score"><b>'+(i+1)+'.</b><span>'+games[r.id].title+'<br><small>'+result(r.id,r.n)+'</small></span><strong>'+r.pts+' pkt</strong></div>').join('')||'<p>Ukończ grę z dodatnim wynikiem, aby ustanowić rekord.</p>')+'</div><p>Każda gra daje do 1000 pkt. Tydzień zaczyna się w poniedziałek.</p>'
 view.querySelector('#board').onchange=e=>{board=e.target.value;open('league')}
 view.querySelector('#scope').onchange=e=>{scope=e.target.value;open('league')}
}
function stampLocal(){
 const d=new Date(day());d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10)
}

function league(){return offlineBoard()}
function art(path){return new Promise(resolve=>{const img=new Image;img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=path})}
function draw(c,entry,img,logo,t=0){
 const g=c.getContext('2d'),meta=games[entry.id],w=c.width,h=c.height
 const gradient=g.createLinearGradient(0,0,w,h)
 gradient.addColorStop(0,'#1d2162');gradient.addColorStop(1,'#0d1034');g.fillStyle=gradient;g.fillRect(0,0,w,h)
 if(img){
  const k=Math.max(w/img.width,h*.68/img.height)*(1+.035*t)
  g.drawImage(img,(w-img.width*k)/2,(h*.68-img.height*k)/2,img.width*k,img.height*k)
 }
 const shade=g.createLinearGradient(0,0,0,h)
 shade.addColorStop(0,'#08082777');shade.addColorStop(.31,'#15133b06');shade.addColorStop(.68,'#111239');shade.addColorStop(1,'#17144a');g.fillStyle=shade;g.fillRect(0,0,w,h)
 if(logo){g.shadowColor='#fff';g.shadowBlur=5;g.drawImage(logo,36,35,162,162*logo.height/logo.width);g.shadowBlur=0}
 const txt=(v,y,size,color)=>{
  g.fillStyle=color;g.textAlign='center';g.font='900 italic '+size+'px "EdekDisplay",Arial,sans-serif'
  g.shadowColor='#080c2a';g.shadowOffsetY=6;g.fillText(v,w/2,y,w-64);g.shadowOffsetY=0
 }
 txt(meta.title.toUpperCase(),786,68,'white')
 txt(result(entry.id,entry.n),917,102,'#ffde42')
 txt('POBIJ MÓJ WYNIK!',1042,47,meta.accent)
 txt('edek.kids',1190,56,'white')
}
function usable(c){
 try{
  const x=document.createElement('canvas');x.width=x.height=8
  const g=x.getContext('2d');g.drawImage(c,0,0,8,8)
  const d=g.getImageData(0,0,8,8).data
  return d.some((v,i)=>i%4!==3&&v>25)
 }catch{return false}
}
function saveAs(file){if(window.nativeShare)return window.nativeShare({files:[file]});
 const a=document.createElement('a');a.download=file.name;a.href=URL.createObjectURL(file)
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function sharePane(){
 const rev=stage
 const entries=Object.values(p.records).sort((a,b)=>b.at-a.at)
 const entry=lastResult||p.records[slug]||entries[0]
 if(!entry){view.innerHTML='<h2>Twój wynik</h2><p>Rozegraj rundę i wróć po kartę z wynikiem.</p><a class="yellow" href="/gry/">Wybierz grę</a>';return}
 const meta=games[entry.id],title=meta.title+' • '+result(entry.id,entry.n)
 const old=false
 const url='https://edek.kids/gry/'+entry.id+'/#'+(old?'wyzwanie='+entry.n+'-'+(parseInt(entry.detail,10)||0):'pojedynek='+entry.n)
 view.innerHTML=`<h2>${entry.best?'Nowy rekord!':'Twój wynik'}</h2><div class="clip"><canvas width="720" height="1280"></canvas><div><h3>${esc(title)}</h3><p>${esc(entry.detail)}</p><p>${entry.reward?'+'+entry.reward+' 🪙 '+(entry.bonus?' • Misja ukończona':''):''}</p>
 <button class="yellow" id="image" disabled>Zapisz kartę</button><button id="movie" hidden>Stwórz rolkę</button><button id="link" ${local?'hidden':''}>Kopiuj wyzwanie</button><button id="native" hidden>${icon('share')} Udostępnij</button><p id="msg"></p></div></div><p>${local?'Poproś dorosłego o pomoc w udostępnieniu karty.':'Wynik jest udostępniany bez nicku.'}</p>`
 const c=view.querySelector('canvas'),button=id=>view.querySelector('#'+id),msg=button('msg')
 const [img,logo]=await Promise.all([art(meta.art),art('/img/edek-kids.svg')])
 if(rev!==stage)return
 draw(c,entry,img,logo)
 const png=await new Promise(r=>c.toBlob(r))
 if(rev!==stage||!png)return
 const file=new File([png],'Edek-'+entry.id+'.png',{type:'image/png'})
 function native(f){
  const b=button('native')
  if(!navigator.canShare?.({files:[f]}))return
  b.hidden=false;b.onclick=async()=>{
   try{await navigator.share({title,text:title+'. Pobij mój wynik!',files:[f],...(!local?{url}:{})})}
   catch(e){if(e.name!=='AbortError')msg.textContent='Spróbuj zapisać plik.'}
  }
 }

 button('image').textContent='Udostępnij kartę';button('image').disabled=false
 button('image').onclick=()=>saveAs(file)
 button('link').onclick=async()=>{try{await navigator.clipboard.writeText(url);msg.textContent='Link skopiowany.'}catch{msg.textContent=url}}
 const mime=['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(t=>window.MediaRecorder?.isTypeSupported(t))
 if(!mime||!c.captureStream)return
 const movie=button('movie')
 const frames=lastResult===entry?captures.filter(usable):[]
 movie.hidden=false;movie.textContent=frames.length>=5?'Rolka z gry':'Ruchoma karta'
 movie.onclick=async()=>{
  movie.disabled=true
  let stream,rec,ctx
  try{
   stream=c.captureStream(24)
   if(window.AudioContext){
    try{
     ctx=new AudioContext({sampleRate:44100})
     await ctx.resume()
     const dest=ctx.createMediaStreamDestination()
     const mix=ctx.createDynamicsCompressor();mix.connect(dest)
     const osc=(f,t,d,v,w='sine',bend)=>{
      const o=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+.035+t
      o.type=w;o.frequency.setValueAtTime(f,start)
      if(bend)o.frequency.exponentialRampToValueAtTime(bend,start+d*.72)
      gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(v,start+.009)
      gain.gain.exponentialRampToValueAtTime(.0001,start+d)
      o.connect(gain);gain.connect(mix);o.start(start);o.stop(start+d+.02)
     }
     for(let i=0;i<24;i++){
      const t=i*.2
      if(i%2===0)osc(178,t,.22,.52,'sine',43)
      if(i%4===2){osc(205,t,.115,.15,'triangle',138);osc(3445,t,.048,.048,'square',2443)}
      osc(6580,t+.09,.035,.025,'triangle',5500)
      osc([73.42,73.42,110,98,87.31,87.31,130.81,110,98,98,146.83,130.81][i%12],t,.22,.2,'triangle')
      const note=[587,0,880,0,698,0,523,659,784,880,0,0,587,0,880,988,1047,880,784,659,587,880,1175,0][i]
      if(note)osc(note,t,.35,.105,'triangle')
     }
     dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t))
    }catch{}
   }
   rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3800000})
   const chunks=[]
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   const done=new Promise((ok,no)=>{rec.onstop=ok;rec.onerror=no})
   rec.start(300)
   const start=performance.now()
   while(true){
    const t=Math.min(1,(performance.now()-start)/5000)
    if(stage!==rev||document.hidden){rec.stop();return}
    const frame=frames.length>=5?frames[Math.min(frames.length-1,Math.floor(t*1.22*frames.length))]:img
    draw(c,entry,frame,logo,t)
    movie.textContent='Tworzę… '+Math.round(t*100)+'%'
    if(t>=1)break
    await new Promise(r=>setTimeout(r,40))
   }
   rec.stop();await done
   const mp4=mime.startsWith('video/mp4')
   const video=new File(chunks,'Edek-'+entry.id+(mp4?'.mp4':'.webm'),{type:mp4?'video/mp4':'video/webm'})
   if(video.size<3000)throw Error()
   movie.textContent='Udostępnij film';movie.onclick=()=>saveAs(video)
  }catch{movie.textContent='Spróbuj jeszcze raz';msg.textContent='Tworzenie filmu nie powiodło się.'}
  finally{ctx?.close().catch(()=>{});stream?.getTracks().forEach(t=>t.stop());movie.disabled=false}
 }
}
window.EdekWorld={games,open,start,finish,share:()=>open('share'),fav,icon,today,unit,result,get isOpen(){return !!modal?.open},get profile(){return dataForUI()},get color(){return skins[p.skin][1]}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount()
})()

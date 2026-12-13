// Karta wyniku dla trzech gier Edek Kids. Dane pochodzą wyłącznie z zakończonej gry.
// Link do wyzwania nie jest zgłoszeniem do rankingu. Bez nicku, biletu, profilu i historii ruchów.
(() => {
'use strict'
const slug=location.pathname.split('/')[2]
const games={
 'turbo-deska':{name:(window.__edekEnglish?"Turbo Board":"Turbo Deska"),photo:'podglad.jpg',clip:'jazda',colors:['#39168b','#006bca','#0d1149'],accent:'#55eeff'},
 'dziki-do-lasu':{name:(window.__edekEnglish?"Back to the Woods!":"Dziki do lasu!"),photo:'podglad.jpg',clip:'dziki',colors:['#006556','#0782a7','#0d2248'],accent:'#72ffcb'},
 'farma-edka':{name:(window.__edekEnglish?"Edek’s Farm":"Farma Edka"),photo:'plony.jpg',clip:'farma',colors:['#7137bd','#cc5485','#44216d'],accent:'#ffcf73'}
}
if(!Object.hasOwn(games,slug))return
const game=games[slug],farm=slug==='farma-edka',boars=slug==='dziki-do-lasu'
const id=name=>document.getElementById(name),el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls})
const num=idName=>Number((id(idName)?.textContent||'').replace(/\D/g,'')||0)
const fmt=n=>n.toLocaleString((window.__edekEnglish?"en-GB":"pl-PL"))
const boarLabel=n=>n===1?(window.__edekEnglish?"boar":"dzik"):n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?(window.__edekEnglish?"boars":"dziki"):(window.__edekEnglish?"boars":"dzików")
function current(){
 if(farm)return [num(id('amount')?'amount':'score'),num('level')]
 if(boars)return [num('saved'),num('walked')]
 return [num('summary'),Number((id('result').textContent.split('m')[0]).replace(/\D/g,''))]
}
function describe([n,m]){
 const result=fmt(n)+' '+(boars?boarLabel(n):(window.__edekEnglish?"pts":"pkt"))
 const detail=farm?(m?(window.__edekEnglish?"Level ":"Poziom ")+fmt(m):(window.__edekEnglish?"Farm Cup":"Puchar Farmy")):fmt(m)+' m'
 const text=game.name+' • '+result+' • '+detail+(window.__edekEnglish?". Beat my score!":". Pobij mój wynik!")
 const url='https://edek.kids/gry/'+slug+'/#wyzwanie='+n+'-'+m
 return {n,m,result,detail,text,url}
}
const ico={
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',
 down:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 play:'<path d="M7 4v16l13-8Z" fill="currentColor"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 16V4a1 1 0 0 1 1-1h10"/>'
}
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ico[k]+'</svg>'
const css=el('style','')
css.textContent=`
#ekShare{display:none;align-items:center;justify-content:center;gap:.45em;line-height:1.15;background:#204881;color:white;font:800 clamp(13px,1em,20px)/1.2 nunito,system-ui,sans-serif;cursor:pointer;text-shadow:none;padding:.55em 1em;border:1.5px solid #68d6ff;border-radius:4em;box-shadow:0 3px #081e4e;margin:.1em auto;white-space:nowrap;touch-action:manipulation;letter-spacing:normal}
#ekShare svg{height:1.15em;width:1.15em}
body[data-state="end"] #ekShare,body[data-state="over"] #ekShare,#dialog.complete #ekShare{display:flex}
#ekShare:focus-visible,#ekShare:hover{filter:brightness(1.2);outline:2px solid white;outline-offset:2px}
#dialog.complete #ekShare{background:linear-gradient(#239cff,#0056cf);border:2px solid #fff9c8;color:white;box-shadow:0 .15em #13397e;margin:.92em auto 0;font-size:max(13px,.96em)}
#dialog.complete.victory:has(#ekShare){font-size:min(3.92vh,3.54vw)}
#dialog.complete.details #ekShare{margin:.5em auto 0;font-size:max(12px,.85em)}
body[data-state=over] #ekShare{margin:.62em auto}
body[data-state=over] #dialog:has(#ekShare) .ctrl{margin:.92em 0}
body[data-state=end] article:has(#ekShare){gap:.74em}
@media(max-height:525px){
 #ekShare{font-size:12px;padding:.38em .82em}
 body[data-state=end] article:has(#ekShare){gap:.43em}
 #dialog.complete.victory:has(#ekShare){font-size:min(3.7vh,3.54vw)}
}
dialog#ekSheet{position:fixed;inset:0;margin:auto;background:#111b43;padding:0;border:2px solid #839de3;border-radius:24px;color:#fff;width:min(94vw,670px);max-width:94vw;max-height:92vh;max-height:92dvh;box-sizing:border-box;box-shadow:0 22px 110px #020515ab;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;z-index:2147483646}
dialog#ekSheet::backdrop{background:#040b22cb}
`
document.head.append(css)
function attach(){
 const dock=farm?(document.querySelector('#dialog.victory .victoryBase')||document.querySelector('#dialog.details .scorePanel')):boars?document.querySelector('article .finalTools'):id('result')
 if(!dock||id('ekShare'))return
 const b=el('button','');b.type='button';b.id='ekShare';b.innerHTML=icon('share')+(window.__edekEnglish?" Share score":" Udostępnij wynik")
 b.addEventListener('click',()=>show(current(),false))
 if(farm)dock.append(b)
 else if(boars)dock.before(b)
 else dock.after(b)
}
if(farm)new MutationObserver(attach).observe(id('dialog'),{childList:true})
attach()


const asset=src=>new Promise(resolve=>{
 const im=new Image()
 im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src=src
})
let art
function loadArt(){
 return art??=Promise.all([asset('/img/edek-kids.png'),asset('/gry/'+slug+'/'+game.photo),document.fonts.load('800 32px nunito',(window.__edekEnglish?"Beat my score!":"Pobij mój wynik!")).catch(()=>{})])
}
function paint(canvas,data,logo,pic,t=0,movie=false,challenge=false){
 const c=canvas.getContext('2d',{alpha:false}),w=720,h=1280
 c.save();c.scale(canvas.width/w,canvas.height/h)
 const gradient=c.createLinearGradient(0,0,45,h)
 game.colors.forEach((s,i)=>gradient.addColorStop(i*.5,s))
 c.fillStyle=gradient;c.fillRect(0,0,w,h)
 function pill(x,y,b,d,r,fill){
  c.beginPath()
  if(c.roundRect)c.roundRect(x,y,b,d,r)
  else c.rect(x,y,b,d)
  if(fill){c.fillStyle=fill;c.fill()}
 }
 function txt(value,x,y,size,color,limit=644,shadow=false){
  c.save();c.font='800 '+size+'px nunito, Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
  const scale=Math.min(1,limit/Math.max(1,c.measureText(value).width));c.translate(x,y);c.scale(scale,scale)
  if(shadow){
   c.lineJoin='round';c.lineWidth=size*.12;c.strokeStyle='#101937';c.strokeText(value,0,size*.05);c.strokeText(value,0,0)
  }
  c.fillStyle=color;c.fillText(value,0,0);c.restore()
 }
 c.save();c.translate(360,505);c.rotate(.06*t)
 for(let i=0;i<20;i++){
  c.beginPath();c.moveTo(0,0);c.lineTo(-72,-985);c.lineTo(72,-985);c.closePath();c.fillStyle='#ffffff0f';c.fill();c.rotate(Math.PI/10)
 }
 c.restore()
 const confetti=['#ffe74d','#ff638a',game.accent,'#ffffff','#85aaff']
 for(let i=0;i<69;i++){
  const x=(i*313.4+45*Math.sin(i+2*t)+53)%720,y=(i*113+t*(54+i%7*11))%1320
  if(x>65&&x<655&&y>95&&y<1175)continue
  c.save();c.translate(x,y);c.rotate(i*9+t*2);c.globalAlpha=.72;c.fillStyle=confetti[i%5];c.fillRect(-6,-3,8+i%6,17);c.restore()
 }
 if(logo){
  c.save();c.shadowColor='#fff';c.shadowBlur=7
  for(let i=0;i<3;i++)c.drawImage(logo,245,80,230,125)
  c.restore()
 }else txt('EDEK KIDS',360,150,51,'white',400,true)
 c.save();c.translate(360,262);c.rotate(-.048)
 txt(game.name.toUpperCase(),0,0,79,'#ffdf36',646,true);c.restore()
 c.save();c.translate(360,504);c.rotate(-.034)
 pill(-313,-165,626,355,33,'#101735');pill(-313,-176,626,355,33,'#fff')
 pill(-305,-168,610,339,26);c.clip()
 c.fillStyle=game.colors[0];c.fillRect(-305,-168,610,339)
 if(pic){
  const sw=pic.videoWidth||pic.naturalWidth,sh=pic.videoHeight||pic.naturalHeight
  const factor=movie?(farm?1.19:1.215):(farm?1.25:boars?1:1.24)
  const k=Math.max(610/sw,339/sh)*factor
  c.drawImage(pic,-sw*k/2,-sh*k/2,sw*k,sh*k)
 }else txt(game.name,0,0,64,'white',550,true)
 if(movie){
  pill(-295,-158,174,36,13,'#0b1536df')
  txt((window.__edekEnglish?"GAMEPLAY":"FRAGMENT GRY"),-208,-139,19,'#fff',156)
 }
 c.restore()
 pill(193,645,334,70,35,'#ffc125');pill(193,638,334,67,34,'#ffe05c')
 txt(challenge?(window.__edekEnglish?"CHALLENGE":"WYZWANIE"):(window.__edekEnglish?"MY SCORE":"MÓJ WYNIK"),360,675,36,'#131d44',300)
 const bounce=movie?1+.07*Math.exp(-3*t)*Math.sin(11*t):1
 txt(data.result,360,802,116*bounce,'white',639,true)
 txt(data.detail,360,905,62,game.accent,620,true)
 c.strokeStyle='#ffffff42';c.lineWidth=2;c.beginPath();c.moveTo(138,971);c.lineTo(582,971);c.stroke()
 txt(challenge?(window.__edekEnglish?"Can you beat it?":"Dasz radę?"):(window.__edekEnglish?"Beat my score!":"Pobij mój wynik!"),360,1038,54,'#fff',620)
 txt('edek.kids',360,1125,72,'#ffdf36',590,true)
 c.restore()
}
const png=canvas=>new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('image')),'image/png'))
const fileFor=(b,ext)=>new File([b],slug+(window.__edekEnglish?"-score.":"-wynik.")+ext,{type:b.type})
function canSend(file){
 try{return Boolean(file&&navigator.share&&navigator.canShare?.({files:[file]}))}catch{return false}
}
function save(file){
 const link=el('a','');link.href=URL.createObjectURL(file);link.download=file.name
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
function clipType(){
 if(!window.MediaRecorder?.isTypeSupported||!HTMLCanvasElement.prototype.captureStream)return ''
 return ['video/mp4;codecs=avc1.42E01F','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t))||''
}


async function record(type,data,artwork,progress,signal){
 const video=document.createElement('video'),canvas=document.createElement('canvas')
 canvas.width=720;canvas.height=1280
 video.playsInline=true;video.muted=true;video.loop=true;video.preload='auto'
 let recorder,stream,frame,timeout,watch
 const chunks=[]
 const task=new Promise((resolve,reject)=>{
  const fail=()=>reject(Error('movie'))
  signal.addEventListener('abort',fail,{once:true})
  const background=()=>{if(document.hidden)fail()}
  document.addEventListener('visibilitychange',background)
  watch=()=>document.removeEventListener('visibilitychange',background)
  timeout=setTimeout(fail,21000)
  video.onerror=fail
  video.src='/klipy/'+game.clip+'.mp4'
  video.play().then(()=>{
   if(signal.aborted||!watch)return
   paint(canvas,data,artwork,video,0,true)
   stream=canvas.captureStream(24)
   recorder=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:4400000})
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   recorder.onerror=fail
   recorder.onstop=()=>{
    if(!chunks.length)return fail()
    const mime=type.split(';')[0]
    resolve(fileFor(new Blob(chunks,{type:mime}),mime.split('/')[1]))
   }
   recorder.start()
   const start=performance.now()
   let prev=-1
   const draw=now=>{
    try{
     const t=(now-start)/1000
     if(t>=6){if(recorder.state==='recording')recorder.stop();return}
     if(t-prev>=1/30){
      paint(canvas,data,artwork,video,t,true);progress(Math.floor(t/6*100));prev=t
     }
     frame=requestAnimationFrame(draw)
    }catch{fail()}
   }
   frame=requestAnimationFrame(draw)
  }).catch(fail)
 })
 try{return await task}finally{
  clearTimeout(timeout);cancelAnimationFrame(frame);watch?.();watch=null
  if(recorder?.state==='recording')recorder.stop()
  stream?.getTracks().forEach(tr=>tr.stop())
  video.onerror=null;video.pause();video.removeAttribute('src');video.load()
 }
}
const style=`
:host{color:white;display:block;text-align:left;font:800 16px/1.26 nunito,system-ui,sans-serif;letter-spacing:0;text-shadow:none;-webkit-text-stroke:0;touch-action:pan-y}
*{box-sizing:border-box;touch-action:pan-y}
[hidden]{display:none!important}
section{padding:18px 22px 23px}
header,nav,button,a,.row{display:flex;align-items:center}
header{margin-bottom:13px;justify-content:space-between}
h2{font-size:clamp(20px,4.7vw,27px);margin:0;color:white;letter-spacing:-.03em}
button,a{color:inherit;background:#253665;border:1px solid #495d90;cursor:pointer;justify-content:center;gap:8px;font:inherit;text-decoration:none;padding:11px 9px;border-radius:14px;min-height:44px;touch-action:manipulation}
button:hover,a:hover{filter:brightness(1.16)}
button:focus-visible,a:focus-visible,textarea:focus-visible{outline:3px solid #69eaff;outline-offset:2px}
button:disabled{opacity:.55;cursor:progress}
.close{padding:7px;min-width:40px;min-height:40px;border-radius:50%}
main{display:grid;grid-template-columns:220px 1fr;gap:21px;align-items:center}
canvas{display:block;width:100%;height:auto;border-radius:17px;border:1px solid #ffffff48;box-shadow:0 6px 16px #01061950}
.options{display:grid;gap:10px;align-content:center;min-width:0}
.row{gap:7px}
.row button{flex:1}
.gold{background:linear-gradient(#ffec78,#ffd52b);border-color:#ffed9b;color:#131d44;box-shadow:0 3px #cf7306;margin-bottom:3px}
.blue{background:#3e63c8;border-color:#7898ff}
nav{flex-wrap:wrap;gap:6px;justify-content:center}
nav a{font-size:13px;flex:auto;min-height:38px;border-radius:20px;padding:8px 11px;background:#1a2954}
small,p{margin:0;font:800 13px/1.32 nunito,system-ui,sans-serif;color:#c1d5ff;text-align:center}
p{font-size:15px;color:white}
.note{color:#ffeb95}
textarea{width:100%;font:inherit;font-size:14px;user-select:text;resize:none;padding:10px}
@media(min-width:581px) and (max-height:510px){section{padding:10px 15px}header{margin:0 0 6px}main{grid-template-columns:min(38vh,205px) 1fr;gap:16px}.options{gap:6px}button,a{min-height:36px;font-size:14px;padding:6px}nav a{min-height:31px}p,small{font-size:12px}}
@media(max-width:580px){section{padding:12px 14px 16px}main{display:flex;flex-direction:column;gap:12px}header{margin-bottom:6px}.options{gap:8px;width:100%}canvas{width:auto;height:clamp(150px,33dvh,315px)}button{font-size:14px;padding:8px 6px}nav{gap:4px}nav a{padding:5px 7px;font-size:12px}small{font-size:12px}}
`
let active
function show(values,challenge){
 if(active)return
 const data=describe(values),caption=data.text+' '+data.url
 const dialog=active=el('dialog','');dialog.id='ekSheet';dialog.setAttribute('aria-label',challenge?(window.__edekEnglish?"Challenge":"Wyzwanie"):(window.__edekEnglish?"Share score":"Udostępnij wynik"))
 const mount=el('div','');dialog.append(mount);document.body.append(dialog)
 const shadow=mount.attachShadow({mode:'open'}),q=s=>shadow.querySelector(s)
 shadow.innerHTML='<style>'+style+'</style><section><header><h2>'+(challenge?(window.__edekEnglish?"Beat this score!":"Pobij ten wynik!"):(window.__edekEnglish?"Share score":"Udostępnij wynik"))+(window.__edekEnglish?"</h2><button class=\"close\" aria-label=\"Close\">":"</h2><button class=\"close\" aria-label=\"Zamknij\">")+icon('close')+'</button></header>'+
 '<main><canvas width="1080" height="1920"></canvas><div class="options"><p></p>'+
 (challenge?(window.__edekEnglish?"<small>A friend sent you a challenge. The score from this link won’t go on the leaderboard.</small><button class=\"gold go\">":"<small>Wyzwanie od znajomego. Wynik z linku nie trafia do rankingu.</small><button class=\"gold go\">")+icon('play')+(window.__edekEnglish?"Play now</button>":"Przejdź do gry</button>"):
 '<div class="row"><button class="gold send" disabled>'+icon('down')+(window.__edekEnglish?"Save image</button><button class=\"save\" hidden>":"Zapisz obraz</button><button class=\"save\" hidden>")+icon('down')+'PNG</button></div>'+
 '<div class="row movieRow" hidden><button class="blue movie">'+icon('play')+(window.__edekEnglish?"Make video</button><button class=\"downloadClip\" hidden></button></div>":"Przygotuj film</button><button class=\"downloadClip\" hidden></button></div>")+
 '<small class="where"></small><div class="row"><button class="copy">'+icon('copy')+(window.__edekEnglish?"Copy score and link</button><button class=\"link\" hidden>":"Kopiuj wynik i link</button><button class=\"link\" hidden>")+icon('share')+(window.__edekEnglish?"Share link</button></div><textarea hidden readonly rows=\"4\" aria-label=\"Score and link to copy\"></textarea><nav aria-label=\"Send challenge\"></nav>":"Wyślij link</button></div><textarea hidden readonly rows=\"4\" aria-label=\"Wynik i link do skopiowania\"></textarea><nav aria-label=\"Wyślij wyzwanie\"></nav>")+
 (window.__edekEnglish?"<small>Ask a grown-up for help. Your nickname stays private.</small><small class=\"note\" role=\"status\" hidden></small>":"<small>Poproś dorosłego o pomoc. Udostępniasz wynik bez nicku.</small><small class=\"note\" role=\"status\" hidden></small>"))+
 '</div></main></section>'
 const controller=new AbortController()
 q('p').textContent=game.name+' · '+data.result+' · '+data.detail
 const canvas=q('canvas')
 canvas.setAttribute('aria-label',q('p').textContent)
 const onKey=e=>{
  if(e.key==='Escape'){e.preventDefault();dialog.close()}
  if(e.key!=='Tab')e.stopPropagation()
 }
 window.addEventListener('keydown',onKey,true)
 dialog.onclose=()=>{
  controller.abort();window.removeEventListener('keydown',onKey,true)
  dialog.remove();active=null
  if(challenge&&location.hash.startsWith('#wyzwanie='))history.replaceState(history.state,'',location.pathname+location.search)
 }
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 q('.close').onclick=()=>dialog.close()
 dialog.showModal()
 paint(canvas,data,null,null,0,false,challenge)
 if(challenge)q('.go').onclick=()=>dialog.close()
 else controls()
 async function controls(){
  const status=q('.note'),send=q('.send'),saveImage=q('.save'),movie=q('.movie'),saveVideo=q('.downloadClip')
  const notify=msg=>{status.hidden=!msg;status.textContent=msg}
  const type=navigator.onLine?clipType():''
  const encode=encodeURIComponent
  const options=[
    ['WhatsApp','https://wa.me/?text='+encode(caption)],
    ['Facebook','https://www.facebook.com/sharer/sharer.php?u='+encode(data.url)],
    ['Telegram','https://t.me/share/url?url='+encode(data.url)+'&text='+encode(data.text)],
    ['X','https://twitter.com/intent/tweet?text='+encode(caption)]
  ]
  for(const [name,url] of options){
   const a=el('a','');a.textContent=name;a.href=url;a.rel='noopener noreferrer';a.target='_blank';q('nav').append(a)
  }
  const link=q('.link')
  if(typeof navigator.share==='function'){
   link.hidden=false
   q('.copy').innerHTML=icon('copy')+(window.__edekEnglish?"Copy score":"Kopiuj wynik")
   link.onclick=async()=>{
    notify('')
    try{await navigator.share({title:game.name,text:data.text,url:data.url})}
    catch(e){if(e.name!=='AbortError')notify((window.__edekEnglish?"Copy your score and link, then paste them into a message.":"Skopiuj wynik i link, a następnie wklej je w wiadomości."))}
   }
  }
  q('.copy').onclick=async()=>{
   try{await navigator.clipboard.writeText(caption);notify((window.__edekEnglish?"Score and challenge link copied!":"Skopiowano wynik i link do wyzwania."))}
   catch{const box=q('textarea');box.value=caption;box.hidden=false;box.focus();box.select();notify((window.__edekEnglish?"Copy the selected text.":"Skopiuj zaznaczony tekst."))}
  }
  function bind(file,main,extra,label){
   const share=canSend(file),ext=file.name.split('.').pop().toUpperCase()
   main.disabled=false;main.innerHTML=icon(share?'share':'down')+(share?(window.__edekEnglish?"Share ":"Wyślij ")+label:(window.__edekEnglish?"Download ":"Pobierz ")+label+' '+ext)
   extra.hidden=!share;extra.innerHTML=icon('down')+ext;extra.setAttribute('aria-label',(window.__edekEnglish?"Download ":"Pobierz ")+label+' '+ext)
   extra.onclick=()=>save(file)
   main.onclick=async()=>{
    notify('')
    if(!share){save(file);return}
    try{await navigator.share({files:[file]})}
    catch(e){if(e.name!=='AbortError')notify((window.__edekEnglish?"Tap ":"Zapisz plik przyciskiem ")+ext+(window.__edekEnglish?" to save the file, then choose it in your app.":" i wybierz go w aplikacji."))}
   }
  }
  q('.where').textContent=type?(window.__edekEnglish?"For TikTok, Instagram Reels and YouTube Shorts. You can add sound in your app.":"TikTok, Instagram Reels i YouTube Shorts. Dźwięk dodasz w swojej aplikacji."):(window.__edekEnglish?"Save the image for a story or send the game link to friends.":"Zapisz obraz do relacji lub wyślij znajomym link do gry.")
  const [logo,pic]=await loadArt()
  if(controller.signal.aborted)return
  paint(canvas,data,logo,pic)
  try{bind(fileFor(await png(canvas),'png'),send,saveImage,(window.__edekEnglish?"image":"obraz"))}
  catch{send.hidden=true;notify((window.__edekEnglish?"Couldn’t make the image. Copy your score or link instead.":"Nie udało się utworzyć obrazu. Skopiuj wynik lub link."))}
  if(!type)return
  q('.movieRow').hidden=false
  movie.innerHTML=icon('play')+(window.__edekEnglish?"Make video ":"Utwórz film ")+(type.startsWith('video/mp4')?'MP4':'WebM')+' · 6 s'
  movie.onclick=async()=>{
   movie.disabled=true;notify((window.__edekEnglish?"Stay in the game until recording ends.":"Pozostań w grze do końca nagrania."))
   try{
    const file=await record(type,data,logo,p=>{movie.textContent=(window.__edekEnglish?"Making video… ":"Tworzę film… ")+p+'%'},controller.signal)
    if(controller.signal.aborted)return
    bind(file,movie,saveVideo,(window.__edekEnglish?"video":"film"))
    notify((window.__edekEnglish?"Video ready. Pick an app or save the file.":"Film gotowy. Wybierz aplikację lub zapisz plik."))
   }catch{
    movie.disabled=false;movie.textContent=(window.__edekEnglish?"Try again":"Ponów tworzenie filmu")
    notify((window.__edekEnglish?"Couldn’t record the video. Try again or save the image.":"Nie udało się nagrać filmu. Spróbuj ponownie albo zapisz obraz."))
   }
  }
 }
 if(challenge)loadArt().then(([l,p])=>{if(dialog.open)paint(canvas,data,l,p,0,false,true)})
}
function openLink(){
 const link=/^#wyzwanie=(\d{1,15})-(\d{1,15})$/.exec(location.hash)
 if(link)show([Number(link[1]),Number(link[2])],true)
}
openLink()
addEventListener('hashchange',openLink)
})()

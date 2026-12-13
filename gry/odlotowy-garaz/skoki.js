// Single-game fallback. The host can provide its own EdekWorld integration.
(()=>{
 if(window.EdekWorld&&!window.EdekWorld.embeddedBoard)return
 const cap=window.Capacitor,native=cap?.isNativePlatform(),android=cap?.getPlatform()==='android'
 const by=id=>document.getElementById(id),key='edek.garaz.v1.flights'
 let recent=[],last,active=false
 try{recent=JSON.parse(localStorage.getItem(key))?.filter(n=>Number.isSafeInteger(n)&&n>=0).slice(0,5)||[]}catch{}
 const top=()=>Math.max(0,...recent,+by('shop')?.querySelector('.best span')?.innerText.split(' ')[0]||0)
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'})
 host.id='garaz-panel';document.body.appendChild(host)
 root.innerHTML=`<style>dialog{box-sizing:border-box;font:900 17px/1.28 Nunito,system-ui,sans-serif;color:#102852;border-radius:26px;width:min(405px,94vw);padding:19px;border:4px solid white;text-align:center;background:#f2faff;max-height:88dvh;overflow:auto;box-shadow:0 10px 0 #7da8d9,0 20px 36px #0e2b536e}dialog::backdrop{background:#071d3c99}h2{font:italic 900 29px Turbo,system-ui;margin:0 0 8px}p{margin:8px 0 15px;font-size:15px}button{background:white;border:2px solid white;box-shadow:0 4px #80a7d0,0 6px 12px #16355225;border-radius:17px;color:inherit;font:inherit;width:100%;margin:5px 0 7px;min-height:44px;cursor:pointer}button.main{background:linear-gradient(#c6ff55,#87e228);box-shadow:0 4px #379454}ol{margin:12px 0 18px;padding-left:34px}li{padding:5px 18px;border-bottom:1px solid #c7def3;text-align:right}.choices{display:flex;gap:12px}strong{font:900 italic 32px Turbo,system-ui;color:#1670cd}</style><dialog aria-labelledby="garaz-title"></dialog>`
 const d=root.querySelector('dialog'),btn=(t,id,c='')=>'<button class="'+c+'" id="'+id+'">'+t+'</button>'
 function pane(title,html,close=(globalThis.__ewActEN?"Back to game":'Wróć do gry')){
  d.innerHTML='<h2 id="garaz-title">'+title+'</h2>'+html+btn(close,'closePanel','main')
  if(!d.open)d.showModal()
  d.scrollTop=0
 }
 function board(){
  pane((globalThis.__ewActEN?"My jumps":'Moje skoki'),'<strong>'+top()+(globalThis.__ewActEN?" m</strong><p>Your best on this device</p>":' m</strong><p>Twój rekord na tym urządzeniu</p>')+(recent.length?'<ol>'+recent.map(n=>'<li>'+n+' m</li>').join('')+'</ol>':(globalThis.__ewActEN?"<p>Complete a jump to add it to your best scores.</p>":'<p>Ukończ skok, żeby zapisać go w rankingu.</p>'))+(top()?btn((globalThis.__ewActEN?"Share best":'Udostępnij rekord'),'sendBest'):''))
 }
 function menu(){pane((globalThis.__ewActEN?"Flying Garage":'Odlotowy Garaż'),btn((globalThis.__ewActEN?"My jumps":'Moje skoki'),'board')+btn((globalThis.__ewActEN?"How to play":'Jak grać?'),'help')+btn((globalThis.__ewActEN?"For parents":'Dla rodzica'),'info')+(android?btn((globalThis.__ewActEN?"Minimise game":'Zminimalizuj grę'),'min') :''),(globalThis.__ewActEN?"To the garage":'Do garażu'))}
 let shareScore,answer
 function gate(n){
  shareScore=n
  const a=5+Math.floor(Math.random()*5),b=4+Math.floor(Math.random()*6)
  answer=a*b
  const choices=[answer-2,answer+3];choices.splice(Math.floor(Math.random()*3),0,answer)
  pane((globalThis.__ewActEN?"For adults":'Dla dorosłych'),(globalThis.__ewActEN?"<p>You will share your score of ":'<p>Udostępnisz wynik ')+n+(globalThis.__ewActEN?" m and a link to the game. Choose the correct answer to continue.</p><strong>":' m i link do gry. Wybierz poprawną odpowiedź, aby przejść dalej.</p><strong>')+a+' × '+b+' = ?</strong><div class="choices">'+choices.map(n=>btn(n,'a'+n)).join('')+'</div>',(globalThis.__ewActEN?"Cancel":'Anuluj'))
 }
 async function send(){
  const title=(globalThis.__ewActEN?"Flying Garage":'Odlotowy Garaż'),text=(globalThis.__ewActEN?"I jumped ":'Mój skok to ')+shareScore+(globalThis.__ewActEN?" m. Can you fly farther?":' m. Polecisz dalej?'),url='https://edek.kids/gry/odlotowy-garaz/'
  try{
   if(native)await cap.Plugins.Share.share({title,text,url})
   else if(navigator.share)await navigator.share({title,text,url})
   else{await navigator.clipboard.writeText(text+' '+url);pane((globalThis.__ewActEN?"Copied":'Skopiowano'),(globalThis.__ewActEN?"<p>Score and link copied to the clipboard.</p>":'<p>Wynik i link są w schowku.</p>'));return}
   d.close()
  }catch(e){if(e.name==='AbortError'||native)d.close();else pane((globalThis.__ewActEN?"Your score":'Twój wynik'),'<p>'+text+'</p><p style="user-select:text">'+url+'</p>')}
 }
 d.onclick=e=>{
  const id=e.target.id
  if(/^a\d+$/.test(id))return +id.slice(1)===answer?send():d.close()
  if(id==='sendBest')gate(top())
  if(id==='closePanel')d.close()
  if(id==='board')board()
  if(id==='min'){d.close();cap.Plugins.App.minimizeApp()}
  if(id==='help'){d.close();by('help').click()}
  if(id==='info')pane((globalThis.__ewActEN?"For parents":'Dla rodzica'),(globalThis.__ewActEN?"<p>This game works offline. Scores, cars and settings are saved in the app. Clearing app data removes your saves.</p><p>No accounts, ads or purchases. An adult must approve sharing your score and game link with another app.</p>":'<p>Gra działa offline. Rekordy, samochody i ustawienia są w pamięci aplikacji. Usunięcie danych aplikacji usuwa zapis.</p><p>Nie ma kont, reklam ani zakupów. Wynik i adres gry trafiają do wybranej aplikacji tylko po zatwierdzeniu przez dorosłego.</p>'))
 }
 window.addEventListener('keydown',e=>{if(d.open){if(e.code==='Escape'){e.preventDefault();d.close()}e.stopImmediatePropagation()}},true)
 window.EdekWorld={open:board,start(){active=true;dispatchEvent(new CustomEvent('edek:start',{detail:{slug:'odlotowy-garaz'}}))},finish({score,detail}){
  if(!active)return
  active=false;last=score;dispatchEvent(new CustomEvent('edek:finish',{detail:{slug:'odlotowy-garaz',score,detail}}))
  if(!Number.isSafeInteger(score)||score<0||detail===(globalThis.__ewActEN?"Run ended":'Przerwany przejazd'))return
  recent=[...recent,score].sort((a,b)=>b-a).slice(0,5)
  try{localStorage.setItem(key,JSON.stringify(recent))}catch{}
 },share:()=>gate(last??top())}
 if(!native)return
 document.addEventListener('DOMContentLoaded',()=>{
  let exit=document.querySelector('a[href="/gry/"]')
  if(exit){exit.title='Menu';exit.setAttribute('aria-label','Menu');exit.href='#menu';exit.onclick=e=>{e.preventDefault();menu()}}
 })
 cap.Plugins.App.addListener('appStateChange',s=>{if(!s.isActive&&['ramp','air','land'].includes(document.body.dataset.state))by('pause')?.click()})
 if(android)cap.Plugins.App.addListener('backButton',()=>{
  if(d.open)return d.close()
  const state=document.body.dataset.state
  if(state==='end')return by('workshop')?.click()
  if(state==='shop'&&by('veil')?.hidden&&!by('done')?.offsetWidth)return menu()
  window.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape'}))
 })
})()

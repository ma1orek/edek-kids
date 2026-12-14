/* EDEK World | Skrócone zasady. Jedna wersja w grze, katalogu i prezentacji. */
(() => {
 'use strict'
 const rules={"edek-lampiony":[["Szlak lampionów","Lantern Trail"],["Czy usłyszysz drogę światła?","Can you follow a trail of sound?"],["Prowadź łódkę palcem po wodzie. Zapalaj lampiony w rytm melodii.","Drag across the water to steer. Light the lanterns to the tune."],["Steruj strzałkami. Spacja zapala lampion. Q powtarza melodię.","Steer with the arrows. Space lights a lantern. Q replays the tune."],["Najpierw posłuchaj całej melodii. Potem powtórz kolejność świateł.","Listen to the whole tune first. Then repeat the lights in order."]]}
 const pages=new Set(["edek-kart","edek-miasto","traktor-edka","edek-parkour","turbo-snieg","minigolf","pociag-donikad","edek-party","piaskownica","moje-zoo","dobranoc-edku","wyspa-edka","edek-szczyt","ogrodek-edka","neon-drift","wielka-zjezdzalnia","turbo-basket","edek-na-linie","edek-kurier","edek-lampiony","edek-band","mistrz-wiezy","tajny-rysunek","magiczna-kolorowanka","ubieramy-edka","zwierzakowo","edek-mowi","wesole-cyferki","pociag-kolorow","kto-tak-robi","magiczne-ksztalty","szachy-edka","warcaby-edka","ping-pong-edka","cymbergaj-edka","skarby-edka","domki-edka","galaretkowe-edki","klocki-3d-edka","edek-geo"])
 const icons={"tap":"M9 12V5a2 2 0 1 1 4 0v5l5 1q3 0 2 4l-2 6H9l-6-8a2 2 0 0 1 3-2l3 3 M5 7a6 6 0 1 1 12 0","keys":"M2 5h20v14H2z M5 9h.1M9 9h.1M13 9h.1M17 9h.1M5 12h.1M9 12h.1M13 12h.1M17 12h.1M8 15h8","star":"m12 2 3.1 6.2L22 9.3l-5 4.9 1.2 7-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1.1Z","book":"M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14","close":"M6 6l12 12M6 18 18 6","play":"M6 4l13 8-13 8Z","duo":"M2 20v-1a6 6 0 0 1 12 0v1 M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 4a3.5 3.5 0 0 1 0 7m1 3q5 1 5 6","back":"M20 12H4m7-7-7 7 7 7","expand":"M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6","left":"m15 5-7 7 7 7","right":"m9 5 7 7-7 7","check":"M4 12l5 5L20 6"}
 const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
 const escape=s=>s.replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x])
 const url=new URL(location.href)
 const game=document.currentScript?.dataset.ewHelp
 let explicitLang=false
 if(game)new MutationObserver(()=>{explicitLang=true}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 const isEN=()=>!explicitLang&&game&&/^(en|pl)$/.test(url.searchParams.get('lang'))?url.searchParams.get('lang')==='en':document.documentElement.lang?.toLowerCase().startsWith('en') || (!document.documentElement.lang&&url.searchParams.get('lang')==='en')
 let open,restore
 function show(id,trigger,card){
  if(open||!rules[id])return
  const en=isEN(), i=+en
  const pick=(pl,eng)=>en?eng:pl
  const [name,goal,touch,keys,tip]=rules[id].map(pair=>escape(pair[i]))
  const node=document.createElement('div')
  node.setAttribute('data-ew-instructions',id)
  const root=node.attachShadow({mode:'open'})
  const start=card?.querySelector('a.game-start')
  const online=card?.querySelector('a.ew-game-online')
  const poster=card?.querySelector('.game-poster')?.src||card?.querySelector('video')?.poster
  const href=card?.querySelector('[data-page-guide]')?.getAttribute('href')
  const page=pages.has(id)?'/gry/'+id+'/prezentacja/'+(en?'en/':''):href
  const row=(key,label,copy)=>'<section><i>'+icon(key)+'</i><div><h3>'+label+'</h3><p>'+copy+'</p></div></section>'
  root.innerHTML='<style>:host{all:initial;color-scheme:light;display:contents}*{box-sizing:border-box}dialog{border:0;padding:0;width:min(482px,94vw);max-width:94vw;max-height:92vh;max-height:92dvh;background:#f7fbff;color:#142957;border-radius:26px;box-shadow:0 6px 0 #75b9ff,0 28px 90px #07183591;font:700 16px/1.35 "Nunito",system-ui,sans-serif;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin}dialog::backdrop{background:#040b23b8;backdrop-filter:blur(4px)}header,footer,section,button,a,i,.art{display:flex;align-items:center}header{justify-content:space-between;gap:14px;position:sticky;z-index:2;top:0;padding:16px 21px;color:#fff;background:radial-gradient(circle at 87% -90%,#4bbaff,transparent 58%),linear-gradient(115deg,#183393,#265ad0)}small{font-size:14px;font-weight:900;color:#b9f9ff}h2,h3,p{margin:0}h2{font:900 clamp(21px,5.6vw,29px)/1.07 "Baloo 2","Nunito",system-ui,sans-serif;letter-spacing:-.03em}svg{width:24px;height:24px;flex-shrink:0}button,a,i{justify-content:center;flex:none;border:none}button,a{background:#204fc1;color:white;gap:8px;cursor:pointer;font:900 16px/1.12 "Nunito",system-ui,sans-serif;border-radius:17px;text-align:center;padding:11px 14px;min-height:46px;touch-action:manipulation;text-decoration:none}a:focus-visible,button:focus-visible{outline:3px solid #21bcf5;outline-offset:2px}#close{background:white;color:#1b3e95;padding:0;width:44px;min-height:44px;border-radius:50%}main{padding:14px 20px 2px}.art{justify-content:center;border-radius:17px;overflow:hidden;background:#162358}.art img{width:100%;height:auto;max-height:22vh;object-fit:contain}strong{font-size:19px;display:block;margin:10px 0 7px;font-weight:900;line-height:1.13}section{gap:12px;padding:12px 0;align-items:flex-start}section+section{border-top:1px solid #d5e0f6}h3{font-size:14px;color:#324ca9;font-weight:900;margin-bottom:3px}i{background:#def1ff;color:#124ba3;width:43px;height:43px;border-radius:15px}section:nth-of-type(2) i{background:#efe5ff;color:#6b37ad}section:nth-of-type(3) i{background:#fff0c1;color:#985700}footer{gap:10px;padding:8px 18px 17px;flex-wrap:wrap}footer>*{flex:1 1 36%;padding-inline:7px;box-shadow:0 4px #123285}footer .sun{background:#ffdb46;color:#302250;box-shadow:0 4px #ec9410}footer .extra{flex-basis:100%;box-shadow:none;background:none;color:#234fb8;min-height:43px;padding-block:4px}a:hover,button:hover{filter:brightness(.95)}@media(max-width:410px){dialog{font-size:15px}footer{display:grid;grid-template-columns:1fr}main{padding-inline:15px}footer>*{min-height:44px}header{padding:11px 15px}}@media(max-height:558px){.art{display:none}header{position:static;padding:8px 15px}dialog{width:min(94vw,730px);font-size:14px}main{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding:6px 16px}strong,section:nth-of-type(3){grid-column:1/-1}section{padding:4px 0;gap:8px}section+section{border:0}section i{width:32px;height:32px;border-radius:10px}i svg{width:21px}footer{padding:6px 16px 14px}footer .extra,footer>*{font-size:14px;flex:1 1 26%}strong{font-size:17px;margin:2px 0}}</style><dialog id="ew-instructions" lang="'+(en?'en':'pl')+'" aria-labelledby="ew-title">'+
   '<header><div><small>'+pick('Jak grać?','How to play')+'</small><h2 id="ew-title">'+name+'</h2></div><button id="close" aria-label="'+pick('Zamknij','Close')+'" autofocus>'+icon('close')+'</button></header>'+
   '<main>'+(poster?'<div class="art"><img alt="" src="'+escape(poster)+'"></div>':'')+'<strong>'+goal+'</strong>'+
   row('tap',pick('Dotyk','Touch'),touch)+row('keys',pick('Komputer','Computer'),keys)+(tip?row('star',pick('Rada Edka','Edek’s tip'),tip):'')+'</main>'+
   '<footer>'+(game?'<button id="ok" class="sun">'+icon('check')+pick('Rozumiem!','Got it!')+'</button><button id="more">'+icon('book')+pick('Więcej wskazówek','More tips')+'</button>':
    '<a class="sun" href="'+escape(start.href)+'">'+icon('play')+pick('Zagraj teraz','Play now')+'</a>'+
    (online?'<a href="'+escape(online.href)+'">'+icon('duo')+pick('Zagraj online','Play online')+'</a>':'')+
    (page?'<a class="extra" href="'+escape(page)+'">'+pick('Zobacz prezentację gry','Explore the game')+icon('right')+'</a>':''))+'</footer></dialog>'
  if(trigger.dataset.ewQuick)root.querySelector('#more')?.remove()
  document.body.append(node)
  const dlg=root.querySelector('dialog')
  open=dlg
  function done(more=false){
   if(!open)return
   open=null
   dlg.close()
   node.remove()
   if(trigger.isConnected)trigger.focus({preventScroll:true})
   if(more&&game&&trigger.isConnected){
    restore=trigger
    try{trigger.click()}finally{restore=null}
   }
  }
  dlg.addEventListener('cancel',e=>{e.preventDefault();done()})
  dlg.addEventListener('click',e=>{
   const box=dlg.getBoundingClientRect()
   if(e.target===dlg&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))done()
   if(e.target.closest('#close,#ok'))done()
   else if(e.target.closest('#more'))done(true)
  })
  for(const type of ['click','pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','keydown','keyup'])root.addEventListener(type,e=>e.stopPropagation())
  dlg.showModal()
  dlg.scrollTop=0
 }
 if(game){
  // Starsze ekrany startowe bez własnego przycisku zasad.
  const legacy={'glebia':'start','dino-wyprawa':'start','turbo-deska':'go','dziki-do-lasu':'start','farma-edka':'go','mega-magnes':'start','kaucjomat':'go'}
  if(legacy[game]){
   const btn=document.createElement('button')
   btn.type='button'
   btn.dataset.ewQuick='1'
   btn.setAttribute('aria-haspopup','dialog')
   btn.textContent='?'
   btn.style.cssText='all:initial;box-sizing:border-box;display:none;position:fixed;z-index:90;width:45px;height:45px;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation;border:2px solid #fff9;border-radius:50%;background:linear-gradient(#2c4470,#101733);color:white;box-shadow:0 3px 0 #09112a,0 5px 12px #02061c52;font:900 28px/1 system-ui;'
   document.body.append(btn)
   function refresh(){
    if(open||document.hidden)return
    if(!btn.isConnected)document.body.append(btn)
    const start=document.getElementById(legacy[game])
    const r=start?.getBoundingClientRect()
    if(!r?.width||!r.height||!start.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))){
     btn.style.display='none'
     return
    }
    const label=isEN()?'How to play':'Jak grać?'
    if(btn.title!==label){btn.title=label;btn.setAttribute('aria-label',label)}
    const obstacles=Array.from(document.querySelectorAll('button,a,[role=button],input,select')).filter(x=>x!==btn&&x.offsetWidth&&x.offsetHeight).map(x=>x.getBoundingClientRect())
    for(const [x,y] of [[1,0],[1,1],[0,1],[0,0],[1,2],[0,2],[1,3],[0,3],[1,4],[0,4]]){
     const left=x?innerWidth-62:17,top=[16,innerHeight-65,76,innerHeight-125,93][y]
     if(obstacles.some(o=>o.right>left-7&&o.x<left+52&&o.bottom>top-7&&o.y<top+52))continue
     btn.style.left='max('+left+'px,env(safe-area-inset-left,0px))'
     btn.style.top='max('+top+'px,env(safe-area-inset-top,0px))'
     btn.style.display='flex'
     return
    }
    btn.style.display='none'
   }
   refresh()
   window.addEventListener('resize',refresh)
   window.addEventListener('click',()=>requestAnimationFrame(refresh),true)
   setInterval(refresh,650)
  }

  // Zachowaj oryginalną pomoc i mechanikę pauzy w trakcie rundy.
  const button=b=>b?.closest?.('button,a,[role=button]')
  window.addEventListener('click',e=>{
   const b=button(e.target)
   if(!b||restore===b||e.defaultPrevented||open||b.closest('dialog'))return
   const label=[b.innerText,b.title,b.getAttribute('aria-label')].map(x=>(x||'').trim())
   const matches=label.some(s=>/^(jak grać|zasady(?: gry)?|pomoc|how to play|rules|help|instructions|sterowanie|controls)\??$/i.test(s))
   const act=[b.id,b.dataset.a,b.dataset.action,b.dataset.do].some(x=>/^(help|rules|how|howto|instructions|how-play|btnHelp|howToPlay)$/i.test(x||''))
   if(!matches&&!act&&!label.includes('?'))return
   if(!matches&&!act&&label.some(s=>s.length>1))return
   e.stopImmediatePropagation();e.preventDefault()
   show(game,b,null)
  },true)
  return
 }
 const both=(pl,en)=>'<span data-l="pl">'+pl+'</span><span data-l="en" lang="en">'+en+'</span>'
 for(const card of document.querySelectorAll('#gry .game-tile')){
  const play=card.querySelector('.zone-play')
  const start=play?.querySelector('a.game-start')
  if(!start)continue
  const slug=new URL(start.href,location.href).pathname.split('/')[2]
  if(!rules[slug])continue
  let btn=play.querySelector('.zone-help')
  if(!btn){
   btn=document.createElement('button')
   btn.type='button'
   btn.className='zone-help'
   btn.innerHTML=icon('book').replace('<svg ','<svg class="gi" ')+both('Jak grać?','How to play')+'<span class="game-sr"> · '+escape(rules[slug][0][0])+'</span>'
   play.append(btn)
  }
  btn.setAttribute('aria-haspopup','dialog')
  btn.dataset.rules=slug
  btn.addEventListener('click',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return
   e.preventDefault()
   show(slug,btn,card)
  })
 }
})()

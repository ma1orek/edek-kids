const iconPaths={
 play:'<path fill="currentColor" d="M8 5Q8 1 12 3L29 14Q32 16 29 18L12 29Q8 31 8 27Z"/>',
 team:'<circle cx="11" cy="10" r="6" fill="currentColor"/><path fill="currentColor" d="M1 26C1 14 21 14 21 26Q21 29 11 29T1 26ZM21 7A5 5 0 1 1 21 15M24 28Q24 21 20 19Q31 17 31 26Q31 28 24 28Z"/>',
 book:'<path d="M16 9Q9 4 2 7V26Q9 23 16 28Q22 23 30 26V7Q23 4 16 9V28M7 12L11 13M7 17L11 18M21 13L25 12M21 18L25 17"/>',
 moon:'<path fill="#ffe899" stroke="#fff3c6" d="M19 3A13 13 0 1 0 29 22A14 14 0 0 1 19 3Z"/><path fill="#ffb542" stroke="none" d="M25 2L27 8L32 10L27 12L25 18L23 12L18 10L23 8Z"/>',
 pause:'<rect x="7" y="5" width="6" height="22" rx="2" fill="currentColor"/><rect x="19" y="5" width="6" height="22" rx="2" fill="currentColor"/>',
 star:'<path stroke="#ffefae" fill="#ffbc3d" d="M16 2L21 11L31 12L24 19L25 29L16 24L7 29L8 19L1 12L11 11Z"/>',
 pads:'<ellipse cx="9" cy="21" rx="7" ry="5" fill="#5be0d9"/><ellipse cx="23" cy="11" rx="7" ry="5" fill="#ffaf52"/><path d="M11 12L6 10M21 20L26 22"/>',
 tune:'<path d="M11 23V7L27 3V19M11 12L27 8"/><ellipse cx="7" cy="24" rx="5" ry="4" fill="currentColor"/><ellipse cx="23" cy="20" rx="5" ry="4" fill="currentColor"/>',
 gate:'<path d="M4 28V12Q4 2 16 2T28 12V28M4 28H10M22 28H28M10 17H22L17 12M22 17L17 22"/>',
 check:'<path d="M5 16L13 24L28 8" stroke-width="5"/>',
 eye:'<path d="M2 17Q16 -1 30 17Q16 34 2 17Z" fill="#ffb748" stroke="#fff1bc"/><ellipse cx="16" cy="17" rx="3.3" ry="8" fill="#241834" stroke="none"/>',
 hide:'<path d="M2 27L18 3M14 3L30 27H2M11 27L16 16L21 27"/>',
 vacuum:'<ellipse cx="16" cy="13" rx="14" ry="8"/><path d="M2 13V20C2 31 30 31 30 20V13M10 24H16"/><ellipse cx="16" cy="11" rx="5" ry="3" fill="#ff786c"/>',
 yarn:'<circle cx="15" cy="15" r="12"/><path d="M5 20Q8 9 23 6M10 26Q12 15 26 11M4 9L9 12M14 19L22 24M18 15L26 20M18 27Q25 32 31 27"/>',
 jump:'<path d="M4 16L16 3L28 16H21V25H11V16Z" fill="currentColor"/><path d="M3 23L6 28M29 23L26 28M12 30H20"/>',
 sneak:'<g fill="currentColor" stroke="none"><ellipse transform="rotate(-16 9 12)" cx="9" cy="12" rx="5" ry="7"/><circle cx="12" cy="23" r="3.5"/><ellipse transform="rotate(16 24 9)" cx="24" cy="9" rx="5" ry="7"/><circle cx="21" cy="20" r="3.5"/></g>',
 trophy:'<path d="M9 4H23V12Q23 20 16 22Q9 20 9 12ZM9 7H2Q2 16 9 16M23 7H30Q30 16 23 16M16 22V28M10 29H22"/>',
 retry:'<path d="M5 15A11 11 0 1 1 9 25M4 5V15H14" stroke-width="3.5"/>',
 back:'<path d="M13 6L3 16L13 26M4 16H29"/>',
 exit:'<path d="M12 5H5V27H12M13 16H29L22 9M29 16L22 23"/>',
 lock:'<rect x="6" y="14" width="20" height="15" rx="4"/><path d="M10 14V9A6 6 0 0 1 22 9V14M16 20V23"/>',
 time:'<circle cx="16" cy="17" r="12"/><path d="M16 10V18L21 20M11 2H21"/>'
}
export const art=k=>'<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+(iconPaths[k]||'')+'</svg>'
const $=id=>document.getElementById(id)
export function face(el,k,label){
 el.innerHTML=art(k)+(label?'<span>'+label+'</span>':'')
}
export function nav(T,record){
 face($('solo'),'play',T('Graj solo','Play solo'))
 face($('online'),'team',T('Zagraj online','Play online'))
 $('online').insertAdjacentHTML('beforeend','<small>2–5</small>')
 face($('rules'),'book')
 $('rules').insertAdjacentHTML('beforeend','<svg class="thread" viewBox="0 0 70 48" fill="none" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M2 32Q28 52 52 31C76 9 43 2 44 24Q45 40 66 40" stroke="#351637" stroke-width="8"/><path d="M2 32Q28 52 52 31C76 9 43 2 44 24Q45 40 66 40" stroke="#fa4b64"/><path d="M5 31Q25 47 44 35M46 20Q50 9 56 15" stroke="#ffb5a2" stroke-width="2"/></svg>')
 $('rules').title=T('Jak grać?','How to play')
 face($('pause'),'pause')
 face($('jump'),'jump',T('Skok','Jump'))
 face($('sneak'),'sneak',T('Skradaj','Sneak'))
 face($('throw'),'yarn',T('Kłębek','Yarn'))
 $('clock').querySelector('i').innerHTML=art('moon')
 $('record').hidden=!record
 if(record)$('record').innerHTML=art('trophy')+T('Rekord ','Best ')+record
 $('keys').innerHTML=[['WASD',T('Ruch','Move')],[T('Spacja','Space'),T('Skok','Jump')],['Shift',T('Skradanie','Sneak')],['E',T('Kłębek','Yarn')]].map(([k,t])=>'<span><kbd>'+k+'</kbd>'+t+'</span>').join('')
 $('steps').dataset.track=''
 $('steps').innerHTML=['star','pads','tune'].map(k=>'<i>'+art(k)+'</i>').join('')
 $('stick').ariaLabel=T('Ruch','Move')
}
export function decorate(k,g,T,record,lead){
 let help=k==='help',won=g.won===1,end=k==='end',l=g.level
 $('sheet').dataset.mode=end?(won?'win':'loss'):k
 $('crest').innerHTML=art(help?'book':end?(won?'trophy':'moon'):'pause')
 const row=(icon,title,sub)=>'<div>'+art(icon)+'<span><b>'+title+'</b><small>'+sub+'</small></span></div>'
 let html=''
 if(help){
  html=row('star',T('Wskocz na książki','Jump onto the books'),T('WASD lub drążek do ruchu. Spacja lub przycisk skoku.','Move with WASD or the stick. Use Space or tap Jump.'))+
  row('eye',T('Kot patrzy? Zastygnij!','The cat is watching!'),T('Trzymaj Shift lub „Skradaj”. Schowaj się w namiocie.','Hold Shift or Sneak to tiptoe. Tents are safe.'))+
  row('vacuum',T('Przeskocz odkurzacz','Jump over the vacuum'),T('Od bramy 2 wciśnij E lub „Kłębek”. Odciągniesz kota i odkurzacz.','From gate two, press E or tap Yarn to distract both.'))+
  row('team',T('Cała piątka do bramy','Get everyone to the gate'),T('Każdy gracz musi dojść do wyjścia. Reszta Edków podąża za wami.','All players must reach the exit. The other robots follow you.'))
 }else if(end){
  let stats=[['gate',T('Bramy','Gates'),(l+Number(g.open))+'/3'],['time',T('Czas','Time'),g.t.toFixed(1).replace('.',T(',','.'))+' s'],['eye',T('Wpadki','Catches'),g.hits],['yarn',T('Rzuty','Throws'),g.decoys]]
  if(won&&!g.practice)html='<div class="points"><b>'+g.score+T(' pkt',' pts')+'</b><span>'+art('trophy')+T('Rekord ','Best ')+record+'</span></div>'
  html+='<div class="stats">'+stats.map(([icon,name,value])=>'<div>'+art(icon)+'<b>'+value+'</b><small>'+name+'</small></div>').join('')+'</div>'
 }else if(k==='pause')html='<div class="progress">'+['star','pads','tune'].map((n,i)=>'<i class="'+(i<l||i===l&&g.open?'done':i===l?'now':'')+'">'+art(i<l?'check':n)+'</i>').join('')+'</div>'
 $('detail').innerHTML=html
 const keys=help?['check','pads','tune']:end?(lead?['retry','back','back']:['back']):k==='pause'?['play','retry','exit']:['back']
 Array.from($('choices').children).forEach((el,i)=>face(el,keys[i],el.textContent))
}

export function hud(g,p,T,at){
 let l=g.level,r=g.open
 if($('badge').dataset.index!==String(l)+r){
  $('badge').dataset.index=String(l)+r
  $('badge').innerHTML=r?art('gate'):'<strong>'+(l+1)+'</strong><em>/3</em>'
 }
 const track=l+'-'+r
 if($('steps').dataset.track!==track){
  $('steps').dataset.track=track
  Array.from($('steps').children).forEach((el,i)=>{
   let done=i<l||i===l&&r;el.className=done?'done':i===l?'now':''
   el.innerHTML=art(done?'check':['star','pads','tune'][i])
  })
 }
 $('task').classList.toggle('open',r)
 $('clock').classList.toggle('late',g.left<21)
 $('clock').style.setProperty('--time',Math.ceil(g.left/165*360)+'deg')
 $('keys').lastElementChild.hidden=l===0
 let lock=l===0,wait=p.cool>0||!!g.orb,bt=$('throw')
 const key=[lock,wait,T(1,2)].join()
 if(key!==bt.dataset.key){
  bt.dataset.key=key
  face(bt,'yarn',T('Kłębek','Yarn'));bt.disabled=lock||wait
  if(lock)bt.insertAdjacentHTML('beforeend','<i>'+art('lock')+'2</i>')
 }
 bt.querySelector('span').textContent=lock?T('Kłębek','Yarn'):wait?Math.ceil(Math.max(p.cool,4.4-(g.orb?.age??5)))+' s':T('Kłębek','Yarn')
 bt.style.setProperty('--rest',Math.round(Math.max(0,6-p.cool)*60)+'deg')
 $('sneak').classList.toggle('held',p.quiet)
 $('warn').classList.toggle('eyes',!p.safe&&p.heat>.06)
 $('warn').style.setProperty('--heat',Math.round(p.heat*100)+'%')
 $('catch').classList.toggle('hit',p.hurt>.06)
 $('feedback').classList.toggle('bad',['swept','caught','late'].includes(g.event))
 const [x,y]=at,side=x<-.89?'left':x>.89?'right':''
 let el=$('target')
 el.dataset.side=side
 const close=!side&&Math.abs(x-at[4])*innerWidth<Math.max(98,innerHeight*.19)&&Math.abs(Math.max(-.38,Math.min(.36,y))-at[5])*innerHeight<Math.max(110,innerHeight*.3)
 el.hidden=p.wait||close
 let lab=side||r?'➜':l===2?g.pads+1:l===1?g.pads+1:'★'
 el.textContent=lab
 el.style.left=side?(side==='right'?'94%':'6%'):Math.max(7,Math.min(93,50*(x+1)))+'%'
 el.style.top=Math.max(32,Math.min(69,50*(1-y)))+'%'
}

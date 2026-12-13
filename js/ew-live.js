/* EDEK World. Równoległe próby na tej samej mapie. Tylko liczbowe pozycje, postęp i wynik. */
;(() => {
 'use strict'
 const P=window.EdekParty
 if(!P||window.EWMatch)return
 const guest=id=>P.state.host!==id
 const own=()=>P.state.me
 const slug=location.pathname.split('/')[2]
 const pl=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang)!=='en'
 const t=(a,b)=>pl?a:b
 const unit=v=>Math.min(1,Math.max(0,Number.isFinite(v)?v:0))
 const val=v=>Math.round(Math.max(-99999999,Math.min(99999999,Number.isFinite(v)?v:0)))
 const game=()=>window.EWLiveGame
 const colors=['#ffd848','#66e8f3','#ff8fb1','#9be86a','#b69cff','#ff9d4d','#4da3ff','#f4f4f4']
 let round=0,clock,root,panel,end,people=new Map(),seq=0,before='',lastSent=0
 function node(tag,c='',text=''){
  const n=document.createElement(tag);n.className=c;n.textContent=text;return n
 }
 function avatar(id){
  const n=node('img'),v=Math.max(0,P.avatarOf(id))
  n.src='/profil/av/'+Math.floor(v/8)+'.webp';n.alt='';n.style.background=colors[v%8]
  return n
 }
 function mount(){
  const m=node('div');m.id='ew-live';document.body.append(m);root=m.attachShadow({mode:'open'})
  root.innerHTML=`<style>
  :host{font:800 14px/1.14 EWText,system-ui,sans-serif;color:white;text-shadow:none;text-transform:none;letter-spacing:normal}
  *{box-sizing:border-box}
  aside{position:fixed;z-index:2147482000;right:max(6px,env(safe-area-inset-right));top:50%;transform:translateY(-50%);display:grid;gap:4px;pointer-events:none}
  .racer{position:relative;width:136px;padding:5px 6px;border-radius:12px;background:linear-gradient(130deg,#0f2050ee,#1f307fee);border:1px solid #799dffc9;box-shadow:0 3px 12px #020e3e3d}
  .name{text-overflow:ellipsis;white-space:nowrap;overflow:hidden;font-size:12px;color:white}
  .mini{position:relative;margin:4px 0;height:40px;border-radius:7px;background:radial-gradient(1px 1px at 25% 80%,#fff7 95%,transparent) 0 0/24px 23px,linear-gradient(120deg,#114677,#393590);overflow:hidden}
  img{width:36px;height:36px;border-radius:50%;border:2px solid white;object-fit:cover}
  .mini img{position:absolute;height:23px;width:23px;left:var(--x);top:var(--y);transition:top .13s linear,left .13s linear;box-shadow:0 2px 6px #0512336b}
  .score{display:flex;align-items:center;gap:6px;color:#ffdf49;font-variant-numeric:tabular-nums}
  .track{flex:1;background:#ffffff35;border-radius:12px;overflow:hidden}
  .track i{display:block;height:6px;background:#51f7f0;transition:width .14s linear}
  dialog{position:fixed;inset:0;margin:auto;background:linear-gradient(135deg,#203b94,#0d1848);color:white;border:2px solid #709fffa1;border-radius:26px;padding:18px;width:min(94vw,422px);max-height:94dvh;text-align:center;overflow:auto;touch-action:pan-y}
  dialog::backdrop{background:#080e34ac;backdrop-filter:blur(4px)}
  h2{color:#ffdc4c;font:400 29px/1 EWShow,sans-serif;margin:0 0 12px}
  .line{display:flex;align-items:center;gap:8px;padding:6px 9px;margin:5px 0;background:#ffffff16;border-radius:15px;text-align:left}
  .line.mine{background:#51f7f03b;outline:1px solid #51f7f0}
  .line b{margin-left:auto;color:#ffde4f;font-size:20px}
  p{margin:12px 0}
  button{cursor:pointer;background:#ffdd49;color:#091951;border:0;border-radius:16px;box-shadow:0 4px #f08a2c;min-height:48px;width:100%;font:400 23px EWShow,system-ui,sans-serif}
  @media(max-width:740px),(max-height:540px){.racer{width:91px;padding:4px}.mini{height:28px}.mini img{--size:18px;width:18px;height:18px;border-width:1px}.name{font-size:10px}.score{font-size:12px}.line{padding:4px 8px}dialog{padding:12px}}
  @media(max-width:540px) and (orientation:portrait){aside{top:24%;transform:none}.racer{width:83px}}
  aside.row{top:auto;bottom:max(4px,env(safe-area-inset-bottom));right:auto;left:48%;transform:translateX(-50%);display:flex}
  aside.row .racer{width:clamp(74px,16vw,128px)}
  @media(orientation:portrait){
   aside.row{top:calc(110px + env(safe-area-inset-top));bottom:auto;left:50%}
   aside.row.rush{top:calc(50px + env(safe-area-inset-top))}
   aside.row .racer{width:clamp(74px,25vw,100px)}
  }
  @media(orientation:landscape) and (min-height:541px){
   aside.row.rush{left:50%}
   aside.row.rush .racer{width:clamp(70px,9vw,112px)}
  }
  @media(orientation:landscape) and (max-height:540px){
   aside.row.rush{left:27%}
   aside.row.rush .racer{width:clamp(68px,11vw,120px)}
  }
  @media(orientation:landscape) and (max-height:540px){
   aside.row .racer{display:grid;grid-template-columns:30px 1fr;gap:3px;padding:3px 5px}
   aside.row .mini{grid-column:1/2;grid-row:1/3;margin:0;height:30px}
   aside.row .score{gap:3px}
   aside.row .name{width:100%;min-width:0}
   aside.row.rush .racer{width:clamp(74px,13vw,106px)}
   aside.row.rush .name{grid-column:1/3}
   aside.row.rush .mini{grid-row:2/3;height:23px}
  }
  </style><aside></aside><dialog aria-labelledby="winner"><h2 id="winner"></h2><section></section><p></p><button></button></dialog>`
  panel=root.querySelector('aside');end=root.querySelector('dialog')
  if(['edek-rush','noc-w-muzeum','pod-ziemia'].includes(slug))panel.className=slug==='edek-rush'?'row rush':'row'
  end.oncancel=e=>e.preventDefault()
  const back=end.querySelector('button')
  back.onclick=()=>{if(!guest(own())&&[...people.values()].every(o=>o.done))P.returnToRoom();else{end.close();P.open()}}
  for(const type of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click'])end.addEventListener(type,e=>e.stopPropagation())
 }
 function add(id){
  const card=node('div','racer'),name=node('div','name',P.nameOf(id)),mini=node('div','mini'),img=avatar(id),score=node('div','score'),bar=node('div','track'),progress=node('i'),num=node('span','','0')
  bar.append(progress);score.append(bar,num);mini.append(img);card.append(name,mini,score)
  if(own()!==id)panel.append(card)
  people.set(id,{id,card,img,score:num,bar:progress,value:0,done:false,frame:-1})
 }
 function board(){
  const list=[...people.values()].sort((a,b)=>b.value-a.value)
  if(!people.get(own())?.done)return
  const over=list.every(p=>p.done)
  panel.hidden=true;panel.style.display='none'
  if(over&&P.showResults){
   if(end.open)end.close()
   if(P.showResults(list.map(p=>({id:p.id,score:p.value}))))return
  }
  end.querySelector('h2').textContent=over?t('Wyniki','Results'):t('Twój wynik jest gotowy!','You finished!')
  const lines=list.map(p=>{
   const line=node('div','line'+(p.id===own()?' mine':''))
   line.append(avatar(p.id),node('span','',P.nameOf(p.id)+(p.id===own()?t(' (Ty)',' (You)'):'')),node('b','',String(p.value)),node('span','',p.done?'✓':'…'))
   return line
  })
  end.querySelector('section').replaceChildren(...lines)
  const winners=list.filter(p=>p.value===list[0].value)
  end.querySelector('p').textContent=over?(winners.length>1?t('Remis!','Tie!'):t('Wygrywa ','Winner • ')+P.nameOf(winners[0].id)+'!'):t('Czekamy na pozostałych graczy…','Waiting for the other players…')
  end.querySelector('button').textContent=over&&!guest(own())?t('Razem do pokoju','Back to the room together'):t('Pokaż pokój','Show room')
  if(!end.open&&!P.isOpen)end.showModal()
 }
 function paint(id,f){
  const p=people.get(id)
  if(!p||!Array.isArray(f)||f.length!==6||!f.every(Number.isFinite)||f[0]<=p.frame||p.done)return
  p.frame=f[0];p.value=val(f[1]);p.done=f[5]===1
  p.score.textContent=(p.done?'✓ ':'')+p.value
  p.img.style.setProperty('--x','calc('+unit(f[3])+' * (100% - var(--size,23px)))')
  p.img.style.setProperty('--y','calc('+unit(f[4])+' * (100% - var(--size,23px)))')
  p.bar.style.width=(p.done?100:Math.round(unit(f[2])*100))+'%'
  board()
 }
 function sample(){
  if(!P.state.connected||!round||!people.size)return
  const local=people.get(own())
  if(!local)return
  if(!local.done){
   const f=game().sample()
   if(!f)return
   local.last=[++seq,val(f.score),unit(f.progress),unit(f.x??f.progress),unit(f.y??.5),f.done?1:0]
   paint(own(),local.last)
  }
  const key=local.last.slice(1).join(',')
  if(before!==key||performance.now()-lastSent>1600){
   if(P.send({tag:'live1',r:round,f:local.last})){before=key;lastSent=performance.now()}
  }
 }
 function stop(){
  P.hideResults?.()
  clearInterval(clock);round=0;people.clear();game()?.stop?.()
  if(root){end.close();root.host.remove();root=null}
 }
 function begin(seed){
  if(round||!game())return
  round=seed;mount();P.state.players.forEach(add)
  game().start(seed)
  clock=setInterval(sample,110)
 }
 window.EWMatch=Object.freeze({
  get ready(){return !!game()&&game().ready!==false},
  start(){
   if(guest(own())||round)return
   const seed=crypto.getRandomValues(new Uint16Array(1))[0]||1
   if(P.send({tag:'live1',r:seed,begin:1}))begin(seed)
  }
 })
 addEventListener('edek:party',({detail:d})=>{
  if(d.type==='state'&&round){
   if(!d.state.connected||d.state.players.length<2){stop();return}
   for(const [id,p] of people)if(!d.state.players.includes(id)){p.card.remove();people.delete(id)}
   board()
  }
  if(d.type!=='message'||d.payload?.tag!=='live1')return
  const m=d.payload
  if(m.begin===1&&P.justStarted&&d.from===P.state.host&&Number.isInteger(m.r)&&m.r>0&&m.r<65536)return begin(m.r)
  if(round&&m.r===round)paint(d.from,m.f)
 })
})()

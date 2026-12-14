// Invite-only Sumo, Edek Stars, Splash Squad and EDEK Geo 2.0 rooms. Only encrypted setup messages pass through the rendezvous service.
// Positions and controls stay on direct, data-only connections to the host.
(()=>{
'use strict'
const page=location.pathname.split('/')[2],endpoint=document.querySelector('meta[name=ew-party]')?.content
if(window.EdekParty || !endpoint || !['balonowe-sumo','edek-stars','wodna-arena','edek-geo'].includes(page))return
const games={'balonowe-sumo':[4,'Balonowe sumo','Bubble Bump'],'edek-stars':[4,'Edek Stars','Edek Stars'],'wodna-arena':[4,'Wodna arena','Splash Squad'],'edek-geo':[2,'EDEK Geo 2.0','EDEK Geo 2.0']}
const geo=page==='edek-geo',capacity=games[page][0]
const stars=page==='edek-stars',water=page==='wodna-arena',channelName=geo?'edek-geo':water?'edek-splash':stars?'edek-stars':'edek-sumo',namespace=geo?'geo/':water?'water/':stars?'stars/':''
function t(a,b){return document.documentElement.lang==='pl'?a:b}
const code=x=>String(x||'').trim().toUpperCase().replace(/[- ]/g,'')
const valid=s=>/^[A-HJ-NP-Z2-9]{12}$/.test(s)
const incoming=code(new URLSearchParams(location.hash.slice(1)).get('party'))
const bytes=n=>crypto.getRandomValues(new Uint8Array(n))
const hex=a=>Array.from(a,x=>x.toString(16).padStart(2,'0')).join('')
const utf=s=>new TextEncoder().encode(s)
const hash=s=>crypto.subtle.digest('SHA-256',utf(s)).then(x=>new Uint8Array(x))
const sleep=t=>new Promise(resolve=>setTimeout(resolve,t))
const idle=Object.freeze({connected:false,room:'',me:'',host:'',players:Object.freeze([]),game:'',locked:false,capacity:0})
let state=idle,session,message='',shadow,modal,pane
const invite=()=>state.connected?location.origin+'/gry/'+page+'/#party='+state.room:''
function emit(detail){window.dispatchEvent(new CustomEvent('edek:party',{detail}))}
function update(next){
 state=Object.freeze(next)
 emit({type:'state',state})
 draw()
}
async function signal(s,op,extra={}){
 const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain'},credentials:'omit',
  cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8500),keepalive:op==='close',
  body:JSON.stringify({op,key:s.key,room:s.slot,...extra})})
 if(!response.ok)throw Error(String(response.status))
 return response.json()
}
async function seal(s,id,desc){
 const iv=bytes(12)
 const body=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:utf(id)},s.cipher,utf(desc.sdp)))
 return btoa(String.fromCharCode(...iv,...body))
}
async function unseal(s,id,type,data){
 const b=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
 const decoded=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12),additionalData:utf(id)},s.cipher,b.subarray(12))
 const sdp=new TextDecoder().decode(decoded)
 if(!/^m=application /m.test(sdp)||/^m=(?!application )/m.test(sdp))throw Error('format')
 return {type,sdp}
}
function end(msg='',reopen=false){
 const s=session
 session=null
 if(s){
  s.resumePoll?.()
  if(s.owner&&s.created)signal(s,'close').catch(()=>{})
  for(const p of s.peers.values()){clearTimeout(p.timer);p.pc.close()}
  s.peers.clear()
 }
 if(location.hash.startsWith('#party='))history.replaceState(null,'',location.pathname+location.search)
 message=msg;update(idle)
 if(reopen)show()
}
function leave(){end();modal?.close()}
function fail(s,e){
 if(s!==session)return
 const msg=e.message==='404'?t('Pokój wygasł. Poproś o nowy kod.','Room expired. Ask for a new code.'):
 ['423','429','full'].includes(e.message)?t('Pokój jest pełny albo zamknięty.','Room full or locked.'):
 (water||geo)?t('Nie udało się połączyć. Spróbuj w tej samej sieci Wi-Fi lub zagraj solo.','Connection failed. Try the same Wi-Fi or play solo.'):
 t('Nie udało się połączyć. Spróbuj w tej samej sieci Wi-Fi lub zagraj we dwoje na jednym urządzeniu.','Connection failed. Try the same Wi-Fi or play on one device.')
 end(msg,true)
}
function dispatch(p,obj){
 const dc=p.channel
 if(dc?.readyState!=='open'||dc.bufferedAmount>98304)return false
 try{const data=JSON.stringify(obj);if(data.length>12340)return false;dc.send(data);return true}catch{return false}
}
function connected(s,players,locked){
 if(s!==session)return
 const first=!state.connected,filled=players.length===capacity&&state.players.length<capacity
 if(first)history.replaceState(null,'','#party='+s.code)
 message=''
 update({connected:true,me:s.me,room:s.code,players:Object.freeze(players),host:'host',game:page,locked,capacity})
 if(first&&!s.owner||geo&&filled)modal?.close()
 // Geo opens its own lobby dialog on the state event. Keep the invite on top while waiting.
 if(geo&&s.owner&&!filled&&players.length===1&&modal?.open){modal.close();modal.showModal()}
}
function publish(s){
 if(s!==session||!s.owner)return
 const live=[...s.peers.values()].filter(p=>p.joined)
 const players=['host',...live.map(p=>p.id)]
 // Geo needs exactly two peers. Stop accepting invitations until that seat is free.
 if(geo){
  const closed=s.locked||players.length===capacity
  if(!!s.closed!==closed){
   s.closed=closed
   s.sync=(s.sync||Promise.resolve()).then(()=>session===s&&signal(s,'lock',{locked:closed})).then(()=>{if(!closed)s.resumePoll?.()}).catch(()=>{})
  }
 }
 for(const p of live)dispatch(p,{type:'members',players,locked:s.locked})
 connected(s,players,s.locked)
}
function drop(s,p){
 if(s!==session||s.peers.get(p.id)!==p)return
 clearTimeout(p.timer);s.peers.delete(p.id);p.pc.close()
 if(!s.owner)return fail(s,Error('lost'))
 if(!s.locked)s.resumePoll?.()
 if(p.joined)publish(s)
}
function slot(s,id){
 const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.cloudflare.com:3478'}]})
 const p={pc,id,joined:false,timer:null,channel:null}
 s.peers.set(id,p)
 pc.onconnectionstatechange=()=>{if(['closed','failed'].includes(pc.connectionState))drop(s,p)}
 p.timer=setTimeout(()=>drop(s,p),24500)
 const bind=channel=>{
  if(p.channel||channel.label!==channelName){channel.close();return}
  p.channel=channel
  channel.onclose=()=>drop(s,p)
  channel.onopen=()=>{
   if(session!==s||s.peers.get(id)!==p)return pc.close()
   if(!s.owner)return
   if(s.locked||state.players.length>=capacity)return drop(s,p)
   clearTimeout(p.timer);p.joined=true;publish(s)
  }
  let last=0,count=0
  channel.onmessage=e=>{
   if(session!==s||s.peers.get(id)!==p||typeof e.data!=='string'||e.data.length>12340)return
   if(performance.now()-last>1000){count=0;last=performance.now()}
   if(++count>40)return
   let m
   try{m=JSON.parse(e.data)}catch{return}
   if(!m||typeof m!=='object')return
   if(!s.owner&&m.type==='members'&&Array.isArray(m.players)){
    const a=m.players
    if(a[0]!=='host'||!a.includes(s.me)||a.length>capacity||!a.slice(1).every(v=>typeof v==='string'&&/^[a-f0-9]{24}$/.test(v)))return
    clearTimeout(p.timer);p.joined=true;connected(s,a,!!m.locked)
   }else if(p.joined&&m.type==='game'&&(geo?m.payload?.game==='edek-geo':stars?m.payload?.tag==='stars2':water?m.payload?.g==='wa26wave':m.payload?.bb===1)){
    emit({type:'message',from:s.owner?p.id:'host',payload:m.payload})
   }
  }
 }
 if(!s.owner)bind(pc.createDataChannel(channelName))
 else pc.ondatachannel=e=>bind(e.channel)
 return p
}
async function gather(s,p){
 const pc=p.pc
 await pc.setLocalDescription(s.owner?await pc.createAnswer():await pc.createOffer())
 if(pc.iceGatheringState!=='complete'){
  await Promise.race([sleep(2400),new Promise(resolve=>{pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')resolve()}})])
 }
 return seal(s,p.id,pc.localDescription)
}
async function answer(s,{id,data}){
 if(session!==s||s.peers.has(id)||s.peers.size>=capacity-1||s.locked)return
 const p=slot(s,id)
 try{
  await p.pc.setRemoteDescription(await unseal(s,id,'offer',data))
  const reply=await gather(s,p)
  if(session===s)await signal(s,'answer',{id,data:reply})
 }catch{drop(s,p)}
}
async function host(s){
 await signal(s,'create')
 s.created=true
 if(session!==s){signal(s,'close').catch(()=>{});return}
 publish(s)
 let errors=0
 while(session===s){
  if(s.locked||s.peers.size===capacity-1){
   // A seat can reopen before the next keepalive. Wake up before the guest gives up.
   await new Promise(resolve=>{
    const timer=setTimeout(resolve,18000)
    s.resumePoll=()=>{clearTimeout(timer);resolve()}
   })
   s.resumePoll=null
  }else await sleep(1800)
  if(session!==s)return
  try{
   const r=await signal(s,'poll')
   errors=0
   for(const offer of r.offers)answer(s,offer).catch(()=>{})
  }catch(e){if(++errors>=4||e.message==='404')throw e}
 }
}
async function join(s){
 const id=s.me,p=slot(s,id),data=await gather(s,p)
 if(s!==session)return
 await signal(s,'offer',{id,data})
 for(let i=0;i<20&&s===session;i++){
  await sleep(615)
  if(session!==s)return
  const result=await signal(s,'check',{id})
  if(result.answer){
   await p.pc.setRemoteDescription(await unseal(s,id,'answer',result.answer))
   return
  }
 }
 throw Error('timeout')
}
async function connect(room=''){
 if(session)return
 if(room&&!valid(code(room)))return
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
 const s=session={owner:!room,me:room?hex(bytes(12)):'host',key:hex(bytes(32)),peers:new Map(),locked:false,
  code:room?code(room):Array.from(bytes(12),v=>alphabet[v&31]).join('')}
 message=t('Łączę…','Connecting…');draw()
 try{
  s.slot=hex(await hash('ew/room/v1/'+namespace+s.code))
  s.cipher=await crypto.subtle.importKey('raw',await hash('ew/rtc/v1/'+namespace+s.code),'AES-GCM',false,['encrypt','decrypt'])
  if(s!==session)return
  if(s.owner)await host(s);else await join(s)
 }catch(e){fail(s,e)}
}
function send(m){
 const s=session
 if(!s||!state.connected)return false
 if(m.type==='data'){
  let sent=false
  for(const p of s.peers.values())if(p.joined)sent=dispatch(p,{type:'game',payload:m.payload})||sent
  return sent
 }
 if(!s.owner)return false
 if(m.type==='lock'||m.type==='remove'){
  s.locked=m.type==='remove'||!!m.value
  if(!geo)signal(s,'lock',{locked:s.locked}).then(()=>{if(!s.locked)s.resumePoll?.()}).catch(()=>{})
  if(m.type==='remove'&&s.peers.has(m.id))drop(s,s.peers.get(m.id))
  else publish(s)
  return true
 }
 return false
}

function element(tag,text,cls=''){
  const el=document.createElement(tag);el.className=cls;el.textContent=text;return el
}
function button(label,fn,cls=''){
  const b=element('button',label,cls);b.type='button';b.onclick=fn;return b
}
function speak(status){const el=shadow?.querySelector('[role=status]');if(el)el.textContent=status}
function draw(){
 if(!pane)return
 pane.replaceChildren()
 const st=state,lead=st.me===st.host
 if(!endpoint){pane.append(element('p',t('Tu działa tryb lokalny.','Local play is available here.')));return}
 if(!st.connected){
   if(session){pane.append(button(t('Anuluj','Cancel'),leave,'ghost'));speak(message);return}
   if(Object.hasOwn(games,page))pane.append(button(t('Stwórz pokój','Create a room'),()=>connect(),'sun'))
   const form=element('form',''),input=document.createElement('input')
   if(valid(incoming))input.value=incoming
   input.placeholder=t('Kod pokoju','Room code');input.maxLength=14;input.autocomplete='off'
   input.setAttribute('aria-label',input.placeholder);input.autocapitalize='characters';input.spellcheck=false
   const go=button(t('Dołącz','Join'),null);go.type='submit';form.append(input,go)
   form.onsubmit=e=>{e.preventDefault();if(!valid(code(input.value)))return speak(t('Kod ma 12 znaków.','Enter a 12-character code.'));connect(input.value)}
   pane.append(form,element('p',t('Graj tylko ze znajomymi. Bezpośrednie połączenie może ujawnić adres IP gospodarzowi i gościom. Gra nie korzysta z kamery ani mikrofonu.','Only play with people you know. A direct connection can reveal IP addresses to the host and guests. No camera or microphone is used.')))
 }else{
   const group=element('div','', 'pills')
   st.players.forEach((v,i)=>{
     const label=(v===st.host?'★ ':'')+(v===st.me?t('Ty','You'):t('Gracz ','Player ')+(i+1))
     group.append(lead&&v!==st.me?button(label+'  ×',()=>{if(confirm(t('Usunąć gracza i zamknąć pokój?','Remove this player and lock the room?')))send({type:'remove',id:v})},'ghost'):element('span',label))
   })
   pane.append(element('b',games[st.game][document.documentElement.lang==='pl'?1:2]+'   ·   '+st.players.length+'/'+st.capacity),group)
   if(!st.locked){
     pane.append(element('output',st.room.match(/.{4}/g).join(' ')))
     const row=element('div','', 'row')
     row.append(button(t('Kopiuj kod','Copy code'),()=>copy(st.room),'ghost'),button(t('Kopiuj link','Copy link'),()=>copy(invite()),'ghost'))
     pane.append(row)
   }
   pane.append(element('p',t('Kod tylko dla znajomych. Gospodarz musi pozostać w grze.','Keep the code private. The host must stay in the game.')))
   if(st.players.length>1)pane.append(button(t('Wróć do gry','Back to game'),()=>modal.close(),'sun'))
   const row=element('div','', 'row')
   if(lead)row.append(button(st.locked?t('Otwórz pokój','Unlock'):t('Zamknij wejście','Lock room'),()=>send({type:'lock',value:!st.locked}),'ghost'))
   row.append(button(t('Opuść pokój','Leave room'),leave,'ghost'));pane.append(row)
 }
 speak(message)
}
async function copy(txt){
 try{await navigator.clipboard.writeText(txt);speak(t('Skopiowano','Copied'))}
 catch{const input=document.createElement('input');input.readOnly=true;input.value=txt;pane.append(input);input.select();document.execCommand('copy')}
}
function mount(){
 if(shadow||!document.body)return
 const root=element('div','');root.id='ew-party';document.body.appendChild(root)
 shadow=root.attachShadow({mode:'open'})
 shadow.innerHTML=`<style>
 :host{font:800 16px/1.35 Nunito,system-ui,sans-serif;color-scheme:light}
 *{box-sizing:border-box}
 dialog{position:fixed;inset:0;width:min(94vw,424px);max-width:96vw;max-height:92dvh;overflow:auto;text-align:center;padding:22px;border:2px solid #fff4;border-radius:26px;color:white;background:linear-gradient(140deg,#172e78,#10163b 80%);box-shadow:0 16px 70px #08093980}
 dialog::backdrop{background:#010a28b3}
 header,.row,form,.pills{display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap}
 header{text-align:left;justify-content:space-between;font-size:21px;line-height:1.04;margin-bottom:16px}
 header small{font-size:11px;letter-spacing:1px;color:#75e9ff;display:block;margin-bottom:5px}
 button,input,select{min-height:44px;border:0;border-radius:14px;font:inherit;font-size:15px;cursor:pointer;min-width:0;padding:10px 13px}
 button{background:#66e8f3;color:#0c1a47;transition:filter .15s,transform .15s}
 button:hover{filter:brightness(1.09);transform:translateY(-1px)}
 form input,select{flex:1;background:#eef7ff;color:#0d204c;max-width:100%}
 form input{letter-spacing:1px;text-transform:uppercase}
 main{display:grid;grid-template-columns:100%;gap:12px}
 output{letter-spacing:2px;font:bold clamp(18px,5vw,25px)/1.2 ui-monospace,monospace;color:#ffe454;user-select:all}
 p{margin:0;color:#d8e6ff;font-size:14px;font-weight:600}
 .sun{background:#ffd848;box-shadow:0 3px #f29116;font-size:17px}
 .ghost,.pills span{background:#ffffff1a;color:white;font-size:14px}
 .pills span{padding:9px 13px;border-radius:14px}
 [role=status]{font-size:14px;color:#ffe997;margin-top:8px}
 </style><dialog><header><div><small style="margin:0 0 3px"><img src="/ew/word.webp" width="84" height="42" style="display:block;object-fit:contain;max-width:100%" alt="Edek World"></small>${t('Prywatny pokój','Private room')}</div></header><main></main><div role="status"></div></dialog>`
 modal=shadow.querySelector('dialog');pane=shadow.querySelector('main')
 const close=button('×',()=>modal.close(),'ghost');close.setAttribute('aria-label',t('Zamknij','Close'));shadow.querySelector('header').append(close)
 draw()
}
function show(){mount();draw();if(modal&&!modal.open)modal.showModal()}
window.EdekParty=Object.freeze({
 open:show,close(){modal?.close()},leave,
 get available(){return !!endpoint},get isOpen(){return !!modal?.open},
 get state(){return state}, get link(){return invite()},
 create(){if(!state.room)connect()},join(room){if(valid(code(room))&&!state.room)connect(room)},
 send(payload){return state.connected&&send({type:'data',game:state.game,payload})},
 switchGame(){return false}
})

function boot(){
 if(valid(incoming))show()
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-ew-party]'))show()})
}
for(const type of ['keydown','keyup','keypress'])window.addEventListener(type,e=>{if(modal?.open){e.stopImmediatePropagation();if(e.code==='Escape'){e.preventDefault();modal.close()}}},true)
window.addEventListener('pagehide',()=>{if(session)end()})
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()
})()

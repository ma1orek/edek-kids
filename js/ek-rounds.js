// Public Edek Kids games. One idempotent entry per completed game, including zero scores.
// The older, replay-verified podiums stay separate from the cross-game activity log.
(()=>{
'use strict'
if(window.EKRound)return
const api='https://merarobotics.com/.netlify/functions/edek-'
const page=location.pathname.split('/')[2], old=window.EdekWorld
const store=(k,v)=>{try{if(v===null)localStorage.removeItem(k);else if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}}
const read=(k,s)=>{try{return JSON.parse((s||localStorage).getItem(k))}catch{return null}}
const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('')
const valid=k=>typeof k==='string'&&/^[a-f0-9]{64}$/.test(k)
const integer=n=>Number.isSafeInteger(n)&&n>=0&&n<1e6
const profileKey='edek.scores.v3', joined=old?.profile?.logged
const account=joined&&(read('edek.account.v2',sessionStorage)||read('edek.account.v2'))
const slot=account?profileKey+'.member.'+account:profileKey
const host=read('edek.world.v1'), cart='turbo-wozek:league-'
const prev=read(slot)
const carry=account?null:valid(host?.id)?host.id:store(cart+'key-0')
const member=valid(prev?.key)?prev:{key:valid(carry)?carry:hex(32),alias:integer(host?.nick)?host.nick:valid(carry)&&integer(parseInt(store(cart+'alias-0'),10))?parseInt(store(cart+'alias-0'),10):crypto.getRandomValues(new Uint32Array(1))[0]%1e6}
store(slot,JSON.stringify(member))
const first='Zwinny Bystry Wesoły Złoty Sprytny Kosmiczny Turbo Odważny Leśny Szybki'.split(' ')
const last='Lis Jeż Ryś Smok Tygrys Kot Sokół Delfin Miś Królik'.split(' ')
const alias=n=>first[n%10]+' '+last[Math.floor(n/10)%10]+' '+String(Math.floor(n/100)).padStart(4,'0')
const name=r=>r.nick||alias(r.alias)
const notify=(type,detail)=>window.dispatchEvent(new CustomEvent('ek:'+type,{detail}))
const headers={'Content-Type':'application/json'}
const base=(slug,scope='all')=>({slug,scope,key:member.key,alias:member.alias})
async function post(route,body){
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),14500)
 try{
  const s=JSON.stringify(body)
  const r=await fetch(api+route,{method:'POST',headers,body:s,credentials:'omit',cache:'no-store',signal:ctrl.signal,referrerPolicy:'no-referrer',keepalive:s.length<28000})
  const data=await r.json()
  if(!r.ok)throw Object.assign(Error(data.error||'offline'),{status:r.status})
  return data
 }finally{clearTimeout(timeout)}
}
async function leaders(slug,scope='all',records=false){
 const data=await post('world',{...base(slug,scope),action:'list',...(records&&slug==='all'?{records:true}:{})})
 for(const row of [...data.rows,...(data.latest||[]),data.own].filter(Boolean))row.name=name(row)
 return data
}
async function rename(nick){
 const value=nick.normalize('NFC').trim()
 const data=await post('world',{...base('all'),action:'rename',nick:value})
 member.nick=value
 store(slot,JSON.stringify(member))
 notify('refresh',{})
 return data
}
const prefix='ek.pending.run.', inflight=new Map(),sessionQueue=new Map(), pendingProof=new Map()
const profileIds={farma:'EdekKids.Farma.Profile1',turbo:'EdekKids.Turbo.Badge2',dziki:'edek.dziki.profile'}
const profile=(kind,val)=>kind==='dziki'?(val?store(profileIds[kind],JSON.stringify(val)):read(profileIds[kind])):store(profileIds[kind],val)
const route=p=>p.kind==='farma'?'farma?level='+p.level+'&v=3':p.kind
function remember(kind,start){if(start?.profile)profile(kind,start.profile);return start}
function save(k,item){sessionQueue.set(k,item);store(prefix+k,JSON.stringify(item))}
function clear(k){sessionQueue.delete(k);store(prefix+k,null)}
async function proof(k,p){
 const first=pendingProof.get(k)
 if(first){const t=await first.catch(()=>null);pendingProof.delete(k);if(t?.ticket)p.ticket=t.ticket}
 if(!p.ticket){
  const t=remember(p.kind,await post(route(p),{op:'start',...p.start,profile:profile(p.kind)||''}))
  p.ticket=t.ticket
  // Offline play needs a fresh signed session before the old game can verify the replay.
  p.ready=Date.now()+(p.kind==='farma'?p.finish.moves.length*160:p.finish.ticks*(p.kind==='turbo'?11:20))
 }
 save(k,p)
 if(p.ready>Date.now())await new Promise(r=>setTimeout(r,Math.min(p.ready-Date.now(),120000)))
 const result=await post(route(p),{op:'finish',...p.finish,ticket:p.ticket})
 remember(p.kind,result)
 return result
}
function push(k){
 if(inflight.has(k))return inflight.get(k)
 const p=read(prefix+k)||sessionQueue.get(k)
 if(!p)return Promise.resolve()
 const task=(async()=>{
  try{
   const res=p.kind?await proof(k,p):await post('world',p)
   clear(k)
   if(!p.kind||p.kind==='farma')notify('saved',{slug:p.slug,score:p.score,verified:!!p.kind})
   return res
  }catch(e){
   if(e.status===400&&e.message==='time'&&p.kind&&Date.now()-p.at<86400000){p.ready=Date.now()+2000;save(k,p)}
   else if([400,403,413].includes(e.status)&&p.kind)clear(k)
   notify('pending',{slug:p.slug,verified:!!p.kind,error:e.message})
   throw e
  }finally{inflight.delete(k)}
 })()
 inflight.set(k,task)
 return task
}
async function flush(){
 if(!navigator.onLine)return
 const keys=new Set(sessionQueue.keys())
 try{for(const k of Object.keys(localStorage))if(k.startsWith(prefix))keys.add(k.slice(prefix.length))}catch{}
 for(const k of keys)try{await push(k)}catch{}
}
function record(slug,score,extra={},player=member,run=hex(16)){
 const current=read(slot)
 if(current?.key&&current.key!==member.key)return Promise.reject(Error('profile changed'))
 if(!Number.isFinite(score)||score<0||!valid(player.key))return Promise.reject(Error('result'))
 const item={...base(slug),action:'record',run,score:Math.floor(score),key:player.key,alias:player.alias,...extra}
 save(run,item)
 return push(run)
}
function classic(kind,ticket,score,start,finish,flags={}){
 const run=hex(16)
 record(page,score,flags,member,run).catch(()=>{})
 if(kind==='farma'&&!flags.won)return
 const k='proof.'+run
 pendingProof.set(k,Promise.resolve(ticket))
 save(k,{kind,slug:page,level:flags.level,start,finish,at:Date.now(),score})
 push(k).catch(()=>{})
}
function race(r){
 r.run??=hex(16)
 const player=r.seat?{key:r.key,alias:r.alias}:member
 return record('turbo-wozek',r.score,{},player,r.run)
}
function open(slug=page,tab){
 if(window.EKBoard)return window.EKBoard.show(slug,tab)
 window.addEventListener('ek:ready',()=>window.EKBoard.show(slug,tab),{once:true})
}
function roll(n){
 if(!integer(n))return
 member.alias=n;member.nick=''
 store(slot,JSON.stringify(member))
 rename('').catch(()=>{})
}
function partner(){
 let v=read('edek.scores.duo.v1')
 if(!valid(v?.key)){
  v={key:hex(32),alias:(member.alias+17)%1e6}
  store('edek.scores.duo.v1',JSON.stringify(v))
 }
 return v
}
async function remove(){
 const items=[...new Set([...sessionQueue.keys(),...Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>k.slice(prefix.length))])]
 for(const id of items)if((read(prefix+id)||sessionQueue.get(id))?.key===member.key)clear(id)
 await Promise.allSettled([...inflight.values()])
 await post('world',{...base('all'),action:'remove'})
 member.nick='';store(slot,JSON.stringify(member))
 notify('refresh',{})
}
window.EKRound={member,name,alias,roll,remove,record,classic,remember,race,open,leaders,rename,flush,old,profile}
addEventListener('online',flush)
addEventListener('pageshow',flush)
addEventListener('storage',e=>{if(e.key===slot){const a=read(slot);if(a?.key===member.key)Object.assign(member,a)}})
setInterval(()=>{if(!document.hidden)flush()},30000)
if(!page||!/^\/gry\/[^/]+\/(?:index\.html)?$/.test(location.pathname)||['turbo-deska','farma-edka','dziki-do-lasu','turbo-wozek'].includes(page))return
let active=false,result=null
const sdk=Object.create(old||null)
Object.defineProperties(sdk,{
 isOpen:{get:()=>!!window.EKBoard?.visible||!!window.EdekParty?.isOpen||!!old?.isOpen},
 profile:{get:()=>({...old?.profile,alias:name(member),joined:true})},
 start:{value:(...args)=>{active=true;result=null;return old?.start?.(...args)}},
 finish:{value:(input)=>{
  if(!active||!Number.isFinite(input?.score))return
  active=false;result={...input,score:Math.max(0,Math.floor(input.score))}
  if(Array.isArray(input.seats)&&input.seats.length===2){
   record(page,input.seats[0]).catch(()=>{})
   record(page,input.seats[1],{},partner()).catch(()=>{})
  }else record(page,result.score).catch(()=>{})
  return old?.finish?.(input)
 }},
 open:{value:tab=>tab==='share'&&old?.share?old.share():open(page,tab==='profile'?'nick':'best')},
 leaders:{value:leaders},
 share:{value:async()=>{
  if(old?.share)return old.share()
  const data={title:document.title,text:result?String(result.score)+' • '+document.title:document.title,url:location.origin+location.pathname}
  try{if(navigator.share)await navigator.share(data);else await navigator.clipboard.writeText(data.text+' '+data.url)}catch{}
 }}
})
window.EdekWorld=sdk
})()

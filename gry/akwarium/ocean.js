// Rules and authoritative simulation, independent of frame rate and locale.
export const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const round=v=>Math.round(v*100)/100
export const boot=(seed=Date.now()%1000000)=>({seed,stage:0,items:[],shoals:[],divers:[],score:0,edits:0,free:false,done:false,t:0,hit:0,echo:null})
export function player(g,id){
 let p=g.divers.find(p=>p.id===id)
 if(!p&&g.divers.length<5){
  const n=[0,1,2,3,4].find(n=>!g.divers.some(a=>a.n===n))
  p={id,n,x:(n%2?1:-1)*Math.ceil(n/2)*1.48,z:2.7,y:2.6,a:3.14,d:false,u:0,v:0,w:0,score:0}
  g.divers.push(p)
 }
 return p
}
// The habitat fixes the shelter requirements, the species sets the swimming style.
export const speciesOrder=[0,3,2,1,4,5]
export const unlockAt=[0,1,0,0,1,2]
export const fishCount=[6,6,9,5,7,5]
export const unlocked=(g,v)=>Number.isInteger(v)&&v>=0&&v<6&&g.stage>=unlockAt[v]
export function eco(g){
 let plants=g.items.filter(o=>o.k<3),reefs=g.items.filter(o=>o.k===3)
 let air=clamp(34+plants.length*18-g.shoals.length*24,0,100)
 return {plants,reefs,air}
}
export const mission=g=>{
 if(g.done)return 'end'
 if(g.free)return 'free'
 let {plants,reefs,air}=eco(g),n=g.stage
 if(plants.length<2+n||!plants.some(p=>p.k===n)||air<64&&g.shoals.length===n)return 'plant'
 if(reefs.length<n)return 'reef'
 if(g.shoals.length<=n)return 'school'
 if(air<40)return 'air'
 if(!happy(g,g.shoals[n]))return 'home'
 return 'swim'
}
export function happy(g,s){
 const {plants,reefs}=eco(g)
 return plants.some(p=>p.k===s.k&&distance(p,s)<3.8)&&(!s.k||reefs.some(p=>distance(p,s)<4.4))
}
export function check(g,k,x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>8.95||Math.abs(z)>4.95)return 'outside'
 if(!Number.isInteger(k)||k<0||k>7)return 'locked'
 if((k===1||k===3)&&g.stage<1||k===2&&g.stage<2||k>4&&k<7&&k-4>g.stage)return 'locked'
 let p={x,z},n=Math.min(2,g.stage)
 if(k===7)return g.items.some(o=>distance(o,p)<1.12)?'':'erase'
 if(k<4){
  if(g.items.length>=28)return 'full'
  if(g.items.some(o=>distance(o,p)<1.04))return 'space'
  return ''
 }
 if(!g.free&&(k!==4+n||g.shoals.length>n))return 'other'
 if(g.shoals.length>=6)return 'full'
 let {plants,reefs,air}=eco(g)
 if(!g.free&&plants.length<2+n||air<64)return 'more'
 if(!plants.some(o=>o.k===k-4&&distance(p,o)<3.8))return 'near'
 if(k>4&&!reefs.some(o=>distance(p,o)<4.4))return 'shelter'
 if(g.shoals.some(o=>distance(o,p)<2.2))return 'apart'
 return ''
}
export function habitatTool(g,k,x,z){
 if(k!==4||!g.free)return k
 const p={x,z},plants=g.items.filter(o=>o.k<3&&distance(o,p)<3.8).sort((a,b)=>distance(a,p)-distance(b,p))
 const match=plants.find(o=>!check(g,o.k+4,x,z))
 return (match?.k??plants[0]?.k??0)+4
}
export function act(g,id,m){
 if(!m||typeof m!=='object'||g.done)return 'wait'
 let p=player(g,id)
 if(!p)return 'wait'
 switch(m.op){
 case 'move':
  for(let key of ['u','v','w'])p[key]=Number.isFinite(m[key])?clamp(m[key],-1,1):0
  return ''
 case 'dive':
  p.d=!!m.d;p.u=p.v=p.w=0
  return ''
 case 'build':{
  if(p.d)return 'wait'
  let {x,z,k}=m
  if(Number.isFinite(x)&&Number.isFinite(z))k=habitatTool(g,k,x,z)
  let error=check(g,k,x,z);if(error)return error
  x=round(x);z=round(z)
  if(k===7){
   let a=g.items.reduce((a,b)=>distance(a,{x,z})<distance(b,{x,z})?a:b)
   g.items.splice(g.items.indexOf(a),1)
  }else if(k<4)g.items.push({k,x,z,i:++g.hit})
  else {
   const species=m.species===undefined?k-4:m.species
   if(!unlocked(g,species))return 'locked'
   g.shoals.push({k:k-4,species,x,z,i:++g.hit,b:0})
  }
  g.edits++
  g.echo={x,z,n:p.n,t:g.t,k};return ''
 }
 case 'pulse':{
  if(!p.d)return 'wait'
  const s=g.shoals[g.stage]
  g.echo={x:p.x,z:p.z,n:p.n,t:g.t,k:8}
  if(g.free){
   for(const f of g.shoals)if(distance(p,f)<2.25&&happy(g,f)&&eco(g).air>=40)f.b=Math.min(5,f.b+1)
   return ''
  }
  if(mission(g)!=='swim')return 'first'
  if(distance(p,s)>2.25)return 'closer'
  let points=Math.round(100+eco(g).air+50*(1-distance(p,s)/2.25)+Math.max(0,40-4*Math.max(0,g.edits-3)))
  s.b=3;g.score+=points;p.score+=points;g.stage++;g.edits=0
  if(g.stage===3)g.done=true
  return ''
 }
 }
 return 'wait'
}
export function step(g,dt){
 g.t+=dt
 for(const p of g.divers){
  if(!p.d)continue
  let v=Math.max(1,Math.hypot(p.u,p.v))
  p.x=clamp(p.x+dt*p.u*4/v,-9,9)
  p.z=clamp(p.z+dt*p.v*4/v,-5,5)
  p.y=clamp(p.y+dt*p.w*3,1.35,5.25)
  if(p.u||p.v)p.a=round(Math.atan2(p.u,p.v))
 }
}

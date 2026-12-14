// Metres on the floor, Three convention. [approach x,z, appliance x,z, visual height]
export const places=[
 [0,0,0,0,0],[-3.58,-1.98,-3.58,-3.02,1.66],[-1.16,-1.98,-1.16,-3.02,1.6],[1.16,-1.98,1.16,-3.02,1.58],
 [4.23,-1.15,5.25,-1.15,1.66],[4.23,1.12,5.25,1.12,1.66],[2.5,2.1,2.5,3.38,1.25],
 [-4.23,1.12,-5.24,1.12,1.26],[3.58,-1.98,3.58,-3.02,1.75],[-2.5,2.1,-2.5,3.38,1.25]
]
export const servedAt=o=>o.table?9:6
export const match=(o,h)=>!!(h&2)&&!!(h&32)===o.waffle
export const ready=(o,h)=>match(o,h)&&(h>>2&3)===o.mask&&!!(h&64)===o.drink
export const rush=g=>g.boost>g.t
export const clamp=(n,l,h)=>Math.max(l,Math.min(h,n))
export const distance=(p,a)=>Math.hypot(p.x-a[0],p.z-a[1])
export function nearest(p){
 let id=0,best=.84
 for(let i=1;i<=9;i++){const d=distance(p,places[i]);if(d<best){best=d;id=i}}
 return id
}
export function player(id,i){return {id,i,x:[-1.6,1.6,-3.24,3.24][i],z:.13,yaw:0,vx:0,vz:0,walk:0,hand:0,task:0,goal:null,act:0,info:'',until:0,plates:0,flips:0,motion:0}}
export const pan=()=>({stage:0,age:0,perfect:false})
export const duration=(g,q)=>[0,2.15,1.68][q.stage]*(g.up===2?.71:1)
// The shift controls the menu. Difficulty controls service pace independently.
export const tempos=[
 {base:150,extra:20,react:11,safe:16,tip:18,flip:2.2,lift:4},
 {base:100,extra:15,react:5.8,safe:10,tip:0,flip:1.32,lift:2.4},
 {base:50,extra:15,react:3,safe:5.5,tip:-7,flip:.86,lift:1.65}
]
const tempo=g=>tempos[g.difficulty]||tempos[1]
export const limit=g=>g.up===1?tempo(g).safe:tempo(g).react
export const freshFor=g=>26-g.level*2+tempo(g).tip
export function shiftTime(difficulty,level,count){
 const d=tempos[difficulty]
 return d.base+(level-1)*d.extra+(difficulty===2?4*(count-1):0)
}
export const phase=(g,q)=>!q.stage?'empty':q.age<duration(g,q)?'heat':q.age>duration(g,q)+limit(g)?'burn':q.stage===1?'flip':'get'
function ticket(g,i,table=i){
 let mask=g.level===1?[1,2,1,2,2,1][i%6]:g.level===2?[2,3,1,3,2,1,3][i%7]:[3,1,3,2,3,3,1,2,3][i%9]
 if(i>1 && mask!==3 && (g.seed>>(i%24))&1)mask=3-mask
 const waffle=i<2?i===1:!!((g.seed>>((i+1)%19))&1)
 const drink=g.level===1?i===1:g.level===2?i%2===0:i%3!==1
 return {mask,no:i+1,since:g.t,table,waffle,drink}
}
export function create(ids,level=1,seed=1,up=0,difficulty=1){
 const g={seed,t:0,level,up,boost:0,table:0,topRun:0,dishes:[0,0],times:[-12,-12],difficulty,time:shiftTime(difficulty,level,ids.length),goal:1+level*2+Math.min(3,ids.length-1),players:ids.map(player),pans:[pan(),pan()],tray:0,orders:[],done:0,score:0,streak:0,perfect:0,burns:0,paused:false,end:false,last:-10,award:0,delivered:0,serial:0,events:[]}
 for(let i=0;i<Math.min(g.goal,2);i++)g.orders.push(ticket(g,i))
 return g
}
function note(g,p,msg,sound='tick',station=0){
 p.info=msg;p.until=g.t+1.12
 g.events.push([++g.serial,p.id,sound,station]);if(g.events.length>7)g.events.shift()
}
export function action(g,p,i){
 const a=places[i]
 if(!i||!a||distance(p,a)>.86||g.t<p.act)return
 p.yaw=Math.atan2(a[2]-p.x,a[3]-p.z);p.act=g.t+.32;p.motion=i
 const say=(m,s)=>note(g,p,m,s,i)
 if(i===1){
  if(p.hand)return say('full','no')
  p.hand=1;return say('pour','tap')
 }
 if(i===2||i===3){
  const q=g.pans[i-2],st=phase(g,q)
  if(st==='burn'){g.pans[i-2]=pan();return say('clean','tap')}
  if(st==='empty'){
   if(p.hand!==1)return say('need','no')
   p.hand=0;q.stage=1;q.age=0;return say('heat','sizzle')
  }
  if(st==='heat')return say('wait','no')
  if(st==='flip'){
   q.perfect=q.age-duration(g,q)<=tempo(g).flip
   q.stage=2;q.age=0;p.flips++
   return say(q.perfect?'great':'turned','flip')
  }
  if(p.hand)return say('free','no')
  p.hand=(q.perfect&&q.age-duration(g,q)<=tempo(g).lift?18:2)|(i===3?32:0);g.pans[i-2]=pan()
  return say('add','plate')
 }
 if(i===8){
  if(p.hand<2)return say('cake','no')
  if(p.hand&64)return say('already','no')
  if(!g.orders.some(o=>match(o,p.hand)&&o.drink&&(o.mask&(p.hand>>2&3))===(p.hand>>2&3)))return say('wrong','no')
  p.hand|=64;return say('juice','juice')
 }
 if(i===4||i===5){
  const f=i===4?4:8
  if(p.hand<2)return say('cake','no')
  if(p.hand&f)return say('already','no')
  if(!g.orders.some(o=>match(o,p.hand)&&(!(p.hand&64)||o.drink)&&(o.mask&((p.hand|f)>>2&3))===((p.hand|f)>>2&3)))return say('wrong','no')
  p.hand|=f
  return say((p.hand&12)===12?'deliver':'topped','fruit')
 }
 if(i===7){
  if(!(p.hand||g.tray))return say('share','no')
  ;[p.hand,g.tray]=[g.tray,p.hand];return say(p.hand?'take':'left','plate')
 }
 if(i===6||i===9){
  const index=g.orders.findIndex(o=>servedAt(o)===i&&ready(o,p.hand))
  if(p.hand<2||index<0)return say('check','no')
  const [o]=g.orders.splice(index,1),fresh=g.t-o.since<freshFor(g),perfect=!!(p.hand&16)
  g.done++;g.streak=fresh?g.streak+1:0;g.perfect+=Number(perfect)
  g.award=100+25*Number(perfect)+Math.min(g.streak,5)*10+(o.mask===3?35:0)
  g.award+=(o.drink?20:0)+(rush(g)?35:0)
  g.topRun=Math.max(g.topRun,g.streak)
  if(g.streak&&g.streak%2===0)g.boost=g.t+11
  g.score+=g.award;g.delivered=p.hand;g.table=o.table;g.dishes[o.table]=p.hand;g.times[o.table]=g.t;p.hand=0;p.plates++;g.last=g.t
  if(g.done+g.orders.length<g.goal)g.orders.push(ticket(g,g.done+g.orders.length,o.table))
  if(g.done>=g.goal)g.end=true
  return say('served','bell')
 }
}
export function command(g,p,c){
 if(!p||g.paused||g.end||!Array.isArray(c))return
 const [op,a,b]=c
 if(op==='walk' && Number.isFinite(a)&&Number.isFinite(b)){
  p.dx=clamp(a,-1,1);p.dz=clamp(b,-1,1);p.stop=g.t+.37
  if(a||b)p.goal=null
 }else if(op==='go'&&Number.isInteger(a)&&a>=1&&a<=9){
  p.goal=places[a].slice(0,2);p.task=a;p.dx=p.dz=0
 }else if(op==='point'&&Number.isFinite(a)&&Number.isFinite(b)){
  p.goal=[clamp(a,-4.24,4.24),clamp(b,-2,2.12)];p.task=0;p.dx=p.dz=0
 }else if(op==='use'){
  const i=nearest(p)
  if(i)command(g,p,['go',i]);else note(g,p,'closer','no')
 }else if(op==='clear'&&p.hand){p.hand=0;p.goal=null;note(g,p,'cleared','tap')}
}
export function advance(g,dt){
 if(g.paused||g.end)return
 g.t+=dt
 if(g.t>=g.time){g.end=true;return}
 for(const [i,q] of g.pans.entries())if(q.stage){
  let old=phase(g,q);q.age+=dt
  const st=phase(g,q)
  if(old!==st){
   if(st==='burn'){g.burns++;g.streak=0}
   g.events.push([++g.serial,'',st==='burn'?'no':'ding',2+i])
   if(g.events.length>7)g.events.shift()
  }
 }
 for(const p of g.players){
  let x=0,z=0
  if(p.goal){x=p.goal[0]-p.x;z=p.goal[1]-p.z}
  else if(g.t<p.stop){x=p.dx;z=p.dz}
  let l=Math.hypot(x,z),speed=rush(g)?7.25:5.63
  if(p.goal)speed=Math.min(speed,l/dt)
  const accel=Math.min(1,dt*23)
  p.vx+=((l?x/l*speed:0)-p.vx)*accel;p.vz+=((l?z/l*speed:0)-p.vz)*accel
  if(p.goal&&l<.105){
   p.vx=p.vz=0
   if(g.t>=p.act){p.goal=null;if(p.task)action(g,p,p.task)}
  }
  if(l>.09&&g.t>p.act)p.yaw=Math.atan2(x,z)
  const ox=p.x,oz=p.z
  p.x=clamp(p.x+dt*p.vx,-4.24,4.24);p.z=clamp(p.z+dt*p.vz,-2,2.12)
  p.walk+=Math.hypot(p.x-ox,p.z-oz)
 }
 // Keep two chefs apart. A shared station is approachable from either side.
 for(let i=0;i<g.players.length;i++)for(let j=i+1;j<g.players.length;j++){
  const a=g.players[i],b=g.players[j],x=b.x-a.x,z=b.z-a.z,l=Math.hypot(x,z)
  if(l<.85){
   const push=(.85-l)*.49,dx=l?x/l:1,dz=l?z/l:0
   for(const [p,s] of [[a,-1],[b,1]]){
    p.x=clamp(p.x+dx*push*s,-4.24,4.24);p.z=clamp(p.z+dz*push*s,-2,2.12)
    if(p.goal&&p.task&&distance(p,p.goal)<.8&&g.t>=p.act){p.goal=null;action(g,p,p.task)}
   }
  }
 }
}
function fits(o,h){
 const m=h>>2&3
 return match(o,h)&&(o.mask&m)===m&&(!(h&64)||o.drink)
}
export function suggest(g,p){
 if(!p||!g.orders.length)return 0
 if(p.hand>=2){
  const done=g.orders.find(o=>ready(o,p.hand))
  if(done)return servedAt(done)
  const m=p.hand>>2&3
  const o=g.orders.find(o=>match(o,p.hand)&&(o.mask&m)===m&&(!(p.hand&64)||o.drink))
  if(!o)return !g.tray||g.tray===1||g.orders.some(o=>fits(o,g.tray))?7:0
  if(o.drink&&!(p.hand&64))return 8
  if((o.mask&1)&&!(m&1))return 4
  if((o.mask&2)&&!(m&2))return 5
  return servedAt(o)
 }
 const list=g.pans.map(q=>phase(g,q))
 const need=g.orders.filter(o=>!g.players.some(a=>fits(o,a.hand))&&!fits(o,g.tray))
 const candidates=need.map(o=>o.waffle?1:0)
 const free=candidates.find(i=>list[i]==='empty')
 if(p.hand===1&&free!==undefined)return 2+free
 for(const name of ['burn','flip','get','heat']){
  const idx=list.indexOf(name)
  if(idx>=0){
   if(p.hand===1&&name==='get')return g.tray===1?0:7
   return idx+2
  }
 }
 if((!p.hand&&g.tray===1)||g.orders.some(o=>fits(o,g.tray)))return 7
 if(p.hand===1)return (g.orders[0]?.waffle?3:2)
 return 1
}

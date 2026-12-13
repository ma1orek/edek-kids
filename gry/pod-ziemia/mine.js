// All geometry and rewards use integer coordinates. The visual effects use a separate RNG.
(() => {
'use strict'
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h))
const id=(x,y)=>y*31+x+15, layer=y=>Math.max(0,Math.floor((y-1)/12))
const levels=[ [4,10,19,30],[3,8,15,24],[4,9,16,24],[4,9,17,26] ]
function hash(seed,x,y,z=0){
 let n=(seed^Math.imul(x,0x793f5d69)^Math.imul(y,0x64ffb7a3)^Math.imul(z,0xcf123bb5))|0
 n=Math.imul(n^(n>>>16),0x7feb352d)
 n=Math.imul(n^(n>>>15),0x846ca68b)
 return ((n^(n>>>16))>>>0)/4294967296
}
function fresh(seed){
 return {seed,holes:{},up:[0,0,0,0],album:{},cash:0,depth:0,lift:[0,0],cities:0,runs:0}
}
function valid(m){
 return m&&Number.isSafeInteger(m.seed)&&Array.isArray(m.up)&&m.up.length===4&&m.up.every(n=>Number.isInteger(n)&&n>=0&&n<=4)
 &&Array.isArray(m.lift)&&m.lift.length===2&&m.lift.every(Number.isSafeInteger)&&Math.abs(m.lift[0])<=15&&m.lift[1]>=0
 &&['depth','cities','cash','runs'].every(k=>Number.isSafeInteger(m[k])&&m[k]>=0)
 &&m.holes&&typeof m.holes==='object'&&m.album&&typeof m.album==='object'
}
function city(m,n){
 return {x:(hash(m.seed,n,1,7)>.5?1:-1)*(2+Math.floor(hash(m.seed,n,3,7)*(n?7:2))),y:n*12+9,n}
}
function target(m,y){
 let n=layer(y)
 if(n&&y===n*12+1&&!m.holes[id(city(m,n-1).x,n*12-3)])n--
 while(m.holes[id(city(m,n).x,n*12+9)])n++
 return city(m,n)
}
function cell(m,x,y){
 if(x< -15||x>15||y<0)return 'rim'
 if(!y||m.holes[id(x,y)]===1)return 'air'
 if(gem(m.holes[id(x,y)]))return m.holes[id(x,y)]
 const n=layer(y),c=city(m,n),a=Math.abs(c.x-x),b=y-c.y
 if(a===0&&!b)return 'city'
 if(a<=2&&b>=-1&&b<=1){
  if(a===2&&b===1)return 'violet'
  if(a===2&&b===-1)return 'gold'
  return 'air'
 }
 if(!n&&Math.abs(x)<=4&&y<=5){
  const first=['    c    ','  cc  f  ',' b  c  h ',' v  hc v ','  t   c  '][y-1][x+4]
  if(first!==' ')return ({c:'cyan',b:'battery',v:'violet',f:'fossil',t:'chest',h:'hard'})[first]
  if(y<4||x===0)return 'stone'
 }
 if(a===0&&b===-3)return 'battery'
 if(x===clamp(c.x+(c.x>0?-4:4),-14,14)&&b===-4&&n)return 'fossil'
 if(x===c.x&&b===2)return 'chest'
 const r=k=>hash(m.seed,x,y,k)
 const bx=Math.floor((x+15)/7), by=Math.floor(y/5)
 const dx=(x+15)%7-1-hash(m.seed,bx,by,11)*4,dy=y%5-1-hash(m.seed,bx,by,13)*2
 if(y>4&&dx*dx+dy*dy*1.6<2.8&&hash(m.seed,bx,by,12)>.33)return 'air'
 const f=r(1)
 if(f<.034)return 'battery'
 if(f<.064)return 'fossil'
 if(f<.084)return 'chest'
 if(f<.246||hash(m.seed,Math.floor(x/2),Math.floor(y/2),19)<.077){
  const u=r(2)
  return u<.12?'gold':u<.43?'violet':'cyan'
 }
 if(r(3)<Math.min(.4,.13+n*.035))return 'hard'
 return 'stone'
}
const value={cyan:90,violet:140,gold:210},gem=k=>!!value[k]
const maxPower=m=>100+m.up[3]*18,capacity=m=>6+m.up[2]*3,range=m=>3.6+m.up[1]*.82
const cost=(m,k,y)=>k==='air'?0:Math.max(2,5+Math.min(4,Math.floor(layer(y)/2))+(k==='hard'?6:0)-m.up[0]-(k==='hard'?m.up[0]:0))
function expedition(m,surface=false){
 const [x,y]=surface?[0,0]:m.lift
 return {x,y,energy:maxPower(m),peak:y,start:m.depth,points:0,bag:0,loot:0,steps:0,cities:0,chain:0,miss:2,streak:0,finds:[],scans:0,glow:0}
}
function collect(m,e,x,y){
 const k=cell(m,x,y),pay=cost(m,k,y),z=layer(y),d=id(x,y)
 let points=0,credit=0,entry='',burst=false
 e.x=x;e.y=y
 if(k==='air')return {k,points}
 const loose=gem(m.holes[d]),full=gem(k)&&e.bag>=capacity(m)
 if(full&&loose)return {k,points,full}
 m.holes[d]=full?k:1
 if(!loose){
 e.energy=Math.max(0,e.energy-pay)
 e.scans=Math.max(0,e.scans-1);e.glow=Math.max(0,e.glow-1)
 e.steps++
 if(!((e.steps)%6))credit++
  }
 if(gem(k)&&!full){
  e.chain=e.miss<2?Math.min(e.chain+1,3):1
  e.streak=Math.max(e.streak,e.chain)
  e.miss=0
  points=value[k]*e.chain;e.bag++
  credit+=({cyan:1,violet:2,gold:3})[k]
 }else{
  if(++e.miss>=2)e.chain=0
  if(k==='battery'){e.energy=Math.min(maxPower(m),e.energy+32);points=60}
  if(k==='fossil'||k==='chest'||k==='city'){
   entry=k+(z%5)
   burst=!m.album[entry]
   m.album[entry]=1
   if(!e.finds.includes(entry))e.finds.push(entry)
   points=({fossil:200,chest:280,city:520})[k]+(burst?100:0)
   credit+=k==='city'?5:3
   if(k==='city'){e.cities++;m.cities++;e.energy=Math.min(e.energy+24,maxPower(m))}
   if(k==='chest'){e.scans=0;e.glow=5}
  }
 }
 if(!loose)points+=k==='hard'?22:10
 if(y>m.depth)points+=15
 e.peak=Math.max(e.peak,y)
 if(y>m.depth){m.depth=y;m.lift=[x,y]}
 e.points+=points;e.loot+=credit
 return {k,points,credit,entry,burst,full}
}
function settle(m,e,rescued){
 const bonus=rescued?0:Math.ceil(e.points*.25)
 const score=Math.max(1,e.points+bonus)
 m.cash+=e.loot;m.runs++
 return {score,bonus,rescued}
}
window.DigMine={hash,id,clamp,layer,levels,fresh,valid,city,target,cell,gem,value,maxPower,capacity,range,cost,expedition,collect,settle}
})()

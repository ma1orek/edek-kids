// Castaways. The simulation owns time, the buildings, jobs and harvests for all crew.
export const labels=[
 ['Drewno','Wood'],['Kamień','Stone'],['Muszla','Shell'],['Koral','Coral'],['Włókno','Fibre'],['Kokos','Coconut'],['Jagody','Berries'],['Grzyby','Mushrooms'],['Glina','Clay'],['Ruda','Ore'],['Lina','Rope'],['Deski','Boards'],['Węgiel','Charcoal'],['Cegła','Brick'],['Żelazo','Iron'],['Ryba','Fish'],['Pieczona ryba','Grilled fish'],['Zupa grzybowa','Mushroom soup']]
export const names=['Bundle','Ore','Conch','Coral','Rush','Coconut','Berry','Shroom','Clay','IronOre']
export const recipes=[
 ['Piła','Saw',{0:1,1:1}],['Wędka','Rod',{0:1,4:1}],['Ognisko','Campfire',{0:1,1:2},'Hearth',.7],['Warsztat','Workbench',{0:3,1:1},'Bench',.91],
 ['Piec','Kiln',{8:2,1:2},'Kiln',.85],['Tartak','Sawmill',{11:2,13:2,14:1},'Mill',1.22],['Dom','House',{0:3,1:2},'Home',1.83],['Powiększ wyspę','Expand island',{0:2,1:2}],
 ['Lina','Rope',{4:2},null,0,10],['Deski × 2','Boards × 2',{0:1},null,0,11,3],['Węgiel × 2','Charcoal × 2',{0:1},null,0,12,2],['Cegły × 2','Bricks × 2',{8:1},null,0,13,4],['Żelazo','Iron',{9:1,12:1},null,0,14,4],
 ['Piecz rybę','Grill fish',{15:1},null,0,16,2],['Gotuj zupę','Cook soup',{7:1,5:1},null,0,17,2],['Latarenka','Lantern',{10:1,0:1,12:1},'Lantern',.4],
 ['Skrzynia','Storage crate',{11:1,10:1},'Crate',.56],['Posadź palmę','Plant a palm',{5:1},'Plant',.48]]
export const extra=[[.85,2.77,4],[2.25,1.22,5],[-2.13,2.82,6],[-4.5,-1.7,7],[3.77,3.8,8],[.96,-4.48,9],[-1.42,-3.82,4],[4.18,-2.36,5],[-3.63,-3.98,9],[1.12,-5.64,8],[4.62,3.15,4],[-3.72,3.43,7],[-.65,-5.54,6]]
export const extension=[[-6.74,-1.68,0,1],[6.68,-1.46,1,1],[.68,-7.76,8,1],[-3.06,-6.8,4,1],[-7.46,-3.2,9,2],[5.59,-6.81,7,2],[-1,-10,5,2]]
export const trees=[[-5.65,-2.7],[5.75,1.7],[-5,4],[4.18,-4.82],[-2.43,-5.95],[5.45,-2.15],[-5.24,-5.9,1],[4.4,-6.64,1],[7.38,-3.45,2],[-7.1,-4.4,2],[.54,-11.2,3],[-8.74,-1.57,3]]
export const tools=[0,1],food={5:28,6:21,16:68,17:84},fish=[['Błękitek','Bluefin'],['Złota dorada','Golden bream'],['Malinowy karp','Rose carp']]
export const dayLen=204, hour=s=>(s.clock/dayLen*24)%24,day=s=>Math.floor(s.clock/dayLen)+1
export const light=s=>Math.min(1,Math.max(0,(Math.sin((hour(s)-6)*Math.PI/12)+.19)*2.65))
export const growth=(s,k)=>s.size[k]*1.18
export const D=Math.hypot
export function prepare(s){
 if(!s||![3,4].includes(s.version)||!Array.isArray(s.bag))return s
 if(s.version===3){
  Object.assign(s,{version:4,clock:dayLen*.32,stock:[],size:[0,0,0],spots:{},cut:[0,0,0],builds:[],tools:0,
   hearth:[0,0,0],fish:[0,0,0],best:0,mills:[0,0,0],ach:0,recipes:0,pearl:0})
  while(s.bag.length<labels.length)s.bag.push(0)
 }
 for(const p of Object.values(s.crew||{})){p.energy??=100;p.inside??=0}
 return s
}
export function event(s,id,type,x=0,z=0,n=0){s.event={type,x,z,id,n};s.seq++}
export function has(s,k,type){return s.builds.some(a=>a[0]===k&&a[3]===type)}
export function lit(s,k){return s.hearth[k]>s.time&&has(s,k,2)}
export function expense(s,k,n){
 if(n===7)return [{0:2,1:2},{11:2,8:2},{13:2,11:3,14:1}][s.size[k]]||{}
 return recipes[n][2]
}
export const enough=(s,c)=>Object.entries(c).every(([i,v])=>s.bag[i]>=v)
export function pay(s,c){for(let [i,v] of Object.entries(c))s.bag[i]-=v}
export function give(s,i,v=1){s.bag[i]=Math.min(999,s.bag[i]+v)}
export function reason(s,k,n){
 const r=recipes[n]
 if(!r)return 4
 if(n<=1&&s.tools>>n&1||![6,15,16,17].includes(n)&&r[3]&&has(s,k,n))return 1
 if(n===7&&s.size[k]>=3||r[3]&&s.builds.filter(b=>b[0]===k).length>=19)return 2
 if(r[6]!==undefined&&!(r[6]===2?lit(s,k):has(s,k,r[6])))return 3
 return enough(s,expense(s,k,n))?0:4
}
export function liveTrees(s,k){
 return trees.map(([x,z,l=0],j)=>[x,z,j,l<=s.size[k]&&!(s.cut[k]>>j&1)]).concat(s.builds.flatMap(([a,x,z,t],j)=>a===k&&t===17?[[x,z,32+j,true]]:[]))
}
export function nearestTree(s,k,p){
 return liveTrees(s,k).filter(a=>a[3]).sort((a,b)=>D(a[0]-p.x,a[1]-p.z)-D(b[0]-p.x,b[1]-p.z))[0]
}
export function structures(s,k){
 return s.builds.flatMap(([a,x,z,t,angle,c],i)=>a===k&&t!==17?[[x,z,recipes[t][4],t,i+20,angle,c]]:[])
}
export const bite=p=>p.fishing>=1.55&&p.fishing<3.15
export function direction(p,x,z,i){p.target=[x,z,i];p.fishing=0;p.walk=0}
export function perform(s,k,id,p,c){
 const [op,n,v]=c
 if(op===14&&food[n]&&s.bag[n]>0&&p.energy<100){
  s.bag[n]--;p.energy=Math.min(100,p.energy+food[n]);event(s,id,'eat',p.x,p.z,n)
 }else if(op===13&&Number.isInteger(n)&&recipes[n]&&!recipes[n][3]&&!reason(s,k,n)){
  pay(s,expense(s,k,n))
  if(n<2)s.tools|=1<<n
  else if(n===7)s.size[k]++
  else give(s,recipes[n][5],[9,10,11].includes(n)?2:1)
  s.recipes|=1<<n;event(s,id,n===7?'grow':'made',p.x,p.z,n)
 }else if(op===15&&has(s,k,2)&&s.bag[0]){
  s.bag[0]--;s.hearth[k]=Math.max(s.time,s.hearth[k])+96;event(s,id,'ignite',p.x,p.z)
 }else if(op===19&&p.inside){
  const next=dayLen*(Math.floor(s.clock/dayLen)+1+.275)
  s.clock=next
  for(const a of Object.values(s.crew))a.energy=100
  s.taken=[0,0,0];event(s,id,'sleep')
 }else if(op===20&&has(s,k,5)&&s.bag[0]>=2&&!s.mills[k]){
  s.bag[0]-=2;s.mills[k]=s.time+12;event(s,id,'mill')
 }else if(op===21&&has(s,k,16)&&Number.isInteger(n)&&labels[n]){
  if(v===1&&s.bag[n]&&(s.stock[n]||0)<999){
   s.stock[n]=(s.stock[n]||0)+1;s.bag[n]--
  }else if(v===-1&&s.stock[n]>0&&s.bag[n]<999){s.stock[n]--;give(s,n)}
  else return
  event(s,id,'store',p.x,p.z,n)
 }
}
export function heartbeat(s,k,dt){
 let prev=s.clock
 s.clock+=dt
 if(Math.floor(prev/dayLen*4)!==Math.floor(s.clock/dayLen*4))s.taken=[0,0,0]
 for(let j=0;j<3;j++){
  if(s.mills[j]&&s.time>=s.mills[j]){
   s.mills[j]=0;give(s,11,7);event(s,'','boards')
  }
 }
 const night=light(s)<.48
 for(const p of Object.values(s.crew)){
  p.energy??=100
  if(p.fishing>0)p.fishing=(p.fishing+dt)%4.5||.001
  let warm=night&&lit(s,k)&&s.builds.some(([a,x,z,t])=>a===k&&t===2&&D(x-p.x,z-p.z)<3.65)
  const rate=p.inside?.62:warm?1.4:-.165-(night?.2:0)-(p.walk>0?.09:0)
  p.energy=Math.min(100,Math.max(0,p.energy+dt*rate))
 }
}
export function catchFish(s,id,p){
 if(!bite(p)){p.fishing=.001;event(s,id,'miss');return}
 let t=Math.abs((s.seed^Math.floor(s.time*17)^s.seq)%10)
 let n=t<5?0:t<9?1:2
 s.fish[n]++;give(s,15);p.fishing=0;p.busy=.97;p.action='cheer'
 p.haul=n+1
 p.weight=2+Math.floor((n+1)*(6+10*Math.abs(Math.cos(s.time))))
 s.best=Math.max(s.best,p.weight)
 event(s,id,'catch',p.x,p.z,n)
}

// Układ ulicy. x w prawo, s w głąb ulicy. Stan gry wylicza gospodarz.
export const clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),dist=(p,q)=>Math.hypot(p.x-q.x,p.s-q.s)
export const routes=[
 [['chick',4,-1.85],['cross',15,0],['chick',23,2],['bridge',33,-.8],['chick',41,-1.5],['finish',50,0]],
 [['chick',4,2],['bridge',15,1.35],['chick',23,-2.36],['cross',33,0],['chick',41,2.4],['bridge',51,-1.35],['chick',59,.8],['finish',69,0]],
 [['chick',4,-2.36],['cross',15,0],['chick',23,2.34],['bridge',33,1.51],['chick',41,-2.1],['cross',51,0],['chick',59,-1.46],['bridge',69,-1.44],['chick',77,2.26],['finish',87,0]]
]
export function route(level,seed){
 const sign=seed%2?-1:1
 return routes[level].map(([kind,s,x],i)=>({kind,s,x:x*sign,flower:kind==='chick'?0:((seed+i*3)%2?1:-1)*2.22}))
}
// Układ przeszkód jest taki sam u każdego gracza, bez przesyłania siatek.
const challenges=new WeakMap()
export function course(g){
 let built=challenges.get(g.layout)
 if(built)return built
 const pots=[],balls=[],feathers=[]
 for(const [i,o] of g.layout.entries()){
  if(o.kind==='chick'){
   const sign=o.x>0?1:-1
   pots.push({x:-2.1*sign,s:o.s+.46,r:.45})
   if(i)pots.push({x:sign*2.65,s:o.s-2.39,r:.45})
   continue
  }
  const prev=g.layout[i-1],sign=prev.x>0?1:-1
  const side=(i+g.id)%3===1?1:-1
  balls.push({s:o.s-6.64,dir:side,phase:g.id%33*.19+i*2.11,rate:1.04+g.level*.235})
  if(g.level===2&&i%4===3)balls.push({s:o.s-4.85,dir:-side,phase:.7+i,rate:1.5})
  pots.push({x:2.56*sign,s:prev.s+2.18,r:.45})
  for(const [k,[x,y]] of [[sign*1.22,-7.84],[side*.54,-6.64],[-sign*1.26,-5.47]].entries())
   feathers.push({x,s:o.s+y,high:k===1})
 }
 built={balls,pots,feathers};challenges.set(g.layout,built);return built
}
export const ballX=(o,t)=>o.dir*2.93*Math.sin(t*o.rate+o.phase)
export const air=p=>p.jump>0?4*(1-p.jump/.79)*p.jump/.79:0
export const count=n=>{let k=0;for(;n;n&=n-1)k++;return k}
export const reward=g=>g.flock*100+g.flowers*55+g.clean*80+g.bonus
export const missing=g=>g.layout.filter(q=>q.kind==='chick'&&!q.saved)
export function goalFor(g,role=0){
 const o=target(g),p=g.p[role]
 if(!g.freeWalk)return o
 const a=missing(g).sort((a,b)=>dist(p,a)-dist(p,b))[0]
 if(a&&(dist(p,a)<3.15||o.kind==='finish'||(o.kind==='chick'&&o.saved===1)))return a
 return o
}
export function fresh(level,seed,owners,hat,boost,freeWalk=false){
 const layout=route(level,seed)
 const p=Array.from({length:5},(_,i)=>({x:i?(i%2?-1:1)*(.5+Math.ceil(i/2)*.34):0,s:i?-.86*Math.ceil(i/2):0,vx:0,vs:0,call:0,walk:0,free:0}))
 return {id:seed,level,hat,boost,freeWalk,owners,p,layout,plumes:0,combo:0,until:0,bonus:0,leaps:0,hits:0,t:0,k:0,brake:false,line:false,near:0,wait:0,green:false,miss:0,warnings:0,last:0,event:'',at:0,flowers:0,clean:0,flock:0,done:false,paused:false,seq:0}
}
export const target=g=>g.layout[g.k]
export function event(g,name,actor=0){g.event=name;g.actor=actor;g.at=g.t;g.seq++}
export function radius(g,i=0){return (g.boost?2.45:1.88)+(i===1?.44:0)}
export function trail(y,x,s){
 let xx=x
 for(const o of y){
  const d=Math.abs(o.s-s)
  if(d<5&&(o.kind==='bridge'||o.kind==='cross')){
   const r=o.kind==='bridge'?.73:1.49
   const c=r+Math.max(0,d-3.13)*2.75
   xx=clamp(xx,o.x-c,o.x+c)
  }
 }
 return clamp(xx,-3.15,3.15)
}
export function tick(g,keys,dt){
 if(g.done||g.paused)return
 const L=g.p[0],o=target(g),ds=o.s-L.s
 if(g.gather){
  // Całe stado musi przejść przez bramę. Na ostatnich metrach zbiera się do zdjęcia.
  let settled=true
  for(const [i,p] of g.p.entries()){
   const col=i<5?[0,-1.23,1.23,-.76,.76][i]:(i-5-(g.p.length-6)*.5)*.51
   const x=p.s<o.s-1?clamp(col,-1.24,1.24):col
   const s=o.s+(i===0?2.54:i<3?2.08:i<5?1.38:.64)
   const d=Math.hypot(s-p.s,x-p.x),k=Math.min(1,dt*4.2/Math.max(.085,d))
   p.vx=(x-p.x)*k/dt;p.vs=(s-p.s)*k/dt
   p.s+=(s-p.s)*k;p.x+=(x-p.x)*k;p.walk+=d*k
   if(d>.07)settled=false
  }
  g.gather+=dt
  if(settled&&g.gather>.56){
   g.done=true;event(g,'end')
   g.score=Math.round(reward(g)+(g.freeWalk?0:Math.max(0,o.s*4-g.t*3)))
  }
  return
 }
 g.t+=dt
 const path=course(g)
 if(g.t>g.until)g.combo=0
 g.brake=keys.some(e=>e?.stop)
 if(keys.some(e=>e?.line)&&!(o.kind==='bridge'&&g.line&&ds<3.36)){g.line=!g.line;event(g,g.line?'file':'fan')}
 if(g.freeWalk&&o.kind==='bridge'&&ds<5.4)g.line=true
 for(let i=0;i<5;i++){
  const u=keys[i],p=g.p[i]
  if(u?.jump&&!g.brake&&!(p.cool>0)){
   p.jump=.79;p.cool=1.46;event(g,'leap')
  }
  if(u)u.jump=false
  if(u?.call&&p.call<=0){
   p.call=.94;event(g,'honk')
   const chick=goalFor(g,i)
   if(chick.kind==='chick'&&!chick.saved&&dist(p,chick)<radius(g,i)){
    chick.saved=1
    g.p.push({x:chick.x,s:chick.s,vx:0,vs:0,call:.82,free:0,walk:0,joined:g.t});g.flock++;if(o===chick)g.k++;event(g,'found',i)
   }
  }
  if(u){u.call=false;u.line=false}
 }
 if(g.freeWalk&&o.kind==='chick'&&target(g)===o&&(o.saved||ds<-.65))g.k++
 if(o.kind==='cross'&&!g.green&&ds<=5.2){
  g.near+=dt
  if((g.freeWalk||g.brake)&&Math.abs(L.x)<1.76)g.wait+=dt*(keys[2]?.stop?1.56:1)
  if(g.near>=1.95&&g.wait>=.48){g.green=true;event(g,'green')}
 }
 const next=g.layout[g.layout.indexOf(o)+1]
 const maxS=o.kind==='chick'?next.s-3.44:o.kind==='bridge'&&!g.line?o.s-3.32:o.kind==='cross'&&!g.green?o.s-3.41:o.kind==='finish'?o.s+.05:o.s+4.4
 const minS=-4.5

 for(let i=0;i<g.p.length;i++){
  const p=g.p[i],u=keys[i],move=u&&Math.hypot(u.x,u.s)>.08,chick=i>=5
  p.call=Math.max(0,p.call-dt)
  if(p.cool>0)p.cool=Math.max(0,p.cool-dt)
  if(p.jump>0)p.jump=Math.max(0,p.jump-dt)
  if(p.bump>0)p.bump=Math.max(0,p.bump-dt)
  if(move)p.free=.48
  else p.free=Math.max(0,p.free-dt)
  let dx=0,dy=0,speed=0
  if(move){dx=u.x;dy=u.s;speed=i===4?4.77:i?4.05:3.58}
  else if(i===0&&!g.owners[0]){
   const dest=goalFor(g)
   dx=dest.x-p.x;dy=(dest.s+(dest.kind==='bridge'||dest.kind==='cross'?4:0))-p.s
   speed=clamp(Math.hypot(dx,dy)*4,0,2.88)
  }else if(i&&!p.free){
   const deck=g.layout.find(q=>q.kind==='bridge'&&Math.abs(q.s-p.s)<4.03)
   const f=g.line||chick||deck
   const row=f?(chick?i-5+1:1):Math.ceil(i/2)
   const a=f?(chick?g.p[i===5?4:i-1]:g.p[i-1]):L
   const tx=(deck?deck.x:a.x)+(f?0:(i%2?-1:1)*(.45+.46*row)+.17*Math.sin(g.t*2+i))
   const ty=a.s-(f?(chick?.54:.875):1.08*row)+clamp(a.vs,-2,3.8)*.111
   dx=trail(g.layout,tx,p.s)-p.x;dy=ty-p.s
   speed=clamp(Math.hypot(dx,dy)*6,0,i===4?4.45:4.96)
   if(speed<.15)speed=0
  }
  const len=Math.hypot(dx,dy)||1
  if(chick&&p.joined&&g.t-p.joined<.32)speed*=.36
  if(i>0&&i<5&&g.line&&L.s-p.s>1.45+i*.88&&dy<0)speed=0
  if(p.jump>0)speed*=1.24
  if(p.bump>.39)speed*=.12
  if(g.brake)speed=0
  const k=1-Math.exp(-dt*(g.brake?27:i?12:10))
  p.vx+=(dx/len*speed-p.vx)*k;p.vs+=(dy/len*speed-p.vs)*k
  if(!i&&o.kind==='bridge'&&Math.abs(ds)<2.9&&!g.brake&&g.level)p.vx+=Math.sin(g.t*3)*g.level*dt*5.5
  const x=p.x+p.vx*dt,s=p.s+p.vs*dt
  const leash=g.line||g.layout.some(q=>q.kind==='bridge'&&Math.abs(p.s-q.s)<4)?Math.min(7.7,1.81+Math.min(i,4)*.87+Math.max(0,i-4)*.55):g.freeWalk?9:7.9
  let ns=i?clamp(s,Math.max(-7,L.s-leash),Math.min(L.s+(g.freeWalk?6.6:4.7),maxS)):clamp(s,Math.min(maxS,minS),maxS)
  if(i&&g.brake)ns=p.s
  let nx=trail(g.layout,x,ns)
  if(Math.abs(nx-x)>.025&&Math.abs(ns-p.s)>.001&&Math.abs(nx-p.x)>.04){
   ns=p.s+(ns-p.s)*.43
   nx=trail(g.layout,x,ns)
  }
  if(!i&&g.t-g.last>1.3&&((s>maxS+.002&&o.kind!=='chick')||(Math.abs(nx-x)>.019&&o.kind==='bridge'&&Math.abs(ds)<3.15))){
   if(o.kind==='bridge'||o.kind==='cross'){g.last=g.t;g.warnings++;g.miss++;event(g,'edge')}
  }
  // Kolizje z donicami i toczącą się piłką, z zachowaniem stycznej.
  for(const pot of path.pots){
   if(Math.abs(ns-pot.s)>1)continue
   const x=nx-pot.x,y=ns-pot.s,r=pot.r+(chick?.19:i?.31:.35),d=Math.hypot(x,y)
   if(d<r&&air(p)<.88){
    const ux=d?x/d:1,uy=d?y/d:0,v=Math.min(0,p.vx*ux+p.vs*uy)
    nx+=ux*(r-d);ns+=uy*(r-d)
    p.vx-=v*ux;p.vs-=v*uy
    if(!move){nx-=Math.sign(pot.x)*dt*2.6}
   }
  }
  for(const [j,ball] of path.balls.entries()){
   if(Math.abs(ns-ball.s)>1.65)continue
   const bx=ballX(ball,g.t),rx=nx-bx,ry=ns-ball.s,d=Math.hypot(rx,ry)
   if((chick||!u)&&d<1.38&&!(p.cool>0)){p.jump=.79;p.cool=1.08}
   if(d>.88)continue
   if(air(p)>.48||!u||chick){
    if(!chick&&u&&air(p)>.48&&!(g.leaps&(1<<j))){g.leaps|=1<<j;g.bonus+=35;g.lastHop=g.t;event(g,'hop',i)}
    continue
   }
   if(!g.brake&&!(p.bump>0)){
    p.bump=.68;g.combo=0;g.hits++
    p.vx=(rx<0?-1:1)*3.1;p.vs=ry>0?2.36:-2.36
    nx+=Math.sign(p.vx)*.125;ns+=Math.sign(p.vs)*.13
    event(g,'bonk',i)
   }
  }
  ns=clamp(ns,i?-7:minS,maxS);nx=trail(g.layout,nx,ns)
  p.walk+=Math.hypot(nx-p.x,ns-p.s)
  p.s=ns;p.x=nx
 }
 // Oddzielamy sylwetki. Bot ustępuje sterowanej postaci.
 for(let pass=0;pass<2;pass++)for(let i=1;i<g.p.length;i++)for(let j=0;j<i;j++){
  const p=g.p[i],a=g.p[j],x=p.x-a.x,s=p.s-a.s,d=Math.hypot(x,s)
  const gap=i>=5?(j>=5?.45:.60):j===0?.81:g.line?.81:.91
  if(d>=gap)continue
  const side=d>.0001?x/d:(i%2?1:-1),along=d>.0001?s/d:0
  const shift=Math.min(.126,(gap-d)*.74)
  const active=p.free&&!a.free&&j>0
  const obj=active?a:p,bias=active?-1:1
  obj.x=trail(g.layout,obj.x+side*shift*bias,obj.s)
  obj.s=clamp(obj.s+along*shift*bias,Math.max(-7,L.s-9),Math.min(L.s+(g.freeWalk?6.6:4.7),maxS))
 }
 if(g.k!==g.layout.indexOf(o))return
 for(const q of g.layout)if(q.flower&&!q.picked&&g.p.slice(0,5).some((p,i)=>Math.hypot(p.s-(q.s-5.15),p.x-q.flower)<(i===3?1.04:.76))){
  g.flowers++;q.picked=1;event(g,'flower')
 }
 for(const [j,f] of path.feathers.entries())if(!(g.plumes&(1<<j))){
  const who=g.p.findIndex((p,i)=>i<5&&keys[i]&&dist(p,f)<.75&&(!f.high||air(p)>.26))
  if(who<0)continue
  g.plumes|=1<<j;g.lastPlume=g.t;g.combo=Math.min(3,g.combo+1);g.until=g.t+2.18;g.bonus+=15*g.combo
  event(g,'plume',who)
 }
 if((o.kind==='cross'||o.kind==='bridge')&&L.s>o.s+3.27){
  if(g.miss===0)g.clean++
  event(g,g.miss?'next':'clear');g.green=false;g.wait=g.near=g.miss=0;g.k++
  if(o.kind==='bridge')g.line=false
 }
 if(o.kind==='finish'&&L.s>=o.s&&Math.abs(L.x)<1.85&&g.flock===g.level+3){
  g.gather=.001;g.brake=false;event(g,'gather')
 }
}
export function command(g,role){
 const o=goalFor(g,role),ds=o.s-g.p[0].s
 if(g.done)return 'end'
 if(g.gather)return 'gather'
 if(g.brake&&o.kind!=='cross')return 'held'
 const you=g.p[role]
 if(!(you.cool>0)&&you.vs>.2&&(o.kind!=='chick'||ds>5)){
  const ball=course(g).balls.find(a=>a.s-you.s<4.2&&a.s-you.s>.22)
  if(ball&&!(o.kind==='cross'&&ds<=5.2))return ball.s-you.s>2.12?'ready':'jump'
 }
 if(o.kind==='chick')return dist(g.p[role],o)<radius(g,role)?'call':ds<0?'back':'find'
 if(o.kind==='bridge')return !g.line?'line':ds<3.4?'steady':'aim'
 if(o.kind==='cross')return g.green?(g.brake?'green':'go'):ds>5.2?'zebra':Math.abs(g.p[0].x)>1.76?'center':g.wait<.48&&!g.freeWalk?'stop':'wait'
 return 'finish'
}

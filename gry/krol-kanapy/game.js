// The room host is the sole clock, contact solver and referee. One unit = Edek's height.
export const clamp=(a,b,c)=>Math.min(c,Math.max(a,b)),round=a=>Math.round(a*1000)/1000
export const length= Math.hypot, duration=38, finalTime=8
export const colors=['#ff624d','#64d6ff','#dd94ff','#acfb7d','#ffcd46','#ff95bc','#99a6ff','#39ffd3','#ff9b55','#fff6cf']
const {sin,cos,abs,PI}=Math,TAU=PI*2
export function seedGame(ids,level=0,seed=1,local=0){
 const players=ids.map((id,i)=>{
  let a=TAU*i/ids.length+PI
  let x=2.86*cos(a),z=1.38*sin(a)+.11
  return {id,x,z,y:0,vx:0,vz:0,vy:0,angle:0,score:0,chain:0,streak:0,falls:0,waves:0,step:0,dip:0,dv:0,stun:0,brace:0,jump:0,slam:0,cool:0,out:0,wait:0,off:0,ai:local>0&&i>=local,skin:0}
 })
 return {players,level,seed,t:0,over:0,tilt:0,omega:0,nod:0,ns:0,king:-1,cx:0,cz:0,nx:0,nz:0,move:0,burst:0,events:[],pads:[-1,1].map(s=>({x:s*2.7,z:.78,y:0,w:0,v:0,on:0}))}
}
function effect(g,type,x,z,i=0){
 g.events.push([++g.burst,type,round(x),round(z),i,round(g.t)])
 if(g.events.length>9)g.events.shift()
}
export function rank(g){
 return g.players.map((_,i)=>i).sort((a,b)=>{
  const p=g.players[a],q=g.players[b]
  return (p.off-q.off)||(!!p.out-!!q.out)||(p.out?round(q.out)-round(p.out):round(q.score)-round(p.score))||p.falls-q.falls||round(q.streak)-round(p.streak)||a-b
 })
}
const stages=[[0,0],[-2.65,.23],[2.5,-.51],[0,1.05],[-1.85,-.64],[2.69,.75],[.7,-.66],[-2.4,.74]]
function throne(g){
 const speed=[7.3,6,4.75][g.level],t=g.t/speed,j=Math.floor(t),r=t-j
 const point=k=>k===0?[0,0]:stages[1+(k-1+g.seed%7)%7]
 let a=point(j),b=point(j+1),f=clamp((r-.78)/.22,0,1)
 f=f*f*(3-2*f)
 g.move=clamp((r-.62)/.16,0,1)
 g.cx=(a[0]+(b[0]-a[0])*f)*(g.seed%2===1?-1:1)
 g.cz=a[1]+(b[1]-a[1])*f
 g.nx=b[0]*(g.seed%2===1?-1:1);g.nz=b[1]
}
function ai(g,p,i){
 const k=g.level,t=g.t,angle=i*4+t*(1.9+.2*i),n=g.players.length
 const bias=.26+(.55-.18*k)*(.55+.45*sin(i+t))
 let x=g.cx-p.x+bias*cos(angle),z=g.cz-p.z+bias*sin(angle)
 const d=length(x,z),slow=(.72+k*.1)*(.89+.11*sin(t*4+i))
 const bounce=sin(t*(1.47+.15*k)+i*4.4)> .89
 return [slow*x/Math.max(.51,d),slow*z/Math.max(.51,d),+(p.y>.51&&p.vy<.85&&d<1.42&&!p.slam||p.y===0&&!p.cool&&bounce&&d<1.58&&g.king!==i&&t>1)]
}
function shock(g,p,i){
 effect(g,'wave',p.x,p.z,i)
 p.waves++;p.dip=.307;p.dv=.38;p.cool=1.46;p.brace=.24
 for(const q of g.players){
  if(q===p||q.out||q.wait||q.off)continue
  let dx=q.x-p.x,dz=q.z-p.z,d=Math.max(.025,length(dx,dz))
  if(d>1.92||q.y>.43)continue
  let v=(1-d/2.5)*9.4
  q.vx+=dx*v/d;q.vz+=dz*v/d;q.vy=Math.max(q.vy,2.1+v*.45)
  q.y=Math.max(.03,q.y);q.stun=.245;q.slam=0
 }
}
export function tick(g,inputs,dt=1/60){
 if(g.over)return
 g.t+=dt;throne(g)
 const left=duration-g.t,final=left<=finalTime,level=g.level
 if(left<=finalTime&&left+dt>finalTime)effect(g,'final',0,0)
 let lean=0,tip=0,live=0
 for(const p of g.players){
  if(p.out||p.off||p.wait)continue
  if(p.y<=.01){lean+=p.x;tip+=p.z}
  live++
 }
 const sway=(.046+level*.028)*(final?1.9:1)
 const target=clamp(-.054*lean/Math.sqrt(live+1)+sway*sin(g.t*1.41),-.272,.272)
 g.omega+=((target-g.tilt)*19-g.omega*4.2)*dt;g.tilt+=dt*g.omega
 g.ns+=((clamp(.06*tip/(live+1)+sway*sin(g.t*1.91)*.54,-.14,.14)-g.nod)*23-5*g.ns)*dt;g.nod+=g.ns*dt
 for(const [j,pad] of g.pads.entries()){
  const period=5.75-.61*level,t=(g.t+j*period*.51)%period
  if(t<dt||g.t<=dt){
   pad.x=(j?1:-1)*(.84+(1+sin(g.t*11+g.seed+j)) *1.33)
   pad.z=.22+sin(g.t*7+j+g.seed)*1.12;pad.on=0
  }
  pad.w=clamp((t-(period-2.28))/.96,0,1)
  let r=t-period+1.32
  pad.y=r<0?0:Math.max(0,1.21*sin(r*PI/1.26))
  if(r>=0&&!pad.on){
   pad.on=1;effect(g,'pop',pad.x,pad.z,j)
   for(let p of g.players){
    if(p.wait||p.off||p.out||p.y>.65||length(p.x-pad.x,p.z-pad.z)>1.05)continue
    p.vy=8.42;p.y=.08;p.stun=.19;p.slam=0;p.vx+=1.2*Math.sign(p.x-pad.x)
   }
  }
 }
 for(const [i,p] of g.players.entries()){
  if(p.off||p.out)continue
  if(p.wait>0){
   p.wait=Math.max(0,p.wait-dt)
   if(!p.wait){p.x=i%2?2.45:-2.45;p.z=-.66+.3*(i%5);p.vx=p.vz=p.vy=0;p.y=1.5;p.stun=0;p.slam=0}
   continue
  }
  const [ix,iz,tap]=p.ai?ai(g,p,i):inputs[p.id]||[0,0,0]
  const norm=Math.max(1,length(ix,iz))
  p.brace=Math.max(0,p.brace-dt);p.stun=Math.max(0,p.stun-dt);p.cool=Math.max(0,p.cool-dt)
  const ground=p.y<=0,run=length(ix,iz)>.09
  if(tap&&!p.stun){
   if(ground&&!p.brace){p.jump=.104;p.brace=.13;p.dv=1.9}
   else if(p.y>.19&&!p.slam&&!p.cool){p.vy=-8.9;p.slam=1}
  }
  if(p.jump>0&&(p.jump-=dt)<=0){p.vy=6.57;p.y=.015;p.jump=0;effect(g,'jump',p.x,p.z,i)}
  const grip=p.stun?.73:ground?9.8:3.75
  const speed=p.stun?0:4.22
  p.vx+=(grip*(ix*speed/norm-p.vx)-g.tilt*20)*dt
  p.vz+=(grip*(iz*speed/norm-p.vz)+g.nod*20)*dt
  p.x+=dt*p.vx;p.z+=dt*p.vz
  const v=length(p.vx,p.vz)
  if(ground)p.step+=dt*v*7.61
  let a=run?Math.atan2(ix,iz):Math.atan2(g.cx-p.x,Math.max(.85,g.cz-p.z))
  p.angle+=Math.atan2(sin(a-p.angle),cos(a-p.angle))*dt*(run?16:6)
  p.vy-=18.8*dt;p.y+=p.vy*dt
  if(p.y<0){
   if(p.slam){shock(g,p,i);p.slam=0}
   else if(p.vy< -3){effect(g,'land',p.x,p.z,i);p.dv+=2.9;p.brace=.136}
   p.y=p.vy=0
  }
  // Standing on, or entering, a raised cushion has a surface, not an invisible pass-through.
  for(const pad of g.pads){
   let gap=length((pad.x-p.x)*.86,pad.z-p.z)
   if(pad.y>.04&&gap<.81&&p.y<pad.y+.078){
    p.y=pad.y+.078
    if(p.vy<.01){p.vy=3.45;p.stun=.135;p.slam=0;effect(g,'land',p.x,p.z,i)}
   }
  }
  p.dv+=(((!p.y?.166:0)-p.dip)*144-10*p.dv)*dt;p.dip=clamp(p.dip+dt*p.dv,-.09,.32)
 }
 for(let i=0;i<g.players.length;i++){
  const p=g.players[i];if(p.out||p.wait||p.off)continue
  for(const q of g.players.slice(i+1)){
   if(q.out||q.wait||q.off||abs(q.y-p.y)>.84)continue
   let dx=q.x-p.x,dz=q.z-p.z,d=length(dx,dz)
   if(d>.636)continue
   if(!d){dx=.001;d=.001}
   let nx=dx/d,nz=dz/d,b=(.636-d)*.5
   let f=Math.max(0,(p.vx-q.vx)*nx+(p.vz-q.vz)*nz)*.77
   p.x-=b*nx;p.z-=b*nz;q.x+=b*nx;q.z+=b*nz
   p.vx-=nx*f;p.vz-=nz*f;q.vx+=nx*f;q.vz+=nz*f
  }
 }
 let holder=-1,nearest=1.09
 for(const [i,p] of g.players.entries()){
  if(p.out||p.wait||p.off)continue
  const rear=-1.44+clamp((abs(p.x)-2.48)*1.02,0,1.08)
  if(p.z<rear){p.z=rear;p.vz=abs(p.vz)*.46;if(rear> -1.43)p.vx-=Math.sign(p.x)*.14}
  if(abs(p.x)>4.47&&p.y<.85&&p.z<1.95){
   p.vx=-Math.sign(p.x)*abs(p.vx)*.74;p.x=Math.sign(p.x)*4.47
  }
  if(p.z>2.32||abs(p.x)>4.87){
   effect(g,'fall',p.x,p.z,i);p.falls++;p.chain=0
   if(final)p.out=g.t
   else p.wait=1.42
   continue
  }
  let d=length(p.x-g.cx,p.z-g.cz)-(g.king===i?.115:0)
  if(!p.y&&!p.stun&&d<nearest){nearest=d;holder=i}
 }
 if(holder!==g.king&&holder>=0)effect(g,'take',g.cx,g.cz,holder)
 g.king=holder
 for(const [i,p] of g.players.entries()){
  if(i===holder){p.score+=dt;p.chain+=dt;p.streak=Math.max(p.streak,p.chain)}
  else p.chain=0
 }
 if(left<=0||final&&g.players.filter(p=>!p.out&&!p.off).length<=1){
  g.over=1;g.king=rank(g)[0];effect(g,'end',0,0,g.king)
 }
}
// Compact ordered state. Reject unknown versions, nonfinite values, invalid IDs and event floods.
const P='x z y vx vz vy angle score chain streak falls waves step dip dv stun brace jump slam cool out wait off skin'.split(' ')
const G='level seed t over tilt omega nod ns king cx cz nx nz move burst'.split(' ')
const B='x z y w on'.split(' ')
const pick=(o,k)=>k.map(v=>round(o[v]))
export function pack(g,match){
 return {k:'royal',m:match,h:pick(g,G),p:g.players.map(p=>[p.id,...pick(p,P)]),b:g.pads.map(p=>pick(p,B)),e:g.events}
}
const nums=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(v=>Number.isFinite(v)&&abs(v)<1e8)
const obj=(values,keys)=>Object.fromEntries(keys.map((k,i)=>[k,values[i]]))
export function unpack(s){
 if(!Number.isSafeInteger(s.m)||!nums(s.h,G.length)||!Array.isArray(s.p)||s.p.length<2||s.p.length>10||!Array.isArray(s.b)||s.b.length!==2||!Array.isArray(s.e)||s.e.length>9)return
 if(s.p.some(p=>!Array.isArray(p)||typeof p[0]!=='string'||p[0].length>72||!nums(p.slice(1),P.length))||s.b.some(p=>!nums(p,B.length))||s.e.some(e=>!Array.isArray(e)||typeof e[1]!=='string'||!nums([e[0],...e.slice(2)],5)))return
 let g=obj(s.h,G)
 if(![0,1,2].includes(g.level)||g.t<0||g.t>40||!Number.isInteger(g.king)||g.king< -1||g.king>=s.p.length)return
 return {...g,players:s.p.map(a=>({id:a[0],...obj(a.slice(1),P)})),pads:s.b.map(a=>obj(a,B)),events:s.e}
}

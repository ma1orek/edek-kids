/* One stroke, fixed-step simulation. Coordinates are in 600 x 660 board units. */
'use strict';
const Rescue = (() => {
  const DT = 1/120, R = 7, gravity = 530
  const clamp=(n,l,h)=>Math.max(l,Math.min(h,n))
  const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
  function rng(seed) {
    return function() {
      let x=seed=(seed+0x6d2b79f5)|0
      x=Math.imul(x^x>>>15,x|1)
      x^=x+Math.imul(x^x>>>7,x|61)
      return ((x^x>>>14)>>>0)/4294967296
    }
  }
  function seg(a,b,r=R) {
    const x=a[0],y=a[1],u=b[0]-x,v=b[1]-y
    return {x,y,u,v,r,k:1/(u*u+v*v||1)}
  }
  function near(x,y,s){
    const t=clamp(((x-s.x)*s.u+(y-s.y)*s.v)*s.k,0,1)
    return Math.hypot(x-s.x-t*s.u,y-s.y-t*s.v)
  }
  function line(points) {return points.slice(1).map((b,i)=>seg(points[i],b))}
  function legal(L,s) {
    const {x,y}=L
    return (!L.boss||near(L.boss.x,L.boss.y,s)>L.boss.r+7)&&near(x,y-38,s)>33 && near(x,y-80,s)>41 && near(x,y-125,s)>37 &&
      !L.balls.some(b=>near(b.x,b.y,s)<b.r+5)
  }
  function stroke(L,points) {
    const parts=line(points)
    const used=points.slice(1).reduce((n,b,i)=>n+length(points[i],b),0)
    return {points,parts,used,bonus:parts.some(s=>near(...L.gem,s)<25),
      ok:used>=18&&used<=L.ink+.001&&parts.every(s=>legal(L,s))}
  }
  function begin(L,path) {
    const fixed=L.rails.map(([x,y,a,b])=>seg([x,y],[a,b],11))
    if(L.kind!=='drop')fixed.push(seg([L.x-L.width,L.y+12],[L.x+L.width,L.y+12],12))
    return {L,path,clock:0,tick:0,pulseAt:null,charged:0,strikes:0,bursts:[],finish:0,rest:0,hit:0,blocked:0,fx:[],
      colliders:path.parts.concat(fixed),hero:{x:L.x,y:L.y-30,r:30,vx:L.dx,vy:0},
      balls:L.balls.map(b=>({...b})),spark:0}
  }
  // Resolve the closest feature once per contact so many small pointer segments act like a single surface.
  function bounce(w,b,k,grip,kind) {
    let best=0,nx=0,ny=0,which=-1
    for(let i=0;i<w.colliders.length;i++){
      const s=w.colliders[i],x=b.x-s.x,y=b.y-s.y
      const t=clamp((x*s.u+y*s.v)*s.k,0,1)
      const dx=x-t*s.u,dy=y-t*s.v,sum=b.r+s.r,d2=dx*dx+dy*dy
      if(d2>=sum*sum)continue
      const d=Math.sqrt(d2)||.00001
      if(sum-d>best){best=sum-d;nx=dx/d;ny=dy/d;which=i}
    }
    if(which<0)return false
    const ink=which<w.path.parts.length
    b.x+=nx*(best+.01);b.y+=ny*(best+.01)
    const speed=b.vx*nx+b.vy*ny
    if(speed<0){
      const reflect=ink&&w.L.boss?1.23:k*(kind==='drop'&&!ink?2:1)
      const impact=speed*(grip+(speed<-32?reflect:0))
      b.vx=b.vx*grip-nx*impact
      b.vy=b.vy*grip-ny*impact
      if(kind==='swarm'&&Math.abs(speed)>40){
        b.vx+=ny*b.curl*38;b.vy-=nx*b.curl*38
      }
      if(speed<-62&&(!b.contact||w.clock-b.contact>.105)){
        w.fx.push({x:b.x-b.r*nx,y:b.y-b.r*ny,nx,ny,v:-speed,ink})
        b.contact=w.clock
      }
      if(ink&&speed<-25&&!b.hit){b.hit=true;w.blocked++}
    }
    return ink&&ny<-.5
  }
  // One pulse per stroke. It travels out from the actual contour over 0.48 seconds.
  function pulse(w){
    if(!w||w.finish||w.pulseAt!==null)return false
    w.pulseAt=w.clock
    return true
  }
  function energized(w,b){
    if(w.pulseAt===null||w.clock-w.pulseAt>.48)return false
    const radius=b.r+R+Math.min(49,12+180*(w.clock-w.pulseAt))
    return w.path.parts.some(s=>near(b.x,b.y,s)<radius)
  }
  function step(w) {
    if(w.finish)return
    const L=w.L,h=w.hero,t=w.clock=++w.tick*DT
    w.fx.length=0
    if(L.kind==='drop'){
      h.vy+=gravity*DT
      h.x+=h.vx*DT;h.y+=h.vy*DT
      const soft=energized(w,h)&&h.y+30>=L.zone.y-42&&Math.abs(h.x-L.zone.x)<=L.zone.r+22
      const landed=bounce(w,h,soft?.02:.15,soft?.16:Math.abs(h.vy)>160?.76:.97,'drop')
      if(soft&&landed&&!w.charged){
        w.charged=1;w.bursts.push({x:h.x,y:h.y+27,at:t,points:120})
      }
      if(landed&&Math.hypot(h.vx,h.vy)<93){h.vx*=.81;h.vy*=.81}
      const safe=h.y+30>=L.zone.y-4&&Math.abs(h.x-L.zone.x)<=L.zone.r
      w.rest=landed&&safe&&Math.hypot(h.vx,h.vy)<39?w.rest+DT:0
      if(w.rest>.32)w.finish=1
      else if(h.y>648||h.x<-18||h.x>618||t>=L.time)w.finish=-1
      return
    }
    for(let i=0;i<w.balls.length;i++){
      const b=w.balls[i]
      if(t<b.delay||b.gone)continue
      if(L.kind==='swarm'){
        const phi=Math.atan2(L.y-82-b.y,L.x-b.x)+b.curl*.26*Math.sin(5.8*t+b.phase)
        b.vx+=(Math.cos(phi)*b.speed-b.vx)*DT*5.7
        b.vy+=(Math.sin(phi)*b.speed-b.vy)*DT*5.7
      }else b.vy+=gravity*DT
      b.x+=b.vx*DT;b.y+=b.vy*DT
      if(!L.boss&&energized(w,b)){
        b.gone=true;b.zapped=true;w.charged++
        w.bursts.push({x:b.x,y:b.y,at:t,points:w.charged>5?0:30})
        continue
      }
      bounce(w,b,L.kind==='swarm'?.65:.54,.985,L.kind)
      if(L.boss&&b.hit){
        const {x,y,r,hp}=L.boss
        if(!b.boost&&energized(w,b)&&b.vy<0){
          b.boost=true;w.charged++
          // Split the steering between the initial reflection and a timed correction.
          b.vx=b.vx*.48+.52*(x-b.x)/.32
          b.vy=Math.min(b.vy,-(b.y-y)/.32-85)
          w.bursts.push({x:b.x,y:b.y,at:t,points:30})
        }
        if(Math.hypot(x-b.x,y-b.y)<r+b.r){
          b.gone=true;w.strikes++;w.lastStrike=t
          w.fx.push({x:b.x,y:b.y,v:630,ink:false,boss:true})
          if(w.strikes>=hp){w.finish=1;return}
          continue
        }
      }
      for(let j=0;j<i;j++){
        const a=w.balls[j]
        if(t<a.delay||a.gone)continue
        const dx=b.x-a.x,dy=b.y-a.y,rad=b.r+a.r,d2=dx*dx+dy*dy
        if(d2>=rad*rad||d2<.00001)continue
        const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,z=(rad-d)*.5
        a.x-=z*nx;a.y-=z*ny;b.x+=z*nx;b.y+=z*ny
        const f=Math.min(0,(b.vx-a.vx)*nx+(b.vy-a.vy)*ny)*(L.kind==='swarm'?.58:.76)
        a.vx+=nx*f;a.vy+=ny*f;b.vx-=nx*f;b.vy-=ny*f
        bounce(w,b,.35,.99,L.kind);bounce(w,a,.35,.99,L.kind)
      }
      if(b.y>710||b.x<-110||b.x>710)b.gone=true
      if(Math.hypot(b.x-L.x,b.y-clamp(b.y,L.y-126,L.y-29))<b.r+29){
        w.hit=i;w.finish=-1;return
      }
    }
    if(t>=L.time || w.balls.every(b=>b.gone))w.finish=L.boss?-1:1
  }
  function result(w) {
    const saved=clamp(1-w.path.used/w.L.ink,0,1),win=w.finish===1
    const stars=win?1+(saved>=.20)+(saved>=.40):0
    const power=win?(w.L.zone?w.charged*120:Math.min(5,w.charged)*30):0
    return {win,stars,power,saved:Math.round(100*saved),bonus:win&&w.path.bonus,
      score:win?500+Math.round(500*saved)+(w.path.bonus?150:0)+power:Math.max(1,Math.floor(w.clock*10))}
  }
  return {rng,seg,line,near,clamp,legal,stroke,begin,pulse,step,result,DT,length}
})()
if(typeof module!=='undefined')module.exports=Rescue

'use strict';
function Actors(A){
  const {place,pop,path,grad,rad,oval,line,twinkle,glow}=A
  const c=A.ctx(),{sin,cos,PI,abs}=Math,tau=2*PI,P=Rescue
  const fade=x=>P.clamp(x,0,1),ease=t=>1-(1-fade(t))**3
  const robots=A.asset('bots')
  let live=null,avatarAt=-10,previous=null,prevMood='',gaze=.2,shield=0
  // Keep the full skeletal pose on accelerated devices. Software WebGL uses the same rig's atlas.
  function activate(){
    if(!window.EdekFlight)return
    try{
      const ctx=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:true})
      if(!ctx)return
      const info=ctx.getExtension('WEBGL_debug_renderer_info')
      const soft=info&&/swiftshader|llvmpipe|basic render/i.test(ctx.getParameter(info.UNMASKED_RENDERER_WEBGL))
      ctx.getExtension('WEBGL_lose_context')?.loseContext()
      if(!soft)live=window.EdekFlight()
    }catch{}
  }
  window.addEventListener('load',activate,{once:true})
  function robot(x,y,t,m,k,a,look,brace,v,charge,phase){
    const gesture=['wave','duck','air','spin','cheer'][m]
    const rate=m===0?8:m===1?10:17
    const frame=Math.floor(t*rate)%16
    const size=k*215
    const elapsed=P.clamp(t-avatarAt,0,.1)
    gaze+=(look-gaze)*(1-Math.exp(-elapsed*9))
    shield+=(brace-shield)*(1-Math.exp(-elapsed*13))
    place(x,y-72*k,1,a)
    let drawn=false
    if(live){
      try{
        const liveImg=live.draw(t,gesture,gaze,shield,v,charge,phase)
        if(liveImg){c.drawImage(liveImg,-size*.5,-size*.5,size,size);drawn=true}
      }catch{live=null}
    }
    if(!drawn&&A.atlas.naturalWidth){
      if(m<2){
        c.translate(0,72*k);c.rotate(.029*sin(t*4.6)+.046*gaze)
        c.scale(1,1+.012*sin(t*4.9)-shield*.074);c.translate(0,-72*k)
      }
      c.drawImage(A.atlas,frame%8*256,(m*2+Math.floor(frame/8))*256,256,256,-size*.5,-size*.5,size,size)
    }
    avatarAt=t
    pop()
  }
  function gem(x,y,t,k=1){
    const glint=.5+.5*sin(t*4.3)
    place(x,y+3*sin(t*3),k,.078*sin(t*2))
    glow(0,0,54,'255,184,30',.65)
    const s='M-26 -6L-14 -20H14L26 -6L0 22Z'
    path(s,grad(-22,24,'#ffffd3','#ffbd00','#f4650d'),'#a84916',4)
    path('M-25 -6L-14 -19L-10 -6Z','#fffbc5')
    path('M-14 -19L-10 -6L0 -19Z','#ff9916')
    path('M-10 -6L0 -19L11 -6Z',grad(-20,-6,'#fff','#ffef71'))
    path('M0 -19L11 -6L14 -19Z','#ffb627')
    path('M11 -6L14 -19L25 -6Z','#ffe873')
    path('M-24 -5L-10 -5L0 21Z',grad(-5,17,'#ffe51a','#ff6f04'))
    path('M-10 -5H11L0 21Z',grad(-6,21,'#fffec7','#ffdb1c','#ff9000'))
    path('M11 -5L25 -5L0 21Z','#ff8411')
    path(s,null,'#fff4a8',1.8)
    line(-23,-6,24,-6,'#fffbd7',1.7)
    twinkle(12,-15,6+glint*12,'#fff',-.28);twinkle(-23,6,9-glint*6,'#fff',.33)
    pop()
  }
  function zone(L,t){
    const z=L.zone,x=z.x-z.r,y=z.y,w=z.r*2
    c.fillStyle=grad(y,638,'#0bee9157','#00e6c846','#04ceac00')
    c.fillRect(x,y,w,642-y)
    for(let i=0;i<5;i++){
      const ofs=(t*28+31*i)%155
      line(x,y+ofs,x+w,y+ofs,'#c2ffdd60',1)
    }
    c.setLineDash([12,9]);c.lineDashOffset=-t*22
    line(x,y,x+w,y,'#0d6b74',5);line(x,y-1,x+w,y-1,'#beff93',2);c.setLineDash([])
    for(let v of [x,x+w]){
      place(v,y)
      line(0,6,0,145,'#22ffd186',3);glow(0,0,32,'30,255,124')
      path('M-8 13L-8 -15Q0 -22 8 -15V13L0 22Z',grad(-18,20,'#fff','#54ffc8','#00808e'),'#004458',3)
      path('M-5 -3H5V9L0 13L-5 9Z','#046971');pop()
    }
    place(z.x,592+sin(t*3)*3)
    glow(0,0,45,'77,255,194')
    oval(0,0,19,19,'#055457a3','#96ffc7',2)
    path('M-9 0L-3 7L10 -7',null,'#ceffcf',5);pop()
  }
  function preview(L,t){
    if(!L.zone)return
    for(let j=0;j<7;j++){
      const d=.16+j*.098,x=L.x+L.dx*d,y=L.y+10+265*d*d
      oval(x,y,3,3,'#ecffffda','#2474b2',1.5)
      if(j===6){
        place(x,y+17+sin(t*4)*4,1,-Math.atan(L.dx/422))
        path('M-10 -3L0 5L10 -3',null,'#21678c',8)
        path('M-10 -3L0 5L10 -3',null,'#dafff3',4)
        pop()
      }
    }
  }
  function engine(x,y,r,angle,sw,amp,t){
    place(x,y,r/32,angle)
    const len=32+amp*(1+.1*sin(t*28))
    const color=sw?'247,46,200':'255,99,15'
    glow(0,-29,46,color,.65)
    c.globalCompositeOperation='lighter'
    path('M-18 -16Q-13 -42 0 '+(-len)+'Q13 -39 18 -16Z',grad(-len,-22,'rgba('+color+',0)','rgba('+color+',.55)','#ffd762'))
    for(let i=-1;i<2;i++){
      const u=sin(t*19+i)
      line(i*(17+3*u),-26,i*(17+2*u),-27-(len-32)*(.35+u*.17),'#fff4c98f',1.8)
    }
    pop()
  }
  function bot(x,y,r,id,t,angle,hit){
    const i=hit?12+Math.floor(t*9)%4:Math.floor(t*(id===2?15:6))%12
    const size=r*(id===2?4.7:3.18)
    place(x,y,1,angle)
    if(robots.naturalWidth)c.drawImage(robots,176*(i%8),176*(id*2+Math.floor(i/8)),176,176,-size/2,-size/2,size,size)
    pop()
  }
  function captain(g,t){
    const {w,L}=g,{x,y,r,hp}=L.boss
    const age=w?.lastStrike?w.clock+g.elapsed-w.lastStrike:5
    const hit=fade(1-age*2.7),won=w?.finish===1
    const enter=w||g.drawing?1:ease(g.age/.56)
    const f=won?g.elapsed:0
    const side= x>300?1:-1
    place(x+hit*7*sin(57*t)+side*f*230,y+4*sin(3.1*t)+(1-enter)*51-17*hit-f*610+f*f*334,enter*(1-.42*f),side*f*10+.08*sin(t*3))
    glow(0,-7,122,'255,124,39',.58)
    for(const dir of [-1,1]){
      place(0,0,1,dir*.09*sin(t*6))
      c.scale(dir,1)
      path('M39 -17Q75 -20 98 -43L84 -6L93 -10L76 15L86 13L62 30L36 24Z',grad(-27,29,'#ffe45b','#ff8515','#ab2809'),'#592133',3)
      path('M48 -8L90 -31L74 -5L46 10Z',grad(-28,12,'#fff4c9','#ffba32','#bd3711'))
      path('M48 9L75 1L58 17Z','#ffde59')
      pop()
    }
    bot(0,2,r,[0,1,3][L.theme],t,0,hit>.06)
    place(0,-57,1.14,-.07)
    path('M-28 1L-34 -21L-15 -11L0 -29L15 -11L33 -21L28 1Q0 -4 -28 1Z',grad(-28,3,'#fff9c8','#ffca23','#e66a0b'),'#693043',3)
    path('M-6 -12L0 -21L6 -12L0 -6Z','#f83358','#fff6ab',1.8)
    line(-25,-3,25,-3,'#fffba5',2)
    pop()
    if(!won){
      for(let j=0;j<hp;j++){
        const d=(j-(hp-1)*.5)*39
        line(d-14,67,d+14,67,'#291436',14)
        line(d-14,67,d+14,67,j<(w?.strikes||0)?'#493246':'#ff396e',8)
        if(j>=(w?.strikes||0))line(d-14,65,d+14,65,'#ffb56b',3)
      }
    }
    pop()
  }
  function mobs(g,t){
    const {w,L}=g,balls=w?w.balls:L.balls
    const sw=L.kind==='swarm'
    let target=null,dist=10000
    for(let i=balls.length-1;i>=0;i--){
      const b=balls[i]
      if(b.gone||L.boss&&w?.finish===1)continue
      const waiting=!w||b.delay>w.clock,a=i*2.7+t*3.35
      const intro=w||g.drawing?0:1-ease((g.age-i*.035)/.62)
      const x=b.x+(waiting?sin(1.17*a)*(sw?9:4)+intro*(300-b.x)*.31:0)
      const y=b.y+(waiting?(sw?6:8)*sin(a)+69*intro:0)
      const d=Math.hypot(L.x-x,L.y-85-y)
      if(d<dist){dist=d;target=b}
      const angle=waiting?-Math.atan2(L.x-x,L.y-95-y):Math.atan2(b.vy,b.vx)-PI/2
      const speed=waiting?120:Math.hypot(b.vx,b.vy)
      const hit=w&&b.contact&&w.clock-b.contact<.52
      if(intro>=.98)continue
      if(waiting||speed>115)engine(x,y,b.r*(1-intro),angle,sw,(waiting?31:Math.min(126,speed*.215)),t+i)
      const scale=waiting?(1.06+.048*cos(a))*(1-intro):1
      const type=sw?2:i===0?0:i%3===0?3:i%2?1:0
      bot(x,y,b.r*scale,type,t+i*.291,(waiting?.135*sin(a):P.clamp(.001*b.vx,-.69,.69))+(hit?(w.clock-b.contact)*tau*1.93:0),hit||!!(w&&w.finish))
    }
    return target
  }
  function fx(g,t){
    for(const f of g.fx){
      const age=f.age,q=fade(1-age/f.life)
      const x=f.x+f.vx*age,y=f.y+f.vy*age+240*age*age
      c.globalAlpha=fade(q*3.2)
      if(f.rect){
        place(x,y,1,age*10+f.vx)
        c.fillStyle=f.color;c.fillRect(-3,-8,6,13*cos(age*17+f.y));pop()
      }else if(f.shock){
        oval(f.x,f.y,9+69*(1-q),9+69*(1-q),null,'#f1ffff',3*q)
        glow(f.x,f.y,108*q,'79,220,255',q*.8)
      }else{
        line(x,y,x+.044*f.vx*q,y+.044*(f.vy+480*age)*q,f.color,3*q+.2)
        twinkle(x,y,f.size*q,f.color,age*7)
      }
      c.globalAlpha=1
    }
    const w=g.w
    if(!w)return
    if(w.pulseAt!==null){
      const u=(w.clock-w.pulseAt+g.elapsed)/.58
      if(u<1){
        c.globalAlpha=fade(1-u)
        for(let i=0;i<2;i++)oval(w.hero.x,w.hero.y-50,36+(i+1)*u*174,36+(i+1)*u*174,null,'#afffff',3)
        c.globalAlpha=1
      }
    }
    const labels=[]
    for(const f of w.bursts){
      const age=w.clock+g.elapsed-f.at
      if(age>.82)continue
      const q=fade(1-age/.82)
      c.globalAlpha=fade(q*2.5)
      let top=f.y-14-age*105
      if(f.points){
        while(labels.some(([x,y])=>abs(f.x-x)<75&&abs(top-y)<37))top-=39
        labels.push([f.x,top])
      }
      place(f.x,top,.95+.24*sin(fade(age/.4)*PI),-.1)
      if(f.points){
        c.font='bold 30px Pop,Arial';c.lineJoin='round';c.lineWidth=7;c.strokeStyle='#122554';c.fillStyle='#ffec50';c.textAlign='center'
        c.strokeText('+'+f.points,0,0);c.fillText('+'+f.points,0,0)
      }
      pop();c.globalAlpha=1
    }
  }
  function scene(g,t){
    const {L,w,elapsed,fx:particles,path:stroke}=g
    const won=w&&w.finish===1,lost=w&&w.finish===-1
    const intro=g.drawing||w?0:1-ease(g.age/.9)
    const charge=w&&w.pulseAt!==null?fade(1-(w.clock-w.pulseAt+elapsed)*1.8):0
    const jolt=(w?.spark||0)*fade(1-elapsed*6)+charge*.91
    A.sky(L,t,gaze,intro)
    A.start(3*jolt*sin(t*95),4*jolt*cos(t*86))
    if(L.zone)zone(L,t)
    A.base(L,t)
    if(!w&&!g.drawing)preview(L,t)
    if(!stroke?.bonus)gem(...L.gem,t)
    if(L.boss)captain(g,t)
    const target=mobs(g,t)
    let x=w?w.hero.x:L.x,y=w?w.hero.y+30:L.y
    let a=0,m=L.zone?2:w?1:0,k=1,bracing=w?.spark||0
    if(!w&&L.zone){y+=sin(t*3)*6;a=sin(t*3)*.10}
    if(w&&L.zone){a=w.hero.vx*.00068;if(w.rest>.01)m=1}
    if(!w&&!g.drawing&&!L.zone){
      const u=fade(g.age/.67)
      y-=56*sin(u*PI)
      a=-.1*sin(u*PI)
      if(u>.8)bracing=.66*sin((u-.8)*5*PI)
      if(g.age%5.9>4.1)m=1
    }
    if(won){m=4;y-=abs(sin(elapsed*6))*51;a=sin(elapsed*10)*.15}
    if(lost){
      m=3
      const u=Math.min(elapsed,.96)
      if(L.zone)y=Math.min(557,y)
      const dir=x>300?-1:1
      a=dir*(tau+.31)*Math.min(u*1.25,1)
      x+=dir*54*u;y+=-399*u+423*u*u
      for(let i=0;i<5;i++)twinkle(x+cos(t*6+i*tau/5)*65,y-159+sin(t*6+i*tau/5)*19,16,'#ffc01b',t*3)
    }
    const tip=g.drawing?stroke.points.at(-1)?.[0]:null
    const look=tip!=null?(tip-x)*.005:target?(target.x-x)*.004:.31*sin(t*2)
    robot(x,y,t,m,k,a,P.clamp(look,-1,1),bracing,w?.hero.vx||0,charge,elapsed)
    fx(g,t)
    pop()
  }
  return {scene,bot,robot,jewel:gem}
}
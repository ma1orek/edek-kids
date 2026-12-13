'use strict';
function Actors(A){
  const {place,pop,path,grad,rad,oval,line,twinkle}=A
  const c=A.ctx(),{sin,cos,PI,abs}=Math,tau=2*PI,navy='#102552'
  function eyes(nervous){
    for(let s of [-1,1]){
      place(s*10,-1,1,s*(nervous?.08:-.35))
      oval(0,0,9.3,12,'white','#873142',2.5)
      oval(-1.5*s,2,5.9,8,navy)
      oval(-1.5*s-1.6,-1,2.4,2.4,'#fff')
      if(!nervous)line(-10,-9,10,-10,navy,5)
      pop()
    }
    if(nervous)oval(0,15,4,5,navy)
    else path('M-6 15Q-2 10 5 15',null,'#772032',3.2)
  }
  function orb(x,y,r,angle,hit,t){
    place(x,y,r/32,angle)
    const shape='M-32 1C-35 -20 -17 -31 0 -31C20 -31 33 -16 32 2Q31 31 1 32Q-29 31 -32 1Z'
    for(let j=0;j<8;j++){
      c.rotate(PI/4)
      path('M-12 -26Q-11 -29 -4 -38Q-2 -40 2 -38L11 -26Z','#f66723','#8e243b',4)
    }
    path(shape,rad(-9,-16,49,'#ffec6e','#ff8927','#ff502a','#c6214a'),'#90213a',4)
    path('M-24 -13Q-18 -26 -4 -25',null,'#fff6bd',4.2)
    oval(-26,-6,2.2,2.2,'#fff')
    oval(-20,11,5.3,3,'#ec314b');oval(20,11,5.3,3,'#ec314b')
    eyes(hit)
    pop()
  }
  function drone(x,y,r,angle,hit,t){
    place(x,y,r/27,angle)
    for(let s of [-1,1]){
      place(s*15,-14,1,s*(.7+.51*sin(t*48)))
      oval(0,-18,10,19,grad(-37,1,'#ffffff','#86ecff85'),'#465ea4',3)
      line(0,-3,0,-29,'#ffffffda',3)
      pop()
    }
    path('M-7 24L0 37L7 24Z',navy,navy,3)
    oval(0,0,29,26,rad(-6,-18,49,'#ffdfaa','#ff609c','#9e247a'),navy,5)
    line(-19,16,19,16,navy,7)
    line(-12,-19,12,-19,'#fff195',6)
    place(0,0,.81);eyes(hit);pop()
    pop()
  }
  function jewel(x,y,t,k=1){
    const glow=.5+.5*sin(t*3)
    place(x,y,k)
    oval(0,0,48,48,rad(0,0,48,'#fff9b5','#ffed7099','#ffec5d00'))
    place(0,sin(t*3)*3,1,.075*sin(t*2))
    path('M-26 -6L-16 -19H16L26 -6L0 22Z','#ffba15','#fff',9)
    path('M-26 -6L-16 -19H16L26 -6L0 22Z','#ffbb11','#b25314',4)
    path('M-25 -6L-14 -18H-5L-11 -6ZM-11 -6L-5 -18H6L11 -6Z','#fffda0')
    path('M-24 -5L-10 -5L0 20Z','#ff9815')
    path('M-10 -5H11L0 20Z','#ffde24')
    path('M11 -5L25 -5L0 20Z','#ff7816')
    line(-23,-6,24,-6,'#fffbd7',2)
    twinkle(13,-14,7+glow*7,'#fff');twinkle(-24,7,10-glow*5,'#fff')
    pop();pop()
  }
  function robot(x,y,t,m=0,k=1,a=0,large=null,phase=0){
    const i=9*m+Math.floor((t*(m===0?6.6:10)+phase)%9)
    place(x,y, k,a)
    if(large)c.drawImage(large,-89,-161,178,178)
    else if(A.atlas.naturalWidth)c.drawImage(A.atlas,(i%6)*320,Math.floor(i/6)*320,320,320,-89,-161,178,178)
    pop()
  }
  function flag(x,y,t){
    line(x,y-15,x,y+34,navy,5)
    path('M'+x+' '+(y-14)+'l27 '+(7+Math.sin(t*5)*3)+'l-27 12Z','#93ff6e',navy,4)
  }
  function zone(L,t,h){
    const z=L.zone,x=z.x-z.r,y=z.y,w=z.r*2
    c.fillStyle=grad(y,654,'#42faaa88','#04ceac66','#04ceac00')
    c.fillRect(x,y,w,648-y)
    c.setLineDash([10,10]);line(x,y,x+w,y,'#146e70',5);line(x,y-2,x+w,y-2,'#cbff9a',3);c.setLineDash([])
    flag(x,y,t);flag(x+w,y,t)
    place(z.x,585+sin(t*3)*4)
    oval(0,0,23,23,'#0c957f','#d3ffbb',5)
    path('M-10 0L-3 8L10 -7',null,'#fff',6);pop()
  }
  function guide(L,t){
    let pts=[]
    if(L.zone){
      for(let j=0;j<7;j++){
        const d=.15+j*.106
        pts.push([L.x+L.dx*d,L.y+12+265*d*d])
      }
    }else{
      const used=L.kind==='swarm'?L.nests.length:3
      for(let i=0;i<used;i++){
        const b=L.kind==='swarm'?L.balls[i===0?0:L.nests[0][2]]:L.balls[[0,3,4][i]]
        const a=Math.atan2(L.y-94-b.y,L.x-b.x)
        const d=(L.kind==='swarm'?77:54)+sin(t*4+i)*4
        place(b.x+d*cos(a),b.y+d*sin(a),1,a-PI/2)
        path('M-10 -4L0 3L10 -4',null,'#fff',9)
        path('M-10 -4L0 3L10 -4',null,'#e64435',5)
        pop()
      }
    }
    pts.forEach(([x,y],j)=>{
      oval(x,y,5,5,'#ffffff','#246097',3)
      if(j===6){place(x,y+13,1,-Math.atan(L.dx/422));path('M-10 -3L0 6L10 -3',null,navy,6);pop()}
    })
  }
  function mobs(L,w,t,elapsed){
    let balls=w?w.balls:L.balls
    for(let i=balls.length-1;i>=0;i--){
      const b=balls[i]
      if(b.gone)continue
      const waiting=!w||b.delay>w.clock,sw=L.kind==='swarm',a=i*2.7+t*3.4
      const y=b.y+(waiting?5*sin(a):0),x=b.x+(waiting&&sw?sin(1.23*a)*5:0)
      let phi=waiting?.12*sin(a):Rescue.clamp(.0013*b.vx,-.75,.75)
      if(!sw){
        const d=waiting?Math.atan2(L.y-95-y,L.x-x):Math.atan2(b.vy,b.vx)
        place(x,y,1,d)
        if(waiting||Math.hypot(b.vx,b.vy)>160){
          for(let j=-1;j<2;j++){
            line(-16,j*13,-b.r-14-12*cos(t*4+j+i)-15*(j===0),j*13,'#fff9',4.5)
          }
        }
        pop()
      }
      if(w&&w.finish<0&&w.hit===i)phi=-elapsed*5
      ;(sw?drone:orb)(x,y,b.r,phi,!!b.hit||!!(w&&w.finish),t+i)
    }
  }
  function effects(fx){
    for(const f of fx){
      const t=f.age
      c.globalAlpha=Math.min(1,(f.life-t)*5)
      const x=f.x+f.vx*t,y=f.y+f.vy*t+240*t*t
      if(f.rect){place(x,y,1,t*10+f.vx);c.fillStyle=f.color;c.fillRect(-3,-8,6,16);pop()}
      else twinkle(x,y,f.size*(1-t/f.life),f.color,t*4)
      c.globalAlpha=1
    }
  }
  function scene(g,t){
    const {L,w,elapsed,fx,path:stroke}=g
    A.sky(L,t);A.start()
    const won=w&&w.finish===1,lost=w&&w.finish===-1
    if(L.zone)zone(L,t)
    A.base(L)
    if(!w&&!g.drawing)guide(L,t)
    if(!stroke?.bonus)jewel(...L.gem,t)
    mobs(L,w,t,elapsed)
    let x=w?w.hero.x:L.x,y=w?w.hero.y+30:L.y
    let a=0,m=L.zone?2:0,k=1
    if(!w&&L.zone){y+=sin(t*3)*5;a=sin(t*3)*.07}
    if(w&&L.zone){a=w.hero.vx*.00072;if(w.rest>.01)m=0}
    if(won){m=1;y-=abs(sin(elapsed*6))*41;a=sin(elapsed*10)*.13}
    if(lost){
      m=3
      const u=Math.min(elapsed,.95)
      if(L.zone)y=Math.min(583,y)
      const dir=x>300?-1:1
      a=dir*(tau+.31)*Math.min(u*1.22,1)
      x+=dir*48*u-73*sin(a);y+=-321*u+363*u*u-73*(1-cos(a))
      for(let i=0;i<3;i++)twinkle(x+cos(t*6+i*tau/3)*59,y-155+sin(t*6+i*tau/3)*14,16,'#ffbd12',t*3)
    }
    if(!lost&&w?.spark>0){k=1+w.spark*.17}
    robot(x,y,t,m,k,a)
    effects(fx)
    pop()
  }
  return {scene,orb,drone,robot,jewel,effects}
}

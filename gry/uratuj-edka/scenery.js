'use strict';
function Painter(canvas,atlas){
  let c=canvas.getContext('2d',{alpha:false}),W,H,D,board,cache,last,island
  const {sin,cos,PI,abs}=Math,tau=2*PI
  const navy='#132957'
  function place(x,y,k=1,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k)}
  function pop(){c.restore()}
  function path(d,f,s,w=1){
    const p=new Path2D(d)
    if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke(p)}
    if(f){c.fillStyle=f;c.fill(p)}
  }
  function grad(y,b,...cols){
    let g=c.createLinearGradient(0,y,0,b)
    cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v))
    return g
  }
  function rad(x,y,r,...cols){
    let g=c.createRadialGradient(x,y,0,x,y,r)
    cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v))
    return g
  }
  function oval(x,y,r,h,f,s,w=1,a=0){
    c.beginPath();c.ellipse(x,y,r,h,a,0,tau)
    if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
    if(f){c.fillStyle=f;c.fill()}
  }
  function line(a,b,x,y,col,w){
    c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()
  }
  function twinkle(x,y,r,col,a=0){
    place(x,y,r,a);path('M0 -1Q.1 -.12 .77 0Q.12 .1 0 1Q-.12 .1 -.77 0Q-.1 -.12 0 -1',col);pop()
  }
  function cloud(x,y,k,col,shade){
    place(x,y,k)
    path('M-196 0 Q-206 -8 -163 -12 Q-149 -52 -99 -39 C-101 -117 5 -155 42 -77 Q100 -91 121 -42 Q156 -43 173 -12 Q227 -6 218 1 Q198 20 57 16 Q-171 18 -196 0',grad(-96,10,col,shade))
    path('M-168 -12Q-148 -45 -96 -30Q-73 -80 -31 -57Q6 -29 -14 -12Q-75 -1 -168 -12',col+'70')
    oval(116,23,69,4,shade);oval(-139,25,30,3,shade)
    pop()
  }
  const themes=[
    ['#2295f4','#58d6ff','#bcf5ff','#fff3b7','#fffef2','#c0f1ff','#5bbcea','#309eda','#3776bd','#83d9ec','#2297a6','#296ca2','#0c4769','#149d77','#9af24e'],
    ['#7456e0','#e97dc9','#ffb693','#ffedb7','#fff7cc','#ffc7bd','#c28dd3','#ac60b4','#764797','#fba992','#ac76a6','#694486','#442657','#b35583','#ffc667'],
    ['#15235e','#3551aa','#7769d5','#ffa4c3','#e0e5ff','#9ba0ef','#7365c5','#514fa8','#393883','#8883e0','#41479a','#303375','#191842','#346896','#55dfcb']
  ]
  function tree(x,y,k,color,lit){
    place(x,y,k)
    line(0,0,-1,-50,color,7)
    oval(0,-50,21,35,color)
    oval(-7,-57,13,23,lit,null,0,.2)
    pop()
  }
  function mill(x,y,k,t,lit){
    place(x,y,k)
    path('M-10 5L-4 -99L4 -99L12 5Z',lit)
    place(0,-99,1,t)
    for(let i=0;i<3;i++){path('M0 0 L-8 -24 L-2 -86 Q4 -77 3 -38 L2 0Z',lit);c.rotate(tau/3)}
    oval(0,0,9,9,lit);pop();pop()
  }
  function balloon(x,y,k,a,color){
    place(x,y,k,a)
    line(-20,25,-10,57,'#735991',2);line(20,25,10,57,'#735991',2)
    path('M-13 51H13L10 67H-10Z',grad(51,67,'#ffc056','#914e71'),'#894468',3)
    const shape='M-10 43C-32 19 -54 0 -54 -29C-54 -97 54 -97 54 -29C54 1 32 19 10 43Z'
    path(shape,rad(-19,-56,90,'#fff194',color,'#b42570'),'#fffafacc',3)
    path('M-6 41C-24 13 -46 -54 -10 -79C-38 -79 -65 -34 -13 38ZM6 41C24 13 46 -54 10 -79C38 -79 65 -34 13 38Z',grad(-70,44,'#fffffa','#ffefc0','#f5a46d'))
    path('M-9 44H9L13 34H-13Z','#723864')
    oval(-22,-55,6,13,'#fff9',null,0,.6)
    pop()
  }
  function backdrop(theme,w,h){
    const p=themes[theme],r=Rescue.rng(15),a=w/h
    place(0,0,h/900)
    const ww=a*900
    c.fillStyle=grad(-65,725,...p.slice(0,4));c.fillRect(0,0,ww,900)
    const cx=ww*(theme===2?.76:.23)
    oval(cx,266,404,404,rad(cx,266,398,'#fff9c8b0','#ffffda30','#ffffff00'))
    place(cx,266)
    for(let i=0;i<20;i++){c.rotate(tau/20);path('M0 0L1350 -80L1350 80Z','#fffbe217')}
    pop()
    if(theme!==0)oval(cx,266,60,60,'#fffae2ce')
    if(theme===2)oval(cx-20,247,56,56,'#6267c4')
    for(let i=0;i<Math.floor(ww/18);i++){
      twinkle(r()*ww,90+r()*590,r()*6+2,'#fffffdb0')
    }
    for(let i=-1;i<ww/340+1;i++){
      c.globalAlpha=.78
      cloud(i*355+50,243+125*r(),.53+r()*.68,p[4],p[5])
      cloud(i*331+132,467+52*r(),.85+r()*.62,p[4],p[5])
    }
    c.globalAlpha=1
    for(let j=0;j<3;j++){
      const n=ww/2
      let x=-150
      c.globalAlpha=.33+j*.26
      while(x<ww+155){
        const width=56+r()*115,side=Math.min(1,Math.abs((x-n)/(n||1))*1.6)
        const y=520+96*j-135*side+111*r()
        place(x,y,width/120)
        path('M-160 870Q-138 317 -104 105C-80 -43 41 -36 84 44Q125 103 183 880Z',grad(0,423,p[6+j],p[9]))
        path('M-110 156Q-103 -10 15 0Q-43 21 -49 158L-90 317Z','#e5ffff24')
        if(j>0)for(let k=-2;k<3;k++){
          oval(k*24,k*k*7+6,10+r()*11,11+r()*17,p[6+j])
        }
        pop()
        x+=width*(.88+r()*.63)
      }
    }
    c.globalAlpha=1
    for(let i=0;i<ww/360+1;i++)cloud(i*380,715+r()*95,1.3,p[5],p[9])
    const sides=ww>1000
    for(let mirror of [0,1]){
      place(mirror?ww:0,mirror?71:0)
      c.scale(mirror?-1:1,1)
      if(!sides)c.scale(.53,1)
      path('M0 467Q36 454 61 469L95 500L155 508L183 555L263 563L348 817L0 837Z',grad(468,774,p[10],p[11]))
      path('M0 485L65 513L98 527L117 707L77 647L67 792L0 874ZM182 583L206 610L192 694Z',p[11])
      path('M0 478Q40 463 67 478L95 507L163 518L178 547L257 565L276 583L184 577L129 541L54 528Z',p[10])
      c.globalAlpha=1
      for(let j=0;j<8;j++){
        const x=12+j*32
        tree(x,487+x*.41,.41+r()*.67,p[10],p[9])
      }
      c.globalAlpha=1
      
      path('M0 626 Q106 642 147 731 Q205 713 346 819 L566 900 H0Z',grad(622,895,p[11],p[12]))
      for(let j=0;j<26;j++){
        const x=r()*410
        tree(x,680+x*.58,r()*1.14+.6,p[11],p[10])
      }
      pop()
    }
    for(let i=0;i<ww/330+1;i++)cloud(i*330+50,891+30*r(),1.42,p[5],p[9])
    for(let mirror of [0,1]){
      place(mirror?ww:0,900);c.scale(mirror?-1:1,1)
      if(!sides)c.scale(.77,.85)
      path("M0 -155Q218 -73 415 23H0Z",p[12])
      for(let j=0;j<36;j++){
        const x=r()*Math.min(ww*.30,465),y=-120+x*.38+r()*41
        oval(x,y,61,73,grad(y-73,y+31,p[13],p[12]))
      }
      for(let j=0;j<34;j++){
        const x=r()*Math.min(ww*.28,390),y=-77+x*.28+r()*37
        leaf(x,y,.8+r(),r()*2-.5,p[12],p[13])
        if(j%4===0)flower(x,y-38,.54+r()*.6,j%3?'#ffc31e':'#ff699a')
      }
      pop()
    }
    pop()
  }
  function leaf(x,y,k,a,f,g){
    place(x,y,k,a)
    path('M0 0Q-31 -26 0 -54Q30 -24 0 0',f)
    path('M0 0Q-31 -26 0 -54Z',g);pop()
  }
  function flower(x,y,k,col){
    place(x,y,k,.21)
    for(let j=0;j<5;j++){oval(0,-8,5.6,8.5,col);c.rotate(tau/5)}
    oval(0,0,6,6,'#ff9824');oval(0,-1,5,4,'#ffe840');pop()
  }
  function land(x,y,w,theme){
    const p=themes[theme],r=Rescue.rng(18)
    place(x,y);c.scale(w/116,1)
    path('M-113 15Q-118 42 -98 58L-87 82L-71 86L-62 111L-32 117L-11 149L16 139L37 108L66 104L87 77L105 59L117 17Z',grad(23,146,'#734467','#704774','#242955'),'#222b61',8)
    path('M-108 30L-71 41L-54 95L-84 72Z','#b76169')
    path('M-60 39L-24 49L-10 111L-48 103Z','#935679')
    path('M13 44L38 44L13 103L0 118Z','#b3636c')
    path('M52 45L107 36L83 74L51 95Z','#452e63')
    path('M-83 58L-63 63L-66 75L-77 73ZM34 60L52 54L41 75L33 71Z','#ee977b')
    for(let i=0;i<6;i++){
      const px=i%2===0?-90+22*i:86-(i-1)*21,py=37
      const len=2+Math.floor(r()*5)
      for(let j=0;j<len;j++){
        leaf(px+sin(j)*3,py+j*11,.38,PI+(j%2?-.39:.39),'#13516a','#20a278')
      }
    }
    path('M-118 3Q-134 20 -115 34Q-99 39 -80 35Q-68 58 -41 44Q-22 60 3 46Q28 65 54 42Q74 55 94 32Q130 39 122 8Z',grad(0,59,'#5cc63b','#199e59','#097773'),'#173557',7)
    path('M-120 6Q-116 -6 -90 -6H88Q111 -6 120 5Q126 15 100 19Q86 26 58 22Q40 32 15 25Q-4 36 -39 24Q-71 31 -82 21Q-132 24 -120 6',grad(-4,25,'#effe70',p[14],'#55d741'))
    for(let side of [-1,1]){
      for(let j=0;j<8;j++)leaf(side*(85+24*r()),6,.22+r()*.33,r()*2-1,'#2fb37d','#a7ef4c')
      flower(side*99,-12,.85,side<0?'#ff7187':'#fffdf3');flower(side*79,-7,.58,side<0?'#fff9ea':'#ffca24')
    }
    for(let j=0;j<19;j++){let v=r()*206-103;line(v,14+r()*8,v+4,16+3*r(),'#f6ff8c',2)}
    oval(0,4,65,10,'#24605070')
    path('M-69 2Q-69 -6 -54 -6H54Q69 -6 69 2V8Q69 15 53 15H-52Q-69 15 -69 8Z',grad(-6,15,'#bacfea','#294273','#162745'),navy,3)
    oval(0,0,69,7,'#bddff6');oval(0,0,60,5,'#417092')
    line(-24,10,24,10,'#7affff',4)
    pop()
  }
  function resize(w,h,d,b,L){
    W=w;H=h;D=d;board=b
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
    cache=document.createElement('canvas');cache.width=canvas.width;cache.height=canvas.height
    const main=c;c=cache.getContext('2d')
    c.scale(d,d);backdrop(L.theme,W,H);c=main
    last=L.theme
    island=document.createElement('canvas')
    island.width=650;island.height=420
    c=island.getContext('2d');c.scale(2,2);land(162,40,L.width||116,L.theme);c=main
  }
  function sky(L,t){
    if(last!==L.theme)resize(W,H,D,board,L)
    c.resetTransform();c.drawImage(cache,0,0);c.scale(D,D)
    const s=H/900,wide=W>H*1.05
    if(W>H*1000/900){
      for(let side of [0,1]){
        place(side?W:0,side?71*s:0,s);c.scale(side?-1:1,1)
        mill(160,534,1.27,(side?-.3:.7)+t*.29,themes[L.theme][4])
        mill(224,558,.69,.19+t*.44,themes[L.theme][4]);pop()
      }
    }
    c.globalAlpha=wide?1:.75
    balloon(W*(wide?.15:.052),(wide?218:266)*s+sin(t*.72)*9,(wide?.87:.42)*s,sin(t*.61)*.073,'#ff4266')
    balloon(W*(wide?.835:.957),(wide?208:489)*s+cos(t*.55)*13,(wide?.62:.29)*s,-sin(t*.56)*.066,'#8932e4')
    c.globalAlpha=1
    for(let i=0;i<14;i++){
      let r=2+2*sin(t*1.9+i)
      twinkle((i*379+43)%W,(i*297+H-13*t%H+H)%H,2+r,'#fffddecc')
    }
  }
  function start(){place(board.x,board.y,board.s)}
  function base(L){
    if(L.kind!=='drop')c.drawImage(island,L.x-162,L.y-40,325,210)
    for(let [x,y,a,b] of L.rails){
      line(x,y+3,a,b+3,navy,27);line(x,y,a,b,'#2064b6',22);line(x,y-4,a,b-4,'#6adaff',13)
      c.setLineDash([12,18]);line(x,y-7,a,b-7,'#e6ffff',4);c.setLineDash([])
      for(let [u,v] of [[x,y],[a,b]]){
        oval(u,v,8,8,'#103768')
        oval(u,v,5,5,'#54fff3')
      }
    }
  }
  return {resize,sky,start,pop,base,land,place,path,grad,rad,oval,line,twinkle,balloon,ctx:()=>c,atlas}
}

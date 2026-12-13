'use strict';
function Painter(canvas,atlas){
  let c=canvas.getContext('2d',{alpha:false}),W,H,D,board,cache,last,island
  const {sin,cos,PI,abs}=Math,tau=2*PI
  const images={}
  function asset(name){
    if(!images[name]){
      const img=new Image()
      img.src=name+'.webp';images[name]=img
    }
    return images[name]
  }
  for(const k of ['island','bots'])asset(k)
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
  function glow(x,y,r,rgb='70,235,255',alpha=.6){
    place(x,y);c.globalCompositeOperation='lighter'
    oval(0,0,r,r,rad(0,0,r,'rgba('+rgb+','+alpha+')','rgba('+rgb+','+alpha*.27+')','rgba('+rgb+',0)'));pop()
  }
  const rng=Rescue.rng(334)
  const dust=Array.from({length:64},()=>({u:rng(),v:rng(),k:rng(),n:rng()}))
  function resize(w,h,d,b,L){
    W=w;H=h;D=d;board=b
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
    c.imageSmoothingQuality='high'
    asset((W<H*.89?['tall','dusk','polar']:['sky','reef','orbit'])[L.theme])
  }
  function sky(L,t,drift=0,zoom=0){
    c.setTransform(D,0,0,D,0,0)
    const tall=W<H*.89
    let img=asset((tall?['tall','dusk','polar']:['sky','reef','orbit'])[L.theme])
    if(img.naturalWidth){
      const ratio=img.naturalWidth/img.naturalHeight
      const w=Math.max(W,H*ratio*.775),h=Math.max(H,W/ratio*.82)
      const sw=w*(1.025+.024*zoom),sh=h*(1.025+.024*zoom)
      c.drawImage(img,(W-sw)/2+sin(t*.19)*4+drift*3,(H-sh)/2+cos(t*.25)*3,sw,sh)
    }else{
      c.fillStyle=grad(0,H,'#0b2261','#1272b4','#bbfff7');c.fillRect(0,0,W,H)
    }
    c.fillStyle=grad(0,H*.22,'#01143896','#02163724','#01153300');c.fillRect(0,0,W,H*.22)
    c.fillStyle=grad(H*.72,H,'#04133300','#04234613','#05173f84');c.fillRect(0,H*.72,W,H*.28)
    if(L.theme<2){
      const r=H/800
      for(let j=0;j<7;j++){
        const px=((t*.027+j*.029+L.index*.153)%1.3-.17)*W,py=H*(.49+.009*j-.025*sin(t*.4+j))
        place(px,py,r*(.5+.25*sin(j)),.09*cos(t*4+j))
        const f=4*sin(t*4+j*5.2)
        path('M-8 '+f+'Q-3 -1 0 2Q3 -1 8 '+f+'Q3 1 0 3Z','#184f8380')
        pop()
      }
    }else{
      for(let j=0;j<3;j++){
        const p=(t*.16+j*.317)%1,x=W*(1.05-1.6*p),y=H*(.07+j*.043+p*.48)
        place(x,y,H/900,-.2)
        const g=c.createLinearGradient(0,0,118,0)
        g.addColorStop(0,'#acfafffa');g.addColorStop(1,'#58d8ff00')
        path('M0 -1.6L125 0L0 1.6Z',g);glow(0,0,10);pop()
      }
    }
    for(const d of dust){
      const x=d.u*W+sin(d.v*12+t*.3)*18,y=(H*2+d.v*H-t*(6+d.k*15)%(H+10))%(H+10)-5
      const pulse=.5+.5*sin(t*(1+d.v)+d.u*21),size=(.8+2*d.n)*pulse
      if(d.n>.86)glow(x,y,12*size,d.n>.94?'255,176,77':'144,248,255',.09)
      if(size>.12)oval(x,y,size,size,d.n>.82?'#ffeb9fbf':'#e5ffff85')
    }
  }
  function start(dx=0,dy=0){place(board.x+dx*board.s,board.y+dy*board.s,board.s)}
  function base(L,t){
    const tile=asset('island')
    if(!L.zone&&tile.naturalWidth){
      const width=(L.width+12)*2.12
      place(L.x,L.y)
      if(L.theme)c.filter=L.theme===1?'sepia(.31) saturate(1.37) hue-rotate(-19deg)':'saturate(.6) hue-rotate(119deg)'
      c.drawImage(tile,-width*.50,-width*.19,width,width*2/3)
      c.filter='none'
      glow(0,width*.055,28+sin(t*3)*6,'70,231,255',.45)
      const s=c.createRadialGradient(0,0,2,0,0,57)
      s.addColorStop(0,'#13204def');s.addColorStop(.58,'#14214494');s.addColorStop(1,'#14214400')
      c.scale(1,.123);oval(0,0,59,59,s)
      pop()
    }
    for(const [x,y,a,b] of L.rails){
      const d=Math.hypot(a-x,b-y)
      place(x,y,1,Math.atan2(b-y,a-x))
      line(0,3,d,3,'#09162d',24)
      line(0,0,d,0,grad(-12,10,'#f3fcff','#7287a8','#102040','#365078'),22)
      line(1,-1,d-1,-1,'#132546',9)
      line(2,-2,d-2,-2,'#50ebff',4)
      for(let k=15;k<d-8;k+=17)line(k,-2,k+5,-2,'#e1fffe',2)
      for(const v of [0,d]){
        oval(v,0,13,13,grad(-13,13,'#fffdae','#ff8b0a','#974116'),'#192843',3)
        oval(v,0,8,8,'#1c344f')
        oval(v,0,5,5,'#9bffff');glow(v,0,14)
      }
      pop()
    }
  }
  return {resize,sky,start,pop,base,place,path,grad,rad,oval,line,twinkle,glow,asset,ctx:()=>c,atlas}
}
// The glass case is 12 units wide. Positive Y is up. Positive Z faces the viewer.
export const N=2160, W=160,H=64, S=.075, B=-2.55, R=.088,DT=1/60
export const clamp=(v,l,h)=>Math.max(l,Math.min(v,h))
export const levels=[
 {name:['Pierwsza struga','First pour'],need:[[0],[1],[2]],quota:150, pins:[], hint:['Połącz każdy kolor z jego słoikiem.','Connect each colour to its jar.']},
 {name:['Mosiężny las','Brass forest'],need:[[0],[1],[2]],quota:245,pins:[[-4,.75],[-3.4,-1.15],[-.35,.2],[.4,-1.25],[4,1.3],[4,-.6]],hint:['Omiń kołki. Poszerz tunel, jeśli kulki utkną.','Go around the pegs. Widen a tunnel if marbles jam.']},
 {name:['Dwa dopływy','Tributaries'],need:[[0],[0,2],[2]],quota:80,pins:[[-2.1,-.15],[2.1,-.15]],hint:['Rozdziel czerwone i niebieskie. Środek potrzebuje obu.','Split red and blue. The middle needs both.']},
 {name:['Zwrotnice','Switchbacks'],need:[[0],[1],[2]],quota:260,pins:[[-5,-1],[1,.85],[3.3,-1.25]],chutes:[[-3.95,.36,.52],[0,-.55,-.58],[4,.45,.6]],hint:['Dotknij osi rynny, żeby zmienić jej nachylenie.','Tap a chute pivot to change its slope.']},
 {name:['Splot','Braided streams'],need:[[0,1],[1],[1,2]],quota:50,pins:[[-3,.5],[3,.5]],chutes:[[-3.88,-1.62,-.54],[3.88,-1.62,.54]],hint:['Poprowadź złote kulki do wszystkich trzech słoików.','Guide gold marbles to all three jars.']},
 {name:['Wielka kaskada','Grand cascade'],need:[[0],[0,1,2],[2]],quota:120,pins:[[0,.97],[-1.28,-1.5],[1.28,-1.5]],chutes:[[-3.6,.6,-.52],[3.6,.6,.52],[0,-.65,.53]],hint:['Zmieszaj trzy kolory pośrodku i napełnij boczne słoiki.','Mix all three in the centre and fill the outer jars.']},
 {name:['Pracownia','Free build'],free:true,need:[[0,1,2],[0,1,2],[0,1,2]],quota:1,pins:[],chutes:[[-3.65,0,-.5],[0,.8,.54],[3.65,0,.5]],hint:['Zbuduj własną kaskadę. Możesz dosypać piasku i przechylić rynny.','Design a cascade. Add sand and tilt the chutes.']}
]
const D=R*2, CELL=.19, nx=68, nz=6, stride=nx*nz
const neigh=[]
for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)for(let i=-1;i<=1;i++)neigh.push(i+j*stride+k*nx)
const offsets=new Int16Array(neigh)
const F=n=>new Float32Array(n)
export class Machine{
 constructor(level,seed){
  this.level=level;this.seed=seed;this.def=levels[level];this.tick=0
  this.px=F(N);this.py=F(N);this.x=F(N);this.y=F(N);this.z=F(N);this.u=F(N);this.v=F(N);this.w=F(N)
  this.alive=new Uint8Array(N);this.color=new Uint8Array(N)
  this.sand=new Uint8Array(W*H).fill(1);this.occupied=new Uint8Array(W*H);this.version=1;this.cuts=0;this.gates=[0,0,0];this.opening=[0,0,0];this.lit=[0,0,0]
  this.ch=(this.def.chutes||[]).map(([x,y,a])=>({x,y,a,target:a}))
  this.pins=this.def.pins
  this.first=new Int16Array(64*stride);this.next=new Int16Array(N)
  this.bins=new Array(9).fill(0);this.stacks=new Uint8Array(60*3)
  this.hits=0;this.wrong=0;this.won=false;this.lost=false;this.released=0;this.started=-1
  let rng=seed>>>0
  function rnd(){rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng/4294967296}
  for(let i=0;i<N;i++){
   let c=this.color[i]=i/720|0
   this.x[i]=(c-1)*4+(i%20-9.5)*.181+(rnd()-.5)*.012+((i/60|0)%2-.5)*.072
   this.y[i]=2.635+(Math.floor(i/60)%12)*.174+(rnd()-.5)*.011
   this.z[i]=(Math.floor(i/20)%3-1)*.18+(rnd()-.5)*.003
  }
  for(let c=-4;c<=4;c+=4)this.draw(c,2.42,c,2.42,false,.63)
  for(const [x,y] of this.pins)this.draw(x,y,x,y,false,.44)
  for(const p of this.ch)this.draw(p.x-.76,p.y,p.x+.76,p.y,false,.88)
  this.cuts=0
 }
 get score(){return Math.max(0,Math.round((this.won?1500:0)+this.progress*4000+this.hits*.35-this.wrong*1.25-this.cuts*.10))}
 get progress(){return this.def.need.reduce((s,n,b)=>s+n.reduce((u,c)=>u+Math.min(1,this.bins[3*b+c]/this.def.quota),0)/n.length,0)/3}
 get stars(){return this.won?1+(this.wrong<40)+(this.cuts<4000):0}
 draw(x,y,u,v,add=false,r=.485){
  let dx=u-x,dy=v-y,len=dx*dx+dy*dy||1,change=0
  let lo=clamp(Math.floor((Math.min(x,u)-r+6)/S),0,W-1),hi=clamp(Math.ceil((Math.max(x,u)+r+6)/S),0,W-1)
  let bottom=clamp(Math.floor((Math.min(y,v)-r-B)/S),0,H-1),top=clamp(Math.ceil((Math.max(y,v)+r-B)/S),0,H-1)
  if(add){
   this.occupied.fill(0)
   for(let n=0;n<N;n++)if(this.alive[n]===1){
    const l=Math.max(lo,Math.ceil((this.x[n]+6-.14)/S-.5)),h=Math.min(hi,Math.floor((this.x[n]+6+.14)/S-.5))
    if(l>h)continue
    for(let j=Math.max(bottom,Math.ceil((this.y[n]-B-.14)/S-.5));j<=Math.min(top,Math.floor((this.y[n]-B+.14)/S-.5));j++)
     this.occupied.fill(1,j*W+l,j*W+h+1)
   }
  }
  for(let j=bottom;j<=top;j++)for(let i=lo;i<=hi;i++){
   const k=i+j*W;if(this.sand[k]===+add)continue
   let a=(i+.5)*S-6-x,b=(j+.5)*S+B-y,t=clamp((a*dx+b*dy)/len,0,1)
   if((a-t*dx)**2+(b-t*dy)**2>r*r)continue
   if(add){
    const X=a+x,Y=b+y
    if(this.ch.some(p=>Math.abs(X-p.x)<1.25&&Math.abs(Y-p.y)<.82)||this.pins.some(p=>(X-p[0])**2+(Y-p[1])**2<.16))continue
    if(this.occupied[k])continue
   }
   this.sand[k]=+add;change++
  }
  if(change){this.cuts+=change;this.version++}
 }
 act(a){
  const [op,i,j,x,y]=a
  if(op===0||op===1&&this.level>0)this.draw(i/100,j/100,x/100,y/100,!!op)
  if(op===2){
   this.gates[i]^=1
   if(this.started<0)this.started=this.tick
   if(!this.lit[i]){this.alive.fill(1,720*i,720*(i+1));this.lit[i]=1;this.released+=720}
  }
  if(op===3&&this.ch[i])this.ch[i].target*=-1
 }
 catch(i){
  const b=clamp(Math.floor((this.x[i]+6)/4),0,2),c=this.color[i]
  let slot=clamp(Math.floor((this.x[i]-(b-1)*4)/.18+10),0,19),row=clamp(Math.round(this.z[i]/.18)+1,0,2)
  let best=0,cost=Infinity
  for(let a=0;a<60;a++){
   let k=a+60*b,f=this.stacks[k]+.3*Math.abs(a%20-slot)+.16*Math.abs((a/20|0)-row)
   if(f<cost){best=k;cost=f}
  }
  let h=this.stacks[best]++
  this.alive[i]=2;this.x[i]=(b-1)*4+((best%20)-9.5)*.182+(h%2-.5)*.076+.008*((i%5)-2)
  this.y[i]=h<10?-4.76+.169*h+.006*(i%4):-8
  this.z[i]=((best/20|0)%3-1)*.179
  this.bins[b*3+c]++
  if(this.def.need[b].includes(c))this.hits++;else this.wrong++
 }
 step(){
  this.tick++
  if(this.won||this.lost)return
  const {x,y,z,u,v,w,alive,first,next,sand,opening,gates}=this
  for(let b=0;b<3;b++)opening[b]+=clamp(gates[b]-opening[b],-.085,.085)
  for(const p of this.ch){
   p.a+=clamp(p.target-p.a,-.065,.065);p.dx=Math.cos(p.a);p.dy=Math.sin(p.a)
  }
  if(!this.released)return
  this.px.set(x);this.py.set(y)
  first.fill(-1)
  for(let i=0;i<N;i++){
   if(alive[i]!==1)continue
   u[i]*=.994;v[i]=Math.max(-8,v[i]-.248);w[i]*=.976
   x[i]+=u[i]*DT;y[i]+=v[i]*DT;z[i]+=w[i]*DT
   const k=Math.floor((x[i]+6.35)/CELL)+Math.floor((y[i]+5.55)/CELL)*stride+Math.floor((z[i]+.558)/CELL)*nx
   for(let j=0;j<27;j++)for(let m=first[k+offsets[j]];m>=0;m=next[m]){
    let a=x[i]-x[m],b=y[i]-y[m],c=z[i]-z[m],d=a*a+b*b+c*c
    if(d>=D*D||d<1e-10)continue
    d=Math.sqrt(d);a/=d;b/=d;c/=d
    let move=.49*(D-d)
    x[i]+=a*move;x[m]-=a*move;y[i]+=b*move;y[m]-=b*move;z[i]+=c*move;z[m]-=c*move
    let imp=.56*((u[i]-u[m])*a+(v[i]-v[m])*b+(w[i]-w[m])*c)
    if(imp<0){u[i]-=imp*a;u[m]+=imp*a;v[i]-=imp*b;v[m]+=imp*b;w[i]-=imp*c;w[m]+=imp*c}
   }
   next[i]=first[k];first[k]=i
  }
  for(let i=0;i<N;i++){
   if(alive[i]!==1)continue
   if(z[i]<-.192||z[i]>.192){z[i]=clamp(z[i],-.192,.192);w[i]*=-.23}
   if(Math.abs(x[i])>5.89){x[i]=clamp(x[i],-5.89,5.89);u[i]*=-.34}
   if(y[i]>4.79){y[i]=4.79;v[i]=-Math.abs(v[i])*.21}
   if(y[i]>2.32&&this.py[i]>2.32){
    let c=this.color[i],X=x[i]+4-c*4
    if(Math.abs(X)>1.85){x[i]=4*c-4+clamp(X,-1.85,1.85);u[i]*=-.33}
    if(Math.abs(X)+R>opening[c]*2.05&&y[i]>=2.365&&y[i]<2.61){y[i]=2.61;v[i]=Math.abs(v[i])*.12;u[i]*=.94}
   }
   if(y[i]>B-.15&&y[i]<2.41){
    // Bound the solver correction in dense piles. Sampling the nearest solid cell
    // remains one-sided even if thirty neighbours push a bead into a corner.
    let travelX=x[i]-this.px[i],travelY=y[i]-this.py[i],travel2=travelX*travelX+travelY*travelY
    if(travel2>.0081){
      let ratio=.09/Math.sqrt(travel2)
      x[i]=this.px[i]+travelX*ratio;y[i]=this.py[i]+travelY*ratio
    }
    const left=clamp(((x[i]+6-.14)/S)|0,0,W-1),right=clamp(((x[i]+6+.14)/S)|0,0,W-1)
    const bottom=clamp(((y[i]-B-.14)/S)|0,0,H-1),top=clamp(((y[i]-B+.14)/S)|0,0,H-1)
    let d=.129*.129,fx=0,fy=0
    for(let j=bottom;j<=top;j++)for(let k=left;k<=right;k++){
     if(!sand[j*W+k])continue
     let a=x[i]+6-(k+.5)*S,b=y[i]-B-(j+.5)*S,f=a*a+b*b
     if(f<d){d=f;fx=a;fy=b}
    }
    if(fx||fy)this.bounce(i,fx,fy,.129,.15)
    for(const p of this.pins)this.bounce(i,x[i]-p[0],y[i]-p[1],.3+R,.52)
    for(const p of this.ch){
     let a=x[i]-p.x,b=y[i]-p.y,t=clamp(a*p.dx+b*p.dy,-1.06,1.06)
     this.bounce(i,a-p.dx*t,b-p.dy*t,.18,.27)
     this.bounce(i,x[i]-p.x,y[i]-p.y,.3+R,.29)
    }
   }
   if(y[i]<-2.22&&y[i]>-3.1){
    const a=(x[i]+6)%4-2
    if(Math.abs(a)>1.04){
     const t=clamp((Math.abs(a)-1.59)*.9+(y[i]+2.72)*.435,-.445,.445)
     this.bounce(i,Math.sign(a)*(Math.abs(a)-1.59-t*.9),y[i]+2.72-t*.435,.135,.21)
    }
   }
   x[i]=clamp(x[i],-5.89,5.89)
   if(y[i]<2.35&&y[i]>B-.1){
    const j=Math.floor((y[i]-B)/S),k=Math.floor((x[i]+6)/S)
    if(sand[j*W+k]||sand[(j+1)*W+k]||sand[(j-1)*W+k]||sand[j*W+k-1]||sand[j*W+k+1]){
     x[i]=this.px[i];y[i]=this.py[i];v[i]*=.24;u[i]*=.36
    }
   }

   if(y[i]>1.8){
    u[i]+=0.52*(clamp((x[i]-this.px[i])*60,-3,3)-u[i])
    v[i]+=0.52*(clamp((y[i]-this.py[i])*60,-8,2)-v[i])
   }
   if(y[i]<-3.04){
    const bin=clamp(Math.floor((x[i]+6)/4),0,2)
    x[i]=clamp(x[i],bin*4-5.86,bin*4-2.14)
    if(y[i]<=-4.76+Math.min(9,Math.floor((this.bins[3*bin]+this.bins[3*bin+1]+this.bins[3*bin+2])/60))*.174)this.catch(i)
   }
  }
  if(!this.def.free){
   this.won=this.progress>=.999999
   if(!this.won&&this.tick%20===0){
    for(let c=0;c<3;c++){
     let left=720,need=0
     for(let b=0;b<3;b++){left-=this.bins[b*3+c];if(this.def.need[b].includes(c))need+=Math.max(0,this.def.quota-this.bins[b*3+c])}
     if(need>left)this.lost=true
    }
   }
  }
 }
 bounce(i,a,b,r,e){
  let d=a*a+b*b;if(d>=r*r||d<1e-9)return
  d=Math.sqrt(d);a/=d;b/=d;this.x[i]+=a*(r-d);this.y[i]+=b*(r-d)
  let force=(this.u[i]*a+this.v[i]*b)*(1+e)
  if(force<0){this.u[i]=(this.u[i]-force*a)*.963;this.v[i]=(this.v[i]-force*b)*.98}
 }
}

import {clamp} from './rules.js'
// A floor-anchored, nearly incompressible elastic shape plus a smooth indentation
// field. All deformations sample the same rest coordinates, including the trim.
export function forces(dents,d,angle){
 const [shape,fill]=d,soft=.51+d[7]*.005,cs=Math.cos(angle),sn=Math.sin(angle)
 let flat=0,pinch=0,pull=0,slide=0,swell=0,total=0
 const spots=[]
 for(const o of dents){
  const [a,b,c,u,w,p]=o.val
  const m=o.target[6]||0
  if(m===1)flat+=p*.745
  if(m===2)pinch+=p*.656
  if(m===3)pull+=p*.60
  if(!m){
   let ax=a*cs+c*sn
   flat+=p*(.21+.18*clamp(b+.25))+Math.max(0,-w)*.38
   pull+=Math.max(0,w)*.225
   pinch+=clamp(-u*ax*1.07)*.39
   swell+=p*.06
   slide+=u*.087
   spots.push({a,b,c,u,w,p})
   total+=Math.abs(p)
  }
 }
 // Opposed fingers squeezing inward or pulling apart change the entire volume.
 if(spots.length>1){
  const p=spots[0],q=spots[1]
  const x=(p.a-q.a)*cs+(p.c-q.c)*sn
  const amount=clamp(x*(q.u-p.u),-1,1)
  pinch+=amount*(amount>0?.3:.41)
 }
 const sy=clamp(1+soft*(pull-flat),.256,1.58)
 const bodyGive=[.44,.28,.384][fill]
 const sx=clamp(1-soft*pinch,.336,1.34)
 const wide=clamp(Math.pow(sy,-bodyGive)*(1+clamp(swell,0,.12)),.78,1.41)
 const high=clamp(Math.pow(sx,-bodyGive*.82),.85,1.436)
 const deep=clamp(Math.pow(sx*sy,-bodyGive*.84),.737,1.43)
 const pressure=soft*(total>1.3?1/(1+(total-1.3)*.255):1)
 return {cs,sn,wide,deep,high,sy,sx,pressure,slide:clamp(slide,-.22,.22),spots}
}
export function warp(x,y,z,F,out){
 const {cs,sn,wide,deep,high,sy,sx,pressure,slide,spots}=F
 let X=x*cs+z*sn,Y=y,Z=z*cs-x*sn
 let dx=0,dy=0,dz=0,wgt=0
 for(let i=0;i<spots.length;i++){
  const {a,b,c,u,w,p}=spots[i]
  const h=x-a,j=y-b,k=z-c
  const rr=h*h+j*j+k*k*.47
  const f=1/(1+rr*(4.82-1.57*p)),q=f*f
  const front=h*cs+k*sn
  const weight=p*q
  dx+=u*f*.72+weight*(front*.41-(a*cs+c*sn)*.15)
  dy+=w*f*.72+weight*(j*.398-.065-b*.12)
  dz+=-weight*(.305+.253*clamp(c*cs-a*sn))+.228*p*rr*f-.068*f*(u*u+w*w)
  wgt+=Math.abs(weight)
 }
 const soften=pressure/Math.max(1,wgt*.88)
 const waist=1/(1+3.46*y*y)
 X=(X+dx*soften)*wide*(sx+(1-sx)*.44*(1-waist))+slide*(y+.607)
 // Under a top load most displacement comes from the cap and base.
 // Keep a less compressible strip across the face.
 let H=sy*high
 const cap=.23*clamp(1-H/.88)*(Math.tanh((Y-.12)*6.8)+.99989-1.28*(Y+.607))
 Y=(Y+.607+cap+dy*soften*clamp((y+.607)*1.95))*H-.607
 if(Y>1.82)Y=1.82+.42*Math.tanh((Y-1.82)/.42)
 Z=(Z+dz*soften)*deep
 out.set(X*cs-Z*sn,Math.max(-.607,Y),Z*cs+X*sn)
 return Math.max(0,-dz*soften)
}
// Orthographic front depth in the undeformed mesh. Cache per shape. This
// keeps cheeks, appliqués and little air pockets fitted to every silhouette.
const surfaces=new WeakMap()
export function silhouette(g){
 if(surfaces.has(g))return surfaces.get(g)
 const N=171,H=140,D=new Float32Array(N*H),v=g.attributes.position.array
 let tri=g.index?.array||Uint32Array.from({length:v.length/3},(_,i)=>i)
 for(let i=0;i<tri.length;i+=3){
  let a=tri[i]*3,b=tri[i+1]*3,c=tri[i+2]*3
  const x=v[a]*60+85,y=v[a+1]*60+45
  const u=(v[b]-v[a])*60,w=(v[b+1]-v[a+1])*60
  const k=(v[c]-v[a])*60,l=(v[c+1]-v[a+1])*60,det=u*l-w*k
  if(Math.abs(det)<.00001)continue
  for(let j=Math.ceil(y+Math.min(0,w,l));j<=y+Math.max(0,w,l);j++){
   for(let h=Math.ceil(x+Math.min(0,u,k));h<=x+Math.max(0,u,k);h++){
    let s=((h-x)*l-(j-y)*k)/det,t=((j-y)*u-(h-x)*w)/det
    if(s>=-.00001&&t>=-.00001&&s+t<1.00001){
     let z=v[a+2]*(1-s-t)+v[b+2]*s+v[c+2]*t
     D[j*N+h]=Math.max(D[j*N+h],z)
    }
   }
  }
 }
 function depth(x,y){
  let a=clamp(x*60+85,0,N-2),b=clamp(y*60+45,0,H-2)
  const i=Math.floor(a),j=Math.floor(b),k=i+j*N
  a-=i;b-=j
  return (D[k]*(1-a)+D[k+1]*a)*(1-b)+(D[k+N]*(1-a)+D[k+N+1]*a)*b
 }
 surfaces.set(g,depth)
 return depth
}

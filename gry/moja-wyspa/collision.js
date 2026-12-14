// Horizontal footprints in local island metres. Dimensions are measured from Laguna and Oboz.
import {growth,liveTrees,trees} from './camp.js'
const {abs,cos,sin,hypot,min,max}=Math
const clamp=(x,a,b)=>max(a,min(x,b))
export const radius=.286, gap=.612
const disk=(x,z,r)=>({x,z,r,extent:r})
const box=(x,z,w,d,a=0,r=radius)=>({x,z,r,w,d,s:sin(a),c:cos(a),extent:hypot(w,d)+r})
const furniture=[
 box(-2.23,-1,.91,1.28),box(2.21,-2.12,.84,.5),box(-2.67,1.45,.34,.26,.32)
]
export const room={inside:true,blocks:furniture}
export function outdoors(state,k,buildings){
 const blocks=[]
 for(const [x,z,r,type,,a=0] of buildings){
  if(type===6){
   blocks.push(box(x,z,1.28,1.20,a))
   blocks.push(box(x+1.30*sin(a),z+1.30*cos(a),.61,.12,a))
  }else if(type===3)blocks.push(box(x,z,.80,.41,a))
  else if(type===16)blocks.push(box(x,z,.37,.20,a))
  else if(type===5){
   blocks.push(disk(x,z,1.01))
   blocks.push(box(x+.87*sin(a),z+.87*cos(a),1.0,.085,a))
  }else blocks.push(disk(x,z,({2:.985,4:.90,15:.42,18:1.16})[type]||r))
 }
 for(const [x,z,j,on] of liveTrees(state,k)){
  if(on)blocks.push(disk(x,z,j>=32?.525:k===2?.625:.566))
  else if(j<32&&(trees[j][2]||0)<=state.size[k])blocks.push(disk(x,z,.40))
 }
 const pier=k!==0||state.stage>=2
 if(pier)for(const side of [-1,1])blocks.push(box(.86*side,7.43,.11,2.2))
 if(k)blocks.push(box(-1.42,5.37,.37,.19,.35),box(-2,5.67,.27,.15,1))
 const g=growth(state,k)
 return {pier,blocks,g,land:6.81+g}
}
// Signed distance to a rounded oriented rectangle, or to a round object.
function distance(o,x,z,n){
 const dx=x-o.x,dz=z-o.z
 if(!o.w){
  const m=hypot(dx,dz)
  if(n){n[0]=m?dx/m:1;n[1]=m?dz/m:0}
  return m-o.r
 }
 const a=dx*o.c-dz*o.s,b=dx*o.s+dz*o.c
 const u=abs(a)-o.w,v=abs(b)-o.d
 const h=hypot(max(0,u),max(0,v))
 if(n){
  const nx=(a<0?-1:1)*(h?max(0,u)/h:+(u>v)),nz=(b<0?-1:1)*(h?max(0,v)/h:+(v>=u))
  n[0]=nx*o.c+nz*o.s;n[1]=-nx*o.s+nz*o.c
 }
 return h+min(0,max(u,v))-o.r
}
function onMap(f,x,z,pad=0){
 if(f.inside)return abs(x)<=3.085-pad&&abs(z)<=2.31-pad
 if(f.pier&&abs(x)<.57-pad&&z>=5.16&&z<=9.4-pad)return true
 return x*x+(z+f.g)**2<=(f.land-pad)**2
}
export function clear(f,x,z,pad=0){
 if(!onMap(f,x,z,pad))return false
 for(const o of f.blocks)if(abs(x-o.x)<o.extent+pad&&abs(z-o.z)<o.extent+pad&&distance(o,x,z)<pad)return false
 return true
}
function edge(f,v){
 if(f.inside){v[0]=clamp(v[0],-3.085,3.085);v[1]=clamp(v[1],-2.31,2.31);return}
 if(f.pier&&abs(v[0])<.57&&v[1]>5.16){v[1]=min(9.4,v[1]);return}
 const q=f.land/hypot(v[0],v[1]+f.g)
 if(q<1){v[0]*=q;v[1]=(v[1]+f.g)*q-f.g}
}
// Resolve corners and the shoreline together. A failed correction must never cross a wall.
export function settle(f,x,z){
 const v=[x,z],n=[0,0]
 for(let j=0;j<7;j++){
  edge(f,v)
  let changed=false
  for(const o of f.blocks){
   if(abs(v[0]-o.x)>o.extent||abs(v[1]-o.z)>o.extent)continue
   const d=distance(o,v[0],v[1],n)
   if(d<0){v[0]+=(.00002-d)*n[0];v[1]+=(.00002-d)*n[1];changed=true}
  }
  if(!changed)break
 }
 edge(f,v)
 return v
}
export function walk(f,x,z,u,v){
 const steps=max(1,Math.ceil(hypot(u-x,v-z)/.054))
 const dx=(u-x)/steps,dz=(v-z)/steps
 for(let j=0;j<steps;j++){
  const q=settle(f,x+dx,z+dz)
  if(!clear(f,q[0],q[1],-.0005)||hypot(q[0]-x,q[1]-z)>.075)break
  ;[x,z]=q
 }
 return [x,z]
}
export function free(f,x,z,peers=[]){
 function open(a,b){return clear(f,a,b,.006)&&peers.every(([u,v])=>hypot(a-u,b-v)>=gap+.018)}
 if(open(x,z))return [x,z]
 const [cx,cz]=settle(f,x,z)
 for(let r=.015;r<12;r+=.114){
  const steps=Math.ceil(7+r*21)
  for(let i=0;i<steps;i++){
   const a=6.283185*i/steps
   const u=cx+r*sin(a),v=cz+r*cos(a)
   if(open(u,v))return [u,v]
  }
 }
 return [cx,cz]
}
const coords=p=>p.inside?[p.ix,p.iz]:[p.x,p.z]
function set(p,v){if(p.inside)[p.ix,p.iz]=v;else [p.x,p.z]=v}
export function fitCrew(crew,f){
 const rooms=new Map()
 for(const p of crew){
  const key=p.inside||0
  if(!rooms.has(key))rooms.set(key,[])
  const peers=rooms.get(key),a=free(key?room:f,...coords(p),peers)
  set(p,a);peers.push(a)
 }
}
export function separate(crew,f){
 for(let pass=0;pass<6;pass++){
  let change=false
  for(let i=0;i<crew.length;i++)for(let j=i+1;j<crew.length;j++){
   const a=crew[i],b=crew[j]
   if((a.inside||0)!==(b.inside||0))continue
   const field=a.inside?room:f,[x,z]=coords(a),[u,v]=coords(b)
   if(abs(x-u)>gap||abs(z-v)>gap)continue
   const d=hypot(x-u,z-v)
   if(d>=gap-.0005)continue
   const h=d?(x-u)/d:1,l=d?(z-v)/d:0
   const da=(gap-d+.0001)*(a.busy||a.fishing?.10:b.busy||b.fishing?.9:.5)
   const aa=walk(field,x,z,x+h*da,z+l*da)
   const db=gap-d-(aa[0]-x)*h-(aa[1]-z)*l
   const bb=walk(field,u,v,u-h*db,v-l*db)
   set(a,aa);set(b,bb);change=true
  }
  if(!change)return
 }
}
// Eight-way flood search with no diagonal cuts. Cached for the lifetime of a single goal.
export function route(f,x,z,tx,tz,near){
 const len=hypot(tx-x,tz-z)
 if(len<.001)return []
 const count=Math.ceil(max(0,len-near*.83)/.075)
 let direct=true
 for(let i=1;i<=count;i++){
  const m=i*.075/len
  if(!clear(f,x+(tx-x)*m,z+(tz-z)*m,.006)){direct=false;break}
 }
 if(direct)return []
 const size=f.inside?.15:.235
 const q=[[x,z,-1,0,0]],seen=new Set([0])
 let best=0,bestD=len
 for(let h=0;h<q.length&&h<8600;h++){
  const [a,b,,i,j]=q[h]
  const d=hypot(tx-a,tz-b)
  if(d<bestD){bestD=d;best=h}
  if(d<max(near*.94,size*.79))break
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
   if(!dx&&!dz)continue
   const key=(i+dx)*512+j+dz
   if(seen.has(key))continue
   const u=a+dx*size,v=b+dz*size
   if(!clear(f,u,v,.013)){seen.add(key);continue}
   if(!clear(f,(a+u)/2,(b+v)/2,.003))continue
   seen.add(key);q.push([u,v,h,i+dx,j+dz])
  }
 }
 const via=[]
 for(;best>0;best=q[best][2])via.push(q[best].slice(0,2))
 return via
}

// Geography is shared by the host and guests, independent of screen size.
const {sin,cos}=Math
export const yaw=.32, el=.68, R=Math.cos(yaw), S=Math.sin(yaw), D=Math.sin(el), U=Math.cos(el)
export function plane(x,z,y=0){return [x*R-z*S,(x*S+z*R)*D-y*U]}
export function world(u,v){return [R*u+S*v/D,R*v/D-S*u]}
export function rng(seed){return ()=>{let t=seed+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
export function layout(seed,area,chapter,menu=false){
 const rand=rng(seed^Math.imul(43531,area+1)^Math.imul(131,chapter)),n=k=>Math.floor(rand()*k)
 const cols=3+area+Math.min(chapter,2),rows=2+Math.min(area,1)+Math.min(chapter,2)
 const width=cols*5.2+1,height=rows*5.2+1,size=menu?1.58:1.32-.09*area-.044*Math.min(chapter,4)
 const objects=[],spots=[],crowd=[],obstacles=[]
 function add(type,x,z,rad,h,a=0,scale=1){
  objects.push({type,x,z,a,scale})
  if(rad)obstacles.push({x,z,rad,h})
 }
 const landmark=n(cols)
 const order=[0,1,2,3,4,5]
 for(let i=5;i;i--){let j=n(i+1);[order[i],order[j]]=[order[j],order[i]]}
 let fish=0
 let fountain=false,drum=0,stalls=0,park=0,crane=false
 for(let j=0;j<rows;j++){
  const z=(j-(rows-1)/2)*5.2
  // A working pier, a short break, a fish market and greenery in every district.
  const quay=[0,1,2,3,4,5,6].slice(0,cols)
  if(area===2)for(let k=quay.length-1;k>0;k--){let q=n(k+1);[quay[k],quay[q]]=[quay[q],quay[k]]}
  for(let i=0;i<cols;i++){
   const x=(i-(cols-1)/2)*5.2+(rand()-.5)*(area===1?1.06:.6)
   let kind=n(100),name,rad,h
   if(!j&&i===landmark)[name,rad,h]=[['clock',2,9.5],['fair',3.3,7],['tower',1.55,9.1]][area]
   else if(!j&&(area===0||area===2&&i%2===0))[name,rad,h]=['home'+order[i%6],2.6,7.3]
   else if(area===2&&!crane){crane=true;[name,rad,h]=['crane',2.4,4.7]}
   else if(area===1&&(!j||kind<25)&&++park<4)[name,rad,h]=['circus'+(park%3),1.67,3.8]
   else if(area===2){
    ;[name,rad,h]=[
     ['cargo',1.66,2.4],['stall'+order[j%6],1.85,3.2],['tree'+n(5),1.42,4.4],
     [j%2?'bench':'cart1',1.02,1.22],['cafe'+n(3),1.43,2.7],['cargo',1.66,2.4],['cart0',1.02,1.22]
    ][quay[i]]
   }
   else if((kind<33&&area!==1)||kind<20)[name,rad,h]=['tree'+n(5),1.42,4.4]
   else if((kind<49||area===1&&kind<71)&&stalls++<3)[name,rad,h]=['stall'+order[stalls%6],1.85,3.2]
   else if(kind<65)[name,rad,h]=['cafe'+n(3),1.43,2.7]
   else if(kind<81&&area===1&&!fountain){[name,rad,h]=['spring',1.53,2.9];fountain=true}
   else [name,rad,h]=[n(2)?'bench':'cart0',1.02,1.22]
   if(area===0&&j===rows-1&&i===Math.floor(cols/2))[name,rad,h]=['spring',1.54,2.9]
   const b=z-1.06+(rand()-.5)*(!j?.22:.78)
   add(name,x,b,rad,h,(name==='crane'||name==='fair'||name==='cargo'?0:(rand()-.5)*(area===1?.93:.36)))
   if(name!=='fair'){
    const side=n(2)?1:-1
    const px=x+side*2.08
    let prop=area===2?['keg','shore0','lamp','cart1'][n(4)]:['lamp','flowers','shore1','shore2'][n(4)]
    if(prop==='cart1'&&(name.startsWith('cart')||++fish>1+chapter))prop=n(2)?'shore1':'keg'
    if(!name.startsWith('home')||prop!=='cart1')add(prop,px,b+.64,prop==='cart1'?.83:.44,prop==='lamp'?3.2:1.28)
    if(!name.startsWith('home')&&n(2))add(area===2?'shore0':n(2)?'shore2':'flowers',x-side*1.88,b+.2,.55,1.24)
   }
   if((area===1&&i%2===0||area===0&&j===0&&i!==landmark)&&!menu)
    {
     add('flags',x,b+1.97,0,0)
     for(const side of [-1,1])obstacles.push({x:x+2.35*side,z:b+1.97,rad:.078,h:3.88})
    }
   const count=4+n(3)
   const shift=rand()*6.28
   for(let p=0;p<count;p++){
    let angle=shift+p*6.28/count
    let pt={x:x+2.01*cos(angle),z:z+1.23+1.16*sin(angle),near:name,kind:n(12),rot:-angle-1.57+(rand()-.5)*1.17,scale:.85+.26*rand()}
    if(name.startsWith('home')&&pt.z<b+2.64)pt.z=b+2.68+rand()*.81
    if(!spots.some(o=>Math.hypot(o.x-pt.x,o.z-pt.z)<.7))spots.push(pt)
   }
   if(n(2))spots.push({x:x+.03,z:z+1.56,near:name,rot:rand()*6.28,kind:9+n(3),scale:1.04})
  }
 }
 function blocks(c,o){
  if(Math.hypot(c.x-o.x,c.z-o.z)<o.rad+.41)return true
  const [dx,dz]=plane(o.x-c.x,o.z-c.z)
  const d=dz/D
  if(d<-.17)return false
  if(Math.abs(dx)>o.rad+.41)return false
  return d<o.rad+(o.h+.23)*U/D
 }
 // Keep flags well above the projected visor and reserve space for passers-by.
 const garlands=objects.filter(o=>o.type==='flags')
 function legal(p){
  if(Math.abs(p.x)>=width*.5-.8||p.z>height/2-1.05||obstacles.some(o=>blocks(p,o)))return false
  for(const g of garlands){
   let [u,v]=plane(g.x-p.x,g.z-p.z,3.44-size*.64)
   if(Math.abs(u)<2.78&&Math.abs(v)<1.42)return false
  }
  return true
 }
 let safe=spots.filter(legal)
 // Front row remains clear by construction, even if a large attraction spans two cells.
 // Sample gaps between attractions as well as positions inside crowds.
 for(let j=0;j<rows;j++){
  for(let k=0;k<cols*5;k++){
   let x=(rand()-.5)*(width-1.6),z=5.2*(j-rows*.5)+1.4+rand()*3.36
   const c={x,z}
   if(!legal(c))continue
   let near=objects.filter(o=>o.type!=='flags').reduce((a,b)=>Math.hypot(a.x-x,a.z-z)<Math.hypot(b.x-x,b.z-z)?a:b)
   safe.push({x,z,near:near.type})
  }
 }
 if(!safe.length){
  for(let x=-width/2+1;x<width/2-1;x+=.82){
   let p={x,z:height/2-1.08,near:'promenade'}
   if(legal(p))safe.push(p)
  }
  if(!safe.length){
  // Fallback: leave one stretch of the foreground free of obstacles.
  const spot={x:0,z:height/2-1.12,near:'promenade'}
  for(let i=objects.length-1;i>=0;i--)if(Math.hypot(objects[i].x,objects[i].z-spot.z)<3)objects.splice(i,1)
  safe.push(spot)
 }
 }
 // Evenly sample occupied depth bands before choosing the exact place.
 const bands=Array.from({length:rows},()=>[])
 for(const p of safe)bands[Math.min(rows-1,Math.floor((p.z+height*.5)/5.2))].push(p)
 const valid=bands.filter(b=>b.length),row=valid[n(valid.length)]
 let target=row[n(row.length)]
 if(menu){
  target={x:.44,z:height/2-1.08,near:'spring'}
  for(let i=objects.length-1;i>=0;i--)if(Math.hypot(objects[i].x-.44,objects[i].z-target.z)<2.3)objects.splice(i,1)
 }
 for(const p of spots){
  const {x,z}=p
  if(Math.hypot(x-target.x,z-target.z)<(menu?1.4:.9)||blocks(target,{x,z,rad:.48,h:1.65}))continue
  if(obstacles.some(o=>Math.hypot(x-o.x,z-o.z)<o.rad+.16))continue
  if(p.kind%3===1){
   const [u,v]=plane(x-target.x,z-target.z)
   if(Math.hypot(u,v)<2.71||crowd.some(q=>q.kind%3===1&&Math.hypot(p.x-q.x,p.z-q.z)<2.3))p.kind=(p.kind+1)%12
  }
  if(!crowd.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<(p.kind%3===1||q.kind%3===1?1.18:.72)))crowd.push(p)
 }
 const [tx,ty]=plane(target.x,target.z,size*.55)
 return {width,height,size,objects,target,crowd,tx,ty,safe:safe.length,area}
}
// Local transforms shared by the renderer and the mesh visibility test.
export function shipment(x,z){
 const parts=[],flip=Math.sin(x*11+z*2)>0?1:-1
 const count=3+Math.floor(Math.abs(Math.cos(x*7+z)) * 3.99)
 for(let k=0;k<count;k++){
  parts.push({type:'crate',x:x+flip*(k%2-.5)*.98,y:.376+.75*(k>=4?1:0),z:z+(Math.floor(k/2)%2-.5)*.91,a:.071*Math.sin(x*11+k)})
 }
 parts.push({type:'keg',x:x-1.28*flip,y:0,z:z+.49,a:0})
 return parts
}

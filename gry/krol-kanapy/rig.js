import * as T from './three.module.min.js'
import {clamp} from './game.js'
const V=T.Vector3, Z=new V(0,-1,0),{sin,cos,hypot,acos,sqrt}=Math
// Convert the original rigid Blender pivots to skeleton joints. Every vertex belongs to exactly one bone.
export function makeRig(model){
 const names=['root','biodra','tulow','szyja','glowa',...['L','P'].flatMap(n=>['udo','kolano','stopa','ramie','lokiec','nadg'].map(x=>x+'_'+n))]
 const nodes=names.map(n=>model.getObjectByName('e_'+n))
 if(nodes.includes(undefined))throw Error('Missing Edek joint '+names[nodes.indexOf(undefined)])
 for(const [i,p] of nodes.entries())p.quaternion.identity()
 model.updateMatrixWorld(true)
 const pts=[],norm=[],ids=[],wg=[],indices=[],cols=[],finish=[]
 const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:1,roughness:1,envMapIntensity:1.75})
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec3 enamel; varying vec3 surface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurface=enamel;')
  shader.fragmentShader='varying vec3 surface;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=surface.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=surface.y;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=surface.z*diffuseColor.rgb;')
 }
 const audit={}
 model.traverse(o=>{
  if(!o.isMesh)return
  let ancestor=o
  while(!nodes.includes(ancestor)&&ancestor)ancestor=ancestor.parent
  if(!ancestor)return
  const joint=nodes.indexOf(ancestor),g=o.geometry.clone().applyMatrix4(o.matrixWorld),m=o.material,offset=pts.length/3
  audit[m.name]=(audit[m.name]||0)+1
  let c=m.color.clone(),glow=0
  if(/led|belka/.test(m.name)){c.set('#15b6fa');glow=1.38}
  if(/bialy/.test(m.name))glow=.52
  pts.push(...g.attributes.position.array);norm.push(...g.attributes.normal.array)
  for(let i=0;i<g.attributes.position.count;i++){
   ids.push(joint,0,0,0);wg.push(1,0,0,0);cols.push(c.r,c.g,c.b);finish.push(Math.max(.135,m.roughness),m.metalness,glow)
  }
  const a=g.index?.array||Array.from({length:g.attributes.position.count},(_,i)=>i)
  const flip=o.matrixWorld.determinant()<0
  for(let j=0;j<a.length;j+=3)indices.push(offset+a[j],offset+a[j+(flip?2:1)],offset+a[j+(flip?1:2)])
  g.dispose()
 })
 const geo=new T.BufferGeometry()
 for(const [key,a,n] of [['position',pts,3],['normal',norm,3],['color',cols,3],['enamel',finish,3],['skinWeight',wg,4]])geo.setAttribute(key,new T.Float32BufferAttribute(a,n))
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));geo.setIndex(indices)
 // The helmet is open. An inverted shell would fill the visor with the player's colour.
 const edge=new T.BufferGeometry()
 for(const key of Object.keys(geo.attributes))edge.setAttribute(key,geo.attributes[key])
 const visible=[]
 for(let k=0;k<indices.length;k+=3)if(ids[4*indices[k]]!==names.indexOf('glowa'))visible.push(indices[k],indices[k+1],indices[k+2])
 edge.setIndex(visible)
 return ()=>{
  const bones=nodes.map((o,i)=>{
   const b=new T.Bone();b.name=names[i];b.position.copy(o.position);return b
  })
  for(let i=1;i<nodes.length;i++)bones[nodes.indexOf(nodes[i].parent)].add(bones[i])
  const mesh=new T.SkinnedMesh(geo,mat)
  mesh.add(bones[0]);mesh.bind(new T.Skeleton(bones));mesh.frustumCulled=false;mesh.castShadow=true
  const joints=Object.fromEntries(bones.map(b=>[b.name,b]))
  return {mesh,edge,j:joints}
 }
}
function aim(b,x,y,z){
 b.quaternion.setFromUnitVectors(Z,new V(x,y,z).normalize())
}
// Two-link solution with a forward pole. The sole stays tangent to the cushion during stance.
function leg(j,n,s,along,lift,hip,slope){
 let x=.038*s,y=.075+lift-hip,z=along
 const d=clamp(hypot(x,y,z),.079,.3598),a=.145,b=.215
 const u=(a*a+d*d-b*b)/(2*d),h=sqrt(Math.max(0,a*a-u*u))
 const down=new V(x,y,z).normalize(),pole=new V(0,0,1).addScaledVector(down,-down.z).normalize()
 const knee=down.clone().multiplyScalar(u).addScaledVector(pole,h)
 const upper=j['udo_'+n],lower=j['kolano_'+n],foot=j['stopa_'+n]
 aim(upper,knee.x,knee.y,knee.z)
 const shin=down.multiplyScalar(d).sub(knee).applyQuaternion(upper.quaternion.clone().invert())
 aim(lower,shin.x,shin.y,shin.z)
 foot.quaternion.copy(upper.quaternion).multiply(lower.quaternion).invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(lift*.7+slope,.15*s,0)))
}
export function pose(r,p,t,i,menu,won,audit=false,footing=()=>0,reach=0){
 const j=r.j,speed=clamp(hypot(p.vx,p.vz)/3,0,1),flight=clamp(p.y*3,0,1)
 const swing=sin(p.step),walk=speed*(1-flight),wave=t*2.7+i*2.8
 const squat=clamp(p.brace*5+p.slam*.67,0,1),woozy=clamp(p.stun*5,0,1)
 const hip=.402-.096*squat-.026*walk*Math.abs(swing)+.006*sin(wave)
 j.biodra.position.y=hip
 j.tulow.rotation.set(.235*walk+.49*squat-.31*woozy+.041*sin(wave),.14*walk*swing,.21*woozy+.05*walk*cos(p.step))
 j.szyja.rotation.set(-.096*walk+.057*cos(wave),.04*cos(wave*.65),.058*cos(wave))
 r.lag=(r.lag||0)*.81+(.16*flight-.29*woozy+.18*squat)*.19
 j.glowa.rotation.set(-r.lag+(menu?-.14:-.09),menu?.18*sin(wave*.64)+.11:-.22*swing*walk,.21*woozy*sin(i*3+1)-.067*sin(wave))
 for(const s of [-1,1]){
  const n=s>0?'L':'P',lift=walk*Math.max(0,cos(p.step)*s)*.093+flight*(.081+.067*s)
  leg(j,n,s,.149*swing*walk*s+flight*.106*s,lift+(1-flight)*footing(.108*s,.149*swing*walk*s+.03),hip,0)
  const arm=j['ramie_'+n],elbow=j['lokiec_'+n],wrist=j['nadg_'+n]
  const cheer=won?1:menu?.46+.18*sin(wave*s)+.06*s:0
  const open=.31+.55*walk+(.96+.42*cos(i*4.4+s+wave))*flight+woozy*.74+.31*squat+.08*sin(wave)+cheer*1.79
  arm.rotation.set(-.14+.66*walk*swing*s-.69*squat-.44*cheer-reach*1.03,0,s*open*(1-reach*.7),'ZXY')
  elbow.rotation.x=-.3-.57*walk-.58*sin(wave+s)*flight-r.lag-.31*cheer-.32*reach
  wrist.rotation.set(-squat*.48,s*.14,s*(.092+.18*cos(wave*1.73)))
 }
 if(audit){
  for(const b of Object.values(j))b.quaternion.identity()
  j.biodra.position.y=.43
  for(const s of [-1,1]){const n=s>0?'L':'P';leg(j,n,s,0,0,.43,0);j['ramie_'+n].rotation.z=.22*s;j['lokiec_'+n].rotation.x=-.16}
 }
}

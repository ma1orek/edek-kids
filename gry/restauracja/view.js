import * as T from './engine.js'
import {places,clamp,phase,duration,limit,suggest,rush} from './kitchen.mjs'
const V=(...a)=>new T.Vector3(...a),pi=Math.PI,TAU=2*pi
const colours=[0x41ecff,0xff658c,0xfece44,0x97f575]
let canvas,cam,scene,r,mesh,terrace,steam,stoves,actors=[],tray,pass,guests,plate,head,lights,guest,fade=0,clock=0,portrait=false
const vec=V(),ray=new T.Raycaster(),map=new T.Plane(V(0,1,0),0)
function put(o,x=0,y=0,z=0,s=1,parent=scene){o.position.set(x,y,z);o.scale.setScalar(s);parent.add(o);return o}
function copy(id,...params){const t=mesh.getObjectByName(id);if(!t)throw Error('Missing '+id);return put(t.clone(),...params)}
function texture(stops){
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 stops.forEach(([p,a])=>g.addColorStop(p,'rgba(255,255,255,'+a+')'))
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 return new T.CanvasTexture(c)
}
function sprite(x,y,z,s,color,opacity,map,parent=scene){
 const m=new T.SpriteMaterial({map,color,opacity,transparent:true,depthWrite:false,toneMapped:false})
 return put(new T.Sprite(m),x,y,z,s,parent)
}
function shadow(x,y,z,w,d,parent=scene,op=.54){
 const m=new T.MeshBasicMaterial({map:head,color:0x391611,transparent:true,opacity:op,depthWrite:false})
 const plane=put(new T.Mesh(new T.PlaneGeometry(w,d),m),x,y,z,1,parent)
 plane.rotation.x=-pi/2;return plane
}
function ring(x,y,z,radius,color,parent=scene){
 const o=put(new T.Mesh(new T.RingGeometry(radius-.028,radius,56),new T.MeshBasicMaterial({color,toneMapped:false,side:T.DoubleSide})),x,y,z,1,parent)
 o.rotation.x=-pi/2;return o
}
function shader(m){
 // Pores of cut stone, oak grain and uneven heating of the crepe.
 if(m.name.startsWith('linen')||m.name==='drape'){
  const curtain=m.name==='drape',mint=m.name==='linenMint'
  m.customProgramCacheKey=()=>curtain?'winePleats':mint?'aquaLinen':'grandmaLinen'
  m.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 vL;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;')
   s.fragmentShader='varying vec3 vL;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 uv=${curtain?'vL.xy':'vL.xz*(1.+max(0.,1.037-vL.y)*.65)'};
    vec2 g=uv*${curtain?'4.2':'3.8'};
    vec2 aa=clamp(fwidth(g),.008,.48);
    vec2 q=abs(fract(g)-.5);
    vec2 bar=smoothstep(.25-aa*.55,.25+aa*.55,q);
    vec3 cream=vec3(1.,.945,.84);
    vec3 red=vec3(${mint?'.013,.238,.222':'.69,.018,.052'});
    vec3 pink=vec3(${mint?'.233,.72,.56':'.99,.31,.272'});
    vec3 thread=mix(mix(cream,pink,bar.x),mix(pink,red,bar.x),bar.y);
    float weave=sin(uv.x*534.)*sin(uv.y*476.);
    diffuseColor.rgb=thread*(.98+weave*.052*(1.-smoothstep(.005,.05,length(aa))));
   `)
  };return
 }
 if(!['stone','oak','food','glaze','sugar','velvet'].includes(m.name))return
 const id=m.name
 m.customProgramCacheKey=()=>id
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vLocal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLocal=position;')
  s.fragmentShader='varying vec3 vLocal;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 p=vLocal;
  float grain=fract(52.982*fract(dot(floor(p*320.),vec3(.06711,.005837,.015))));
  float w=sin(p.x*7.+sin(p.y*6.)+p.z*9.);
  float veins=sin(15.*p.z+4.*sin(4.*p.x+sin(7.*p.y))+w);
  diffuseColor.rgb*=${id==='oak'?'0.9+0.055*sin(92.*(p.z+.27*p.x)+4.*w+2.*veins)+grain*.09+.06*veins':id==='stone'?'0.92+0.09*grain+0.036*veins':id==='glaze'?'0.98+grain*.03':id==='velvet'?'0.95+grain*.09':id==='sugar'?'0.97+grain*.06':'0.88+0.15*grain+.095*w+.085*veins'};
  `)
 }
}
function cake(parent,x,y,z,size=1){
 const box=put(new T.Group(),x,y,z,size,parent)
 const layers=[0,1,2].map((j)=>{
  const o=copy('Cake',.009*j,.055+.082*j,0,1-j*.018,box)
  o.rotation.y=j*1.72;o.children[0].material=o.children[0].material.clone();shader(o.children[0].material)
  o.children[0].material.color.set([0xd57b27,0xffac47,0xe68c30][j])
  return o
 })
 const waffles=[0,1].map(j=>{
  const o=copy('Waffle',0,.061+j*.126,0,.94-j*.02,box);o.rotation.y=j*.47
  o.children[0].material=o.children[0].material.clone();shader(o.children[0].material)
  o.children[0].material.color.set(j?0xf9a238:0xd77919)
  return o
 })
 const drink=copy('Drink',0,0,0,1,box)
 const syrup=copy('Syrup',0,.312,0,1,box)
 const dust=mesh.getObjectByName("Sprinkle")?copy("Sprinkle",0,.319,0,1,box):null
 const fruits=[copy(mesh.getObjectByName("Mint")?"Mint":"Berry",0,.329,0,1,box),copy('Apple',0,.327,0,1,box)]
 const dish=copy('Plate',0,0,0,1,box),jug=copy('Jug',0,.053,0,1,box)
 return {box,layers,fruits,dish,syrup,set(hand){
  box.visible=!!hand;if(!hand)return
  if(dust)dust.visible=hand>1;jug.visible=hand===1;layers.forEach(o=>o.visible=hand>1&&!(hand&32));syrup.visible=hand>1
  waffles.forEach(o=>o.visible=!!(hand&32));drink.visible=!!(hand&64)
  fruits.forEach((f,i)=>{f.visible=!!(hand&(4<<i));f.position.y=.329;f.position.x=(hand&12)===12?(i?1:-1)*.134:0;f.scale.setScalar((hand&12)===12?.8:1)})
 }}
}
function chef(i){
 const root=copy('e_root',0,0,0,1.63)
 const parts={}
 root.traverse(o=>{if(o.name.startsWith('e_'))parts[o.name.slice(2)]=o})
 const toque=copy('Toque',0,.109,-.029,.815,parts.glowa_srodek);toque.rotation.z=-.194
 const scarf=copy('Scarf',0,.236,0,1,parts.tulow)
 const shadowBlob=shadow(0,.036,0,1.38,.93,root,.62)
 const hoop=ring(0,.032,0,.33,colours[i],root)
 const held=cake(root,0,.536,.265,.353)
 const feet=[-1,1].map(s=>shadow(s*.114,.034,.022,.28,.39,root,.83))
 return {root,held,parts,toque,scarf,hoop,feet,shadowBlob,walk:0,v:0,turn:0,load:0}
}
function move(a,p,dt,t,menu){
 const o=a.root,j=a.parts,fac=1-Math.exp(-dt*20)
 const l=menu?0:Math.min(1,Math.hypot(p.vx,p.vz)/3)
 a.v+=(l-a.v)*fac
 const delta=Math.atan2(Math.sin(p.yaw-o.rotation.y),Math.cos(p.yaw-o.rotation.y))
 o.rotation.y+=delta*(1-Math.exp(-dt*19))
 o.position.lerp(vec.set(p.x,0,p.z),menu?1:fac)
 a.walk+=(p.walk-a.walk)*fac
 const w=a.walk*TAU/1.46,h=a.v,act=clamp((p.act-t)/.32,0,1),reach=Math.sin(pi*act)
 a.load+=((p.hand?1:0)-a.load)*fac
 const byPan=!menu&&p.motion>=2&&p.motion<=3&&!p.hand&&Math.abs(p.x-places[p.motion][0])<.17&&p.z<-1.82&&p.act-t> -5.2
 const grip=byPan&&p.info!=='need'&&p.info!=='clean'?1:0
 a.grip=(a.grip||0)+(grip-(a.grip||0))*fac
 const hold=a.load,breath=Math.sin(t*2.7),hips=.43-.018-.022*h+.009*h*Math.cos(w*2)-.024*reach
 j.biodra.position.y=hips
 j.tulow.rotation.set(.122*h+.12*reach+.029*breath,.092*h*Math.sin(w),.05*h*Math.cos(w))
 j.glowa.rotation.set(-.065*h+.086*breath+.22*reach,clamp(delta*.44,-.38,.38)+(menu?Math.sin(t*1.19)*.17:0),.035*breath)
 j.szyja.rotation.x=.06*reach
 a.hoop.visible=!menu
 for(const [idx,s] of [-1,1].entries()){
  const side=s<0?'_P':'_L',u=(w/TAU+(s<0?.5:0))%1
  const forward=(u<.5?.5-2*u:-.5+2*(u-.5))*.386*h
  const lift=u>.5?.072*h*Math.sin((u-.5)*TAU):0
  const down=hips-.075-lift,dist=Math.min(.35999,Math.hypot(down,forward,.038))
  const flex=Math.acos(clamp((dist*dist-.145**2-.215**2)/(2*.145*.215),-1,1))
  const tilt=-Math.atan2(forward,down)-Math.atan2(.215*Math.sin(flex),.145+.215*Math.cos(flex))
  j['udo'+side].rotation.set(tilt,0,s*.105,'ZXY')
  j['kolano'+side].rotation.set(flex,0,0)
  j['stopa'+side].rotation.set(-tilt-flex,s*.14,-s*.105,'XZY')
  const foot=a.feet[idx];foot.position.z=.029+forward;foot.material.opacity=.8-lift*8
  const wait=menu?.21*(1+Math.sin(2*t+s)):0
  const upper=-.12+(.58*Math.sin(w)*s*h-wait)*(1-hold)-.66*hold-(1.4-.87*hold)*reach
  j['ramie'+side].rotation.set(upper,s*.05*hold,.11*s*(1-hold),'ZXY')
  j['lokiec'+side].rotation.x=-.22-.92*hold-(.63-.48*hold)*reach-wait
  j['nadg'+side].rotation.set(-.09-.13*hold,0,-.7*s*hold)
  if(s<0&&a.grip>.001){
   const f=a.grip,dy=1.189/1.81-(hips+.212)+reach*.016
   const dz=clamp((2.305+p.z)/1.81,.163,.252),span=Math.min(.287,Math.hypot(dy,dz))
   const bend=Math.acos(clamp((span*span-.135**2-.155**2)/(2*.135*.155),-1,1))
   const rot=-Math.atan2(dz,-dy)+Math.atan2(.155*Math.sin(bend),.135+.155*Math.cos(bend))-j.tulow.rotation.x
   const joint=j.ramie_P
   joint.rotation.x+=(rot-joint.rotation.x)*f
   joint.rotation.z*=1-f
   j.lokiec_P.rotation.x+=(-bend-j.lokiec_P.rotation.x)*f
   j.nadg_P.rotation.z=.81*f
  }
 }
 const pickup=act*(p.motion===1||p.motion===2||p.motion===3||p.motion===7?1:0)
 const carry=a.held
 carry.set(p.hand)
 carry.box.position.set(0,.538+(hips-.405)+reach*.118+pickup*.176,.263+reach*.08+pickup*.149)
 carry.box.rotation.z=.034*Math.sin(w)*h
 // Fruit lands on the stack, then settles between the hands.
 if(p.hand>1&&p.info==='topped'||p.info==='deliver'){
  const f=carry.fruits[p.motion-4]
  if(f)f.position.y=.33+act*act*.88+reach*.16
 }
 if(!p.hand&&p.info==='heat'&&act>0){
  carry.set(1)
  carry.box.position.set(.085*reach,.575+reach*.205,.278+reach*.115)
  carry.box.rotation.z=reach*1.04
 }
}
function stove(i){
 const x=i?1.16:-1.16,z=-3.02
 const pie=copy(i?'Waffle':'Cake',x,1.45,z,1.12)
 const mat=pie.children[0].material=pie.children[0].material.clone()
 shader(mat)
 const glow=ring(x,1.345,z,.487,0xff5d10)
 const fire=sprite(x,1.45,z+.26,1.31,0xff772c,.31,steam)
 fire.material.blending=T.AdditiveBlending
 const puff=Array.from({length:19},()=>sprite(x,1.57,z,.39,0xfff8de,.2,steam))
 const pan=copy(i?'Iron':'Skillet',x,1.17,z+.71)
 return {pie,mat,glow,puff,fire,x,z,pan}
}
const raw=new T.Color(0xfff6d4),brown=new T.Color(0xa0450a),black=new T.Color(0x210b05)
function cook(a,g,q,t){
 const {pie,mat,glow,puff,fire,x,z}=a
 const st=phase(g,q),active=q.stage>0,hot=st!=='burn'&&active
 pie.visible=active;glow.visible=fire.visible=hot
 fire.material.opacity=.077+.023*Math.sin(t*15)
 const d=duration(g,q)||1,u=clamp(q.age/d,0,1),toasting=clamp((q.age-d)/limit(g),0,1)
 const flip=q.stage===2?clamp(q.age/.78,0,1):0
 const golden=q.stage===2?.8+.2*u:.91*Math.pow(u,1.22)
 mat.color.copy(raw).lerp(brown,golden).lerp(black,toasting**2)
 const pop=4*flip*(1-flip)
 a.pan.rotation.x=.39*Math.sin(Math.min(1,flip*3.2)*pi)-.096*Math.sin(flip*2*pi)
 pie.position.y=(x<0?1.445:1.564)+(portrait?1.4:1.168)*pop+(x<0?.09:.125)*flip
 pie.position.x=x+pop*(x<0?-.165:.165)
 pie.position.z=z+(portrait?.18:.326)*pop
 pie.rotation.set(.22*pop,.49*pop,flip*pi)
 pie.scale.setScalar((1.14+.25*pop)*(q.stage===1?.4+.6*Math.min(1,q.age/.4):1))
 puff.forEach((o,j)=>{
  o.visible=active
  if(!active)return
  const f=(t*.74+j*.618)%1,dir=x<0?-1:1,stream=j%2===0
  o.position.set(x+dir*((stream?.25:-.23)+Math.sin(f*6+2.7*t+(stream?0:pi))*.106+f*.38),1.565+f*1.39,z-.11-f*.57)
  o.scale.set(.166+f*.344,.496+f*.699,1)
  o.material.rotation=dir*.22+Math.sin(j+t)*.31
  o.material.opacity=(hot?.518:.56)*Math.sin(f*pi)**.66*(1-.82*pop)
  o.material.color.set(hot?0xfff9ed:0x513a32)
 })
}
export async function init(el){
 canvas=el;r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false})
 scene=new T.Scene();cam=new T.PerspectiveCamera(36,1,.08,132)
 scene.background=new T.Color(0xadd7f0);scene.fog=new T.FogExp2(0xffedcd,.018)
 r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.01
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
 const env=new T.RoomEnvironment(),pm=new T.PMREMGenerator(r)
 scene.environment=pm.fromScene(env,.04).texture;scene.environmentIntensity=.37
 pm.dispose();env.dispose()
 hemi=new T.HemisphereLight(0xfff8ea,0xe7b48b,.78);scene.add(hemi)
 sun=put(new T.DirectionalLight(0xffddb4,3.35),-5,8,-5.7)
 sun.castShadow=true;sun.shadow.mapSize.set(1600,1600)
 Object.assign(sun.shadow.camera,{left:-8.5,right:8.5,bottom:-7,top:7,near:.1,far:23})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.009;sun.shadow.bias=-.00019;sun.shadow.radius=2.5
 put(new T.DirectionalLight(0xdae4ff,1.08),4,3,6)
 mesh=(await new T.GLTFLoader().loadAsync('bistro.glb')).scene
 head=texture([[0,.95],[.42,.51],[.72,.14],[1,0]])
 steam=texture([[0,1],[.28,.78],[.6,.33],[1,0]])
 mesh.traverse(o=>{
  if(!o.isMesh)return
  const m=o.material
  if(m.name==='edek_helm')m.side=0
  if(m.name==='lit'){m.emissive.set(0xffb05a);m.emissiveIntensity=.75}
  if(m.name==='edek_led'||m.name==='edek_belka'){m.emissive.set(0x54f5ff);m.emissiveIntensity=2}
  if(m.name.startsWith('edek')){m.envMapIntensity=1.12}
  shader(m)
  o.receiveShadow=true;o.castShadow=!['lit','edek_led','edek_belka'].includes(m.name)
 })
 copy('Bistro')
 terrace=copy('Vitrine')
 for(const s of [-1,1]){
  for(const z of [-2.898,2.29]){
   const b=sprite(s*(z<0?4.996:6.56),2.646,z,2.2,0xffbc56,.56,steam)
   b.material.blending=T.AdditiveBlending;halos.push(b)
  }
  for(const z of [-1.4,0,1.4])shadow(s*5.25,.04,z,3.8,4.52)
  for(const x of [-3.6,-1.2,1.2,3.6])shadow(x,.037,-3.04,4.87,3.2,scene,.51)
  shadow(s*1.16,1.275,-3.02,1.89,1.65)
  shadow(s*5.25,1.076,-1.12,1.9,1.81)
  shadow(s*5.25,1.076,1.12,1.9,1.81)
  shadow(s*3.58,1.076,-3.02,2,1.9)
  shadow(s*2.5,.036,3.38,4,3.63,scene,.54)
 }
 lights=[-1,1].map(s=>put(new T.PointLight(0xff9b54,0,2.8,2),s*1.16,1.76,-2.8))
 actors=Array.from({length:4},(_,i)=>chef(i))
 stoves=[stove(0),stove(1)]
 guests=[0,1].map(i=>copy('Guest'+i,0,0,0,1.23))
 tables=[0,1].map(i=>{
  const table=copy('Table',i?-2.5:2.5,0,3.38)
  if(i)table.traverse(o=>{
   if(o.isMesh&&o.material.name==='linen'){
    o.material=o.material.clone();o.material.name='linenMint';shader(o.material)
   }
  })
  const meal=cake(table,0,1.072,0,1.35)
  const plate=copy('Plate',0,1.092,0,1.31,table)
  shadow(0,1.075,0,1.79,1.79,table,.696)
  return {table,meal,plate}
 })
 for(let n=0;n<12;n++){
  const m=sprite(0,0,0,.33,0xfffcf8,.38,steam,tables[0].table)
  tendrils.push(m)
 }
 tray=cake(scene,-5.24,1.208,1.12,1.11)
 gran=copy('Zosia')
 granHead=copy('ZosiaHead',0,1.48,0,1,gran)
 arms=[-1,1].map(d=>{
  const a=copy('ZosiaArm',d*.331,.927,-.019,1,gran)
  a.scale.x=d;return a
 })
 shadow(0,.034,0,1.47,1.22,gran)
 beacon=ring(0,.039,0,.49,0xffca36,scene)
 beacon.material.transparent=true
 glowTarget=sprite(0,0,0,1.75,0xffb620,.39,steam)
 glowTarget.material.blending=T.AdditiveBlending
 for(let i=0;i<36;i++){
  const m=copy(i%3?'Star':'Token');m.visible=false
  particles.push({m,i,l:0,v:V(),start:V()})
 }
 for(let i=0;i<25;i++){
  const o=sprite(0,0,0,.12,0xffdaa1,.51,steam);o.material.blending=T.AdditiveBlending;motes.push(o)
 }
 resize();window.addEventListener('resize',resize)
}
let sun,hemi,gran,granHead,arms,tables,beacon,glowTarget,sceneKey=null,lastEvent=0,baseYaw=0
let rewards=[],tendrils=[],focusGoal=V(),runZoom=0,flash=0,particles=[],halos=[],motes=[],burst=0
function resize(){
 portrait=innerWidth/innerHeight<.95
 r.setPixelRatio(Math.min(devicePixelRatio,portrait?1.7:1.35,Math.sqrt(2350000/(innerWidth*innerHeight))))
 r.setSize(innerWidth,innerHeight,false)
 cam.aspect=innerWidth/innerHeight;scene.fog.density=portrait?.0062:.016;cam.updateProjectionMatrix()
}
function shower(x,y,z,n,pay=false){
 for(let i=0;i<n;i++){
  const p=particles[burst++%particles.length],a=i*2.399
  const spread=pay?1.77:.852
  p.start.set(x,y,z);p.v.set(Math.sin(a)*spread,1.74+1.45*(i%4)/4+(pay?.87:0),Math.cos(a)*spread)
  p.l=pay?1.04:.56;p.len=p.l;p.size=(p.i%3?.058+.052*(i%5)/5:.93)*(pay?1.6:.83)
  p.m.visible=true
 }
}
function cues(g,t,dt){
 if(g){
  if(g.seed!==sceneKey){sceneKey=g.seed;flash=0;rewards.length=0;lastEvent=g.events.length?g.events[0][0]-1:0;particles.forEach(p=>p.l=0)}
  for(const [serial,id,name,key] of g.events){
   if(serial<=lastEvent)continue
   lastEvent=serial
   const dest=places[key]
   if(!dest)continue
   const [,,x,z,h]=dest
   if(name==='bell')rewards.push({x,h,z,at:g.t+.32})
   if(name==='flip'){shower(x,1.69,z,9);flash=.52}
   if(name==='fruit'||name==='juice'||name==='plate')shower(x,h,z,6)
   if(name==='ding')shower(x,1.59,z,5)
  }
  while(rewards.length&&(g.end||rewards[0].at<=g.t)){
   const {x,h,z}=rewards.shift()
   shower(x,h,z,23,true);flash=1
  }
 }else sceneKey=null
 for(const p of particles){
  p.m.visible=!!g&&p.l>0
  if(!p.m.visible)continue
  p.l-=dt
  const u=p.len-p.l
  p.m.position.copy(p.start).addScaledVector(p.v,u)
  p.m.position.y-=3.78*u*u
  p.m.scale.setScalar(Math.max(.0001,p.size*Math.min(1,p.l*4)))
  p.m.rotation.set(-.7+Math.sin(7*u)*.46,3*u+p.i*.68,4.3*u+p.i)
 }
 flash*=Math.exp(-dt*5.4)
 for(const [j,m] of motes.entries()){
  const u=(t*.11+j*.717)%1
  m.position.set(Math.sin(j*51.725)*5.68+Math.sin(t*.76+j)*.58,.29+u*3.52,-2.43+Math.cos(j*2.38)*2.22)
  m.material.opacity=.58*Math.sin(u*pi)
 }
}
export function frame(g,dt,player){
 const menu=!g,t=menu?clock:g.t,aspect=cam.aspect
 if(!g?.paused)clock+=dt
 if(g?.paused)dt=0
 const inRoom=!!g&&g.players.length>1
 fade=menu?0:Math.min(1,Math.max(inRoom?.331:0,fade+dt*1.26))
 terrace.visible=true
 const mix=1-(1-fade)**3
 cues(g,t,dt)
 const dusk=menu?0:g.level-1
 sun.color.set([0xffe6c6,0xffcf92,0xffbc86][dusk]);sun.intensity=[3.04,3.17,1.22][dusk]
 hemi.color.set([0xfff3e7,0xffecc8,0x899acb][dusk]);hemi.intensity=dusk===2?.62:.87
 scene.environmentIntensity=dusk===2?.236:.369
 scene.background.set([0x96d5fb,0xffc299,0x394775][dusk])
 scene.fog.color.set([0xfce6ca,0xffbd9e,0x535387][dusk])
 for(const b of halos)b.material.opacity=(dusk===2?.96:.44)+Math.sin(clock*2.6)*.034
 const soloplayer=g?.players.length===1
 const atStove=player&&player.z<-1.49&&Math.abs(player.x)<2.06
 const active=atStove&&g.pans.some(q=>q.stage)
 runZoom+=((active&&soloplayer?1:0)-runZoom)*(1-Math.exp(-dt*3.6))
 const zoom=runZoom*(portrait?.152:.093)
 const inward=portrait?.025:.083
 const az=inward+.037*Math.sin(t*.45)+(player?.x||0)*(soloplayer?.024:.008)
 const ang=portrait?.99:.822+.029*runZoom
 const dist=Math.max(13.98,19.84/aspect)*(1-zoom)
 const stoveRoom=portrait?0:Math.min(1.37,Math.max(1,570/innerHeight))
 const activity=!menu&&g.pans.some(q=>q.stage)?1:0
 const follow=soloplayer?runZoom:activity*.47
 const target=V((player?.x||0)*(soloplayer?(portrait?.153:.18):.058),.617+.196*follow*stoveRoom,(player?.z||0)*(soloplayer?(portrait?.215:.162):.051)+.03-runZoom*.33-.731*follow*stoveRoom)
 if(menu)focusGoal.set(0,.62,0)
 focusGoal.lerp(target,1-Math.exp(-dt*4.68))
 const cameraStep=1-.017*flash
 const camGoal=V(Math.sin(az)*Math.cos(ang)*dist,Math.sin(ang)*dist,Math.cos(az)*Math.cos(ang)*dist).multiplyScalar(cameraStep).add(focusGoal)
 const eye=portrait?V(.13,4.14,8.6):V(-.52+Math.sin(clock*.41)*.121,3.57,6.28)
 const focus=portrait?V(.03,1.994,1.34):V(-.212,1.714,1.376)
 // Ease back at square and unusually narrow aspect ratios to keep both chefs in frame.
 const margin=portrait?.441:1.591
 if(aspect<margin)eye.sub(focus).multiplyScalar(1+.93*(margin/aspect-1)).add(focus)
 cam.position.copy(eye.lerp(camGoal,mix));cam.lookAt(focus.lerp(focusGoal,mix))
 cam.updateMatrixWorld()
 for(let i=0;i<4;i++){
  const a=actors[i],p=menu?(i===0?{x:portrait?-.529:.376,z:.734,yaw:portrait?.18:-.14,vx:0,vz:0,walk:0,hand:0,act:0}:null):g.players.find(p=>p.i===i)
  a.root.visible=!!p
  if(p){
   if(!menu&&a.seed!==g.seed){
    a.seed=g.seed;a.root.position.set(p.x,0,p.z);a.root.rotation.y=p.yaw
    a.walk=p.walk;a.v=a.grip=a.load=0
   }
   a.root.scale.setScalar(menu?(portrait?2.287:2.483):1.81)
   move(a,p,dt,t,menu)
   a.hoop.material.color.set(!menu&&rush(g)?0xffc124:colours[i])
  }
 }
 const clap=menu?0:Math.sin(pi*clamp((t-g.last)/1.69,0,1))
 const beat=clap*(.54+.46*Math.cos((t-(g?.last||0))*16))
 gran.visible=true
 gran.position.set(menu?(portrait?.537:1.815):inRoom?4.898:portrait?-4.943:-6.527,menu?0:.01+.13*beat,menu?.666:inRoom||portrait?2.713:.496)
 gran.scale.setScalar(menu?(portrait?1.159:1.274):inRoom||portrait?.924:1.036)
 gran.rotation.y=menu?-.212:(inRoom?-1:1)*(.886+.41*clap)
 granHead.rotation.set((menu?-.135:-.102)+.063*Math.sin(2.5*t)-.166*beat,.136*Math.sin(1.13*t),.057*Math.sin(t*1.84)+.14*beat)
 arms[0].rotation.set(-.35+.151*Math.sin(t*2.7)-.73*clap,0,-.106-1.924*beat)
 arms[1].rotation.set(-.754+.135*Math.sin(t*2.2)-.38*clap,-.17,1.26+.242*Math.sin(t*4.3)+beat*.994)
 for(let i=0;i<2;i++){
  const q=menu?{stage:1,age:1.61}:g.pans[i]
  cook(stoves[i],g||{},q,t);lights[i].intensity=q.stage?.32+.056*Math.sin(t*21):0
  const guest=guests[i],{table,meal,plate}=tables[i]
  const x=i?-2.5:2.5
  const age=menu?0:g.t-g.times[i]
  const order=g?.orders.find(o=>o.table===i)
  guest.visible=!menu&&(!!order||age<1.53)
  table.visible=!menu||i===0
  table.position.set(menu?(portrait?.025:.926):x,0,menu?2.126:3.38)
  table.scale.setScalar(menu?(portrait?.898:1.073):1)
  if(guest.visible){
   const delight=Math.max(0,age-.314)
   const hop=Math.max(0,1-delight*.886)*Math.abs(Math.sin(delight*8.3))*.427
   const d=order?Math.max(0,1-(g.t-order.since)*.96):0
   guest.position.set(x+(i?-1:1)*(1.43+d*(portrait?.484:1.24)),.036+Math.abs(Math.sin(t*4+i))*.038+hop,3.686+Math.sin(t*2+i)*.078)
   guest.rotation.set(.09*Math.sin(t*3)+.371*Math.sin(pi*clamp(age/1.26,0,1)),i?1.535:-1.535,.087*Math.sin(2.7*t+i)+hop*.26)
  }
  const show=menu||age<1.62
  const u=show&&!menu&&!g.end?clamp(age/.41,0,1):1
  const e=u*u*(3-2*u)
  plate.visible=!show
  meal.set(menu?6:show?g.dishes[i]:0)
  meal.box.position.set(0,1.072-.115*(1-e)+Math.sin(u*pi)*.391,-.82+.82*e)
  meal.box.rotation.y=menu?.25*Math.sin(t*.67):.1
  meal.box.scale.setScalar(menu?1.132:.64+.72*e)
 }
 tendrils.forEach((v,j)=>{
  v.visible=menu||g.t-g.times[0]<1.64
  const u=(t*.698+j*.618)%1
  v.position.set((j%2?1:-1)*(.33+.17*u)+.088*Math.sin(4*t+6*u+j%2),1.45+u*.738,.117)
  v.scale.set(.073+u*.143,.12+.439*u,1)
  v.material.rotation=.335*Math.sin(j+t*2)
  v.material.opacity=.39*Math.sin(pi*u)
 })
 tray.set(g?.tray||0)
 const goal=g&&player?suggest(g,player):0
 beacon.visible=glowTarget.visible=!!goal&&!g.end
 if(goal){
  const [x,z,cx,cz,y]=places[goal]
  beacon.position.set(x,.039,z);beacon.material.opacity=.61+.297*Math.sin(t*5)
  beacon.scale.setScalar(1+.156*Math.sin(t*4.2))
  glowTarget.position.set(cx,y,cz);glowTarget.material.opacity=(goal===2||goal===3?.092:.213)+.052*Math.sin(t*4.2)
 }
 r.render(scene,cam)
}
export function project(x,h,z){
 const p=vec.set(x,h,z).project(cam)
 return [(p.x*.5+.5)*innerWidth,(-p.y*.5+.5)*innerHeight]
}
export function pick(x,y){
 let id=0,best=Infinity
 for(let i=1;i<=9;i++){
  const [,,xx,zz,h]=places[i]
  const [a,b]=project(xx,h-.14,zz),[c,d]=project(xx+1.02,h,zz)
  const l=Math.hypot(a-x,(b-y)*1.18)
  if(l<Math.max(33,Math.abs(c-a)*1.15)&&l<best){best=l;id=i}
 }
 if(id)return ['go',id]
 ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cam)
 const p=ray.ray.intersectPlane(map,vec)
 return p?['point',p.x,p.z]:null
}

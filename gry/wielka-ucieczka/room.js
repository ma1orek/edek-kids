import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
import {clamp,ledges,starts,gates,camps,targets,ground,goal} from './sim.js?v=234740ec8f'
const {abs,sin,cos,PI,max,min,exp,sqrt}=Math, tau=2*PI,V=T.Vector3
export const colors=['#57f2e7','#fb8476','#ffce42','#ad94ff','#8eff88']
const mix=(a,b,t)=>a+(b-a)*t
function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
let seed=123
// Procedural reflection stage with two broad windows and a ribbon of tungsten bulbs
function studio(){
 const w=256,h=128,data=new Float32Array(w*h*4)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let t=y/h,u=x/w,a=4*(y*w+x)
  let A=t>.41&&t<.84&&((u>.16&&u<.26)||(u>.73&&u<.76))?4:0
  let B=t>.65&&t<.72&&u>.32&&u<.64?5:0
  data.set([.14+.26*t+.52*A+B,.09+.4*t+.81*A+.65*B,.14+.65*t+A+.37*B,1],a)
 }
 const tex=new T.DataTexture(data,w,h,T.RGBAFormat,T.FloatType);tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true;return tex
}
function grain(kind){
 let N=512,data=new Uint8Array(N*N*4)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const u=i*tau/N,v=j*tau/N
  let knot=v+.024*sin(u*2+v*3)+.007*cos(u*3+v*7)+.018*cos(u+v*13)
  let tone=kind==='oak'?191+23*sin(knot*27)+9*sin(knot*82)+6*sin(knot*141+sin(u*3))+10*cos(knot*5)+29*(rand()-.5):
   kind==='fur'?206+25*cos(109*u+4*sin(5*v+3*u))+12*cos(67*u+7*v)+63*(rand()-.5):207+18*sin(v*77)+16*sin(u*72)+12*cos(36*u)*sin(39*v)+rand()*33
  data.set([tone,tone,tone,255],(j*N+i)*4)
 }
 let t=new T.DataTexture(data,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t
}
function softTex(type){
 let cv=document.createElement('canvas');cv.width=cv.height=128
 let ctx=cv.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 let a=type==='eye'?[.12,.1,.07,.07,.09,.16,.3,.75,0]:type==='shine'?[1,.45,.16,.07,.03,0]:[1,.9,.63,.3,.09,0]
 a.forEach((v,i)=>g.addColorStop(i/(a.length-1),'rgba(255,255,255,'+v+')'));ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 let t=new T.CanvasTexture(cv);return t
}
// Rigid islands preserve the original joint pivots and reduce draw calls
function pack(root,rig=false){
 const joint=n=>rig?/^e_(biodra|tulow|szyja|glowa|udo_[LP]|kolano_[LP]|stopa_[LP]|ramie_[LP]|lokiec_[LP]|nadg_[LP])$/.test(n):/^(paw|face|tail|ear|eye|pupil|brush)/.test(n)
 const set=[root];root.traverse(o=>{if(o!==root&&joint(o.name))set.push(o)})
 root.updateMatrixWorld(true)
 for(let r of set){
  let inv=r.matrixWorld.clone().invert(),bins=new Map(),skip=[]
  function visit(o){
   if(o!==r&&joint(o.name))return
   if(o.isMesh){
    let m=o.material,b=bins.get(m)||[];bins.set(m,b)
    let g=o.geometry.clone()
    if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
    for(let k in g.attributes)if(!['position','normal','uv'].includes(k))g.deleteAttribute(k)
    if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(2*g.attributes.position.count),2))
    let basis=inv.clone().multiply(o.matrixWorld)
    g.applyMatrix4(basis)
    if(basis.determinant()<0){let a=g.index.array;for(let i=0;i<a.length;i+=3)[a[i+1],a[i+2]]=[a[i+2],a[i+1]]}
    b.push(g)
   }
   for(let c of o.children)visit(c)
  }
  visit(r)
  for(const c of r.children)if(!joint(c.name))skip.push(c)
  for(let o of skip)r.remove(o)
  for(const [m,b] of bins){
   let q=new T.Mesh(mergeGeometries(b),m);q.castShadow=q.receiveShadow=true;r.add(q)
  }
 }
 return root
}
export async function makeView(canvas){
 const mobile=matchMedia('(pointer:coarse)').matches
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false})
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.91
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.045,65)
 scene.background=new T.Color('#1b2143');scene.fog=new T.FogExp2(0x17153c,.044)
 scene.environment=studio();scene.environmentIntensity=.21
 let budget=mobile?640000:1320000
 function resize(){
  let w=innerWidth,h=innerHeight;camera.aspect=w/h;camera.updateProjectionMatrix()
  renderer.setPixelRatio(min(devicePixelRatio,1.7,sqrt(budget/(w*h))));renderer.setSize(w,h,false)
 }
 resize();addEventListener('resize',resize)
 const loader=new GLTFLoader()
 let [library,edek,car]=await Promise.all(['noc','edek','auto'].map(k=>loader.loadAsync('./'+k+'.glb').then(d=>d.scene)))
 const maps={oak:grain('oak'),fur:grain('fur'),linen:grain('linen')}
 const obj={},mats={}
 library.traverse(o=>{if(o.material)mats[o.material.name]=o.material})
 for(let [key,m] of Object.entries(mats)){
  if(key==='oak')m.color.set('#ac6540')
  if(key==='fur')m.color.set('#525888')
  if(key==='iris'){m.emissiveIntensity=.81;m.color.set('#4fa864')}
  if(key==='bulb')m.emissiveIntensity=2.1
  let kind=['oak','vermilion','indigo','wine','lagoon'].includes(key)?'oak':['fur','dark','milk'].includes(key)?'fur':['linen','rope'].includes(key)?'linen':null
  if(kind){
   m.map=maps[kind];m.bumpMap=maps[kind];m.bumpScale=kind==='oak'?.024:.03
   m.customProgramCacheKey=()=>kind
   m.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvec2 grainUV = (abs(normal.y) > 0.6 ? position.xz : (abs(normal.x) > .65 ? position.zy : position.xy))*'+(kind==='oak'?'vec2(.31,.91)':'vec2(.58,.58)')+'; vMapUv=grainUV; vBumpMapUv=grainUV;')
   }
  }
 }
 for(let r of [...library.children])obj[r.name]=pack(r)
 edek=pack(edek.getObjectByName('e_root')||edek,true)
 edek.traverse(o=>{if(o.material?.name==='edek_helm')o.material.side=T.FrontSide;if(o.material)o.material.envMapIntensity=1.1})
 const cBox=new T.Box3().setFromObject(car),size=cBox.getSize(new V()),center=cBox.getCenter(new V())
 car.position.set(-center.x,-cBox.min.y,-center.z)
 let toy=new T.Group();toy.add(car);toy.scale.setScalar(3.35/max(size.x,size.z))
 car.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})
 const spot=softTex('spot'),shine=softTex('shine'),detection=softTex('eye')
 function flat(x,y,z,w,d,color,alpha,tex=spot,plus=false){
  let m=new T.MeshBasicMaterial({map:tex,color,transparent:true,opacity:alpha,depthWrite:false,blending:plus?T.AdditiveBlending:T.NormalBlending})
  let o=new T.Mesh(new T.PlaneGeometry(1,1),m);o.rotation.x=-PI/2;o.position.set(x,y,z);o.scale.set(w,d,1);scene.add(o);return o
 }
 function glow(x,y,z,w,c='#ffa046',alpha=.5,parent=scene){
  let m=new T.SpriteMaterial({map:shine,color:c,transparent:true,opacity:alpha,depthWrite:false,blending:T.AdditiveBlending})
  let o=new T.Sprite(m);o.position.set(x,y,z);o.scale.setScalar(w);parent.add(o);return o
 }
 function put(k,x=0,y=0,z=0,a=0,scale=1,parent=scene){
  if(!obj[k])throw Error('Missing '+k+' in '+Object.keys(obj))
  let r=obj[k].clone();parent.add(r);r.position.set(x,y,z);r.rotation.y=a;r.scale.setScalar(scale);return r
 }
 const chunks=new Map()
 function prop(k,x,y,z,a=0,scale=1){
  let idx=Math.floor(x/5)
  if(!chunks.has(idx)){let r=new T.Group();r.position.x=idx*5;scene.add(r);chunks.set(idx,r)}
  return put(k,x-idx*5,y,z,a,scale,chunks.get(idx))
 }
 const hemi=new T.HemisphereLight(0x99bfff,0x583078,.45);scene.add(hemi)
 const sun=new T.DirectionalLight(0xffc48e,.92);sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile?640:1024);sun.shadow.normalBias=.021;sun.shadow.bias=-.00038
 Object.assign(sun.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:.1,far:34});sun.shadow.camera.updateProjectionMatrix()
 scene.add(sun,sun.target)
 const moon=new T.DirectionalLight(0x5987ff,1.08);moon.position.set(1,4,-6);scene.add(moon)
 function light(c,intensity,distance){
  let l=new T.PointLight(c,intensity,distance,1.7);scene.add(l);return l
 }
 let lamp=light(0xff8234,48,8),front=light(0xffd4bd,5.75,5.4),vcLight=light(0xff3f29,2.9,2.5),keyLight=light(0xffb837,2.1,2.4)
 const lamps=[-1.6,10,19,29.3,39.7]
 for(let j=-13;j<=6;j++)for(let i=-1;i<9;i++){
  prop('board',i*6+((j%3)*1.61),0,j*.989).scale.y=.93
 }
 for(let x=-3;x<=52;x+=13)prop('wall',x,0,-12.7)
 for(let x of [3.1,25,42])prop('window',x,5.25,-12.24)
 for(let x of [-5,16,34.8,48])prop('case',x,0,-10.65,0,1.24)
 for(let x of [6.9,24.3,43])prop('bed',x,0,-8.7,.04,.94)
 for(let x of lamps){
  prop('lamp',x,0,-4.83,0,1.2)
  glow(x,3.55,-3.22,7,'#ff912a',.43)
  flat(x,.009,-4.3,7,5,'#ff7839',.43,spot,true)
  flat(x,.013,-4.75,3.1,2.9,'#0d0717',.84)
 }
 let last
 for(let i=0;i<64;i++){
  const x=-5+i*.86,y=4.72+.673*cos(x*.61),z=-6.66
  let cur=new V(x,y,z)
  if(last){let o=prop('thread',(last.x+x)/2,(y+last.y)/2,z);o.scale.y=cur.distanceTo(last);o.quaternion.setFromUnitVectors(new V(0,1,0),cur.clone().sub(last).normalize())}
  last=cur;prop('bulb',x,y-.121,z);glow(x,y-.13,z+.036,1.16,'#ffb14f',.82)
 }
 for(let x of [-3,1.2,7.36,13.7,23.5,27,32,40.5,43.2]){
  let s=.74+rand()*.38
  for(let j=0;j<3;j++)prop('cube'+Math.floor(rand()*4),x+(j===2?-.01:(j-.5)*s),j===2?s:0,-4.21,.23*rand()-.11,s)
  prop('crayon'+Math.floor(rand()*4),x-1,0,-3.63,.37)
 }
 for(let x of [4.06,36.82]){
  const o=toy.clone();o.position.set(x,0,-5.47);o.rotation.y=(size.z>size.x?PI/2:0)+.26;scene.add(o)
  flat(x,.018,-5.47,4,2.3,'#0a0a23',.78)
 }
 for(let i=0;i<6;i++)prop('book'+i%4,16+i*.071,i*.32,-5.63,i*.18,1.27)
 for(let i=0;i<4;i++)prop('crayon'+i,21+i*.48,.86,-5.39,.14,1.14).rotation.z=1.44-i*.06
 for(let i=0;i<31;i++){
  let x=i*1.52-2,z=3.64+rand()*1.34
  prop(i%4===0?'cube'+i%3:i%3===0?'book'+i%4:'crayon'+i%4,x,0,z,rand()*2,.66+rand()*.39)
 }
 let tents=[],occluders=[]
 for(const [i,[x,z]] of camps.entries()){let o=put('hide',x,0,z);tents.push(o)
   o.traverse(m=>{if(m.material?.name==='linen'){m.material=m.material.clone();m.material.color.set(['#436594','#375b86','#964348','#984f69','#288773','#459f82'][i])}})
   flat(x,.018,z,3.52,3.15,'#0d0717',.72)}
 for(let [x,z,w,d,h,k,j] of ledges){
  let model=new T.Group();scene.add(model);model.position.set(x,0,z)
  if(k==='book')for(let i=0;i<h*4;i++)put('book'+(j+i)%4,0,i*.25,0,(i-1)*.067,1,model)
  else if(k==='drum')put('drum',0,0,0,0,1,model)
  else put('cube'+j,0,0,0,0,1,model).scale.set(w,h,d)
  pack(model);occluders.push({model,x,z,w,d,h})
  flat(x,.014,z,w*1.71,d*1.59,'#140c17',.82)
 }
 const bars=gates.map(x=>{let model=put('gate',x,0,0);occluders.push({model,x,z:2.86,w:1,d:.58,h:4,gate:true});return put('bar',x,0,0)})
 for(let [i,r] of chunks){pack(r);r.traverse(o=>{if(o.geometry){o.geometry.computeBoundingSphere();o.castShadow=false}})}
 const pads=targets.flat().map(([x,z,h],i)=>{
  const diameter=i===0||i===3?1.37:i===5?1.54:1.69
  let ring=flat(x,h+.014,z,diameter,diameter,'#53e1e9',.65,detection,true)
  let o=put('pad',x,h-.014,z,0,.91)
  if(i===0)o.visible=false
  return {o,ring,x,z,h,index:i}
 })
 let star=put('token'),aura=glow(0,0,0,1.94,'#ffb33e',.87)
 const dust=new T.BufferGeometry(),pts=[]
 for(let i=0;i<620;i++)pts.push(rand()*51-4,rand()*6.6,rand()*10-8)
 dust.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 let specks=new T.Points(dust,new T.PointsMaterial({color:0xffe9ad,transparent:true,opacity:.59,size:.046,map:shine,depthWrite:false,blending:T.AdditiveBlending}));scene.add(specks)
 let cat=put('Miso'),vac=put('Rondo'),ball=put('ball')
 const floorShade=(w,d)=>flat(0,.021,0,w,d,'#12091d',.78)
 const catShadow=floorShade(6,4),vacShadow=floorShade(2.42,2.22),circle=flat(0,.032,0,4.2,4.2,'#ff8722',.83,detection,true)
 const gazeTex=document.createElement('canvas');gazeTex.width=256;gazeTex.height=128
 const ctx=gazeTex.getContext('2d')
 for(let x of [68,188]){
   ctx.fillStyle='#ffae48';ctx.strokeStyle='#ffedb2';ctx.lineWidth=7;ctx.beginPath()
   ctx.ellipse(x,64,49,32,0,0,tau);ctx.fill();ctx.stroke()
   ctx.fillStyle='#310d2a';ctx.beginPath();ctx.ellipse(x,64,10,26,0,0,tau);ctx.fill()
 }
 const eyes=flat(0,.036,0,1.05,.59,'#ffffff',.87,new T.CanvasTexture(gazeTex))
 let spot2=flat(0,.022,0,2.15,1.34,'#f53029',.54,spot,true)
 let trail=[],lastT=-1,phase=-1,focal=new V(),cam=new V(),look=new V()
 let actors=Array.from({length:5},(_,i)=>{
  const body=edek.clone(),b={}
  body.traverse(o=>{if(o.name.startsWith('e_'))b[o.name.slice(2)]=o})
  const ribbon=put('ribbon',0,.085,-.196,0,1,b.tulow)
  ribbon.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.color.set(colors[i]);o.material.emissive.set(colors[i]);o.material.emissiveIntensity=.9}})
  scene.add(body)
  return {body,b,shadow:floorShade(.88,.52),tag:flat(0,.02,0,.79,.64,colors[i],.93,detection,true),yaw:0,speed:0,q:0,up:0,point:new V(),i}
 })
 let gCurrent
 function animate(a,p,dt,t,menu,me,reset,finish){
  let {body,b,tag,shadow,i}=a
  const factor=reset?1:1-exp(-dt*20),pace=p.step*tau/(p.quiet?.63:1.04)
  let angle=p.face-a.yaw
  a.yaw+=Math.atan2(sin(angle),cos(angle))*factor
  a.speed=mix(a.speed,menu?0:min(p.run/2.5,1.08),factor)
  a.q=mix(a.q,p.quiet||p.safe?1:0,factor)
  a.up=mix(a.up,p.air?1:0,factor)
  let k=a.speed,q=a.q,up=a.up,soft=sin(clamp(p.land/.19,0,1)*PI),toss=sin((p.toss/.54)*PI)
  let dest=new V(p.x,p.y,p.z)
  if(!menu){
   const dv=Math.hypot(p.x-gCurrent.vc[0],p.z-gCurrent.vc[1])
   if(p.bot||p.wait||p.immune)dest.y=max(p.y,clamp((1.41-dv)*2.1,0,1)*.82)
   if(p.hurt>0){
    let u=clamp(1-p.hurt/.68,0,1),recoil=sin(u*PI)
    dest.y+=.88*recoil
    dest.x-=.33*recoil*sin(p.face)
    dest.z-=.33*recoil*cos(p.face)
   }
  }
  if(reset||dest.distanceTo(a.point)>1.65)a.point.copy(dest)
  a.point.lerp(dest,1-exp(-dt*(me?38:22)));if(!menu&&(p.bot||p.wait||p.immune))a.point.y=max(a.point.y,.77*clamp((1.14-Math.hypot(a.point.x-gCurrent.vc[0],a.point.z-gCurrent.vc[1]))*3.4,0,1))
  if(!menu&&!p.hurt)a.point.y=max(a.point.y,ground(a.point.x,a.point.z,p.y+.01,.115))
  body.position.copy(a.point);body.rotation.y=a.yaw
  let breathe=sin(t*3+i),strut=cos(pace)*k
  b.biodra.position.y=.427-.046*k-.017*k*cos(pace*2)-.112*q-.061*soft-.025*up+.0025*breathe
  b.tulow.rotation.set(.16*k+.32*q+.21*soft+.06*up+.018*breathe,.165*strut,.047*strut+.41*sin(4.6*p.hurt))
  b.glowa.rotation.set(-.135*k-.19*q-.061*sin(2*t+i)-.19*up,menu?.29*sin(t*.71+i*1.1):-.116*strut+.105*sin(t*1.3+i),-.056*sin(2*t))
  for(let n of ['L','P']){
   let s=n==='L'?1:-1
   let f=(pace/tau+(s===1?0:.5))%1,h=clamp((f-.43)/.57,0,1)
   let reach=(f<.43?1-2*f/.43:-cos(h*PI))*(.21-.1*q)*k
   let lift=.119*sin(h*PI)*k
   let z=mix(reach,s*.124,up)
   let y=b.biodra.position.y-.075-mix(lift,s===1?.137:.055,up)
   let tilt=Math.atan2(.032,max(.121,y))
   let len=clamp(Math.hypot(y,z,.032),.071,.35996)
   let alpha=Math.acos(clamp((.145**2+len*len-.215**2)/(.29*len),-1,1))
   let beta=PI-Math.acos(clamp((.145**2+.215**2-len*len)/(.29*.215),-1,1))
   let hip=-Math.atan2(z,y)-alpha
   b['udo_'+n].rotation.set(hip,0,s*tilt,'ZXY')
   b['kolano_'+n].rotation.set(beta,0,0)
   b['stopa_'+n].rotation.set(-hip-beta+up*.37,0,0)
   b['stopa_'+n].quaternion.premultiply(new T.Quaternion().setFromAxisAngle(new V(0,0,1),-s*tilt)).multiply(new T.Quaternion().setFromAxisAngle(new V(0,1,0),s*.13))
   let salute=finish?.91+.09*sin(t*6+i):menu&&i===0&&s===1?Math.pow(.5+.5*cos(t*1.14),7)*(.86+.12*sin(12*t)):0
   b['ramie_'+n].rotation.set(.15+s*.79*strut-.6*up-.53*q-(s===1?toss*1.61:0),0,s*(.168+.79*up+.07*breathe+salute*2.39),'ZXY')
   b['lokiec_'+n].rotation.set(-.24-.81*k-.62*q-.48*toss-.25*up-(menu?salute*.66:0),0,0)
   b['nadg_'+n].rotation.x=.125*sin(pace+.8)*k-.23*toss
  }
  let y=ground(a.point.x,a.point.z,a.point.y+.015,.122)
  shadow.position.set(a.point.x,y+.023,a.point.z)
  tag.position.copy(shadow.position);tag.position.y+=.007
  let contact=1
  if(y>0){
   const o=ledges.find(([x,z,w,d,h])=>Math.abs(h-y)<.005&&Math.abs(a.point.x-x)<w/2+.19&&Math.abs(a.point.z-z)<d/2+.19)
   if(o){
    let u=a.point.x-o[0],v=a.point.z-o[1]
    let edge=o[5]==='drum'?.938-Math.hypot(u,v):Math.min(o[2]*.5-Math.abs(u),o[3]*.5-Math.abs(v))
    contact=clamp(edge/.39,.01,1)
   }
  }
  tag.scale.set(.79*contact,.64*contact,1)
  shadow.scale.set(.88*contact,.52*contact,1)
  tag.visible=!menu&&!p.bot;shadow.material.opacity=.91/(1+abs(a.point.y-y))
  body.visible=!(p.hurt>.08&&p.hurt<.44&&Math.floor(p.hurt*10)%2)
  if(p.safe)shadow.visible=tag.visible=false
  else shadow.visible=true
 }
 let lastMenu=true,turn=0,crossing=0
 const rim=light(0x648aff,12,5.6)
 let weak=0
 const fadeCache=new Map()
 for(let model of [...occluders.map(o=>o.model),...tents]){
  model.traverse(o=>{
   if(!o.isMesh)return
   if(!fadeCache.has(o.material)){
    let m=o.material.clone()
    m.transparent=true;m.opacity=.145;m.depthWrite=false;m.forceSinglePass=true
    fadeCache.set(o.material,m)
   }
   o.userData.opaque=o.material;o.userData.clear=fadeCache.get(o.material)
  })
 }
 const markers=actors.map((a,i)=>{
  let el=document.createElement('span');el.className='playerPin';el.style.setProperty('--pin',colors[i]);el.textContent=String(i+1);el.hidden=true;document.getElementById('hud').append(el);return el
 })
 const sparkles=Array.from({length:11},(_,i)=>{
  let o=put('signal',0,0,0,0,.2)
  o.visible=false;return o
 })
 let recent=-1,burstT=-10,origin=null,prevGoal
 function celebrate(g,menu,reset){
  if(reset||menu){recent=g.serial;burstT=-10}
  if(recent!==g.serial){
   if(['open','chime'].includes(g.event)&&prevGoal){
    burstT=g.t;origin=prevGoal
   }
   recent=g.serial
  }
  prevGoal=goal(g)
  const u=(g.t-burstT)/.78
  sparkles.forEach((s,i)=>{
   s.visible=!!origin&&!menu&&u>=0&&u<1
   if(!s.visible)return
   const a=i*2.4,r=(.52+.58*(i%3))*u
   s.position.set(origin[0]+cos(a)*r,origin[2]+.32+u*(4.35+(i%4)*.43)-4.84*u*u,origin[1]+sin(a)*r*.61)
   s.rotation.set(-.33,.44*sin(i+u*5),i+u*6)
   s.scale.setScalar((.32+.093*(i%4))*Math.sqrt(1-u))
  })
 }
 const golden=[]
 function gold(){
  if(golden.length)return
  for(let i=0;i<9;i++)golden.push(put('signal',0,0,0,0,.25))
 }
 function draw(g,id,dt,t,menu=false,audit=false){
  gCurrent=g;let l=g.level,me=g.p.find(p=>p.id===id)||g.p[0]
  if(!me)return
  let portrait=camera.aspect<.86,reset=phase!==l||g.t<lastT||lastMenu!==menu
  if(!menu&&phase>=0&&l===phase+1&&lastMenu===false)crossing=.48
  else if(reset)crossing=0
  crossing=Math.max(0,crossing-dt)
  celebrate(g,menu,reset)
  if(reset)trail=[]
  if(!menu&&lastT!==g.t){trail.unshift({...g.p[0],time:g.t});while(trail.length&&trail.at(-1).time<g.t-1.6)trail.pop()}
  phase=l;lastT=g.t;lastMenu=menu
  dt=clamp(dt,.001,.12)
  let x=me.x,pitch=portrait?1:0
  for(let [i,c] of chunks)c.visible=Math.abs(i*5+2.5-(menu?1:x))<(portrait?9:15)
  for(let lamp of scene.children)if(lamp.isSprite&&lamp.position.z< -3)lamp.visible=Math.abs(lamp.position.x-x)<18
  actors.forEach((a,i)=>{
   let p=g.p.find(v=>v.i===i)
   if(menu){
    const poses=[[.82,.22,.11],[1.61,-.36,-.17],[.06,-.66,.31],[-.61,-1.34,.66],[2.28,-1.24,-.62]]
    let [x,z,r]=poses[i]; if(!portrait){x=(x-.8)*1.12+.8;z-=.11}
    p={...me,x,z,face:r,quiet:i===3}
    if(portrait)p={...p,x:.88+(x-.8)*.72,z:z-.26}
   }else if(!p){
    let idx=1+actors.slice(0,i).filter(a=>!g.p.some(v=>v.i===a.i)).length
    let s=trail.find(h=>h.time<=g.t-idx*.25)||trail.at(-1)||g.p[0]
    let spread=clamp(1-s.run/1.5,0,1)
    let targetX=max(starts[l]-.73,s.x-.54*idx*spread),targetZ=clamp(s.z+([0,-.63,.69,-1.28,1.24][idx]||0)*(.39+spread*.52),-2.37,2.37)
    p={...s,x:targetX,z:targetZ,bot:true,y:max(ground(targetX,targetZ),s.y)}
   }
   animate(a,p,dt,t,menu,id===p.id,reset,g.won===1)
  })
  const tight=clamp((1.6-camera.aspect)/.55,0,1)
  let cx=menu?3.92-tight*.47:g.cat[0],cz=menu?-2.56-tight*.54:-3.44
  if(menu&&portrait){cx=1.98;cz=-3.45}
  let blink=max(.045,1-max(0,sin(t*1.82))**174)
  let catScale=menu?(portrait?.74:.81-tight*.047):.86
  cat.position.set(cx,0,cz);cat.scale.setScalar(catScale)
  cat.rotation.y=menu?-.32:clamp((g.cat[3]-cx)*.17,-.37,.37)
  let face=cat.getObjectByName('face'),follow=menu?-.23:g.orb?clamp((g.orb.x-cx)*.27,-.67,.67):clamp((x-cx)*.107,-.37,.37)
  face.position.y=2.65+.08*sin(t*2.1)-.14*(menu?1:g.cat[2])
  face.rotation.set((g.orb?.age>.2?.34:.075)+.07*sin(t*1.4),follow+.08*sin(t*1.2),.077*sin(t*1.66))
  cat.getObjectByName('tail').rotation.z=.22*sin(t*2.6)
  for(let s of [-1,1]){
   face.getObjectByName('eye'+s).scale.y=blink*(g.cat[2]||menu?1:.835)
   face.getObjectByName('pupil'+s).position.x=.29*follow+.021*sin(t*2.2)
   face.getObjectByName('ear'+s).rotation.z=s*.092*sin(t*3.4+s)
   let paw=cat.getObjectByName('paw'+s)
   let pounce=me.hurt&&abs(x-cx)<3?sin(PI*me.hurt/.68):0
   paw.position.z=.36+.169*sin(t*3.1+s)+1.4*pounce;paw.position.y=.34+.34*pounce
   vac.getObjectByName('brush'+s).rotation.y=t*10*s
  }
  catShadow.position.set(cx,.018,cz)
  const [vx,vz,vdir]=menu?[-1.22,.71,1]:g.vc
  const yaw=menu?0:g.vc[3]??(vdir<0?PI:0)
  turn+=Math.atan2(sin(yaw-turn),cos(yaw-turn))*(reset?1:1-exp(-dt*11))
  vac.position.set(vx,0,vz);vac.rotation.y=turn;vacShadow.position.set(vx,.019,vz)
  vcLight.position.set(vx+cos(turn)*.9,.4,vz-sin(turn)*.9);spot2.position.set(vx+cos(turn)*.91,.026,vz-sin(turn)*.91)
  spot2.rotation.z=turn
  circle.visible=!menu&&!!g.cat[2];circle.position.set(cx,.047,g.cat[1])
  circle.material.opacity=.74+.15*sin(t*6);eyes.visible=circle.visible;eyes.position.set(cx,.054,g.cat[1]+1.53)
  ball.visible=!!g.orb||me.toss>.32
  if(g.orb){
   const {a,b,x,z,h,age}=g.orb,u=clamp(age/.59,0,1)
   ball.scale.setScalar(.68+.32*u)
   ball.position.set(mix(a,x,u),mix(h,.18,u)+sin(PI*u)*1.21+max(0,.27-(age-.59)*.62)*abs(sin(max(0,age-.59)*12)),mix(b,z,u))
   ball.rotation.z=t*9
  }else if(me.toss>.32){
   const hand=actors[me.i].b.nadg_L
   ball.position.copy(hand.localToWorld(new V(-.045,-.149,.08)));ball.scale.setScalar(.68)
  }else ball.scale.setScalar(1)
  for(let i=0;i<bars.length;i++){
   let f=l>i?1:i===l?g.door:0
   bars[i].position.y=-2.69*f
  }
  for(let {model,x,z,w,d,h,gate} of occluders){
   const fade=!menu&&me.z<z-d*.51&&me.y<h-.07&&Math.abs(me.x-x-.15*(z-me.z))<w*.5+.32&&z-me.z<h*2.9
   if(model.userData.fade!==fade){
    model.userData.fade=fade
    model.traverse(o=>{if(o.isMesh)o.material=fade?o.userData.clear:o.userData.opaque})
   }
  }
  for(const tent of tents){
   tent.visible=!(menu&&tent.position.x<5);let fade=!menu&&abs(me.x-tent.position.x)<1.35&&me.z<tent.position.z+1.12
   if(tent.userData.fade!==fade){
    tent.userData.fade=fade
    tent.traverse(o=>{if(o.isMesh)o.material=fade?o.userData.clear:o.userData.opaque})
   }
  }
  let [gx,gz,h]=goal(g)
  golden.forEach((star,i)=>{
   let f=(i+.45+.46*sin(t*3))/10,X=mix(me.x,gx,f),Z=mix(me.z,gz,f)
   star.visible=!menu&&Math.hypot(me.x-gx,me.z-gz)>1.35
   star.position.set(X,ground(X,Z)+.15+.05*sin(i+t*2),Z)
   star.rotation.z=i+t*.9
  })
  for(const pad of pads){
   let on=pad.x===gx
   pad.ring.visible=on
   pad.o.position.y=pad.h-(on?.014:.116)
  }
  star.visible=aura.visible=!g.open
  star.position.set(gx,h+.55+.095*sin(t*3),gz);star.rotation.set(0,.78*sin(t*2),.12*sin(t*2.4))
  aura.position.copy(star.position);keyLight.position.set(gx,h+.98,gz)
  specks.position.y=.151*sin(t*.6);specks.position.x=.185*cos(t*.31)
  let focalX=menu?1.05:mix(x,clamp(x+1.23,starts[l]+.73,gates[l]-.45),portrait?.36:.85)
  let Y=me.y*.36
  let target=menu?new V(portrait?1.04:1.24,portrait?1.22:.764,-.35):new V(focalX,.91+Y,me.z*.61-.39)
  let pos=menu?(portrait?new V(1,1.15,5.87):new V(.41,1.22,4.52)):new V(focalX-(portrait?.19:.97),portrait?4.45+Y:3.1+Y,(portrait?6.7:5.37)+me.z*.63)
  if(!menu&&g.p.length>1){
   const team=portrait?.51:Math.min(1,.32+g.p.length*.14)
   pos.z+=team*1.12;pos.y+=team*.49
   target.z+=team*.12;target.y-=.088*team
  }
  if(audit){
   const a=actors[0];actors.forEach((b,i)=>b.body.visible=i===0)
   a.body.position.set(1,0,0);a.body.rotation.y=Number(audit)
   pos.set(1,.55,1.54);target.set(1,.51,0)
  }
  const f=audit||reset&&crossing<=0?1:1-exp(-dt*(menu?6:crossing>0?6.6:9.8))
  cam.lerp(pos,f);look.lerp(target,f)
  camera.position.copy(cam);camera.lookAt(look)
  camera.fov=audit?41:menu?(portrait?53:41+tight*6):portrait?58:45;camera.updateProjectionMatrix()
  let lx=lamps.reduce((a,b)=>abs(a-focalX)<abs(b-focalX)?a:b)
  lamp.color.set([0xff8234,0xff5569,0xffb028][l]);rim.color.set([0x648aff,0x3fcaee,0x8e64ff][l])
  lamp.position.set(lx,3.3,-4.06);front.position.set(focalX-1,2.55,2.8)
  rim.position.set(focalX+1.4,3.8,-1.62)
  if(dt>.075&&++weak===18){
   sun.shadow.autoUpdate=false
   budget*=.69;resize()
  }
  sun.position.set(focalX-4.1,7.8,3.5);sun.target.position.set(focalX,0,-1.7)
  if(!sun.shadow.autoUpdate)sun.shadow.needsUpdate=renderer.info.render.frame%3===0
  renderer.render(scene,camera)
  actors.forEach((a,i)=>{
   let m=markers[i],p=g.p.find(p=>p.i===i)
   m.hidden=menu||!p||g.p.length===1
   if(!m.hidden){
    let u=a.point.clone().add(new V(0,1.3,0)).project(camera)
    m.style.left=clamp(50*(u.x+1),3,97)+'%';m.style.top=clamp((1-u.y)*50,25,78)+'%'
    m.classList.toggle('mine',p.id===id)
   }
  })
  let at=new V(gx,h+(g.open?1.52:1.18),gz).project(camera)
  const head=actors[me.i].point.clone().add(new V(0,.84,0)).project(camera)
  return [at.x,at.y,renderer.info.render.calls,renderer.info.render.triangles,head.x,head.y]
 }
 async function warm(){
  let list=[]
  for(let model of [...occluders.map(o=>o.model),...tents])model.traverse(o=>{if(o.isMesh){list.push(o);o.material=o.userData.clear}})
  let chunk=Array.from(chunks.values())
  chunk.forEach(o=>o.visible=false)
  camera.position.set(6,3,7);camera.lookAt(6,.5,0)
  renderer.render(scene,camera)
  for(let o of list)o.material=o.userData.opaque
  chunk.forEach(o=>o.visible=true)
  await new Promise(resolve=>requestAnimationFrame(resolve))
 }
 return {draw,warm,gold,renderer,camera,scene,actors,resize}
}

import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import {RoomEnvironment} from './RoomEnvironment.js'
import {makeRig,pose} from './rig.js'
import {clamp,colors,length,duration} from './game.js'
const {sin,cos,abs,exp,min,max,PI,random}=Math,V=T.Vector3
function fabric(){
 const N=256,arr=new Uint8Array(N*N*4),normal=new Uint8Array(N*N*4),hist=new Float32Array(N*N)
 const id=(x,y)=>(x+N)%N+(y+N)%N*N
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const i=id(x,y),u=x*PI/4,v=y*PI/4
  const w=(sin(u)*.6+cos(v)*.33+sin(u*.5+v*.5)*.8)*.46+random()*.56-.27
  const c=clamp(210+42*w+9*cos(u/4)*sin(v/2),110,255)
  hist[i]=w;arr.set([c,c,c,255],i*4)
 }
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  normal.set([128+67*(hist[id(x-1,y)]-hist[id(x+1,y)]),128+67*(hist[id(x,y-1)]-hist[id(x,y+1)]),222,255],4*id(x,y))
 }
 return [arr,normal].map(a=>{let t=new T.DataTexture(a,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1.10,1.10);t.generateMipmaps=true;t.minFilter=T.LinearMipMapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4;t.needsUpdate=true;return t})
}
function glowTex(power){
 let c=document.createElement('canvas');c.width=c.height=128
 let ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 for(let i=0;i<17;i++)g.addColorStop(i/16,'rgba(255,255,255,'+Math.pow(1-i/16,power)+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new T.CanvasTexture(c)
}
function center(o,h){
 let b=new T.Box3().setFromObject(o),s=b.getSize(new V()),p=b.getCenter(new V())
 o.position.sub(p);let g=new T.Group();g.add(o);g.scale.setScalar(h/s.y)
 return g
}
export async function makeView(canvas){
 const mobile=matchMedia('(pointer:coarse)').matches
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.96
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.05,95)
 scene.background=new T.Color('#22243b');scene.fog=new T.FogExp2('#43344e',.012)
 const pmrem=new T.PMREMGenerator(r),env=new RoomEnvironment()
 scene.environment=pmrem.fromScene(env,.04).texture;scene.environmentIntensity=.31;env.dispose();pmrem.dispose()
 const ambient=new T.HemisphereLight('#ffe8de','#c599a7',.87)
 const sun=new T.DirectionalLight('#ffe5ba',2.41);sun.position.set(-5.4,8.1,4.7);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-7.9,right:7.9,bottom:-6,top:6,near:.4,far:28});sun.shadow.normalBias=.018;sun.shadow.bias=-.00043
 sun.shadow.mapSize.setScalar(mobile?768:1536);sun.shadow.radius=3
 const rim=new T.DirectionalLight('#88d8ff',1.71);rim.position.set(1,3,-6)
 const lamp=new T.PointLight('#ff9c52',65,12);lamp.position.set(-6.34,2.77,-1.13)
 const bounce=new T.PointLight('#ffa565',47,10);bounce.position.set(5.5,2.31,-3.91)
 const royal=new T.PointLight('#ffbd56',3.3,2.7)
 scene.add(ambient,sun,rim,lamp,bounce)
 const loader=new GLTFLoader()
 const [assets,edek,decor]=await Promise.all(['salon','edek','decor'].map(async f=>(await loader.loadAsync(f+'.glb')).scene))
 const rig=makeRig(edek),models={},[yarn,relief]=fabric()
 const add=(parent,o)=>{parent.add(o);return o}
 const sofa=add(scene,new T.Group())
 sofa.add(royal)
 const disc=glowTex(1.72),shine=glowTex(3.2)
 function halo(parent,x,y,z,size,color,opacity=.56){
  const o=add(parent,new T.Sprite(new T.SpriteMaterial({map:shine,color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})))
  o.position.set(x,y,z);o.scale.setScalar(size);return o
 }
 function contact(parent,x,y,z,w,d,a){
  const o=add(parent,new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:disc,transparent:true,opacity:a,depthWrite:false,color:'#121227'})))
  o.rotation.x=-PI/2;o.position.set(x,y,z);o.scale.set(w,d,1);return o
 }
 for(const o of [...assets.children]){
  let key=o.name.split('_')[0],m=o.material
  if(!models[key])models[key]=new T.Group()
  models[key].add(o)
  o.receiveShadow=!['Plume','Trail','Coil'].includes(key);o.castShadow=['Sofa','Pop','Crown','Spring'].includes(key)
  if(m.name.startsWith('weave')){m.normalMap=relief;m.normalScale.set(.93,.93);m.map=yarn;m.roughness=.82;m.color.multiplyScalar(1.10)}
  if(m.name==='gold')m.side=T.DoubleSide
  if(key==='Plume')m.side=T.DoubleSide
  if(m.name==='bulb')m.emissiveIntensity=3
 }
 // Long shadows and oblique lamplight on the quilt.
 const back=models.Sofa.children.find(o=>o.material.name==='weaveBack')
 back.material.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 quilt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nquilt=position;')
  s.fragmentShader='varying vec3 quilt;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float valley=1.-.4*exp(-3.*max(0.,quilt.y))-.56*pow(clamp((abs(quilt.x)-3.)*.57,0.,1.),2.);
   diffuseColor.rgb*=max(.25,valley)*mix(vec3(.43,.58,.77),vec3(1.,.92,.98),smoothstep(.15,2.4,quilt.y));
   diffuseColor.rgb+=vec3(.11,.048,.00)*smoothstep(2.4,4.6,-quilt.x+quilt.y*.4);`)
 }
 const copy=(name,parent)=>add(parent,models[name].clone())
 scene.add(models.Room);sofa.add(models.Sofa,models.Spring)
 const original=new Map()
 for(const o of models.Spring.children)original.set(o,Float32Array.from(o.geometry.attributes.position.array))
 const seat=models.Spring.children.find(o=>o.material.name==='weaveSeat')
 const weight=Array.from({length:10},()=>new T.Vector4(0,0,0,0))
 seat.material.onBeforeCompile=s=>{
  s.uniforms.pressure={value:weight}
  s.vertexShader='varying vec3 seatPoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n seatPoint=position;')
  s.fragmentShader='varying vec3 seatPoint;uniform vec4 pressure[10];\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float ao=1.-.55*smoothstep(1.02,1.94,-seatPoint.z)-.23*smoothstep(3.92,4.72,abs(seatPoint.x));
   ao*=1.-.4*exp(-115.*pow(abs(abs(seatPoint.x)-1.57),2.));
   for(int i=0;i<10;i++){vec2 off=seatPoint.xz-pressure[i].xy;float d=dot(off,off);ao*=1.-pressure[i].z*(.58*exp(-8.*d)+.29*exp(-1.48*d));}
   float seam=abs(abs(seatPoint.x)-1.57);
   float valley=1.-.24*exp(-15.*seam*seam);
   float lod=sin(seatPoint.x*11.+seatPoint.z*8.);
   diffuseColor.rgb*=ao*valley*(.91+.04*lod*exp(-3.*seam))*mix(vec3(.75,.82,1.),vec3(1.,.94,.76),smoothstep(-2.,2.,-seatPoint.x+seatPoint.z));`)
 }
 const padded=decor.children.filter(o=>o.name.includes('pillow'))
 for(let i=0;i<2;i++){
  const s=i?1:-1
  const o=center(padded[i].clone(),i?1.39:1.55);sofa.add(o);o.position.set(s*4.14,.832,-1.53);o.rotation.set(-.15,-s*.35,-s*(i?.19:.32))
  o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;m.material=m.material.clone();if(i)m.material.color.multiply(new T.Color('#91d7ff'))}})
 }
 for(const [tag,x,y,z,h] of [['alarm',6.73,-.42,1.07,1.64],['potted',7.29,1.94,-2.16,4.15]]){
  const a=new T.Group()
  for(let o of decor.children.filter(c=>c.name.includes(tag)||(tag==='alarm'&&c.name.includes('hand'))))a.add(o.clone())
  const o=center(a,h);scene.add(o);o.position.set(x,y,z);o.rotation.y=tag==="alarm"?1.24:-.46
 }
 halo(scene,-7.3,2.48,-1.39,7,'#ffb665',.53)
 for(let i=0;i<32;i++)halo(scene,-8+i*.52,4.91-1.19*sin(i*.52*PI/5.6%PI),-5.01,.92,'#ffb25a',.57)
 contact(scene,0,-2.065,0,17,9,.85)
 const target=copy('Landing',sofa),next=copy('Landing',sofa),crown=copy('Crown',sofa)
 const glimmer=halo(crown,0,.24,.02,1.7,'#ffbf35',.45)
 const landbase=target.children.map(o=>new Float32Array(o.geometry.attributes.position.array))
 target.children.forEach(o=>o.geometry=o.geometry.clone())
 const pads=[0,1].map(()=>[copy('Pop',sofa),copy('Coil',sofa),halo(sofa,0,0,0,2,'#ff5e43')])
 const players=[],plumes=[],waves=[]
 function avatar(i){
  const a=rig(),o=add(sofa,new T.Group());o.add(a.mesh)
  const trail=copy('Trail',sofa)
  const ring=trail.children[0]
  ring.geometry=ring.geometry.clone()
  const baked=Float32Array.from(ring.geometry.attributes.position.array)
  const dye=trail.children[0].material.clone();trail.children[0].material=dye
  dye.color.set(colors[i]);dye.emissive.set(colors[i]);dye.emissiveIntensity=.33
  for(const n of ['L','P']){
   const badge=copy('Badge',a.j['ramie_'+n]);badge.children[0].material=dye
   badge.position.y=-.077;badge.scale.set(.74,.41,.81)
  }
  const pin=copy('Badge',a.j.tulow);pin.children[0].material=dye;pin.position.set(0,.063,-.193);pin.scale.set(1,.7,.41)
  const feet=['L','P'].map(()=>contact(sofa,0,0,0,.5,.61,.8))
  // Backfacing shell, sharing exactly the same skin, makes the player's silhouette legible through crowds.
  const contour=new T.MeshBasicMaterial({color:colors[i],side:T.BackSide,toneMapped:false})
  contour.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed = vec3(position+normal*.005);')}
  const outline=new T.SkinnedMesh(a.edge,contour);outline.frustumCulled=false
  outline.bind(a.mesh.skeleton,a.mesh.bindMatrix);o.add(outline)
  return {a,o,trail,dye,feet,baked,outline,reach:0}
 }
 let w=1,h=1,now=0,intro=0,last='menu',shake=0,rest=0
 function resize(){
  w=innerWidth;h=innerHeight;camera.aspect=w/h
  r.setPixelRatio(min(devicePixelRatio,mobile?1.55:1.75,Math.sqrt(2350000/(w*h))))
  r.setSize(w,h,false);camera.updateProjectionMatrix()
 }
 resize();addEventListener('resize',resize)
 function tuft(x,y,z,count=8,scale=1){
  for(let i=0;i<count;i++){
   let f=plumes.find(p=>p.life<=0)
   if(!f){
    if(plumes.length>=56)return
    f={o:copy('Plume',sofa)};plumes.push(f)
   }
   f.o.visible=true;f.o.position.set(x,y,z)
   const a=random()*6.28,sp=(random()*2.9+.9)*scale
   f.v=new V(cos(a)*sp,random()*4+2.25,sin(a)*sp)
   f.size=.115+random()**1.7*.48;f.life=1.2+random()*.78
  }
 }
 function trigger(type,x,z,i){
  if(type==='wave'||type==='pop'||type==='land'||type==='fall'){
   tuft(x,.1,z,type==='land'?4:type==='wave'?17:11,type==='land'?.46:1)
   if(type==='wave'){
    shake=.105;const o=copy('Trail',sofa);o.position.set(x,.12,z)
    o.children[0].material=new T.MeshBasicMaterial({color:colors[i],transparent:true});waves.push({o,t:0})
   }
  }
  if(type==='take')glimmer.material.opacity=1
 }
 function spring(x,z,count){
  let y=0
  for(let j=0;j<count;j++){
   const a=weight[j],dx=x-a.x,dz=z-a.y,ds=dx*dx+dz*dz
   if(ds<2.8)y-=a.w*(1.15*exp(-3.06*ds)-.19*exp(-7*(ds-.59)**2))
  }
  return y
 }
 function base(x,z){
  return -.128*((x/4.73)**18+(z/2.33)**16)-.092*exp(-82*(abs(x)-1.57)**2)+.006*sin(x*19-z*3)*cos(z*8)
 }
 function render(g,dt,mode,me,mark,audit){
  const award=mode==='award',menu=mode==='menu'||award,won=g.over,focus=g.players[me]||g.players[0],portrait=w/h<1
  if(mode!==last){intro=last==='menu'?1:0;last=mode}
  now+=dt;shake*=exp(-10*dt);intro=max(0,intro-dt*1.14)
  const smooth=1-exp(-20*dt),actors=g.players,count=actors.length
  if(menu&&random()<dt*2.7)tuft((random()<.5?1:-1)*(.87+random()*1.36),1+random()*1.7,-.8-random(),1,.21)
  sofa.rotation.z=g.tilt;sofa.rotation.x=g.nod
  for(let i=0;i<10;i++){
   let p=actors[i]
   if(!p||p.wait||p.off||p.out)weight[i].set(0,0,0,0)
   else weight[i].set(p.x,p.z,1/(1+p.y*1.72),p.dip)
  }
  const floor=(x,z)=>base(x,z)+spring(x,z,count)
  for(const [o,a] of original){
   const b=o.geometry.attributes.position
   for(let j=0;j<a.length;j+=3)b.array[j+1]=a[j+1]+spring(a[j],a[j+2],count)*clamp(1.44+a[j+1]*1.57,0,1)
   b.needsUpdate=true
  }
  seat.geometry.computeVertexNormals()
  for(let [i,o] of target.children.entries()){
   const a=landbase[i],b=o.geometry.attributes.position
   for(let j=0;j<a.length;j+=3)b.array[j+1]=a[j+1]*.45+floor(g.cx+a[j],g.cz+a[j+2])+.033
   b.needsUpdate=true
  }
  target.position.set(g.cx,0,g.cz);next.visible=g.move>0&&!menu
  if(next.visible){next.position.set(g.nx,.057,g.nz);next.scale.setScalar(.23+.35*g.move)}
  royal.position.set(g.cx,1.05,g.cz);royal.intensity=menu?1.39:2.55
  for(let j=0;j<2;j++){
   const p=g.pads[j],[o,c,h]=pads[j]
   const near=actors.some(q=>!q.out&&!q.wait&&Math.abs(q.x-p.x)<1.02&&q.z<p.z+.47&&q.z>p.z-2.55&&q.y<p.y+.046)
   const b=menu?.18:p.w===0?-.82:-.46+min(1,p.w)*.27+p.y+floor(p.x,p.z)
   // An actor behind the pop-up must remain visible, even at the low end of the camera orbit.
   if(!o.userData.own){for(const node of [...o.children,...c.children]){node.material=node.material.clone();node.material.transparent=true}o.userData.own=true}
   for(const node of [...o.children,...c.children]){
    node.material.opacity+=((!menu&&near&&p.y>.08?.16:1)-node.material.opacity)*smooth
    node.material.depthWrite=node.material.opacity>.88
   }
   o.scale.setScalar(menu?.93:.88)
   o.visible=c.visible=menu||p.w>0
   o.position.set(p.x,b,p.z);o.rotation.x=p.y*.065+(menu?.64:0);o.rotation.z=menu?-.29*(j?1:-1):sin(now*29)*.11*p.w
   c.position.set(p.x,-.14,p.z);c.scale.y=max(.01,b)
   h.position.set(p.x,b+.27,p.z);h.material.opacity=.6*p.w*(.69+.31*sin(now*24))
  }
  while(players.length<count)players.push(avatar(players.length))
  const lead=actors[g.king]
  const top=lead&&!lead.out&&!lead.wait?lead:null
  const under=Math.max(0,...g.pads.map(q=>length(q.x-g.cx,q.z-g.cz)<1.12?q.y:0))
  const crownPos=new V(top?top.x:g.cx,top?1.35+top.y+floor(top.x,top.z):.56+under,top?top.z:g.cz)
  if(menu)crownPos.set(0,(award?1.19:1.11)+.034*sin(now*3),0)
  crown.position.lerp(crownPos,menu?1:smooth*.76);crown.rotation.set(.053*sin(now*3),now*.72,-.13+.06*sin(now*2))
  crown.scale.setScalar(menu?.73:top?.81:1.04);glimmer.material.opacity+=(.27-glimmer.material.opacity)*smooth
  for(const [i,v] of players.entries()){
   const p=actors[i],{o,a,dye,feet,trail}=v
   o.visible=!!(p&&!p.off&&!p.out&&(!p.wait||p.wait>1.03))
   feet.forEach(f=>f.visible=o.visible&&!p.wait&&!audit);trail.visible=o.visible&&!menu&&!p?.wait
   if(!o.visible)continue
   const drop=p.wait?clamp((1.42-p.wait)*2.65,0,1):0,ground=floor(clamp(p.x,-4.58,4.58),clamp(p.z,-1.75,2.19))
   const scale=menu?1.19:count>6?1.085:1.19
   const winner=won&&g.king===i
   o.scale.setScalar(scale)
   o.position.set(p.x,ground+.007+p.y-2.78*drop*drop+(winner&&!award?.16*abs(sin(now*5)):0),p.z+drop)
   o.rotation.set(drop*3.4,menu?.13+.15*sin(now*1.36):winner?0:p.angle,p.stun*1.77*sin(i*3+1),'YXZ')
   if(audit!==undefined)o.rotation.set(0,audit,0)
   dye.color.set(colors[(i+(p.skin||0))%10]);dye.emissive.copy(dye.color)
   v.outline.visible=i===me&&!menu&&audit===undefined;v.outline.material.color.copy(dye.color)
   const ring=trail.children[0].geometry.attributes.position
   for(let j=0;j<v.baked.length;j+=3){
    let x=v.baked[j]*(i===me?1.4:1.23),z=v.baked[j+2]*(i===me?1.4:1.23)
    const xx=clamp(p.x+x,-4.59,4.59),zz=clamp(p.z+z,-1.84,2.24)
    ring.setXYZ(j/3,xx,.058+floor(xx,zz)+v.baked[j+1],zz)
   }
   ring.needsUpdate=true;trail.children[0].frustumCulled=false
   const c=cos(o.rotation.y),s=sin(o.rotation.y)
   const near=actors.some(q=>q!==p&&!q.wait&&!q.out&&!q.off&&abs(q.y-p.y)<.46&&(q.x-p.x)*s+(q.z-p.z)*c>.26&&length(q.x-p.x,q.z-p.z)<.84)
   v.reach+=((near?1:0)-v.reach)*smooth
   const footing=(x,z)=>clamp((floor(p.x+(x*c+z*s)*scale,p.z+(z*c-x*s)*scale)-ground)/scale,-.03,.095)
   pose(a,p,now,i,menu,winner,audit!==undefined,footing,v.reach)
   o.updateMatrixWorld(true)
   for(let k=0;k<2;k++){
    const b=a.j[k?'stopa_L':'stopa_P'],pt=new V(0,-.074,.039).applyMatrix4(b.matrixWorld)
    sofa.worldToLocal(pt);let y=floor(pt.x,pt.z)
    feet[k].position.set(pt.x,y+.026,pt.z)
    feet[k].material.opacity=clamp(.68-abs(pt.y-y)*3,0,.72)
   }
  }
  for(const f of plumes){
   if(f.life<=0)continue
   f.life-=dt;f.o.position.addScaledVector(f.v,dt);f.v.multiplyScalar(exp(-1.91*dt));f.v.y-=dt*7
   f.o.rotation.x+=dt*4;f.o.rotation.y+=dt*5.2;f.o.rotation.z+=dt*sin(now*7)*4
   f.o.scale.set(f.size*(1.12+.44*sin(17*f.size)),f.size,f.size*(.78+.22*sin(29*f.size))).multiplyScalar(clamp(f.life*2,0,1));f.o.visible=f.o.position.y>-.11&&f.life>0
  }
  for(let k=waves.length-1;k>=0;k--){
   let f=waves[k];f.t+=dt;f.o.scale.setScalar(1+12*f.t);f.o.children[0].material.opacity=max(0,1-f.t*2.65)
   if(f.t>.4){f.o.removeFromParent();f.o.children[0].material.dispose();waves.splice(k,1)}
  }
  let u=menu?1:intro**2*(3-2*intro)
  const ar=w/h,zoom=clamp(1.68/ar,.76,1.21),sceneWidth=12.69+(count>6?.37:0)
  const dist=max((portrait?10.12:sceneWidth)/(ar*.625),10.87)
  const cameraX=(g.cx*.125+focus.x*(portrait?.166:.064)+.18*sin(now*.53))
  const wide=new V(cameraX,dist*(portrait?.70:.585)+shake*sin(now*97),dist*(portrait?.708:.81))
  const aim=new V(cameraX*.72,.43+.05*sin(now*.75)+.48*4*u*(1-u),.18)
  const near=new V(1.11*sin(now*.41)+.55,1.39+.13*cos(now*.68),portrait?5.74:5.43)
  camera.position.copy(wide).lerp(near,u);camera.position.z+=.69*sin(u*PI)
  aim.lerp(new V(0,portrait?.82:.716,0),u)
  if(audit!==undefined){camera.position.set(0,.655,2.87);aim.set(0,.55,0)}
  if(award){
   // Anchor the winner in a live piece of the room beside the score sheet.
   const rect=document.getElementById('spot').getBoundingClientRect()
   const D=2.61*h/Math.max(1,Math.min(rect.height,rect.width*1.3))
   aim.set(0,.635,0)
   camera.position.set(.13*D+.085*sin(now),.635+.108*D,D)
   camera.setViewOffset(w,h,w/2-rect.x-rect.width*.5,h/2-rect.y-rect.height*.5,w,h)
  }else if(camera.view?.enabled)camera.clearViewOffset()
  camera.lookAt(aim)
  camera.updateMatrixWorld(true)
  for(let i=0;i<count;i++){
   const p=actors[i],o=players[i].o
   const screen=new V(0,i===g.king?1.59:1.08,0).applyMatrix4(o.matrixWorld).project(camera)
   mark(i,(screen.x+1)*w/2,(1-screen.y)*h/2,o.visible)
  }
  r.render(scene,camera)
 }
 return {render,trigger,r}
}

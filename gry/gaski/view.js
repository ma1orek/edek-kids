import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import {clamp,target,route,air,course,ballX,goalFor,missing} from './flock.js'
const {sin,cos,PI,abs}=Math, V=T.Vector3,mod=(a,b)=>(a%b+b)%b,wrap=a=>mod(a+PI,PI*2)-PI
function add(g,o,x=0,y=0,z=0){g.add(o);o.position.set(x,y,z);return o}
const group=(g,...p)=>add(g,new T.Group(),...p)
const point=(p,to,w)=>p.lerp(to,w)
function noiseTexture(){
 const n=128,k=new Uint8Array(n*n*4)
 for(let i=0;i<k.length;i+=4){const c=200+Math.random()*54;k.set([c,c,c,255],i)}
 const t=new T.DataTexture(k,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true
 return t
}
function skyMap(){
 const w=256,h=128,k=new Uint16Array(w*h*4)
 for(let i=0;i<h;i++)for(let j=0;j<w;j++){
  const a=i/h,b=j/w
  const glint=(Math.exp(-((b-.68)**2/.002+(a-.68)**2/.006))*6+Math.exp(-((b-.23)**2/.001+(a-.63)**2/.018))*4)
  const c=a>.5?[.92-(a-.5)*1.25,1.08-(a-.5)*.8,1.19]:[.44,.32,.26]
  k.set([...c.map(v=>v+glint),1].map(T.DataUtils.toHalfFloat),4*(i*w+j))
 }
 const t=new T.DataTexture(k,w,h,T.RGBAFormat,T.HalfFloatType);t.mapping=T.EquirectangularReflectionMapping;t.needsUpdate=true;return t
}
function spotTexture(){
 const k=new Uint8Array(64*64*4)
 for(let y=0;y<64;y++)for(let x=0;x<64;x++)k.set([255,255,255,Math.round(255*Math.max(0,1-((x-32)**2+(y-32)**2)/1024)**2)],4*(64*y+x))
 const t=new T.DataTexture(k,64,64);t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
}
export async function makeView(canvas){
 const mobile=matchMedia('(pointer:coarse)').matches
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.98
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.05,89)
 scene.environment=skyMap();scene.environmentIntensity=.31
 scene.background=new T.Color(0xffe6c1);scene.fog=new T.FogExp2(0xffe4c9,.027)
 const sky=add(scene,new T.HemisphereLight(0xfffaff,0xffdebc,.92))
 const sun=add(scene,new T.DirectionalLight(0xffedcd,2.52),6,9,-3)
 add(scene,sun.target);sun.castShadow=true
 const shadow=sun.shadow;shadow.mapSize.setScalar(mobile?1024:2048)
 Object.assign(shadow.camera,{left:-10,right:10,top:11,bottom:-11,near:.25,far:41})
 shadow.normalBias=.021;shadow.bias=-.00023;shadow.radius=2
 const fill=add(scene,new T.DirectionalLight(0xc3eeff,.73),-6,5,4)
 let portrait=false,ratio
 function resize(){
  ratio=innerWidth/innerHeight;portrait=ratio<.87;camera.aspect=ratio
  r.setPixelRatio(Math.min(devicePixelRatio,mobile?1.65:1.55,Math.sqrt(2350000/(innerWidth*innerHeight))))
  r.setSize(innerWidth,innerHeight,false);camera.updateProjectionMatrix()
 }
 resize();addEventListener('resize',resize)
 const loader=new GLTFLoader()
 const [{scene:lib},{scene:robot},ik]=await Promise.all([loader.loadAsync('maj.glb'),loader.loadAsync('edek.glb'),fetch('ik.json').then(res=>res.json())])
 const {scene:action}=await loader.loadAsync('akcja.glb')
 lib.add(action)
 const grain=noiseTexture(),spot=spotTexture(),time={value:0}
 const converted=new Set()
 lib.traverse(o=>{
  if(!o.isMesh)return
  o.castShadow=true;o.receiveShadow=true
  const m=o.material
  if(converted.has(m))return
  converted.add(m);m.side=T.FrontSide
  if(m.map){m.roughness=.29;m.metalness=.21;return}
  if(m.name==='Plume'){m.roughness=1;m.metalness=0;m.envMapIntensity=.08}
  if(m.name==='Stone')m.color.set(0xf5eddf)
  const water=m.name==='Canal',wood=m.name==='Timber',plume=m.name==='Plume'
  m.customProgramCacheKey=()=>m.name
  m.onBeforeCompile=shader=>{
   shader.uniforms.uNoise={value:grain};shader.uniforms.uTime=time
   shader.vertexShader='varying vec3 vLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vLocal=position;')
   shader.fragmentShader='varying vec3 vLocal; uniform sampler2D uNoise; uniform float uTime;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 gUV=vLocal.xz+vLocal.y*vec2(.31,.77);
    float fibres=texture2D(uNoise,gUV*vec2(${wood?'.23,2.8':plume?'4.,1.4':'1.4,1.4'})).r-.885;
    float pat=texture2D(uNoise,gUV*.044).r-.885;
     ${plume?'diffuseColor.rgb*=.971+.024*sin(gUV.y*340.)+.024*sin(gUV.x*342.);':''}
    diffuseColor.rgb*=1.0+fibres*${plume?'.64':wood?'1.22':'.62'}+pat*.45;
    ${water?'diffuseColor.rgb+=vec3(.16,.27,.25)*smoothstep(.88,.965,texture2D(uNoise,gUV*vec2(.022,.18)+uTime*.019).r);':''}`)
  }
 })
 const copy=(id,g,...p)=>{const a=lib.getObjectByName(id);if(!a)throw Error('Missing '+id);return add(g,a.clone(),...p)}
 function tint(obj,color,emit=0){
  obj.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color.set(color);o.material.emissive.set(color);o.material.emissiveIntensity=emit}})
 }
 const spotGeo=new T.PlaneGeometry(1,1),shade=new T.MeshBasicMaterial({map:spot,color:0x261d1d,transparent:true,opacity:.68,depthWrite:false})
 function blob(g,w,d){const a=add(g,new T.Mesh(spotGeo,shade),0,.021,0);a.scale.set(w,d,1);a.rotation.x=-PI/2;return a}
 const ringGeo=new T.RingGeometry(.92,1,48)
 function ring(g,c){const a=add(g,new T.Mesh(ringGeo,new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,side:T.DoubleSide})),0,.034,0);a.rotation.x=-PI/2;return a}
 const actors=group(scene),cast=[],joints=[]
 robot.traverse(o=>{
  if(o.isMesh){o.castShadow=true;o.receiveShadow=true
   if(o.material.name==='edek_helm')o.material.side=T.FrontSide
   if(['edek_led','edek_belka'].includes(o.material.name)){o.material.emissive.setRGB(.006,.69,1.48);o.material.emissiveIntensity=1.19;o.material.toneMapped=false}
  }
  if(ik.idle[o.name])joints.push([o,o.name])
 })
 const tmp=new T.Quaternion(),tt=new V()
 const rig=Object.fromEntries(joints.map(([obj,key])=>[key,obj]))
 function pose(phase,v,call,stop,t,up=0,land=0){
  const n=mod(phase*32,32),a=ik.walk[Math.floor(n)],b=ik.walk[(Math.floor(n)+1)%32]
  for(const [o,key] of joints){
   const blend=(p,w)=>{o.position.lerp(tt.fromArray(p),w);o.quaternion.slerp(tmp.fromArray(p,3),w)}
   blend(a[key],1);blend(b[key],n%1);blend(ik.idle[key],1-v);blend(ik.call[key],call);blend(ik.stop[key],stop)
   if(key==='e_glowa'){o.rotateY(.24*sin(1.43*t)*(1-v*.7));o.rotateX(.08*sin(2.4*t))}
   if(key==='e_tulow'){o.rotateZ(.029*sin(t*2.7));o.rotateX(.13*land+.07*up)}
  }
  if(up>0||land>0){
   const lowest=()=>Math.min(rig.e_stopa_L.getWorldPosition(tt).y,rig.e_stopa_P.getWorldPosition(tt).y)
   const start=lowest()
   for(const side of ['L','P']){
    const bend=(side==='L'?.39:.255)*up+.235*land
    rig['e_udo_'+side].rotateX(-bend)
    rig['e_kolano_'+side].rotateX(1.97*bend)
    rig['e_stopa_'+side].rotateX(-.97*bend)
   }
   if(land>0)rig.e_biodra.position.y+=(start-lowest())/1.69
  }
 }
 for(let i=0;i<10;i++){
  const root=group(actors),spin=group(root),body=group(spin),chick=i>=5
  const a={root,spin,body,vel:0,walk:0,wave:0,stop:0,turn:0,mark:ring(root,0x1afceb),pulse:ring(root,0xffe266)}
  cast.push(a)
  if(i===0){add(body,robot);body.scale.setScalar(1.69);blob(root,1.43,1.06);continue}
  body.scale.setScalar(chick?.68:1.18);blob(root,chick?.8:1.27,chick?.87:1.51)
  a.plum=group(body);a.hen=copy('hen',a.plum);a.head=group(a.plum,0,.423,.157)
  a.neck=copy('head',a.head);a.eyes=copy('eyes',a.head,0,.364,0);a.bill=copy('bill',a.head,0,.275,.257)
  a.wings=[-1,1].map(s=>{const wing=copy('wing',a.plum,s*.19,.316,.082);wing.scale.x=s;return wing})
  a.feet=[-1,1].map(s=>copy('boot',body,s*.115,0,.013))
  if(chick){
   for(const p of [a.hen,a.neck,...a.wings])tint(p,0xffdc4d,.04)
   a.head.scale.setScalar(1.05);a.head.position.y=.325
  }else{
   const scarf=copy('silk'+(i-1),a.head,0,.075,.016);scarf.material=scarf.material.clone();scarf.material.onBeforeCompile=a.hen.material.onBeforeCompile;scarf.material.customProgramCacheKey=()=> 'woven';scarf.material.roughness=1;scarf.material.envMapIntensity=0;scarf.material.color.multiplyScalar(.81)
   a.hat=copy(['bloom','beret','bow','bloom'][i-1],a.head,0,.492,.088)
   a.hat.rotation.z=i===2?-.21:.38;a.hat.rotation.x=i===2?.07:.69
   a.crown=copy('crown',a.head,0,.476,.093)
   if(i===3)tint(a.hen,0xffdfae)
   if(i===4){a.hat.scale.setScalar(.85);a.head.scale.y=.94}
  }
 }
 const arrow=copy('guide',scene);tint(arrow,0xff8a21,.7)
 const halo=ring(scene,0xffbe15)
 const petals=Array.from({length:mobile?40:76},()=>copy('petal',scene))
 const street=group(scene),obstacles=group(scene)
 let balls=[],coins=[],bugs=[],path
 const sparks=Array.from({length:14},(_,j)=>{const a=copy('petal',scene);tint(a,[0xffb200,0x24b7da,0xfa2663,0xffeee0][j%4],.51);a.scale.set(2.5,2.1,2.4);return a})
 function decorate(g){
  obstacles.clear();balls=[];coins=[];bugs=[]
  if(g){
   path=course(g)
   for(const p of path.pots){copy('pot',obstacles,p.x,0,-p.s);blob(obstacles,1.35,1.19).position.set(p.x,.02,-p.s)}
   for(const q of path.balls){
    const a=copy('balloon',obstacles),shadow=blob(obstacles,1.36,1.05);balls.push({a,shadow,q})
   }
   for(const q of path.feathers){const a=copy('plumeCoin',obstacles,q.x,.4,-q.s);a.scale.setScalar(.87);coins.push({a,q})}
  }
  for(let i=0;i<(mobile?4:8);i++){
   const a=group(obstacles),wings=[copy('flutter',a),copy('flutter',a)]
   wings[1].scale.x=-1;a.scale.setScalar(.92+(i%3)*.14);bugs.push({a,wings})
  }
 }
 function drift(g,L,m,t){
  for(const a of obstacles.children)a.visible=Math.abs(-a.position.z-L.s)<16
  for(const {a,shadow,q} of balls){
   const x=ballX(q,t)
   a.position.set(x,.49+Math.abs(sin(t*6+q.s))*.068,-q.s);a.rotation.set(.47,.35,-x*2.06)
   shadow.position.set(x,.028,-q.s)
  }
  for(const [j,{a,q}] of coins.entries()){
   a.visible=!(g.plumes&(1<<j))&&Math.abs(q.s-L.s)<14
   if(a.visible){a.position.y=(q.high?1.32:.48)+.095*sin(4*t+j);a.rotation.y=.83*sin(3.2*t+j);a.rotation.z=.12*cos(t*4+j)}
  }
  for(const [j,{a,wings}] of bugs.entries()){
   const d=j%2?1:-1
   const z=m?j*.84-.71:mod(j*6.37-L.s+t*.35,21)-4
   a.visible=true;a.position.set(d*(2.94+.74*sin(t*1.35+j*6.7)),1.18+.31*cos(j*2.5+t*2.1),-L.s-z)
   a.rotation.set(.9+.16*sin(j+t),.6*sin(j+t),t*.6+j*2)
   wings[0].rotation.z=.15+.94*Math.abs(sin(t*12+j));wings[1].rotation.z=-wings[0].rotation.z
  }
  for(const [j,a] of sparks.entries()){
   const age=g?(g.done?mod(t+j*.11,1):g.t-g.at):2
   a.visible=age<.7&&['plume','hop','found','flower','bonk','clear','end'].includes(g?.event)
   if(!a.visible)continue
   const p=g.p[g.actor||0]||L,z=j*2.4,r=age*(1.9+j%3*.45)
   a.position.set(p.x+sin(z)*r,.63+age*(5.2+j%3*.85-age*9.3),-p.s+cos(z)*r)
   a.rotation.set(age*9+z,j,age*14)
  }
 }
 let cars=[],lamps=[],flowers=[],map=[],boats=[],session='',aim=new V(),cam=new V(),menu=true,stage=0
 function city(layout,level){
  for(const a of street.children)if(a.userData.veil||a.name==='light'||a.name==='skiff'&&a.scale.x===.71)a.material.dispose()
  street.clear();cars=[];lamps=[];flowers=[];boats=[];map=layout;stage=level
  const end=map.at(-1).s
  const night=level===2
  scene.fog.color.set(night?0xe2a9bf:level?0xc1e4dc:0xffe5cb)
  scene.background.copy(scene.fog.color);sun.color.set(night?0xffba70:0xffedcf);sun.intensity=night?2.16:2.55;sky.color.set(night?0xe3cdff:0xf0faff)
  const road=y=>map.some(o=>(o.kind==='bridge'||o.kind==='cross')&&Math.abs(o.s-y)<3.05)
  for(let y=-7.5;y<end+9;y+=3){
   if(road(y))continue
   const slab=copy('walkway',street,0,0,-y);slab.castShadow=false
   if(!portrait){
    for(const d of [-1,1]){
     const verge=copy('walkway',street,11.63*d,-.109,-y)
     verge.castShadow=false
     const shrub=copy('shrub',street,d*6.37,0,-y)
     shrub.rotation.y=d*1.57;shrub.scale.set(1.05,1+(y+9)%4*.3,1.31)
    }
   }
   if((y+1.5)%6===0){const dust=copy('gravel',street,0,.002,-y);dust.castShadow=false;dust.rotation.y=y%2>.01?PI:0}
   for(const d of [-1,1]){
    let j=Math.floor((y+7.5)/3)+(d>0?1:0)+level
    const mk=(name,x,z,r=1)=>{const a=copy(name,street,d*x,0,-(y+z));a.rotation.y=-PI/2*d;a.scale.setScalar(r);return a}
    if(j%2===0&&!road(y+1.6)&&!road(y-1.6))mk('shop'+((Math.floor(j/2)+(d>0?2:0))%4),8.43,0,.997)
    if((j+level)%5===3)mk('kiosk',4.72,0)
    else if(j%3!==2)mk('tree'+(j%3===0?0:1+level%2),4.56,0,.93+.05*(j%5))
    else mk('bench',4.24,0)
    if(j%3===0)mk('lamp',3.65,1.04)
    if(j%3!==2&&(j+level)%5!==3)mk(j%5===1?'shrub':'garden',3.96,-.21)
    if(j%2===1&&j%3===2)mk('shrub',5.49,.14)
    if(j%4!==2)mk('fence',5.22,0)
   }
  }
  for(const d of [-1,1])for(let i=0;i<6;i++)copy('shop'+(i%4),street,d*(i*6+2.9),0,-end-9)
  for(const [i,o] of map.entries()){
   if(o.kind==='cross'){
    copy('road',street,0,0,-o.s)
    for(const d of [-1,1]){
     const x=d*2.29,z=3.38-o.s
     copy('signal',street,x,0,z)
     const red=copy('light',street,x,2.1,z+.216),green=copy('light',street,x,1.667,z+.216)
     tint(red,0xff2e2e,1.3);tint(green,0x20ff87,1.3);lamps.push({red,green,i})
     const car=copy(d===1?'taxi':level===1?'sedan':'van',street,0,.015,-o.s+d*1.45)
     const bb=new T.Box3().setFromObject(car),size=bb.getSize(new V())
     car.scale.setScalar(3.77/Math.max(size.x,size.z))
     car.rotation.y=PI/2*d
     car.position.y=-bb.min.y*car.scale.x+.018
     cars.push({i,d,car})
     for(let k=0;k<4;k++){
      const a=copy('shop'+((k+i)%4),street,d*(10+k*6),0,-o.s-5.3)
      a.scale.setScalar(.98)
     }
    }
   }else if(o.kind==='bridge'){
    copy('water',street,0,0,-o.s);copy('bridge',street,o.x,0,-o.s)
    for(const d of [-1,1]){const x=o.x+d*(d===1?3.46:4.29),a=copy('skiff',street,x,-.36,-o.s-.47*d);a.rotation.y=d*.39;if(d<0){a.scale.setScalar(.71);a.rotation.y+=1.17;tint(a,0x6bb3ff)}boats.push({a,x})}
   }else if(o.kind==='finish'){copy('gate',street,0,0,-o.s)}
   else if(i>0||level>0)copy(level===2||i===2?'float':'garland',street,0,0,-o.s-1.5)
   if(o.flower){
    const a=copy('bloom',street,o.flower,.45,5.15-o.s);a.scale.setScalar(3.24);a.rotation.x=1.16;flowers.push({a,i})
   }
  }
  for(const a of street.children){
   const far=lib.getObjectByName(a.name+'Far')
   if(far&&a.geometry&&!['walkway','bridge','road','water'].includes(a.name)){a.userData.near=a.geometry;a.userData.far=far.geometry}
   if(['garland','float','gate'].includes(a.name)){
    const sh=a.material,ma=sh.clone()
    ma.onBeforeCompile=sh.onBeforeCompile;ma.customProgramCacheKey=sh.customProgramCacheKey
    ma.transparent=true;a.material=ma;a.userData.veil=true
   }
  }
 }
 function floor(x,s){
  for(const a of map)if(a.kind==='bridge'&&abs(a.s-s)<3&&abs(a.x-x)<1.2)return .29*cos((s-a.s)*PI/6)
  return 0
 }
 const audit=new URLSearchParams(location.search).get('proof')
 let gameTime=0,fromMenu=false,prevMenu=false
 function render(g,role,level,hat,dt,real){
  const m=!g,t=m?real:g.t,token=m?'m'+level:g.id,reset=token!==session
  if(reset){fromMenu=!m&&prevMenu;prevMenu=m;session=token;decorate(g);city(m?route(level,2):g.layout,m?level:g.level);gameTime=t}
  const blend=reset?1:1-Math.exp(-dt*13)
  gameTime=reset?t:gameTime+(t-gameTime)*blend
  const tm=m?t:gameTime
  time.value=tm
  const L=m?{x:0,s:0}:g.p[0],goal=m?null:target(g)
  const poseMenu=portrait?[[0,0],[-.83,-.53],[.85,-.54],[-.47,-1.48],[.5,-1.48],[0,-1.84]]:[[0,0],[-1.88,-.32],[1.86,-.38],[-1.04,-.78],[1.03,-.83],[-.45,-.58]]
  const extra=m?5:g.p.length, strays=m?[]:missing(g),guideGoal=m?null:goalFor(g,role)
  drift(g,L,m,g?.done?real:tm)
  for(const [i,a] of cast.entries()){
   const lost=!m&&i>=extra&&i<extra+strays.length
   a.root.visible=m?i<=5:i<extra||lost
   if(!a.root.visible)continue
   const p=m?{x:poseMenu[i][0],s:poseMenu[i][1],walk:0}:lost?strays[i-extra]:g.p[i]
   const x=p.x,s=p.s,h=floor(x,s)
   const jump=lost||m?Math.max(0,Math.sin(tm*3+i)-.83)*.57:p.joined?.235*Math.max(0,sin(clamp((t-p.joined)*5.5,0,PI))):0
   const snap=reset||Math.hypot(a.root.position.x-x,a.root.position.z+s)>2.35
   a.root.position.lerp(tt.set(x,h,-s),snap&&!(fromMenu&&t<.4)?1:blend)
   const speed=Math.hypot(p.vx||0,p.vs||0)
   let turn=m?-x*.29+.14*sin(tm*.83+i):lost?-.35*sin(tm*2):speed>.23?Math.atan2(p.vx,-p.vs):snap?PI:a.turn
   if(!m&&!lost&&(g.done||g.gather&&speed<.12))turn=.21*sin(tm+i)
   a.turn+=wrap(turn-a.turn)*(snap&&!(fromMenu&&t<.39)?1:1-Math.exp(-dt*(fromMenu&&t<.39?8.2:11)))
   a.spin.rotation.y=a.turn
   const speedNorm=clamp(speed/2.1,0,1)
   a.vel+=(speedNorm-a.vel)*blend
   a.walk+=((p.walk||0)-a.walk)*(snap?1:blend)
   const v=a.vel,w=a.walk/(i===0? .682:i<5?.67:.41),f=w*2*PI
   a.stop+=((g?.brake?1:0)-a.stop)*blend
   const call=(!m&&i>0&&i<5&&g.event==='found'&&t-g.at<.62)?.84*sin((t-g.at)*PI/.62):p.call>0?Math.sin(PI*(p.call/.94)**1.85):m||lost?Math.max(0,sin(tm*1.72+i*1.3))**8:.0
   a.wave+=(call-a.wave)*blend
   a.mark.visible=!m&&i===role
   a.mark.scale.setScalar(.54+.027*sin(tm*4));a.mark.material.color.set(g?.brake?0xff653e:0x00e2cd)
   a.pulse.visible=!!(p.call>.05&&!m)
   if(a.pulse.visible){a.pulse.scale.setScalar((1-p.call)*(g.boost?2.45:1.88));a.pulse.material.opacity=p.call}
   a.body.position.y=jump+air(p)*1.13+(p.bump>0?.16*Math.abs(sin(p.bump*12)):0)+(g?.done?Math.max(0,sin(real*5+i))*.13:0)
   a.body.rotation.z=p.bump>0?.21*sin(18*p.bump):0
   if(!i){
    const landing=p.cool>0&&p.cool<.67?Math.max(0,Math.sin(PI*clamp((.67-p.cool)/.24,0,1))):0
    pose(w,v,a.wave,Math.max(a.stop,air(p)*.87),tm,air(p),landing);continue
   }
   const tilt=(.043+v*.083)*sin(f)+.017*sin(tm*2+i)
   a.plum.rotation.z=tilt;a.plum.position.y=abs(cos(f))*.034*v+.012*sin(2.4*tm+i)
   a.head.rotation.x=v*.17+.06*sin(tm*2.7+i)+.122*cos(f)*v-a.wave*.49-a.stop*.24
   a.head.rotation.y=sin(tm*1.9+i)*(.28-v*.21)
   a.bill.rotation.x=.07+a.wave*.64
   a.eyes.scale.y=mod(tm+i*.65,3.8)>.12?1:.13
   if(a.hat){const crown=(m?hat:g.hat)&&i===1;a.hat.visible=!crown;a.crown.visible=!!crown}
   for(let j=0;j<2;j++){
    const d=j?1:-1,z=mod(w+j*.5,1)
    a.wings[j].rotation.z=d*(air(p)*1.09+a.wave*1.67+a.stop*.91+.074+.084*sin(tm*6+i)+v*.115*(1+sin(f*2)))
    a.wings[j].rotation.x=-.14+v*.13*cos(f*2)+a.wave*.47
    a.feet[j].position.z=.016+v*(z<.5?.29*(.5-2*z):-.145*cos(z*2*PI-PI))
    a.feet[j].position.x=.117*d+d*.039*v*Math.max(0,-sin(z*2*PI));a.feet[j].rotation.x=-.51*v*Math.max(0,-sin(z*2*PI));a.feet[j].position.y=.098*Math.max(0,-sin(z*2*PI))*v
    a.feet[j].rotation.y=.21*d
   }
  }
  for(const a of lamps){a.red.visible=m||g.k<a.i||g.k===a.i&&!g.green;a.green.visible=!a.red.visible}
  for(const {car,d,i} of cars){
   const approach=!m&&i===g.k&&g.near>0
   const u=approach?g.near:t
   const startX=mod((t-(approach?u:0))*4.3+(d>0?0:12),27)-13.5
   car.position.x=d*(approach?startX+u*clamp((8-startX)/1.94,4.3,11.3):startX)
   car.visible=abs(car.position.x)<15&&(m||g.k<i||g.k===i&&!g.green)
   car.traverse(o=>{if(o.name.startsWith('wheel'))o.rotation.x=u*11})
  }
  for(const {a,i} of flowers){a.visible=!m&&Math.abs(g.layout[i].s-L.s)<17&&!g.layout[i].picked;a.rotation.y=tm*1.72;a.position.y=.49+.105*sin(tm*3.4)}
  for(const {a,x} of boats){a.position.x=x+.37*sin(tm*.83+x);a.position.y=-.31+.035*cos(2*tm+x);a.rotation.z=.058*sin(tm*1.6+x)}
  for(const [j,obj] of petals.entries()){
   obj.position.set(sin(j*2.37)*5.5+sin(tm+j),mod(j*.214-tm*.395,4.7),-L.s+mod(j*3.163+L.s+tm*.56,18)-14)
   obj.rotation.set(j+tm*2.54,j+tm*.9,tm+j)
  }
  arrow.visible=halo.visible=!m&&!g.done&&!g.gather
  if(arrow.visible){
   let y=guideGoal.s,px=guideGoal.x
   if(guideGoal.kind==='bridge'||guideGoal.kind==='cross')y+=(guideGoal.kind==='bridge'?g.line:g.green)?3.83:-3.51
   const p=g.p[role],near=Math.hypot(px-p.x,y-p.s)
   halo.position.set(px,.047+floor(px,y),-y);halo.scale.setScalar(.64+.082*sin(tm*5))
   arrow.position.set(px,.21+floor(px,y)+.048*sin(tm*4),-y)
   arrow.rotation.set(0,0,0)
   if(guideGoal.kind==='chick'||near>4){
    const ang=Math.atan2(px-p.x,-(y-p.s))
    arrow.position.set(p.x+sin(ang)*.89,.12+floor(p.x,p.s),-p.s+cos(ang)*.89)
    arrow.rotation.y=ang+PI;arrow.visible=near>1.5
   }
  }
  const you=m?L:g.p[role]
  const gap=m?0:Math.min(7.5,Math.max(...g.p.map(a=>L.s-a.s)))
  const pull=clamp((gap-2.55)/3,0,1),extraSpace=clamp(gap-5.46,0,2.4)
  const focus=L.s+(you.s-L.s)*(g?.freeWalk&&role?.73:role&&gap>5?.22:.35)-pull*(portrait?1.88:1.6)-extraSpace*.61
  const x=m?0:portrait?clamp(.24*L.x+.18*you.x,-.89,.89):L.x*.21+you.x*(role===0?.12:.49)
  const off=portrait?Math.max(0,.66/ratio-1):0
  let look=m?new V(0,portrait?.87:.833,.36):new V(x,.35,-focus-.64+pull*.12)
  let eye=m?new V(.45*sin(tm*.29),portrait?2.66:1.72,portrait?5.72+off*2.21:5.28+.09*sin(tm*.47)):new V(x+(portrait?.14:.47)+pull*(portrait?.69:1.36),(portrait?8.66:5.77)+off*3.1+pull*2.44+extraSpace*.86,-focus+(portrait?8.61:6.76)+off*3+pull*1.44+extraSpace*.67)
  if(m&&!portrait){eye.z+=1.49;eye.y+=.21}
  if(m&&portrait){eye.z+=.65+Math.max(0,ratio-.48)*2.8;look.y-=.12}
  if(g?.done||g?.gather){look.set(0,.78,-goal.s-1.42);eye.set(1.02,2.52,-goal.s+(portrait?6.24:4.65))}
  if(audit){
   street.visible=false;petals.forEach(a=>a.visible=false);cast.slice(1).forEach(a=>a.root.visible=false)
   cast[0].spin.rotation.y=Number(audit);pose(0,0,0,0,0);look.set(0,.85,0);eye.set(0,.89,2.77);scene.background.set(0x71bde0)
  }
  const k=reset&&!fromMenu?1:1-Math.exp(-dt*(fromMenu&&t<.67?7.46:g?.gather?3.7:6.35))
  cam.lerp(eye,k);aim.lerp(look,k);camera.position.copy(cam);camera.lookAt(aim)
  camera.fov=audit?41:m?(portrait?46:Math.max(36,68.7/ratio)):portrait?46:Math.max(43,55/ratio)
  if(m&&!audit&&!portrait)camera.setViewOffset(innerWidth,innerHeight,-.191*innerWidth,0,innerWidth,innerHeight)
  else if(camera.view?.enabled)camera.clearViewOffset()
  camera.updateProjectionMatrix()
  sun.position.set(6.7,14,-focus+4);sun.target.position.set(0,0,-focus-3)
  for(const a of street.children)if(!['light','bloom'].includes(a.name))a.visible=a.position.z+focus<(m?6:8.5)&&a.position.z+focus>-(m?33:22)&&abs(a.position.x)<(m?18:13)
  for(const a of street.children){
   if(!a.visible)continue
   const gap=-(a.position.z+focus)
   if(a.userData.far){
    const far=gap>(m?7.04:mobile?5.4:7.6)||Math.abs(a.position.x)>9||(mobile&&a.name.startsWith('shop'))
    a.geometry=far?a.userData.far:a.userData.near
   }
   if(a.userData.veil){
    a.material.opacity=m?1:clamp((gap-.6)/1.52,0,1)
    if(a.material.opacity<.01)a.visible=false
   }
  }
  for(const {car,d,i} of cars)if(!m&&(g.k>i||g.k===i&&g.green))car.visible=false
  r.render(scene,camera)
 }
 return {render,info:r.info}
}

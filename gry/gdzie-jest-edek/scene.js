import * as T from './lib/three.module.min.js'
import {GLTFLoader} from './lib/GLTFLoader.js'
import {RoomEnvironment} from './lib/RoomEnvironment.js'
import {layout,world,plane,rng,shipment,el,yaw,R,S,D,U} from './layout.js'
const V=T.Vector3, tmp=new T.Object3D(),q=new T.Quaternion(),m=new T.Matrix4(),pi=Math.PI
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
function material(tone,kind){
 const mat=new T.MeshStandardMaterial({color:tone,roughness:.89,metalness:.015,vertexColors:true,side:T.DoubleSide})
 mat.customProgramCacheKey=()=>kind
 mat.onBeforeCompile=shader=>{
 shader.uniforms.seconds=seconds
 shader.vertexShader='varying vec3 worldP;\n'+shader.vertexShader.replace('#include <project_vertex>',`
 #include <project_vertex>
 vec4 geo=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 geo=instanceMatrix*geo;
 #endif
 worldP=(modelMatrix*geo).xyz;`)
 shader.fragmentShader='varying vec3 worldP; uniform float seconds;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 pos=worldP.xz;
 vec2 p=floor(pos*74.+worldP.y*58.);
 float dust=fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
 diffuseColor.rgb*=.958+.084*dust;
 `+({
 stone:`vec2 xy=pos*vec2(1.63,2.44);xy.x+=mod(floor(xy.y),2.)*.5;
 vec2 st=abs(fract(xy)-.5);float gap=smoothstep(.43,.5,max(st.x,st.y));
 float hue=fract(52.982*fract(dot(floor(xy),vec2(.06711056,.00583715))));
 diffuseColor.rgb*=1.02+(.5-hue)*.15-gap*.23;
 diffuseColor.rgb*=mix(vec3(1.),vec3(.69,.58,.6),smoothstep(.42,.46,abs(fract(pos.y/5.2+.22)-.5)));`,
 lawn:`float stipple=.5+.24*sin(pos.x*3.+sin(pos.y*5.))+.18*sin(pos.y*6.+sin(pos.x*4.));diffuseColor.rgb*=.87+.22*stipple;`,
 sea:`float t=seconds;float waves=sin(pos.x*2.7+sin(pos.y*2.+t)*2.+t)+sin(pos.y*8.-t*1.6)+sin(pos.x*1.2+pos.y*3.+t);
 float lines=smoothstep(2.38,2.76,waves);
 diffuseColor.rgb*=.92+waves*.076;diffuseColor.rgb+=lines*.39;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.243,.342),smoothstep(8.,34.,length(pos))*.82);`,
 oak:`vec2 st=fract(pos*vec2(.476,3.8));diffuseColor.rgb*=1.-.24*smoothstep(.4,.5,max(abs(st.x-.5),abs(st.y-.5)))+.04*sin(pos.y*146.+sin(pos.x*3.));`,
 model:`diffuseColor.rgb*=mix(.58,1.,smoothstep(.0,.67,worldP.y));
 float wood=smoothstep(.04,.18,diffuseColor.r-diffuseColor.g)*(1.-smoothstep(.0,.05,diffuseColor.b));
 float grain=sin(pos.x*46.+worldP.y*86.+sin(pos.y*8.)+2.*sin(pos.x*7.+worldP.y*3.));
 diffuseColor.rgb*=1.+wood*.082*grain;
 float dots=sin(pos.x*195.+worldP.y*143.)*sin(pos.y*187.-worldP.y*152.);
 diffuseColor.rgb*=1.+dots*.023;`
 }[kind]||''))
 }
 return mat
}
const seconds={value:0}
function shadowTexture(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=96
 const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(48,48,1,48,48,48)
 for(let [t,a] of [[0,.76],[.33,.63],[.6,.29],[1,0]])g.addColorStop(t,'rgba(49,25,26,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,96,96)
 return new T.CanvasTexture(canvas)
}
export class Stage{
 constructor(canvas){
  this.canvas=canvas
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})
  if(!gl)throw Error('WebGL2')
  const rd=this.rd=new T.WebGLRenderer({canvas,context:gl,antialias:true})
  rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFShadowMap;rd.shadowMap.autoUpdate=false
  rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.09
  const scene=this.scene=new T.Scene()
  scene.background=new T.Color(0x82c9dc)
  const pm=new T.PMREMGenerator(rd),room=new RoomEnvironment()
  this.env=pm.fromScene(room,.025);scene.environment=this.env.texture;scene.environmentIntensity=.41;room.dispose();pm.dispose()
  const light=this.light=new T.DirectionalLight(0xffe6c1,3.54)
  light.position.set(-17,22,-7);light.castShadow=true
  light.shadow.mapSize.setScalar(innerWidth<680?1024:2048)
  light.shadow.normalBias=.018;light.shadow.bias=-.00032;light.shadow.radius=2
  scene.add(light,new T.HemisphereLight(0xfffaff,0xf6d6c6,.98))
  const edge=new T.DirectionalLight(0xffedc3,.84);edge.position.set(1,2,-5);scene.add(edge)
  this.cam=new T.OrthographicCamera(-1,1,1,-1,.1,180)
  this.mat=material(0xffffff,'model');this.stone=material(0xe1bda0,'stone')
  this.lawn=material(0x9db856,'lawn');this.sea=material(0x1dabb8,'sea');this.sea.roughness=.26;this.sea.metalness=.22
  this.oak=material(0xffffff,'oak')
  this.ao=new T.MeshBasicMaterial({map:shadowTexture(),transparent:true,opacity:.66,depthWrite:false})
  this.planeGeo=new T.PlaneGeometry(1,1).rotateX(-pi/2)
  this.geos={};this.batches=[];this.people=[];this.u=this.v=this.time=0;this.zoom=1
 }
 async load(){
  const gltf=new GLTFLoader()
  const [robo,atlas,poses]=await Promise.all([gltf.loadAsync('Edek.glb'),gltf.loadAsync('Atlas.glb'),fetch('poses.json').then(r=>r.json())])
  atlas.scene.traverse(o=>{if(o.isMesh)this.geos[o.name]=o.geometry})
  this.hero=robo.scene;this.scene.add(this.hero)
  this.hero.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=true;o.receiveShadow=true
   if(o.material.name==='edek_helm')o.material.side=T.FrontSide
   if(o.material.name==='edek_czarny'||o.material.name==='edek_helm')o.material.envMapIntensity=1
  })
  this.pivots=poses.pivots.map(n=>this.hero.getObjectByName(n));this.poses=poses
  this.build(7618,0,0,true)
 }
 build(seed,area,chapter,menu=false){
  this.menu=menu;this.win=false;this.book=false;this.time=0;this.people=[];this.burst=[];this.jobs=[];this.moves=[];this.taps=[]
  const l=this.l=layout(seed,area,chapter,menu),{width:w,height:h,size,target,objects,crowd}=l
  this.scene.background.setHex(0x74aed3);this.hero.position.set(target.x,.012,target.z);this.hero.scale.setScalar(size);this.hero.rotation.y=yaw-.09
  this.light.color.setHex([0xffe5c4,0xffd69a,0xffebce][area])
  const hs=this.light.shadow.camera,extent=w*.61+5
  Object.assign(hs,{left:-extent,right:extent,bottom:-extent,top:extent,near:1,far:91});hs.updateProjectionMatrix()
  this.rd.shadowMap.needsUpdate=true
  for(const b of this.batches){this.scene.remove(b);b.dispose()}this.batches=[]
  let groups=new Map(),rand=rng(seed+1325)
  const put=(key,x,y,z,angle=0,k=1,dy=k,dz=k,mat=this.mat)=>{
   const id=key+mat.id
   if(!groups.has(id))groups.set(id,{key,mat,items:[]})
   const a={x,y,z,angle,k,dy,dz,rz:0,rx:0}
   groups.get(id).items.push(a);return a
  }
  const shade=(x,z,r,d=r,y=.016)=>put('ao',x,y,z,0,r,1,d,this.ao)
  const move=(obj,f)=>{obj.dynamic=true;this.moves.push({obj,f});return obj}
  const job=f=>this.jobs.push(f)
  put('surface',0,-.8,0,0,300,1,300,this.sea)
  put('quay',0,-.12,0,0,w+.3,1,h+.25)
  put('paving',0,0,0,0,w,1,h,area===1?this.lawn:this.stone)
  if(area===2){
   for(let j=0;j<3;j++){
    const x=(j-1)*w*.33
    put('deck',x,-.15,h/2+3.18,0,1.85,4,6.42,this.oak)
    for(let i=0;i<3;i++)put('keg',x+.81,-.96,h/2+i*2+.23,0,.39,1.33,.39)
   }
  }
  // The backdrops have different shorelines and distinct horizons.
  if(area===0){
   for(let j=0;j<2;j++){
    const side=j?1:-1
    put('paving',side*(w/2+6.9),-.11,-2,0,6.1,1,h+11,this.stone)
    put('quay',side*(w/2+6.9),-.18,-2,0,6.25,1,h+11)
    for(let i=0;i<Math.floor((h+9)/4.3);i++){
     let z=-h/2-3+i*4.29
     put('home'+((i+2+3*j)%6),side*(w/2+7.42),-.095,z,-side*1.57,.96)
     if(i%2===0)put('tree'+i%4,side*(w/2+4.99),-.1,z+1.76,0,.81)
    }
    put('deck',side*(w/2+1.9),-.028,.51,0,4,.9,1.81,this.oak)
    for(let k=0;k<4;k++)for(let f of [-1,1])put('keg',side*(w/2+.26+k*1.1),-.77,.51+f*.79,0,.29,1.37,.29)
   }
   put('paving',0,0,-h/2-1.42,0,w,1,3.07,this.stone)
  }
  if(area===1){
   put('paving',0,-.073,-1.5,0,w+10,1,h+9,this.lawn)
   for(let j=0;j<27;j++){
    const a=pi*2*(j+rand()*.45)/27,x=(w/2+4.8)*cos(a),z=(h/2+4.4)*sin(a)-1
    put('hill'+j%3,x,-1.21,z,a,.81+rand()*.56,.75,.93)
    if(z<h*.4)put('tree'+j%5,x*.86,-.05,z*.92,a,1.05+rand()*.37)
   }
   for(let side of [-1,1]){
    let x=side*(w/2+2.42),z=-h*.18
    put('mill',x,-.06,z);const vane=put('sails',x,3.1,z+1.28)
    move(vane,t=>vane.rz=side*.16+t*.92)
   }
  }
  for(let i=0;i<13;i++){
   const x=(i-6)*4.81,z=-h/2-10.7+rand()*2.2
   put('hill'+i%3,x,-.92,z,rand()*3,1.54+rand()*.8,1.71+rand()*.86,1.6)
  }
  // mooring rings and foam
  for(let j=0;j<Math.ceil(w/5);j++){
   const x=-w/2+2.5+5*j
   let f=put('foam',x,-.789,h/2+.36)
   move(f,t=>{f.z=h/2+.34+.084*sin(j+t);f.k=.94+.15*sin(t*.71+j)})
   if(area===1)continue
   put('shore0',x,-.81,h/2+.15,0,1.23)
  }
  for(let j=0;j<(area===2?6:area===0?2:0);j++){
   let x=(j-2.5)*w/6,z=h/2+4.4+rand()*.71
   if(area!==2){x=(j%2?-1:1)*(w/2+1.92);z=-h*.29}
   const o=put(['fishing','tug','sail'][j%3],x,-1.06,z,.06+rand()*.21,.78+rand()*.21)
   move(o,t=>{o.y=-1.05+sin(t*1.5+j)*.076;o.rz=.043*sin(t*1.45+j);o.rx=.053*sin(t*1.9+j)})
   this.taps.push({x,z,r:1.55,o})
  }
  // harbour traffic behind the island and a string of channel markers
  for(let j=0;j<5;j++){
   const k=j*.74+1,z=area===1?h*.5+7.2+j*3:-h*.5-4.9-2.56*j
   let o=put(j%2?'fishing':'sail',0,-1.03,z,pi/2,1.06)
   move(o,t=>{o.x=(((t*k*.31+j*9)%68)-34);o.rx=.035*sin(t*k);o.y=-1.02+.075*sin(t*2+j)})
   const b=put('buoy',w*.55,-1.07,h*(j/5-.48),0,.41)
   move(b,t=>{b.rx=.11*sin(t*1.7+j);b.y=-1.03+.048*cos(t*2+j)})
  }
  if(area===1){
   for(let j=0;j<Math.floor(h/5.2);j++)put('deck',0,.012,(j-Math.floor(h/5.2)*.5)*5.2+4.15,0,w,.41,.83,this.oak)
  }
  for(const {type,x,z,a,scale} of objects){
   if(type==='crane'){
    put('crane',x,0,z);shade(x,z,3.7,2.6)
    const cargo=put('crate',x+1.91,2.66,z),cable=put('cable',x+1.91,4.52,z)
    move(cargo,t=>{cargo.y=2.41+1.07*cos(.81*t);cable.dy=4.21-cargo.y;cargo.angle=.23*sin(1.7*t)})
    cable.dynamic=true
    this.taps.push({x:x+1.91,z,r:1,o:cargo})
   }else if(type==='cargo'){
    for(const box of shipment(x,z))put(box.type,box.x,box.y,box.z,box.a)
    shade(x,z,3.7,3.12)
   }else if(type==='fair'){
    put('base',x,0,z);shade(x,z,5.6,3)
    const wheel=put('wheel',x,3.47,z)
    const seats=Array.from({length:10},(_,i)=>put('seat'+i%4,x,0,z))
    for(const seat of seats)seat.dynamic=true
    move(wheel,t=>{
     wheel.rz=t*.32+wheel.boost
     seats.forEach((seat,i)=>{const a=i*pi/5+wheel.rz
      seat.x=x+cos(a)*2.81;seat.y=3.47+sin(a)*2.81;seat.rz=.036*cos(t*2+i)+.072*sin(a)
     })
    });wheel.boost=0;this.taps.push({x,z,r:2.6,o:wheel})
   }else{
    const o=put(type,x,0,z,a,scale);o.dynamic=true
    if(type==='flags')continue
    let r=type.startsWith('home')?5.5:type==='clock'||type==='tower'?4.3:type==='lamp'?1:type.startsWith('stall')||type==='spring'?3.9:type.startsWith('cafe')||type.startsWith('tree')?2.89:1.85
    shade(x,z,r,r*.89,.024)
    this.taps.push({x,z,r:r*.4,o})
    if(type==='spring'){
     for(let j=0;j<23;j++){
      const d=put('drop',x,2.6,z,0,.54+rand()*.37)
      move(d,t=>{let u=(t*1.06+j*.174)%1
       d.x=x+sin(j*3.88)*u*1.29;d.z=z+cos(j*3.88)*u*1.29;d.y=2.61+u*1.4-u*u*3.57;d.rz=sin(j*3.88)*u})
     }
    }
   }
  }
  for(let j=0;j<(area===1?4:area===2?0:1);j++){
   // Balloons are moored outside the search field.
   const x=(j%2?1:-1)*(w/2+1.62+rand()*1.4),z=h*((j>>1)*.52+rand()*.18-.69)
   const balloon=put('air'+j%4,x,3,z,0,1.27+rand()*.44)
   move(balloon,t=>{balloon.y=3.81+.42*sin(t*.71+j);balloon.rz=.079*cos(t*.81+j);balloon.x=x+.27*sin(t*.49+j)})
  }
  for(const p of crowd){
   const {x,z,kind,scale:k,rot}=p
   let body=put('visitor'+kind,x,0,z,rot,k),arms=['armA','armB'].map(n=>put(n+kind,x,0,z,rot,k)),legs=['legA','legB'].map(n=>put(n,x,0,z,rot,k))
   shade(x,z,.88*k,.72*k,.027)
   const person={x,z,r:.58,o:body,last:-5}
   this.taps.push(person)
   const phase=rand()*6.28,mode=Math.floor(rand()*4)
   const play=kind%4===0
   let ball
   if(play){
    ball=put('drop',x,1,z,0,2.04,.98,2.04)
    // A thrown, bouncing ball follows a parabola, not a sine wave.
    move(ball,t=>{let u=(t*.84+phase)%1;ball.x=x+.446*sin(rot);ball.z=z+.446*cos(rot);ball.y=.127+3.94*u*(1-u);ball.dy=.86+Math.min(1,u*7,(1-u)*7)*.21})
   }
   for(let a of arms)a.dynamic=true
   move(body,t=>{
    const f=t*(1.9+phase*.14)+phase,react=clamp(1-(t-person.last)/1.44,0,1)
    body.angle=rot+.24*sin(f*.52)+react*2.7
    body.y=.006+.022*sin(f*1.91)+react*Math.abs(sin(react*9))*.075
    body.rz=.044*cos(f);body.rx=play?.17*Math.abs(cos((t*.84+phase)*pi)):.034*sin(f)
    for(let i=0;i<2;i++){
     let arm=arms[i],s=i?1:-1
     arm.rx=-(play?.7+.47*sin((t*.84+phase)*2*pi):mode===0?.81+.78*sin(f):mode===1?.52*sin(f)*s:mode===2?1.3+.41*cos(f):.073*sin(f))-.58*react
     if(!i&&kind%3===1)arm.rx=.057*sin(f)
     arm.angle=body.angle;arm.y=.54*(1-cos(arm.rx))*k+body.y
     arm.x=x-.54*sin(arm.rx)*k*sin(body.angle);arm.z=z-.54*sin(arm.rx)*k*cos(body.angle)
    }
   })
  }
  // Walkers on an independent waterfront path with rolling heel and toe contact.
  if(!menu){
   const z=h*.5+.94
   put('deck',0,-.02,z,0,w,2.4,1.77,this.oak)
   for(let j=0;j<Math.ceil(w/2);j++)put('keg',-w*.5+.31+j*2,-.92,z+.74,0,.36,1.24,.36)
   for(let j=0;j<Math.floor(w/4.7);j++){
    const origin=-w*.5+2.44+j*4.7,kind=(j*3+area*2)%12,k=.92
    let body=put('visitor'+kind,origin,0,z,0,k),shadow=shade(origin,z,.87,.61,.013)
    let arms=['armA','armB'].map(a=>put(a+kind,origin,0,z,0,k)),feet=['legA','legB'].map(a=>put(a,origin,0,z,0,k))
    for(const o of [...arms,...feet,shadow])o.dynamic=true
    move(body,t=>{
     let q=(t*(.86+.04*j)+j*.919)%7.8,dir=q<3.9?1:-1,h=q%3.9
     let dx=Math.min(3.47,h)-1.735
     let x=origin+dx*dir,a=dir*1.57*Math.cos(Math.max(0,h-3.47)/.43*pi)
     let step=(h/.72)%1
     body.x=shadow.x=x;body.angle=a;body.y=.011+.026*Math.abs(sin(step*2*pi))
     for(let i=0;i<2;i++){
      let arm=arms[i],foot=feet[i],u=(step+i/2)%1
      arm.angle=foot.angle=a;arm.rx=(!i&&kind%3===1?.06:.53)*sin(2*pi*u);arm.y=body.y+.49*(1-cos(arm.rx))
      arm.x=x-.49*sin(arm.rx)*sin(a);arm.z=z-.49*sin(arm.rx)*cos(a)
      let stride=(u<.5?.18-u*.72:-.18+(u-.5)*.72)
      foot.x=x+stride*sin(a);foot.z=z+stride*cos(a);foot.y=u>.5?.081*sin(2*pi*(u-.5)):0
     }
    })
   }
  }
  shade(target.x,target.z,size*.92,size*.62,.033)
  for(let i=0;i<6;i++){
   let bird=put('gull',0,0,0),a=put('wingA',0,0,0),b=put('wingB',0,0,0)
   a.dynamic=b.dynamic=true
   move(bird,t=>{
    let u=t*.43+i*2.4
    for(const g of [bird,a,b]){
     g.x=cos(u)*3.2+(i%2?1:-1)*(w*.5+4.8);g.z=h*.53+3.2*sin(u);g.y=2.7+sin(u*3)*.51+i*.37;g.angle=-u
    }
    a.rz=sin(t*8+i)*.49;b.rz=-a.rz
   })
  }
  for(const {key,mat,items} of groups.values()){
   const b=new T.InstancedMesh(key==='ao'?this.planeGeo:this.geos[key],mat,items.length)
   b.castShadow=key!=='ao'&&key!=='surface';b.receiveShadow=key!=='ao'
   b.frustumCulled=false;b.name=key;b.items=items;b.dyn=items.some(i=>i.dynamic)
   this.batches.push(b);this.scene.add(b);this.refresh(b)
  }
  this.u=0;this.v=-2.44;this.zoom=1;this.fit();this.zoom=this.W<this.H*.78?1.32:1;this.lastShadow=-1;this.pose(0);this.camera()
 }
 refresh(b){
  let i=0
  for(const a of b.items){
   tmp.position.set(a.x,a.y,a.z);tmp.rotation.set(a.rx,a.angle,a.rz+(a.wiggle||0),'YXZ')
   tmp.scale.set(a.k,a.dy,a.dz);tmp.updateMatrix()
   b.setMatrixAt(i++,tmp.matrix)
  }
  b.instanceMatrix.needsUpdate=true
 }
 pose(t){
  const frames=this.menu?this.poses.intro:this.win?this.poses.hello:this.poses.wait
  const at=this.win?Math.min(39.99,(t-this.won)*18):this.menu?((t*.241+.235)%1)*40:t*.287%1*40
  const a=frames[Math.floor(at)],b=frames[Math.floor(at)+1],f=at%1
  this.pivots.forEach((node,i)=>{
   node.position.fromArray(a[i]).lerp(tmp.position.fromArray(b[i]),f)
   node.quaternion.fromArray(a[i],3).slerp(q.fromArray(b[i],3),f)
  })
 }
 fit(){
  this.W=innerWidth;this.H=innerHeight
  const {W,H,l,rd}=this
  rd.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2350000/(W*H))));rd.setSize(W,H,false)
  this.unit=Math.min(W/(l.width*R+l.height*S+1.9),(H-58)/((l.height*R+l.width*S)*D+7.92))
  this.limit=Math.max(5,Math.min(W,H)*.47/this.unit)
  this.bound()
 }
 bound(){
  const {l}=this
  this.zoom=clamp(this.zoom,.68,this.limit)
  this.u=clamp(this.u,-l.width*.61,l.width*.61)
  this.v=clamp(this.v,-l.height*.62-2,l.height*.59+1)
 }
 camera(){
  let {l,H,W,u,v,zoom,cam}=this
  let scale=this.unit*zoom,ang=el,az=yaw,h=0
  if(this.menu){
   // The book margin is to the left on wide screens. Centre the original figure in the illustration.
   const vertical=W<=H*.97
   const x=vertical?0:W*.232,y=vertical?H*.479:H*.519
   scale=vertical?Math.min(H*.203,W*.393):Math.min(H*.354,W*.26)
   ang=vertical?.182:.239;az=yaw+.056*sin(this.time*.35)
   this.center=new V(l.target.x-x*cos(az)/scale,.82+(y-H*.5)/(scale*cos(ang)),l.target.z+x*sin(az)/scale)
  }else{
   if(this.win){
    const t=clamp((this.time-this.won)/1.16,0,1),k=t*t*(3-2*t)
    u+=(l.tx-u)*k;v+=(l.ty-v)*k;scale+=(Math.min(W*.55,H*.47)/l.size-scale)*k
   }
   const [x,z]=world(u,v)
   this.center=new V(x,h,z)
  }
  if(this.audit){this.center.set(l.target.x,l.size*.54,l.target.z);scale=Math.min(W*.66,H*.81)/l.size;ang=.045;az=this.audit.angle+this.hero.rotation.y}
  this.ppu=scale
  const ww=W/scale*.5,hh=H/scale*.5
  Object.assign(cam,{left:-ww,right:ww,bottom:-hh,top:hh})
  cam.position.set(sin(az)*cos(ang),sin(ang),cos(az)*cos(ang)).multiplyScalar(65).add(this.center)
  cam.lookAt(this.center);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 }
 point(x,z,y=0){
  let v=tmp.position.set(x,y,z).project(this.cam)
  return [(1+v.x)*this.W*.5,(1-v.y)*this.H*.5]
 }
 ground(x,y){return world(this.u+(x-this.W*.5)/this.ppu,this.v+(y-this.H*.5)/this.ppu)}
 hit(x,y,touch){
  const {target,size}=this.l
  const [a,b]=this.point(target.x,target.z,size*.56)
  return ((x-a)/Math.max(touch?22:14,this.ppu*size*.35))**2+((y-b)/Math.max(touch?24:16,this.ppu*size*.6))**2<=1
 }
 prod(x,y){
  let best=1,found
  for(let p of this.taps){
   let [u,v]=this.point(p.x,p.z,p.r*.86),d=Math.hypot(u-x,v-y)/Math.max(14,this.ppu*p.r)
   if(d<best){best=d;found=p}
  }
  if(found){
   found.last=this.time
   if(!this.burst.includes(found))this.burst.push(found)
  }
 }
 winNow(){this.won=this.time;this.win=true}
 draw(dt){
  this.time+=dt;seconds.value=this.time
  this.pose(this.time);if(this.audit){this.pose(0);this.hero.getObjectByName('e_glowa').quaternion.identity();this.hero.getObjectByName('e_szyja').quaternion.identity()}
  for(const {f} of this.moves)f(this.time)
  for(let i=this.burst.length-1;i>=0;i--){
   let p=this.burst[i],u=Math.min(1,(this.time-p.last)/.74)
   p.o.wiggle=.112*Math.sin(3*pi*u)*(1-u)
   if(u===1)this.burst.splice(i,1)
  }
  for(const b of this.batches){b.visible=!this.audit;if(b.dyn)this.refresh(b)}
  this.camera()
  if(this.audit||this.win&&this.time-this.won<2.1||this.time-(this.lastShadow||0)>.145){this.rd.shadowMap.needsUpdate=true;this.lastShadow=this.time}
  this.rd.render(this.scene,this.cam)
 }
}
const {sin,cos}=Math

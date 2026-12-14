import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import {RoomEnvironment} from './RoomEnvironment.js'
import {forces,warp,silhouette} from './soft.js'
import {clamp,extend} from './rules.js'
export const colors=['#ff5984','#3edac1','#a786ff','#ffb52e','#5ab9ff','#f98a59','#f84bd7','#a1ea42','#18ab98','#fdedc6','#5544cc','#eb404c','#6192ed','#683f61','#ffacd3','#fefbff']
export const hex=(code,fallback)=>code?'#'+(code-1).toString(16).padStart(6,'0'):fallback
export const primary=d=>hex(d[8],colors[d[3]])
export const secondary=d=>hex(d[9],['#ffe686','#fff3cc','#ff9ac9','#fe7170','#8c69ff','#fff1d2'][d[3]%6])
const v=(...a)=>new T.Vector3(...a),pi=Math.PI,lin=T.MathUtils.lerp
const matte=(color,roughness=.38,metalness=.01)=>new T.MeshStandardMaterial({color,roughness,metalness})
function mesh(g,m,p,x=0,y=0,z=0){
 const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);return o
}
function lights(scene){
 let sun=new T.DirectionalLight(0xffefd6,2.38)
 sun.position.set(-4.3,5,2.4)
 scene.add(sun,new T.HemisphereLight(0xfff1ff,0xffd2c2,.82))
 let rim=new T.DirectionalLight(0xc5efff,2.1)
 rim.position.set(1,2,-4);scene.add(rim)
 return sun
}
function texShadow(){
 let c=document.createElement('canvas');c.width=c.height=128
 let ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,1,64,64,64)
 for(let [t,a] of [[0,1],[.45,.94],[.68,.64],[.9,.125],[1,0]])g.addColorStop(t,'rgba(61,14,40,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new T.CanvasTexture(c)
}
function skin(){
 const m=matte(0xff5682)
 m.transparent=true;m.side=T.FrontSide;m.forceSinglePass=true
 const accents=m.userData.accents={pattern:{value:0},topping:{value:new T.Color()},coat:{value:0},shapeType:{value:0}}
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,accents)
  s.vertexShader='attribute vec3 rest; attribute float dentDepth; varying float dent; varying vec3 spot;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nspot=rest;dent=dentDepth;')
  s.fragmentShader='uniform int pattern, coat, shapeType; uniform vec3 topping; varying float dent; varying vec3 spot;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float grain=fract(52.982*fract(dot(floor(spot.xy*380.+spot.z*40.),vec2(.06711056,.00583715))));
  float frosted=smoothstep(.35,.8,roughness);
  float shade=smoothstep(-.63,.66,spot.y+.13*spot.x);
  float pour=smoothstep(.09,.55,roughness)*(1.-frosted);
  float swirl=sin(15.*spot.y+3.*sin(4.*spot.x+1.6*spot.z)+4.*spot.z);
  vec3 honey=topping;
  vec3 start=diffuseColor.rgb;
  float band=spot.y+.10*sin(spot.x*5.7+spot.z*2.)+.09*spot.x;
  vec2 grid=spot.xy*3.48+vec2(.13*spot.z,.03*spot.z);
  grid.x+=floor(grid.y)*.5;
  vec2 dotp=fract(grid)-.5;
  float r=length(dotp);
  float mask=0.;
  if(pattern==1) mask=smoothstep(-.4,.74,band);
  if(pattern==2) mask=1.-smoothstep(.164,.186,r);
  if(pattern==3) mask=smoothstep(-.12,.12,sin(17.*band));
  if(pattern==4) mask=smoothstep(.32,.355,band+.031*sin(24.*spot.x))*.96;
  if(pattern==5) mask=1.-smoothstep(.175,.205,r-.055*cos(5.*atan(dotp.x,dotp.y+.00001)));
  if(pattern==6) mask=smoothstep(.08,.31,sin(5.4*spot.y-3.*sin(4.5*spot.x+6.*spot.z)+4.*spot.z));
  if(pattern==7) mask=smoothstep(.25,.55,abs(sin(10.2*spot.x+1.5*sin(6.*spot.y))*cos(10.*spot.y)));
  if(pattern==8) {
   honey=.57+.43*cos(6.28*(band*.74+.15+vec3(.04,.71,.4)));
   mask=.83;
  }
  if(shapeType==12){
   float seed=length(dotp*vec2(1.37,.84));
   start=mix(start,vec3(1.,.79,.28),1.-smoothstep(.098,.121,seed));
   if(spot.y>.78) start=mix(start,vec3(.22,.77,.17),smoothstep(.78,.89,spot.y));
  }
  if(shapeType==10)start=mix(start,vec3(.93,.18,.04),smoothstep(.41,.44,spot.y+.038*sin(12.*spot.x)));
  if(shapeType==8)start=mix(start,honey,smoothstep(.61,.74,length(spot.xy-vec2(0.,.1))));
  diffuseColor.rgb=mix(start,honey,mask);
  diffuseColor.rgb*=mix(vec3(.54,.26,.49),vec3(1.04),shade*.84+.18);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.78,.57),.109*shade*shade+(coat==2?.43:0.)*smoothstep(.35,.75,swirl));
  diffuseColor.rgb*=1.+(grain-.5)*(.055+.65*frosted);
  `).replace('#include <opaque_fragment>',`
  float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
  outgoingLight+=edge*(.62*diffuseColor.rgb+vec3(.26,.13,.09));
  outgoingLight*=mix(1.,.51,edge);
  outgoingLight+=.018*diffuseColor.rgb;
  vec3 spec=reflect(-normalize(vViewPosition),normal);
  float strip=pow(max(0.,dot(spec,normalize(vec3(-.54,.81,.65)))),36.);
  float bounce=pow(max(0.,dot(spec,normalize(vec3(.82,.13,.61)))),22.);
  outgoingLight+=vec3(1.,.85,.78)*(strip*.69+bounce*.33)*(1.-frosted);
  float gleam=pow(max(0.,dot(spec,normalize(vec3(-.72,.47,.77)))),140.);
  float side=pow(max(0.,dot(spec,normalize(vec3(.48,.91,.24)))),66.);
  outgoingLight+=vec3(.98,.94,1.)*(gleam*.9+side*.58)*(1.-frosted);
  outgoingLight+=pow(edge,.55)*vec3(.34,.11,.15)*(1.-frosted);
  if(coat==3){
   float flake=smoothstep(.965,.997,grain);
   outgoingLight+=flake*(.28+1.45*abs(sin(34.*spec.y+grain*21.)))*vec3(1.,.87,.42);
  }
  if(coat==4) outgoingLight+=.28*(.5+.5*cos(vec3(.4,2.,4.)+9.*edge+4.*spec.y))*(.33+.67*shade);
  outgoingLight*=.92+frosted*(grain-.47)*.29;
  float valley=smoothstep(.03,.46,dent);
  float lip=exp(-pow(abs(dent-.115)*12.,2.))*smoothstep(.0,.11,dent);
  outgoingLight*=1.-valley*.57;
  outgoingLight+=vec3(.62,.44,.47)*lip*max(0.,-.75*normal.x+.66*normal.y)*(1.-frosted);
  diffuseColor.a=mix(diffuseColor.a,1.,edge);
  #include <opaque_fragment>`)
 }
 return m
}
export async function makeView(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
 renderer.autoClear=false;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.96
 const scene=new T.Scene(),room=new T.Scene(),logo=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.08,34)
 const flat=new T.OrthographicCamera(-1,1,1,-1,.1,80);flat.position.z=20
 const source=(await new GLTFLoader().loadAsync('studio.glb')).scene
 const get=n=>{let o=source.getObjectByName(n);if(!o)throw Error('Missing '+n);return o}
 const pm=new T.PMREMGenerator(renderer),studio=new RoomEnvironment()
 const env=pm.fromScene(studio,.04, .1,100,{size:128}).texture
 pm.dispose();studio.dispose()
 for(let s of [scene,room,logo]){s.environment=env;s.environmentIntensity=.56}
 const sun=lights(scene);lights(room);lights(logo)
 room.children.forEach(o=>{if(o.isLight)o.intensity*=.29})
 room.environmentIntensity=.17
 room.traverse(o=>{if(o.isLight)o.color.multiply(new T.Color(0xffddb5))})
 sun.castShadow=true;sun.shadow.mapSize.setScalar(innerWidth<680?768:1024)
 Object.assign(sun.shadow.camera,{left:-3.7,right:3.7,bottom:-2.9,top:2.9,near:.1,far:15});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.0002;sun.shadow.normalBias=.006
 room.background=new T.Color(0xffe6c6);room.fog=new T.FogExp2(0xffe2cf,.027)
 const rt=new T.WebGLRenderTarget(440,260,{depthBuffer:true})
 const blurred=new T.WebGLRenderTarget(440,260,{depthBuffer:false})
 const defocus=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,.1,3)
 lens.position.z=1
 const lensMat=new T.ShaderMaterial({
  uniforms:{image:{value:rt.texture},px:{value:new T.Vector2()}},
  vertexShader:'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 coord; uniform sampler2D image;uniform vec2 px;
  void main(){
   vec3 c=vec3(0.);
   for(int i=0;i<16;i++){
    float a=float(i)*2.39996;vec2 p=vec2(cos(a),sin(a))*sqrt(float(i))*.51;
    c+=texture2D(image,coord+p*px).rgb;
   }
   c*=vec3(1.,.945,.94)/16.;
   c*=.98-.5*dot(coord-.5,coord-.5);
   gl_FragColor=vec4(c,1.);
  }`})
 mesh(new T.PlaneGeometry(2,2),lensMat,defocus)
 let backDirty=true
 const robot=get('e_root'),head=get('e_glowa'),neck=get('e_szyja'),torso=get('e_tulow'),arm=get('e_ramie_L'),elbow=get('e_lokiec_L'),wrist=get('e_nadg_L')
 robot.traverse(o=>{if(o.isMesh){
  o.castShadow=true;o.receiveShadow=true
  if(o.material.name==='edek_helm')o.material.side=T.FrontSide
  if(['edek_led','edek_belka'].includes(o.material.name))o.material.emissiveIntensity=2.1
 }})
 robot.scale.setScalar(1.91);robot.position.set(-1.64,.01,-.49);robot.rotation.y=.27
 scene.add(robot)
 const startPose=[head,neck,torso,arm,elbow,wrist].map(o=>[o,o.quaternion.clone()])
 const map=new Map()
 source.traverse(o=>{if(o.isMesh)map.set(o.name,o)})
 for(let [n,o] of map){
  if(n.startsWith('room_')){
   let m=o.material
   if(m.emissiveIntensity>0)m.emissiveIntensity*=.33
   if(m.name==='Sky')m.color.set(0x71b8ed)
   if(m.name==='Cloud')m.color.set(0xffdcad)
   if(m.name==='Glass'){m.opacity=.49;m.depthWrite=false}
   room.add(o);continue
  }
  if(!n.startsWith('bench_'))continue
  scene.add(o);o.receiveShadow=true
  o.castShadow=!n.endsWith('Glass')&&!n.endsWith('Maple')
  if(n.endsWith('Glass')){
   const m=o.material
   m.depthWrite=false;m.side=T.FrontSide;m.opacity=.42;m.color.set(0x97e2e8)
   m.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    float facing=dot(normal,normalize(vViewPosition));
    diffuseColor.a+=.46*pow(1.-abs(facing),1.3);
    outgoingLight+=vec3(.39)*pow(max(0.,dot(normal,normalize(vec3(-.6,.1,.79)))),78.);
    #include <opaque_fragment>`)
  }
  if(n.endsWith('Maple')){
   o.material.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 lumber;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlumber=position;')
    s.fragmentShader='varying vec3 lumber;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float plank=floor((lumber.z+.493)/.645);
    float wave=lumber.z*74.+sin(lumber.x*1.52+plank)*1.35+.44*sin(7.*lumber.x+13.*lumber.z);
    float woodgrain=sin(wave)+.54*sin(wave*2.7)+.42*sin(.36*wave);
    diffuseColor.rgb*=vec3(1.,.91,.81)*(.93+.05*woodgrain+.08*sin(plank*39.));
    float light=sin(2.6*lumber.x+1.66*lumber.z);
    diffuseColor.rgb*=mix(vec3(.54,.48,.62),vec3(1.11,1.06,1.01),smoothstep(-.99,-.48,light));`)
   }
  }
 }
 const geo=n=>map.get(n).geometry
 const shade=texShadow()
 function shadow(x,z,y,w,d,a){
  const o=mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shade,transparent:true,opacity:a,depthWrite:false}),scene,x,y,z)
  o.rotation.x=-pi/2;o.renderOrder=-2;return o
 }
 shadow(0,0,.005,3.54,3.54,.56);shadow(1.89,-.68,.007,2.38,1.08,.56)
 shadow(-2.39,.63,.009,.98,.98,.64)
 shadow(1.86,.68,.007,1.31,1.22,.59)
 const feet=shadow(-1.65,-.48,.006,1.24,.88,.6),under=shadow(0,0,.183,2.45,1.73,.69)
 // Title letters are deformable 3D meshes, rendered in the same lit environment.
 const sign=new T.Group();logo.add(sign)
 const letters=[],sugar=matte(0xfff1df,.29),rim=matte(0x711945,.38)
 for(let i=0;i<7;i++){
  const g=geo('letter'+i),l=new T.Group()
  sign.add(l);l.position.x=[-3.98,-2.74,-1.47,-.02,.37,1.615,2.9][i]
  letters.push(l)
  const m=matte(['#ff4979','#ffad25','#1ccebf','#ff6388','#ad7af7','#ff546e','#f9b425'][i],.17)
  const c=i===3?.025:.398
  mesh(g,m,l,-c,-.5,0)
  mesh(g,sugar,l,-c*1.11,-.57,-.148).scale.set(1.11,1.13,1.33)
  mesh(g,rim,l,-c*1.18,-.651,-.285).scale.set(1.18,1.19,1.6)
  l.position.x+=c
 }
 const main=new T.Group(),toy=new T.Group();scene.add(main);main.add(toy)
 main.position.y=.788
 const shell=skin(),body=mesh(geo('body0').clone(),shell,toy);body.castShadow=true;body.renderOrder=2
 const core=mesh(geo('body0'),matte(0xff6381),toy)
 const fittings=[],ink=matte(0x340e31,.17),glow=matte(0xffffff,.16),rouge=matte(0xff4671,.38)
 const gold=matte(0xffbd30,.22,.33),leaf=matte(0x43cc88,.28),scarlet=matte(0xff2158,.24),accent=matte(0xffe6a5,.25)
 glow.emissive.set(0xffefec);glow.emissiveIntensity=.33
 let front
 function customize(shape,face,addon){
  for(const o of fittings){toy.remove(o);o.geometry.dispose()}
  fittings.length=0
  const spread=[.99,.99,.88,.93,.97,.94,1,.84,.83,.88,1,.91,.89,.92,.99,.99,1,.78,.92,.95][shape]
  const rise=[0,.03,.05,.01,.105,.04,.025,.13,.09,.133,0,.043,.15,.014,.032,.06,.076,.068,.07,.092][shape]
  // Project embroidery onto the curved surface, then keep those coordinates for all gestures.
  function detail(n,m,x,y,z,sx,sy,sz,a=0,mode=0){
   const g=geo(n).clone(),o=mesh(g,m,toy)
   o.renderOrder=4;o.castShadow=mode===2;o.frustumCulled=false
   const pos=g.attributes.position
   pos.setUsage(T.DynamicDrawUsage)
   let ca=Math.cos(a),sa=Math.sin(a)
   const top=front(x,y),slope=clamp((front(x+.013,y)-front(x-.013,y))/.026,-.85,.85)
   for(let i=0;i<pos.count;i++){
    let u=pos.getX(i)*sx,w=pos.getY(i)*sy,h=pos.getZ(i)*sz
    let px=x+ca*u-sa*w,py=y+sa*u+ca*w
    pos.setXYZ(i,px,py,(mode===2?top+slope*(px-x):front(px,py))+z+h)
   }
   o.userData={raw:pos.array.slice(),eye:mode===1,cy:y};fittings.push(o);return o
  }
  const dot=(...a)=>detail('drop',...a)
  const pin=(x,y,z,s,a=0)=>detail('candy',gold,x,y,z,s,s,s,a,2)
  function love(x,y,s,m){
   for(let j of [-1,1]) dot(m,x+.302*s*j,y,.029,.485*s,.827*s,.026,-.68*j)
  }
  if(face!==6){
   for(let s of [-1,1]){
    let x=s*.338*spread,y=.116+rise
    if(face===2||face===1&&s===1)detail('crescent',ink,x,y,.019,.084,.085,.081,s*.08)
    else if(face===3)love(x,y,.132,scarlet)
    else if(face===4)detail('candy',gold,x,y,.034,.104,.104,.098,-s*.2)
    else{
     dot(ink,x,y,.013,.072,.097,.043,0,1)
     dot(glow,x-.022,y+.032,.054,.021,.024,.01,0,1)
     dot(glow,x+.024,y-.024,.053,.011,.011,.008,0,1)
    }
    const bx=s*.512*spread,by=rise-.021
    dot(rouge,bx,by,.01,.097*spread,.051,.022,s*.16)
    for(let i=0;i<2;i++)dot(glow,bx+.024*(i*2-1),by+.007,.033,.007,.018,.006,-.46)
   }
   if(face===5)dot(ink,0,rise+.048,.013,.052,.069,.021)
   else if(face===0||face===1){
    detail('smile',ink,0,rise+.065,.02,1,1,1)
    dot(ink,0,rise+.082,.024,.041,.027,.02)
   }else if(face===2||face===4){
    dot(ink,0,rise+.021,.009,.118,.089,.037)
    dot(rouge,0,rise-.017,.04,.076,.036,.012)
   }else detail('crescent',ink,0,rise+.066,.018,.119,.101,.098,pi)
  }
  for(let s of [-1,1]){
   if(shape===0||shape===1||shape===5){
    const x=[.594,.393,0,0,0,.64][shape],y=[.643,.959,0,0,0,.605][shape]
    dot(rouge,x*s,y,.005,shape===5?.142:.094,shape===1?.218:.138,.019,-s*(shape===1?.245:.4))
   }
   if(shape===17){
    dot(accent,s*.881,.607,.009,.182,.264,.017,-s*.47)
    dot(accent,s*.817,-.246,.009,.174,.122,.017,-s*.37)
   }
   if(shape===14)dot(accent,.516*s,.575,.012,.136,.125,.019)
  }
  let x=-.444*spread,y=.428+rise*.74
  if(addon===1)pin(x,y,.046,.128,.32)
  if(addon===2){
   for(let s of [-1,1])dot(accent,x+s*.126,y+s*.037,.064,.138,.141,.064,.28,2)
   dot(scarlet,x,y,.129,.081,.082,.054,0,2)
  }
  if(addon===3){
   let y=.463+rise*.54
   detail('coronet',gold,0,y,.034,.189,.204,.161,-.1,2)
   dot(scarlet,.009,y+.087,front(0,y)-front(.009,y+.087)+.177,.043,.049,.036,0,2)
  }
  if(addon===4){
   for(let i=0;i<6;i++)dot(glow,x+.117*Math.cos(i*pi/3),y+.116*Math.sin(i*pi/3),.038,.079,.077,.034,0,2)
   dot(gold,x,y,.107,.079,.079,.043,0,2)
  }
  if(addon===5)love(x,y,.19,scarlet)
  if(addon===6){
   for(let s of [-1,1]){
    detail('hoop',gold,s*.338*spread,.116+rise,.041,.188*spread,.179,.172)
    dot(gold,s*.522*spread,.12+rise,.05,.032,.03,.023)
   }
   detail('crescent',gold,0,.098+rise,.038,.137*spread,.106,.1)
  }
  if(addon===7){
   for(let s of [-1,1])dot(leaf,.075*s,.568+rise*.57,.064,.079,.17,.052,-s*1.03,2)
   dot(leaf,0,.465+rise*.57,.056,.031,.113,.034,0,2)
  }
  if(addon===8){
   for(let s of [-1,1]){
    dot(scarlet,x+.087*s,y,.057,.091,.092,.075,0,2)
    dot(leaf,x+.054*s,y+.134,.034,.015,.091,.017,s*.46,2)
   }
   dot(leaf,x+.073,y+.214,.073,.105,.041,.033,.32,2)
  }
 }
 const inside=new T.Group();toy.add(inside)
 const pearls=[],bubbles=[],tmp=v(),basis=new T.Object3D()
 let rand=1295
 const roll=()=>((rand=(rand*16807)%2147483647)/2147483647)
 const gems=new T.InstancedMesh(geo('bead'),matte(0xffffff,.24),164)
 const sparkles=new T.InstancedMesh(geo('candy'),matte(0xffe77e,.22,.33),14)
 for(let i=0;i<164;i++)gems.setColorAt(i,new T.Color(['#ffefbb','#ff91ad','#66f7fa','#ffef66','#ffeefa'][i%5]))
 gems.frustumCulled=sparkles.frustumCulled=false;inside.add(gems,sparkles)
 const dentMap=new Map()
 const currents=Array.from({length:164},()=>({x:0,y:0,u:0,w:0}))
 let lastForce
 let set=[-1],raw,oldSize=0,desired=0,menu=true,time=0,pop=0,anim=0,yaw=0,portrait=false,tall=false,energy=0,thumb=0,dirty=true
 function style(d){
  d=extend(d)
  if(d.every((x,i)=>x===set[i]))return
  const [shape,fill,coat,dye,pattern,face,addon]=d
  if(shape!==set[0]){
   body.geometry.dispose();body.geometry=geo('body'+shape).clone()
   raw=body.geometry.attributes.position.array.slice()
   body.geometry.setAttribute('rest',new T.BufferAttribute(raw,3))
   body.geometry.setAttribute('dentDepth',new T.BufferAttribute(new Float32Array(raw.length/3),1).setUsage(T.DynamicDrawUsage))
   body.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
   core.geometry=geo('body'+shape)
   front=silhouette(core.geometry)
   rand=1295;pearls.length=0;bubbles.length=0
   for(const c of currents)c.x=c.y=c.u=c.w=0
   for(let i=0;i<1800&&pearls.length<164;i++){
    let x=roll()*2.38-1.19,y=roll()*1.81-.56,z=front(x,y)
    if(z<.22||Math.min(front(x-.067,y),front(x+.067,y),front(x,y+.07),front(x,y-.07))<.142)continue
    pearls.push([x*.953,y*.949,z-.103-roll()*.062,.043+.032*roll()])
    bubbles.push([x*.921,y*.936,z-.078,.012+.016*roll()])
   }
   dentMap.clear()
  }
  if(shape!==set[0]||set[5]!==face||set[6]!==addon)customize(shape,face,addon)
  if(shape!==set[0]||fill!==set[1])anim=1
  set=d;dirty=true
  shell.color.set(primary(d));accent.color.set(secondary(d))
  const a=shell.userData.accents
  a.pattern.value=pattern;a.coat.value=coat;a.shapeType.value=shape;a.topping.value.copy(accent.color)
  shell.roughness=fill===1&&coat===0?.31:[.148,.735,.262,.204,.138][coat]
  shell.opacity=(fill===2?.475:fill===1?.976:.766)+(coat===1&&fill!==1?.055:0)
  core.material.color.copy(shell.color).multiplyScalar(.69);core.material.roughness=.46
  core.visible=fill!==1;gems.visible=fill!==1;sparkles.visible=fill===0
  gems.count=Math.min(pearls.length,fill===2?164:38)
 }
 const ray=new T.Raycaster()
 function hit(x,y){
  ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},cam)
  let a=ray.intersectObject(body,false)[0]
  if(!a)return null
  // A second finger can land on a surface already pressed by the first.
  // Interpolate its coordinates in the original triangle, before the squeeze.
  const p=toy.worldToLocal(a.point),attr=body.geometry.attributes
  const indices=[a.face.a,a.face.b,a.face.c]
  const weights=T.Triangle.getBarycoord(p,...indices.map(i=>v().fromBufferAttribute(attr.position,i)),v())
  if(!weights)return null
  p.set(0,0,0)
  indices.forEach((idx,i)=>p.addScaledVector(v().fromBufferAttribute(attr.rest,idx),weights.getComponent(i)))
  if(!Number.isFinite(p.x))return null
  return [p.x,p.y,p.z]
 }
 function plane(x,y){
  ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},cam)
  let p=ray.ray.intersectPlane(new T.Plane(v(0,0,1),-.45),v())
  return p?toy.worldToLocal(p):v()
 }
 function resize(){
  let w=innerWidth,h=innerHeight;portrait=w/h<.94;tall=w/h<.64
  renderer.setPixelRatio(Math.min(1.8,devicePixelRatio,Math.sqrt(1760000/w/h)))
  renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
  rt.setSize(Math.round(540*w/h),540);blurred.setSize(rt.width,rt.height);lensMat.uniforms.px.value.set(1/rt.width,1/rt.height)
  backDirty=true
 }
 addEventListener('resize',resize);resize()
 function frame(dt,phase,points,angle=0,paused=false){
  if(!paused)time+=dt;else dt=0
  menu=phase==='menu';const test=phase==='play',done=phase==='done'
  const active=points.length,free=phase==='free',editor=phase==='make'
  desired=menu?0:test||free?1:.51
  if(!active)thumb=lin(thumb,desired,1-Math.exp(-7*dt))
  if(Math.abs(thumb-desired)<.002)thumb=desired
  let scale=portrait?Math.min(1,cam.aspect*1.94):Math.min(1,cam.aspect*.83)
  let eff=scale*(test?1.03:1)*[1,.822,.88,.90,.98,1,.92,.962,.82,.955,1,.99,.83,.917,.98,.851,1,.827,.875,.837][set[0]]
  let span=portrait?Math.max(3.35,2.60/cam.aspect):3.51-.59*thumb
  let center=menu?1.07:(test?.93:free?.94:.672)
  if(portrait)center=menu?1.1:free?.89:editor?.597:.53
  if(!portrait&&free){span=3.63;center=1.115}
  if(portrait&&free&&cam.aspect>.54){span=Math.max(4.5,span);center=1.175}
  if(portrait&&editor&&innerHeight<680){eff*=.94;center=.682}
  if(!portrait&&innerHeight<570&&editor){eff*=.84;center=.44}
  if(!active&&Math.abs(cam.position.z)>0)center=lin(cam.userData.c??center,center,1-Math.exp(-8*dt))
  if(active)center=cam.userData.c??center
  cam.userData.c=center
  const focus=portrait?0:(menu?-.04:.01),lift=menu?.214:free?.192:.265
  if(Math.abs(span-oldSize)>.009||Math.abs(center-(cam.userData.last??0))>.009){backDirty=true;oldSize=span;cam.userData.last=center}
  const dist=span/(2*Math.tan(pi*cam.fov/360))
  cam.position.set(focus,center+Math.sin(lift)*dist,Math.cos(lift)*dist)
  cam.lookAt(focus,center,0);cam.updateMatrixWorld()
  if(backDirty){
   renderer.setRenderTarget(rt);renderer.clear();renderer.render(room,cam);renderer.setRenderTarget(blurred);renderer.clear()
   renderer.render(defocus,lens);renderer.setRenderTarget(null)
   scene.background=blurred.texture;backDirty=false
  }
  pop=Math.max(0,pop-dt*1.23);anim=Math.max(0,anim-dt*2.7)
  const b=Math.sin(pop*pi),squash=.13*anim*Math.sin(anim*6.28),bounce=.034*Math.sin(time*2.9)*Number(menu&&!active)
  main.scale.set(eff*(1-squash-bounce*.5),eff*(1+squash+bounce),eff)
  main.position.y=.178+main.scale.y*.607
  yaw=lin(yaw,angle,1-Math.exp(-8*dt))
  toy.rotation.y=yaw+(menu?.14*Math.sin(time*1.3):0)

  if(portrait){
   robot.scale.setScalar(menu?1.97:1.86)
   robot.position.set(-1.11,.006,-1.84)
  }else{
   robot.position.set(menu?-1.60:-1.58,.008,-.53);robot.scale.setScalar(menu?1.76:1.70)
  }
  robot.position.y=-.0005-.00002847*robot.scale.y
  feet.position.x=robot.position.x;feet.position.z=robot.position.z
  for(let [o,q] of startPose)o.quaternion.copy(q)
  head.rotateZ(.1*Math.sin(time*1.66)+.2*b);neck.rotateX(.06*Math.sin(time*2.1)+energy*.16)
  head.rotateY(.22*Math.sin(.94*time)+.18*energy);torso.rotateX(.06*energy+.024*Math.sin(time*2))
  arm.rotateX(-.2*Math.sin(time*1.67)-.37*energy-.78*b)
  elbow.rotateX(-.32*b+.19*Math.sin(time*2.2));wrist.rotateZ(.24*Math.sin(time*2.8)+.3*b)
  const visible=new Set()
  for(let [key,p] of points){
   visible.add(key)
   let o=dentMap.get(key)
   if(!o){o={val:[...p.slice(0,3),0,0,0],vel:[0,0,0,0,0,0]};dentMap.set(key,o)}
   o.target=p
  }
  let force=0
  for(let [key,o] of dentMap){
   const on=visible.has(key)
   let speed=on?27:[7.35,5.6,15][set[1]]*(1.34-set[7]*.0055),loss=on?.84:[.61,1.06,.39][set[1]]
   let m=0
   for(let i=3;i<6;i++){
    let goal=on?o.target[i]:0
    for(let d=Math.min(dt,.07);d>0;d-=.008){
     let h=Math.min(d,.008);o.vel[i]+=((goal-o.val[i])*speed*speed-2*loss*speed*o.vel[i])*h;o.val[i]+=h*o.vel[i]
    }
    m+=Math.abs(o.val[i])+Math.abs(o.vel[i])*.08
   }
   if(m<.002&&!on)dentMap.delete(key)
   force+=m
  }
  energy=lin(energy,clamp(force),1-Math.exp(-4*dt))
  const dents=[...dentMap.values()].slice(0,9)
  const F=forces(dents,set,toy.rotation.y)
  lastForce=F
  const moving=dirty||dents.length
  if(moving){
   const g=body.geometry,pos=g.attributes.position
   for(let i=0;i<raw.length;i+=3){
    const depth=warp(raw[i],raw[i+1],raw[i+2],F,tmp)
    pos.setXYZ(i/3,tmp.x,tmp.y,tmp.z);g.attributes.dentDepth.array[i/3]=depth
   }
   pos.needsUpdate=true;g.attributes.dentDepth.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
   core.geometry=g
   const ks=set[1]===2?.67:.819
   core.scale.setScalar(ks);core.position.y=(1-ks)*(.69*F.sy*F.high-.607)
   under.scale.set(eff*F.wide*F.sx,eff*F.deep,1)
   dirty=dents.length>0
  }
  const blink=1-.92*Math.pow(Math.max(Math.cos(time*1.76),0),190)-.075*energy
  for(let o of fittings){
   let {raw,eye,cy}=o.userData
   if(!moving&&(!eye||blink>.9999&&!o.userData.blink))continue
   o.userData.blink=blink<.99999
   const pos=o.geometry.attributes.position
   for(let i=0;i<pos.count;i++){
    const j=i*3,x=raw[j],y=raw[j+1],z=raw[j+2]
    const by=eye?cy+(y-cy)*blink:y
    warp(x,by,eye?z+front(x,by)-front(x,y):z,F,tmp)
    pos.setXYZ(i,tmp.x,tmp.y,tmp.z)
   }
   pos.needsUpdate=true;o.geometry.computeVertexNormals()
  }
  if(gems.visible){
   for(let i=0;i<gems.count;i++){
    let [x,y,z,k]=(set[1]===2?pearls:bubbles)[i]
    const bead=set[1]===2,swim=(bead?.006:.012)*(energy+.25)
    let dx=0,dy=0
    // Filling drifts away from contact, then settles with its own inertia.
    for(const o of F.spots){
     const u=x-o.a,w=y-o.b,t=z-o.c
     const fall=o.p/(1+10*(u*u+w*w+t*t))
     dx+=fall*(u+.21*o.u);dy+=fall*(w+.21*o.w)
    }
    const c=currents[i],spring=bead?125:47,drag=bead?9:10.3
    const off=(1-F.sy)*.08
    dx=clamp(dx*.75+off*x,-.128,.128)
    dy=clamp(dy*.75+(1-F.sx)*.098*y,-.128,.128)
    for(let step=dt;step>0;step-=.016){
     const h=Math.min(.016,step)
     c.u+=((dx-c.x)*spring-c.u*drag)*h;c.x+=c.u*h
     c.w+=((dy-c.y)*spring-c.w*drag)*h;c.y+=c.w*h
    }
    let nx=x+c.x+swim*Math.sin(3*time+i*.93),ny=y+c.y+swim*Math.sin(4*time+i*.53)
    if(front(nx,ny)<k*1.9){nx=x;ny=y}
    let nz=Math.min(front(nx,ny)-k*.81,z)
    warp(nx,ny,nz,F,basis.position)
    const squeeze=clamp(Math.min(F.sy,F.sx),.62,1)
    basis.scale.setScalar(k*(.49+.51*squeeze))
    basis.position.y=Math.max(basis.position.y,-.602+basis.scale.y)
    basis.rotation.z=.54*Math.sin(i+time);basis.updateMatrix();gems.setMatrixAt(i,basis.matrix)
    if(i<14&&sparkles.visible){
     basis.scale.setScalar(.032+.009*Math.sin(i+time*2))
     basis.updateMatrix();sparkles.setMatrixAt(i,basis.matrix)
    }
   }
   gems.instanceMatrix.needsUpdate=true;sparkles.instanceMatrix.needsUpdate=true
  }
  renderer.setClearColor(0xffe3ce,1);renderer.clear();renderer.render(scene,cam)
  if(menu){
   let a=cam.aspect;flat.left=-a;flat.right=a;flat.updateProjectionMatrix()
   let span=Math.min(.238,a*.216)
   sign.scale.setScalar(span);sign.position.set(.03,portrait?.61:.697,0)
   letters.forEach((l,i)=>{l.position.y=.15*Math.cos((i-3)*.84)+.05*Math.sin(time*2+i);l.scale.y=1+.07*Math.sin(time*2.8+i*1.2);l.rotation.z=.066*Math.sin(i*1.63+time*.9);l.rotation.y=.12*Math.sin(i+time)})
   renderer.clearDepth();renderer.render(logo,flat)
  }
 }
 style([0,0,0,0])
 function anchor(pt){
  const p=v()
  warp(pt[0],pt[1],pt[2],lastForce,p)
  toy.localToWorld(p).project(cam)
  return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]
 }
 function photo(){
  // A separate camera photographs the current toy, preserving the game view.
  const scene2=new T.Scene(),lens=new T.PerspectiveCamera(36,1,.1,12)
  lights(scene2);scene2.environment=env;scene2.environmentIntensity=.56
  lens.position.set(0,.676,4.24);lens.lookAt(0,.179,0)
  const size=144,target=new T.WebGLRenderTarget(size,size,{samples:2})
  target.texture.colorSpace=T.SRGBColorSpace
  const pixels=new Uint8Array(size*size*4),yaw=toy.rotation.y
  scene2.add(toy);toy.rotation.y=0
  try{
   renderer.setRenderTarget(target);renderer.setClearColor(0,0);renderer.clear()
   renderer.render(scene2,lens);renderer.readRenderTargetPixels(target,0,0,size,size,pixels)
  }finally{renderer.setRenderTarget(null);target.dispose();main.add(toy);toy.rotation.y=yaw}
  const c=document.createElement('canvas');c.width=c.height=size
  const ctx=c.getContext('2d'),img=ctx.createImageData(size,size)
  for(let i=0;i<size;i++)img.data.set(pixels.subarray(i*size*4,(i+1)*size*4),(size-i-1)*size*4)
  ctx.putImageData(img,0,0)
  return c.toDataURL('image/webp',.94)
 }
 return {frame,style,hit,plane,photo,anchor,cheer(){pop=1},renderer,robot,scene,cam,logo,flat,sign,body,main,center(){const p=toy.localToWorld(v(0,.15,.57)).project(cam);return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]}}
}

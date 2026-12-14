import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import {HDRLoader} from './HDRLoader.js'
import {W,H,B,S,N,R,clamp} from './physics.js'
const V=T.Vector3, tmp=new T.Object3D(), vec=new V()
const beads=new T.ShaderMaterial({
 vertexShader:`
 varying vec3 n,col,eye,pos;
 void main(){
  vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
  n=normalMatrix*normal;eye=-p.xyz;col=instanceColor;pos=position;
  gl_Position=projectionMatrix*p;
 }`,
 fragmentShader:`
 varying vec3 n,col,eye,pos;
 void main(){
  vec3 N=normalize(n),V=normalize(eye),l=normalize(vec3(-.5,.77,.48));
  float d=max(0.,dot(N,V)),a=max(0.,dot(N,l));
  vec3 ref=reflect(-V,N);
  float caustic=pow(max(0.,dot(N,normalize(vec3(.44,-.69,.55)))),7.);
  float ribbon=1.-smoothstep(.15,.43,abs(pos.y+.48*pos.x-.17*sin(5.*pos.z)));
  vec3 color=col*(.25+.75*a+.48*ribbon+1.25*caustic);
  color+=sqrt(col)*(.23*caustic+.165*ribbon);
  color=mix(color,vec3(.055,.105,.15),(1.-smoothstep(.02,.40,d))*.58);
  color+=vec3(.98,.96,.8)*smoothstep(.76,.97,dot(ref,l))+.44*vec3(.6,.9,1.)*pow(1.-d,3.);
  color+=vec3(.54,.89,1.)*.65*smoothstep(.81,.985,dot(ref,normalize(vec3(.76,.12,-.38))));
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
})
export const palette=['#f51b48','#ffb10b','#00a4ff']
function surface(){
 const g=new T.PlaneGeometry(12,4.8,W,H)
 g.translate(0,B+2.4,0)
 const c=new T.BufferAttribute(new Float32Array((W+1)*(H+1)*3),3)
 g.setAttribute('color',c)
 let last=null,version=-1
 const heights=new Float32Array((W+1)*(H+1)),rand=heights.map((_,i)=>Math.sin(i*134.808)*.015)
 return {g,update(m){
  if(last===m&&version===m.version)return
  last=m;version=m.version
  const p=g.attributes.position
  const at=(i,j)=>m.sand[clamp(i,0,W-1)+clamp(j,0,H-1)*W]
  for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){
   let k=(H-j)*(W+1)+i
   heights[k]=(at(i-1,j)+at(i,j)+at(i-1,j-1)+at(i,j-1))*.25
  }
  for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){
   let k=(H-j)*(W+1)+i
   const h=heights[k]*.76+((heights[k-1]??1)+(heights[k+1]??1)+(heights[k+W+1]??1)+(heights[k-W-1]??1))*.06
   let f=Math.pow(h,.62)
   p.setZ(k,-.307+f*(.57+rand[k]+.022*Math.sin(i*.18+j*.09)))
   const swash=.92+.07*Math.sin(j*.52+Math.sin(i*.08)*1.5)+rand[k]*3
   c.setXYZ(k,(.003+5.88*f)*swash,(.08+4.18*f)*swash,(.128+1.98*f)*swash)
  }
  c.needsUpdate=p.needsUpdate=true;g.computeVertexNormals()
 }}
}
function haloTexture(){
 let c=document.createElement('canvas');c.width=c.height=128
 let a=c.getContext('2d'),g=a.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'rgba(255,255,255,.92)');g.addColorStop(.24,'rgba(255,255,255,.38)');g.addColorStop(.6,'rgba(255,255,255,.093)');g.addColorStop(1,'rgba(255,255,255,0)')
 a.fillStyle=g;a.fillRect(0,0,128,128);return new T.CanvasTexture(c)
}
export async function makeView(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.3,90)
 const mobile=()=>innerWidth<730||innerHeight<480
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
 scene.fog=new T.FogExp2(0x160b44,.019);scene.background=new T.Color('#090822')
 const load=new GLTFLoader(),tex=new T.TextureLoader()
 const [{scene:atelier},{scene:robot},rig,hdr,wood,woodN,sand,sandN]=await Promise.all([
 load.loadAsync('atelier.glb'),load.loadAsync('edek.glb'),fetch('rig.json').then(r=>r.json()),new HDRLoader().loadAsync('workshop.hdr'),
 ...['wood_tableDiffuse','wood_tablenor_gl','coast_sand_05Diffuse','coast_sand_05nor_gl'].map(n=>tex.loadAsync(n+'.jpg'))])
 for(let t of [wood,woodN,sand,sandN]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2}
 wood.colorSpace=sand.colorSpace=T.SRGBColorSpace;wood.repeat.set(.11,.12);woodN.repeat.copy(wood.repeat);sand.repeat.set(3.2,1.3);sandN.repeat.copy(sand.repeat)
 hdr.mapping=T.EquirectangularReflectionMapping;scene.environment=hdr;scene.environmentIntensity=.42
 scene.add(atelier)
 const sweep={value:0}
 const templates={}
 for(const n of ['Gate','Chute','Marble','Pin']){
  const o=atelier.getObjectByName(n);if(!o)throw Error('GLB '+n);o.removeFromParent();templates[n]=o
 }
 function finish(o){
  if(!o.isMesh)return
  const m=o.material
  o.castShadow=true;o.receiveShadow=true
  if(m.name==='brass'){m.color.set('#7373b7');m.envMapIntensity=.77}
  if(m.name==='teak'){m.color.set('#1c143e');m.envMapIntensity=.28}
  if(m.name==='enamel'){m.color.set('#1e1b54');m.envMapIntensity=.54}
  if(m.name==='copper'){m.color.set('#744488');m.envMapIntensity=.58}
  if(m.name==='rim'){m.color.set('#9dcbff');m.envMapIntensity=.65}
  if(m.name==='steel'){m.color.set('#0b112a');m.envMapIntensity=.4}
  if(m.name==='inlay'){m.emissive.set('#34d7ff');m.emissiveIntensity=1.6}
  if(m.name==='deep'){m.color.set('#100b30');m.envMapIntensity=.28}
  if(m.name==='bulb'){
   m.emissive.set('#7fffff');m.emissiveIntensity=2
   m.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight=vViewPosition.x>0.?vec3(.5,3.8,6.):vec3(6.,.4,3.6);
    #include <opaque_fragment>`)}
  }
  if(m.name==='glass'){
   m.transparent=true;m.opacity=.155;m.side=T.FrontSide;m.depthWrite=false;m.envMapIntensity=2.1;o.castShadow=false;o.renderOrder=2
   m.onBeforeCompile=f=>{f.uniforms.sweep=sweep;f.fragmentShader='uniform float sweep;\n'+f.fragmentShader.replace('#include <opaque_fragment>',`
   float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
   float line=abs(fract(.25*vViewPosition.x+.082*vViewPosition.y+.05+sweep)-.35);
   float gleam=.18*(1.-smoothstep(.0,.017,line))+.11*(1.-smoothstep(.05,.12,line));
   diffuseColor.a=.088+fres*.54+gleam;
   outgoingLight+=vec3(.49,.85,1.)*gleam*3.;
   outgoingLight+=vec3(.05,.46,.49)*fres;
   #include <opaque_fragment>`)}
  }
  if(m.name==='walnut'){
   const geo=o.geometry,p=geo.attributes.position,n=geo.attributes.normal,uv=new T.BufferAttribute(new Float32Array(p.count*2),2)
   for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i),Math.abs(n.getZ(i))>.55?p.getY(i):p.getZ(i))
   geo.setAttribute('uv',uv);m.map=wood;m.normalMap=woodN;m.normalScale.set(.38,.38);m.color.set('#614a88');m.roughness=.29
  }
  if(m.name==='edek_helm')m.side=T.FrontSide
  if(m.name==='edek_led'||m.name==='edek_belka'){
   m.emissiveIntensity=1.34;m.toneMapped=false;m.fog=false;m.emissive.setRGB(.026,.72,1.3)
  }
  if(m.name==='window'){
   m.color.set('#24425b');m.emissive.set('#1e4656');m.emissiveIntensity=.56
   m.onBeforeCompile=f=>{
    f.vertexShader='varying vec3 vHouse;\n'+f.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHouse=position;')
    f.fragmentShader='varying vec3 vHouse;\n'+f.fragmentShader.replace('#include <opaque_fragment>',`
     float fade=smoothstep(-6.,7.,vHouse.y);
     float sun=pow(max(0.,1.-length((vHouse.xy-vec2(-10.,.7))*.073)),3.);
     vec3 horizon=mix(vec3(.014,.12,.34),vec3(.30,.017,.24),smoothstep(-8.,8.,vHouse.x));
     vec2 st=vHouse.xy*1.58;
     float seed=fract(sin(dot(floor(st),vec2(23.,17.))) * 314.91);
     float star=smoothstep(.83,1.,seed)*(1.-smoothstep(.0,.08,length(fract(st)-.5)));
     outgoingLight=mix(horizon,vec3(.006,.004,.046),fade)+.32*sun*vec3(.06,.21,.9)+star*vec3(.28,.6,1.);
     #include <opaque_fragment>`)
   }
  }
  if(m.name==='wall')m.color.set('#0c0a23')
  if(['teak','bulb','steel','copper'].includes(m.name)&&o.parent.name==='Workshop'&&m.name!=='bulb')m.envMapIntensity=.4
  if(m.name.startsWith('edek_')){m.envMapIntensity=1.21;m.fog=false}
 }
 atelier.traverse(finish);robot.traverse(finish)
 const characterMaterials=new Set()
 robot.traverse(o=>{
  if(!o.isMesh||characterMaterials.has(o.material))return
  const m=o.material
  m.fog=false
  characterMaterials.add(m)
  // Soft studio key on the original robot, with an edge highlight along its silhouette.
  m.onBeforeCompile=f=>{
   f.fragmentShader=f.fragmentShader.replace('#include <opaque_fragment>',`
    float trim=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
    outgoingLight+=diffuseColor.rgb*vec3(.30,.36,.48);
    outgoingLight+=trim*mix(vec3(.48,.05,.40),vec3(.05,.46,.74),normal.x*.5+.5);
    #include <opaque_fragment>`)
  }
 })
 for(const o of Object.values(templates))o.traverse(finish)
 function prop(prefix,x,y,z,height,angle){
  const g=new T.Group()
  atelier.updateMatrixWorld(true)
  let parts=[];atelier.traverse(o=>{if(o.isMesh&&o.name.startsWith(prefix))parts.push(o)})
  for(const a of parts)g.attach(a)
  if(!parts.length)return
  const b=new T.Box3().setFromObject(g),p=b.getCenter(new V()),f=height/(b.max.y-b.min.y)
  g.position.set(-p.x*f,-b.min.y*f,-p.z*f);g.scale.setScalar(f)
  const base=new T.Group();base.add(g);base.position.set(x,y,z);base.rotation.y=angle;scene.add(base);return base
 }
 const plant=prop('potted',9.65,-5.68,1.34,4.5,-.4)
 const crate=prop('Cheese',11.55,-5.68,-3,2.5,.28)
 if(plant){let q=plant.clone();q.position.set(-11,-5.68,-1.7);q.scale.setScalar(.91);scene.add(q)}
 const sun=new T.DirectionalLight('#fff1ef',2.15);sun.position.set(-7,12,8)
 sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile()?768:1536);Object.assign(sun.shadow.camera,{left:-14,right:14,top:11,bottom:-11,near:.1,far:42});sun.shadow.normalBias=.021;sun.shadow.bias=-.0002;scene.add(sun)
 const fill=new T.DirectionalLight('#9689ff',1.05);fill.position.set(6,2,4);scene.add(fill,new T.HemisphereLight('#dedfff','#b08bcc',.49))
 const rim=new T.DirectionalLight('#66dbff',3.3);rim.position.set(4,4,-7);scene.add(rim)
 const halo=haloTexture()
 for(let i of [-1,1])for(let k=0;k<2;k++){
  const lamp=new T.Sprite(new T.SpriteMaterial({map:halo,color:i<0?'#17edff':'#ff20ba',transparent:true,opacity:.88,blending:T.AdditiveBlending,depthWrite:false}))
  lamp.position.set(i*(8.1+2.55*k),2.98-1.56*k,-3.35);lamp.scale.setScalar(5.2);scene.add(lamp)
 }
 for(let x of [-8,8]){
  let light=new T.PointLight(x<0?'#11d7ff':'#ff0ba2',47,10);light.position.set(x,2.4,-2.49);scene.add(light)
 }
 // The accent lights are local to the frame. Four glass strips share a
 // single draw call. A narrow bright core sits inside a soft coloured halo.
 const rails=new T.BufferGeometry(),verts=[],sides=[],tints=[],ids=[],caps=[]
 function strip(x,y,dx,dy,r,g,b){
  const n=verts.length/3, horiz=dx!==0
  for(const [a,d] of [[-1,-1],[-1,1],[1,-1],[1,1]]){
   verts.push(x+dx*a+(horiz?0:d*.32),y+dy*a+(horiz?d*.32:0),.716)
   sides.push(a,d);caps.push(y+dy*a);tints.push(r,g,b)
  }
  ids.push(n,n+1,n+2,n+1,n+3,n+2)
 }
 for(const i of [-1,1]){
  const hue=i<0?[.025,.8,1.]:[1.,.045,.52]
  for(const [y,h] of [[-3.94,.83],[-.14,2.38],[3.75,.92]])strip(i*6.395,y,0,h,...hue)
  strip(i*3.05,5.17,2.78,0,...hue)
  strip(i*3.05,-5.27,2.78,0,...hue)
 }
 rails.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 rails.setAttribute('uv',new T.Float32BufferAttribute(sides,2))
 rails.setAttribute('tint',new T.Float32BufferAttribute(tints,3))
 rails.setIndex(ids)
 const neon=new T.Mesh(rails,new T.ShaderMaterial({
  transparent:true,depthWrite:false,forceSinglePass:true,side:T.DoubleSide,blending:T.AdditiveBlending,
  vertexShader:`attribute vec3 tint; varying vec2 v;varying vec3 c;
  void main(){v=uv;c=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;varying vec3 c;
  void main(){
   float d=abs(v.y);
   float core=1.-smoothstep(.025,.092,d);
   float light=(.62*exp(-5.8*d)+.54*core)*(1.-smoothstep(.91,1.,abs(v.x)));
   gl_FragColor=vec4(c+vec3(core*.42),light);
  }`}))
 neon.frustumCulled=false;neon.renderOrder=3;scene.add(neon)
 const deck=surface(),soil=new T.Mesh(deck.g,new T.MeshStandardMaterial({map:sand,normalMap:sandN,normalScale:new T.Vector2(.47,.47),roughness:.93,vertexColors:true}))
 soil.receiveShadow=true;scene.add(soil)
 // Dynamic cavities have sidewalls. Front silhouette is sampled from the same field as contacts.
 const shape=templates.Marble.geometry
 const balls=new T.InstancedMesh(shape,beads,N);balls.frustumCulled=false;scene.add(balls)
 balls.instanceMatrix.setUsage(T.DynamicDrawUsage)
 for(let i=0;i<N;i++)balls.setColorAt(i,new T.Color(palette[i/720|0]).multiplyScalar(1+Math.sin(i*46.1)*.18))
 const gates=[],pins=[],chutes=[]
 for(let i=0;i<6;i++){
  const a=templates.Gate.clone();a.scale.x=.5;scene.add(a);gates.push(a)
 }
 for(let i=0;i<11;i++){const p=templates.Pin.clone();scene.add(p);pins.push(p)}
 for(let i=0;i<3;i++){const p=templates.Chute.clone();scene.add(p);chutes.push(p)}
 const dust=new T.InstancedMesh(shape,new T.MeshBasicMaterial({color:'#ffdc98'}),144)
 const motes=Array.from({length:144},()=>({life:0}));let di=0
 dust.frustumCulled=false;scene.add(dust)
 const puff=(x,y,n=6,col='#ffcf74')=>{
  for(let i=0;i<n;i++){
   let k=di++%144,p=motes[k];p.x=x;p.y=y;p.z=.64;p.dx=(Math.random()-.5)*3.2;p.dy=Math.random()*2.9;p.life=.31+Math.random()*.29
   dust.setColorAt(k,new T.Color(col))
  }
  dust.instanceColor.needsUpdate=true
 }
 const stand=new T.Group();stand.add(robot);scene.add(stand)
 const backlight=new T.Sprite(new T.SpriteMaterial({map:halo,color:'#268fff',transparent:true,opacity:.62,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
 scene.add(backlight)
 stand.position.set(-8.24,-4.965,1.1);stand.scale.setScalar(5.65);stand.rotation.y=.35
 const baseQ=new T.Quaternion(),mixQ=new T.Quaternion()
 const joints=Object.keys(rig.idle).map(k=>[k,robot.getObjectByName(k)]).filter(a=>a[1])
 const pad=new T.Mesh(new T.PlaneGeometry(3.62,2.4),new T.MeshBasicMaterial({map:halo,transparent:true,color:0x100900,depthWrite:false}))
 pad.rotation.x=-Math.PI/2;pad.position.set(-8.24,-4.952,1.1);scene.add(pad)
 let pointer=[0,0],angle=0,lastShadow=-1,lastTick=-1,last=null,zoom=1
 const cabinet=atelier.getObjectByName('Cabinet')
 const environment=atelier.getObjectByName('Workshop')
 const originals=new Map()
 const holdShape=o=>{if(o.isMesh&&!originals.has(o.geometry))originals.set(o.geometry,o.geometry.attributes.position.array.slice())}
 cabinet.traverse(holdShape);environment.traverse(holdShape)
 const baseSurface=deck.g.attributes.position.array.slice()
 let stretch=0
 const expand=y=>y+clamp(y/2.5,-1,1)*stretch
 function adjust(group,board){
  group.traverse(o=>{
   if(!o.isMesh)return
   const g=o.geometry,initial=originals.get(g),pos=g.attributes.position
   for(let i=0;i<pos.count;i++){
    const y=initial[3*i+1]
    pos.setY(i,board?expand(y):y-stretch)
   }
   pos.needsUpdate=true;g.computeBoundingSphere()
  })
 }
 function resize(){
  let px=Math.min(devicePixelRatio,mobile()?1.65:1.45,Math.sqrt(2350000/(innerWidth*innerHeight)))
  renderer.setPixelRatio(px);renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight
  scene.fog.density=cam.aspect<1?.006:.014
  stretch=modeFlag?0:clamp((.84-cam.aspect)*4.75,0,1.94)
  adjust(cabinet,true);adjust(environment,false)
  const railPos=rails.attributes.position
  for(let i=0;i<caps.length;i++)railPos.setY(i,expand(caps[i])+verts[3*i+1]-caps[i])
  railPos.needsUpdate=true
  const pos=deck.g.attributes.position
  for(let i=0;i<pos.count;i++)pos.setY(i,expand(baseSurface[3*i+1]))
  pos.needsUpdate=true;deck.g.computeVertexNormals();deck.g.computeBoundingSphere()
  for(let o of [plant,crate])if(o)o.position.y=-5.68-stretch
  pad.visible=!stretch
  lastTick=-1
 }
 const modeFlag=new URLSearchParams(location.search).has("model");resize();addEventListener('resize',resize)
 const project=(x,y,z=.4)=>{
  vec.set(x,expand(y),z).project(cam);return [(vec.x+1)*innerWidth/2,(1-vec.y)*innerHeight/2]
 }
 const unproject=(x,y)=>{
  vec.set(2*x/innerWidth-1,1-2*y/innerHeight,.1).unproject(cam).sub(cam.position).normalize()
  vec.multiplyScalar((.25-cam.position.z)/vec.z).add(cam.position);return [vec.x,vec.y-clamp(vec.y/(2.5+stretch),-1,1)*stretch]
 }
 const center=new V()
 let oldM,oldMenu
 function paint(m,menu,now,dt,mode=0){
  sweep.value=.14*Math.sin(now*.88)
  const a=cam.aspect,por=a<.91,small=innerHeight<540
  zoom+=(Number(menu)-zoom)*(1-Math.exp(-7*dt))
  if(zoom<.002)zoom=0
  let height=Math.max((small?14.7:13.48)+stretch*2,13.65/a)
  let h=height*(1-zoom)+zoom*Math.max(12.6+stretch*2,(por?14.3:19.1)/a)
  const focus=por?0:-1.6
  if(!mode){
   if(stretch>.1){
    const available=Math.max(1.3,h*.5-5.45-stretch-(menu?2.2:3.85))
    stand.scale.setScalar(Math.min(menu?4.31:4.7,available))
    stand.position.set(menu?-4.63:-1,5.25+stretch,0)
    stand.rotation.y=menu?.43:.18
    robot.visible=available>=1.8
   }else{
    stand.scale.setScalar(5.65);stand.position.set(-8.24,-4.965,1.1);stand.rotation.y=.35;robot.visible=true
   }
  }
  backlight.visible=stretch>.1&&robot.visible&&!mode
  if(backlight.visible){
   backlight.position.copy(stand.position)
   backlight.position.y+=stand.scale.x*.53
   backlight.position.z=-1.24
   backlight.scale.setScalar(stand.scale.x*2.35)
  }
  center.set(zoom*focus,zoom*(por?.45:.03)+(1-zoom)*(por?.48:small?.08:.0),0)
  cam.fov=32+zoom*5;cam.position.set(center.x+zoom*(-3.9+Math.sin(now*.33)*1.1),center.y+.57+zoom*(1.22+.26*Math.cos(now*.52)),h*.5/Math.tan(cam.fov*Math.PI/360))
  cam.lookAt(center);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  if(mode){
   cam.position.set(-8.24, -2.04,9.5);cam.fov=41;cam.lookAt(-8.24,-2.04,1.1);cam.updateProjectionMatrix()
   stand.rotation.y=-(mode-1)*Math.PI*.5;stand.position.z=1.1
  }
  deck.update(m)
  if(oldM!==m||lastTick!==m.tick){
   const b=balls.instanceMatrix.array
   for(let i=0;i<N;i++){
    const k=16*i
    b[k]=b[k+5]=b[k+10]=R;b[k+12]=m.x[i];b[k+13]=expand(m.y[i]);b[k+14]=m.z[i];b[k+15]=1
   }
   balls.instanceMatrix.needsUpdate=true;oldM=m;lastTick=m.tick
  }
  for(let i=0;i<6;i++){
   let a=gates[i],b=i>>1,s=i%2?1:-1
   a.position.set((b-1)*4+s*(.965+m.opening[b]*.961),expand(2.452),0);a.scale.x=.5*(1-.98*m.opening[b])
  }
  let n=0
  for(const [x,y] of m.pins)pins[n++].position.set(x,expand(y),0)
  chutes.forEach((o,j)=>{let p=m.ch[j];o.visible=!!p;if(p){o.position.set(p.x,expand(p.y),0);o.rotation.z=Math.atan(Math.tan(p.a)*(1+stretch/2.5));o.scale.x=Math.cos(p.a)/Math.cos(o.rotation.z);pins[n++].position.set(p.x,expand(p.y),0)}})
  pins.forEach((p,i)=>p.visible=i<n)
  for(let i=0;i<144;i++){
   const p=motes[i];p.life-=dt
   if(p.life>0){
    p.x+=dt*p.dx;p.y+=dt*p.dy;p.dy-=dt*8
    tmp.position.set(p.x,expand(p.y),p.z);tmp.scale.setScalar(.106*p.life)
   }else tmp.scale.setScalar(0)
   tmp.updateMatrix();dust.setMatrixAt(i,tmp.matrix)
  }
  dust.instanceMatrix.needsUpdate=true
  if(!dust.instanceColor)dust.setColorAt(0,new T.Color(1,1,1))
  const pose=mode?'idle':menu?'show':m.won?'win':m.gates.includes(1)&&Math.sin(now*1.78)<.66?'pour':'show'
  const ease=1-Math.exp(-dt*5.7)
  for(const [k,o] of joints){
   const A=rig.idle[k],P=rig[pose][k],f=mode?0:pose==='win'?.89+.10*Math.sin(6*now):.76+.22*Math.sin(now*2.7)
   vec.fromArray(A).lerp(tmp.position.fromArray(P),f);o.position.lerp(vec,ease)
   baseQ.fromArray(A,3).slerp(mixQ.fromArray(P,3),f)
   if(!mode&&k==='e_tulow')baseQ.multiply(mixQ.setFromEuler(tmp.rotation.set(.052*Math.cos(now*2),.12*Math.sin(now*1.12),.048*Math.sin(now*2))))
   if(!mode&&k==='e_glowa')baseQ.multiply(mixQ.setFromEuler(tmp.rotation.set(.061*Math.sin(now*2),.135*Math.sin(now*1.2),.057*Math.cos(now*1.7))))
   o.quaternion.slerp(baseQ,ease)
  }
  if(now-lastShadow>.12||oldMenu!==menu){renderer.shadowMap.needsUpdate=true;lastShadow=now;oldMenu=menu}
  renderer.render(scene,cam)
 }
 return {paint,project,unproject,puff,renderer,scene,cam}
}

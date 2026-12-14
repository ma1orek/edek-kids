import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import {clamp,eco,happy,check,distance,fishCount,habitatTool} from './ocean.js?v=383845a81c'
const V=T.Vector3,pi=Math.PI,cos=Math.cos,sin=Math.sin
const rand=n=>{let s=sin(n*37.81)*17201.431;return s-Math.floor(s)}
const smooth=(a,b,t)=>a+(b-a)*t
const ease=t=>t*t*(3-2*t)
const palette=[0xffb459,0x68fff4,0xff7cba,0xb7e445,0xa0adff]
export async function makeView(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 renderer.outputColorSpace=T.SRGBColorSpace
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(51,1,.055,115),look=new V()
 const loader=new GLTFLoader(),texture=new T.TextureLoader()
 const [{scene:lib},{scene:robot},focus,hall,{scene:extra}]=await Promise.all([loader.loadAsync('rafa.glb'),loader.loadAsync('edek.glb'),texture.loadAsync('focus.png'),texture.loadAsync('hall.jpg'),loader.loadAsync('oaza.glb')])
 lib.add(extra)
 focus.wrapS=focus.wrapT=T.RepeatWrapping
 hall.mapping=T.EquirectangularReflectionMapping;hall.colorSpace=T.SRGBColorSpace
 scene.environment=hall;scene.environmentIntensity=1.28
 scene.background=new T.Color(0x063348)
 scene.fog=new T.FogExp2(0x087391,.04)
 const hemi=new T.HemisphereLight(0xdbfffe,0x537490,1.35)
 scene.add(hemi)
 const sun=new T.DirectionalLight(0xffefd1,2.24)
 sun.position.set(-6,13,4);scene.add(sun)
 const rim=new T.DirectionalLight(0x5bddff,2.2);rim.position.set(2,7,-9);scene.add(rim)
 const clock={value:0},wet={value:1},lit={value:focus}
 function paint(mat,kind=''){
  mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{tm:clock,wet,illum:lit})
   shader.vertexShader='uniform float tm; varying vec3 wp; varying vec3 lp;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     lp=position;
     vec4 origin=vec4(0.,0.,0.,1.);
     #ifdef USE_INSTANCING
       origin=instanceMatrix*origin;
     #endif
     origin=modelMatrix*origin;
     ${kind==='plant'?`transformed.x+=pow(max(0.,position.y),1.6)*.075*sin(tm*1.35+origin.z*1.7+position.y*1.4);
       transformed.z+=max(0.,position.y)*.083*cos(tm+origin.x);`:''}
     ${kind.startsWith('fish')?`transformed.z+=.38*pow(max(0.,.32-position.x),2.)*sin(tm*8.+position.x*5.+origin.z*.46);`:''}
     vec4 pw=vec4(transformed,1.);
     #ifdef USE_INSTANCING
       pw=instanceMatrix*pw;
     #endif
     wp=(modelMatrix*pw).xyz;`)
   shader.fragmentShader='uniform float tm,wet;uniform sampler2D illum; varying vec3 wp; varying vec3 lp;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    ${kind.startsWith('fish')?`
     float x=lp.x+.26*lp.y*lp.y+.055*sin(lp.y*11.);
     vec3 tone=vec3(1.,.165,.009);
     float b=min(abs(x-.256),min(abs(x+.07),abs(x+.305)*1.84));
     if(b<.088)tone=vec3(.013,.017,.024);
     if(b<.058)tone=vec3(.99,.97,.86);
     ${kind==='fish1'?`tone=vec3(1.,.67,.008);if(abs(x-.312)<.09||abs(x+.16)<.085)tone=vec3(.012,.019,.062);else if(abs(x-.1)<.105)tone=vec3(1.,.955,.86);`:''}
     ${kind==='fish2'?`tone=mix(vec3(.015,.037,.27),vec3(.022,.55,.99),smoothstep(.0,.11,lp.y));if(lp.y<.018&&lp.y>-.025)tone=vec3(.055,.91,1.);if(lp.y<-.028&&x<.02)tone=vec3(1.,.046,.077);`:''}
     ${kind==='fish3'?`tone=mix(vec3(1.,.092,.014),vec3(1.,.61,.045),(1.-smoothstep(-.135,.20,lp.y)));if(lp.y<-.12)tone=mix(tone,vec3(1.,.96,.6),smoothstep(.12,.22,-lp.y));`:''}
     ${kind==='fish4'?`tone=mix(vec3(.032,.024,.52),vec3(.025,.25,1.),smoothstep(-.17,.23,lp.y));
       if(length((lp.xy-vec2(-.12,.071))*vec2(1.,1.66))<.252||abs(lp.y-.162+.45*lp.x*lp.x)<.036)tone=vec3(.006,.01,.067);
       if(length((lp.xy-vec2(-.048,.079))*vec2(1.,1.83))<.125)tone=vec3(.041,.15,.995);
       if(lp.x<-.325)tone=vec3(1.,.62,.002);`:''}
     ${kind==='fish5'?`tone=mix(vec3(1.,.64,.52),vec3(.93,.014,.29),smoothstep(-.26,.295,lp.y));if(abs(x-.265)<.052||abs(x+.036)<.049||abs(x+.26)<.04)tone=mix(vec3(1.,.99,.86),vec3(.29,.012,.29),smoothstep(-.12,.27,lp.y));`:''}
     float row=floor(lp.y*32.);
     vec2 cell=fract(vec2(lp.x*29.+.5*mod(row,2.),lp.y*32.))-.5;
     float shimmer=smoothstep(.33,.51,length(cell))*.12;
     diffuseColor.rgb=tone*(.99-shimmer)+shimmer*vec3(.24,.21,.17)+.026*smoothstep(-.1,.18,lp.y);
    `:''}
    ${kind==='reefrock'?`float grit=fract(sin(dot(floor(wp*110.),vec3(2.46,181.,49.35)))*971.2);diffuseColor.rgb*=.79+.29*grit+.18*sin(18.*wp.x+22.*wp.y+sin(26.*wp.z));`:''}
    ${kind==='sand'?`diffuseColor.rgb*=.87+.125*fract(sin(dot(floor(wp.xz*190.),vec2(54.22,23.14)))*1342.1);`:''}
    vec2 uvp=(wp.xz+wp.y*vec2(.31,-.23))*.115;
    float c=texture2D(illum,uvp+vec2(tm*.025,tm*.016)).r;
    c*=.47+texture2D(illum,uvp.yx*1.34-tm*.017).r;
    float depth=clamp(1.-wp.y*.15,0.,1.);
    ${kind==='plant'?`float vein=pow(.5+.5*sin(lp.y*135.+45.*length(lp.xz)),9.);
      diffuseColor.rgb*=.79+.18*vein+.26*smoothstep(.15,1.8,lp.y);
      diffuseColor.rgb+=vec3(.025,.055,.009)*smoothstep(.2,1.7,lp.y);`:''}
    ${kind==='fishFin'?`float ray=atan(lp.y,lp.x+.36);
      float stripe=pow(.5+.5*cos(ray*43.),6.);
      diffuseColor.rgb*=.88+.34*stripe;
      diffuseColor.rgb+=vec3(.064,.046,.026)*stripe;`:''}
    ${kind==='coral'?`float pores=sin(128.*lp.y)*sin(163.*lp.x)*sin(86.*lp.z);
      diffuseColor.rgb*=.9+.3*pores;
      diffuseColor.rgb+=vec3(.094,.021,.017)*smoothstep(.3,1.5,lp.y);`:''}
    diffuseColor.rgb*=mix(vec3(1.),vec3(.62,.9,.98),.36*depth+.18*wet);
    diffuseColor.rgb+=min(1.3,c*1.43)*vec3(.65,.94,1.)*(.053+diffuseColor.rgb);
    ${kind==='logo'?`diffuseColor.rgb*=mix(vec3(.16,.88,.95),vec3(1.,1.,.92),smoothstep(-.4,.33,lp.y));`:''}
    `)
  }
  mat.customProgramCacheKey=()=>kind
 }
 const asset=n=>{let a=lib.getObjectByName(n);if(!a)throw Error('Missing '+n);return a}
 const place=(o,x,y,z,s=1,yaw=0)=>{o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.y=yaw;scene.add(o);return o}
 lib.traverse(o=>{
  if(!o.isMesh)return
  const m=o.material
  if(m.userData.tuned)return
  m.userData.tuned=true
  if(['plant','fins','coral','scales','sand','reefrock'].includes(m.name)){m.side=T.DoubleSide}
  if(m.name==='glass'){
   m.transparent=true;m.opacity=.115;m.depthWrite=false;m.side=T.DoubleSide;m.roughness=.08;m.metalness=.24
  }else if(m.name==='strip')m.emissiveIntensity=1.1
  else if(!['carbon','trim','copper','slate','water'].includes(m.name))paint(m,m.name)
 })
 const tank=['Bed','Frame','Gallery','Glass','Atrium'].map(n=>place(asset(n).clone(),0,0,0))
 const glass=tank[3],frame=tank[1]
 // In cutaway mode the roof and the top profile on the camera side are removed.
 const topView=innerWidth/innerHeight<.88
 function cutaway(obj,skip){
  obj.traverse(o=>{
   if(!o.isMesh)return
   const geo=o.geometry.clone(),index=geo.index.array,pos=geo.attributes.position,keep=[]
   for(let i=0;i<index.length;i+=3){
    let x=0,y=0,z=0
    for(let n=i;n<i+3;n++){x+=pos.getX(index[n]);y+=pos.getY(index[n]);z+=pos.getZ(index[n])}
    if(!skip(x/3,y/3,z/3))keep.push(index[i],index[i+1],index[i+2])
   }
   geo.setIndex(keep);o.geometry=geo
  })
 }
 cutaway(tank[4],(x,y,z)=>y>7.5)
 cutaway(tank[2],(x,y,z)=>y>-.5&&z>13)
 const narrowFrame=frame.clone();scene.add(narrowFrame)
 cutaway(frame,(x,y,z)=>y>6.32&&z>5.75)
 cutaway(narrowFrame,(x,y,z)=>y>6.32&&x>9.75)
 tank[0].position.y=.115
 tank[0].receiveShadow=true
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=3.6
 Object.assign(sun.shadow.camera,{left:-12,right:12,top:11,bottom:-11,near:.3,far:36})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.018;sun.shadow.bias=-.0002
 sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true
 let shadowTime=-1
 const logos=['PL','EN'].map(n=>{
  const o=asset('Logo'+n).clone()
  o.traverse(a=>{if(a.isMesh){a.material=a.material.clone();if(a.material.name==='pearl'){paint(a.material,'logo');a.material.emissive.set(0x47787d)}}})
  scene.add(o);return o
 })
 const top=asset('Surface').clone()
 top.material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{tm:clock,wet,illum:lit},
 vertexShader:`varying vec3 wp;uniform float tm;
 void main(){wp=position;wp.y+=.043*sin(wp.x*3.+tm*1.5)+.047*cos(wp.z*2.7+tm);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
 fragmentShader:`varying vec3 wp;uniform sampler2D illum;uniform float tm,wet;
 void main(){
 vec2 uv=wp.xz*.078;
 float a=texture2D(illum,uv+tm*.014).r,b=texture2D(illum,uv.yx*1.52-tm*.019).r;
 vec3 N=normalize(vec3(.11*sin(wp.x*3.+tm)+.07*b,1.,.09*cos(wp.z*3.+tm)+.11*a));
 vec3 v=normalize(cameraPosition-wp);
 float fr=pow(1.-abs(dot(N,v)),3.);
 float sun=pow(max(0.,dot(reflect(-v,N),normalize(vec3(-.2,.9,-.31)))),55.);
 float cloud=.37*a+.32*b;
 vec3 col=mix(vec3(.03,.5,.65),vec3(.51,.97,1.),cloud+fr+sun);
 gl_FragColor=vec4(col,min(.87,.076+.14*cloud+fr*.8+sun*.4+.4*wet));
 }`})
 top.renderOrder=3;scene.add(top)
 // Contact shadows, water particles and translucent light shafts are GPU effects.
 const radial=document.createElement('canvas');radial.width=radial.height=96
 const ctx=radial.getContext('2d'),grad=ctx.createRadialGradient(48,48,1,48,48,48)
 for(let [t,c] of [[0,1],[.47,.65],[1,0]])grad.addColorStop(t,'rgba(255,255,255,'+c+')')
 ctx.fillStyle=grad;ctx.fillRect(0,0,96,96)
 const blob=new T.CanvasTexture(radial),plane=new T.PlaneGeometry(1,1)
 const shade=new T.MeshBasicMaterial({map:blob,color:0x061631,transparent:true,opacity:.57,depthWrite:false})
 function shadow(x,z,s,y=.44){
  let o=new T.Mesh(plane,shade);o.rotation.x=-pi/2;place(o,x,y,z,s);return o
 }
 const rock=[],reef=[]
 const height=(x,z)=>.285+.13*sin(x*1.45-sin(z))+.09*cos(-z*2.7+x*.73)+.038*sin(-z*13+2*cos(x*2))+.34*(x/10)**4+.33*(z/6)**4
 // Instances share geometries, including every fin, leaf and polyp.
 function batch(n,count,k=null){
  const root=asset(n),arr=[]
  root.traverse(o=>{
   if(!o.isMesh)return
   let m=o.material
   if(m.name==='scales'||k!==null&&n.startsWith('Fish')){
    m=m.clone();if(m.name!=='scales'&&m.name!=='fins')m.vertexColors=false
    paint(m,m.name==='scales'?'fish'+k:m.name==='fins'?'fishFin':'fishAux')
    if(m.name!=='scales'){
     const prev=m.onBeforeCompile
     m.onBeforeCompile=s=>{prev(s);s.fragmentShader=s.fragmentShader.replace(/float x=lp\.x[\s\S]*?vec2 uvp=/,'vec2 uvp=')}
    }
   }
   if(n.startsWith('Reef')&&m.name==='pearl'){m=m.clone();m.vertexColors=false;m.color.set(n==='Reef0'?0xffd69f:0xfe9bcc);m.emissive.set(0x73152a)}
   const inst=new T.InstancedMesh(o.geometry,m,count)
   inst.castShadow=!n.startsWith('Fish')&&m.name!=='pearl'
   inst.receiveShadow=true;inst.frustumCulled=false;inst.count=0;arr.push(inst);scene.add(inst)
  })
  let dummy=new T.Object3D(),i=0
  return {reset(){i=0},add(x,y,z,sz,yaw,pitch=0,roll=0,sy=1){
    dummy.position.set(x,y,z);dummy.scale.set(sz,sz*sy,sz);dummy.rotation.set(pitch,yaw,roll,'YXZ');dummy.updateMatrix()
    for(let o of arr)o.setMatrixAt(i,dummy.matrix)
    i++
  },commit(){for(let o of arr){o.count=i;o.instanceMatrix.needsUpdate=true}}}
 }
 const flora=['Grass0','Grass1','Grass2','Reef0','Reef1'].map(n=>batch(n,88))
 const fauna=[0,1,2,3,4,5].map(n=>batch('Fish'+n,90,n))
 const stones=['Rock','Stone','Shell'].map(n=>batch(n,60))
 const forest=[]
 for(let i=0;i<50;i++){
  const side=i<15?-1:i<30?1:0,x=side?side*(9.1+.68*rand(i)):rand(i*4.32)*19-9.5,z=side?rand(i+43)*11-5.5:-5.17-rand(i)*.75
  if(!side&&x>1.3&&x<6.2)continue
  let size=1.01+rand(i+5)*1.95
  stones[i%2].add(x,size*.198,z,size,rand(i+87)*pi,rand(i)*.87,.35,1.46)
  if(i%2===0)shadow(x,z,size*1.4,.64)
  forest.push([i%5,x,.39,z,.41+rand(i+197)*1.36,rand(i)*5])
  if(i%3===0)forest.push([0,x*.963,.44,z*.95,.72+rand(i+89),2])
  if(i>=30&&i%4===1)forest.push([i%2?0:2,x-.35,.45,z+.3,1.35+1.33*rand(i*3.1),i])
 }
 for(let i=0;i<29;i++){
  let x=rand(i+.32)*18-9,z=rand(i+6)*9-4.5
  stones[i%4===0?2:1].add(x,height(x,z)+.04,z,.2+rand(i+38)*.36,i*13,.16)
 }
 stones.forEach(b=>b.commit())
 // Recesses in the reef have their own colonies and air vents.
 const bases=batch('Rock',18),bridge=batch('Bridge',1),stars=batch('Star',12),cups=batch('Tubes',24),fans=batch('Rosette',18)
 bridge.add(3.66,.25,-5.45,1.04,-.042)
 for(let [x,y,z,sz] of [[1.63,.37,-4.88,.8],[5.53,.39,-4.88,1.35],[1.82,1.19,-4.98,.65],[4.92,2.52,-5.38,.49],[3.32,3.35,-5.47,.36],[-2.44,.55,-4.79,.95],[-6.3,.46,-4.66,1.4],[8.93,.55,-2.8,1.14],[-9.12,.47,1.45,.96],[-8.9,.45,3.6,.7]]){
   bases.add(x,y+.13*sz,z,sz*1.41,x,.1,.24,1.36)
   if(y<.71)shadow(x,z,2.38*sz,height(x,z)+.09)
   fans.add(x,y-.07,z,sz,x)
   cups.add(x-.28,y+sz*.34,z+.23,sz*.79,x*.7,.04,.16)
 }
 for(let [x,z,r] of [[1.64,3.65,.56],[-6.4,1.78,.76],[5.69,-3.19,.67],[-2.46,-3.57,.64],[-6.84,2.28,.47],[7.83,2.26,.79]]){
   const tilt=Math.atan((height(x,z+.17)-height(x,z-.17))/.34)
   const roll=Math.atan((height(x+.17,z)-height(x-.17,z))/.34)
   stars.add(x,height(x,z)+.057,z,r,0,-tilt,roll)
 }
 for(let x of [-8.7,8.85,-7,7.23]){
  cups.add(x,height(x,4.36)-.06,4.36,1.16,x)
  bases.add(x+.35,height(x,4.56)+.055,4.56,1.21,.41*x,0,.2,1.18)
  fans.add(x+.39,height(x,4.69)-.09,4.69,.75,.41*x)
 }
 ;[bridge,cups,fans,stars,bases].forEach(b=>b.commit())
 const bubbles=[]
 for(const [x,y,z] of [[1.49,1.06,-4.55],[-6.42,1.58,-4.47],[5.23,1.97,-4.37],[-2.63,1.37,-4.64],[-8.94,1.25,1.68],[8.7,1.17,-2.57]])
   for(let j=0;j<21;j++)bubbles.push(x,y,z,rand(j+z))
 let air=new T.BufferGeometry()
 air.setAttribute('position',new T.Float32BufferAttribute(bubbles.flatMap((f,i)=>i%4===3?[]:[f]),3))
 air.setAttribute('rnd',new T.Float32BufferAttribute(bubbles.filter((f,i)=>i%4===3),1))
 const jet=new T.Points(air,new T.ShaderMaterial({uniforms:{tm:clock,wet,px:{value:780}},transparent:true,depthWrite:false,
 vertexShader:`uniform float tm,px,wet;attribute float rnd; varying float vis;
 void main(){
   vec3 p=position;
   float t=fract(rnd*17.0+tm*(.127+rnd*.15));
   p.y=mix(p.y,6.45,t);
   p.x+=sin(4.5*t+6.*rnd+tm)*(.066+t*.4)+.32*t;
   p.z+=cos(t*6.+rnd*17.)*.116;
   vec4 mv=modelViewMatrix*vec4(p,1.);
   gl_PointSize=clamp(px*(.025+rnd*.078)/max(1.,-mv.z),1.,35.);
   gl_Position=projectionMatrix*mv;
   vis=(.58+.42*wet)*sin(t*3.14159);
 }`,
 fragmentShader:`varying float vis;
 void main(){
   vec2 p=gl_PointCoord*2.-1.;float r=length(p);
   float rim=smoothstep(.57,.98,r);
   float hl=1.-smoothstep(.064,.35,length(p+vec2(.31,.44)));
   gl_FragColor=vec4(mix(vec3(.21,.79,.96),vec3(1.),hl+rim*.4),vis*(.08+rim*.77+hl)*(1.-smoothstep(.8,1.,r)));
 }`}))
 jet.frustumCulled=false;scene.add(jet)
 let pts=[]
 for(let j=0;j<800;j++)pts.push(rand(j)*20-10,rand(j*1.81)*6.5,rand(j*3.67)*12-6)
 let pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const plankton=new T.Points(pg,new T.PointsMaterial({color:0xb8ffff,map:blob,size:.042,opacity:.71,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 scene.add(plankton)
 const beams=[]
 for(let i=0;i<15;i++){
  let b=new T.Mesh(plane,new T.ShaderMaterial({uniforms:{wet},vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float wet;varying vec2 v;void main(){float a=sin(3.14159*v.x);gl_FragColor=vec4(.49,.95,1.,wet*.185*a*a*v.y*(1.-smoothstep(.78,1.,v.y)));}',transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  place(b,-9+rand(i+8)*18,3.8,rand(i+76)*9-5)
  b.rotation.z=.38;b.scale.set(.34+rand(i+17)*2.1,7.85,1);beams.push(b)
 }

 // Flocking. Deterministic initial conditions and targets use the shared simulation clock.
 let schools=new Map(),session=null
 function animateFish(g,t,dt,menu,swimmers){
  fauna.forEach(f=>f.reset())
  if(session!==g.seed){schools.clear();session=g.seed}
  const objects=menu?[{x:-3,z:.5,k:0,i:7},{x:3.64,z:-2,k:1,i:8},{x:-2,z:-3,k:2,i:9},{x:1.75,z:0,k:0,species:5,i:10},{x:4.15,z:-2.5,k:0,species:4,i:11}]:g.shoals
  objects.forEach((s,ix)=>{
   let F=schools.get(s.i)||[],k=s.k,v=s.species??k
   let count=(menu?[6,6,14,4,5,3][v]:fishCount[v])+(s.b||0)
   while(F.length<count){
    const j=F.length,l=j+s.i*127+g.seed
    F.push({x:s.x+rand(l)*3-1.5,z:s.z+rand(l+7)*2-1,y:1.55+rand(l+4)*1.5,a:rand(l+51)*6.28,dy:0,size:j>=count-(s.b||0)?.42:.72+.25*rand(l+9)})
   }
   schools.set(s.i,F)
   let active=menu||happy(g,s)&&eco(g).air>=40
   const pace=[1,.94,1.27,.68,1.1,.74][v],phase=t*.53*pace+ix*2.7
   const goal=new V(clamp(s.x+cos(phase)*(active?2.45:.66),-8.3,8.3),2.52+sin(phase*1.6)*.66+k*.5,clamp(s.z+sin(phase*1.44)*1.72,-4.4,4.4))
   if(menu){goal.z=Math.min(-.72,goal.z);if(v===5)goal.x=Math.max(.54,goal.x)}
   if(g.echo?.k===8&&g.t-g.echo.t<2&&distance(s,g.echo)<3)goal.set(g.echo.x,2.4,g.echo.z)
   for(let j=0;j<F.length;j++){
    const f=F[j],steer=goal.clone().sub(f).multiplyScalar(.76)
    let avg=new V(),align=new V(),n=0
    for(let b of F)if(b!==f){
     let d=new V(f.x-b.x,f.y-b.y,f.z-b.z),len=d.length()
     if(len<.94)steer.addScaledVector(d,3.8*(.94-len)/Math.max(.05,len))
     if(len<2.1){avg.add(b);align.x+=cos(b.a);align.z+=sin(b.a);n++}
    }
    if(n){steer.addScaledVector(avg.divideScalar(n).sub(f),.34);steer.addScaledVector(align,.63/n)}
    // Keep a clear line of sight to the diver. A school splits as the diver swims through it.
    for(const p of swimmers)if(p.d){
     if(distance(p,f)<1.53)steer.addScaledVector(new V(f.x-p.x,f.y-p.y,f.z-p.z),1.9)
     const depth=camera.position.z-p.z
     if(depth<2)continue
     const u=(f.z-p.z)/depth
     if(u<=-.08||u>=1)continue
     const dx=f.x-smooth(p.x,camera.position.x,u),dy=f.y-smooth(p.y+.21,camera.position.y,u)
     const strength=clamp(1.64-Math.hypot(dx,dy*.79),0,1.35)
     steer.x+=3.88*strength*(dx<0?-1:1)
     steer.y+=2.25*strength*(dy<0?-1:1)
    }
    const da=Math.atan2(steer.z,steer.x)-f.a
    f.a+=clamp(Math.atan2(sin(da),cos(da)),-2.64*dt,2.64*dt)
    let speed=pace*((active?1.12:.45)+.32*sin(j*12+t))
    f.x=clamp(f.x+cos(f.a)*speed*dt,-9.25,9.25);f.z=clamp(f.z+sin(f.a)*speed*dt,-5.45,5.45)
    f.dy=smooth(f.dy,clamp(steer.y+.36*sin(j+2*t),-.75,.75),Math.min(1,dt*4))
    f.y=clamp(f.y+f.dy*dt,1.18,5.75)
    if(menu&&f.z>.08)f.z*=.96
    const lens=clamp((camera.position.distanceTo(f)-1.94)/1.6,0,1)
    if(lens>.01)fauna[v].add(f.x,f.y,f.z,lens*f.size*(menu?.94:1.02)*[1,1,.81,1.07,1,.98][v],-f.a,.1*sin(f.a),f.dy*.52)
   }
  })
  fauna.forEach(f=>f.commit())
 }
 const avatars=[]
 robot.traverse(o=>{if(o.isMesh){
  o.receiveShadow=true;if(o.material.name==='edek_helm')o.material.side=T.FrontSide
  if(o.material.name.includes('led')||o.material.name.includes('belka'))o.material.emissiveIntensity=2.1
 }})
 function avatar(i){
  if(avatars[i])return avatars[i]
  let rig=new T.Group(),body=robot.clone(),bones={}
  body.traverse(o=>{bones[o.name]=o})
  body.position.y=-.54;rig.add(body);scene.add(rig)
  const ring=new T.Mesh(new T.RingGeometry(.69,.73,48),new T.MeshBasicMaterial({color:palette[i],transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false}))
  ring.rotation.x=-pi/2;scene.add(ring)
  let a={rig,bones,ring,shade:shadow(0,0,1.9),v:0,yaw:pi}
  avatars[i]=a;return a
 }
 const highlight=new T.Mesh(new T.RingGeometry(.79,.853,64),new T.MeshBasicMaterial({color:0xffe58b,side:T.DoubleSide,depthWrite:false}))
 scene.add(highlight);highlight.rotation.x=-pi/2
 const echo=highlight.clone();echo.material=highlight.material.clone();echo.material.transparent=true;scene.add(echo)
 const target=asset('Shell').clone();scene.add(target)
 target.traverse(o=>{
  if(!o.isMesh)return
  const m=o.material=o.material.clone()
  m.color.setRGB(1.95,1.25,.32);m.emissive.set(0xff9f14);m.emissiveIntensity=.51;m.metalness=.45;m.roughness=.26
 })
 const pearl=new T.Sprite(new T.SpriteMaterial({map:blob,color:0xffdc55,depthWrite:false,blending:T.AdditiveBlending}));scene.add(pearl)
 let shadows=[],growth=new Map()
 function animatePlants(g,t,menu){
  flora.forEach(b=>b.reset());forest.forEach(([k,...a])=>flora[k].add(...a))
  shadows.forEach(o=>o.visible=false)
  const items=menu?[{k:3,x:-4.6,z:2.6},{k:1,x:4,z:2.6},{k:0,x:5,z:1.2},{k:3,x:3.71,z:1.84},{k:1,x:-3.89,z:2.73},{k:2,x:-5.2,z:.3},{k:0,x:-4.4,z:-.4}]:g.items
  items.forEach((a,i)=>{
   const y=height(a.x,a.z),id=g.seed+'-'+a.i
   if(!growth.has(id))growth.set(id,t-.05)
   let h=menu?1.2:clamp((t-growth.get(id))*2,.02,1)
   flora[a.k===3?3+(i%2):a.k].add(a.x,y-.06,a.z,h*(.92+.19*rand(i)),i*13)
   let o=shadows[i]??=shadow(a.x,a.z,1.9)
   o.visible=true;o.position.set(a.x,y+.052,a.z)
  })
  flora.forEach(b=>b.commit())
 }
 function pose(p,t,dt,menu,inspect,g){
  let a=avatar(p.n),r=a.rig,b=a.bones
  const interp=1-Math.exp(-dt*13)
  let moving=Math.hypot(p.u||0,p.v||0,p.w||0)
  a.v=smooth(a.v,Math.min(1,moving),interp*.64)
  if(!a.live||menu||inspect){r.position.set(p.x,p.y,p.z);a.yaw=p.a}
  a.live=true
  r.visible=menu||inspect||p.d;r.scale.setScalar(inspect?1:menu?(innerWidth<innerHeight?1.66:1.92):1.66)
  const freq=t*3.1+p.n,stroke=sin(freq),kick=sin(t*5.7+p.n)
  r.position.lerp(new V(p.x,p.y+.086*stroke,p.z),interp)
  let d=p.a-a.yaw
  a.yaw+=Math.atan2(sin(d),cos(d))*interp*.57
  let lean=menu?.46: .21+.89*a.v
  r.rotation.set(inspect?0:lean+.036*stroke,a.yaw,inspect?0:.092*cos(freq*.53),'YXZ')
  a.ring.visible=a.shade.visible=r.visible&&!menu&&!inspect
  a.ring.position.set(r.position.x,r.position.y-.93,r.position.z)
  a.shade.position.set(r.position.x,height(r.position.x,r.position.z)+.058,r.position.z)
  if(inspect){a.v=0; for(let name of Object.keys(b))if(name.startsWith("e_")&&robot.getObjectByName(name))b[name].quaternion.copy(robot.getObjectByName(name).quaternion);return}
  let signal=g.echo?.n===p.n&&g.echo?.k===8?clamp(1-(g.t-g.echo.t)*1.8,0,1):0
  b.e_glowa.rotation.x=-lean*.87+.083*sin(freq)
  b.e_szyja.rotation.y=.25*sin(freq*.43)
  b.e_tulow.rotation.y=.12*stroke
  for(let n of ['L','P']){
   const side=n==='L'?1:-1
   b['e_ramie_'+n].rotation.set(-.42-.26*stroke-.35*a.v-.75*signal,0,side*(.83+.34*cos(freq)+.23*a.v))
   b['e_lokiec_'+n].rotation.x=-.46-.21*cos(freq)-.17*signal
   b['e_nadg_'+n].rotation.z=.22*side*sin(freq+.63)
   b['e_udo_'+n].rotation.x=side*kick*(.2+.29*a.v)-.1
   b['e_kolano_'+n].rotation.x=.32+.27*side*cos(t*5.7+p.n)
   b['e_stopa_'+n].rotation.x=.28+a.v*.32-.11*kick*side
  }
 }
 const ray=new T.Raycaster(),ground=new T.Plane(new V(0,1,0),-.27)
 const pick=(x,y)=>{
  ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),camera)
  return ray.ray.intersectPlane(ground,new V())
 }
 function project(x,y,z){
  const pt=new V(x,y,z).project(camera)
  return {x:(pt.x+1)*innerWidth/2,y:(1-pt.y)*innerHeight/2,behind:pt.z>1}
 }
 let ratio=1,w,h,sub=0,stamp=0,elapsed=0,partnerOffset=0,partnerZoom=0
 function render(g,p,menu,en,cursor,inspect=null,pause=false){
  const now=performance.now()/1000,dt=pause?0:Math.min(.083,now-stamp)
  stamp=now;elapsed+=dt
  const t=clock.value=elapsed
  const A=innerWidth/innerHeight
  if(w!==innerWidth||h!==innerHeight){
   w=innerWidth;h=innerHeight;ratio=Math.min(devicePixelRatio,1.68,Math.sqrt(1760000/(w*h)))
   jet.material.uniforms.px.value=h*ratio;renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);camera.aspect=A
  }
  sub=menu?0:clamp(sub+(p.d?1:-1)*dt*.68,0,1)
  const deep=ease(sub),wide=A>1.16
  const px=p.x,pz=p.z
  const portrait=A<.88,far=Math.max(15.15,24.8/A)
  let cp=new V(0,far*.83+.9,far*.675+1.6),to=new V(0,1.35,.24)
  if(portrait){
   const dist=Math.max(27.5,14.4/A)
   cp.set(.31*dist,.961*dist,0);to.set(.14,1.4,0)
  }
  camera.fov=smooth(51,66,deep)
  if(menu){
   cp.set(.17*sin(t*.4),2.84,5.58);to.set(0,3.24,-3)
   camera.fov=52
  }else{
   const mate=portrait&&p.d&&g.divers.filter(b=>b.d&&b.id!==p.id).sort((a,b)=>distance(a,p)-distance(b,p))[0]
   const assist=mate?clamp((6.4-distance(mate,p))/2.4,0,1):0
   partnerOffset=smooth(partnerOffset,mate?(clamp((mate.x-px)*.53,-1.69,1.69)-.23)*assist:0,1-Math.exp(-dt*6))
   partnerZoom=smooth(partnerZoom,mate?2.45*assist:0,1-Math.exp(-dt*6))
   cp.lerp(new V(px*.9+partnerOffset,Math.min(6.14,p.y+1.95+partnerZoom*.18),pz+(wide?4.9:5.52)+partnerZoom),deep)
   to.lerp(new V(px+partnerOffset,p.y-.3,pz-1.2),deep)
  }
  if(inspect!==null){cp.set(0,2.5,2.15);to.set(0,2.5,0);camera.fov=33}
  camera.position.copy(cp);camera.lookAt(to);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  wet.value=menu?1:clamp((6.95-cp.y)*1.19,0,1)
  scene.fog.density=smooth(.017,.068,wet.value)
  scene.fog.color.set(wet.value>.4?0x006e85:0x155368)
  scene.background.copy(scene.fog.color)
  glass.visible=!menu&&deep<.82;frame.visible=!menu&&deep<.74&&!portrait
  narrowFrame.visible=!menu&&deep<.74&&portrait
  tank[4].visible=!portrait||deep>.45||menu
  tank[2].visible=!portrait||deep>.45||menu
  logos.forEach((o,j)=>{
   o.visible=menu&&j===+en&&inspect===null
   if(!o.visible)return
   const z=.22,sz=Math.min(.91,A*.54)
   o.scale.setScalar(sz);o.position.set(0,4.44+.048*sin(t),z);o.rotation.x=-.09
  })
  animatePlants(g,t,menu)
  const list=inspect!==null?[{x:0,y:2.5,z:0,a:inspect,n:0,d:false}]:menu?[{x:-Math.min(1.49,A*.25+A*A*.39),y:2.59,z:1.02,a:.31+.24*sin(t*.5),n:0,d:false,u:0,v:0,w:0}]:g.divers
  avatars.forEach(a=>{a.rig.visible=a.ring.visible=a.shade.visible=false})
  list.forEach(a=>pose(a,t,dt,menu,inspect!==null,g))
  animateFish(g,menu?t:g.t,dt,menu,list)
  plankton.position.y=.2*sin(t*.45);plankton.position.x=.35*cos(t*.62)
  beams.forEach((b,i)=>{b.rotation.z=.38+.036*sin(t*.56+i*.68)})
  let s=g.shoals[g.stage]
  target.visible=pearl.visible=!!s&&!menu
  if(target.visible){
   target.position.set(s.x,1.02+.12*sin(t*3),s.z);target.rotation.y=t;target.scale.setScalar(1.23)
   pearl.position.copy(target.position);pearl.material.opacity=.84;pearl.scale.setScalar(2.07+.28*sin(t*3))
  }
  highlight.visible=!menu&&!!(p.d?s:cursor)
  if(highlight.visible){
   let a=p.d?s:cursor
   highlight.position.set(a.x,Math.max(.57,height(a.x,a.z)+.13),a.z)
   highlight.scale.setScalar(p.d?1.72+.1*sin(t*4):.85)
   highlight.material.color.set(p.d?0xffdd59:check(g,habitatTool(g,cursor.k,a.x,a.z),a.x,a.z)?0xff6253:0x59ffcd)
  }
  let e=g.echo,r=e?g.t-e.t:8
  echo.visible=!menu&&r<1
  if(echo.visible){
   echo.position.set(e.x,e.k===8?1.61:.81,e.z);echo.material.color.set(palette[e.n])
   echo.material.opacity=1-r;echo.scale.setScalar(.2+r*(e.k===8?4:1.54))
  }
  if(t-shadowTime>.35){sun.shadow.needsUpdate=true;shadowTime=t}
  renderer.render(scene,camera)
  return {sub,wet:wet.value,stats:renderer.info.render}
 }
 const portraits=[]
 function wordmark(index,fish=false){
  if(fish&&portraits[index])return portraits[index]
  const wm=fish?asset('Fish'+index).clone():logos[index].clone()
  if(fish)wm.traverse(o=>{
   if(o.isMesh){
    o.material=o.material.clone()
    const m=o.material
    if(m.name!=='scales'&&m.name!=='fins')m.vertexColors=false
    paint(m,m.name==='scales'?'fish'+index:m.name==='fins'?'fishFin':'fishAux')
    if(m.name!=='scales'){
      const orig=m.onBeforeCompile
      m.onBeforeCompile=s=>{orig(s);s.fragmentShader=s.fragmentShader.replace(/float x=lp\.x[\s\S]*?vec2 uvp=/,'vec2 uvp=')}
    }
   }
  })
  wm.position.set(0,0,0);wm.rotation.set(-.04,fish?-.21:0,fish?.036:0);wm.scale.setScalar(1);wm.visible=true
  wm.updateMatrixWorld(true)
  let box=new T.Box3().setFromObject(wm),center=box.getCenter(new V()),width=box.max.x-box.min.x+.2,height=box.max.y-box.min.y+.18
  wm.position.sub(center)
  const c=new T.OrthographicCamera(-width/2,width/2,height/2,-height/2,.01,20),s=new T.Scene()
  const skylight=sun.clone();skylight.castShadow=false
  s.environment=hall;s.environmentIntensity=1.5;s.add(wm,hemi.clone(),skylight,rim.clone());c.position.z=6
  const w=fish?460:1152,h=Math.round(w*height/width),target=new T.WebGLRenderTarget(w,h,{samples:4})
  target.texture.colorSpace=T.SRGBColorSpace
  renderer.shadowMap.enabled=false;renderer.setClearColor(0,0);renderer.setRenderTarget(target);renderer.clear();renderer.render(s,c)
  const rgba=new Uint8Array(w*h*4);renderer.readRenderTargetPixels(target,0,0,w,h,rgba)
  renderer.setRenderTarget(null);renderer.setClearColor(0,1);renderer.shadowMap.enabled=true;target.dispose()
  const cv=document.createElement('canvas');cv.width=w;cv.height=h
  const ctx=cv.getContext('2d'),im=ctx.createImageData(w,h)
  for(let i=0;i<h;i++)im.data.set(rgba.subarray(i*w*4,(i+1)*w*4),(h-1-i)*w*4)
  ctx.putImageData(im,0,0)
  if(fish){
   wm.traverse(o=>{if(o.isMesh)o.material.dispose()})
   return portraits[index]=cv.toDataURL('image/png')
  }
  return cv.toDataURL('image/webp',.96)
 }
 return {render,pick,project,renderer,wordmark,portrait:i=>wordmark(i,true)}
}

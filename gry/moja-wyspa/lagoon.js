import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import * as C from './camp.js'
import {campView} from './campView.js'
import * as R from './rules.js'
const V=(...a)=>new T.Vector3(...a),pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos
const up=V(0,1,0)
const radius=35,delta=tau/3,seaY=-.33
function group(parent){const g=new T.Group;parent.add(g);return g}
// Reveal intact pieces of the Blender model in height order, shadows included.
// Weld coordinates just for component detection. Shading and normal seams stay intact.
function courses(src){
 const g=src.clone(),coords=g.attributes.position,idx=g.index.array
 const parent=[],key=new Map,roots=new Int32Array(coords.count)
 const root=x=>{while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x]}return x}
 for(let i=0;i<coords.count;i++){
  const k=[coords.getX(i),coords.getY(i),coords.getZ(i)].map(n=>Math.round(n*10000)).join()
  if(!key.has(k)){key.set(k,parent.length);parent.push(parent.length)}
  roots[i]=key.get(k)
 }
 for(let j=0;j<idx.length;j+=3){
  const r=root(roots[idx[j]])
  parent[root(roots[idx[j+1]])]=r;parent[root(roots[idx[j+2]])]=r
 }
 const chunks=new Map()
 for(const i of idx){
  const k=root(roots[i])
  if(!chunks.has(k))chunks.set(k,{min:Infinity,max:-Infinity,tri:[]})
  const b=chunks.get(k),y=coords.getY(i)
  b.min=Math.min(b.min,y);b.max=Math.max(b.max,y);b.tri.push(i)
 }
 const blocks=[...chunks.values()].sort((a,b)=>a.min+a.max-b.min-b.max)
 let offset=0
 const rows=blocks.map(b=>{
  idx.set(b.tri,offset);offset+=b.tri.length
  return [(b.min+b.max)*.5,offset]
 })
 const top=rows.at(-1)[0]
 return {g,rows,top}
}
const cutout={value:new T.Vector4()},focusY={value:0},tint={value:1},sunset={value:0},radii={value:[1,1,1]}
function ocean(scene,t,origins){
 const fog=new T.Color(0x9fe0ee)
 scene.fog=new T.FogExp2(fog,.017)
 const sky=new T.Mesh(new T.SphereGeometry(160,32,18),new T.ShaderMaterial({
  uniforms:{tint,sunset},side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 d;
   void main(){ d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 d;uniform float tint;uniform float sunset;
  void main(){vec3 v=normalize(d); float a=clamp(v.y*1.65,0.,1.);float g=max(0.,dot(v,normalize(vec3(-.72,.47,-.6))));
   vec3 c=mix(vec3(.64,.9,.98),vec3(.025,.34,.81),pow(a,.56))+vec3(1.,.75,.39)*(.5*pow(g,19.)+2.*pow(g,450.));
   vec3 ncol=mix(vec3(.029,.057,.147),vec3(.002,.006,.041),a);
   vec2 uv=vec2(atan(v.x,v.z),asin(v.y))*106.;
   float h=fract(sin(dot(floor(uv),vec2(31.87,57.23)))*4343.);
   float star=step(.994,h)*(1.-smoothstep(.0,.188,length(fract(uv)-.5)));
   c=mix(ncol+star*1.6,c,tint);
   c=mix(c,vec3(1.,.345,.135),sunset*.57*(1.-a));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`}))
 scene.add(sky)
 const water=new T.Mesh(new T.PlaneGeometry(310,310,175,175),new T.ShaderMaterial({
  uniforms:{t,tint,radii,centers:{value:origins},skyCol:{value:scene.fog.color}},
  vertexShader:`uniform float t; varying vec3 w;
  void main(){
   w=(modelMatrix*vec4(position,1.)).xyz;
   w.y+=.041*sin(w.x*2.+t*1.6)+.026*cos(w.z*2.9-t*1.1);
   gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
  fragmentShader:`varying vec3 w;uniform vec2 centers[3]; uniform float t;uniform vec3 skyCol;uniform float radii[3];uniform float tint;
  float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  float n(vec2 p){
   vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
  void main(){
   vec2 p=w.xz; float d=100.;
   for(int i=0;i<3;i++)d=min(d,length(p-centers[i])/radii[i]);
   float soft=n(p*.5),light=n(p*1.3+.3*t),a=n(p*vec2(1.7,3.8)+vec2(.36*t,.71*t));
   float b=n(p*vec2(4.5,6.1)+vec2(-.49*t,.3*t)+soft*.7);
   float reef=smoothstep(8.,18.,d+soft*4.+light*1.2);
   vec3 col=mix(vec3(.14,.86,.69),vec3(.002,.25,.51),reef);
   col=mix(col,vec3(.005,.108,.31),smoothstep(15.,38.,d)*.72);
   float reefPatch=smoothstep(.37,.84,n(p*.125)+.09*light);
   col=mix(col,vec3(.01,.58,.54),reefPatch*reef*.53);
   col*=.74+.28*soft+.19*a+.14*b;
   col+=vec3(.28,.29,.19)*smoothstep(.72,.93,b)*smoothstep(.18,.84,soft);
   float lace=abs(n(p*2.2+vec2(a*.48,.18*t))-n(p*2.-vec2(.19*t,b*.41)));
   col+=vec3(.27,.29,.18)*(1.-smoothstep(.0,.06,lace))*(1.-reef)*.75;
   vec3 viewDir=normalize(cameraPosition-w);
   float fres=pow(max(0.,1.-viewDir.y),3.);
   float sun=max(0.,dot(normalize(vec3(.72,.47,.6)),viewDir));
   float patchLight=smoothstep(.22,.69,n(p*.26+vec2(.13*t,.02*t)));
   float glint=smoothstep(.76,.93,a*.46+b*.54);
   float trail=pow(sun,32.)*(.25+patchLight);
   col+=vec3(.85,.96,1.)*(glint*(.16+patchLight*.48)+.066*a);
   col+=vec3(1.,.88,.59)*(trail*(.17*a+5.4*glint+1.23*smoothstep(.72,.98,b)));
   col=mix(col,skyCol,fres*.59);
   float foam=1.-smoothstep(.04,.31,abs(d-8.06-.22*sin(t*1.6+soft*4.)-a*.42));
   col=mix(col,vec3(.85,1.,.93),foam*(.34+.59*b)+.68*(1.-smoothstep(7.7,8.13,d)));
   float fog=1.-exp(-.00029*dot(cameraPosition-w,cameraPosition-w));
   gl_FragColor=vec4(mix(col*mix(vec3(.035,.075,.167),vec3(1.),tint),skyCol,fog),1.);
   #include <colorspace_fragment>
  }`}))
 water.rotation.x=-pi/2;water.position.y=seaY;scene.add(water);return sky
}
function grain(mat,t){
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uTime=t;shader.uniforms.cutout=cutout;shader.uniforms.focusY=focusY
  const breeze=mat.name==='Breeze'
  shader.vertexShader='varying vec3 loc;uniform float uTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   loc=position;
   ${breeze?'transformed.x+=sin(uTime*1.76+position.z*2.2+position.x)*.046*max(0.,position.y);transformed.y+=.044*cos(position.x*1.95+uTime*2.1)*min(1.,abs(position.z));':''}`)
  shader.fragmentShader='uniform vec4 cutout;uniform float focusY;varying vec3 loc;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if(cutout.w>1. && -vViewPosition.z> -focusY+.48){
    float dd=length((gl_FragCoord.xy-cutout.xy)/vec2(.65,1.))/cutout.w;
    float noise=fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)));
    if(noise>.14+smoothstep(.59,1.2,dd))discard;
   }
   vec3 f=fract(loc*vec3(83.23,153.3,124.91));f+=dot(f,f.yzx+19.2);
   float m=fract((f.x+f.y)*f.z);
   diffuseColor.rgb*=.91+.18*m;
   ${mat.name==='Cedar'?'diffuseColor.rgb*=.94+.08*sin(loc.y*136.+loc.z*92.+2.8*sin(loc.x*4.+loc.y*12.));':''}`)
 }
 mat.customProgramCacheKey=()=>mat.name
}
function radial(){
 const c=document.createElement('canvas');c.width=c.height=64
 const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32)
 for(const [a,b] of [[0,1],[.47,.65],[1,0]])g.addColorStop(a,'rgba(255,255,255,'+b+')')
 x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)
}
function environment(){
 const c=document.createElement('canvas');c.width=512;c.height=256
 const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256)
 for(const [n,v] of [[0,'#7dbbff'],[.46,'#fffbee'],[.51,'#4c8291'],[.8,'#ce9961'],[1,'#f3c98c']])g.addColorStop(n,v)
 x.fillStyle=g;x.fillRect(0,0,512,256)
 x.fillStyle='white';x.fillRect(45,28,109,33);x.fillRect(254,39,94,58)
 const e=new T.CanvasTexture(c);e.mapping=T.EquirectangularReflectionMapping;e.colorSpace=T.SRGBColorSpace;return e
}
export async function makeView(canvas){
 let rng=41
 const rnd=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 const small=()=>innerWidth<700||innerHeight<520
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.075,205),t={value:0}
 scene.environment=environment();scene.environmentIntensity=.43
 const sun=new T.DirectionalLight(0xffefd7,2.38)
 sun.castShadow=true;sun.shadow.mapSize.setScalar(small()?1024:1536)
 Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:44})
 sun.shadow.bias=-.00036;sun.shadow.normalBias=.013;sun.shadow.radius=2
 const hemi=new T.HemisphereLight(0xfffaff,0xffdca1,1.47);scene.add(sun,sun.target,hemi)
 const [assets,addon,motion]=await Promise.all([new GLTFLoader().loadAsync('oboz.glb'),new GLTFLoader().loadAsync('laguna.glb'),fetch('motion.json').then(r=>r.json())])
 // Correct the pick-up swing about Blender's shoulder pivots. Grip closes on the object at the low point.
 for(const [j,key] of motion.pick.entries()){
  const phase=pi*j/24,h=sin(phase)**2,lift=Math.max(0,sin((j-12)*pi/12))
  for(const side of ['P','L']){
   for(const [part,rot] of [['ramie',-1.42*h-.56*lift],['lokiec',-.32*h-.57*lift],['nadg',-.065*h]]){
    const tr=key['e_'+part+'_'+side]
    const q=new T.Quaternion().setFromEuler(new T.Euler(rot,0,part==='ramie'?(side==='P'?-1:1)*.15*(1-h):0))
    tr.splice(3,4,...q.toArray())
   }
  }
 }
 const base=assets.scene;base.add(addon.scene)
 base.traverse(o=>{
  if(!o.isMesh)return
  o.castShadow=true;o.receiveShadow=true
  let m=o.material
  if(['Cedar','Breeze','Atoll','Porcelain'].includes(m.name))grain(m,t)
  if(m.name==='edek_helm'){m.side=T.FrontSide;m.envMapIntensity=1.15}
  if(m.name==='edek_led'||m.name==='edek_belka'){m.emissive.setRGB(.22,1.62,2);m.emissiveIntensity=1}
 })
 function copy(n){
  let o=base.getObjectByName(n)
  if(!o)throw Error('Missing '+n)
  return o.clone()
 }
 const disk=radial(),shadeGeo=new T.PlaneGeometry(1,1),shadeMat=new T.MeshBasicMaterial({map:disk,color:0x492a21,transparent:true,opacity:.36,depthWrite:false})
 function shadow(parent,x,z,w,d=w,y=.016){
  const o=new T.Mesh(shadeGeo,shadeMat);o.rotation.x=-pi/2;o.position.set(x,y,z);o.scale.set(w,d,1);parent.add(o);return o
 }
 function put(parent,n,x,y,z,yaw=0,s=1){
  const o=copy(n);o.position.set(x,y,z);o.rotation.y=yaw;o.scale.setScalar(s);parent.add(o);return o
 }
 const floors=[],coasts=[],origins=[],land=[],resources=[],homes=[],plots=[],sails=[],parts=[],birds=[],buoys=[],avatars=new Map
 function batch(parent,n,list,cast=true){
  if(!list.length)return
  let src=base.getObjectByName(n)
  const o=new T.InstancedMesh(src.geometry,src.material,list.length),dummy=new T.Object3D()
  o.castShadow=cast;o.receiveShadow=cast
  list.forEach(([x,y,z,rot=0,w=1,h=w,d=w],i)=>{
   dummy.position.set(x,y,z);dummy.rotation.y=rot;dummy.scale.set(w,h,d);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix)
  });parent.add(o);return o
 }
 for(let i=0;i<3;i++){
  const a=i*delta,g=group(scene)
  g.rotation.y=a;g.position.set(radius*sin(a),0,radius*cos(a));land.push(g);origins.push(new T.Vector2(g.position.x,g.position.z))
  floors.push(put(g,'Island'+i,0,0,0));const coast=group(g);coasts.push(coast)
  const grass=[],pebbles=[],rocks=[],bushes=[]
  const crest=[],foliage=[]
  for(let n=0;n<10;n++){
   const a=n*2.39996+i,x=sin(a)*6.45,z=cos(a)*6.45
   if(z>4.5||Math.abs(x)<1.9)continue
   const c=[x,.012,z,a,.56+.3*sin(n)*sin(n)]
   if(i===1){crest.push(c);foliage.push([x-.25,0,z,a,.68])}
   if(i===2){foliage.push([x,0,z,0,1.35],[x+.4,0,z-.2,a,1.15])}
  }
  batch(g,'Coral',crest);batch(g,'Bloom',foliage)
  for(let j=0;j<175;j++){
   let f=rnd()*tau,l=2.1+rnd()*4.32,x=sin(f)*l,z=cos(f)*l
   if(Math.abs(x)>1&&Math.abs(z+1)>.72)grass.push([x,.012,z,f,.36+rnd()*.66])
   l=6.17+rnd()*1.53;pebbles.push([l*sin(f),l<7?.009:-.059,l*cos(f),f,.22+rnd()*.79])
  }
  for(const [j,[x,z]] of R.trees.entries()){
   const scale=(.8+rnd()*.42)*(i===2?1.18:i===1?.83:1),ang=rnd()*tau
   for(const n of ['Trunk','Fronds']){
    let tree=put(g,n+(j%2),x,0,z,ang,scale)
    tree.userData.palm=j
   }
   shadow(g,x,z,2.2).userData.palm=j;if(j>=6)continue
   for(let b=0;b<5;b++){
    let f=b*tau/5,x1=x+.67*sin(f),z1=z+.67*cos(f)
    const growth=.44+rnd()*.81
    const open=R.items[i].some(([rx,rz])=>Math.abs(rx-x1)<1.07&&z1-rz>-.3&&z1-rz<1.38)
    bushes.push([x1,0,z1,f,open?growth*.34:growth*(Math.abs(x1)<Math.abs(x)?.52:.9)])
   }
   if(j===0||j===3||j===5)rocks.push([x*1.25,-.28,z*1.24,rnd()*tau,.7+rnd()*.54])
  }
  for(let j=0;j<10;j++){
   const a=j*2.4+i,d=8.6+rnd()*3
   if(Math.abs(sin(a))>.22&&cos(a)*d<4)rocks.push([sin(a)*d,-.63,cos(a)*d,a,.48+rnd()])
  }
  batch(g,'Bloom',bushes);batch(coast,'Pebbles',pebbles,false);batch(coast,'Grass',grass,false);batch(coast,'Rock',rocks)
  resources[i]=R.items[i].map(([x,z,n],j)=>{
   const obj=group(g);obj.position.set(x,.023,z)
   const m=put(obj,R.props[n],0,0,0,j*7.9,n<4?.97:1.04)
   if(n===2)m.rotation.z=.1
   shadow(obj,0,0,1.09,.77);return obj
  })
  let pier=put(g,'Pier',0,0,5.25)
  if(i===0)homes[1]=pier
  const boat=put(g,'Launch',0,seaY,10.96,pi)
  sails.push(boat)
  if(i>0){put(g,'Crate',-1.42,.01,5.37,.35);put(g,'Crate',-2,.01,5.67,1,.72)}
 }
 // Small karst stacks inside the reef are distinct from the navigable islands.
 for(let i=0;i<3;i++){
  const g=land[i],h=group(g)
  for(const [j,x,z,w] of [[0,-11,-19,4.2],[1,8,-25,5.75],[2,17,-8,2.7],[3,-14,-6,3.8]]){
   const f=put(h,'Peak'+((i+j)%3),x,-.69,z,j*2.7+i*.39,w);f.scale.y*=1+.17*i
   f.scale.z*=.86+.25*sin(2.4*j+i)
   if(j===1||j===3){
    let shoulder=put(h,'Peak'+((i+j+2)%3),x-w*.74,-1.05,z+1.36,j*1.1,w*.62)
    shoulder.scale.y*=j===1?1.39:.85
    put(h,'Bloom',x-w*.53,.04,z+w*.44,j,1.3)
   }
   const c=put(h,'Peak'+((i+j+1)%3),x+w*.91,-1.2,z-1,j*.48,w*.73)
   if(j===0||j===2){
    let u=group(h);u.position.set(x+w*.16,w*(.77+.14*i)-.64,z)
    put(u,'Trunk0',0,0,0,j,.8);put(u,'Fronds0',0,0,0,j,.8)
   }
  }
 }
 const sky=ocean(scene,t,origins)
 const camp=campView({scene,land,group,put,shadow,disk,base})
 let planning=null
 function point(x,y){
  ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},camera)
  let hit=ray.ray.intersectPlane(plane,V());if(!hit)return
  hit=land[k].worldToLocal(hit)
  return [hit.x,hit.z]
 }
 for(let i=0;i<3;i++){
  let ps=[],clouds=[]
  for(let j=0;j<19;j++){
   const a=tau*(j*3+i)/57,d=75+rnd()*26,w=4+rnd()*8
   ps.push([d*sin(a),-1,d*cos(a),a,w,2+rnd()*13,w])
   clouds.push([sin(a)*76,9+22*rnd(),cos(a)*76,a,6+rnd()*9,3+6*rnd(),8])
  }
  ps.push([sin(i*2.1+.63)*18,-1,cos(i*2.1+.63)*18,i,4,7+i*2,4.7])
  batch(scene,'Peak'+i,ps,false);batch(scene,'Cloud',clouds,false)
 }
 const playerCols=[0xff673a,0x24eeff,0xa384ff,0xfed440,0xfc63be]
 for(let j=0;j<12;j++)birds.push(put(scene,'Gull',0,0,0,0,.62+rnd()*.46))
 for(let i=0;i<9;i++){
  const [k,x,z,,n]=R.sites[i],l=land[k]
  if(n==='Launch')continue
  if(i!==1){
   const f=group(l);f.position.set(x,0,z);f.rotation.y=x<0?.29:x>0?-.3:0
   put(f,n,0,0,0);shadow(f,0,0,4.28,3.85)
   put(f,'Bloom',1.26,0,.91,.2,.77);put(f,'Bloom',-1.36,0,.84,0,.85)
   if(i===8)put(f,'Glow',0,0,0)
   if(i===7)put(f,'Crate',1,.02,1.4,.74,.72)
   homes[i]=f
  }
  plots[i]=put(l,'Plan',x,.01,z,pi*.25,i===1?.7:1)
 }
 const assemblies=new Map()
 for(const name of ['Home0','Home1','Home2','Tower','Pier']){
  const src=base.getObjectByName(name).geometry
  assemblies.set(src,courses(src))
 }
 const prizes=[]
 for(let k=0;k<3;k++){
  const g=group(land[k])
  for(let i=0;i<2;i++){
   const name=i?'Festival':'Lantern'
   if(!base.getObjectByName(name))continue
   const h=group(g)
   if(i)put(h,name,0,0,4.52)
   else for(const s of [-1,1])put(h,name,s*1.04,0,5.47)
   prizes.push([h,k*4+(i?4:2)])
  }
 }
 const lantern=group(land[0]);lantern.position.set(0,4.09,-4.75)
 const beamGeo=new T.ConeGeometry(1.71,12,24,1,true);beamGeo.rotateX(-pi/2);beamGeo.translate(0,0,6)
 const beam=new T.Mesh(beamGeo,new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  vertexShader:'varying float power;void main(){power=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying float power;void main(){gl_FragColor=vec4(1.,.83,.32,.115*power*power);}'
 }));lantern.add(beam)
 const beacon=new T.Sprite(new T.SpriteMaterial({map:disk,color:0xffe281,transparent:true,opacity:.75,depthWrite:false,blending:T.AdditiveBlending}))
 beacon.scale.set(2.35,2.35,1);lantern.add(beacon)
 const mark=new T.Group;scene.add(mark)
 const ring=new T.Mesh(new T.TorusGeometry(.61,.038,7,48),new T.MeshBasicMaterial({color:0xfff3a5}))
 ring.rotation.x=pi/2;mark.add(ring)
 const sparkGeo=new T.IcosahedronGeometry(.055,0),sparks=[0xffef9c,0xffffff,0xfc7f39,0x7bdeae].map(c=>new T.MeshBasicMaterial({color:c}))
 function burst(x,y,z,n=22,s=1){
  for(let i=0;i<n;i++){
   const o=new T.Mesh(sparkGeo,sparks[i%4]);o.position.set(x,y,z);o.scale.setScalar(s*(.55+rnd()));scene.add(o)
   parts.push({o,v:V(rnd()*3-1.5,1.5+3*rnd(),rnd()*3-1.5).multiplyScalar(s),life:.42+rnd()*.42})
  }
 }
 const arcPoint=(a,lane,h=seaY)=>V(sin(a)*(radius+11+lane),h,cos(a)*(radius+11+lane))
 for(let j=0;j<4;j++){
  const pair=[]
  for(let s of [-1,1])pair.push(put(scene,'Buoy',0,0,0,0,1.28))
  let m=ring.clone();m.material=new T.MeshBasicMaterial({color:0xfff5a5});m.scale.setScalar(1.42);scene.add(m);pair.push(m);buoys.push(pair)
 }
 let q=new T.Quaternion(),tmp=new T.Quaternion(),vec=V()
 function pose(a,name,time,dt){
  const u=(time%1)*24,i=Math.floor(u),l=motion[name][i],r=motion[name][i+1],f=u-i
  for(const [id,o] of a.rig){
   let A=l[id],B=r[id]
   if(!A||!B)continue
   q.fromArray(A,3).slerp(tmp.fromArray(B,3),f)
   o.quaternion.slerp(q,1-Math.exp(-dt*39))
   vec.set(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f)
   o.position.lerp(vec,1-Math.exp(-dt*39))
  }
 }
 const wakeGeo=new T.PlaneGeometry(1,1),wakeMat=new T.MeshBasicMaterial({map:disk,color:0xdfFFFF,transparent:true,opacity:.67,side:T.DoubleSide,depthWrite:false})
 function avatar(id){
  const body=group(scene),model=put(body,'e_root',0,0,0),boat=put(body,'Launch',0,0,0,pi),sh=shadow(body,0,0,1.05,.64)
  const rig=Object.keys(motion.idle[0]).map(n=>[n,model.getObjectByName(n)]).filter(x=>x[1])
  const halo=ring.clone();halo.scale.setScalar(.66);halo.position.y=.025;halo.material=ring.material.clone();body.add(halo)
  const wake=new T.InstancedMesh(wakeGeo,wakeMat,150);wake.frustumCulled=false;scene.add(wake)
  const a={body,model,boat,sh,rig,halo,wake,trail:[],angle:0,walk:0,run:0,phase:0,age:99,slot:0,id,step:0}
  avatars.set(id,a);return a
 }
 const dummy=new T.Object3D,ray=new T.Raycaster,plane=new T.Plane(V(0,1,0),0)
 const target=V(),eye=V(),look=V(),at=V()
 let old='',lastSeq=-1,k=0,mode='menu',lastTime=0,markWorld=V(),focus=-1,active=null,fps=0,lastRoof=-1
 function resize(){
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio,small()?1.45:1.28,Math.sqrt(1760000/(innerWidth*innerHeight))))
  renderer.setSize(innerWidth,innerHeight,false)
 }
 resize();addEventListener('resize',resize)
 function screen(pos){
  const v=pos.clone().project(camera)
  return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2,v.z]
 }
 function tap(x,y){
  ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},camera)
  let hit=ray.ray.intersectPlane(plane,V());if(!hit)return
  hit=land[k].worldToLocal(hit)
  const cursor=new T.Vector2(x,y)
  for(const [u,v,r,t,code] of R.structures(active,k)){
   const top=t===6?2.45:t===15?1.44:1
   const A=screen(land[k].localToWorld(V(u,0,v))),B=screen(land[k].localToWorld(V(u,top,v)))
   if(Math.abs(x-A[0])<Math.max(22,Math.abs(A[1]-B[1])*.57)&&y>=B[1]-8&&y<=A[1]+4)return [98,code,t]
  }
  for(const [u,v,j,on] of C.liveTrees(active,k)){
   if(!on)continue
   const A=screen(land[k].localToWorld(V(u,0,v))),B=screen(land[k].localToWorld(V(u,2.55,v)))
   if(Math.abs(x-A[0])<23&&y>=B[1]&&y<=A[1])return [11,j]
  }
  let idx=-1,least=1e3
  for(let [i,o] of resources[k].entries())if(o.visible){
   let [u,v]=screen(o.getWorldPosition(V()).add(V(0,.2,0))),d=Math.hypot(u-x,v-y)
   if(d<Math.max(31,innerHeight*.057)&&d<least){idx=i;least=d}
  }
  if(focus===99&&Math.hypot(hit.x-mark.position.x,hit.z-mark.position.z)<1.9)return [1,99]
  if(idx<0&&!R.inLand(active,k,hit.x,hit.z,-.92)&&!(Math.abs(hit.x)<1.73&&hit.z>5))return [16]
  return idx<0?[2,hit.x,hit.z]:[1,idx]
 }
 function render(s,id,m,dt,zoom=1,plan=null){
  planning=plan
  active=s;mode=m
  const menu=m==='menu',sea=!menu&&s.sea>0,now=t.value+=dt
  k=menu?0:R.isle(s)
  const world=land[k],p=s.crew[id]||Object.values(s.crew)[0]||R.newPlayer()
  const step=menu?0:s.stage,thin=camera.aspect<.87
  const angling=!!p.fishing||!!(p.haul&&p.busy)
  const inside=!!p.inside,sceneID=[menu,k,!!sea,inside,!!plan,angling].join('.'),change=old!==sceneID;old=sceneID
  const track=delta*(k+s.sea/R.dur)
  const player=menu?{...R.newPlayer(),x:0,z:7.6,angle:-.27}:p
  const daylight=menu?.91:C.light(s)
  tint.value=daylight;sunset.value=menu?.29:sin(pi*daylight)
  scene.fog.color.setHex(0x243b69).lerp(new T.Color(0x9fe0ee),daylight).lerp(new T.Color(0xff937d),sunset.value*.44)
  sun.intensity=inside?1.46:.58+1.86*daylight
  sun.color.setHex(0xa6c8ff).lerp(new T.Color(0xffefd7),daylight).lerp(new T.Color(0xff9f58),sunset.value)
  hemi.intensity=inside?1.22:.52+.95*daylight
  hemi.color.setHex(0x89b3ff).lerp(new T.Color(0xfffaff),daylight)
  hemi.groundColor.setHex(0x6353ac).lerp(new T.Color(0xffdca1),daylight)
  scene.environmentIntensity=.14+.29*daylight
  camp.update(s,k,p,menu,sea,now,plan,dt)
  for(let i=0;i<3;i++){
   land[i].visible=!inside&&(i===k||sea||menu)
   const f=menu?0:C.growth(s,i),r=1+f/6.81
   radii.value[i]=r
   origins[i].set((radius-f)*sin(i*delta),(radius-f)*cos(i*delta))
   floors[i].scale.set(r,1,r);coasts[i].scale.set(r,1,r)
   floors[i].position.z=coasts[i].position.z=-f
   const blocks=R.structures(s,i)
   resources[i].forEach((o,j)=>o.visible=!menu&&R.available(s,i,j,blocks))
   sails[i].visible=!sea&&(menu||step>=2||i>0)
   sails[i].position.y=seaY+.055*sin(now*2.2+i);sails[i].rotation.z=.046*sin(now*1.5+i)
  }
  homes.forEach((g,i)=>{
   if(R.isHome(i)){
    const [,x,z]=R.lot(s,i),roof=s.spots[i]?.[3]??(i===0?s.roof:i===5?2:1)
    g.position.set(x,0,z);g.rotation.y=R.yaw(s,i);plots[i].position.set(x,.01,z)
    if(g.children[0].name!=='Home'+roof){
     g.remove(g.children[0]);put(g,'Home'+roof,0,0,0);g.children.unshift(g.children.pop())
    }
   }
   g.visible=menu||i<step
   plots[i].visible=!menu&&step===i&&!sea&&!plan&&!R.isHome(i)
   let f=!menu&&s.delay>0&&s.event?.type==='build'&&i===s.event.n?R.limit(1-s.delay/1.12,0,1):1
   f=R.limit((f-.25)/.75,0,1)
   g.visible=g.visible&&f>0
   const mesh=i===1?g:g.children[0]
   if(!mesh.userData.whole)mesh.userData.whole=mesh.geometry
   const src=mesh.userData.whole
   if(f<1&&f>0){
    const {g:partial,rows,top}=assemblies.get(src)
    const y=top*(.1+f*1.08)
    let count=0
    for(const [height,n] of rows){if(height>y)break;count=n}
    partial.setDrawRange(0,count)
    mesh.geometry=partial
   }else mesh.geometry=src
   if(i!==1)for(let k=2;k<g.children.length;k++)g.children[k].visible=f>.73
  })
  lantern.visible=menu||step===9;lantern.rotation.y=now*.81;beacon.material.opacity=.62+.18*sin(3*now)
  const badges=Math.max(...Object.values(s.crew).map(p=>p.stars),0)
  for(const [h,goal] of prizes)h.visible=menu||badges>=goal
  let ids=menu?{'album':player}:s.crew
  for(const [id,a] of avatars){a.body.visible=!!ids[id];a.wake.visible=false}
  for(const [key,b] of Object.entries(ids)){
   const a=avatars.get(key)||avatar(key),mine=menu||key===id
   const {body,model,boat,sh,halo,wake}=a
   const high=menu||((step>=2||k>0)&&b.z>5.1&&Math.abs(b.x)<.92)
   body.visible=(b.inside||0)===(p.inside||0);if(!body.visible)continue;boat.visible=!!sea;sh.visible=!sea;halo.visible=!menu&&!sea&&Object.keys(ids).length>1
   halo.material.color.setHex(playerCols[b.slot]);a.slot=b.slot
   const weight=change||!a.init?1:1-Math.exp(-dt*(mine?24:12));a.init=true
   if(sea){
    const ang=track+(mine?0:(b.slot-p.slot)*.069)
    body.position.lerp(arcPoint(ang,b.lane,seaY+.055*sin(now*3.1+b.slot)),weight)
    body.rotation.y=ang+pi*.5-Math.atan(b.vel*.078);body.rotation.z=.026*sin(now*3.4)-b.vel*.021;body.rotation.x=.021*sin(now*4)-.035
    model.position.set(0,.105,.094);model.scale.setScalar(1.09)
    wake.visible=true
    if(change)a.trail.length=0
    if(!a.trail[0]||now-a.trail[0][0]>.014)a.trail.unshift([now,ang,b.lane])
    if(a.trail.length>80)a.trail.pop()
    let h=0
    for(let i=0;i<150;i++){
     let u=i/150,side=i%2?1:-1
     while(h+1<a.trail.length&&now-a.trail[h][0]<u*.98)h++
     let [,angle,lane]=a.trail[h]
     let spread=.45+1.64*u+.23*sin(i*77+now*5)+.19*cos(i*24)
     dummy.position.copy(arcPoint(angle-.009-u*.018,lane+side*spread,seaY+.088+.045*sin(i*.27+now*5)))
     dummy.rotation.set(-pi/2,0,-angle+sin(i*77+now)*.49)
     const amp=(.57+.39*sin(i*3.48+now*3.13))*(1-u*u)
     dummy.scale.set(amp*1.56,amp*(.67+u),1)
     dummy.updateMatrix();wake.setMatrixAt(i,dummy.matrix)
    }
    wake.instanceMatrix.needsUpdate=true
   }else{
    body.position.lerp(inside?V(b.ix||0,18.028,b.iz||0):world.localToWorld(V(b.x,high?.105:0,b.z)),weight)
    let diff=b.angle-a.angle;a.angle+=Math.atan2(sin(diff),cos(diff))*(change?1:1-Math.exp(-dt*15))
    body.rotation.set(0,a.angle+(inside?0:k*delta),0);model.position.set(0,0,0);model.scale.setScalar(menu?1.54:1.36)
   }
   const name=sea||b.fishing?'boat':b.action==='pick'?'pick':b.action==='cheer'?'cheer':b.walk>.1?'walk':'idle'
   if(name!==a.name){a.name=name;a.phase=0}
   a.phase+=dt*(name==='walk'?Math.min(3,b.walk/.738):name==='pick'?1/.67:name==='cheer'?1/1.05:.33)
   a.bend=(a.bend||0)+(Math.abs(b.vel)*.175-(a.bend||0))*(1-Math.exp(-dt*7))
   const bob=.5+.5*sin(a.phase*tau)
   const phase=sea?1.0+Math.asin(R.limit(bob*2-1-a.bend*.83,-1,1))/tau:a.phase
   pose(a,name,phase,dt)
   if(sea){
    const shift=b.vel*.032
    const base=motion.boat[Math.floor((phase%1)*24)]
    model.getObjectByName('e_tulow').quaternion.fromArray(base.e_tulow,3)
    model.getObjectByName('e_glowa').quaternion.fromArray(base.e_glowa,3)
    model.getObjectByName('e_tulow').rotateZ(shift)
    model.getObjectByName('e_glowa').rotateY(-shift*.9)
    for(let arm of ['L','P']){
     let shoulder=model.getObjectByName('e_ramie_'+arm)
     shoulder.quaternion.fromArray(base['e_ramie_'+arm],3);shoulder.rotateZ(-shift)
    }
   }
   if(!sea&&b.action==='pick'&&b.busy<=.33&&s.event?.id===key&&s.event.type==='get'){
    if(a.item?.name!==R.props[s.event.n]){
     if(a.item)body.remove(a.item)
     a.item=put(body,R.props[s.event.n],0,0,0)
    }
    const index=R.items[k].findIndex(x=>x[0]===s.event.x&&x[1]===s.event.z)
    const twist=index*7.9-a.angle
    a.item.rotation.y=Math.atan2(sin(twist),cos(twist))*R.limit((b.busy-.09)/.24,0,1)
    a.item.visible=true
    const l=model.getObjectByName('e_nadg_L'),r=model.getObjectByName('e_nadg_P')
    const grip=body.worldToLocal(l.localToWorld(V(0,-.076,0)).lerp(r.localToWorld(V(0,-.076,0)),.5))
    a.item.position.copy(grip);a.item.position.y-=.205;a.item.position.z+=.035
    a.item.scale.setScalar(Math.min(.97,b.busy*4.8))
   }else if(a.item)a.item.visible=false
   camp.action(a,b,now,dt,s,key)
   if(mine)target.copy(body.position)
  }
  for(let [j,list] of buoys.entries())for(let [n,o] of list.entries()){
   o.visible=!!sea
   if(sea){
    let a=(k+(j+1)/5)*delta
    let baseLane=R.gates[k][j]+[-1.31,1.31,0][n],bend=0
    if(n!==2){
     const forward=(track-a)*46
     const lateral=p.lane-baseLane
     const near=R.limit(1-(Math.abs(forward)-1.25)/2.5,0,1)
     const side=baseLane>=p.lane?1:-1
     bend=side*Math.max(0,1.36-Math.abs(lateral))*near
     o.rotation.z=.35*bend
    }else{
     let age=s.sea-(j+1)*R.dur/5
     if(age>=0){
      const ok=p.bell===j+1
      o.visible=age<.34
      o.material.color.setHex(ok?0x55ffbb:0xff7645)
      o.scale.setScalar(Math.max(.01,1.42+age*(ok?4:-4)))
     }else{o.scale.setScalar(1.42);o.material.color.setHex(0xffed75)}
    }
    o.position.copy(arcPoint(a,baseLane+bend,seaY+(n===2?.83:.01)+sin(now*3+j)*.065))
    if(n!==2){
     const fwd=Math.abs((track-a)*46)
     if(fwd<2.6&&Math.abs(baseLane-p.lane)<1.17)o.position.y-=.91*R.limit((2.6-fwd)/.82,0,1)*R.limit((1.17-Math.abs(baseLane-p.lane))*3,0,1)
    }
    o.rotation.y=a+(n===2?pi/2:0)
    if(n===2)o.rotation.x=0
   }
  }
  sky.position.copy(camera.position)
  if(!menu&&s.seq!==lastSeq&&s.event){
   let e=s.event,pos=world.localToWorld(V(e.x,.32,e.z))
   if(['get','build','timber','catch','grow','place','ignite'].includes(e.type))burst(pos.x,pos.y,pos.z,e.type==='get'?13:e.type==='catch'?9:44,e.type==='get'?.55:e.type==='catch'?.84:1.5)
  }
  lastSeq=s.seq
  for(let i=parts.length-1;i>=0;i--){
   let a=parts[i];a.life-=dt;a.o.position.addScaledVector(a.v,dt);a.v.y-=dt*8;a.o.rotation.x+=dt*8
   if(a.life<0||a.o.position.y<-.05){scene.remove(a.o);parts.splice(i,1)}
  }
  birds.forEach((o,i)=>{const a=now*(.08+i*.001)+i*2.4;o.position.set(24*sin(a)+19*sin(i*2),4+sin(i)*2+.6*cos(4*a),27*cos(a)+17*cos(i*2));o.rotation.set(.16*sin(2*a),a-pi/2,.27*sin(4*a))})
  focus=R.next(s,p)
  mark.visible=!menu&&!sea&&!inside&&!plan&&!angling&&!(R.isHome(s.stage)&&focus===99)&&(step<9||R.touring(s))&&focus>=0
  if(mark.visible){
   let [x,z]=focus===99?R.site(s).slice(1,3):R.items[k][focus]
   if(mark.parent!==world)world.add(mark)
   mark.position.set(x,focus===99&&z>5?.151:.045,z)
   mark.scale.setScalar((focus===99?1.95:1)*(.97+.08*cos(now*4)))
   markWorld=world.localToWorld(V(x,.93+.12*sin(now*3),z))
  }
  if(menu){
   let yaw=.43+.075*sin(now*.21)
   eye.set(4.7*sin(yaw),2.02,7.6+4.7*cos(yaw)+.8).add(world.position)
   look.copy(world.position).add(V(-.15,1.06,6.8))
   camera.fov=thin?47:38
  }else if(inside){
   eye.set(0,22.26,thin?8.23:6.82);look.set(0,18.97,0);camera.fov=thin?65:46
  }else if(plan){
   const f=C.growth(s,k)
   const d=(6.92+f)*(thin?1.19/camera.aspect:1.25)
   const center=world.localToWorld(V(0,0,-f+.33))
   eye.copy(center).add(V(0,1.71*d,.62*d).applyAxisAngle(up,k*delta))
   look.copy(center);camera.fov=65
  }else if(angling){
   eye.copy(target).add(V(thin?4:4.7,2.92,-1.69).applyAxisAngle(up,k*delta))
   look.copy(target).add(V(0,.61,1.13).applyAxisAngle(up,k*delta));camera.fov=thin?71:46
  }else if(sea){
   eye.copy(target).add(V(-cos(track)*(thin?6.6:5.7),thin?4.65:3.88,sin(track)*(thin?6.6:5.7)))
   const center=arcPoint(track+.067,p.lane*.61,.18)
   if(thin){eye.addScaledVector(V(sin(track),0,cos(track)),-p.lane*.32);center.addScaledVector(V(sin(track),0,cos(track)),.29)}
   look.copy(center);camera.fov=thin?59:49
  }else{
   const high=s.delay&&s.event?.type==='build'?sin(pi*s.delay/1.12):0
   let d=(thin?(Object.keys(ids).length>1?1.32:1.21):1)*(1+high*.19)*zoom
   at.copy(target).sub(world.position).multiplyScalar(zoom<.95?.99:.91).add(world.position)
   if(thin&&Object.keys(ids).length>=2&&!s.delay){
    const near=Object.values(ids).filter(b=>!b.inside&&Math.hypot(b.x-p.x,b.z-p.z)<4.4)
    if(near.length>=2){
     const x=near.reduce((v,b)=>v+b.x,0)/near.length,z=near.reduce((v,b)=>v+b.z,0)/near.length
     const gap=Math.hypot(x-p.x,z-p.z)
     const factor=near.length===2?Math.min(1,Math.max(0,(2.2-gap)*1.32)):Math.min(1,Math.max(0,1.36-gap*.31))
     at.lerp(world.localToWorld(V(x,0,z)),.61*factor)
     d*=1+(near.length===2?.14:.29)*factor
    }
   }
   if(thin&&s.delay&&['build','place'].includes(s.event?.type)){
    const factor=Math.min(1,s.delay*3)
    const b=world.localToWorld(V(s.event.x,0,s.event.z))
    at.lerp(b,factor*.46);d=Math.max(d,1.66*factor)
   }
   eye.copy(at).add(V(0,4.52,6.78).applyAxisAngle(V(0,1,0),k*delta).multiplyScalar(d))
   look.copy(at).add(V(0,.42,-.62).applyAxisAngle(V(0,1,0),k*delta))
   camera.fov=thin?51:45
  }
  camera.position.lerp(eye,change?1:1-Math.exp(-dt*7))
  camera.lookAt(look);camera.updateProjectionMatrix()
  const sunTime=(C.hour(s)-12)*pi/12
  const dx=menu?-7:sin(sunTime)*10
  sun.position.copy(target).add(V(dx,inside?10:7+daylight*5,5));sun.target.position.copy(target)
  camera.updateMatrixWorld()
  const projected=target.clone().add(V(0,.85,0))
  const depth=projected.clone().applyMatrix4(camera.matrixWorldInverse).z
  const sc=screen(projected),ratio=renderer.getPixelRatio()
  cutout.value.set(sc[0]*ratio,(innerHeight-sc[1])*ratio,0,menu||sea||inside||plan?0:ratio*innerHeight*.155/zoom)
  focusY.value=-depth
  renderer.render(scene,camera)
  const tags=[]
  if(!menu)for(const [key,b] of Object.entries(ids)){
   let a=avatars.get(key)
   if(a&&a.body.visible&&key!==id)tags.push([key,screen(a.body.position.clone().add(V(0,1.92,0))),playerCols[b.slot]])
  }
  return {hero:sc,pin:mark.visible?screen(markWorld):null,tags,draws:renderer.info.render.calls,tris:renderer.info.render.triangles}
 }
 function roomPoint(x,y){
  ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},camera)
  let hit=ray.ray.intersectPlane(new T.Plane(up,-18),V())
  return hit?[hit.x,hit.z]:null
 }
 return {render,tap,point,roomPoint,renderer,camera,base}
}
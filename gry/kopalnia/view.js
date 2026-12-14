import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
import {RoomEnvironment} from './RoomEnvironment.js'
import {index,valid,level,delta,rand,H,weight,cap,sites} from './simulation.js?v=27b'
const V=T.Vector3,C=T.Color,PI=Math.PI,{sin,cos,min,max,abs}=Math
const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>max(0,min(1,x)),ease=x=>x*x*(3-2*x)
export const colors=['#ffa338','#42f4ed','#ff61ab'],team=['#ffdc83','#5beafa','#ff83b0','#bbffa0','#dfbaff']
export function playerLabel(s,p,name,brief=false){
 const displayed=id=>brief?name(id).split(' ').at(-1):name(id)
 const label=displayed(p.id)
 return s.p.some(k=>k.i!==p.i&&displayed(k.id)===label)?label+' '+(p.i+1):label
}
const hues=[0x956545,0x3c80a8,0x843557],mist=[0x071c2b,0x081d36,0x261126]
const target=(obj,v)=>obj.position.copy(v)
export async function makeView(canvas){
 const web=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 web.toneMapping=T.ACESFilmicToneMapping;web.toneMappingExposure=1.06
 web.shadowMap.enabled=true;web.shadowMap.type=T.PCFSoftShadowMap
 const world=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.05,47)
 const pm=new T.PMREMGenerator(web),studio=new RoomEnvironment()
 world.environment=pm.fromScene(studio,.035).texture;world.environmentIntensity=.32
 pm.dispose();studio.dispose()
 world.fog=new T.FogExp2(mist[0],.073);world.background=new C(mist[0])
 const gltf=new GLTFLoader(),loader=new T.TextureLoader()
 const [ed,mine,diff,norm,rough]=await Promise.all([gltf.loadAsync('edek.glb'),gltf.loadAsync('mine.glb'),...['diff','nor_gl','rough'].map(k=>loader.loadAsync('rock_06_'+k+'_1k.jpg'))])
 for(const t of [diff,norm,rough]){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.68,.68);t.anisotropy=2}
 diff.colorSpace=T.SRGBColorSpace
 const proto=name=>{const o=mine.scene.getObjectByName(name);if(!o)throw Error('Missing '+name);return o}
 const mesh=(name)=>{let o;proto(name).traverse(m=>{if(m.isMesh)o=m});return o}
 const tuned=new Set()
 for(const sc of [ed.scene,mine.scene])sc.traverse(m=>{
  if(!m.isMesh)return
  const a=m.material
  m.receiveShadow=true
  if(tuned.has(a))return
  tuned.add(a)
  if(a.name==='edek_helm')a.side=T.FrontSide
  if(/^edek_(led|belka)$/.test(a.name)){a.emissive.set(0x44eaff);a.emissiveIntensity=3.1}
  if(a.name==='edek_srebrny')a.roughness=.29
  if(a.name==='oak'||a.name==='larch'){
   a.map=diff.clone();a.map.needsUpdate=true;a.map.repeat.set(3.2,.46)
   a.color.multiplyScalar(2.9);a.roughnessMap=rough;a.roughness=.91
  }
  if(a.name.startsWith('rock_face')||a.name.startsWith('boulder')){a.color.set(0x687889);a.roughness=.92}
  if(a.name==='enamel'){
   a.color.set(0xef5131);a.roughness=.48;a.roughnessMap=rough
   a.map=diff.clone();a.map.needsUpdate=true;a.map.repeat.set(.48,.52)
   a.color.multiplyScalar(2.24)
   a.normalMap=norm;a.normalScale.set(.115,.115)
  }
  if(a.name==='steel'){a.roughness=.35;a.roughnessMap=rough}
  if(a.name.startsWith('edek_'))a.envMapIntensity=1.62
  if(a.name==='filament'||a.name==='beam')a.emissiveIntensity=3
  m.receiveShadow=true
 })
 function add(name,parent,x=0,y=0,z=0,size=1,ry=0){
  const m=proto(name).clone();m.position.set(x,y,z);m.scale.setScalar(size);m.rotation.y=ry;parent.add(m);return m
 }
 let lampTint='#ffddaa'
 const sun=new T.DirectionalLight(0xffddbe,1.58),rim=new T.DirectionalLight(0x65e3ff,2.24)
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{top:3.6,right:4,bottom:-3.6,left:-4,near:.1,far:23})
 sun.shadow.bias=-.00043;sun.shadow.normalBias=.013;rim.position.set(-2,3,-4)
 const sky=new T.HemisphereLight(0xb4e3ff,0xca785d,.44)
 world.add(sun,sun.target,rim,sky)
 function hot(c,intensity,dist,x,y,z){let a=new T.PointLight(c,intensity,dist,1.8);a.position.set(x,y,z);world.add(a);return a}
 const heat=hot(0xff8a30,6,6,-1.7,1.55,-.6),ice=hot(0x19bbee,11,7,1,1.6,-2),spec=hot(0xffde90,1.3,2,0,1,1)
 const spot=new T.SpotLight(0xffddaa,7,5,.47,.74,1.6);world.add(spot,spot.target)
 function texture(){
  const c=document.createElement('canvas');c.width=c.height=128
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [p,a] of [[0,1],[.14,.65],[.36,.27],[.7,.062],[1,0]])g.addColorStop(p,'rgba(255,255,255,'+a+')')
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new T.CanvasTexture(c)
 }
 const halo=texture()
 function glow(g,x,y,z,size,color,opacity=.55){
  let o=new T.Sprite(new T.SpriteMaterial({map:halo,color,opacity,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  o.position.set(x,y,z);o.scale.setScalar(size);g.add(o);return o
 }
 function shadow(g,x,y,z,w,d){
  let o=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:halo,color:0x04070c,transparent:true,opacity:.94,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}))
  o.rotation.x=-PI/2;o.position.set(x,y,z);o.material.depthTest=false;o.renderOrder=1;g.add(o);return o
 }
 // Volumetric light pass for dust drawn along the moving lamp axis.
 const beamGeo=new T.CylinderGeometry(.018,.39,1,24,1,true)
 beamGeo.translate(0,-.5,0);beamGeo.rotateX(-PI/2)
 const beam=new T.Mesh(beamGeo,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
  vertexShader:`varying vec2 beamUV;
  varying vec3 beamNormal,eye;
  void main(){
   beamUV=uv; beamNormal=normalMatrix*normal;
   vec4 mv=modelViewMatrix*vec4(position,1.);
   eye=-mv.xyz;gl_Position=projectionMatrix*mv;
  }`,
  fragmentShader:`varying vec2 beamUV;
  varying vec3 beamNormal,eye;
  void main(){
   float soft=smoothstep(.03,.78,abs(dot(normalize(beamNormal),normalize(eye))));
   float a=pow(beamUV.y,1.65)*.115*soft;
   gl_FragColor=vec4(1.,.80,.43,a);
  }`
 }))
 world.add(beam)
 const dust=new T.BufferGeometry(),rng=rand(1354),arr=[]
 for(let i=0;i<340;i++)arr.push(rng()*13-6.5,rng()*8-4,2-rng()*8)
 dust.setAttribute('position',new T.Float32BufferAttribute(arr,3))
 const flecks=new T.Points(dust,new T.PointsMaterial({color:0xffe6aa,map:halo,size:.055,opacity:.72,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));world.add(flecks)
 // Static sets occupy several focal planes beyond the cutaway.
 const depot=new T.Group();world.add(depot)
 const lamps=[]
 function light(g,x,y,z,r=1){
  const k=add('lantern',g,x,y,z,r)
  lamps.push(glow(k,0,.22,.12,1.17,0xff842d,.8));return k
 }
 function cast(o){o.traverse(m=>{if(m.isMesh)m.castShadow=true});return o}
 function geo(t){let m=mesh(t),g=m.geometry.clone();m.updateWorldMatrix(true,false);g.applyMatrix4(m.matrixWorld);return g}
 const rockmat=new T.MeshStandardMaterial({color:0xffffff,map:diff,normalMap:norm,normalScale:new T.Vector2(.97,.97),roughnessMap:rough,roughness:.94})
 const focus={value:new V()}
 // Continuous mineral seams, independent offsets across freshly chipped surfaces.
 rockmat.onBeforeCompile=shader=>{
  shader.uniforms.minerFocus=focus
  shader.vertexShader='varying vec3 vMine; varying float edgeAO;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 minePosition=position;
   edgeAO=1.;
   #ifdef USE_INSTANCING
    minePosition=(instanceMatrix*vec4(position,1.)).xyz;
    vec2 shift=vec2(dot(instanceMatrix[3].xyz,vec3(.371,.634,.12)),dot(instanceMatrix[3].xyz,vec3(.253,.501,.861)));
    vMapUv+=shift;
    vNormalMapUv+=shift;
    vRoughnessMapUv+=shift;
    edgeAO=1.-.49*smoothstep(.33,.51,max(abs(position.x),abs(position.y)));
   #endif
   vMine=(modelMatrix*vec4(minePosition,1.)).xyz;
  `)
  shader.fragmentShader='uniform vec3 minerFocus; varying vec3 vMine; varying float edgeAO;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 separation=vMine-minerFocus;
   float range=length(vec3(separation.xy,1.22*separation.z));
   float nearLight=1.-smoothstep(.85,3.8,range);
   float dark=1.-smoothstep(.78,1.75,-separation.z);
   vec3 tint=mix(vec3(.12,.22,.33),vec3(1.,.92,.88),nearLight);
   outgoingLight=outgoingLight*tint*edgeAO*mix(.28,1.,dark);
   #include <opaque_fragment>
  `)
 }
 const crystals=colors.map((c,i)=>{
  let m=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.27,metalness:.39,roughness:.17,flatShading:true})
  m.onBeforeCompile=shader=>{
   shader.uniforms.minerFocus=focus
   shader.vertexShader='varying vec3 vMineral; varying float hMineral;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 tempPosition=position;
    #ifdef USE_INSTANCING
      tempPosition=(instanceMatrix*vec4(tempPosition,1.)).xyz;
    #endif
    vMineral=(modelMatrix*vec4(tempPosition,1.)).xyz;
    hMineral=position.y;
   `)
   shader.fragmentShader='uniform vec3 minerFocus; varying vec3 vMineral; varying float hMineral;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
    float lum=smoothstep(-.21,.26,hMineral);
    float attenuation=1.-.68*smoothstep(1.3,4.,distance(minerFocus,vMineral));
    outgoingLight=(outgoingLight*(.31+lum*.82)+totalEmissiveRadiance*(fres*2.7+lum)+vec3(.52,.46,.39)*pow(lum,9.))*attenuation;
    #include <opaque_fragment>
   `)
  }
  return m
 })
 const ores=colors.map((c,i)=>geo('ore'+i))
 function crystal(parent,i,x,y,z,s=1,yaw=0){
  let o=new T.Mesh(ores[i],crystals[i]);o.scale.setScalar(s);o.position.set(x,y,z);o.rotation.y=yaw;parent.add(o);return o
 }
 function wagon(g,x,y,z,i){
  const a=new T.Group();g.add(a);a.position.set(x,y,z)
  cast(add('car',a))
  const wheels=[]
  for(let k of [-1,1])for(let t of [-1,1])wheels.push(add('wheel',a,.255*k,.122,.21*t))
  for(let j=0;j<4;j++)crystal(a,(i+j)%3,(j%2-.5)*.32,.632,-.378+(j>>1)*.046,.46,(-1)**j*.16)
  a.userData.wheels=wheels;return a
 }
 const train=wagon(depot,.83,.116,-.4,0)
 const cartBody=add('car',world),cartW=[]
 for(const k of [-1,1])for(const l of [-1,1])cartW.push(add('wheel',cartBody,.255*k,.122,.21*l))
 const cartLoad=crystal(cartBody,0,0,.66,-.44,.64)
 const cartShade=shadow(cartBody,0,.012,0,1.35,.76)
 cartBody.scale.setScalar(.398)
 let rolling=0,cartX=null
 train.userData.mobile=true
 const trainShade=shadow(depot,1,.119,-.4,1.46,.65)
 for(const x of [-1.73,1.73])shadow(depot,x,.025,-1.34,.9,.57)
 const flywheel=add('pulley',depot,-1.34,1.13,-1.09,1.22)
 for(let x of [-2.025,-.67])add('rope',depot,x,0,-1.08).scale.set(2,4.6,2)
 for(let i=-5;i<=5;i++)add('track',depot,i,0,-.4)
 for(let i of [-1,0,1]){
  const beam=add('truss',depot,3.54*i,0,-1.38);if(!i)cast(beam)
  light(depot,3.54*i+1.29,1.62,-1.19,1.23)
  light(depot,3.54*i-.87,1.86,-1.14,.89)
 }
 for(let i=0;i<4;i++){
  const g=new T.Group();depot.add(g);g.rotation.y=-.42;g.position.set(.56+i*.96,-.24,-3-i*2.15)
  add('truss',g);light(g,1.1,2.22,0);for(let n of [-1,1])add('track',g,0,0,n*.5,1,PI/2)
  add('cliff',depot,-2-i*.6,-.46,-3-i*1.35,1+i*.21,rng()*PI)
 }
 for(let i=0;i<14;i++){
  let x=(i%2?1:-1)*(.78+rng()*3),z=-rng()*.7
  add(i<3?'rock':'cliff',depot,x,-.12,z,(.2+rng()*.39)*(i<3?1:.5),rng()*6)
  if(i%3===0&&abs(x)>2.1)crystal(depot,i%2,x,.185,z-.3,.63+rng()*.54,rng()-.5)
 }
 for(let k of [-1,1])for(let i=0;i<6;i++)add('cliff',depot,k*(3.25+rng()*2.6),i*.75-1,-3,1.35,rng()*6)
 const halls=[]
 for(let b=0;b<3;b++){
  const hall=new T.Group();world.add(hall);halls.push(hall);hall.position.y=-6*b
  for(let i=-3;i<=3;i++){
   const h=add('cliff',hall,i*3,-6.8,-7.3-rng()*1.3,2.9,rng()*.65-.23)
   h.scale.y=3.7
   add('cliff',hall,i*3,-5-rng(),-5.3,1.7+rng()*.5,rng()*PI)
   for(let j=0;j<6;j++){
    const o=add('stal',hall,3*i+2*rng(),-6.3,-4.2-rng()*2,1.4+rng()*2)
    o.children[0].material=rockmat;o.scale.y*=.44+rng()
    if(j%2)o.rotation.z=PI,o.position.y+=6.8
   }
   if(i%2===0){glow(hall,i*3,-3,-4,5,colors[b],.36);crystal(hall,b,3*i,-4.65,-4.2,2.3)}
  }
  for(const x of [-4,0,4]){add('truss',hall,x,-5.7,-3.3,1.1);light(hall,x+1,-3.47,-3.14)}
 }
 // Reserve all three playable planes, including the moving tip of the pick.
 // Rock Face has an off-centre origin. Test its actual world vertices after rotation.
 const hull=new T.Box3()
 for(const hall of halls)for(const obj of hall.children){
  obj.updateWorldMatrix(true,true)
  const front=hull.setFromObject(obj,true).max.z
  if(front> -3.92)obj.position.z-=front+3.92
 }
 const farWall=new T.Group();world.add(farWall)
 for(let i=-2;i<=2;i++)add('cliff',farWall,5*i,-1.8,-13,4.1,.07)
 // Merge static parts once. Keep the animated mechanism separate.
 flywheel.userData.mobile=true
 function groupStatic(parent){
  parent.updateWorldMatrix(true,true)
  const inv=parent.matrixWorld.clone().invert(),groups=new Map()
  function scan(n){
   if(n.userData.mobile)return
   if(n.isMesh&&!n.isInstancedMesh){
    const key=[n.material.uuid,n.castShadow,!!n.geometry.index,...Object.keys(n.geometry.attributes)].join()
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(n)
   }
   for(let c of n.children)scan(c)
  }
  scan(parent)
  for(const ms of groups.values()){
   if(ms.length===1)continue
   const geoms=ms.map(o=>o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)))
   const res=mergeGeometries(geoms)
   if(!res)continue
   const o=new T.Mesh(res,ms[0].material);o.castShadow=ms[0].castShadow;o.receiveShadow=true;parent.add(o)
   for(let m of ms)m.removeFromParent()
   for(let g of geoms)g.dispose()
  }
 }
 for(const g of [depot,...halls,farWall])groupStatic(g)
 // Batch the excavated section into shared material draws.
 function batch(geom,material,count=240){
  let a=new T.InstancedMesh(geom,material,count);a.count=0;a.frustumCulled=false;a.receiveShadow=true;a.instanceMatrix.setUsage(T.DynamicDrawUsage);world.add(a);return a
 }
 const layers=Array.from({length:5},(_,i)=>batch(geo('tile'+i),rockmat))
 const veins=ores.map((g,i)=>batch(g,crystals[i]))
 const bits=batch(geo('chip'),new T.MeshStandardMaterial({roughness:.35,metalness:.4}),140)
 const dummy=new T.Object3D()
 function put(a,x,y,z,sx,sy,sz,tint,angle=0,tilt=0,lean=0){
  dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(tilt,angle,lean);dummy.updateMatrix()
  if(tint)a.setColorAt(a.count,tint)
  a.setMatrixAt(a.count++,dummy.matrix)
 }
 function flush(a){a.instanceMatrix.needsUpdate=true;if(a.instanceColor)a.instanceColor.needsUpdate=true}
 const drops=[]
 for(let i=0;i<8;i++){
  const m=crystal(world,i%3,0,0,0,.24);m.visible=false;drops.push(m)
 }
 const shine=Array.from({length:30},()=>glow(world,0,0,0,1,0xffffff,.25))
 const pins=[]
 let cache=''
 function refresh(s,X,D,Z,wide,home){
  const x0=Math.round(X),d0=Math.round(D),z0=Z
  const hash=[s.seed,s.broken.length,Object.keys(s.damaged).length,x0,d0,Z,s.lv,wide,home].join('/')
  if(hash===cache)return
  cache=hash
  const rnd=rand(s.seed),limit=wide?8:5
  let c=0
  for(const m of [...layers,...veins])m.count=0
  for(const a of shine)a.visible=false
  for(const a of pins)a.node.remove()
  pins.length=0
  if(wide&&!home){
   // Survey geodes deeper than the active cut. Never reveal unmined terrain in normal view.
   const show=[]
   for(let d=Math.max(1,d0-4);d<=Math.min(d0+4,H-1);d++)for(let x=-6;x<=6;x++){
    if(abs(x-x0)>4||abs(x-x0)+abs(d-d0)<1||s.wall[index(x,d,z0)]>1&&s.wall[index(x,d,z0)]<5)continue
    for(let z=0;z<3;z++){
     if(z===z0)continue
     const v=s.wall[index(x,d,z)]
     if(v<2||v>4||v-2!==s.lv)continue
     show.push({x,d,z,v,order:Math.hypot(x-X,d-D)+.32*abs(z-z0)});break
    }
   }
   for(const p of show.sort((a,b)=>a.order-b.order).slice(0,6)){
    const node=document.createElement('span');node.className='scan';node.textContent=(p.z>z0?'↗ ':'↙ ')+(p.z+1)
    node.style.color=colors[p.v-2];labels.append(node);pins.push({node,pos:new V(p.x,.5-p.d,-z0*1.24+.64)})
   }
  }
  for(let d=1;d<H+1;d++)for(let x=-7;x<=7;x++){
   const amount=rnd(),h=rnd()
   if(abs(d0-d)>limit||abs(x0-x)>(wide?12:8))continue
   for(let z=z0;z<3;z++){
    const i=index(x,d,z),v=valid(x,d,z)?s.wall[i]:5
    if(!v)continue
    let l=level(d),k=1.26+h*.91
    if(z>z0)k*=.42
    if(v===5)k*=.51
    const base=new C(hues[l]).multiplyScalar(k)
    if(d===6||d===12)base.lerp(new C(hues[l-1]),amount*.36)
    if(d===5||d===11)base.lerp(new C(hues[l+1]),amount*.23)
    const a=layers[Math.floor(amount*5)],fract=s.damaged[i],dep=-1.24*z
    put(a,x,.5-d,dep-(fract?.095:0),1,1,1,base,0,0,fract?.047:0)
    if(v>=2&&v<=4){
     const n=v-2
     put(veins[n],x+h*.24-.11,.47-d,dep+.025,.67+h*.55,.6+h*.59,.99,null,(h-.5)*.42,0,(amount-.5)*1.3)
     if(c<shine.length&&z===z0&&abs(x-X)<4){
      const o=shine[c++];o.visible=true;o.position.set(x,.47-d,dep+.76);o.material.color.set(colors[n]);o.scale.setScalar(1.22+h*.22)
     }
    }
    break
   }
  }
  for(const m of [...layers,...veins])flush(m)
 }

 const castList=[],chunks=[],labels=document.getElementById('marks')
 const jointNames=['biodra','tulow','szyja','glowa','glowa_srodek','ramie_L','ramie_P','lokiec_L','lokiec_P','nadg_L','nadg_P','udo_L','udo_P','kolano_L','kolano_P','stopa_L','stopa_P']
 function actor(i){
  if(castList[i])return castList[i]
  let rig=cast(ed.scene.clone()),root=rig.getObjectByName('e_root');world.add(rig)
  const b={};for(const k of jointNames)b[k]=rig.getObjectByName('e_'+k)
  const pick=add('pick',b.nadg_P,.029,-.055,0),capLight=add('lamp',b.glowa_srodek,0,.097,.077)
  const lampGlow=glow(capLight,0,0,.057,.17,0xffd88c,.58),endGlow=glow(pick,0,0,.42,.16,team[i],.45)
  const lift=add('platform',world),wire=add('rope',world)
  const ao=[shadow(world,0,.01,0,.85,.39),shadow(world,0,.01,0,.48,.35),shadow(world,0,.01,0,.48,.35)]
  const tag=document.createElement('span');tag.className='label';tag.style.setProperty('--tone',team[i]);labels.append(tag)
  return castList[i]={rig,root,b,pick,capLight,lampGlow,endGlow,lift,wire,ao,tag,yaw:0,walk:0,progress:0,kick:0,prev:new V(),valid:false}
 }
 function point(p,delay=0){
  const m=p.move,a=m?.type==='walk'?clamp((m.a+delay)/m.len):0
  let t=m?.d>p.d?a*a:ease(a)
  return new V(mix(p.x,m?.x??p.x,t),-mix(p.d,m?.d??p.d,t),-1.24*mix(p.z,m?.z??p.z,t))
 }
 const foot=new V(),lightPos=new V(),lightDir=new V()
 function animate(s,p,local,menu,now,dt,delay,audit,name){
  const a=actor(p.i),{b,rig}=a,m=menu?null:p.move
  const to=point(p,delay),dir=delta[p.f],isLocal=p===local,face=p.f===6?PI:p.f===5?0:dir[0]<0?-1.27:p.f===3?-.63:p.f===4?-.24:1.27
  if(menu)to.set(0,0,0)
  if(s.p.length>1&&!menu){
   let same=s.p.filter(k=>k.x===p.x&&k.d===p.d&&k.z===p.z)
   if(same.length>1)to.x+=(same.indexOf(p)-(same.length-1)/2)*.325
  }
  let angle=audit?audit.angle:menu?-.18+.12*sin(now*.72):face
  const mine=m?.type==='mine'&&!menu,walk=m?.type==='walk'&&!menu
  const f=m?clamp((m.a+delay)/m.len):0
  const landing=walk&&m.d>p.d&&f>.86
  if(landing)a.kick=1
  if(!a.valid||menu||to.distanceTo(a.prev)>2)a.prev.copy(to)
  a.prev.lerp(to,1-Math.exp(-dt*(isLocal?48:19)))
  a.kick=max(0,a.kick-dt*4.8);a.valid=true
  a.yaw+=Math.atan2(sin(angle-a.yaw),cos(angle-a.yaw))*(audit?1:1-Math.exp(-dt*16))
  rig.visible=true;rig.position.copy(a.prev);rig.rotation.y=a.yaw
  if(!isLocal&&p.z<local.z&&!menu)rig.visible=false
  const horizontal=walk&&m.d===p.d,travel=horizontal?ease(f):0
  const intake=mine?ease(clamp(f/.32))*(1-ease(clamp((f-.32)/.34))):0
  const drive=mine?ease(clamp((f-.32)/.34))*(1-ease(clamp((f-.71)/.29))):0
  const down=p.f===4?1:0,up=p.f===3?1:0,breathe=sin(now*2.7+p.i*.83),stride=sin(travel*PI*4)
  const bob=.004*breathe-.013*(1-cos(travel*PI*8))-.029*drive-.019*drive*down-.029*sin(a.kick*PI)
  b.biodra.position.y=.423+bob
  b.tulow.rotation.set(.033+.25*drive+.18*down*drive-.225*intake-.14*up*drive+.087*weight(p)/cap(s),-.18*intake+.22*drive+.055*stride,.04*stride)
  b.szyja.rotation.x=-.04+sin(now*2)*.012
  b.glowa.rotation.set(.06+.13*down-.25*up-.16*intake-.13*drive+.033*breathe,menu?.36+sin(now*.83)*.18:(dir[0]?Math.sign(dir[0])*.23:0),-.04*intake-.024*breathe)
  for(const [side,k] of [['L',1],['P',-1]]){
   const phase=2*travel+(k<0?.5:0),q=phase%1,amp=horizontal?min(1,travel*12,(1-travel)*12):0
   const forward=amp*.113*(q<.5?1-4*q:-cos((q-.5)*2*PI))-.034*k*(drive+intake)
   const rise=amp*.072*(q>.5?sin((q-.5)*PI*2):0)
   const h=b.biodra.position.y-.075-rise,dist=min(.35999,Math.hypot(h,forward,.034))
   const thigh=-Math.atan2(forward,h)-Math.acos((.145**2+dist**2-.215**2)/(.29*dist))
   const shin=PI-Math.acos((.145**2+.215**2-dist**2)/(.29*.215))
   b['udo_'+side].rotation.set(thigh,0,k*.092,'ZXY')
   b['kolano_'+side].rotation.set(shin,0,0)
   b['stopa_'+side].rotation.set(-thigh-shin,k*.14,-k*.091)
  }
  b.ramie_L.rotation.set(.08+.52*stride-.59*intake+.59*drive,-.09,.16+.34*drive+.05*breathe,'ZXY')
  b.lokiec_L.rotation.x=-.29-.38*intake-.18*drive
  b.ramie_P.rotation.set(-.26-.26*stride-.91*intake-(.58-.94*down+1.25*up)*drive+.055*breathe,.04,-.23-.16*intake-.13*down*drive-(menu?.29:0),'ZXY')
  b.lokiec_P.rotation.x=-.93-.16*intake+.53*drive
  const wristAbs=(menu?-1.31:-1.52)+.08*breathe-.16*intake+drive*(1.16+.91*down-1.39*up)
  b.nadg_P.rotation.set(wristAbs-b.lokiec_P.rotation.x-b.ramie_P.rotation.x-b.tulow.rotation.x,0,menu?.51:0)
  // The pick rests outside the helmet and rotates into the swing plane on wind-up.
  const rest=1-clamp(intake+drive)
  if(rest>.001){
   const desired=new T.Quaternion().setFromEuler(new T.Euler(menu?-1.31:-.62,menu?-.55:-.09,menu?.49:.32,'ZXY'))
   const base=b.tulow.quaternion.clone().multiply(b.ramie_P.quaternion).multiply(b.lokiec_P.quaternion)
   b.nadg_P.quaternion.slerp(base.invert().multiply(desired),rest)
  }
  if(intake>.001){
   const wind=new T.Quaternion().setFromEuler(new T.Euler(-1.22,0,.33,'ZXY'))
   const pre=b.tulow.quaternion.clone().multiply(b.ramie_P.quaternion).multiply(b.lokiec_P.quaternion)
   b.nadg_P.quaternion.slerp(pre.invert().multiply(wind),Math.sqrt(intake))
  }
  a.endGlow.material.color.set(colors[s.lv]);a.endGlow.material.opacity=.2+s.lv*.28
  if(audit){a.pick.visible=a.capLight.visible=false;b.tulow.rotation.set(0,0,0);b.glowa.rotation.set(0,0,0);b.ramie_P.rotation.set(0,0,-.19);b.lokiec_P.rotation.x=-.15;b.nadg_P.rotation.set(0,0,0);b.biodra.position.y=.43}
  else a.pick.visible=a.capLight.visible=true
  rig.updateMatrixWorld(true)
  let under=s.wall[index(p.x,min(H-1,p.d+1),p.z)]
  const hovering=!menu&&(!under||walk&&(m.d!==p.d||m.z!==p.z||!s.wall[index(m.x,min(H-1,m.d+1),m.z)])||p.d===H-1)
  a.lift.visible=a.wire.visible=hovering&&rig.visible
  a.lift.position.copy(a.prev);a.wire.position.copy(a.prev);a.wire.position.z-=.36;a.wire.scale.y=1.42
  a.ao[0].visible=rig.visible;a.ao[0].position.copy(a.prev);a.ao[0].position.y+=.027
  for(let j=1;j<=2;j++){
   b[j===1?'stopa_P':'stopa_L'].getWorldPosition(foot);a.ao[j].visible=rig.visible
   a.ao[j].position.set(foot.x,a.prev.y+.024,foot.z)
  }
  if(isLocal){
   a.capLight.getWorldPosition(lightPos);lightDir.set(0,-.12,1).transformDirection(a.capLight.matrixWorld)
   target(spot,lightPos);spot.target.position.copy(lightPos).addScaledVector(lightDir,.45)
   if(!menu)spot.target.position.lerp(new V(to.x+dir[0]*.5,to.y+.55-dir[1]*.6,to.z-dir[2]*.55),.71)
   spot.intensity=menu?1.3:7.6
   spot.color.set(lampTint);a.lampGlow?.material.color.set(lampTint)
   beam.visible=!menu&&!audit
   beam.position.copy(lightPos).addScaledVector(lightDir,.044)
   beam.lookAt(spot.target.position)
   beam.scale.z=p.f===4?.94:1.04
  }
  a.tag.hidden=menu||s.p.length<2
  if(!a.tag.hidden){
   const ndc=to.clone().project(camera),edge=abs(ndc.x)>.95||abs(ndc.y)>.93||p.z!==local.z
   const arrow=p.z!==local.z?(p.z>local.z?'↗ ':'↙ '):abs(ndc.x)>.95?(ndc.x>0?'→ ':'← '):(ndc.y>0?'↑ ':'↓ ')
   const brief=innerWidth<600&&s.p.length>2
   a.tag.textContent=(isLocal?'◆ ':edge?arrow:'')+playerLabel(s,p,name,brief)+(p.z!==local.z?' · '+(p.z+1):'')
   place(a.tag,new V(to.x,to.y+1.17+(s.p.length>2&&innerWidth<600&&p.i%2?.28:0),to.z),true)
  }
 }
 const tagRects=[]
 function labelPoint(node,x,y){
  // Reserve the HUD, the room toolbar and previous labels. Choose a nearby free slot.
  const w=innerWidth,h=innerHeight,phone=w<=720&&h>w,short=h<=540&&w>h
  const half=min(w*.4,node.offsetWidth/2+5),height=node.offsetHeight/2+3
  const top=phone?(h<680?209:231):short?99:146
  const bottom=max(top,h-(phone?216:short?69:122))
  const blocked=[[-1,h*.5-81,115,h*.5+81],...tagRects]
  if(!phone)blocked.push([-1,0,205,short?132:174])
  if(short)blocked.push([0,h-140,151,h],[w-181,h-156,w,h])
  if(phone)blocked.push([w-96,h-287,w,h])
  const X=max(half,min(w-half,x)),Y=max(top,min(bottom,y))
  let best=Infinity,choice=[X,Y]
  // Try aligned rows first, then slide to the nearest free edge.
  const cols=[X]
  for(const [a,b,c,d] of blocked)cols.push(a-half-2,c+half+2)
  for(const xx of cols){
   if(xx<half||xx>w-half)continue
   for(let j=0;j<=12;j++){
    const yy=Y+(j%2?-1:1)*Math.ceil(j/2)*(height*2+1)
    if(yy<top||yy>bottom)continue
    const cost=abs(yy-Y)+abs(xx-X)*1.5+(yy>Y?6:0)
    if(cost>=best||blocked.some(([a,b,c,d])=>xx+half>a&&xx-half<c&&yy+height>b&&yy-height<d))continue
    best=cost;choice=[xx,yy]
   }
  }
  tagRects.push([choice[0]-half,choice[1]-height,choice[0]+half,choice[1]+height])
  return choice
 }
 function place(node,pos,bound=false){
  const v=pos.clone().project(camera)
  let x=(1+v.x)*innerWidth/2,y=(1-v.y)*innerHeight/2
  if(bound===true)[x,y]=labelPoint(node,x,y)
  else if(bound){
   const half=bound==='pop'?min(88,node.offsetWidth*.5+7):min(78,node.offsetWidth*.5+5)
   x=max(half,min(innerWidth-half,x))
   const narrow=innerWidth<650&&innerHeight>innerWidth
   y=max(narrow?178:107,min(innerHeight-(narrow?212:105),y))
  }
  node.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%)'
 }
 // The three cores reuse our cut Blender crystals. Rings float separately in the cave.
 const relics=colors.map((color,i)=>{
  const o=new T.Group();world.add(o)
  const crystalBody=crystal(o,i,0,0,0,.7)
  crystalBody.geometry=crystalBody.geometry.clone().center()
  crystalBody.material=crystals[i].clone();crystalBody.material.emissive.set(color);crystalBody.material.emissiveIntensity=.9
  const halo=glow(o,0,0,0,1.58,color,.85)
  for(const a of [-1,1]){
   const ring=new T.Mesh(new T.TorusGeometry(.416,.017,6,36),new T.MeshStandardMaterial({color:0xffe482,metalness:.65,roughness:.22,emissive:0xff950b,emissiveIntensity:1.55}))
   ring.rotation.y=a*.79;ring.rotation.z=.36;o.add(ring)
  }
  return {o,crystalBody,halo}
 })
 const ripples=[]
 function wave(x,d,z,color,size){
  const ring=new T.Mesh(new T.RingGeometry(.87,1,48),new T.MeshBasicMaterial({color,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}))
  ring.position.set(x,.5-d,.65-z*1.24);world.add(ring);ripples.push({ring,t:0,size})
  for(let i=0;i<36;i++){
   const j=i*2.4,v=new V(cos(j)*5,1.6+sin(j)*5,.74)
   chunks.push({v,pos:ring.position.clone(),t:.48+rng()*.16,c:new C(i%3?color:0xffffff),r:.035+rng()*.033})
  }
  if(chunks.length>140)chunks.splice(0,chunks.length-140)
  spec.position.copy(ring.position);spec.color.set(color);flash=1.6;shake=.07
 }
 const pops=[]
 // Suspended mineral dust slows as the heavier shards fall.
 const silt=Array.from({length:16},()=>{
  const o=glow(world,0,0,0,.4,0xffd8a1,0);o.visible=false
  return {o,t:0,v:new V(),size:1}
 })
 const drift=rand(972)
 let shake=0,flash=0
 function impact(ev,msg){
  const [id,i,k,n,x,d,z]=ev
  if(k==='core'||k==='burst'){
   const col=k==='core'?colors[n-1]:'#58eaff'
   wave(x,d,z,col,k==='core'?2.45:1.8+Math.sqrt(n)*.42)
  }
  if(['crack','perfect','chip'].includes(k)){
   const a=castList[i]
   if(!a)return
   const pos=new V(x,.5-d,-z*1.24)
   const toward=a.prev.clone().sub(pos);toward.y+=.45;toward.normalize()
   pos.addScaledVector(toward,.47);pos.z+=.17
   if(a.pick.visible){a.pick.localToWorld(pos.set(0,-.205,.308));pos.z+=.08}
   if(n>=2&&n<=4&&k!=='crack'){
    const drop=drops.find(o=>!o.visible)
    if(drop){drop.visible=true;drop.userData={a,from:pos.clone(),t:0};drop.material=crystals[n-2]}
   }
   const color=n>=2&&n<=4?colors[n-2]:k==='perfect'?'#ffde72':'#e3b18d'
   for(let j=0;j<(k==='crack'?9:20);j++){
    let v=new V(rng()*3-1.5,rng()*2.9,rng()*1.7).addScaledVector(toward,.85)
    chunks.push({v,pos:pos.clone(),t:.44+rng()*.27,c:new C(j%3?color:0xffffff),r:.024+rng()*.057})
   }
   if(chunks.length>140)chunks.splice(0,chunks.length-140)
   if(a.rig.visible){
    let left=k==='crack'?2:4
    for(const f of silt)if(!f.o.visible&&left>0){
     left--;f.t=1;f.size=.7+drift()*.48
     f.o.visible=true;f.o.position.copy(pos);f.o.position.z+=.08
     f.o.material.color.set(color).lerp(new C(0xf5ebca),.57)
     f.v.set(drift()-.5,.2+drift()*.42,drift()*.39).addScaledVector(toward,.24)
    }
   }
   spec.position.copy(pos);spec.position.z+=.36;spec.color.set(color);flash=1;shake=.022
   if(msg){
    const node=document.createElement('span');node.className='pop';node.textContent=msg;node.style.setProperty('--tone',color);labels.append(node);pops.push({node,pos:pos.clone().add(new V(0,.08,0)),a,offset:pos.x>a.prev.x+.3?-.79:.79,t:1})
   }
  }
 }
 const targetPos=new V(0,.5,0),camPos=new V(.5,.8,2.77),tmp=new V()
 let distance=2.74,zoom=0,clock=0,ratio=1.5,fps=0,nframes=0,total=0
 function resize(){
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  ratio=min(devicePixelRatio,1.65,Math.sqrt(1760000/(innerHeight*innerWidth)));web.setPixelRatio(ratio);web.setSize(innerWidth,innerHeight,false)
 }
 addEventListener('resize',resize);resize()
 function frame(s,local,dt,mode,wide,delay,name,audit){
  clock+=dt;const menu=mode==='menu'||local.shop||s.end||!!audit,t=clock,portrait=camera.aspect<.94
  const pos=menu?new V():point(local,delay)
  const depth=menu?0:local.d,z=menu?0:local.z,b=level(depth),x=pos.x
  const pan=1-Math.exp(-dt*7.8)
  zoom=mix(zoom,wide&&!menu?1:0,pan)
  const near=s.p.filter(p=>p.id!==local.id&&!p.shop&&p.z===local.z&&abs(p.x-local.x)<=(portrait?3:5)&&abs(p.d-local.d)<=2)
  const xs=[pos.x,...near.map(p=>point(p,delay).x)],center=(max(...xs)+min(...xs))/2,span=max(...xs)-min(...xs)
  let dist=menu?(portrait?max(3.67,2.38/camera.aspect):3.04):mix(portrait?max(6.5,3.12/camera.aspect):5.39,portrait?13:10.4,zoom)
  if(!menu&&near.length&&portrait)dist=max(dist,min(28,(span+1.1)/((span>2.5?.506:.535)*camera.aspect)))
  distance=mix(distance,dist,mode==='menu'?1:pan)
  const angle=menu?.14+sin(t*.28)*.063:(.085+.15*zoom)*sin(x*.6+t*.12+.62)
  tmp.copy(pos);tmp.y+=menu?.54:(portrait?.34:.27);tmp.x+=menu?(portrait?-.06:.06):delta[local.f][0]*.21
  if(!menu&&near.length){tmp.x=center-(portrait?(span>2.5?distance*.343*camera.aspect*min(.26,96/innerWidth):.39):0);tmp.y=pos.y+(portrait?.47:.31)}
  targetPos.lerp(tmp,mode==='menu'?1:pan)
  camPos.set(targetPos.x+distance*angle,targetPos.y+distance*(menu?.083:.102),targetPos.z+distance)
  if(audit){targetPos.set(0,.5,0);camPos.set(0,.55,2.1)}
  shake*=Math.exp(-dt*18);camPos.y+=shake*sin(t*137)
  camera.position.copy(camPos);camera.lookAt(targetPos);camera.updateMatrixWorld()
  depot.position.z=pos.z;depot.visible=depth<(wide?6:4);farWall.visible=depth<5
  halls.forEach((g,i)=>g.visible=abs(i*6+3-depth)<(wide?10:6))
  flywheel.rotation.z=-t*.32
  cartBody.visible=s.cart>0&&!menu
  if(cartBody.visible){
   if(cartX!==null&&abs(pos.x-cartX)<.3)rolling+=(pos.x-cartX)/.049
   cartX=pos.x
   cartBody.position.set(cartX+.3,pos.y+.007,pos.z+.25)
   for(let w of cartW)w.rotation.z=-rolling
   cartLoad.visible=weight(local)>0
   cartLoad.material=crystals[b]
  }
  train.position.x=menu&&portrait?.745+.034*sin(t*.71):.96+.095*sin(t*.71)
  trainShade.position.x=train.position.x
  for(const w of train.userData.wheels)w.rotation.z=-.79*sin(t*.71)
  for(let i=0;i<lamps.length;i++)lamps[i].material.opacity=.8+.054*sin(t*13+i)
  world.fog.color.lerp(new C(mist[b]),pan);world.background.copy(world.fog.color);world.fog.density=(menu?.113:.078)*min(1,6/distance)
  const lab=menu?new V():pos
  focus.value.copy(lab);focus.value.y+=.46
  sun.position.copy(lab).add(tmp.set(-3,4,3.6));sun.target.position.copy(lab)
  heat.position.set(lab.x-1.4,lab.y+1.79,lab.z+(menu?-.79:.88))
  heat.color.lerp(new C([0xff8937,0x24eeff,0xf34a81][b]),pan)
  ice.position.set(lab.x+1.36,lab.y+.7,lab.z+(menu?-1.4:.97))
  ice.color.lerp(new C([0x39cfff,0x7358ff,0xff8a41][b]),pan)
  ice.intensity=menu?6.4:1.55;heat.intensity=menu?5.3:2.48
  if(!menu){ice.position.x=lab.x+1.12*delta[local.f][0];ice.position.y=lab.y+1.38;ice.position.z=lab.z-.45}
  flash*=Math.exp(-dt*13);spec.intensity=flash*3.4
  flecks.position.set(lab.x+.34*sin(t*.4),lab.y+.38*sin(t*.34),lab.z+.3*sin(t*.44))
  const targets=sites(s.seed)
  for(let i=0;i<3;i++){
   const {o,crystalBody,halo}=relics[i],[u,v,w]=targets[i]
   o.visible=!menu&&s.lv===i&&s.cores===i&&w===z
   if(o.visible){
    o.position.set(u,.5-v+.07*sin(3*t),.05-w*1.24)
    o.rotation.y=t*1.8;crystalBody.rotation.x=sin(t)*.24
    halo.material.opacity=.75+.25*sin(5*t)
   }
  }
  for(let i=ripples.length-1;i>=0;i--){
   const r=ripples[i];r.t+=dt*1.7;r.ring.scale.setScalar(.23+r.size*(1-(1-r.t)**2));r.ring.material.opacity=max(0,1-r.t)
   if(r.t>=1){world.remove(r.ring);r.ring.material.dispose();r.ring.geometry.dispose();ripples.splice(i,1)}
  }
  refresh(s,x,-pos.y,z,wide,menu)
  for(const a of castList)if(a){a.rig.visible=a.lift.visible=a.wire.visible=false;a.tag.hidden=true;for(const m of a.ao)m.visible=false}
  tagRects.length=0
  animate(s,local,local,menu,t,dt,delay,audit,name)
  if(!menu)for(const p of s.p)if(p!==local&&!p.shop)animate(s,p,local,menu,t,dt,delay,audit,name)
  for(const p of pins)place(p.node,p.pos)
  for(const drop of drops){
   if(!drop.visible)continue
   const data=drop.userData,u=clamp(data.t+=dt*1.72)
   drop.position.copy(data.from).lerp(data.a.prev,ease(u))
   drop.position.y+=sin(PI*u)*.224+u*.37;drop.position.z+=.28*sin(PI*u)
   drop.rotation.y=u*6;drop.scale.setScalar(.32*(1-u*u))
   if(u===1)drop.visible=false
  }
  bits.count=0
  for(let j=chunks.length-1;j>=0;j--){
   const f=chunks[j];f.t-=dt
   if(f.t<=0){chunks.splice(j,1);continue}
   f.v.y-=dt*8;f.pos.addScaledVector(f.v,dt)
   const sz=f.r*min(1,f.t*5)
   put(bits,f.pos.x,f.pos.y,f.pos.z,sz,sz*.86,sz,f.c,f.t*9,f.t*13,j)
  }
  flush(bits)
  for(const f of silt)if(f.o.visible){
   f.t=max(0,f.t-dt*.81)
   f.o.position.addScaledVector(f.v,dt*f.t)
   f.o.material.opacity=.21*f.t*min(1,(1-f.t)*8)
   f.o.scale.setScalar(f.size*(1.14-.78*f.t))
   if(f.t===0)f.o.visible=false
  }
  for(let j=pops.length-1;j>=0;j--){
   const k=pops[j];k.t-=dt
   if(k.t<=0){k.node.remove();pops.splice(j,1);continue}
   k.pos.x=k.a.prev.x+k.offset;k.pos.y+=dt*.85;k.node.style.opacity=min(k.t*4,1);place(k.node,k.pos,'pop')
  }
  web.render(world,camera)
  total+=dt;nframes++
  if(total>=1.5){fps=nframes/total;total=nframes=0;if(fps<26&&ratio>.84){ratio*=.84;web.setPixelRatio(ratio)}}
 }
 return {frame,impact,tint:v=>lampTint=v,stats:()=>({fps,ratio,...web.info.render}),direction(x,y){
  let a=targetPos.clone().project(camera),dx=x-innerWidth*(1+a.x)/2,dy=y-innerHeight*(1-a.y)/2
  return abs(dx)>abs(dy)?dx<0?1:2:dy<0?3:4
 }}
}

import * as T from './lib/three.module.min.js'
import {GLTFLoader} from './lib/GLTFLoader.js'
import {RoomEnvironment} from './lib/RoomEnvironment.js'
import {rest,poses,clamp} from './servo.mjs'
const {sin,cos,PI}=Math, v=(x,y,z)=>new T.Vector3(x,y,z), lerp=T.MathUtils.lerp
export const paint=['#ff6819','#20c1ca','#ed365b','#7b6afc','#bcde39','#f7ecdb']
const node=(o,n)=>o.getObjectByName(n)
function soft(){
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,1,64,64,64)
 for(const [a,b] of [[0,1],[.27,.68],[.58,.22],[1,0]])g.addColorStop(a,'rgba(255,255,255,'+b+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 return new T.CanvasTexture(c)
}
export async function makeLab(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.09
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.04,45)
 scene.background=new T.Color(0x567d90);scene.fog=new T.Fog(0x19334d,6.6,15.4)
 const env=new RoomEnvironment(),gen=new T.PMREMGenerator(renderer)
 scene.environment=gen.fromScene(env,.02).texture
 scene.environmentIntensity=.49;gen.dispose();env.dispose()
 const key=new T.DirectionalLight(0xffdebc,3.55)
 key.position.set(4.64,5.75,2.92);key.castShadow=true
 Object.assign(key.shadow.camera,{left:-4.2,right:4.2,bottom:-3.9,top:3.9,near:.5,far:16})
 key.shadow.mapSize.setScalar(innerWidth<=700?1024:2048)
 key.shadow.bias=-.00022;key.shadow.normalBias=.006;key.shadow.radius=2
 const rim=new T.DirectionalLight(0x4abefa,2.64);rim.position.set(-2.2,2.1,-3.3)
 const work=new T.PointLight(0xff9a41,7.3,4.6);work.position.set(1.75,2.1,-1.16)
 const kicker=new T.PointLight(0x4ddfff,4.6,4.8);kicker.position.set(-2.35,1.3,-1.85)
 scene.add(key,rim,work,kicker,new T.HemisphereLight(0x9bd5ff,0xa27b71,.38))
 const {scene:studio}=await new GLTFLoader().loadAsync('./studio.glb')
 scene.add(studio)
 const get=n=>node(studio,n), ed=get('e_root'),root=get('PICO'),dock=get('Dock')
 for(const [tool,x,z] of [[get('pliers'),-1.752,.97],[get('ratchet_wrench').parent,1.936,.842]]){
  tool.rotateZ(-PI/2)
  const box=new T.Box3().setFromObject(tool,true),center=box.getCenter(v(0,0,0))
  tool.position.add(v(x-center.x,.01-box.min.y,z-center.z))
 }
 // The O in the common brand uses a live portrait of the exact open-frame export.
 const portraitScene=new T.Scene(),pc=new T.PerspectiveCamera(29,1,.01,4),person=ed.clone()
 person.position.set(0,0,0);person.scale.setScalar(1)
 portraitScene.background=new T.Color('#85c6dc');portraitScene.environment=scene.environment
 portraitScene.add(person,rim.clone(),key.clone(),new T.HemisphereLight(0xffffff,0x829dc0,.8))
 pc.position.set(0,.861,.57);pc.lookAt(0,.861,0)
 renderer.setSize(124,124,false);renderer.render(portraitScene,pc)
 const seal=document.getElementById('seal');seal.src=canvas.toDataURL();seal.hidden=false
 const tex=soft()
 function shadow(obj,x,y,z,w,d,a=.9){
  const pl=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:tex,color:0x010509,transparent:true,opacity:a,depthWrite:false}))
  pl.rotation.x=-PI/2;pl.position.set(x,y,z);obj.add(pl);return pl
 }
 shadow(dock,0,.005,0,3.34,3.34);shadow(dock,0,.113,0,1.56,1.56)
 const microShadow=shadow(studio,-2.94,.008,-.34,1.52,1.4),micro=studio.children.find(o=>o.name.startsWith('industrial_microscope'))
 const wrenchShadow=shadow(studio,1.95,.009,.75,1.42,.37);wrenchShadow.rotation.z=.29
 const pliersShadow=shadow(studio,-1.68,.012,.91,.94,.327);pliersShadow.rotation.z=.59
 for(const x of [-.115,.115])shadow(ed,x,.002,.03,.356,.462,1)
 function glow(obj,x,y,z,color,size,a){
  const o=new T.Sprite(new T.SpriteMaterial({map:tex,color,blending:T.AdditiveBlending,opacity:a,transparent:true,depthWrite:false}))
  o.position.set(x,y,z);o.scale.setScalar(size);obj.add(o);return o
 }
 for(let x=-6;x<=6;x+=2)glow(studio,x+.65,2.5,-3,0xffcf82,2,.19)
 for(const x of [-3.48,3.83])glow(studio,x,1.67,-3.04,0x88faff,2.9,.25)
 const dots=new T.BufferGeometry(),dust=new Float32Array(225*3)
 for(let i=0;i<dust.length;i+=3){dust[i]=Math.random()*12-6;dust[i+1]=Math.random()*4;dust[i+2]=Math.random()*-5}
 dots.setAttribute('position',new T.BufferAttribute(dust,3))
 const haze=new T.Points(dots,new T.PointsMaterial({color:0xffe2b1,size:.026,map:tex,transparent:true,opacity:.43,depthWrite:false,blending:T.AdditiveBlending}));scene.add(haze)
 // A fine random roughness field gives machining marks in grazing light.
 const grain=new Uint8Array(256*256)
 for(let i=0;i<grain.length;i++)grain[i]=145+Math.random()*94+13*sin((i>>8)*1.5)
 const noise=new T.DataTexture(grain,256,256,T.RedFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter;noise.generateMipmaps=true;noise.needsUpdate=true
 const polished=new Set()
 studio.traverse(o=>{
  if(!o.isMesh||!o.material.isMeshStandardMaterial)return
  o.receiveShadow=true
  o.castShadow=!/^(Hangar|Desk|Dock|Mark)/.test(o.name)
  const m=o.material
  if(m.name==='edek_helm')m.side=T.FrontSide
  if(/Inox|Enamel|Bench|Titan|Ceramic|Panel|Winding|Ferro/.test(m.name)&&!polished.has(m)){
   polished.add(m)
   m.onBeforeCompile=shader=>{
    shader.uniforms.cut={value:noise}
    shader.vertexShader='varying vec3 cutXYZ;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncutXYZ = position;')
    shader.fragmentShader='uniform sampler2D cut; varying vec3 cutXYZ;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nfloat milling = texture2D(cut, vec2(cutXYZ.x + .26*cutXYZ.z, cutXYZ.y + cutXYZ.z)*vec2(.72,2.)).r; roughnessFactor += (milling-.72)*.44; diffuseColor.rgb *= .93 + .09*milling;')
   }
  }
 })
 // Lower the background contrast and add a local pool of task light.
 const benchLight=new T.SpotLight(0xffebc8,11,7,.77,.71,2)
 benchLight.position.set(-1.3,3.22,.81);benchLight.target.position.set(-.84,0,.03)
 scene.add(benchLight,benchLight.target)
 const activeLamp=new T.PointLight(0x73ffe0,0,2.8)
 activeLamp.position.set(0,.66,1.42);scene.add(activeLamp)
 get('Hangar').traverse(o=>{
  if(!o.isMesh)return
  const m=o.material=o.material.clone()
  if(!m.emissiveIntensity||m.emissive.getHex()===0){
   m.color.multiplyScalar(.39);m.roughness=Math.min(1,m.roughness+.29)
   m.envMapIntensity=.4
  }else if(m.name==='Window'){m.color.multiplyScalar(.24);m.emissiveIntensity=.1}
  else if(m.name==='Tungsten')m.emissiveIntensity=3.9
  if(m.name==='Arc'){m.emissive.set(0x00acc7);m.emissiveIntensity=1.3}
 })
 const wrench=get('ratchet_wrench').parent,pliers=get('pliers')
 const lift=root.clone()
 lift.remove(node(lift,'Hull'));scene.add(lift)
 const bots=[],labelLayer=document.querySelector('#tags')
 function add(i){
  const obj=i?root.clone():root, base=i?dock.clone():dock
  if(i)scene.add(obj,base)
  const g=n=>node(obj,n),h=g('Scope'),hull=g('Hull')
  const paintMat=g('Scope_Enamel').material.clone()
  const feedback=g('PICO_Arc').material.clone()
  for(const a of ['PICO_Arc','MotorL_Arc','MotorR_Arc'])g(a).material=feedback
  node(base,'Dock_Arc').material=feedback
  paintMat.onBeforeCompile=g('Scope_Enamel').material.onBeforeCompile
  obj.traverse(o=>{if(o.material?.name==='Enamel')o.material=paintMat})
  const arms=['L','R'].map((suffix,j)=>{
   const by=n=>g(n+suffix),side=j?1:-1
   const load=by("Weight");const spark=glow(by('Motor'),0,0,.27,0xffbf57,.61,0)
   return {side,load,spark,m:by('Motor'),rot:by('Rotor'),ring:by('Torque'),u:by('Arm'),e:by('Elbow'),r:by('Rod'),t:by('Tool'),a:g('Jaw'+suffix+'A'),b:g('Jaw'+suffix+'B'),q:-.46,d:0}
  })
  const mount=lift.clone();scene.add(mount)
  const tag=document.createElement('span');labelLayer.append(tag)
  bots.push({obj,base,mount,h,hull,arms,paintMat,feedback,tag,twin:g("Twin"),mono:g("Mono"),ant:g('Aerial'),prev:null,click:0,turn:0})
 }
 add(0)
 const body=get('e_tulow'),neck=get('e_glowa'),boom=get('Boom'),fore=get('Fore'), fingers=['L','P'].map((k,i)=>({s:i?-1:1,arm:get('e_ramie_'+k),el:get('e_lokiec_'+k),w:get('e_nadg_'+k)}))
 // Two rigid links per leg. Solve in pelvis space, keeping both ankles locked to the mat.
 const hip=get('e_biodra'),legs=['L','P'].map((suffix,i)=>{
  const s=i?-1:1
  return {s,thigh:get('e_udo_'+suffix),knee:get('e_kolano_'+suffix),foot:get('e_stopa_'+suffix),
   sole:new T.Quaternion().setFromAxisAngle(v(0,1,0),s*PI/15),ankle:v(s*.115,.075,0)}
 })
 function balance(move,smooth,k){
  const shift=move===0?-.023:move===2?.023:0
  hip.position.x=lerp(hip.position.x,shift+.004*sin(k*2),smooth)
  hip.position.y=lerp(hip.position.y,move===3?.375:move===1?.429:.417+.005*cos(k*3.3),smooth)
  for(const a of legs){
   const d=a.ankle.clone().sub(hip.position).sub(a.thigh.position)
   const L=clamp(d.length(),.071,.35995),A=.145,B=.215
   const hinge=v(a.s*.124,.6,1).cross(d).normalize()
   const alpha=Math.acos(clamp((A*A+L*L-B*B)/(2*A*L),-1,1))
   const axis=d.normalize().applyAxisAngle(hinge,-alpha).negate()
   const basis=new T.Matrix4().makeBasis(hinge,axis,hinge.clone().cross(axis))
   a.thigh.quaternion.setFromRotationMatrix(basis)
   a.knee.rotation.x=PI-Math.acos(clamp((A*A+B*B-L*L)/(2*A*B),-1,1))
   a.foot.quaternion.copy(a.thigh.quaternion).multiply(a.knee.quaternion).invert().multiply(a.sole)
  }
 }
 const target=v(0,.8,0),pos=v(.3,1.52,4.75)
 let lastW=0,lastH=0,first=true,prevCount=0
 function frame({time,dt,players,mode,mentor,spin=0,inspect=0,clock=0,zoom=1}){
  const w=innerWidth,h=innerHeight,asp=w/h,portrait=asp<.86,count=players.length,solo=count===1,menu=mode==='menu'
  let smooth=first||prevCount!==count?1:1-Math.exp(-dt*5.8)
  first=false;prevCount=count
  if(w!==lastW||h!==lastH){
   lastW=w;lastH=h;renderer.setPixelRatio(Math.min(1.65,devicePixelRatio,Math.sqrt(2050000/(w*h))))
   renderer.setSize(w,h,false);camera.aspect=asp;camera.updateProjectionMatrix()
  }
  while(bots.length<count)add(bots.length)
  const k=time,angle=sin(k*.4)
  const stacked=portrait&&!solo,short=portrait&&(h<685||asp>.63)
  const wide=menu&&asp>=1.2
  const aim=solo?(portrait?(menu?-.07:0):wide?-Math.max(1.39,1.4*asp/1.8):-.49):stacked?0:count>=4?-.24:0
  const spread=count===2?2.54:count===3?2.1:count===4?1.77:1.55
  const scl=solo?1:stacked?.69:spread/3.36
  const viewW=solo?(portrait?(mode==='build'?4.4:players[0].arm===1?4.04:3.73):wide?6.24:5.35):stacked?(count>3?(short?5.58:5.02):4.63):spread*(count+(count>=4?.74:.22))
  const viewH=Math.max(wide?2.97:menu?3.16:3.28,viewW/asp,portrait?5.2:0)
  const dist=viewH/(2*Math.tan(PI*camera.fov/360))/zoom
  const yaw=portrait?.024*sin(k*.65):solo?(menu?.108+.068*angle:mode==='run'?.133*sin(clock*1.6):-.073):.017*cos(k*.38)
  const pitch=portrait?(stacked?.301:.234):solo?(menu?.177:mode==='build'?.293:.18):.216
  const y=portrait?(stacked?(count>3?1.294:1.13):1.255):solo?(menu?(wide?.855:.9):1.015):.86*scl+.22
  target.lerp(v(aim,y,0),smooth)
  pos.lerp(v(aim+dist*sin(yaw)*cos(pitch),y+dist*sin(pitch),dist*cos(yaw)*cos(pitch)),smooth)
  camera.position.copy(pos);camera.lookAt(target)
  const focusDist=pos.distanceTo(target)
  scene.fog.near=focusDist+.8;scene.fog.far=focusDist+9.4
  const shift=portrait?(menu?.007:.014):menu?(wide?.017:-.026):.049
  camera.setViewOffset(w,h,0,Math.round(h*shift),w,h)
  camera.updateMatrixWorld()
  micro.visible=microShadow.visible=count<3
  wrench.visible=pliers.visible=pliersShadow.visible=wrenchShadow.visible=solo
  get('Crane').position.x=solo?2.91:4.52
  const es=solo?(portrait?1.44:1.64):stacked?(count===2?1.2:.99):1.24
  lift.visible=portrait||!solo
  const mx=count===2?-.945:count===4?1.12:0,my=count>3?1.658:1.135,mz=count>3?-1.48:-1.38
  lift.position.set(solo?-1.066:0,0,-1.421);lift.scale.set(1.055,solo?2.98:1.04,1.055)
  if(stacked){lift.position.set(mx,0,mz);lift.scale.set(.98,my/.402,.98)}
  activeLamp.intensity=mode==='run'?.35+2.35*(players.find(p=>p.self)?.flash||0):.08
  work.intensity=6.9+.9*sin(k*2.7)
  ed.scale.setScalar(es)
  ed.position.set(solo?(portrait?-1.066:wide?-1.733:-1.936):0,solo?(portrait?1.202:.009):.42,solo?(portrait?-1.421:-.435):-1.421)
  if(stacked)ed.position.set(mx,my+.004,mz)
  ed.rotation.y=solo?.15+.037*sin(k*1.4):-.1
  balance(mentor,smooth,k)
  body.rotation.y=lerp(body.rotation.y,mentor===0?-.2:mentor===2?.22:.06,smooth)
  body.rotation.x=lerp(body.rotation.x,.064+.04*sin(k*2.7)+(mentor===3?.385:0),smooth)
  neck.rotation.x=lerp(neck.rotation.x,mentor===3?.3:mentor===1?-.166:.071+.06*cos(2.4*k),smooth)
  neck.rotation.y=lerp(neck.rotation.y,mentor===0?-.36:mentor===2?.36:.17*cos(k*.91)+.1,smooth)
  for(const a of fingers){
   const active=mentor===1||(mentor===0&&a.s<0)||(mentor===2&&a.s>0)
   a.arm.rotation.z=lerp(a.arm.rotation.z,a.s*(active?(mentor===1?2.43:1.48):.29+.046*sin(k*2+a.s)),smooth)
   a.arm.rotation.x=lerp(a.arm.rotation.x,active?-.25:mentor===3?-.63:-.056,smooth)
   a.el.rotation.x=lerp(a.el.rotation.x,active?-.56:mentor===3?-.1:-.43-.13*sin(k*1.82+a.s),smooth)
   a.w.rotation.z=a.s*(active?.42:.13)*sin(k*5.4)
   a.w.rotation.x=lerp(a.w.rotation.x,active?-.35:.086,smooth)
  }
  boom.rotation.z=.12*sin(k*.6);fore.rotation.z=.17+.5*sin(k*.85);haze.position.y=.12*sin(k*.65)
  for(let i=0;i<bots.length;i++){
   const b=bots[i],p=players[i]
   b.mount.visible=!!(p&&stacked&&!p.self);b.obj.visible=b.base.visible=!!p;b.tag.hidden=!p||solo
   if(!p)continue
   const selfIndex=players.findIndex(x=>x.self)
   const other=i>selfIndex?i-1:i
   const row=other>>1,topRow=!p.self&&stacked&&(row>0||count<=3)
   const x=!stacked?(i-(count-1)/2)*spread:p.self?0:count===2?.94:(other%2?1.12:-1.12)
   const z=!stacked?(count>2?.29:0):p.self?.94:row?-1.48:count<=3?-.84:-.355
   const by=!stacked||p.self?0:count<=3?1.254:.58+row*1.08
   const scale=stacked&&!p.self?.51:scl
   b.mount.position.set(x,0,z);b.mount.scale.set(scale*1.77,by/.402,scale*1.77);b.base.position.set(x,by,z);b.base.scale.setScalar(scale)
   b.obj.position.set(x,by+.109*scale,z);b.obj.scale.setScalar(scale)
   b.obj.rotation.y=solo?spin+(menu?-.1+.23*sin(k*.57):.08):-.043*x
   b.paintMat.color.set(paint[p.paint])
   b.feedback.emissive.set(p.hit?0x9dff29:0x12d8ff);b.feedback.emissiveIntensity=1.08+3*(p.flash||0)
   if(b.twin){b.twin.visible=!p.eye;b.mono.visible=!!p.eye}
   if(b.prev!==p.motor+':'+p.arm+':'+p.eye){if(b.prev)b.click=.52;b.prev=p.motor+':'+p.arm+':'+p.eye}
   b.click=Math.max(0,b.click-dt)
   const slide=b.click>0?(portrait?.21:.35)*sin((b.click/.52)*PI):0
   const move=p.q?.[2],q=p.q||rest
   for(let j=0;j<2;j++){
    const a=b.arms[j],s=a.side
    const desired=q[j]
    a.d=lerp(a.d,desired-a.q,smooth)
    a.q=lerp(a.q,desired,p.direct?1:Math.min(1,1-Math.exp(-dt*12)))
    a.m.position.x=s*(.431+slide*.71);a.rot.rotation.z=s*(a.q*2.4+k*(p.motor===1?.71:1.76))
    a.ring.visible=p.motor!==0;a.ring.scale.setScalar(p.motor===2?.95:1)
    const len=[.83,1.28,1.06][p.arm]
    a.r.scale.x=len;a.t.position.x=s*(.429*len+slide)
    a.u.rotation.z=s*a.q
    a.e.rotation.z=lerp(a.e.rotation.z,s*(.39+.37*cos(2*a.q)+.23*a.d+(move===3?-.502:move===1?-.29:0)),1-Math.exp(-dt*18))
    if(a.load){a.load.visible=!!p.mass;a.load.scale.setScalar(.68+p.mass*.28)}
    a.a.rotation.z=s*(p.mass?.16:.02+.14*cos(k*4)+.14*(move===1));a.b.rotation.z=-a.a.rotation.z
    a.spark.material.opacity=clamp(b.click*2)+.52*(p.flash||0)
   }
   const tilt=b.arms[1].q-b.arms[0].q
   b.hull.rotation.z=-.048*tilt
   b.hull.position.y=.352+.009*cos(k*3.1)+.026*(p.flash||0)
   b.h.position.y=.538+slide*.28
   b.h.rotation.y=.23*tilt+.105*sin(k*1.82)
   b.h.rotation.x=lerp(b.h.rotation.x,.037*sin(k*2.63)+(move===3?.3:-.026),smooth)
   b.h.rotation.z=.054*sin(k*1.53)+.071*tilt
   b.ant.rotation.z=-.12*sin(k*3.7)-.157*tilt
   if(!solo){
    let pt=(topRow?v(x,by+1.86*scale,z):v(x,by+.06,z+.82*scale)).project(camera)
    b.tag.style.transform=topRow?'translate(-50%,-100%)':'translate(-50%,0)'
    b.tag.style.maxWidth=stacked&&w<=365&&!p.self&&!topRow?'21vw':''
    b.tag.style.left=clamp((pt.x+1)*w*.5,stacked&&!p.self&&!topRow?Math.min((w<=365?.105:.145)*w,57)+53:Math.min(w*.15,86),w-Math.min(w*.15,86))+'px';b.tag.style.top=(1-pt.y)*h*.5+'px'
    const compact=stacked&&w<=365&&count>2&&!p.self
    const title=(compact?'#'+(i+1):portrait&&count>2&&!p.self?(i+1)+' · '+p.name.split(' ').pop():p.name)+' '+p.detail;if(b.tag.textContent!==title)b.tag.textContent=title
    b.tag.style.setProperty('--ac',paint[p.paint]);b.tag.className=p.self?'you':''
   }
  }
  if(inspect){
   ed.position.set(0,.01,1.58);body.rotation.set(0,0,0);neck.rotation.set(0,0,0);ed.rotation.y=(inspect-1)*Math.PI*.5;ed.scale.setScalar(1.6)
   bots.forEach(b=>b.obj.visible=b.base.visible=false)
   camera.clearViewOffset();camera.position.set(0,.91,4.95);camera.lookAt(0,.82,1.58)
  }
  renderer.render(scene,camera)
 }
 return {frame,stats:()=>({...renderer.info.render})}
}

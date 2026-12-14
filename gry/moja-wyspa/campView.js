import * as C from './camp.js'
import * as R from './rules.js'
import * as T from './three.module.min.js'
const V=(...a)=>new T.Vector3(...a),pi=Math.PI,up=V(0,1,0),{sin,cos}=Math
export function campView({scene,land,group,put,shadow,disk,base}){
 const firelight=new T.PointLight(0xff8736,0,9,1.56)
 const lamp=new T.PointLight(0xffb963,0,6,1.4)
 scene.add(firelight,lamp)
 const interior=group(scene);interior.position.set(0,18,0);put(interior,'Room',0,0,0)
 put(interior,'Island0',0,-.17,0,.4,1.17)
 for(const [x,z,r] of [[-2.15,-4.8,.4],[3.22,-5.7,-.53]]){
  put(interior,'Trunk0',x,-.15,z,r,1.5)
  put(interior,'Fronds0',x,-.15,z,r,1.5)
 }
 for(const i of [-1,1]){
  put(interior,'Bloom',i*1.83,-.17,3.37,i*2,.77)
  put(interior,'Bloom',i*2.67,-.17,3.1,-i,.91)
 }
 put(interior,'Crate',-2.67,0,1.45,.32,1).scale.set(.93,1.15,1.27)
 put(interior,'Bloom',-2.67,.31,1.45,.8,1.04)
 const frost=new T.MeshStandardMaterial({color:0x5fffb0,transparent:true,opacity:.75,roughness:.5})
 const guideMat=new T.MeshBasicMaterial({color:0x6aefa7,transparent:true,opacity:.82,depthWrite:false,side:T.DoubleSide})
 const ghost=group(scene),guide=new T.Mesh(new T.RingGeometry(.94,1,60),guideMat)
 guide.rotation.x=-pi/2;guide.position.y=.068
 const foot=new T.Mesh(new T.CircleGeometry(.21,3),guideMat);foot.rotation.x=-pi/2;foot.rotation.z=pi;foot.position.set(0,.088,2.1)
 ghost.add(guide,foot)
 let shadowPlan=null,previewKey=''
 const made=[]
 base.getObjectByName('Ember').material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const glowMat=new T.SpriteMaterial({map:disk,color:0xff7d27,opacity:.47,blending:T.AdditiveBlending,transparent:true,depthWrite:false})
 function build(parent,t,shade,angle,roof){
  let g=group(parent),type=C.recipes[t][3]
  if(type==='Plant'){
   put(g,'Trunk0',0,0,0,0,.83);put(g,'Fronds0',0,0,0,0,.83)
  }else put(g,t===6?'Home'+roof:type,0,0,0)
  if(t===6){put(g,'Bloom',-1.22,0,1.13,.6,.79);put(g,'Bloom',1.33,0,1.06,2,.72)}
  if(t===2){
   let flame=group(g)
   put(flame,'Ember',0,0,0)
   let aura=new T.Sprite(glowMat);aura.scale.set(2.6,2.8,1);aura.position.y=.56;flame.add(aura)
   g.userData.flame=flame
   g.userData.embers=[]
   for(let j=0;j<11;j++)g.userData.embers.push(put(flame,'Ember',0,0,0,0,.042))
  }
  if(t===5)g.userData.rotor=put(g,'Rotor',.05,1.84,.85)
  if(t===15){let aura=new T.Sprite(glowMat);aura.scale.set(1.34,1.66,1);aura.position.y=1.16;g.add(aura)}
  const w=C.recipes[t][4]*2.52
  if(shade)shadow(g,0,0,w,w*.9)
  g.rotation.y=angle
  return g
 }
 const front=build(land[0],2,true,0,0)
 front.position.set(-2.51,0,4.74)
 const details=group(land[0]);put(details,'Crate',1.74,0,4.28,.6);put(details,'Rod',1.67,.76,4.28,.2,1.17)
 put(details,'Coconut',1.55,0,5.08,.1,.84)
 const palmObjects=land.map((g,k)=>C.trees.map(([x,z,l=0],j)=>{
   let parts=g.children.filter(o=>o.userData.palm===j)
   let trunk=group(g)
   trunk.position.set(x,0,z)
   for(let p of parts){p.position.x-=x;p.position.z-=z;trunk.add(p)}
   let stub=put(g,'Stump',x,0,z)
   return {trunk,stub,x,z,l}
 }))
 function burn(o,t,lit){
  const f=o.userData.flame
  f.visible=lit
  if(!lit)return
  f.scale.y=.94+.13*sin(t*9.1)+.09*cos(t*16.63)
  f.rotation.y=.27*sin(t*5)
  for(const [j,obj] of o.userData.embers.entries()){
   const h=(.69*t+j*.13)%1
   obj.position.set(.26*sin(j*3.1+t*1.1)+h*h*.32,h*1.6+.58,.25*cos(j*2.7+t*.62))
   obj.scale.setScalar((1-h)*.054)
  }
  firelight.position.copy(o.localToWorld(V(0,.78,0)))
  firelight.intensity=4.2+.49*sin(9*t)+.64*cos(t*4.82)
 }
 function update(s,k,p,menu,sea,t,plan,dt){
  const inside=!!p.inside,g=land[k]
  firelight.intensity=0;lamp.intensity=0
  front.visible=details.visible=menu
  if(menu)burn(front,t,true)
  interior.visible=inside
  if(inside){
   lamp.position.set(1.86,19.74,-2.14);lamp.intensity=7
  }
  palmObjects.forEach((arr,i)=>{
   for(let j=0;j<arr.length;j++){
    const a=arr[j],felled=s.cut[i]>>j&1,open=a.l<=s.size[i]
    if(felled&&!a.cut&&s.event?.type==='timber'&&i===k&&s.event.n===j)a.fall=t
    a.cut=felled
    const age=a.fall?Math.max(0,t-a.fall):10
    a.stub.visible=open&&!!felled
    a.trunk.visible=open&&(!felled||age<1.6)
    if(a.trunk.visible){
     const f=felled?Math.min(1,age/1.04):0
     const shake=Object.values(s.crew).some(u=>u.job?.[0]===j+200&&u.action==='cut')?.067*sin(t*15):0
     a.trunk.rotation.z=shake-Math.sign(a.x)*f*f*1.5
     a.trunk.scale.setScalar(felled?Math.min(1,Math.max(.001,(1.6-age)*2)):1)
    }
   }
  })
  for(let i=0;i<Math.max(made.length,s.builds.length);i++){
   const b=s.builds[i]
   if(!b||b[0]<0){if(made[i])made[i].visible=false;continue}
   const [l,x,z,n,a,roof]=b
   const name=b.join('/')
   let o=made[i]
   if(!o||o.userData.signature!==name){
    if(o)o.removeFromParent()
    made[i]=o=build(land[l],n,true,a,roof)
    o.position.set(x,0,z);o.userData.signature=name
   }
   o.visible=true
   if(!menu&&s.delay>0&&s.event?.type==='place'&&s.event.n===i){
    const f=R.limit(1-s.delay/1.12,0,1);o.scale.setScalar(.05+.95*(1-(1-f)**3)+sin(f*3.14)*.087)
   }else o.scale.setScalar(1)
   if(l!==k||inside)continue
   if(n===2)burn(o,t,C.lit(s,l))
   if(n===15&&!lamp.intensity){lamp.position.copy(o.localToWorld(V(0,1.2,0)));lamp.intensity=3.88}
   if(n===5)o.userData.rotor.rotation.z+=dt*(s.mills[k]?3.74:.47)
  }
  ghost.visible=!!plan&&!inside&&!sea&&!menu
  if(ghost.visible){
   if(ghost.parent!==g)g.add(ghost)
   const {n,x,z,ang,roof,move}=plan,key=n+'-'+roof
   if(key!==previewKey){
    previewKey=key
    shadowPlan?.removeFromParent()
    shadowPlan=build(ghost,n,false,0,roof)
    shadowPlan.traverse(o=>{if(o.isMesh){o.original=o.material;o.castShadow=false}if(o.isSprite)o.visible=false})
   }
   ghost.position.set(x,.04,z);ghost.rotation.y=ang
   guide.scale.setScalar(C.recipes[n][4]);foot.visible=n===6
   const bad=R.check(s,k,n,x,z,ang,move)
   shadowPlan.traverse(o=>{if(o.isMesh)o.material=bad?frost:o.original})
   frost.color.setHex(0xff5842);guideMat.color.setHex(bad?0xf5302e:0x00efaf)
  }
 }
 const cord=new T.LineBasicMaterial({color:0xffefcd})
 const waterRing=new T.RingGeometry(.96,1,38)
 function action(a,b,t,dt,s,key){
  const {body,model}=a
  const cut=b.action==='cut',fish=!!b.fishing
  const catchFish=!!b.haul&&b.action==='cheer'&&b.busy>0
  const lift=catchFish?Math.min(1,(.97-b.busy)/.78):0
  if(!a.gear&&(cut||fish||catchFish)){
   const hand=group(body)
   let rod=put(hand,'Rod',0,0,0,0,1)
   let saw=put(hand,'Saw',0,0,0)
   const line=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),cord)
   line.frustumCulled=false;body.add(line)
   const bob=put(body,'Float',.17,-.28,2.31)
   const ripple=new T.Mesh(waterRing,new T.MeshBasicMaterial({color:0xfff8d3,transparent:true,opacity:.78}))
   ripple.rotation.x=-pi/2;body.add(ripple)
   a.gear={hand,rod,saw,bob,line,ripple,catchs:[0,1,2].map(n=>put(body,'Catch'+n,0,0,0,0,1.25))}
  }
  if(!a.gear)return
  const {hand,rod,saw,bob,line,ripple,catchs}=a.gear
  hand.visible=fish||cut||catchFish;rod.visible=line.visible=fish||catchFish;bob.visible=ripple.visible=fish;saw.visible=cut
  for(const [i,o] of catchs.entries()){
   o.visible=catchFish&&i===b.haul-1
   if(o.visible){
    const t0=1-(1-lift)**2
    o.position.set(.24+.3*t0,(-.31-body.position.y)*(1-t0)+1.2*t0+.79*sin(pi*lift),2.82-2.14*t0)
    o.rotation.y=-.63+lift*3.9;o.rotation.z=cos(lift*8)*.72+.35
   }
  }
  if(!hand.visible)return
  const phase=sin(b.busy*15),arm=model.getObjectByName('e_ramie_P'),elbow=model.getObjectByName('e_lokiec_P')
  arm.rotation.set(cut?-.74-.39*phase:-.71,0,-.17)
  elbow.rotation.set(cut?-.85+.32*phase:-.86,0,0)
  hand.position.copy(body.worldToLocal(model.getObjectByName('e_nadg_P').localToWorld(V(0,-.062,0))))
  if(cut){hand.rotation.x=.15+.22*phase;return}
  hand.rotation.x=.04*sin(3*t)+(C.bite(b)?.12*sin(14*t):0)-.81*lift
  let hit=C.bite(b),fy=-.307-body.position.y
  bob.position.set(.24,fy+.045*sin(t*3)+(hit?.081*sin(t*18):0),2.82+.07*sin(t))
  if(catchFish)bob.position.copy(catchs[b.haul-1].position)
  ripple.position.set(.24,fy+.064,bob.position.z)
  const f=(t*(hit?2.45:.73))%1
  ripple.scale.setScalar(.25+f*.42);ripple.material.opacity=(1-f)*.94
  const start=body.worldToLocal(rod.localToWorld(V(0,.84,1.65))),v=line.geometry.attributes.position
  v.setXYZ(0,start.x,start.y,start.z);v.setXYZ(1,bob.position.x,bob.position.y+.1,bob.position.z);v.needsUpdate=true
 }
 return {update,action,interior}
}

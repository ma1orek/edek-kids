import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
import {geometry,trial,types,X,Z,stages,near,turn} from './physics.mjs'
const V=(...a)=>new T.Vector3(...a),gr=()=>new T.Group(),pi=Math.PI
const sat=x=>Math.max(0,Math.min(x,1)),mix=(x,y,t)=>x+(y-x)*t
const place=(scene,o,x=0,y=0,z=0,angle=0,k=1)=>{scene.add(o);o.position.set(x,y,z);o.rotation.y=angle;o.scale.setScalar(k);return o}
const canvas=document.querySelector('#stage')
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power',alpha:false})
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=1.045
const world=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.024,52)
world.background=new T.Color(0xffead1)
world.fog=new T.FogExp2(0xfdeacb,.045)
const sun=place(world,new T.DirectionalLight(0xffe6bc,3.05),-4,7,-4)
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:25})
sun.shadow.mapSize.set(1536,1536)
sun.shadow.bias=-.00015;sun.shadow.normalBias=.008;sun.shadow.radius=3
world.add(new T.HemisphereLight(0xfffaff,0xffd6c3,.88))
place(world,new T.DirectionalLight(0xfff4df,1.14),4,4,5)
function tex(){
 const c=document.createElement('canvas');c.width=512;c.height=256
 const ctx=c.getContext('2d')
 const g=ctx.createLinearGradient(0,0,0,256)
 for(const [t,col] of [[0,'#fffae5'],[.47,'#d7e8ee'],[.53,'#79644b'],[1,'#bdb3a0']])g.addColorStop(t,col)
 ctx.fillStyle=g;ctx.fillRect(0,0,512,256)
 for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#ffffff':'#443e42';ctx.fillRect(i*105,66,34,72)}
 const env=new T.CanvasTexture(c);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace
 world.environment=env;world.environmentIntensity=.38
 const a=new Uint8Array(256*256)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*255
 const t=new T.DataTexture(a,256,256,T.RedFormat)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true
 return t
}
const noise=tex()
function finish(m){
 const name=m.name
 if(['sky','glint','light'].includes(name)){m.emissive.setHex(name==='light'?0xffb255:0xfff6df);m.emissiveIntensity=name==='sky'?2:1.3}
 if(name==='fleece'||name==='velvet')m.side=T.DoubleSide
 if(name.startsWith('edek_')&&['edek_belka','edek_led'].includes(name)){
   m.color.setHex(0x24d4ee);m.emissive.setHex(0x1af1ff);m.emissiveIntensity=1.8
 }
 if(!['fleece','weave','velvet','satin','wood','plaster'].includes(name))return
 m.customProgramCacheKey=()=>name
 const pattern={
   wood:'vec2 a=vec2(pos.x+pos.y*.91,pos.z+pos.y*.33); float b=texture2D(pattern,a*.021).r; float grain=texture2D(pattern,a*vec2(.022,.52)+b*.026).r; diffuseColor.rgb*=.79+.24*grain+.145*b+.042*sin((a.y+.025*b)*342.);',
   weave:'vec2 a=pos.xz+pos.y;float fuzz=texture2D(pattern,a*1.52).r;float yarn=sin(a.x*311.)*sin(a.y*307.);diffuseColor.rgb*=.73+.44*fuzz+.09*yarn+.036*sin(a.y*584.);',
   fleece:'diffuseColor.rgb*=.91+.18*texture2D(pattern,pos.xy*2.7).r;',
   velvet:'diffuseColor.rgb*=.84+.27*texture2D(pattern,(pos.xy+pos.z)*1.6).r;',
   plaster:'diffuseColor.rgb*=.89+.15*texture2D(pattern,(pos.xy+pos.z)*.31).r;',
   satin:'diffuseColor.rgb*=.95+.08*texture2D(pattern,pos.xz*.87).r;'
 }[name]
 m.onBeforeCompile=shader=>{
    shader.uniforms.pattern={value:noise}
    shader.vertexShader='varying vec3 pos;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n pos=(modelMatrix*vec4(transformed,1.)).xyz;')
    shader.fragmentShader='varying vec3 pos;uniform sampler2D pattern;\n'+shader.fragmentShader
      .replace('#include <color_fragment>','#include <color_fragment>\n'+pattern)
      .replace('#include <opaque_fragment>',`
        vec2 st=vec2(pos.x-.46*pos.z+.31*pos.y,pos.z+.83*pos.y);
        float ray=(1.-smoothstep(2.75,3.38,abs(st.x+.41)))*(1.-smoothstep(2.6,3.9,abs(st.y+.31)));
        ray*=smoothstep(.0,.15,abs(sin((st.x+.32)*1.67)))*smoothstep(.0,.25,abs(st.y-1.08));
        outgoingLight*=mix(vec3(.79,.80,.85),vec3(1.37,1.19,.96),ray);
        ${name==='fleece'?'outgoingLight+=vec3(.39,.21,.115)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);':''}
        #include <opaque_fragment>`)
 }
}
const library={},seen=new Set()
function prep(root){
 root.traverse(o=>{if(o.isMesh){
    const m=o.material
    o.castShadow=!['glint','shade','marker','sky','weave','light','plaster'].includes(m.name)
    o.receiveShadow=!['glass','glint','shade','marker','sky'].includes(m.name)
    if(!seen.has(m)){seen.add(m);finish(m)}
 }})
}
const asset=n=>library[n].clone()
const build=gr(),objects=gr(),actors=gr(),hint=gr()
world.add(build,objects,actors,hint)
function softenFur(mesh){
 const geo=mesh.geometry, pos=geo.attributes.position,col=geo.attributes.color
 const a=geo.index.array, used=new Uint8Array(pos.count)
 for(const i of a)used[i]++
 for(let j=0;j<a.length;j+=3){
    const l=a[j],r=a[j+1],tip=a[j+2]
    if(used[l]>1||used[r]>1||used[tip]>1)continue
    const u=V().fromBufferAttribute(pos,l),v=V().fromBufferAttribute(pos,r)
    if(u.distanceTo(v)>.009)continue
    const mid=u.clone().lerp(v,.5),peak=V().fromBufferAttribute(pos,tip)
    u.lerp(mid,.42);v.lerp(mid,.42);peak.lerp(mid,.09)
    pos.setXYZ(l,u.x,u.y,u.z);pos.setXYZ(r,v.x,v.y,v.z);pos.setXYZ(tip,peak.x,peak.y,peak.z)
    for(const i of [l,r,tip]){
       const f=i===tip?.89:1.04
       col.setXYZ(i,Math.min(1,col.getX(i)*f),Math.min(1,col.getY(i)*f),Math.min(1,col.getZ(i)*f))
    }
 }
}
let ed,head,body,face,nose,ears,eyes,paws,whiskers,beast,contact,beacon,flag,rockers,food,tiles,grid,indicator,rocket,pose,view,hand
let starOutline,elapsed=0,camT=V(),lastMode='',ready=false,focus=14,aperture=0,highlights=[]
const shadowMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{},
 vertexShader:'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 p;void main(){float a=1.-smoothstep(.09,.5,length(p));gl_FragColor=vec4(.15,.061,.041,a*.48);}'})
function shade(group,x,y,z,w,h){
 const o=place(group,asset('shadow'),x,y,z);o.scale.set(w,1,h);o.children[0].material=shadowMat;return o
}
function robot(root){
 // Batch rigid geometry in joint space, retaining the original surface and pivots.
 root.updateMatrixWorld(true)
 const joints=['e_glowa','e_tulow','e_ramie_L','e_ramie_P','e_lokiec_P','e_lokiec_L']
 const grouped=new Map(),orig=[]
 root.traverse(o=>{
    if(!o.isMesh)return
    let p=o.parent;while(p!==root&&!joints.includes(p.name))p=p.parent
    if(!grouped.has(p))grouped.set(p,new Map())
    const byMat=grouped.get(p)
    if(!byMat.has(o.material))byMat.set(o.material,[])
    const geom=o.geometry.clone()
    geom.applyMatrix4(p.matrixWorld.clone().invert().multiply(o.matrixWorld))
    byMat.get(o.material).push(geom);orig.push(o)
 })
 for(const ob of orig){ob.visible=false}
 for(const [p,arr] of grouped)for(const [mat,meshes] of arr){
    const geom=mergeGeometries(meshes)
    if(geom){const mesh=new T.Mesh(geom,mat);p.add(mesh)}
 }
 return root
}
function stampHelmet(){
 const logoScene=new T.Scene(),lCam=new T.OrthographicCamera(-.151,.151,.151,-.151,.01,4)
 const skull=head.clone()
 skull.position.set(0,0,0);skull.quaternion.identity()
 logoScene.environment=world.environment;logoScene.environmentIntensity=.56;logoScene.add(skull)
 logoScene.add(new T.HemisphereLight(0xfffaff,0xffd6c3,1.9))
 place(logoScene,new T.DirectionalLight(0xfff4df,2),-2,4,5)
 const box=new T.Box3()
 skull.updateMatrixWorld(true)
 skull.traverseVisible(o=>{if(o.isMesh)box.expandByObject(o)})
 const center=box.getCenter(V())
 lCam.position.copy(center);lCam.position.z+=1
 const output=document.getElementById('helmet'),ctx=output.getContext('2d')
 const rt=new T.WebGLRenderTarget(160,160,{samples:4})
 rt.texture.colorSpace=T.SRGBColorSpace
 const pix=new Uint8Array(160*160*4)
 renderer.setRenderTarget(rt);renderer.setClearAlpha(0)
 renderer.render(logoScene,lCam)
 renderer.readRenderTargetPixels(rt,0,0,160,160,pix)
 renderer.setRenderTarget(null);renderer.setClearAlpha(1);rt.dispose()
 const bitmap=ctx.createImageData(160,160)
 for(let y=0;y<160;y++)bitmap.data.set(pix.subarray(y*640,(y+1)*640),(159-y)*640)
 ctx.putImageData(bitmap,0,0)
}
export async function setup(){
 const loader=new GLTFLoader()
 const [kit,bot,duck,pillow]=await Promise.all(['workshop','edek','duck','pillows'].map(n=>loader.loadAsync('./'+n+'.glb').then(g=>g.scene)))
 kit.traverse(o=>{
    if(!o.isMesh)return
    if(['face_fleece','rump_fleece'].includes(o.name))softenFur(o)
    if(o.name.startsWith('ear')&&o.material.name==='satin'){
       o.material=o.material.clone();o.material.roughness=.91
    }
    if(o.name==='tunnel_satin')o.scale.z=.942
    if(o.name==='room_satin'||o.name==='room_wood'){
       // One smaller stack beyond the railway. Keep its base on the same floor.
       const pts=o.geometry.attributes.position
       for(let j=0;j<pts.count;j++){
          const x=pts.getX(j),z=pts.getZ(j)
          if(Math.hypot(x-4.65,z+4.58)<.755&&pts.getY(j)<2.009)
             pts.setXYZ(j,4.65+.74*(x-4.65),pts.getY(j)*.74,-4.58+.74*(z+4.58))
       }
    }
 })
 prep(kit);prep(duck);prep(pillow)
 for(const o of kit.children)library[o.name]=o
 const room=place(world,asset('room'));prepareRoom(room)
 place(world,duck,4.35,.001,-1.34,-.88,1.18)
 shade(world,4.35,.007,-1.34,1.6,1.58)
 for(let j=0;j<14;j++){
    const star=place(world,asset('star'),7.95,2.1+.36*Math.sin(1.7*j)+.42*(j%3),j*.83-5.8,-pi/2,1.4+j%3*.55)
    star.rotation.z=j*.66
 }
 place(world,pillow,-6,1.114,-1.82,.1)
 place(world,asset('pencil'),-3.54,.063,2.77,-.32,1.28)
 place(world,asset('pencil'),2.68,.053,2.86,.49,1.24)
 place(world,asset('pencil'),2.89,.054,3.02,.08,.91)
 ed=place(actors,robot(bot));prep(ed)
 head=ed.getObjectByName('e_glowa');hand=ed.getObjectByName('e_lokiec_L')
 for(const o of [head,hand])if(o)o.userData.rest=o.quaternion.clone()
 stampHelmet();beast=place(actors,gr());body=place(beast,asset('rump'))
 face=place(beast,gr(),0,.217,.132);place(face,asset('face'))
 nose=place(face,asset('nose'),0,-.013,.167)
 const pair=f=>[-1,1].map(f)
 eyes=pair(i=>place(face,asset('eye'+i),i*.093,.017,.114,i*.31))
 ears=pair(i=>place(face,asset('ear'+i),i*.115,.104,-.028,i*.26))
 whiskers=pair(i=>place(face,asset('whisk'+i),i*.061,-.032,.144))
 paws=[0,1,2,3].map(()=>place(beast,asset('paw')))
 contact=shade(actors,0,.105,0,.56,.78)
 indicator=place(actors,asset('star'))
 starOutline=place(actors,asset('star'))
 starOutline.children[0].material=ink(0x743118)
 indicator.children[0].material=ink(0xffbf22)
 beacon=place(actors,asset('nibble'))
 flag=place(actors,asset('goal'))
 const dust=new T.BufferGeometry()
 let points=[]
 for(let i=0;i<236;i++)points.push(Math.random()*9-4.5,Math.random()*3,Math.random()*7-3.5)
 dust.setAttribute('position',new T.Float32BufferAttribute(points,3))
 rocket=place(world,new T.Points(dust,new T.PointsMaterial({color:0xffedb5,size:.012,transparent:true,opacity:.67,depthWrite:false})))
 resize();ready=true
}
const inks={}
function ink(color,alpha=1){
 const id=color+':'+alpha
 return inks[id]??=new T.MeshBasicMaterial({color,opacity:alpha,transparent:true,depthWrite:false})
}
function mark(group,n,x,z,color,alpha,h=.011){
 const o=place(group,asset(n),x,h,z)
 o.children[0].material=ink(color,alpha)
 return o
}
function titleAnchor(){
 if(cam.aspect<.87)return [-.96,.001,-1.60]
 const shift=Math.max(-.57,Math.min(.11,(cam.aspect-1.6)*.68))
 return [-.45+shift,.001,-2.14-shift]
}
const snackDisk=new T.CircleGeometry(.227,32)
const snackFill=new T.MeshBasicMaterial({color:0xfff7cf})
const snackEdge=new T.MeshBasicMaterial({color:0x44234a})
function snack(id,edit){
 const badge=place(objects,gr(),X(id),0,Z(id))
 if(edit){
   const rim=place(badge,new T.Mesh(snackDisk,snackEdge),0,-.077)
   const fill=place(badge,new T.Mesh(snackDisk,snackFill),0,-.071,0,0,.81)
   rim.rotation.x=fill.rotation.x=-pi*.5
 }
 const nut=place(badge,asset('nibble'),0,0,0,0,edit?1.54:1)
 food.push([id,badge,nut])
}
export function update(s,flash=false){
 if(!ready)return
 build.clear();objects.clear();hint.clear();rockers=[];food=[];tiles=[];highlights=[]
 roomLook(s)
 const menu=s.mode==='menu',L=stages[s.level]
 const route=menu?[7,14,15,16,17,18,19,12,11,4]:s.route
 const list=geometry(menu?{route,tiles:[0,0,0,1,0,2,0,0,0,0]}:s)
 flag.visible=!menu;beacon.visible=!menu
 flag.position.set(X(L.end),0,Z(L.end))
 flag.rotation.y=route.at(-1)===L.end?list.at(-1).yaw:0
 beacon.position.set(X(L.end),.28,Z(L.end))
 ed.position.set(...(menu?titleAnchor():[3.5,.001,-2.57]))
 ed.rotation.y=menu?.38:-.64;ed.scale.setScalar(menu?(cam.aspect<.87?.98:.89):1.58)
 shade(objects,ed.position.x,.006,ed.position.z,1.38,.83)
 for(const g of list){
    const obj=place(build,asset(g.kind),g.x,0,g.z,g.yaw)
    tiles.push(obj)
    if(g.kind==='rock'){
       place(build,asset('hinge'),g.x,0,g.z,g.yaw)
       obj.children.forEach(o=>o.position.y-=.086);obj.position.y=.086
       rockers.push([obj,g.i])
    }
    const sh=shade(build,g.x,.004,g.z,1.37,1.22);sh.rotation.y=g.yaw
    if(flash&&g.id===flash.id){obj.userData.landing=elapsed;obj.userData.base=obj.position.y}
 }
 if(!menu){
   for(const id of L.blocks){place(objects,blockModels[(id+s.level+currentPaint)%4].clone(),X(id),0,Z(id),id*.033+(id%3)*pi/2);shade(objects,X(id),.006,Z(id),1.2,1.2)}
   for(const id of L.nuts)snack(id,s.mode==='edit')
   if(s.mode==='edit'){
    const end=route.at(-1)
    for(let id=0;id<35;id++){
      if(L.blocks.includes(id)||route.includes(id))continue
      const next=end!==L.end&&near(end,id)
      mark(hint,'stud',X(id),Z(id),id===L.end?0xffbe38:next?0xffee8e:0xf6fff5,id===L.end?.55:next?.36:.105)
      if(next){
        const bg=mark(hint,'arrow',X(id),Z(id),0x105251,.99,.028)
        bg.rotation.y=Math.atan2(Z(end)-Z(id),X(id)-X(end));bg.scale.set(1.59,1.3,1.41)
        const arr=mark(hint,'arrow',X(id),Z(id),0xfff8d3,.99,.032)
        arr.rotation.y=Math.atan2(Z(end)-Z(id),X(id)-X(end));arr.scale.set(1.21,.84,1.06);highlights.push(arr)
      }
    }
   }
 }
 starOutline.visible=indicator.visible=s.mark>=0&&s.mode!=='run'
 if(indicator.visible){
    const x=X(s.mark),z=Z(s.mark)
    indicator.position.set(x,.7,z)
    for(const side of [-1,1]){
       mark(hint,'stud',x+side*.44,z,0xffbb1b,.98,.024).scale.set(.064,1,.99)
       mark(hint,'stud',x,z+side*.44,0xffbb1b,.98,.024).scale.set(.99,1,.064)
    }
 }
}
export function pick(x,y){
 const v=V(x/innerWidth*2-1,1-y/innerHeight*2,.4).unproject(cam).sub(cam.position).normalize()
 if(v.y>=0)return -1
 const p=cam.position.clone().addScaledVector(v,(.05-cam.position.y)/v.y)
 return Math.abs(p.x)<3.5&&Math.abs(p.z)<2.5?Math.round(p.x)+3+7*(Math.round(p.z)+2):-1
}
export function project(id,h=.1){
 const a=V(X(id),h,Z(id)).project(cam)
 return [(a.x+1)*innerWidth/2,(1-a.y)*innerHeight/2]
}
function poseHamster(p,v,running,menu,crouch=0){
 const t=elapsed,step=p.d*2*pi/.237,weight=running?sat(v*2):0
 const bounce=weight*.012*Math.abs(Math.sin(step))
 beast.position.set(p.x,p.h,p.z)
 beast.rotation.set(-p.pitch,p.dir,p.roll,'YXZ')
 body.position.y=.186-.014*crouch+.004*Math.sin(t*4.4)+bounce
 body.rotation.y=weight*Math.cos(step)*.075
 body.rotation.x=bounce*1.63
 face.position.y=.211-.033*crouch+.006*Math.sin(t*3.1)+weight*.009*Math.cos(step*2)
 face.rotation.y=running?.045*Math.sin(step-.5):Math.sin(t*1.3)*.165+(menu?-.18:0)
 face.rotation.x=running?-.052+.061*Math.cos(step):.068+.133*Math.sin(t*2.6)
 for(let i=0;i<2;i++){
    ears[i].rotation.x=-.26-.74*crouch+.08*Math.sin(t*4+i)+.17*weight*Math.sin(step-.91)
    eyes[i].scale.y=.08+.92*sat(Math.abs((t+1.6)%4.7-2.35)*11)
    whiskers[i].rotation.x=.12*Math.sin(t*18+i)+weight*.16*Math.cos(step)
    whiskers[i].rotation.y=.06*Math.cos(t*14.5)
 }
 nose.position.y=-.013+.003*Math.sin(t*22.4)
 for(let i=0;i<4;i++){
    const hind=i>=2,side=i%2?1:-1
    const a=step+(hind?pi+.52:0)+(side===1?pi:0)
    const w=weight*Math.max(0,Math.sin(a))
    const z=(hind?-.131:.139)+.06*weight*Math.cos(a)
    paws[i].position.set(side*(hind?.107:.089),.048*w-Math.sin(p.roll)*side*.086,z)
    paws[i].rotation.x=-w*.54;paws[i].rotation.y=.15*side
 }
 contact.position.set(p.x,p.h+.003,p.z)
 contact.rotation.set(-p.pitch,p.dir,0,'YXZ')
}
let debugAngle=null
export function inspect(angle){debugAngle=angle;lastMode=''}
export function resize(){
 let scale=Math.min(1.65,devicePixelRatio,Math.sqrt(1760000/(innerWidth*innerHeight)))
 renderer.setPixelRatio(scale);renderer.setSize(innerWidth,innerHeight,false)
 cam.aspect=innerWidth/innerHeight
 if(ed&&lastMode==='menu0'){
    const slim=cam.aspect<.87
    ed.position.set(...titleAnchor())
    ed.scale.setScalar(slim?.98:.89)
 }
 lastMode=''
}
window.addEventListener('resize',resize)
const C=V(),A=V()
export function render(s,run,mode,dt){
 if(!ready)return
 elapsed+=s.pause?0:dt
 const t=elapsed,menu=s.mode==='menu',running=s.mode==='run',result=s.mode==='result',a=cam.aspect,portrait=a<.87
 let p=menu?{x:-.04,z:0,h:.104,dir:.91,pitch:0,roll:0,d:0}:running||result?run.get(s.time):{x:X(s.route[0]),z:Z(s.route[0]),h:.101,dir:1.12,pitch:0,roll:0,d:0}
 if(!menu&&!running&&!result&&s.route.length>1)p.dir=Math.atan2(X(s.route[1])-p.x,Z(s.route[1])-p.z)
 const tunnel=running?run.path.reduce((d,g)=>g.kind==='tunnel'?Math.max(d,sat(1.6-2*Math.abs((g.from+g.to)/2-p.d-.1))):d,0):0
 const greeting=running?sat((s.time-run.duration)*1.63):0
 poseHamster(p,running?p.speed*(1-sat(greeting*7)):0,running,menu,tunnel)
 if(greeting>0){
    const lift=Math.sin(greeting*pi)
    face.rotation.x-=.33*lift
    face.rotation.y+=.46*lift
    body.position.y+=.018*lift
    for(const paw of paws.slice(0,2))paw.position.y+=lift*.057
 }
 for(const [ob,i] of rockers)ob.rotation.z=running&&i===p.i?p.tilt:0
 for(const obj of tiles)if(obj.userData.landing!=null){
    const k=sat((t-obj.userData.landing)*4)
    obj.position.y=obj.userData.base+.36*(1-k)**2+.061*Math.sin(pi*k)
 }
 for(const ob of highlights)ob.position.y=.083+.012*Math.sin(t*5)
 for(const [id,ob,nut] of food){
    const eaten=(running||result)&&s.route.includes(id)&&p.i>=s.route.indexOf(id)
    ob.visible=!eaten;ob.position.y=(s.route.includes(id)?.637:.276)+.03*Math.sin(t*3);nut.rotation.y=t*1.9
 }
 beacon.visible=!menu&&!result&&(!running||run.path.at(-1).to-p.d>.34);beacon.rotation.y=t*1.5;beacon.position.y=.29+.04*Math.cos(t*3)
 indicator.rotation.set(-1.22,.13*Math.sin(t*1.65),.23*Math.sin(t*1.3),'YXZ')
 indicator.scale.setScalar(1.59+.24*Math.cos(t*3.8))
 indicator.position.y=.73+.091*Math.sin(t*3.9)
 starOutline.position.copy(indicator.position);starOutline.position.y-=.034
 starOutline.scale.copy(indicator.scale).multiplyScalar(1.3);starOutline.rotation.copy(indicator.rotation)
 train.position.x=-.072+.355*Math.sin(t*(currentPaint===2?1.34:.75))
 rocket.position.y=.17*Math.sin(t*.77);rocket.position.x=.15*Math.cos(t*.54)
 if(head){
    head.quaternion.copy(head.userData.rest)
    const look=s.mode==='edit'?X(s.route.at(-1)):p.x
    head.rotateY(.092*Math.sin(t*.85)+(menu?.045:Math.max(-.49,Math.min(.43,.11*look-.16))))
    head.rotateX(.061*Math.cos(t*2.9))
 }
 if(hand){hand.quaternion.copy(hand.userData.rest);hand.rotateX(-.09*Math.sin(t*2.4)-(result?.59:0))}
 let fov=40,key=s.mode+(running?mode:0)
 beast.visible=true;contact.visible=true
 const crowd=window.EdekParty?.state?.players?.length>1
 const pad=crowd&&portrait&&(s.mode==='edit'||(running&&mode===2))?Math.min(96,innerWidth*.26):0
 if(pad)cam.setViewOffset(innerWidth,innerHeight,-pad/2,0,innerWidth,innerHeight)
 else if(cam.view?.enabled)cam.clearViewOffset()
 if(debugAngle!=null){
    key='audit'+debugAngle;head.quaternion.copy(head.userData.rest)
    ed.rotation.y=debugAngle;ed.position.set(0,0,0);ed.scale.setScalar(1.55)
    build.visible=hint.visible=objects.visible=beast.visible=contact.visible=false;C.set(0,.84,3.3);A.set(0,.78,0);fov=31
 }else if(menu){
    const b=portrait?1.69:1.49
    C.set(b*.69+.041*Math.sin(t*.35),.636+.043*Math.sin(t*.53),b*.75+.026*Math.cos(t*.22))
    A.set(-.022,portrait?.45:.356,.008)
    fov=portrait?47:35
 }else if(running&&mode!==2){
    const u=run.get(s.time+.18)
    if(mode===1){
       beast.visible=contact.visible=false
       C.set(p.x+p.dx*.084,p.h+.24+.002*Math.sin(p.d*28),p.z+p.dz*.084)
       const target=run.get(s.time+.43)
       A.set(target.x+u.dx*.19,target.h+.206,target.z+u.dz*.19)
       fov=portrait?87:74
    }else{
       const scale=(portrait?1.385:1)+greeting*.12,lead=portrait?.121:.066
       C.set(p.x+(-u.dz*1.13+u.dx*.54)*scale,p.h+(.64+.22*tunnel)*scale,p.z+(u.dx*1.13+u.dz*.54)*scale)
       A.set(p.x+u.dx*lead,p.h+.22,p.z+u.dz*lead);fov=portrait?53:43
    }
 }else{
    const dist=Math.max(9.27,(pad?9.8/(1-pad/innerWidth):10.25)/a)*(innerHeight<480?1.27:1)
    C.set(0,dist*.922,dist*.388);A.set(0,0,.27)
    if(portrait){C.z=dist*.224;C.y=dist*.974}
    if(result){
      if(portrait){C.z+=dist*.18;A.z+=dist*.18}
      else{C.x+=2.1;A.x+=2.1;C.y*=1.18}
    }
    fov=43
 }
 let k=lastMode===key?1-Math.exp(-dt*(mode===1?26:9)):1
 lastMode=key
 cam.position.lerp(C,k);camT.lerp(A,k)
 // A macro shot can swing past the bed or a toy at the edge of the carpet.
 // Clip the space behind the foreground rail, but keep the close-up and paws intact.
 cam.near=running&&mode===0?(portrait?.78:.58):.024
 cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(camT)
 world.fog.density=menu?.092:running&&mode!==2?.055:.009
 renderer.render(world,cam)
}


// Paint only the room and loose blocks. The hamster and Edek retain their source materials.
const looks=[
 {rug:0x478886,wall:0x91bbbe,light:0xffe6bc,panel:0x209689,accent:0xdc543c},
 {rug:0x436894,wall:0x9893c4,light:0xffeed9,panel:0x6066be,accent:0xf4ac35},
 {rug:0xba6351,wall:0xffb978,light:0xffc991,panel:0xf29a35,accent:0x267fa0},
 {rug:0x518555,wall:0x98cda5,light:0xffefb8,panel:0x5ca433,accent:0x9571cb}
]
const blockModels=[],painted=[]
let currentPaint=-1
function samplePaint(mesh,match,key){
 const colors=mesh.geometry.attributes.color
 const all=[]
 for(let i=0;i<colors.count;i++){
   const r=colors.getX(i),g=colors.getY(i),b=colors.getZ(i)
   if(match(r,g,b))all.push([i,r,g,b])
 }
 painted.push({colors,all,key})
}
let motifs=[],train=gr()
function assembleTrain(room){
 // The Blender room batches its meshes by material. Split off complete carriage triangles.
 for(const name of ['room_wood','room_satin','room_brass']){
   const base=room.getObjectByName(name),geo=base.geometry
   const pts=geo.attributes.position,arr=geo.index.array
   const fixed=[],rolling=[]
   for(let j=0;j<arr.length;j+=3){
     const x=pts.getX(arr[j]),y=pts.getY(arr[j]),z=pts.getZ(arr[j])
     const inTrain=x>-3.39&&x<1.225&&z>-5.012&&z<-4.08&&y<1.3&&y>-.064
     const dest=inTrain?rolling:fixed
     dest.push(arr[j],arr[j+1],arr[j+2])
   }
   const movable=new T.BufferGeometry()
   for(const [key,attr] of Object.entries(geo.attributes))movable.setAttribute(key,attr)
   movable.setIndex(rolling)
   geo.setIndex(fixed)
   const part=new T.Mesh(movable,base.material)
   part.castShadow=part.receiveShadow=true
   train.add(part)
 }
 room.add(train)
}
function embroidery(room){
 // Decoration lies just above the woven surface. One batch per motif.
 const stitch=new T.BoxGeometry(.091,.003,.022)
 const seams=new T.InstancedMesh(stitch,new T.MeshStandardMaterial({color:0xfff0a8,roughness:1}),14)
 for(let i=0;i<14;i++){
   seams.setMatrixAt(i,new T.Matrix4().makeTranslation((i%7-3)*.14,.111,i<7?-.236:.236))
 }
 library.felt.add(seams)
 for(let i=1;i<=3;i++){
   const segments=i===1?10:i===2?24:12
   const shape=new T.Shape()
   for(let j=0;j<segments;j++){
     const a=2*pi*j/segments
     const r=(i===1?j%2?.052:.114:i===2?.077:.079+.028*Math.cos(6*a))
     shape[j?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)
   }
   shape.closePath()
   const geo=new T.ShapeGeometry(shape)
   const m=new T.MeshBasicMaterial({color:i===1?0xffefb8:i===2?0xffce88:0xe5ffb7,opacity:.27,transparent:true,depthWrite:false})
   const batch=new T.InstancedMesh(geo,m,54)
   for(let j=0;j<54;j++){
     const mat=new T.Matrix4().makeRotationX(-pi*.5)
     mat.multiply(new T.Matrix4().makeRotationZ(j*.53))
     mat.setPosition(j%9-4+(j%2?.074:-.074),.0025,Math.floor(j/9)-2.5)
     batch.setMatrixAt(j,mat)
   }
   motifs[i]=batch;room.add(batch);batch.visible=false
 }
}
function prepareRoom(room){
 assembleTrain(room)
 embroidery(room)
 samplePaint(room.getObjectByName('room_weave'),(r,g,b)=>g>r*2&&b>r*2&&r<.2,'rug')
 samplePaint(room.getObjectByName('room_plaster'),()=>true,'wall')
 for(const opt of looks){
   const b=asset('block')
   b.traverse(o=>{
     if(!o.isMesh)return
     o.geometry=o.geometry.clone()
     const colors=o.geometry.attributes.color
     for(let i=0;i<colors.count;i++){
       const r=colors.getX(i),g=colors.getY(i),b=colors.getZ(i)
       if(r>g*3.3||g>r*3){
          const c=new T.Color(g>r*3?opt.panel:opt.accent)
          colors.setXYZ(i,c.r,c.g,c.b)
       }
     }
   })
   blockModels.push(b)
 }
}
function roomLook(s){
 const choice=Number(document.body.dataset.decor)||0
 const idx=s.mode==='menu'?choice:(s.level+choice)%looks.length
 if(idx===currentPaint)return
 currentPaint=idx
 for(let n=1;n<motifs.length;n++)motifs[n].visible=idx===n
 const look=looks[idx]
 for(const {colors,all,key} of painted){
   const c=new T.Color(look[key])
   for(const [i,r,g,b] of all){
      if(idx===0)colors.setXYZ(i,r,g,b)
      else colors.setXYZ(i,c.r,c.g,c.b)
   }
   colors.needsUpdate=true
 }
 sun.color.setHex(look.light)
 sun.intensity=idx===2?3.42:3.05
}

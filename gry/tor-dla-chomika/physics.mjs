// Every client reconstructs the same trial from the ordered cells and parts.
// Distances in tile widths, time in seconds, up is Y.
export const stages=[
 {name:['Pierwsza norka','First burrow'],start:14,end:20,blocks:[],nuts:[],need:[1],min:0},
 {name:['Nad strumykiem','Over the stream'],start:21,end:13,blocks:[17,18,24,25,11],nuts:[9],need:[2],min:0},
 {name:['Kołyska','Rock-a-bye'],start:7,end:27,blocks:[9,10,16,19,23],nuts:[29],need:[3,1],min:0},
 {name:['Ciche łapki','Soft paws'],start:28,end:6,blocks:[23,24,25,10,11,17],nuts:[15,19],need:[4,2],min:75},
 {name:['Wielka próba','The grand trial'],start:14,end:20,blocks:[10,17,24],nuts:[2,32],need:[1,2,3],min:78},
 {name:['Własny tor','Freestyle'],start:14,end:20,blocks:[],nuts:[],need:[],min:0},
 {name:['Dwie norki','Twin burrows'],start:0,end:34,blocks:[8,9,10,12,16,19,21,26,30],nuts:[3,20],need:[1,1],min:72},
 {name:['Nad jeziorem','Lakeside'],start:28,end:6,blocks:[2,4,9,10,11,22,23,24,29,30],nuts:[7,18,13],need:[2,2],min:69},
 {name:['Na huśtawce','Seesaw park'],start:7,end:27,blocks:[2,12,16,18,22,23,24,25,26],nuts:[28,31,34],need:[3,3,4],min:76},
 {name:['Piknik','Picnic trail'],start:21,end:13,blocks:[8,9,10,11,15,17,19,23,25,29],nuts:[0,5,12],need:[1,4,2],min:78},
 {name:['Finał gwiazd','All-star run'],start:28,end:6,blocks:[1,2,7,10,12,16,17,18,19,25,26],nuts:[21,29,31,34,13],need:[3,2,1,4],min:79}
]
export const types=['flat','tunnel','bridge','rock','felt']
export const X=i=>i%7-3,Z=i=>Math.floor(i/7)-2
const dist=(i,j)=>Math.abs(X(i)-X(j))+Math.abs(Z(i)-Z(j))
export const near=(i,j)=>Number.isInteger(j)&&j>=0&&j<35&&dist(i,j)===1
export const start=(level=0)=>({level,route:[stages[level].start],tiles:[0],mode:'edit',pause:false,seq:0,time:0,mark:-1,by:''})
export function turn(r,i){return i>0&&i<r.length-1&&r[i]*2!==r[i-1]+r[i+1]}
export function alter(s,id,t){
 const r=s.route,b=s.tiles,L=stages[s.level],j=r.indexOf(id)
 if(!Number.isInteger(t)||t<0||t>Math.min(4,s.level+1))return 'tool'
 if(j===0||L.blocks.includes(id)||j>=0&&id===L.end)return 'fixed'
 if(j>0){
    if(turn(r,j))return 'bend'
    b[j]=t
 }else{
    if(r.at(-1)===L.end)return 'done'
    if(!near(r.at(-1),id))return 'next'
    r.push(id);b.push(id===L.end?0:t)
    if(turn(r,r.length-2))b[b.length-2]=0
 }
 s.mark=-1;return ''
}
export function geometry(s){
 const r=s.route
 let sum=0
 return r.map((id,i)=>{
    const x=X(id),z=Z(id),a=r[i-1],b=r[i+1],u=a===undefined?(b??id+1)-id:id-a,v=b===undefined?u:b-id
    const dx=Math.abs(u)===1?u:0,dz=dx?0:u/7,ex=Math.abs(v)===1?v:0,ez=ex?0:v/7
    const curve=turn(r,i),len=curve?Math.PI/4:(i===0||i===r.length-1?.5:1)
    const right=dx*ez-dz*ex>0
    const yaw=curve&&right?Math.atan2(ez,-ex):Math.atan2(-dz,dx)
    const g={id,x,z,dx,dz,ex,ez,kind:curve?'turn':types[s.tiles[i]],curve,i,len,from:sum,yaw}
    sum+=len;g.to=sum
    return g
 })
}
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
const step=1/120
export function sample(g,d,tilt=0){
 const t=clamp(d-g.from+(g.i===0?.5:0),0,1),a=t*2,cs=Math.cos(a),sn=Math.sin(a)
 let u=t-.5,v=0,dx=g.dx,dz=g.dz,h=.1,pitch=0
 if(g.curve){
    u=.5*(sn-1);v=.5*(1-cs)
    dx=cs*g.dx+sn*g.ex;dz=cs*g.dz+sn*g.ez
 }else if(g.kind==='bridge'){h+=.148*Math.sin(t*Math.PI)**2;pitch=Math.atan(.148*Math.PI*Math.sin(2*t*Math.PI))}
 else if(g.kind==='rock'){h+=u*Math.sin(tilt);pitch=tilt}
 return {x:g.x+u*g.dx+v*g.ex,z:g.z+u*g.dz+v*g.ez,h,dir:Math.atan2(dx,dz),pitch,dx,dz}
}
export function trial(s,coach=true){
 const path=geometry(s),frames=[],L=stages[s.level]
 const last=path.at(-1)
 let i=0,d=0,speed=0,tilt=0,w=0,worst=0,mark=-1,rough=0,jerk=0,roll=0,climb=0,prev=0,y=0,vy=0
 const special=new Set(s.tiles.filter(Boolean))
 const nuts=L.nuts.filter(id=>!s.route.includes(id))
 const needs=L.need.filter((t,i)=>s.tiles.filter(k=>k===t).length<L.need.slice(0,i+1).filter(k=>k===t).length)
 for(let count=0;count<12000;count++){
    if(d>path[i].to&&i<path.length-1){i++;w=tilt=0}
    const g=path[i],mid=d-g.from-.5
    if(g.kind==='rock'){
       // Spring hinge, viscous damping, torque from the moving load.
       w+=(-119*tilt-12*w-56*mid*Math.cos(Math.PI*mid))*step
       tilt=clamp(tilt+w*step,-.128,.128)
    }
    const p=sample(g,d,tilt),bend=g.curve?(g.dx*g.ez-g.dz*g.ex)*2:0
    const target=g.curve?.94:g.kind==='felt'?.84:g.kind==='tunnel'?1.04:1.28
    const brake=Math.sqrt(Math.max(.02,5*(last.to-d)))
    const acc=clamp((Math.min(brake,target)-speed)*5-4.1*Math.sin(p.pitch)-.115*speed*speed,-3.3,3.8)
    speed=clamp(speed+acc*step,.06,1.8)
    const lateral=bend*speed*speed
    roll+=(-lateral*.066-roll)*step*13
    const vertical=Math.abs(p.pitch-prev)*speed/step
    prev=p.pitch
    if(g.kind==='bridge')climb+=Math.max(0,p.pitch)*speed*step
    const contact=p.h
    if(count===0)y=contact
    vy-=6.9*step;y+=vy*step
    if(y<contact){vy=clamp((contact-y)/step+vy,-.9,.9);y=contact}
    let hit=Math.abs(lateral)*.9+vertical*.42+Math.abs(w)*.65
    // Space on a level exit lets the animal absorb the impact with its forelegs.
    if(path[i-1]?.kind==='rock'&&(g.kind==='flat'||g.kind==='felt'))hit*=g.kind==='felt'?.36:.52
    if(bend&&path[i-1]?.curve)hit*=1.46
    if(bend&&path[i-1]?.kind==='bridge')hit*=1.5
    if(hit>worst){worst=hit;mark=i}
    rough+=hit*hit*step
    jerk+=(Math.abs(acc)+.43*hit)*step
    frames.push({...p,h:y,roll,tilt,speed,d,i,hit})
    if(d>=last.to)break
    d=Math.min(last.to,d+speed*Math.cos(p.pitch)*step)
 }
 const turns=path.filter(g=>g.curve).length
 const comfort=Math.round(clamp(100-rough*3.25/Math.sqrt(path.length)-worst*2.7+6*s.tiles.filter(t=>t===4).length,15,100))
 const flow=Math.round(clamp(103-jerk*2.4-(turns>3?turns-3:0)*2,20,100))
 const tunnels=s.tiles.filter(t=>t===1).length
 const fun=Math.round(clamp(26+(tunnels>1?6:0)+special.size*16+turns*4+climb*31+path.length*2-(s.tiles.length-new Set(s.tiles).size-9)*.3,0,100))
 const arrived=last.id===L.end
 const win=arrived&&!nuts.length&&!needs.length&&comfort>=L.min
 const score=Math.round((comfort+flow+fun)/3)
 let advice='rest',need=needs[0]
 if(!arrived){advice='end';mark=path.length-1}
 else if(nuts.length){advice='snack';mark=-1}
 else if(needs.length){advice='missing';mark=path.findIndex((g,k)=>k>0&&k<path.length-1&&!g.curve&&!s.tiles[k])}
 else if(worst>1){
    const fromRock=path[mark-1]?.kind==='rock'
    advice=fromRock&&path[mark].kind==='tunnel'?'moveTunnel':fromRock&&path[mark].kind!=='flat'&&path[mark].kind!=='felt'?'landing':path[mark].curve?'curve':'bump'
 }
 else{mark=path.findIndex((g,k)=>k>0&&k<path.length-1&&!g.curve&&!s.tiles[k]);if(mark===-1||tunnels>=2)advice='nice'}
 // Prefer a change the player can actually make on the highlighted tile.
 if(coach&&arrived&&!nuts.length&&!needs.length&&advice!=='moveTunnel'){
   if(win&&comfort>=97&&score>=90){advice='perfect';mark=path.length-1}
   else if(s.level>=3&&comfort<97){
     const space=path.map((g,i)=>i).filter(i=>i>0&&i<path.length-1&&!path[i].curve&&!s.tiles[i])
      .sort((a,b)=>Math.abs(a-mark)-Math.abs(b-mark))
     for(const i of space.slice(0,3)){
       const tiles=s.tiles.slice();tiles[i]=4
       const test=trial({...s,tiles},false)
       if(test.comfort>comfort&&(!win||test.win&&test.score>=score)){
         advice='cushion';mark=i;break
       }
     }
   }
 }
 const focus=advice==='snack'?nuts[0]:(mark>=0?s.route[mark]:last.id)
 return {path,frames,duration:(frames.length-1)*step,score,win,comfort,flow,fun,advice,need,focus,mark,
   get(time){return frames[clamp(Math.round(time/step),0,frames.length-1)]}}
}

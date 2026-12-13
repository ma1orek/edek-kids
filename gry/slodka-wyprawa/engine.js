// Słodka Wyprawa. Adaptacja reguł Farmy Edka (MERA).
;(()=>{
'use strict'
const N=7,H=8,CELLS=N*H,CAP=48,MAX=48
const SWAP=0,BREEZE=1
const hues=['#ff3e5e','#39ceff','#ffdb22','#8be32e','#d956ff','#ff8d10','#d49450','#91f3ff','#ff69b6']
const directions=[[0,1],[-1,0],[0,-1],[1,0]]
const row=i=>Math.floor(i/N),col=i=>i%N
const neighbours=(a,b)=>Math.abs(col(a)-col(b))+Math.abs(row(a)-row(b))===1
const range=n=>Array.from({length:n},(_,i)=>i),all=range(CELLS)
const cross=all.map(i=>[i-N,i+N,i+1,i-1].filter(j=>j>=0&&j<CELLS&&neighbours(i,j)))
const lines=range(H).map(r=>range(N).map(c=>r*N+c)).concat(range(N).map(c=>range(H).map(r=>r*N+c)))
const quads=all.filter(i=>col(i)<N-1&&row(i)<H-1).map(i=>[i,i+1,i+N,i+N+1])
function runs(board){
 const out=[]
 for(let j=0;j<lines.length;j++){
  const line=lines[j]
  let start=0,last=-1
  for(let n=0;n<=line.length;n++){
   const k=board[line[n]]?.k??-1
   if(k!==last){
    if(last>=0&&n-start>=3)out.push({ids:line.slice(start,n),vertical:j>=H})
    start=n;last=k
   }
  }
 }
 for(const ids of quads){
  let k=board[ids[0]]?.k
  if(k>=0&&ids.slice(1).every(i=>board[i]?.k===k))out.push({ids,square:true})
 }
 return out
}
function exchange(a,i,j){const f=a[i];a[i]=a[j];a[j]=f}
const hot=f=>f?.p==='rainbow'

const lanes=[lines.slice(H),lines.slice(0,H).map(l=>l.slice().reverse()),lines.slice(H).map(l=>l.slice().reverse()),lines.slice(0,H)]
const edge=(i,d)=>[row(i)===H-1,col(i)===0,row(i)===0,col(i)===N-1][d]
const validId=n=>Number.isInteger(n)&&n>=0&&n<CELLS
const patterns=all.map(i=>[...lines.filter(l=>l.includes(i)).flatMap(l=>l.slice(2).map((_,k)=>l.slice(k,k+3))),...quads].filter(l=>l.includes(i)).map(l=>l.filter(j=>j!==i)))
function matches(i,board){
 const k=board[i]?.k
 return k>=0&&patterns[i].some(arr=>arr.every(j=>board[j]?.k===k))
}
class Trip {
 constructor(level,seed,attempt=0){
  const tier=Math.floor((level-1)/8),step=(level-1)%8
  this.rng=Math.imul(level+241,171997)^seed^Math.imul(attempt+1,0x71ac431f)
  this.seed=seed;this.level=level;this.attempt=attempt
  this.k=level<9||step===0?5:6
  this.score=this.used=this.maxCombo=this.stars=this.id=this.dir=0
  this.win=this.done=false; this.charge=level===1?10:17
  this.progress=Array(9).fill(0)
  this.layer=Array(CELLS).fill(0);this.board=Array(CELLS).fill(null)
  const masks=[[],[0,6,49,55],[0,1,5,6,49,50,54,55],[3,14,20,35,41,52],[8,12,43,47],[0,6,21,27,28,34,49,55],[2,4,51,53],[9,11,44,46]]
  const holes=masks[level<3?0:(level+tier*2)%masks.length]
  this.open=all.filter(i=>!holes.includes(i))
  this.lanes=lanes.map(ls=>ls.map(l=>l.filter(i=>this.open.includes(i))))
  this.period=level===1?4:level<6?3:2+(step%3===0?1:0)
  this.dir=level<5?0:(step+tier)%4
  this.flow=step===4||step===6?3:1
  const pool=this.shuffled(this.open.filter(i=>col(i)>0&&col(i)<6&&row(i)>0&&row(i)<7&&![24,25,30,31,32].includes(i)))
  const cookies=[0,0,4,0,4,3,0,4][step]+(tier>=2&&step!==3?2:0)
  const ice=[0,5,0,0,3,0,5,4][step]+(tier&&step!==2?Math.ceil(tier/2):0)
  const cakes=[0,0,0,2,0,2,2,2][step]+(tier>=3&&step===7?1:0)
  this.goals=[]
  for(const [type,n] of [[6,cookies],[7,ice],[8,cakes]])if(n){
   this.goals.push({type,n})
   for(let j=0;j<n;j++){
    const i=pool.pop()
    if(type===8)this.board[i]=this.fruit(-1)
    else this.layer[i]=type
   }
  }
  let color=level===1?0:this.pick(this.k)
  if(this.goals.length<3)this.goals.push({type:color,n:level===1?17:15+tier+this.pick(5)})
  if(this.goals.length<2||step===1&&tier===0)this.goals.push({type:(color+2)%this.k,n:level===1?15:11+tier+this.pick(4)})
  this.left=this.moves=level===1?12:14+tier%2+(this.goals.length===3?3:0)+(this.k===6?2:0)
  this.fillClean()
  if(level===1||level%6===0&&step!==7){
   this.board[24].p='row'
   this.board[25].p='area'
  }else if(step===3||step===7)this.board[31].p='bee'
 }
 random(){
  let t=this.rng=(this.rng+0x6d2b79f5)|0;t=Math.imul(t^t>>>15,t|1)
  t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296
 }
 pick(n){return Math.floor(this.random()*n)}
 clone(){
  return Object.assign(Object.create(Trip.prototype),this,{progress:this.progress.slice(),board:this.board.slice(),layer:this.layer.slice()})
 }
 fruit(k,p=''){return {k:k??Math.floor(this.k*this.random()),p,id:++this.id}}
 shuffled(arr){
  const a=arr.slice()
  for(let i=a.length-1;i>0;i--)exchange(a,i,Math.floor(this.random()*(i+1)))
  return a
 }

 fillClean(){
  let b=this.board
  for(let i of this.open)if(this.layer[i]!==6&&b[i]?.k!==-1)b[i]=null
  for(let i of this.open){
   if(this.layer[i]===6||b[i])continue
   let k=this.pick(this.k)
   for(let j=0;j<this.k;j++){
    b[i]=this.fruit((j+k)%this.k)
    if(!matches(i,b))break
   }
  }
  if(!this.actions().length)b[this.open.find(i=>this.free(i))].p='bee'
 }
 shuffle(){
  const powers=this.board.filter(f=>f?.p)
  this.fillClean()
  const spots=this.shuffled(this.open.filter(i=>this.free(i)))
  powers.forEach((f,i)=>this.board[spots[i]].p=f.p)
 }
 free(i){return this.board[i]?.k>=0&&this.layer[i]!==7}
 valid(a,b){
  const f=this.board[a],g=this.board[b]
  if(!this.free(a)||!this.free(b))return false
  if(a===b)return !!f.p
  if(!neighbours(a,b))return false
  if(f.p||g.p)return true
  if(f.k===g.k)return false
  exchange(this.board,a,b)
  const ok=matches(a,this.board)||matches(b,this.board)
  exchange(this.board,b,a)
  return ok
 }
 actions(){
  const list=[]
  for(const i of this.open){
   if(!this.free(i))continue
   if(this.board[i].p)list.push([i,i])
   for(const j of [i+1,i+N])if(this.valid(i,j)){
    list.push([i,j])
    if(this.board[i].p||this.board[j].p)list.push([j,i])
   }
  }
  return list
 }
 state(){return {tiles:this.board.slice(),layer:this.layer.slice(),progress:this.progress.slice(),score:this.score,charge:this.charge,dir:this.dir,left:this.left,used:this.used}}
 frames(a,b,mode=SWAP,sim=false){
  const grid=this.board,f=grid[a],g=grid[b],frames=[],layer=this.layer
  const direct=a===b
  if(this.done||!validId(a)||!validId(b))return []
  if(mode===BREEZE){
   if(this.charge<CAP||!this.open.includes(a))return []
   this.charge=0
  }else if(mode!==SWAP||!this.valid(a,b))return []
  else{this.left--;this.used++}
  let combo=0
  const snap=(type,extra={})=>{if(!sim)frames.push({type,...this.state(),combo,...extra})}
  if(!direct&&!mode){exchange(grid,a,b);snap('swap',{a,b})}
  let first=true
  while(combo<16){
   const hit=new Set(),pending=new Map(),planted=new Map(),effects=[],cracked=new Set()
   const plus=i=>{if(grid[i])hit.add(i);else if(layer[i]===6)cracked.add(i)}
   const rect=(at,rx,ry)=>{for(let i of this.open)if(Math.abs(col(i)-col(at))<=rx&&Math.abs(row(i)-row(at))<=ry)plus(i)}
   const bees=(at,n,power)=>{
    const targets=this.open.filter(i=>!hit.has(i)&&!cracked.has(i)&&i!==at)
    const priority=i=>layer[i]===6?6:grid[i]?.k===-1?6:layer[i]>0?5:this.goals.some(g=>g.type===grid[i]?.k&&this.progress[g.type]<g.n)?3:1
    for(let i of this.shuffled(targets).sort((a,b)=>priority(b)-priority(a)).slice(0,n)){
     effects.push({at,kind:'bee',to:i});plus(i)
     if(power==='area'){rect(i,1,1);effects.push({at:i,kind:'area'})}
     if(power==='row'||power==='col'){rect(i,power==='row'?N:0,power==='col'?H:0);effects.push({at:i,kind:power})}
    }
   }

   if(first&&mode===BREEZE){
    rect(a,1,1);effects.push({at:a,kind:'area'})
   }else if(first&&direct)plus(a)
   else if(first&&(hot(f)||hot(g)||f?.p&&g?.p)){
    plus(a);plus(b);pending.set(a,'spent');pending.set(b,'spent')
    if(hot(f)&&hot(g)){this.open.forEach(plus);effects.push({at:b,kind:'rainbow'})}
    else if(hot(f)||hot(g)){
     const target=hot(f)?g:f
     for(let i of this.open)if(grid[i]?.k===target.k){plus(i);if(target.p)pending.set(i,target.p)}
     effects.push({at:b,kind:'rainbow'})
    }else if(f.p==='bee'||g.p==='bee'){
     bees(b,f.p===g.p?7:3,f.p==='bee'?g.p:f.p)
    }else if(f.p==='area'&&g.p==='area'){
     rect(b,3,3);effects.push({at:b,kind:'area',size:7})
    }else{
     let span=f.p==='area'||g.p==='area'?1:0
     for(let j=-span;j<=span;j++){
      if(row(b)+j>=0&&row(b)+j<H){rect(b+j*N,N,0);effects.push({at:b+j*N,kind:'row'})}
      if(col(b)+j>=0&&col(b)+j<N){rect(b+j,0,H);effects.push({at:b+j,kind:'col'})}
     }
    }
   }else if(first&&(f?.p||g?.p)){if(f.p)plus(b);if(g.p)plus(a)}
   const groups=[]
   for(const line of runs(grid)){
    const same=groups.filter(u=>line.ids.some(i=>u.ids.has(i)))
    const merged={lines:[line],ids:new Set(line.ids)}
    for(let u of same){groups.splice(groups.indexOf(u),1);merged.lines.push(...u.lines);u.ids.forEach(i=>merged.ids.add(i))}
    groups.push(merged)
   }
   for(const group of groups){
    let best=group.lines.sort((u,v)=>v.ids.length-u.ids.length)[0]
    group.ids.forEach(plus)
    let p=best.ids.length>=5?'rainbow':group.lines.length>1?'area':best.square?'bee':best.ids.length===4?(best.vertical?'col':'row'):''
    let center=best.ids[Math.floor(best.ids.length/2)]
    if(group.lines.length>1)center=[...group.ids].find(i=>group.lines.filter(l=>l.ids.includes(i)).length>1)??center
    let at=first&&group.ids.has(b)?b:first&&group.ids.has(a)?a:center
    if(p&&!grid[at].p)planted.set(at,p)
   }
   if(!hit.size&&!cracked.size)break
   for(let i of hit){
    const power=pending.get(i)||grid[i].p
    if(!power||power==='spent')continue
    if(power==='bee'){bees(i,3);continue}
    effects.push({at:i,kind:power})
    if(power==='rainbow'){
     let target=Math.floor(this.random()*this.k)
     for(let j of this.open)if(grid[j]?.k===target)plus(j)
    }else rect(i,power==='row'?N:power==='col'?0:2,power==='col'?H:power==='row'?0:2)
   }

   combo++;this.maxCombo=Math.max(combo,this.maxCombo)
   const tiles=sim?null:grid.slice(),freed=[]
   for(let i of hit){
    this.progress[grid[i].k<0?8:grid[i].k]++
    if(layer[i])cracked.add(i)
    for(let j of cross[i])if(layer[j]===6||layer[j]===7)cracked.add(j)
    grid[i]=planted.has(i)?this.fruit(grid[i].k,planted.get(i)):null
   }
   for(let i of cracked){
    this.progress[layer[i]]++;layer[i]=0;freed.push(i)
   }
   const gain=(hit.size*30+effects.length*65+planted.size*95+freed.length*60)*Math.min(5,combo)
   this.score+=gain;this.charge=Math.min(CAP,this.charge+hit.size+planted.size*4+effects.length*2)
   if(!sim)snap('pop',{hit:[...hit],old:tiles,effects,freed,gain,planted:[...planted.keys()]})
   const exits=[]
   for(const lane of this.lanes[this.dir]){
    let segment=[]
    const fall=()=>{
     const packed=segment.map(i=>grid[i]).filter(Boolean)
     if(segment.length&&edge(segment.at(-1),this.dir))while(packed.at(-1)?.k===-1){
      exits.push({tile:packed.pop(),to:segment.at(-1)})
      this.progress[8]++;this.score+=260
     }
     for(let j=segment.length-1;j>=0;j--){
      const i=segment[j]
      if(packed.length)grid[i]=packed.pop()
      else{
       grid[i]=this.fruit()
       if(combo>=2&&this.pick(3)!==0&&matches(i,grid))grid[i]=this.fruit()
      }
     }
     segment=[]
    }
    for(const i of lane)if(layer[i])fall();else segment.push(i)
    fall()
   }
   snap('drop',{exits});first=false
  }
  this.win=this.goals.every(g=>this.progress[g.type]>=g.n)
  this.done=this.win||this.left===0
  if(combo===16||(!this.done&&!this.actions().length)){this.shuffle();snap('shuffle')}
  if(!this.done&&(mode===BREEZE||this.used%this.period===0)){
   this.dir=(this.dir+this.flow)%4;snap('turn')
  }
  if(this.win){
   this.stars=1+(this.left>=Math.ceil(this.moves*.18))+(this.left>=Math.ceil(this.moves*.4))
   this.score+=this.left*260
  }
  return frames
 }
}
function bestMove(s){
 let best=-1,choice=null
 const options=s.actions()
 if(s.charge===CAP){
  const target=s.goals.filter(g=>s.progress[g.type]<g.n).map(g=>g.type)
  for(const i of s.open)if(target.includes(s.layer[i])||target.includes(s.board[i]?.k===-1?8:s.board[i]?.k))options.push([i,i,BREEZE])
 }
 for(const a of options){
  const test=s.clone()
  test.frames(a[0],a[1],a[2],true)
  let gain=0
  for(const g of s.goals)gain+=Math.min(Math.max(0,g.n-s.progress[g.type]),test.progress[g.type]-s.progress[g.type])*(g.type===8?7:g.type>=6?3:1)
  const rank=gain*100+Math.min(480,(test.score-s.score)/10)+(a[2]?38:0)+(test.win?1e5:0)
  if(rank>best){best=rank;choice=a}
 }
 return choice
}
// Accept only stages with a concrete solution from the same deterministic rules.
function create(level,seed=0){
 for(let attempt=0;attempt<8;attempt++){
  const start=new Trip(level,seed,attempt),test=start.clone(),solution=[]
  while(!test.done){
   const a=level===1&&!test.used?[24,25]:bestMove(test)
   if(!a)break
   solution.push(a);test.frames(a[0],a[1],a[2],true)
  }
  if(test.win&&(test.used>=3||attempt===7)){
   start.solution=solution
   return start
  }
 }
 // Rescue rare seeds using a goal and move budget verified by an actual replay.
 const stage=new Trip(level,seed,8),test=stage.clone()
 const trace=[]
 for(let i=0;i<6&&!test.done;i++){
  const a=level===1&&!test.used?[24,25]:bestMove(test)
  test.frames(a[0],a[1],a[2],true)
  trace.push(a)
 }
 stage.goals=stage.goals.map(g=>({type:g.type,n:Math.min(g.n,test.progress[g.type])})).filter(g=>g.n)
 if(!stage.goals.length){
  const n=Math.max(...test.progress.slice(0,6));stage.goals.push({type:test.progress.indexOf(n),n})
 }
 const replay=stage.clone()
 for(const a of trace){replay.frames(...a);if(replay.win)break}
 if(!replay.win)throw new Error('Unverified stage')
 stage.solution=trace
 return stage
}
const api={create,bestMove,runs,N,H,CAP,MAX,hues,directions,col,row,neighbours}
if(typeof module!=='undefined'&&module.exports)module.exports=api
else window.SugarTrip=api
})()

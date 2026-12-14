// Host-owned workshop. Touch positions and displacement are in toy coordinates.
export const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v))
const integer=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
const six=(a,i)=>Array.isArray(a)&&(a.length===6||a.length===7&&integer(a[6],4))&&a.every(Number.isFinite)&&Math.abs(a[0])<2.6&&Math.abs(a[1])<2.6&&Math.abs(a[2])<2.2&&Math.abs(a[3])<=1.55&&Math.abs(a[4])<=1.55&&a[5]>=0&&a[5]<=1
export const contacts=a=>Array.isArray(a)&&a.length<=5&&a.every(six)
// The first four fields also accept toys saved in the first workshop.
export const extend=d=>d.length===4?[...d,0,0,1,65,0,0]:d.slice()
const limits=[20,3,5,16,9,7,9,101,16777217,16777217]
export const design=(d,l=2)=>Array.isArray(d)&&(d.length===4||d.length===10)&&d.every((v,i)=>integer(v,limits[i]))&&
 (d[0]!==2||l>0)&&(d[0]!==3||l>1)&&(d[2]!==2||l>0)&&(d[3]!==6||l>0)&&(d[3]!==7||l>1)
export function begin(ids,seed,level,previous){
 return {seed,level,phase:'make',ids:[...ids],round:0,turn:0,points:0,pause:false,seq:0,
 members:ids.map((id,i)=>({id,watch:id,rev:0,d:previous?.members.find(p=>p.id===id)?.d.slice()||[0,0,0,i%6],dots:[],ready:false,passed:false,points:0,feedback:0,gain:0})),book:[]}
}
export const own=(s,id)=>s.members.find(p=>p.id===id)
export function goal(s){
 let stretch=s.round===1||(s.round===2&&s.level===2)
 let center=[.47,.53,.76][s.round]+(((s.seed+s.turn*17+s.round*7)%7)-3)*.035
 let width=(stretch?.185:.165)-s.level*.035
 center=clamp(center,width+.01,.99-width)
 return {stretch,center,width,dir:s.round===2?0:((s.seed+s.turn)%2?1:-1)}
}
export function reading(g,dots){
 if(!dots.length)return 0
 return Math.max(...dots.map(p=>g.stretch?clamp((g.dir?p[3]*g.dir:p[4])/1.16):p[5]))
}
function check(s){
 if(!s.members.length)return
 if(s.phase==='make'&&s.members.every(p=>p.ready)){
   s.phase='play';s.members.forEach(p=>{p.dots=[];p.passed=false});s.seq++
 }else if(s.phase==='play'&&s.members.every(p=>p.passed)){
   s.book.push({toy:s.members[s.turn].id,round:s.round,scores:s.members.map(p=>[p.id,p.gain])})
   if(++s.round===3){s.round=0;s.turn++}
   if(s.turn===s.members.length){s.phase='done';s.turn--}
   for(let p of s.members){p.passed=false;p.dots=[]}
   s.seq++
 }
}
export function depart(s,id){
 const i=s.members.findIndex(p=>p.id===id)
 if(i<0)return
 s.members.splice(i,1);s.ids.splice(i,1)
 if(i<s.turn)s.turn--
 else if(i===s.turn){
  s.round=0;s.members.forEach(p=>{p.passed=false;p.dots=[]})
  if(i>=s.members.length){s.turn=Math.max(0,i-1);s.phase='done'}
 }
 s.seq++;s.pause=false;check(s)
}
export function apply(s,id,msg){
 if(!msg||msg.seed!==s.seed||msg.seq!==s.seq||s.phase==='done')return
 const p=own(s,id)
 if(!p)return
 let {op,a}=msg
 if(op==='pause'&&s.ids[0]===id){s.pause=!s.pause;for(let q of s.members)q.dots=[];s.seq++;return}
 if(s.pause)return
 if(op==='style'&&s.phase==='make'&&!p.ready&&design(a,s.level)){
  p.d=a.slice()
  if(integer(msg.rev,1e8))p.rev=msg.rev
 }
 if(op==='ready'&&s.phase==='make'){
  if(design(a,s.level))p.d=a.slice()
  p.ready=!p.ready
  check(s)
 }
 if(p.passed)return
 if(op==='dots'&&contacts(a)){p.dots=a;p.watch=s.ids.includes(msg.target)?msg.target:id}
 if(op==='lift'&&contacts(a)&&a.length){
  p.dots=[]
  if(s.phase!=='play')return
  const g=goal(s),delta=reading(g,a)-g.center
  p.feedback++;p.gain=delta>0?-2:-1
  if(Math.abs(delta)<=g.width){
   p.passed=true;p.gain=Math.round(100-40*Math.abs(delta)/g.width)
   p.points+=p.gain;s.points+=p.gain;check(s)
  }
 }
}
export function valid(s,ids){
 return s&&integer(s.seed,1e9)&&integer(s.seq,1e7)&&integer(s.round,3)&&integer(s.level,3)&&
 ['play','make','done'].includes(s.phase)&&Array.isArray(s.members)&&s.members.length>0&&s.members.length<=4&&
 integer(s.turn,s.members.length)&&Array.isArray(s.book)&&s.book.length<=12&&s.book.every(b=>b&&Array.isArray(b.scores)&&b.scores.length<=4&&b.scores.every(x=>Array.isArray(x)&&integer(x[1],101)))&&
 Array.isArray(s.ids)&&s.ids.length===s.members.length&&new Set(s.ids).size===s.ids.length&&
 s.members.every((p,i)=>p&&s.ids[i]===p.id&&ids.includes(p.id)&&design(p.d,s.level)&&contacts(p.dots)&&integer(p.points,1300)&&integer(p.feedback,1e7)&&Number.isInteger(p.gain)&&p.gain>=-2&&p.gain<=100)&&integer(s.points,5000)
}

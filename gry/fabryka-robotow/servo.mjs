// Fixed-step response of each servo. Positive angle = above the work surface.
export const stages=[
  {n:4,beat:1330,mass:0,reach:.85,pass:590,pl:'Pierwszy obwód',en:'First circuit'},
  {n:5,beat:1130,mass:.3,reach:1.04,pass:640,pl:'Daleki zasięg',en:'Long reach'},
  {n:6,beat:935,mass:1.18,reach:.85,pass:690,pl:'Ciężki ładunek',en:'Heavy lift'},
  {n:8,beat:775,mass:.54,reach:1.04,pass:750,pl:'Finał mistrzów',en:'Championship'}
]
export const rest=[-.46,-.46], poses=[[.82,-.46],[1.12,1.12],[-.46,.82],[-.53,-.53]]
export const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b))
export function pattern(seed,level){
 let rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>8)%127
 let seq=[0,1,2,3],out=[]
 for(let j=3;j>0;--j){const i=rand()%(j+1);[seq[i],seq[j]]=[seq[j],seq[i]]}
 for(let i=0;i<stages[level].n;i++)out.push(i<4?seq[i]:(out[i-1]+1+rand()%3)%4)
 return out
}
export function engine(p,st){
 const length=[.85,1.04,.95][p.arm], I=length**2*(1+st.mass+(p.arm===2?-.21:0))
 const torque=[1,1.56,1.24][p.motor],rpm=[1.28,.88,1.07][p.motor]
 const power=p.tune/100, k=92+power*289
 return {I,length,k,limit:torque*(48+power*129),speed:rpm*(3.25+power*6.4),
  damping:(18+torque*10)*(1-.67*power**3),gravity:st.mass*.8/torque}
}
// Generate the trajectory once, so display refresh and network latency cannot change the measured path.
export function simulate(p,level,seq){
 const st=stages[level],e=engine(p,st),step=1/120
 let q=rest.slice(),v=[0,0],frames=[],rounds=[]
 for(let j=0;j<seq.length;j++){
  const move=p.code[j]??seq[j],wanted=poses[seq[j]],a=poses[move]
  let error=0,n=0,peak=0
  const ticks=Math.round(st.beat*.12)
  for(let i=0;i<ticks;i++){
   for(let h=0;h<2;h++){
    const force=e.k*(a[h]-q[h])-e.damping*v[h]-e.gravity*Math.cos(q[h])*16
    v[h]=clamp(v[h]+step*clamp(force,-e.limit,e.limit)/e.I,-e.speed,e.speed)
    q[h]=clamp(q[h]+step*v[h],-.57,1.53)
    if(i/ticks>.32&&i/ticks<.74){
     error+=Math.abs(wanted[h]-q[h])+.023*Math.abs(v[h])
     n++
    }
    peak=Math.max(peak,Math.abs(v[h]))
   }
   frames.push([q[0],q[1],move])
  }
  const exact=seq[j]===move, delta=Math.abs(e.length-st.reach)
  const quality=exact?clamp(1-2.85*delta-1.48*error/n):0
  rounds.push({quality,exact,peak,error:error/n})
 }
 const score=Math.round(rounds.reduce((sum,z)=>sum+(z.exact?390:0)+410*z.quality,0)/seq.length)
 return {rounds,score,frames,ticks:frames.length/seq.length}
}
export function score(p,sim,n=sim.rounds.length){
 return Math.round(sim.rounds.slice(0,n).reduce((sum,z,i)=>sum+(z.exact?390:0)+410*z.quality+2*(p.hits[i]||0),0)/sim.rounds.length)
}
export function create(i=0){
 return {motor:0,arm:0,tune:55,paint:i%5,eye:i%2,code:[],hits:[],phase:'build',unsent:0}
}
export const phases=['build','teach','ready','run','result']
export function valid(p,st){
 const ok=(v,b)=>Number.isInteger(v)&&v>=0&&v<=b
 return p&&ok(p.motor,2)&&ok(p.arm,2)&&ok(p.eye,1)&&ok(p.paint,5)&&ok(p.tune,100)&&p.tune>=10&&
 Array.isArray(p.code)&&p.code.length<=st.n&&p.code.every(v=>ok(v,3))&&
 Array.isArray(p.hits)&&p.hits.length<=st.n&&p.hits.every(v=>ok(v,100))&&phases.includes(p.phase)&&
 (['build','teach'].includes(p.phase)||p.code.length===st.n)
}

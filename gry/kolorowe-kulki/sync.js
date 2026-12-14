import {levels} from './physics.js'
// Reliable ordered party transport. Host stamps every stroke with its simulation tick.
// Request missing prefixes in small blocks instead of streaming sphere transforms.
const valid=a=>Array.isArray(a)&&a.every(Number.isInteger)&&(
 (a.length===2&&[2,3].includes(a[0])&&a[1]>=0&&a[1]<=2)||
 (a.length===5&&[0,1].includes(a[0])&&a.slice(1).every((n,i)=>Math.abs(n)<=(i%2?334:620))))
export function setup(net){
 const party=window.EdekParty
 const st=()=>party?.state||{},host=()=>st().connected&&st().me===st().host
 let active=false,epoch=0,log=[],remote=[],sent=0,box=[],level=0,seed=0,waiting=0,target=0,desync=false,cursor=0,packet=0,oldHost='',last=0,held=false,summary=null
 const send=data=>party?.send({k:39,id:epoch,...data})
 function fresh(id,l,r){
  epoch=id;active=true;level=l;seed=r
  box=[];log=[];sent=0;remote=[];cursor=target=waiting=0;summary=null;held=desync=false;oldHost=st().host
  net.begin(l,r)
 }
 function begin(l){
  if(!host()||!net.ready()||st().players.length<2)return
  const rng=crypto.getRandomValues(new Uint32Array(2))
  fresh(rng[0]||1,l,rng[1]);pump(true)
 }
 function record(a,who){
  const n=net.model();if(!valid(a)||n.won||n.lost||held||log.length>=30000)return
  log.push([n.tick,who,a]);net.apply(a,who)
 }
 function push(a){
  if(!active)return net.apply(a,0)
  if(host())record(a,0)
  else if(box.length<32)box.push(a)
 }
 function pump(force=false){
  if(!active||!st().connected)return
  if(host()){
   const m=net.model()
   if(!summary&&(m.won||m.lost))summary=[m.won?1:0,...m.bins,m.cuts]
   let block=log.slice(sent,sent+80)
   let msg={o:'f',l:level,r:seed,t:sent+block.length===log.length?m.tick:log[sent+block.length][0],at:sent,a:block,h:held,end:sent+block.length===log.length?summary:null}
   if(send(msg))sent+=block.length
  }else if(box.length&&send({o:'i',a:box.slice(0,20)}))box.splice(0,20)
 }
 let phase=0
 function peerAdvance(dt){
  if(!active||host()||desync)return
  const m=net.model()
  phase=Math.min(8,phase+dt*49.2)
  const catchUp=target-m.tick>12
  let budget=performance.now()+9
  while(true){
   while(cursor<remote.length&&remote[cursor][0]<=m.tick){
    const [,who,a]=remote[cursor++];net.apply(a,who)
   }
   if(m.tick>=target||performance.now()>=budget||!catchUp&&phase<1)break
   m.step();phase=Math.max(0,phase-1)
  }
  if(m.tick>=target&&summary){
   m.won=!!summary[0];m.lost=!m.won;m.bins=summary.slice(1,10);m.cuts=summary[10];m.hits=m.wrong=0
   m.bins.forEach((v,i)=>{if(m.def.need[Math.floor(i/3)].includes(i%3))m.hits+=v;else m.wrong+=v})
  }
 }
 const quotas=new Map()
 function receive({type,state,from,payload:p}){
  if(type==='state'){
   if(!active)return
   if(!state.connected||state.host!==oldHost||state.players.length<2){
    active=false;net.stop();return
   }
   if(!host())send({o:'sync',n:remote.length})
   return
  }
  if(type!=='message'||!p||p.k!==39||!Number.isInteger(p.id)||!st().players?.includes(from)||from===st().me||!net.ready())return
  if(host()){
   if(!active||epoch!==p.id)return
   let now=performance.now(),slot=quotas.get(from)
   if(!slot||now-slot.t>1000){slot={t:now,n:0};quotas.set(from,slot)}
   if(++slot.n>20)return
   if(p.o==='i'&&Array.isArray(p.a)&&p.a.length<=20){
    for(let a of p.a)record(a,st().players.indexOf(from))
   }
   if(p.o==='sync'&&Number.isInteger(p.n)&&p.n>=0&&p.n<=log.length)sent=Math.min(sent,p.n)
   return
  }
  if(from!==st().host||p.o!=='f'||!Number.isInteger(p.t)||p.t<0||p.t>36000000||!Number.isInteger(p.l)||!levels[p.l]||!Number.isInteger(p.r)||!Number.isInteger(p.at)||p.at<0||p.at>30000||!Array.isArray(p.a)||p.a.length>80||!p.a.every(x=>Array.isArray(x)&&x.length===3&&Number.isInteger(x[0])&&x[0]<=p.t&&x[0]>=0&&Number.isInteger(x[1])&&x[1]>=0&&x[1]<5&&valid(x[2])))return
  if(!active||epoch!==p.id){fresh(p.id,p.l,p.r);party.resumeMatch?.(from)}
  last=performance.now()
  if(p.at>remote.length){
   desync=true
   if(last>waiting){send({o:'sync',n:remote.length});waiting=last+600}
   return
  }
  desync=false;remote.push(...p.a.slice(remote.length-p.at))
  target=Math.max(target,p.t)
  if(p.end&&Array.isArray(p.end)&&p.end.length===11&&p.end.every(n=>Number.isInteger(n)&&n>=0&&n<=1e8))summary=p.end
  if(held!==!!p.h){held=!!p.h;net.hold(held)}
 }
 addEventListener('edek:party',e=>receive(e.detail))
 setInterval(()=>pump(),84)
 window.EWMatch={get ready(){return net.ready()},start(){begin(net.level())}}
 return {push,begin,peerAdvance,get host(){return host()},get active(){return active},get peer(){return active&&!host()},get state(){return st()},get waiting(){return active&&!host()&&(desync||performance.now()-last>2600)},pause(h){if(host()&&active&&held!==h){held=h;pump()}},room(){if(host())party.returnToRoom();else party.open()}}
}

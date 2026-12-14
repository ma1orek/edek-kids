// Host simulation. Time is in seconds. Depth increases down, lane increases into the mountain.
export const WIDTH=13,H=18,L=3,N=WIDTH*H*L
export const index=(x,d,z)=>(z*H+d)*WIDTH+x+6
export const valid=(x,d,z)=>Math.abs(x)<=6&&d>=0&&d<H&&z>=0&&z<L
export const delta=[[0,0,0],[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]]
export const weight=p=>p.b[0]+2*p.b[1]+3*p.b[2]
export const cap=s=>[6,12,18][s.cart]
export const level=d=>Math.min(2,Math.floor(d/6))
export const need=s=>3+Math.min(4,s.count-1)
export function rand(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
export const prices={cart:[24,64],motor:[30,74],coil:[36,82]}
export const pay=(b)=>b[0]*12+b[1]*20+b[2]*36
export function sites(seed){
 const roll=rand(seed^0x2d0b72f7),start=roll()>.5?1:-1
 return [0,1,2].map(n=>[(n===1?-start:start)*(3+Math.floor(roll()*3)),n*6+3,n])
}
export function terrain(seed){
 let rnd=rand(seed),a=new Uint8Array(N)
 for(let z=0;z<L;z++)for(let d=1;d<H;d++)for(let x=-6;x<=6;x++){
  const i=index(x,d,z),l=level(d),j=d%6
  const room=Math.hypot((x-((l+z)%2?3:-3))/2.7,(j-3.1)/1.44)<1||Math.hypot((x-(l===1?3.4:-3.4))/2.55,(j-3)/1.65)<1
  const seam=(x===0&&[1,3,5].includes(j))||Math.abs(x)===2&&j===1||x===0&&l>0&&j===0
  a[i]=l===2&&z===0?(room?0:1):seam?l+2:room?0:rnd()<.255+z*.075?2+l:rnd()<.22?5:1
 }
 for(const [x,d,z] of sites(seed)){
  const side=Math.sign(x)
  a[index(x,d,z)]=0;a[index(x-side,d,z)]=0
  // A guaranteed seam around each relic gives the first charged pulse a useful target.
  a[index(x,d+1,z)]=a[index(x+side,d,z)]=2+z;a[index(x,d-1,z)]=5
 }
 return a
}
export function miner(id,i){return {id,i,x:[0,-1,1,-2,2][i],d:0,z:0,f:2,b:[0,0,0],shop:false,move:null,dir:0,last:0,q:0,combo:0,hits:0,clean:0,found:0,deep:0,charge:34,paid:0,bursts:0,err:'',until:0}}
export function create(ids,seed){
 return {seed,time:0,wall:terrain(seed),broken:[],damaged:{},p:ids.map(miner),count:ids.length,lv:0,cart:0,motor:0,coil:0,gold:0,cores:0,rush:0,stock:[0,0,0],points:0,end:false,pulse:[],event:0}
}
export function effect(s,p,k,v=0,x=p.x,d=p.d,z=p.z){
 s.pulse.push([++s.event,p.i,k,v,x,d,z]);if(s.pulse.length>12)s.pulse.shift()
}
function tip(s,p,k){p.err=k;p.until=s.time+1.6}
export function unload(s,p){
 p.paid=pay(p.b);s.gold+=p.paid
 p.b.forEach((v,i)=>s.stock[i]+=v);p.b=[0,0,0]
 if(!s.end&&s.stock[2]>=need(s)&&s.cores===3){
  s.end=true;s.points+=Math.max(0,2000-Math.floor(s.time*5));effect(s,p,'win')
 }
}
export function control(s,p,cmd){
 if(!p||s.end)return
 if(cmd>=0&&cmd<=6&&Number.isInteger(cmd)){
  p.dir=cmd;p.last=s.time
  if(cmd&&!p.shop&&!p.move)p.q=cmd
  if(cmd&&p.err&&cmd!==p.f)p.until=0
  return
 }
 if(cmd===7){
  if(p.shop){p.shop=false;effect(s,p,'leave');return}
  p.dir=p.q=0;p.move=null;p.until=0
  p.shop=true;unload(s,p)
  if(!s.end)effect(s,p,'bank',p.paid)
 }else if(cmd===8&&p.shop&&s.lv<2&&s.cores>s.lv&&s.stock[s.lv]>=need(s)){
  s.stock[s.lv]-=need(s);s.lv++;effect(s,p,'upgrade',s.lv)
 }else if(p.shop&&[9,11,12].includes(cmd)){
  const key={9:'cart',11:'motor',12:'coil'}[cmd],price=prices[key][s[key]]
  if(s.gold>=price){s.gold-=price;s[key]++;effect(s,p,key,s[key])}
 }else if(cmd===13&&!p.shop&&p.charge>=100){
  const reach=1+s.coil
  let count=0
  for(let r=1;r<=reach;r++)for(let dx=-r;dx<=r;dx++){
   for(const dd of [r-Math.abs(dx),Math.abs(dx)-r]){
    let x=p.x+dx,d=p.d+dd,z=p.z,i=index(x,d,z),v=s.wall[i]
    if(!valid(x,d,z)||level(d)>s.lv||!v||v>=2&&v<=4&&weight(p)+v-1>cap(s))continue
    strike(s,p,{x,d,z,i,burst:true});count++
   }
  }
  if(count){p.bursts++;p.charge=0;effect(s,p,'burst',count)}
  else tip(s,p,'empty')
 }else if(cmd===10&&!p.shop){
  const m=p.move
  if(m?.type==='mine'&&!m.tap&&!m.hit){
   m.tap=1;m.perfect=m.a/m.len>=.34&&m.a/m.len<=.66
  }else if(!m&&!p.dir){p.q=p.d===0?4:p.f}
 }
}
function begin(s,p,f){
 let [dx,dd,dz]=delta[f],x=p.x+dx,d=p.d+dd,z=p.z+dz
 p.f=f
 if(!valid(x,d,z)){tip(s,p,'edge');return}
 if(level(d)>s.lv){tip(s,p,'gear');return}
 const i=index(x,d,z),v=s.wall[i]
 if(v>=2&&v<=4&&weight(p)+v-1>cap(s)){tip(s,p,'full');return}
 p.until=0
 const load=weight(p)/cap(s)
 p.move={x,d,z,type:v?'mine':'walk',a:0,len:v?(.55+load*.085-.044*s.lv)/(1+.25*s.motor):(.29+load*.1+(dz?.08:0)),i,v,hit:0,perfect:false}
}
function strike(s,p,m){
 const {i,x,d,z}=m;m.hit=1
 const v=s.wall[i]
 if(!v)return
 if(v>=2&&v<=4&&weight(p)+v-1>cap(s)){tip(s,p,'full');return}
 if(!m.burst){
 p.hits++;p.charge=Math.min(100,p.charge+(m.perfect?34:14))
 if(m.perfect){p.combo++;p.clean++;s.points+=30+10*Math.min(6,p.combo)}else p.combo=0
 }
 const hp=(s.damaged[i]??(v===5?2:v>1&&level(d)>=s.lv?2:1))-(m.burst||m.perfect||s.lv>level(d)?2:1)
 if(hp>0){s.damaged[i]=hp;effect(s,p,'crack',v,x,d,z);return}
 delete s.damaged[i];s.wall[i]=0;s.broken.push(i);s.points+=5
 if(s.time<s.rush){s.gold+=4;s.points+=25}
 if(m.perfect)s.gold+=3
 if(v>=2&&v<=4){
  p.b[v-2]++;s.points+=(v-1)*65;p.found++
  if(s.cart===2&&v!==4){s.stock[v-2]++;p.b[v-2]--;s.gold+=v===2?12:20}
 }
 if(!m.burst)effect(s,p,m.perfect?'perfect':'chip',v,x,d,z)
}
export function tick(s,dt){
 if(s.end||s.p.every(p=>p.shop))return
 s.time+=dt
 for(const p of s.p){
  if(p.shop)continue
  if(s.time-p.last>.72)p.dir=0
  if(!p.move&&(p.q||p.dir)){const f=p.q||p.dir;p.q=0;begin(s,p,f)}
  const m=p.move
  if(!m)continue
  m.a+=dt
  if(m.type==='mine'&&!m.hit&&m.a>=m.len*.66)strike(s,p,m)
  if(m.a>=m.len){
   if(m.type==='mine'&&!s.wall[m.i]){m.type='walk';m.a=0;m.len=.29+weight(p)*.082/cap(s);continue}
   if(m.type==='walk'){p.x=m.x;p.d=m.d;p.z=m.z;p.deep=Math.max(p.deep,p.d);effect(s,p,'step')
    if(s.cores===s.lv&&m.i===index(...sites(s.seed)[s.lv])){
     s.cores++;s.points+=400;s.gold+=24;p.charge=100;s.rush=s.time+12
     effect(s,p,'core',s.cores)
    }
   }
   p.move=null
  }
 }
}
export function pack(s){
 const {wall,broken,...data}=s
 // Always include every mutation. Full recovery does not depend on a particular previous packet.
 return {...data,time:+s.time.toFixed(3),p:s.p.map(p=>({...p,last:+p.last.toFixed(2),until:+p.until.toFixed(2),move:p.move?{...p.move,a:+p.move.a.toFixed(3),len:+p.move.len.toFixed(3)}:null})),bits:broken.map(i=>String.fromCharCode(i+256)).join(''),damaged:Object.keys(s.damaged).map(i=>String.fromCharCode(+i+256)).join('')}
}
export function unpack(data,ids){
 if(!Number.isInteger(data?.seed)||!Number.isFinite(data.time)||!Array.isArray(data.p)||!data.p.length||data.p.length>5||!data.p.every(p=>ids.includes(p.id)&&valid(p.x,p.d,p.z)&&Number.isInteger(p.i)&&p.i>=0&&p.i<5&&Array.isArray(p.b)&&p.b.length===3&&delta[p.f]&&(!p.move||valid(p.move.x,p.move.d,p.move.z)))||!Array.isArray(data.pulse)||data.pulse.length>12||!Array.isArray(data.stock)||data.stock.length!==3||typeof data.bits!=='string'||typeof data.damaged!=='string'||data.bits.length>N||data.damaged.length>N||![0,1,2].includes(data.lv)||![0,1,2].includes(data.cart))return
 if(![0,1,2].includes(data.motor)||![0,1,2].includes(data.coil)||![data.lv,data.lv+1].includes(data.cores)||!Number.isFinite(data.rush))return
 const positive=n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000000
 const cell=p=>[p.x,p.d,p.z].every(Number.isInteger)&&valid(p.x,p.d,p.z)
 const bag=a=>Array.isArray(a)&&a.length===3&&a.every(positive)
 if(!positive(data.gold)||!data.p.every(p=>positive(p.charge)&&p.charge<=100&&positive(p.bursts)&&positive(p.paid)))return
 if(![1,2,3,4,5].includes(data.count)||!bag(data.stock)||typeof data.end!=='boolean'||!positive(data.points)||!positive(data.event)||data.time<0)return
 if(new Set(data.p.map(p=>p.id)).size!==data.p.length||new Set(data.p.map(p=>p.i)).size!==data.p.length)return
 if(!data.p.every(p=>cell(p)&&Number.isInteger(p.f)&&bag(p.b)&&typeof p.shop==='boolean'&&[p.hits,p.clean,p.deep,p.combo,p.found].every(positive)&&p.deep<H&&['','full','gear','edge','empty'].includes(p.err)&&(!p.move||(cell(p.move)&&['mine','walk'].includes(p.move.type)&&p.move.len>.1&&p.move.len<2&&p.move.a>=0&&p.move.a<=p.move.len))))return
 if(!data.pulse.every(e=>Array.isArray(e)&&e.length===7&&positive(e[0])&&positive(e[1])&&e[1]<5&&['burst','core','motor','coil','win','upgrade','cart','crack','perfect','chip','step','leave','bank'].includes(e[2])&&positive(e[3])&&valid(...e.slice(4))))return
 const {bits,damaged,...s}=data
 s.wall=terrain(s.seed);s.broken=[];s.damaged={}
 for(const c of bits){let i=c.charCodeAt(0)-256;if(i<0||i>=N)return;s.wall[i]=0;s.broken.push(i)}
 for(const c of damaged){const i=c.charCodeAt(0)-256;if(i<0||i>=N)return;s.damaged[i]=1}
 return s
}

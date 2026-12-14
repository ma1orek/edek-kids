let ctx,enabled=true,lang='pl',playing=null,clip='',clock=0,noise,paused=false
const caption=document.querySelector('#caption')
const captions={hi:['Cześć! Tu Edek.','Hi! It’s Edek.'],record:['Mamy nowy rekord!','A new record!'],look:['Patrz uważnie!','Look closely!']}
export function unlock(){
 if(!enabled)return
 try{
  ctx??=new AudioContext()
  if(ctx.state==='suspended')ctx.resume()
  if(!noise){
   noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
   const d=noise.getChannelData(0)
   for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*(.4+Math.random()**18)
  }
 }catch{}
}
function tone(hz,len=.2,d=.0,volume=.09,type='sine',end=hz){
 const o=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+d
 o.type=type;o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(end,t+len)
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(gain);gain.connect(ctx.destination);o.start(t);o.stop(t+len)
}
export function sound(k){
 if(!ctx||!enabled||paused)return
 // Four bars of bass, short offbeats and a music-box answer. The kitchen runs the clock.
 if(k.startsWith('polka/')){
  const [,pos,rush]=k.split('/').map(Number),bar=Math.floor(pos/8)%8,step=pos%8
  const root=[50,55,52,57,50,59,55,57][bar],minor=bar===2||bar===5
  const hz=n=>440*2**((n-69)/12)
  if(step%4===0){
   const f=hz(root+(step===4?7:0)-12)
   tone(f,.41,0,.056,'triangle',f*.997);tone(f*2,.24,0,.021)
  }
  if(step%4===2)[root+7,root+(minor?3:4),root+12].forEach((n,j)=>tone(hz(n),.156,j*.014,.021,'triangle'))
  const tune=[[74,0,0,78,81,0,0,78],[79,0,0,0,74,0,71,0],[76,0,79,0,0,0,71,74],[73,0,0,76,69,0,0,0],[74,0,78,81,86,0,81,0],[83,0,78,0,0,0,76,0],[79,0,74,0,71,0,0,74],[73,0,76,0,69,0,0,0]]
  const lead=tune[bar][step]
  if(lead&&((pos<64&&bar%2===0)||rush||pos>=64)){
   tone(hz(lead),.364,step%2?.033:0,.023)
   tone(hz(lead+12),.153,.023,.007)
  }
  if(rush&&step%2)tone(870,.064,.03,.021,'triangle',180)
  return
 }
 if(k==='step'){tone(166,.086,0,.021,'triangle',76);return}
 if(k==='combo'){[587,740,880,1175].forEach((f,i)=>tone(f,.33,.15+i*.073,.075,'triangle'));return}

 if(k==='juice'){[393,494,660,784].forEach((f,i)=>tone(f,.13,.06*i,.07,'sine',f*1.14));return}
 if(k==='tap'){tone(401,.156,0,.057,'triangle',354);tone(603,.19,.076,.059);return}
 if(k==='bell'||k==='win'){[660,880,1108,1320].forEach((f,i)=>tone(f,.51,i*.093,.095));return}
 if(k==='ding'){tone(1050,.57);tone(1320,.58,.1);return}
 if(k==='plate'){tone(1190,.24);tone(1840,.25,.055);return}
 if(k==='no'){tone(263,.21,0,.06,'triangle',164);return}
 if(k==='fruit'){tone(460,.25,0,.14,'sine',987);return}
 if(k==='flip'){tone(280,.27,0,.12,'triangle',870);tone(152,.27,.54,.11);return}
 if(k==='sizzle'&&noise){
  const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain()
  n.buffer=noise;n.loop=true;f.type='highpass';f.frequency.value=2690;n.connect(f);f.connect(v);v.connect(ctx.destination)
  v.gain.value=.12;v.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+3.4);n.start();n.stop(ctx.currentTime+3.4);return
 }
 tone(525,.12,0,.08,'sine',280)
}
export function stop(){if(playing){playing.pause();playing=null}caption.hidden=true;clip='';clearTimeout(clock)}
export function say(id){
 stop()
 if(!enabled||paused)return
 clip=id;const a=playing=new Audio('voice/'+lang+'-'+id+'.mp3')
 a.volume=.73;caption.hidden=false;caption.textContent=captions[id][lang==='en'?1:0]
 a.onended=()=>{if(a===playing)clock=setTimeout(stop,690)}
 const retry=()=>{if(a===playing){caption.textContent=captions[id][lang==='en'?1:0]+'  ↻';clock=setTimeout(stop,6000)}}
 a.onerror=retry;a.play().catch(retry)
}
caption.onclick=()=>{if(clip)say(clip)}
export function options(active,l){
 const id=clip
 stop();enabled=active;lang=l
 if(!active)ctx?.suspend().catch(()=>{})
 else {if(ctx&&!paused)ctx.resume().catch(()=>{});if(id)say(id)}
}
export function pause(v){
 paused=v
 if(v){playing?.pause();ctx?.suspend().catch(()=>{})}
 else if(enabled){ctx?.resume().catch(()=>{});if(playing&&!playing.ended)playing.play().catch(()=>{})}
}
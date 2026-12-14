// Local physical sound envelopes and the two approved Edek recordings.
export function studio(captions,t,muted){
 let ctx,talk=null,hide=null,noise,paused=false,phrase=0
 function init(){
  if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   noise=ctx.createBuffer(1,ctx.sampleRate*.26,ctx.sampleRate)
   const a=noise.getChannelData(0)
   for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
  }
  ctx.resume().catch(()=>{})
 }
 function tone(f,f2,l,v,type='sine',delay=0){
  if(muted||!ctx||paused)return
  const tm=ctx.currentTime+delay,g=ctx.createGain(),o=type==='fuzz'?ctx.createBufferSource():ctx.createOscillator()
  g.gain.setValueAtTime(.0001,tm);g.gain.linearRampToValueAtTime(v,tm+.008);g.gain.exponentialRampToValueAtTime(.0001,tm+l)
  if(type==='fuzz'){
   o.buffer=noise
   let filter=ctx.createBiquadFilter();filter.frequency.value=f;filter.type='lowpass';o.connect(filter).connect(g)
  }else{
   o.type=type;o.frequency.setValueAtTime(f,tm);o.frequency.exponentialRampToValueAtTime(f2,tm+l);o.connect(g)
  }
  g.connect(ctx.destination);o.start(tm);o.stop(tm+l+.008)
 }
 function fx(name){
  if(name==='jump'){tone(226,620,.23,.043);tone(2500,1,.17,.054,'fuzz')}
  if(name==='land'||name==='wave'){tone(178,39,.33,name==='wave'?.24:.113);tone(1370,1,.26,.23,'fuzz')}
  if(name==='pop'){tone(103,717,.28,.126,'triangle');tone(490,199,.22,.076,'sine',.108)}
  if(name==='fall')tone(512,68,.49,.092)
  if(name==='take'||name==='ui'){tone(623,655,.19,.076);tone(923,973,.21,.057,'sine',.068)}
  if(name==='final')for(let i=0;i<3;i++)tone(587,392,.24,.062,'triangle',i*.188)
  if(name==='end')for(let [i,f] of [392,494,587,784,988,1175].entries())tone(f,f*.99,.69,.095,'triangle',i*.122)
 }
 function stop(){
  if(talk){talk.onended=talk.onerror=null;talk.pause();talk=null}
  clearTimeout(hide);captions.hidden=true
 }
 function voice(n){
  stop();captions.classList.remove("retry");phrase=n
  const words=n===1?t('Utrzymaj równowagę!','Keep your balance!'):t('Brawo!','Well done!')
  captions.textContent=words;captions.hidden=false
  const retry=()=>{captions.classList.add("retry");clearTimeout(hide);captions.textContent=words+t(' • Ponów',' • Retry');hide=setTimeout(stop,6500)}
  captions.onclick=()=>voice(n)
  if(!muted){
   const a=talk=new Audio(t('pl','en')+n+'.mp3');a.volume=.79
   a.onended=()=>{hide=setTimeout(stop,640)}
   a.onerror=retry
   a.play().catch(()=>{if(a===talk)retry()})
  }else hide=setTimeout(stop,1720)
 }
 return {init,voice,fx,stop,mute(state){muted=state;if(state&&talk)stop()},
  pause(state){paused=state;if(talk){if(state)talk.pause();else if(!talk.ended)talk.play().catch(()=>voice(phrase))}}}
}

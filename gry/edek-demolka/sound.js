/* A short original marimba score and game cues. No network or speech service. */
window.Chimes=(()=>{
 const samples=["v14","v23","v26","hop","laugh"]
 let ac,fx,music,step=0,next=0,effects=true,tune=true,quiet=false,voice=null,lastHit=-1
 const clips={},bus=()=>fx,raw={},localVoice={}
 for(const key of samples){
  if(location.protocol==='file:')localVoice[key]=new Audio(key+'.mp3')
  else if(window.AudioContext||window.webkitAudioContext)raw[key]=fetch(key+'.mp3').then(r=>r.arrayBuffer()).catch(()=>null)
 }
 // Local MP3 bounces of the same cues for WebViews without AudioContext.
 let fallback=null
 function media(){
  const bank={}
  for(const key of ['tune','jump','save','all','impact','wave',...samples]){
   let a=bank[key]=new Audio(key+'.mp3')
   a.preload='auto';a.loop=key==='tune'
   a.volume=samples.includes(key)?.58:.85
  }
  function play(key){
   const el=bank[key]
   if(!el||quiet||!effects)return
   try{el.currentTime=0;el.play()?.catch(()=>{})}catch{}
  }
  function update(){
   if(!quiet&&tune)bank.tune.play()?.catch(()=>{})
   else bank.tune.pause()
   if(quiet||!effects)for(const id in bank)if(id!=='tune')bank[id].pause()
  }
  function cue(e,d,pl){
   if(e==='jump'&&d===1)play(pl?'v23':'hop')
   if(e==='ready'&&!d)play(pl?'v26':'laugh')
   if(e==='end')return
   if(['dive','pop','token'].includes(e))e={pop:'impact',dive:'wave',token:'save'}[e]
   play(e)
  }
  update()
  return {play,update,cue}
 }
 function begin(){
  if(fallback){fallback.update();return}
  if(!ac)try{
   ac=new (window.AudioContext||window.webkitAudioContext)()
   const limiter=ac.createDynamicsCompressor()
   limiter.threshold.value=-12;limiter.ratio.value=5;limiter.connect(ac.destination)
   fx=ac.createGain();music=ac.createGain()
   fx.connect(limiter);music.connect(limiter);mix(effects,tune)
   for(const id in raw)raw[id].then(data=>{
    if(data)ac.decodeAudioData(data,b=>{clips[id]=b},()=>{})?.catch(()=>{})
   }).catch(()=>{})
  }catch(e){ac=null;try{fallback=media()}catch{}return}
  if(!quiet&&ac.state==='suspended')ac.resume().catch(()=>{})
 }
 function mix(f,m){
  effects=f;tune=m;fallback?.update()
  if(!f)for(let k in localVoice)localVoice[k].pause()
  if(!ac)return
  fx.gain.setTargetAtTime(f?.73:0,ac.currentTime,.009)
  music.gain.setTargetAtTime(m?.44:0,ac.currentTime,.018)
 }
 function pause(q){
  if(q===quiet)return
  quiet=q;fallback?.update()
  if(q)for(let k in localVoice)localVoice[k].pause()
  if(!ac)return
  if(q)ac.suspend().catch(()=>{})
  else ac.resume().catch(()=>{})
 }
 function say(key){
  if(fallback)return fallback.play(key)
  if(!effects||!ac||quiet)return
  if(localVoice[key]){const v=localVoice[key];v.volume=.6;v.currentTime=0;v.play()?.catch(()=>{});return}
  if(!clips[key])return
  if(voice)voice.stop()
  voice=ac.createBufferSource();voice.buffer=clips[key]
  let g=ac.createGain();g.gain.value=.64
  voice.connect(g);g.connect(fx);voice.start()
 }
 function tone(hz,end,len,vol,delay=0,wave='sine',out=bus()){
  if(!ac||quiet)return
  const t=ac.currentTime+Math.max(0,delay)
  let o=ac.createOscillator(),g=ac.createGain()
  o.type=wave;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.008)
  g.gain.exponentialRampToValueAtTime(.0001,t+len+.01)
  o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.04)
 }
 const hz=n=>440*Math.pow(2,(n-69)/12)
 function bell(n,vol,t,out=fx,d=.44){
  let h=hz(n)
  tone(h,h,d,vol,t,'sine',out)
  tone(h*2.013,h*2,d*.57,vol*.25,t,'sine',out)
  tone(h*3.86,h*3.84,.081,vol*.11,t,'sine',out)
 }
 const riff=[76,79,81,0,79,76,72,0,0,74,76,79,0,76,74,0,72,76,77,0,0,81,79,76,74,0,71,74,79,0,0,0,
  76,0,79,81,84,81,0,79,76,0,74,76,72,0,69,0,69,72,76,0,77,72,76,0,74,76,0,71,72,0,0,0]
 function tick(){
  if(!ac||!tune||quiet||ac.state!=='running')return
  const t=ac.currentTime
  if(next<t-.04)next=t+.015
  while(next<t+.085){
   const j=step%64,n=riff[j],root=[48,45,41,43][Math.floor(j/8)%4],q=next-t+(j%2?.024:0)
   if(n&&(step%128<64||j%3))bell(n,.142,q,music,.52)
   if(j%4===0||j%8===7){
    const bass=hz(root+(j%8===4?7:0))
    tone(bass,bass,.52,.18,q,'triangle',music)
    tone(116,56,.165,.20,q,'sine',music)
   }
   if(j%4===2){bell(root+24,.064,q,music,.25);bell(root+31,.073,q+.013,music,.26)}
   if(j%2===1)tone(1720,1280,.037,.021,q,'triangle',music)
   next+=.1596;step++
  }
 }
 function cue(e,d,pl){
  if(fallback)return fallback.cue(e,d,pl)
  if(!ac||quiet||!effects)return
  const chime=(arr,s=.067)=>arr.forEach((v,i)=>bell(v,.2,i*s))
  switch(e){
   case 'ui':tone(605,865,.105,.17);break
   case 'jump':tone(140,920,.38,.32,0,'triangle');tone(160,93,.22,.38);tone(324,1452,.36,.15,.062);if(d===1)say(pl?'v23':'hop');break
   case 'impact':tone(210,44,.30,.48);tone(515,215,.134,.18,0,'triangle');break
   case 'break':if(ac.currentTime-lastHit>.049){lastHit=ac.currentTime;bell(52+[0,4,7,9,12,16,19,21,24][Math.min(8,d.count-1)],.20,0,fx,.27)}break
   case 'token':chime([84,91,96]);break
   case 'save':chime([76,79,83,88]);break
   case 'pop':tone(69,366,.24,.31);tone(149,49,.19,.41,0,'triangle');break
   case 'wave':tone(285,41,.43,.42,0,'triangle');chime([72,76,79]);break
   case 'dive':tone(1202,135,.33,.23);break
   case 'all':chime([72,76,79,84,88,91],.088);break
   case 'end':if(d.stars)chime([72,76,79,81,84],.111);else chime([74,71,72],.113);break
   case 'ready':if(!d)say(pl?'v26':'laugh');else bell(74,.16,0);break
  }
 }
 return {begin,tick,cue,say,mix,pause}
})()


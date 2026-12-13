// Original 16-bar celesta, bouncing bass and soft plucked chords, played locally.
window.SweetSound=(()=>{
 let ac,fx,music,master,voice,idx=0,next=0,stopped=true,lastVoice=-999,current
 const storage='sweet.sound.1'
 const options={mute:false,voice:true,music:true,fx:true}
 try{for(const [k,v] of Object.entries(JSON.parse(localStorage.getItem(storage)||'{}')))if(typeof v==='boolean'&&Object.hasOwn(options,k))options[k]=v}catch{}
 const voices={}
 for(let key of ['06','10','20','29','46']){
  const a=voices[key]=new Audio('assets/'+key+'.mp3')
  a.preload='auto';a.volume=.54
 }
 const bus=(target)=>{let g=ac.createGain();g.connect(target);return g}
 function update(){
  if(!ac)return
  const now=ac.currentTime
  for(const [b,on,vol] of [[master,!options.mute&&!stopped,.63],[music,options.music,.64],[fx,options.fx,.78],[voice,options.voice,.78]]){
   b.gain.cancelScheduledValues(now);b.gain.setTargetAtTime(on?vol:0,now,.012)
  }
  if(stopped||options.mute||!options.voice)current?.pause()
 }
 function toggle(k){
  options[k]=!options[k]
  if(k!=='mute'&&options[k])options.mute=false
  try{localStorage.setItem(storage,JSON.stringify(options))}catch{}
  update()
 }
 function init(){
  try{
   if(!ac){
    ac=new (window.AudioContext||window.webkitAudioContext)()
    master=bus(ac.destination);fx=bus(master);music=bus(master);voice=bus(master)
    // Keep HTML audio available for file://, where a media source can be tainted.
    if(location.protocol!=='file:')for(const el of Object.values(voices)){
     try{ac.createMediaElementSource(el).connect(voice)}catch{}
    }
    stopped=false;update()
   }
   if(ac.state==='suspended'||ac.state==='interrupted')ac.resume().catch(()=>{})
  }catch{}
 }
 function say(key,force=false){
  if(!ac||stopped||!options.voice||options.mute||!force&&ac.currentTime-lastVoice<5)return
  try{
   current?.pause();current=voices[key];current.currentTime=0
   current.play().catch(()=>{});lastVoice=ac.currentTime
  }catch{}
 }
 const freq=n=>440*2**((n-69)/12)
 function note(b,n,t,d,v,wave='sine',glide=0){
  const o=ac.createOscillator(),g=ac.createGain()
  o.type=wave;o.frequency.setValueAtTime(freq(n),t)
  if(glide)o.frequency.exponentialRampToValueAtTime(freq(n+glide),t+d*.8)
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012)
  g.gain.exponentialRampToValueAtTime(.0001,t+d)
  o.connect(g);g.connect(b);o.start(t);o.stop(t+d+.03)
 }
 const chords=[[48,55,60,64,67],[45,52,60,64,69],[41,48,57,60,65],[43,50,59,62,67],[40,47,55,59,64],[38,45,57,60,65]]
 const progression=[0,1,2,3,0,4,5,3,2,0,1,4,5,3,0,3]
 const tune=[[76,0,79,81,0,79,72,0],[0,76,0,72,69,0,0,72],[77,0,76,0,72,74,0,0],[71,74,0,79,0,0,0,0],[72,76,79,0,84,0,83,0],[79,0,76,0,71,0,0,0],[69,0,72,74,0,77,0,74],[71,0,0,74,0,0,0,0],[77,81,0,84,0,81,79,0],[76,0,0,79,0,0,0,72],[69,72,76,0,81,0,79,0],[76,0,0,71,0,0,0,0],[74,0,77,0,81,0,77,0],[79,0,74,0,71,74,0,0],[72,0,0,0,67,0,0,0],[0,0,0,0,0,0,71,74]]
 function beat(){
  const m=idx%8,bar=(idx>>3)%16,c=chords[progression[bar]],t=next+(m%2?.023:0)
  if(m===0||m===4)note(music,c[m===0?0:1],t,.57,.15,'triangle')
  if(m===2||m===6)for(const n of c.slice(2))note(music,n,t,.28,.045,'triangle')
  const n=tune[bar][m]
  if(n){note(music,n,t,.73,.106);note(music,n+12,t,.27,.021);note(music,n,t+.37,.45,.018)}
  next+=.271;idx++
 }
 function tick(blocked){
  if(!ac)return
  if(blocked!==stopped){stopped=blocked;update()}
  if(stopped||options.mute||!options.music)return
  next=Math.max(next,ac.currentTime)
  while(next<ac.currentTime+.12)beat()
 }
 function sound(kind,n=0){
  if(!ac||stopped||options.mute||!options.fx)return
  const t=ac.currentTime
  const play=(a,d,v,g=0,s=0,w='sine')=>note(fx,a,t+s,d,v,w,g)
  if(kind==='pop'){
   const k=[60,64,67,72,74,76,79,84][Math.min(7,n-1)]
   play(k,.17,.22,10);play(k+7,.26,.15,4,.055);play(k+12,.39,.09,0,.088)
  }else if(kind==='power'){play(49,.43,.24,-15,0,'triangle');play(64,.35,.13,20,.02);play(71,.38,.1,17,.065)}
  else if(kind==='turn'){play(62,.42,.13,14);play(69,.38,.085,14,.08)}
  else if(kind==='bad'){play(57,.17,.1,-5);play(52,.17,.085,-4,.09)}
  else if(kind==='win'||kind==='start'||kind==='end'){
   const notes=kind==='win'?[67,72,76,79,84,88,91]:kind==='start'?[72,79,84]:[76,74,72]
   notes.forEach((v,i)=>{play(v,.61,.18,0,i*.101);play(v-12,.4,.11,0,i*.101,'triangle')})
  }else play(70,.14,.133,kind==='tap'?8:4)
 }
 return {tick,init,options,toggle,sound,say}
})()

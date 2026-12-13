// An original bell and pizzicato score, a noise motor and a little two-formant robot voice.
(() => {
'use strict'
try{window.speechSynthesis?.getVoices()}catch{}
let ac,bus,music,noise,paused=false,muted=false,vocal=true,bed=true,when=0,beat=0,word=null
let motor,rumble,pitch,whirl,dialogue,serial=0,until=0,voices,effectsMix,master,pending=0
const clips={}
function motorOn(){
 const f=ac.createBiquadFilter(),a=ac.createBufferSource(),o=ac.createOscillator()
 a.buffer=noise;a.loop=true;o.type='triangle';pitch=o.frequency;f.type='bandpass'
 f.Q.value=.7;whirl=f.frequency
 motor=ac.createGain();rumble=ac.createGain();motor.gain.value=rumble.gain.value=0
 a.connect(f);f.connect(motor);motor.connect(bus);o.connect(rumble);rumble.connect(bus)
 o.start();a.start()
}
let driveOff=true
function drive(speed,drill,turbo){
 if(!ac||!motor)return
 const x=Math.min(1,speed/5)
 if(x<.01&&driveOff)return
 driveOff=x<.01
 const t=ac.currentTime
 pitch.setTargetAtTime(47+x*(turbo?201:drill?55:90)+Math.sin(t*46)*6,t,.02)
 whirl.setTargetAtTime((turbo?2050:drill?550:280)+95*Math.sin(29*t),t,.025)
 rumble.gain.setTargetAtTime(x*(turbo?.135:drill?.12:.071),t,.05)
 motor.gain.setTargetAtTime(x*(turbo?.16:drill?.23+.057*Math.sin(t*100):.06),t,.035)
}
function hush(on){
 if(effectsMix)effectsMix.gain.setTargetAtTime(on?.55:1,ac.currentTime,on?.034:.135)
}
function silence(){
 serial++;until=0;clearTimeout(pending);pending=0
 if(dialogue){try{dialogue.stop()}catch{}dialogue=null}
 hush(false)
}
function speak(id,text,lang){
 if(!ac||paused||!vocal||muted)return
 const bytes=window.GlimmerVoices?.[lang]?.[id]
 if(!bytes){say(text,lang);return}
 // Let each character finish. Only the most recent important reaction can wait.
 const wait=until-ac.currentTime
 const endScene=['home','home2','back'].includes(id)
 if(wait>0){
  if(['combo','lucky','fossil'].includes(id)||(!endScene&&wait>.70))return
  clearTimeout(pending)
  pending=setTimeout(()=>{pending=0;speak(id,text,lang)},wait*1000+66)
  return
 }
 clearTimeout(pending);pending=0
 const hash=++serial,key=lang+'-'+id
 function voice(buf){
  if(hash!==serial||!vocal||paused||muted)return
  clips[key]=buf
  const talk=ac.createBufferSource()
  dialogue=talk;talk.buffer=buf
  const at=ac.currentTime+.028
  until=at+buf.duration
  talk.onended=()=>{
   if(dialogue!==talk)return
   dialogue=null;until=0
   if(!pending)hush(false)
  }
  hush(true)
  talk.connect(voices);talk.start(at)
 }
 if(clips[key])voice(clips[key])
 else ac.decodeAudioData(Uint8Array.from(atob(bytes),c=>c.charCodeAt(0)).buffer).then(voice).catch(()=>{
  if(hash===serial){hush(false);say(text,lang)}
 })
}
function mix(){
 if(paused||muted||!vocal)silence()
 if(!ac)return
 master.gain.setTargetAtTime(muted||paused?0:.56,ac.currentTime,.012)
 music.gain.setTargetAtTime(bed?.58:0,ac.currentTime,.03)
 if((paused||muted||!vocal)&&word){try{speechSynthesis.cancel()}catch{}word=null}
}
function wake(){
 try{
  if(!ac){
   ac=new (window.AudioContext||window.webkitAudioContext)()
   bus=ac.createGain();music=ac.createGain()
   const limiter=ac.createDynamicsCompressor()
   master=ac.createGain()
   voices=ac.createGain();voices.gain.value=1.09
   effectsMix=ac.createGain()
   music.connect(bus);bus.connect(effectsMix);effectsMix.connect(master)
   voices.connect(master);master.connect(limiter);limiter.connect(ac.destination)
   noise=ac.createBuffer(1,Math.floor(ac.sampleRate*.5),ac.sampleRate)
   let a=noise.getChannelData(0)
   for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
   motorOn();mix()
  }
  if(ac.state==='suspended'||ac.state==='interrupted')ac.resume().catch(()=>{})
 }catch{}
}
function tone(hz,len,amp=.13,delay=0,wave='sine',end=hz,to=bus,atk=.009){
 if(!ac||muted||paused)return
 const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+delay
 o.type=wave;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
 v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(amp,t+atk);v.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(v);v.connect(to);o.start(t);o.stop(t+len+.01)
}
function grit(s=.18,hz=1300){
 if(!ac||muted||paused)return
 const n=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain(),t=ac.currentTime
 n.buffer=noise;n.loop=true;f.type='bandpass';f.frequency.value=hz
 v.gain.setValueAtTime(.24,t);v.gain.exponentialRampToValueAtTime(.001,t+s)
 n.connect(f);f.connect(v);v.connect(bus);n.start(t);n.stop(t+s)
}
function drill(len){
 grit(len,760)
 for(let i=0;i<Math.min(6,len*28);i++)tone(105+i*14,.082,.14,i*.033,'triangle',64+i*9)
}
function chime(notes,delay=.085){
 notes.forEach((f,i)=>{
  tone(f,.52,.138,delay*i)
  tone(f*2,.24,.051,delay*i+.012)
  tone(f,.48,.034,delay*i+.15)
 })
}
function chirp(rise=1){
 if(!ac||!vocal||muted||paused)return
 for(let i=0;i<2;i++){
  const t=ac.currentTime+i*.14,d=i?.31:.14
  const o=ac.createOscillator()
  o.type='sawtooth'
  o.frequency.setValueAtTime((i?385:285)*rise,t)
  o.frequency.exponentialRampToValueAtTime((i?460:445)*rise,t+d*.55)
  o.frequency.linearRampToValueAtTime((i?344:410)*rise,t+d)
  for(const [hz,amp] of [[i?491:670,.18],[i?1250:1630,.11],[2480,.045]]){
   let f=ac.createBiquadFilter(),g=ac.createGain()
   f.type='bandpass';f.frequency.value=hz;f.Q.value=5
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.035)
   g.gain.exponentialRampToValueAtTime(.0002,t+d)
   o.connect(f);f.connect(g);g.connect(bus)
  }
  o.start(t);o.stop(t+d)
 }
}
function say(text,lang){
 if(muted||paused||!vocal)return
 try{
  const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(lang))
  if(voice&&!speechSynthesis.speaking&&!speechSynthesis.pending){
   word=new SpeechSynthesisUtterance(text);word.lang=voice.lang;word.voice=voice
   word.pitch=1.22;word.rate=1.04;word.volume=.7
   word.onend=word.onerror=()=>{word=null}
   speechSynthesis.speak(word);return
  }
 }catch{}
 chirp()
}
const notes=[[50,57,62,66,69,76],[47,54,59,62,66,73],[43,50,59,62,69,71],[45,52,57,61,64,71]]
function tick(depth){
 if(!ac||paused||muted||!bed||ac.state!=='running')return
 if(when<ac.currentTime)when=ac.currentTime+.012
 if(when>ac.currentTime+.095)return
 let i=beat%16,bar=Math.floor(beat/16)%8,ch=notes[bar%4],delay=when-ac.currentTime
 const freq=m=>440*2**((m-69+(Math.floor(depth/12)%3)*2)/12)
 if(i===0||i===8){
  tone(freq(ch[0]-12),1.83,.21,delay,'sine',freq(ch[0]-12),music,.066)
  for(let n of [1,2,3])tone(freq(ch[n]),2.31,.048,delay,'triangle',freq(ch[n]),music,.24)
 }
 const k=(bar%2?[3,-1,4,5,-1,3,-1,2,1,-1,2,-1,-1,4,3,-1]:[2,-1,-1,4,3,-1,1,-1,2,-1,5,-1,4,-1,-1,-1])[i]
 if(k>=0){
  let hz=freq(ch[k]+(bar>=4?12:0))
  tone(hz,.86,.115,delay,'sine',hz,music,.02);tone(hz*2,.27,.021,delay,'sine',hz*2,music)
  tone(hz,.9,.03,delay+.392,'sine',hz,music)
 }
 if(i%4===0)tone(132,.29,.26,delay,'sine',49,music,.012)
 if(i===6||i===14)tone(520,.135,.043,delay,'triangle',336,music)
 when+=.168;beat++
}
function fx(key,combo=1){
 if(!ac||paused||muted)return
 if(key==='boost'){
  grit(.55,1550);tone(87,.7,.21,0,'triangle',555);tone(330,.51,.061,.055,'sine',1480)
 }
 if(key==='bump'){grit(.225,1200);tone(270,.37,.31,0,'triangle',54);tone(130,.4,.24,.093,'sine',99)}
 if(key==='gem')chime([660,880,1108].slice(0,combo+1).map(x=>x*(1+.12*(combo-1))),.053)
 if(key==='find')chime([440,554,660,880,1318])
 if(key==='battery')tone(290,.49,.18,0,'triangle',1140)
 if(key==='rock'){grit(.12,1680);tone(132,.14,.12,0,'triangle',55)}
 if(key==='scan'){tone(420,.7,.13,0,'sine',1220);tone(1320,.53,.08,.23)}
 if(key==='tap')tone(450,.12,.1,0,'triangle',625)
 if(key==='end')chime([330,440,554,660,880,1108],.105)
}
window.DigSound={silence,drive,speak,wake,fx,drill,tick,chirp,say,freeze(on){if(paused!==on){paused=on;mix()}},settings(s){muted=!s.sound;bed=s.music;vocal=s.voice;mix()}}
})()

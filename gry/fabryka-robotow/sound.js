let ctx,master,voice=new Audio(),timer
const caption=document.querySelector('#caption')
let lines,lang='pl',last='',muted=false,paused=false,playing=false
voice.preload='auto';voice.volume=.84
export async function captions(){
 try{lines=(await(await fetch('./voice/credits.json')).json()).clips}catch{lines={}}
}
export function audio(){
 if(!ctx){
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return
  ctx=new A();master=ctx.createGain();master.gain.value=muted?0:.32;master.connect(ctx.destination)
 }
 if(!paused&&ctx.state==='suspended')ctx.resume().catch(()=>{})
}
export function mute(b){muted=b;voice.muted=b;if(master)master.gain.value=b?0:.32}
export function halt(b){
 paused=b
 if(b){if(ctx)ctx.suspend().catch(()=>{});playing=!voice.paused;voice.pause()}
 else{audio();if(playing)voice.play().catch(retry);playing=false}
}
function tone(f,to,d,amp,delay=0,wave='sine'){
 if(!ctx||muted||paused)return
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay;o.type=wave
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d)
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)
}
export function effect(kind,n=0){
 if(kind==='bolt'){tone(116,724,.26,.18,0,'triangle');tone(160,32,.125,.76,.232);tone(1160,883,.07,.29,.238,'triangle')}
 if(kind==='tap')tone(520,312,.074,.27)
 if(kind==='gesture'){const note=[329.63,523.25,392,261.63][n];tone(80,445,.16,.15,0,'triangle');tone(note,note,.36,.48,.055);tone(note*3,note*2,.18,.061,.096)}
 if(kind==='beat'){tone(172,46,.18,.84);tone(1250,473,.08,.19)}
 if(kind==='yes')tone(781,1250,.19,.38)
 if(kind==='no')tone(323,140,.18,.32,0,'triangle')
 if(kind==='win')[392,494,587,784,988].forEach((a,i)=>tone(a,a,.43,.38,i*.095))
}
function retry(){clearTimeout(timer);if(last){caption.hidden=false;caption.title=lang==='pl'?'Ponów':'Retry';caption.innerHTML='<b>↻</b> '+(lines?.[lang+'-'+last]?.caption||last)}}
export function stopVoice(){clearTimeout(timer);voice.pause();playing=false;last='';caption.hidden=true}
export function say(name,language){
 stopVoice();last=name;lang=language
 const key=lang+'-'+name,sub=lines?.[key]
 caption.hidden=false;caption.title=lang==='pl'?'Odtwórz ponownie':'Replay'
 caption.innerHTML='<b>▷ Edek</b> '+(sub?.caption||'')
 timer=setTimeout(()=>{if(!paused)caption.hidden=true},Math.max(1800,1000*(sub?.seconds||2)+420))
 voice.src='./voice/'+key+'.mp3'
 voice.onerror=retry
 if(!paused)voice.play().catch(retry)
}
export function translate(l){if(last&&!caption.hidden)say(last,l);else stopVoice()}
caption.onclick=()=>{audio();if(last)say(last,lang)}

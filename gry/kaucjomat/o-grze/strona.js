(()=>{
const el=id=>document.getElementById(id)
const video=el('video'), watch=el('watch'),chapters=[...document.querySelectorAll('[data-time]')]
if(location.protocol==='file:'){
 document.querySelectorAll('.brand').forEach(a=>{a.href='../index.html';a.setAttribute('aria-label','Edek Kids • menu gry')})
 const t=video.querySelector('track')
 t.src='data:text/vtt;charset=utf-8,'+encodeURIComponent(el('subtitles').textContent.trim()+'\n')
}
function play(at){
 const ready=()=>{if(at!=null)video.currentTime=at}
 if(video.readyState)ready()
 else video.addEventListener('loadedmetadata',ready,{once:true})
 video.play().catch(()=>watch.hidden=false)
}
watch.onclick=()=>play()
video.addEventListener('play',()=>watch.hidden=true)
video.addEventListener('ended',()=>watch.hidden=false)
video.addEventListener('timeupdate',()=>{
 const i=chapters.reduce((n,b,j)=>video.currentTime>=Number(b.dataset.time)-.05?j:n,0)
 chapters.forEach((b,j)=>b.toggleAttribute('aria-current',i===j))
})
chapters.forEach(b=>b.onclick=()=>{
 play(Number(b.dataset.time))
 const r=video.getBoundingClientRect()
 if(r.top<0||r.bottom>innerHeight)video.scrollIntoView({block:'center'})
})
const dlg=el('zoom'),shots=[...document.querySelectorAll('#shots button')]
let index=0,fromX=0
function show(i){
 index=(i+shots.length)%shots.length
 const b=shots[index]
 el('frame').src=b.dataset.img+'.webp'
 el('frame').alt=b.firstChild.alt
 el('desc').textContent=(index+1)+' / '+shots.length+' · '+b.firstChild.alt
 if(!dlg.open){video.pause();dlg.showModal()}
}
shots.forEach((b,i)=>b.onclick=()=>show(i))
el('prev').onclick=()=>show(index-1)
el('nextShot').onclick=()=>show(index+1)
dlg.onkeydown=e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)}
el('dismiss').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
dlg.ontouchstart=e=>fromX=e.touches[0].clientX
dlg.ontouchend=e=>{
 const shift=e.changedTouches[0].clientX-fromX
 if(Math.abs(shift)>50)show(index+(shift<0?1:-1))
}
})()
(()=>{
 const wrap=document.getElementById('gitara-edka')
 if(!wrap)return
 const v=wrap.querySelector('video'),button=wrap.querySelector('.ge-song')
 function sync(){
  const on=!v.muted&&!v.paused
  button.setAttribute('aria-pressed',String(on))
  button.setAttribute('aria-label',on?'Wycisz / Mute':'Posłuchaj / Listen')
  button.querySelector('[data-l=pl]').textContent=on?'Wycisz':'Posłuchaj'
  button.querySelector('[data-l=en]').textContent=on?'Mute':'Listen'
 }
 button.onclick=()=>{
  if(v.paused)wrap.querySelector('.stop').click()
  v.muted=!v.muted
  if(!v.muted)v.play().catch(()=>{v.muted=true;sync()})
  sync()
 }
 v.addEventListener('pause',()=>{v.muted=true;sync()})
 v.addEventListener('playing',sync)
 sync()
})()

;(()=>{
 const btn=document.getElementById('ge-concert'),film=document.getElementById('ge-film')
 if(!btn||!film)return
 const video=film.querySelector('video')
 btn.onclick=()=>{
  document.querySelector('#gitara-edka video').pause()
  if(!video.getAttribute('src'))video.src='/gry/gitara-edka/gameplay.mp4'
  film.showModal()
  video.currentTime=0
  video.play().catch(()=>{})
 }
 film.querySelector('button').onclick=()=>film.close()
 film.addEventListener('close',()=>{video.pause();btn.focus({preventScroll:true})})
})()

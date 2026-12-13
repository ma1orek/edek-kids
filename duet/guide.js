(()=>{
 const html=document.documentElement
 function links(){
  for(const a of document.querySelectorAll('a[href^="../"],a[data-launch]')){
   a.dataset.launch='1'
   a.href='../?lang='+html.lang
  }
  for(const t of document.querySelectorAll('track')) t.track.mode=t.srclang===html.lang?'showing':'disabled'
 }
 new MutationObserver(links).observe(html,{attributes:true,attributeFilter:['lang']})
 addEventListener('DOMContentLoaded',links)
})()

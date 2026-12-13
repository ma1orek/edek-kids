(()=>{
 const doc=document.documentElement
 function choose(){
  let pref
  try{pref=localStorage.getItem('edek.lang')}catch{}
  return [new URLSearchParams(location.search).get('lang'),pref].find(v=>v==='pl'||v==='en')||(/^pl\b/i.test(navigator.language)?'pl':'en')
 }
 const lang=choose()
 doc.lang=lang
 addEventListener('DOMContentLoaded',()=>{
  const locale=document.getElementById('locale')
  function sync(){
   const pl=doc.lang==='pl'
   locale.textContent=pl?'EN':'PL'
   locale.setAttribute('aria-label',pl?'English':'Polski')
   const section=location.pathname.split('/')[3]
   const labels={pomoc:['Sterowanie','Controls'],prywatnosc:['Dane w grze','Privacy'],prezentacja:['Jak grać?','How to play']}
   document.title='Mayhem Dash • '+labels[section][pl?0:1]+' | Edek Kids'
   for(const a of document.querySelectorAll('a[href]')){
    if(a.getAttribute('href').startsWith('#'))continue
    const u=new URL(a.href)
    if(u.origin===location.origin){u.searchParams.set('lang',doc.lang);a.href=u.href}
   }
   const video=document.querySelector('#film video')
   if(video)for(const track of video.textTracks)track.mode=track.language===doc.lang?'showing':'disabled'
  }
  doc.lang=lang
  sync()
  locale.onclick=()=>{
   doc.lang=doc.lang==='pl'?'en':'pl'
   try{localStorage.setItem('edek.lang',doc.lang)}catch{}
   const u=new URL(location);u.searchParams.set('lang',doc.lang);history.replaceState(null,'',u)
   sync()
  }
 })
})()

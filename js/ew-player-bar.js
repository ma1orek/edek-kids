(()=>{
 const bar=document.querySelector('.ew-player-bar')
 if(!bar)return
 const links=bar.querySelectorAll('a'),icon=bar.querySelector('img')
 const update=()=>{
  const pl=document.documentElement.lang==='pl'
  const t=(p,e)=>pl?p:e
  let profile,member=false
  try{
   profile=JSON.parse(localStorage.getItem('edek.profile.v1'))
   member=!!profile?.pid&&localStorage.getItem('ew.account.active')==='1'
  }catch{}
  const i=profile?.avatar
  icon.src='/profil/av/'+(Number.isInteger(i)&&i>=0&&i<848?Math.floor(i/8):0)+'.webp'
  bar.querySelector('b').textContent=member?t('Twój EDEK World','Your EDEK World'):t('Dołącz do EDEK World','Join EDEK World')
  bar.querySelector('.ew-player-msg').textContent=member?t('Wróć do swojej ekipy i zagrajcie jeszcze raz!','Get your crew together for a rematch!'):t('Zachowaj wyniki i graj ze swoją ekipą.','Keep your scores and play with your crew.')
  links[0].textContent=member?t('Mój Edek','My Edek'):t('Załóż konto','Create account')
  links[1].textContent=member?t('Moja ekipa','My crew'):t('Zaloguj się','Sign in')
  const base='/profil/?lang='+t('pl','en')
  links[0].href=base+(member?'':'#register')
  links[1].href=base+(member?'#crew':'#login')
 }
 new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 window.addEventListener('pageshow',update)
 window.addEventListener('storage',e=>{if(['edek.profile.v1','ew.account.active'].includes(e.key))update()})
 update()
})()

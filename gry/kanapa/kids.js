// Hooks used only on the Edek Kids website. No requests outside the shared score service.
(()=>{
 const el=id=>document.getElementById(id)
 const query=new URLSearchParams(location.search)
 const url=dest=>dest+'?lang='+document.documentElement.lang
 const sync=()=>{
   const en=document.documentElement.lang==='en'
   el('brand').href=url('/gry/')
   el('brand').title=en?'All games':'Wszystkie gry'
   el('brand').ariaLabel=el('brand').title
   el('trophy').hidden=el('home').hidden||!window.EKBoard
   el('trophy').title=en?'Leaderboard':'Ranking'
   el('trophy').ariaLabel=el('trophy').title
 }
 new MutationObserver(sync).observe(el('home'),{attributes:true,attributeFilter:['hidden']})
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 new MutationObserver(()=>{
   const panel=el('panel')
   if(panel.dataset.screen!=='help'||panel.querySelector('.webGuide')||!panel.childElementCount)return
   const a=document.createElement('a')
   a.href=url('prezentacja/')
   a.className='webGuide'
   a.textContent=document.documentElement.lang==='en'?'Watch gameplay and practise turns':'Zobacz film i poćwicz skręcanie'
   panel.insertBefore(a,panel.lastElementChild)
 }).observe(el('panel'),{childList:true})
 sync()
 if(query.has('ranking'))window.EKBoard?.show('kanapa')
 else if(query.get('gracze')==='2')el('duo').click()
})()

(()=>{
 const valid=x=>x==='en'||x==='pl'
 let lang=new URLSearchParams(location.search).get('lang')
 try{if(valid(lang))localStorage.setItem('edek.lang',lang);else lang=localStorage.getItem('edek.lang')}catch{}
 if(!valid(lang))lang=navigator.language.startsWith('pl')?'pl':'en'
 document.documentElement.lang=lang
 window.ewLanguage=lang
})()

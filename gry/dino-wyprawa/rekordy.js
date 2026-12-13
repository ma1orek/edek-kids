// Edek Kids in the browser. The shared script currently handles Turbo Wózek only.
// Let a hosting app supply its own EdekWorld when one is already present.
(() => {
 if (window.EdekWorld) return
 const key='edek.dino.top.v1',slug='dino-wyprawa'
 let running=false,last=null,saved=true,rows=[]
 const valid=x=>Number.isSafeInteger(x)&&x>=0&&x<=36
 const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}}
 const old=read(key,[])
 if(Array.isArray(old))rows=old.filter(valid).sort((a,b)=>b-a).slice(0,10)
 const dialog=document.createElement('dialog')
 dialog.id='dinoResults'
 dialog.setAttribute('aria-labelledby','dinoTitle')
 const css=document.createElement('style')
 css.textContent='#dinoResults{color:var(--ink);background:var(--paper);width:min(94vw,465px);max-height:90dvh;padding:24px;border-radius:26px;border:2px solid white;box-shadow:0 6px #b6a97b;overflow:auto;touch-action:pan-y;text-align:center}#dinoResults::backdrop{background:#031f1add}#dinoResults h2{font:900 1.65rem Nunito;margin:5px 0 14px}#dinoResults p{margin:10px 0;font-weight:700}#dinoResults ol{display:grid;grid-template-columns:1fr 1fr;gap:6px;list-style-position:inside;margin:16px 0;padding:0}#dinoResults li{border-radius:11px;background:#e6efd3;padding:6px}#dinoResults li:first-child{background:#ffe485}#dinoResults textarea{width:100%;user-select:text;-webkit-user-select:text;font:700 16px Nunito;border-radius:12px;padding:10px;resize:none}#dinoResults a{font-size:14px;text-decoration:underline}#dinoResults .gold{margin-top:6px}'
 document.head.append(css)
 document.body.append(dialog)
 dialog.addEventListener('keydown',e=>e.stopPropagation())
 const emit=(type,detail)=>window.dispatchEvent(new CustomEvent('edek:'+type,{detail}))
 function show(title,body){
  dialog.innerHTML=(window.ewLanguage==="en"?"<div class=\"tag\">Dino Expedition</div><h2 id=\"dinoTitle\">":"<div class=\"tag\">Dino Wyprawa</div><h2 id=\"dinoTitle\">")+title+'</h2>'+body+(window.ewLanguage==="en"?"<form method=\"dialog\"><button class=\"gold\" autofocus>Resume</button></form><a href=\"./pomoc/\">How to play</a><a href=\"./prywatnosc/\">Privacy</a>":"<form method=\"dialog\"><button class=\"gold\" autofocus>Wróć do gry</button></form><a href=\"./pomoc/\">Jak grać?</a><a href=\"./prywatnosc/\">Prywatność</a>")
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
 }
 window.EdekWorld={
  start(){running=true;last=null;emit('start',{slug})},
  finish(result){
   if(!running||!valid(result?.score))return
   running=false
   last={slug,score:result.score,detail:String(result.detail||'')}
   if(last.score>0){
    rows=[...rows,last.score].sort((a,b)=>b-a).slice(0,10)
    try{localStorage.setItem(key,JSON.stringify(rows))}catch{saved=false}
   }
   emit('finish',{...last})
  },
  open(){
   const data=read('edek.dino.v1',{})
   const total=Array.isArray(data.ids)?Math.min(36,data.ids.length):0
   const record=Math.max(valid(data.best)?data.best:0,rows[0]||0)
   show((window.ewLanguage==="en"?"Profile & ranks":"Profil i ranking"),(window.ewLanguage==="en"?"<p>Your field guide <b>":"<p>Twój atlas <b>")+total+(window.ewLanguage==="en"?" / 36</b> · Best <b>":" / 36</b> · Rekord <b>")+record+(window.ewLanguage==="en"?"</b></p><p>Best trips ":"</b></p><p>Najlepsze wyprawy ")+(saved?(window.ewLanguage==="en"?"on this device":"na tym urządzeniu"):(window.ewLanguage==="en"?"this session":"w tej sesji"))+'</p>'+(rows.length?'<ol>'+rows.map(n=>'<li>'+n+' / 36</li>').join('')+'</ol>':(window.ewLanguage==="en"?"<p>Take a photo and choose “Results” in the pause menu to save your score.</p>":"<p>Zrób zdjęcie i wybierz „Podsumowanie” w pauzie, aby zapisać wynik.</p>")))
  },
  async share(){
   if(!last)return
   const url='https://edek.kids/gry/dino-wyprawa/',title=(window.ewLanguage==="en"?"Dino Expedition | Edek Kids":"Dino Wyprawa | Edek Kids"),text=(window.ewLanguage==="en"?"My expedition with Edek! Species photographed • ":"Moja wyprawa z Edkiem! Gatunki na zdjęciach • ")+last.score+(window.ewLanguage==="en"?" of 36.":" z 36.")
   if(navigator.share){try{await navigator.share({title,text,url});return}catch(e){if(e.name==='AbortError')return}}
   const value=text+' '+url
   show((window.ewLanguage==="en"?"Your score":"Twój wynik"),(window.ewLanguage==="en"?"<textarea rows=\"3\" readonly aria-label=\"Score and link\"></textarea><button class=\"green\" type=\"button\">Copy score and link</button><p role=\"status\"></p>":"<textarea rows=\"3\" readonly aria-label=\"Wynik i link\"></textarea><button class=\"green\" type=\"button\">Kopiuj wynik i link</button><p role=\"status\"></p>"))
   const field=dialog.querySelector('textarea')
   field.value=value
   dialog.querySelector('.green').onclick=async()=>{
    const hint=dialog.querySelector('[role=status]')
    try{await navigator.clipboard.writeText(value);hint.textContent=(window.ewLanguage==="en"?"Copied!":"Skopiowano!")}catch{field.focus();field.select();hint.textContent=(window.ewLanguage==="en"?"Copy the selected text.":"Skopiuj zaznaczony tekst.")}
   }
  }
 }
})()

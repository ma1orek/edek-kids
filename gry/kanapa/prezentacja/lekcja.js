(()=>{
 const q=s=>document.querySelector(s),stage=q('.flat'),piece=q('.carry'),item=q('.carry img'),play=q('#lift')
 const names=[['Kanapa','Sofa'],['Wanna','Bathtub'],['Lodówka','Fridge'],['Pianino','Piano'],['Pralka','Washer']]
 const left=q('.turn'),right=q('.turn:last-child')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let index=0,angle=0,won=false,busy=false,message=['','']
 const text=(pl,en)=>document.documentElement.lang==='en'?en:pl
 function localize(){
   const lang=document.documentElement.lang
   document.title=text('Wnosimy razem! • Jak grać?','Carry Crew! • How to play')+' | Edek Kids'
   for(let a of document.querySelectorAll('a[href^="/"]')){
     const url=new URL(a.href);url.searchParams.set('lang',lang);a.href=url.pathname+url.search
   }
   for(let img of document.querySelectorAll('.step img'))img.alt=img.dataset[lang]
   item.alt=text(...names[index])
   q('#result').textContent=text(...message)
   play.textContent=won?(index===4?text('Jeszcze raz','Play again'):text('Dalej','Next')):text('Wnosimy!','Go!')
 }
 function say(pl,en){message=[pl,en];localize()}
 function aligned(){return (angle+90*index)%180!==0 && angle%90===0}
 function rotate(n){
   if(busy||won)return
   angle+=n*30
   item.style.transform='rotate('+angle+'deg)'
   stage.classList.toggle('ready',aligned())
   if(aligned())say('Pasuje! Teraz spróbuj przejść.','It fits! Now try moving through.')
   else say('Jeszcze trochę…','Keep turning…')
 }
 function reset(){
   piece.getAnimations().forEach(a=>a.cancel())
   won=busy=false
   left.disabled=right.disabled=false
   angle=(index%2)*90
   stage.classList.toggle('across',!!(index%2))
   stage.classList.remove('ready')
   item.src='../item'+index+'.webp'
   item.style.transform='rotate('+angle+'deg)'
   q('.count').textContent=(index+1)+' / 5'
   say('','')
 }
 function move(){
   if(busy)return
   if(won){index=(index+1)%5;reset();return}
   const across=!!(index%2),pass=aligned()
   const travel=across?'left':'top',from=across?'25%':'75%',to=across?'76%':'23%'
   busy=true
   if(!pass)say('Za szeroko. Obróć ładunek strzałką.','Too wide. Tap an arrow to turn the load.')
   const frames=pass?[from,to]:[from,across?'35%':'65%',from]
   const anim=piece.animate({[travel]:frames},{duration:reduced.matches?1:pass?770:380,easing:'ease-in-out',fill:'forwards'})
   anim.onfinish=()=>{
     busy=false
     if(!pass){anim.cancel();return}
     won=true;left.disabled=right.disabled=true
     if(index===4)say('Cała piątka na miejscu! Zagraj teraz z Edkiem.','All five delivered! Time to play with Edek.')
     else say('Na dywanie! Spróbuj z kolejnym ładunkiem.','On the rug! Try the next load.')
   }
 }
 left.onclick=()=>rotate(-1)
 right.onclick=()=>rotate(1)
 play.onclick=move
 q('.wheel').onkeydown=event=>{
   if(['ArrowRight','ArrowLeft'].includes(event.key)){
     event.preventDefault();rotate(event.key==='ArrowRight'?1:-1)
   }
 }
 let lang=new URLSearchParams(location.search).get('lang')
 if(!['pl','en'].includes(lang))try{lang=localStorage.getItem('edek.lang')}catch{}
 if(!['pl','en'].includes(lang)&&!navigator.language.startsWith('pl')&&document.documentElement.lang!=='en')q('#locale').click()
 new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 reset()
})()

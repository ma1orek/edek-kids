// Warstwa strony Edek Kids. Turbo Wózek prowadzi dwa niezależne profile
// gości i sam wysyła wyniki na mecie, także w trybie gry na zmianę.
(() => {
 if(window.EdekWorld)return
 const $=id=>document.getElementById(id)
 let running=false,last=null
 const slug='turbo-wozek'
 const emit=(type,detail)=>window.dispatchEvent(new CustomEvent('edek:'+type,{detail}))
 window.EdekWorld={
  embeddedBoard:true,
  start(){
   running=true;last=null
   emit('start',{slug})
  },
  finish(result){
   if(!running||!Number.isSafeInteger(result?.score)||result.score<0)return
   running=false
   last={slug,score:result.score,detail:String(result.detail||'')}
   emit('finish',{...last})
  },
  open(tab){
   if(!$('leaderboard')?.hidden)return
   if(tab==='profile')$('whoAmI')?.click()
   else $('board')?.click()
  },
  async share(){
   if(!last||!$('makeCode'))return
   $('makeCode').click()
   const trace=$('myCode')?.dataset.challenge
   if(!trace||!navigator.share)return
   const url=location.origin+location.pathname+trace
   try{
    await navigator.share({title:'Turbo Wózek | Edek Kids',text:'Pobij '+$('myPoints').textContent+' w Turbo Wózku!',url})
   }catch{/* Paragon nadal pozwala skopiować link ręcznie. */}
  }
 }
})()

(() => {
 const grid=document.getElementById('home-games-list')
 const button=document.querySelector('#gry .games-more')
 if(!grid||!button)return
 const games=Array.from(grid.children)
 // ew-discover.js already arranged the original grid before pagination.
 const step=6
 if(games.length<=step)return
 let shown=step
 function render(){
  games.forEach((card,i)=>{card.hidden=i>=shown})
  button.setAttribute('aria-expanded',String(shown>step))
  button.classList.toggle('all-games',shown>=games.length)
 }
 function openTarget(){
  const target=document.getElementById(location.hash.slice(1))?.closest('.game-tile')
  const index=games.indexOf(target)
  if(index<shown)return
  shown=Math.min(games.length,Math.ceil((index+1)/step)*step)
  render()
  target.scrollIntoView({block:'start',behavior:'instant'})
 }
 button.onclick=()=>{
  const first=shown
  const collapse=first>=games.length
  shown=collapse?step:Math.min(games.length,first+step)
  render()
  if(!collapse){
   const tile=games[first]
   tile.querySelector('.game-start')?.focus({preventScroll:true,focusVisible:false})
   tile.scrollIntoView({block:'nearest'})
  }else{
   button.focus({preventScroll:true})
   button.scrollIntoView({block:'nearest'})
  }
 }
 render()
 button.hidden=false
 openTarget()
 window.addEventListener('hashchange',openTarget)
})()

(()=>{
 const el=q=>document.querySelector(q),en=document.documentElement.lang==='en'
 el('#ranking').ariaLabel=en?'Leaderboard':'Ranking'
 el('#exit').href='/gry/?lang='+(en?'en':'pl')+'#we-dwoje'
 if(!en)return
 const cup=document.body.dataset.game==='0'
 document.title=(cup?'Turbo Goal':'Colour Rush')+' | Edek Kids'
 el('h1').innerHTML=cup?'Turbo <b>Goal!</b>':'Colour <b>Rush!</b>'
 el('#load div').childNodes[1].nodeValue='Loading…'
 el('#cpu small').textContent='Level'
 el('#cpu').ariaLabel='Difficulty'
 el('#solo').lastChild.textContent='Vs computer'
 el('#start').lastChild.textContent='Two players'
 el('#pause').ariaLabel='Pause'
 document.querySelectorAll('[data-cpu]').forEach((a,i)=>a.textContent=['Easy','Normal','Hard'][i])
 document.querySelectorAll('.ctrl').forEach((a,i)=>{
   a.querySelector('.pad').ariaLabel='Move player '+(i+1)
   a.querySelector('.boost').ariaLabel='Dash player '+(i+1)
 })
})()

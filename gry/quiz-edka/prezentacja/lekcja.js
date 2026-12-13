(()=>{
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 // Pytania z banku gry: [kategoria PL, kategoria EN, [pytanie, dobra, zła, zła, zła] PL, to samo EN]
 const bank=[
  ['Kosmos','Space',['Którą planetę nazywamy Czerwoną Planetą?','Mars','Jowisz','Saturn','Ziemia'],['Which planet is nicknamed the Red Planet?','Mars','Jupiter','Saturn','Earth']],
  ['Przyroda','Nature',['Co wyrasta z żołędzia?','Dąb','Sosna','Grusza','Brzoza'],['What grows from an acorn?','Oak','Pine','Pear tree','Birch']],
  ['Sztuka','Arts',['Który instrument ma czarne i białe klawisze?','Fortepian','Bęben','Trąbka','Skrzypce'],['Which instrument has black and white keys?','Grand piano','Drum','Trumpet','Violin']],
  ['Świat','World',['Który ocean jest największy?','Spokojny','Atlantycki','Indyjski','Arktyczny'],['Which ocean is largest?','Pacific','Atlantic','Indian','Arctic']],
  ['Liczby','Numbers',['Ile boków ma trójkąt?','3','4','5','6'],['How many sides does a triangle have?','3','4','5','6']],
  ['Czas','Time',['Ile miesięcy ma rok?','12','10','7','24'],['How many months are in a year?','12','10','7','24']],
  ['Nauka','Science',['Który przedmiot przyciągnie magnes?','Żelazny gwóźdź','Liść','Drewniany klocek','Gumka'],['Which object will a magnet attract?','Iron nail','Leaf','Wooden block','Eraser']],
  ['Sport','Sports',['Do jakiego celu rzuca się piłkę w koszykówce?','Kosz','Dołek','Bramka','Tarcza'],['What do you aim for in basketball?','Hoop','Hole','Goal','Target board']]
 ]
 const ladder=[50,80,120,160,220]
 const options=all('.option'),scan=q('#scan'),onward=q('#onward'),board=q('.board')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const shuffle=a=>{a=[...a];for(let j=a.length-1;j>0;j--){const i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 let marks=[],deck,t,order,picked,cut,sum,run,top,good,scanLeft,done,message=['','']
 const lang=()=>document.documentElement.lang==='en'?'en':'pl'
 const text=(pl,en)=>lang()==='en'?en:pl
 function start(){
  deck=shuffle(bank).slice(0,ladder.length)
  t=0;sum=0;marks=[];run=0;top=0;good=0;scanLeft=true;done=false
  ask()
 }
 function ask(){
  order=shuffle([0,1,2,3]);picked=-1;cut=-1;message=['','']
  draw()
 }
 function draw(){
  const item=deck[t],data=item[lang()==='en'?3:2]
  q('.count').textContent=done?ladder.length+' / '+ladder.length:(t+1)+' / '+ladder.length
  q('.run b').textContent='×'+run
  q('.sum b').textContent=sum
  q('.topic').innerHTML=''
  q('.topic').append(text(item[0],item[1]),Object.assign(document.createElement('b'),{textContent:'+'+ladder[t]}))
  q('#ask').textContent=done?text('Koniec treningu!','Practice complete!'):data[0]
  all('.ladder span').forEach((s,i)=>{s.className=i in marks?(marks[i]?'won':'miss'):i===t?'now':''})
  board.classList.toggle('over',done)
  options.forEach((b,i)=>{
   b.querySelector('span').textContent=data[1+order[i]]
   const right=order[i]===0
   b.className='option'+(picked<0?(i===cut?' dim':''):right?' right':i===picked?' wrong':' dim')
   b.disabled=picked>=0||i===cut||done
  })
  scan.disabled=!scanLeft||picked>=0||done
  scan.querySelector('span[lang=pl]').textContent=scanLeft?'Skan Edka':'Skan zużyty'
  scan.querySelector('span[lang=en]').textContent=scanLeft?'Edek Scan':'Scan used'
  onward.hidden=picked<0&&!done
  onward.querySelector('span[lang=pl]').textContent=done?'Jeszcze raz':t===ladder.length-1?'Wynik':'Dalej'
  onward.querySelector('span[lang=en]').textContent=done?'Play again':t===ladder.length-1?'Results':'Next'
  q('#result').textContent=text(...message)
 }
 function choose(i){
  if(picked>=0||done||i===cut)return
  picked=i
  const item=deck[t],hit=order[i]===0
  marks[t]=hit
  if(hit){
   good++;run++;top=Math.max(top,run)
   const bonus=Math.min(60,(run-1)*20),gain=ladder[t]+bonus
   sum+=gain
   message=bonus?['Brawo! +'+gain+' pkt, w tym +'+bonus+' za serię.','Great! +'+gain+' pts, incl. +'+bonus+' streak bonus.']:['Brawo! +'+gain+' pkt.','Great! +'+gain+' pts.']
   if(!reduced.matches)q('.sum').animate([{transform:'scale(1)'},{transform:'scale(1.14)'},{transform:'scale(1)'}],{duration:320})
  }else{
   run=0
   message=['Tym razem nie. Dobra odpowiedź: '+item[2][1]+'. Seria zaczyna się od nowa.','Not this time. The answer is '+item[3][1]+'. Your streak starts again.']
  }
  draw()
  onward.focus({preventScroll:true})
 }
 function useScan(){
  if(!scanLeft||picked>=0||done)return
  scanLeft=false
  cut=shuffle([0,1,2,3].filter(i=>order[i]!==0))[0]
  message=['Skan Edka skreślił jedną złą odpowiedź.','Edek Scan ruled out one wrong answer.']
  draw()
 }
 function proceed(){
  if(done){start();return}
  if(picked<0)return
  if(t===ladder.length-1){
   done=true;sum+=20
   message=[
    'Wynik: '+sum+' pkt ('+good+'/'+ladder.length+' trafień, najdłuższa seria ×'+top+', w tym +20 za finał). W grze czeka osiem pytań!',
    'Score: '+sum+' pts ('+good+'/'+ladder.length+' correct, best streak ×'+top+', incl. +20 for finishing). The real game has eight questions!'
   ]
   picked=-1;draw();return
  }
  t++;ask()
 }
 options.forEach((b,i)=>b.onclick=()=>choose(i))
 scan.onclick=useScan
 onward.onclick=proceed
 q('.toy').addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  const k=e.key.toLowerCase(),i='abcd'.indexOf(k)
  const n=i>=0?i:/^[1-4]$/.test(k)?+k-1:-1
  if(n>=0&&picked<0&&!done){e.preventDefault();choose(n)}
 })
 function localize(){
  const l=lang()
  document.title=text('Wielki quiz Edka • Jak grać?','Edek’s Big Quiz • How to play')+' | Edek Kids'
  for(const a of document.querySelectorAll('a[href^="/"]')){
   const url=new URL(a.href);url.searchParams.set('lang',l);a.href=url.pathname+url.search+url.hash
  }
  for(const img of document.querySelectorAll('.step img'))img.alt=img.dataset[l]
  draw()
 }
 let saved=new URLSearchParams(location.search).get('lang')
 if(!['pl','en'].includes(saved))try{saved=localStorage.getItem('edek.lang')}catch{}
 if(!['pl','en'].includes(saved)&&!navigator.language.startsWith('pl')&&document.documentElement.lang!=='en')q('#locale').click()
 new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 start()
 localize()
})()

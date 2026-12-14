// Hand-drawn symbols. Separate gradient IDs keep multiple copies independent.
let counter=0
const path=(d,c,edge='',w=2)=>'<path d="'+d+'" fill="'+c+'" '+(edge?'stroke="'+edge+'" stroke-width="'+w+'"':'')+'/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const navy='#07263d',snow='#fffbea'
const tones=[['#ffdc51','#ff7917','#eb340f'],['#fffda0','#ffcf12','#ff9425'],['#a8feff','#00cfff','#266dfe'],['#fff8a0','#ffb611','#f15308'],['#6ceaff','#3777ff','#361ad0'],['#ffc0df','#ff609c','#bb2471']]
export function art(name){
 let id='sea'+(++counter),defs='',s=''
 function shine(a,b,c){
  const n=id+'g'+defs.length
  defs+='<linearGradient id="'+n+'" x1="30%" y1="0%" x2="62%" y2="100%"><stop stop-color="'+a+'"/><stop offset="52%" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>'
  return 'url(#'+n+')'
 }
 const gold=shine('#ffffcd','#ffdd55','#f98a22'),sea=shine('#eeffff','#5aefff','#0487d2')
 const stroke=(d,c,w=2)=>path(d,'none',c,w)
 const shineDot=(x,y)=>path('M'+x+' '+y+'l1.5 4 4 1.5-4 1.4-1.5 4-1.6-4-4-1.4 4-1.5z',snow)
 if(typeof name==='number'){
  let k=name,fill=shine(...tones[k]),rim=['#a7210e','#aa5c00','#09447a','#af340c','#16247e','#86204c'][k]
  const body=['M11 33Q17 16 34 15Q52 14 61 32Q53 49 32 48Q19 47 11 33Z','M11 33Q20 9 37 10Q51 11 61 32Q50 56 34 54Q19 52 11 33Z','M11 33Q34 10 61 31Q39 53 11 33Z','M17 33Q23 13 40 14Q56 17 61 34Q53 49 36 48Q24 47 17 33Z','M12 32Q21 12 38 11Q53 13 61 31Q54 51 35 51Q19 48 12 32Z','M14 32Q27 12 37 15Q49 15 61 33Q49 49 34 47Q21 44 14 32Z'][k]
  defs+='<clipPath id="'+id+'"><path d="'+body+'"/></clipPath>'
  s+=path(k===3?'M24 32Q10 10 2 14Q11 30 1 36Q10 35 4 55Q17 51 24 32Z':k===5?'M24 28L15 3Q44 8 45 21L44 46Q32 61 14 62L27 37L4 44L9 32L4 19Z':'M18 28Q10 18 2 20Q7 32 2 46Q11 44 19 36L24 40L16 49Q32 57 39 44L42 18Q38 6 16 11L23 22Z',k===4?gold:fill,rim)
  s+=path(body,fill,rim,2.4)+'<g clip-path="url(#'+id+')">'
  if(k===0)for(let [x,w] of [[17,4],[32,8],[48,6]]){
   const line='M'+x+' 11q-9 13-1 24t-4 17'
   s+=stroke(line,navy,w+4)+stroke(line,snow,w)
  }
  if(k===1)s+=stroke('M24 10L18 51M55 8L44 55',navy,8)+stroke('M40 8L28 56',snow,10)
  if(k===2)s+=path('M10 31H45L29 48H9Z','#ff3058')+stroke('M10 32Q34 34 60 28','#b0fffe',4)
  if(k===3)s+=path('M17 36Q29 19 40 14L34 7L55 7L36 42Z','#ff702777')+path('M20 40Q41 48 61 36L59 54H20Z','#ffffc4')
  if(k===4)s+=path('M10 38Q30 42 46 27Q50 17 60 24L44 7Q28 21 9 13Z',navy)+path('M20 28Q33 20 39 25Q40 30 20 28','#4376ff')
  if(k===5)s+=stroke('M39 10L30 48M22 18L15 46M51 18L42 51',snow,6)
  s+=stroke('M24 22Q32 16 42 19','#ffffff7f',3)+'</g>'+path('M38 34Q31 34 26 42Q37 45 40 37',fill,rim,1.3)
  s+=dot(51,29,5,snow)+dot(51.5,29.3,3.8,navy)+dot(52.6,27.7,1.42,'white')+stroke('M54 36Q57 37 59 34',navy,1.6)
 }else if(['grass','rose','kelp'].includes(name)){
  const a=['grass','rose','kelp'].indexOf(name),fill=shine(...[['#f2ff91','#89ee42','#109f70'],['#fff19c','#ff8353','#da2353'],['#87ffff','#26c3fc','#165bcf']][a])
  const rim=['#075d59','#9d2746','#133a98'][a]
  for(let i of [0,4,1,3,2]){
   s+='<g transform="rotate('+((i-2)*21)+' 32 53) scale(1 '+(1-Math.abs(i-2)*.103)+') translate(0 '+(Math.abs(i-2)*6)+')">'
   s+=path(['M32 54Q15 35 32 3Q43 30 32 54Z','M32 54Q9 23 30 4Q51 18 32 54Z','M32 54C13 30 43 23 25 4Q47 11 38 29Q27 42 32 54Z'][a],fill,rim)
   s+=stroke(a===2?'M32 42Q32 34 36 23':'M31 42Q28 26 31 16','#fffdd1b5',1.8)+'</g>'
  }
  s+=path('M11 57Q14 46 26 49Q33 42 44 50Q54 48 55 57Z',gold,'#7c5039')+dot(39,51,2,snow)
 }else if(name==='coral'){
  const d='M29 56V13M29 42Q9 41 9 23M29 30Q17 27 18 9M30 50Q53 48 55 27M42 45Q39 28 45 16'
  s+=stroke(d,'#a82657',11)+stroke(d,shine('#ffedac','#ff806f','#ee256a'),7)
  for(let [x,y] of [[29,13],[9,23],[18,9],[55,27],[45,16]])s+=dot(x,y,3,'#fffaaf')
 }else if(name==='spade'){
  s+=path('M17 26L38 44Q31 59 6 58Q4 36 17 26Z',shine('#fff','#bde3ed','#439eb9'),navy,2.4)
  s+=stroke('M24 40L48 14',navy,10)+stroke('M24 40L48 14',gold,6)+path('M38 15L46 6L59 17L51 26L44 24Z',gold,navy,2.3)+stroke('M45 14L52 20',navy,4)
 }else if(name==='mask'){
  s+=stroke('M54 8V40Q54 57 34 54L28 52',navy,8)+stroke('M54 8V40Q54 57 34 54L28 52',sea,4)
  s+=path('M4 23Q5 16 16 16H42Q50 16 50 24V35Q50 44 39 44L34 43L27 37L22 43L15 44Q4 44 4 35Z',sea,navy,5)+stroke('M12 31L19 23M19 31L25 25M36 31L42 24',snow,3)+stroke('M54 6V12','#ff5533',8)
 }else if(name==='sonar'){
  s+=dot(32,32,28,navy)+dot(32,32,25,shine('#14878a','#09455b','#011f3c'))+path('M32 32L32 7Q46 8 53 18Z','#81ffbd80')+stroke('M32 32L52 17','#91ffdd',2.5)
  for(let r of [12,22])s+=stroke('M32 '+(32-r)+'a'+r+' '+r+' 0 1 1 -0.01 0','#9affef',1.6)
  s+=dot(32,32,5,gold)+dot(22,18,3,snow)+dot(49,33,3,snow)
 }else if(name==='shell'){
  s+=path('M32 54Q2 41 5 27Q1 15 15 16Q17 5 27 11Q32 3 39 10Q52 6 51 18Q66 17 58 34Q48 48 32 54Z',gold,'#ab5526')
  s+=stroke('M15 20Q24 40 32 48L27 15M39 15L32 48Q46 33 50 21','#e57326',2.7)+path('M14 43Q29 51 51 43Q33 67 14 43',gold,'#ba571f')
  s+=dot(32,39,11,shine('#ffffff','#ffefff','#f698c8'))+dot(29,35,3.6,'white')+shineDot(52,1)
 }else if(name==='oxygen'){
  for(let [x,y,r] of [[23,38,19],[48,16,11],[51,47,7]])s+=dot(x,y,r+1.6,'#adefff')+dot(x,y,r,sea)+dot(x-r*.35,y-r*.48,r*.23,'white')
 }else if(name==='book'){
  s+=path('M5 11Q16 7 32 14Q48 7 59 11V54Q43 52 32 57Q20 52 5 54Z',gold,navy)+path('M9 10Q22 6 32 13Q47 6 55 10V47Q42 45 32 51Q21 45 9 47Z',snow,'#b67b46')
  s+=stroke('M32 13V50M15 20L25 22M15 29L25 31M15 38L25 40','#d58234',2.6)+path('M37 29Q43 20 49 28L53 24V35L49 31Q42 38 37 29','#0196ba')
 }else if(name==='lock'){
  s+=stroke('M17 30V21Q17 4 32 4Q47 4 47 21V30',snow,7)+path('M9 25H55V56H9Z',gold,navy)+dot(32,39,5,navy)+stroke('M32 38V47',navy,4)
 }
 return '<svg class="art" viewBox="0 0 64 64" aria-hidden="true"><defs>'+defs+'</defs>'+s+'</svg>'
}

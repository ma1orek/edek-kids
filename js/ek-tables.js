(()=>{
'use strict'
const api=window.EKRound
if(!api)return
const games={
 'all':['Liga Edka','pkt',0],
 'robot-rush':['Mayhem Dash','pkt',2750],
 'farma-edka':['Farma Edka','pkt',12010,'farma?level=0&league=1'],
 'dziki-do-lasu':['Dziki do lasu!','dzików',22,'dziki'],
 'turbo-deska':['Turbo Deska','pkt',1300,'turbo'],
 'turbo-wozek':['Turbo Wózek','pkt',2350],
 'glebia':['Ocean Światła','pkt',3420],
 'dino-wyprawa':['Dino Wyprawa','gat.',8],
 'kaucjomat':['Król Kaucjomatów','pkt',1420],
 'mega-magnes':['Mega Magnes','pkt',3570],
 'gitara-edka':['Gitara Edka','pkt',1720],
 'misja-kosmos':['Misja Kosmos','m',24660],
 'odlot':['ODLOT','pkt',4200],
 'odlotowy-garaz':['Odlotowy Garaż','m',210],
 'kontra-ges':['Edek kontra Gęś','pkt',980],
 'podloga-to-lawa':['Podłoga to lawa','m',39],
 'kanapa':['Wnosimy razem!','pkt',1650],
 'fryzjer-edek':['Edek fryzjer','pkt',1200],
 'bar-mleczny':['Bar mleczny Edka','pkt',4640],
 'wyspy-przyjazni':['Wyspy Przyjaźni','pkt',2200],
 'turbo-gol':['Turbo Gol','pkt',2800],
 'kolorowy-szal':['Kolorowy Szał','pkt',1200],
 'mega-myjnia':['Mega Myjnia','pkt',1400],
 'na-rybach':['Edek na rybach','pkt',2000],
 'balonowe-sumo':['Balonowe sumo','pkt',2000],
 'rozmontuj-edka':['Edek w rozsypce','pkt',1500],
 'laboratorium':['Laboratorium Edka','pkt',1000],
 'edek-rush':['Edek Rush: Tower Defence','pkt',9700],
 'edek-stars':['Edek Stars','pkt',2800],
 'wodna-arena':['Wodna arena','pkt',3000],
 'pod-ziemia':['Edek pod ziemią','pkt',12000],
 'edek-geo':['EDEK Geo 2.0','pkt',21500],
 'noc-w-muzeum':["Noc w muzeum",'pkt',2250],
 'quiz-edka':["Wielki quiz Edka",'pkt',2000],
 'lody-gigant':["Lody Gigant",'pkt',2400],
 'uratuj-edka':["Uratuj Edka!",'pkt',990]
}
Object.assign(games,{"cymbergaj-edka":["Cymbergaj","gole",5],"dobranoc-edku":["Dobranoc Edku","gwiazdki",5],"domki-edka":["Domki Edka","gwiazdki",9],"edek-band":["EDEK Band","pkt",2100],"edek-kart":["EDEK Kart","pkt",6000],"edek-kurier":["Edek Kurier","pkt",1400],"edek-lampiony":["Szlak lampionów","pkt",2100],"edek-miasto":["EDEK Miasto","pkt",900],"edek-mowi":["Edek mówi","gwiazdki",12],"edek-na-linie":["Edek na linie","m",1400],"edek-parkour":["EDEK Parkour","pkt",2900],"edek-party":["EDEK Party","pkt",280],"edek-szczyt":["EDEK Szczyt","pkt",2400],"galaretkowe-edki":["Galaretkowe Edki","pkt",1200],"klocki-3d-edka":["Klocki 3D Edka","pkt",1050],"kto-tak-robi":["Kto tak robi?","pkt",18],"magiczna-kolorowanka":["Magiczna kolorowanka","pól",18],"magiczne-ksztalty":["Magiczne kształty","klocki",12],"minigolf":["Minigolf","pkt",2100],"mistrz-wiezy":["Mistrz Wieży","dm",130],"moje-zoo":["Moje Zoo","pkt",2100],"neon-drift":["NEON Drift","pkt",5000],"ogrodek-edka":["Ogródek Edka","pkt",1400],"piaskownica":["Piaskownica","pkt",300],"ping-pong-edka":["Ping-pong Edka","pkt",5],"pociag-donikad":["Pociąg donikąd","pkt",1300],"pociag-kolorow":["Pociąg kolorów","zabawki",20],"sciana-nadchodzi":["Ściana nadchodzi!","pkt",2750],"skarby-edka":["Skarby Edka","pkt",1500],"szachy-edka":["Szachy Edka","wygrana",1],"tajny-rysunek":["Tajny Rysunek","pkt",400],"traktor-edka":["Traktor Edka","pkt",3500],"turbo-basket":["Turbo Basket","pkt",7],"turbo-snieg":["Turbo Śnieg","pkt",2400],"ubieramy-edka":["Ubieramy Edka","gwiazdki",9],"warcaby-edka":["Warcaby Edka","pkt",12],"wesole-cyferki":["Wesołe cyferki","gwiazdki",12],"wielka-zjezdzalnia":["Wielka Zjeżdżalnia","pkt",1500],"wyspa-edka":["Wyspa Edka","pkt",150],"zwierzakowo":["Zwierzakowo","pkt",1450]})
const englishTitles={"all":"Edek League","wyspy-przyjazni":"Friendship Islands","kolorowy-szal":"Colour Rush","turbo-gol":"Turbo Goal","fryzjer-edek":"Edek’s Salon","bar-mleczny":"Edek’s Polish Diner","mega-myjnia":"Super Wash","kanapa":"Carry Crew!","na-rybach":"Fishing with Edek","balonowe-sumo":"Bubble Bump","rozmontuj-edka":"Edek Goes to Pieces","laboratorium":"Edek’s Critter Lab","edek-rush":"Edek Rush: Tower Defence","edek-stars":"Edek Stars","wodna-arena":"Splash Squad","pod-ziemia":"Edek Digs Deep","edek-geo":"EDEK Geo 2.0","noc-w-muzeum":"Museum After Dark","quiz-edka":"Edek’s Big Quiz","lody-gigant":"Mega Scoops","uratuj-edka":"Save Edek!"}
Object.assign(englishTitles,{"cymbergaj-edka":"Air Hockey","dobranoc-edku":"Goodnight Edek","domki-edka":"Edek’s Playhouses","edek-band":"EDEK Band","edek-kart":"Edek Kart","edek-kurier":"Edek Express","edek-lampiony":"Lantern Trail","edek-miasto":"Edek City","edek-mowi":"Edek Says","edek-na-linie":"Edek on a Line","edek-parkour":"Edek Parkour","edek-party":"EDEK Party","edek-szczyt":"Edek Summit","galaretkowe-edki":"Jelly Eds","klocki-3d-edka":"Edek Bricks","kto-tak-robi":"What Makes That Sound?","magiczna-kolorowanka":"Magic Colours","magiczne-ksztalty":"Magic Shapes","minigolf":"Minigolf","mistrz-wiezy":"Tower Master","moje-zoo":"My Zoo","neon-drift":"Neon Drift","ogrodek-edka":"Edek’s Garden","piaskownica":"Sandcastle Bay","ping-pong-edka":"Edek's Table Tennis","pociag-donikad":"Runaway Railway","pociag-kolorow":"Colour Train","sciana-nadchodzi":"Strike a Pose!","skarby-edka":"Treasure Hunt","szachy-edka":"Edek Chess","tajny-rysunek":"Secret Sketch","traktor-edka":"Edek’s Tractor","turbo-basket":"Turbo Basket","turbo-snieg":"Turbo Snow","ubieramy-edka":"Dress Up Edek","warcaby-edka":"Edek’s Checkers","wesole-cyferki":"Happy Numbers","wielka-zjezdzalnia":"Mega Slide","wyspa-edka":"Edek Island","zwierzakowo":"Pet Town"})
const en=()=>document.documentElement.lang==='en'
const t=(pl,eng)=>en()?eng:pl
const forms={gole:['gol','gole','goli','goal','goals'],gwiazdki:['gwiazdka','gwiazdki','gwiazdek','star','stars'],klocki:['klocek','klocki','klocków','block','blocks'],pól:['pole','pola','pól','part','parts'],zabawki:['zabawka','zabawki','zabawek','toy','toys'],wygrana:['wygrana','wygrane','wygranych','win','wins'],dzików:['dzik','dziki','dzików','boar','boars']}
const unit=(k,n)=>{
 const u=games[k]?.[1]||'pkt',f=forms[u]
 if(f)return f[en()?(n===1?3:4):n===1?0:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?1:2]
 return en()?({pkt:n===1?'pt':'pts','gat.':'species'}[u]||u):u
}
const num=n=>n.toLocaleString(en()?'en-GB':'pl-PL')
const dom=(tag,txt,cls)=>{const a=document.createElement(tag);if(txt!=null)a.textContent=txt;if(cls)a.className=cls;return a}
const official=k=>!!games[k][3]
const main=k=>official(k)?'official':'best'
function legacyName(kind,n){
 const a=kind==='dziki'?'Złoty Szybki Bystry Leśny Śmiały Sprytny Zwinny Mały Wesoły Dzielny':'Szybki Wesoły Złoty Cichy Sprytny Zwinny Kosmiczny Śmiały Tęczowy Bystry'
 const b=kind==='dziki'?'Lis Jeż Dzik Miś Kot Smok Wilk Królik Sokół Ryś':'Lis Tygrys Ryś Królik Miś Jeż Delfin Smok Sokół Kot'
 return a.split(' ')[n%10]+' '+b.split(' ')[Math.floor(n/10)%10]+' '+String(Math.floor(n/100)).padStart(kind==='dziki'?2:4,'0')
}
async function load(k,tab){
 if(tab==='official'||tab==='metres'){
  const endpoint=games[k][3],kind=endpoint.split('?')[0]
  const res=await fetch('https://merarobotics.com/.netlify/functions/edek-'+endpoint,{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(12000),referrerPolicy:'no-referrer'})
  if(!res.ok)throw Error('offline')
  const json=await res.json(),mine=parseInt(api.profile(kind),10)
  const rows=(kind==='dziki'?json[tab==='metres'?'metres':'boars']:json.leaders).map(r=>{
   const bot=window.edekComputerName?.(kind==='farma'?'farm':kind,r)
   const name=bot||r.name||r.nick||legacyName(kind,r.number??r.badge)
   return {...r,scoreTotal:r.score,bot:!!bot,name,mine:mine===r.badge,score:kind==='dziki'?(tab==='metres'?r.metres:r.boars):kind==='farma'?r.totalWins??r.wins:r.score}
  })
  const actual=rows.filter(v=>!v.bot)
  return {rows:actual}
 }
 const result=await api.leaders(k,tab==='week'?'week':'all')
 return tab==='last'?{rows:result.latest||[]}:result
}
// Public boards can have only the league alias. Don't infer a profile by nickname.
const palettes=['#ffde5b','#62e7f7','#ff95bc','#a0ef83','#c5a3ff','#ffac67','#86bcff','#ecf6ff']
function portrait(row,featured){
 const el=dom('span',null,'face')
 el.setAttribute('aria-hidden','true')
 const img=new Image()
 let value=row.avatar
 if(row.mine){
  try{value=JSON.parse(localStorage.getItem('edek.profile.v1'))?.avatar??value}catch{}
 }
 let h=2166136261
 for(const a of String(row.alias??row.badge??row.name))h=Math.imul(h^a.charCodeAt(0),16777619)>>>0
 const real=Number.isInteger(value)&&value>=0&&value<848
 const image=real?Math.floor(value/8):6+h%100
 el.style.setProperty('--swatch',palettes[real?value%8:(h>>>11)%8])
 if(image>=6)img.className=featured?'gallery':'gallery mini'
 img.alt='';img.decoding='async'
 img.loading=featured?'eager':'lazy'
 img.onerror=()=>{img.onerror=null;img.src='/ew/icon.webp'}
 img.src='/profil/av/'+image+'.webp'
 el.append(img)
 return el
}
const shapes={
 crown:'M2 6l5.5 4L12 3l4.5 7L22 6l-2.5 12h-15zM5 21h14',
 cup:'M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 3v5m-4 1h8',
 week:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2zm2-3v6m10-6v6M3 11h18M8 16h1m5 0h1',
 profile:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 21a8 7 0 0 1 16 0',
 record:'M4 20v-8h5v8zm5 0V4h6v16zm6 0V9h5v11z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.2'
}
function glyph(name){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path')
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true')
 path.setAttribute('d',shapes[name]);svg.append(path);return svg
}

function list(k,tab,data,limit,detail=false){
 const farm=k==='farma-edka',verified=tab==='official',distance=tab==='metres',last=tab==='last'
 const board=dom('ol')
 const rows=data.rows.slice(0,limit)
 const podium=detail&&!last&&rows.length>=3
 if(podium)board.className='podium'
 if(detail&&data.own&&data.rank>limit)rows.push({...data.own,index:data.rank})
 for(const [i,row] of rows.entries()){
  const li=dom('li',null,row.mine?'mine':'')
  const label=dom('span',row.name,detail?'player':'')
  if(detail){
   if(podium&&i<3){
    li.classList.add('winner','rank-'+(i+1))
    if(i===0)li.append(glyph('crown'))
   }
   if(k==='all'&&Number.isInteger(row.count)&&row.count>0){
    const c=row.count
    const word=en()?(c===1?'game':'games'):c===1?'gra':c%10>=2&&c%10<=4&&(c%100<12||c%100>14)?'gry':'gier'
    const extra=dom('small',num(c)+' '+word,'ek-sub')
    label.append(extra)
   }
  }
  const value=num(row.score)+' '+(farm&&verified?t('wygr.','wins'):distance?'m':unit(k,row.score))
  if(row.mine&&detail)label.append(dom('small',t('Ty','You'),'ek-you'))
  if(detail){
   let extra=''
   if(last)extra=new Date(row.at).toLocaleString(en()?'en-GB':'pl-PL',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+(farm?' · '+(row.level?t('Poziom ','Level ')+row.level:t('Puchar','Cup'))+(row.won?t(' · Wygrana',' · Win'):t(' · Koniec rundy',' · Round over')):'')
   else if(farm&&verified)extra=t('Poziomy ','Levels ')+row.wins+t(' · Mapy ',' · Maps ')+row.maps+' · '+num(row.scoreTotal||row.points||0)+' '+unit(k)
   else if(distance&&row.boars!=null)extra=num(row.boars)+' '+unit(k)
   else if(verified&&row.metres!=null)extra=num(row.metres)+' m'
   if(extra)label.append(dom('small',extra,'ek-sub'))
  }
  li.append(dom('b',last?'•':row.index||i+1))
  if(detail)li.append(portrait(row,i<3))
  li.append(label,dom('strong',value));board.append(li)
 }
 return board
}
const host=dom('div');host.id='ek-board-root';document.body.append(host)
const root=host.attachShadow({mode:'open'})
root.innerHTML='<link rel="stylesheet" href="/ek-board.css?v=e4a45f8dd8"><dialog aria-labelledby="ek-title"><header><div><small style="margin:0 0 3px"><img src="/ew/word.webp" width="84" height="42" style="display:block;object-fit:contain;max-width:100%" alt="Edek World"></small><h2 id="ek-title"></h2></div><button id="close" type="button">×</button></header><nav></nav><section><p role="status"></p><div id="rows"></div><form hidden><label for="nick"></label><input id="nick" type="text" maxlength="16" spellcheck="false" autocomplete="off" autocapitalize="off"><small id="hint"></small><button class="gold" type="submit"></button><output></output></form></section><footer><button id="mine"></button><button id="local"></button><a id="myRecords" href="/profil/#ranking"></a><a id="policy" href="/wyniki/"></a></footer></dialog>'
const $=s=>root.querySelector(s), dialog=$('dialog')
let current,tab,seq=0
$('#close').onclick=()=>dialog.close()
dialog.addEventListener('close',()=>{seq++;$('#rows').replaceChildren()})
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()})
for(const event of ['keyup','keydown','keypress'])window.addEventListener(event,e=>{if(dialog.open){e.stopImmediatePropagation();if(e.key==='Escape')dialog.close()}},true)
function local(){
 dialog.close()
 api.old?.open?.('profile')
}
async function show(k,type=main(k)){
 if(!games[k])return
 const id=++seq
 current=k;tab=type
 $('#ek-title').textContent=en() && englishTitles[k] || games[k][0]
 $('#close').ariaLabel=t('Zamknij','Close')
 const tabs=[...(official(k)?[['official',k==='farma-edka'?t('Wygrane','Wins'):k==='dziki-do-lasu'?t('Dziki','Boars'):t('Przejazdy','Runs')]]:[]),...(k==='dziki-do-lasu'?[['metres',t('Dystans','Distance')]]:[]),['best',t('Rekordy','Best')],['week',t('Tydzień','Week')],['last',t('Ostatnie','Latest')]]
 if(k==='all')tabs.pop()
 $('nav').replaceChildren(...tabs.map(([code,label])=>{const b=dom('button',label);b.setAttribute('aria-pressed',String(code===tab));if(tabs.length===2)b.prepend(glyph(code==='week'?'week':'cup'))
  b.onclick=()=>{show(k,code);$('nav [aria-pressed=true]')?.focus({preventScroll:true})};return b}))
 $('#mine').textContent=t('Mój nick','My nickname')
 $('#mine').onclick=()=>show(k,'nick')
 $('#local').hidden=!api.old?.open||api.old.embeddedBoard
 $('#local').textContent=t('Profil gry','Game profile')
 $('#local').onclick=local
 $('#policy').textContent=t('Dane','Data')
 $('#myRecords').textContent=t('Moje rekordy','My records')
 $('#myRecords').href='/profil/?lang='+(en()?'en':'pl')+'#ranking'
 $('#mine').prepend(glyph('profile'))
 $('#myRecords').prepend(glyph('record'))
 $('#policy').prepend(glyph('info'))
 $('#rows').replaceChildren()
 $('form').hidden=tab!=='nick'
 const msg=$('p')
 if(!dialog.open)dialog.showModal()
 $('section').scrollTop=0
 if(tab==='nick'){
  msg.textContent=t('Nick w Edek World','Edek World nickname')+' · '+api.name(api.member)
  $('label').textContent=t('Wybierz pseudonim','Choose a nickname')
  $('#nick').placeholder=api.alias(api.member.alias);$('#nick').value=api.member.nick||''
  $('#hint').textContent=t('Użyj 2 do 13 liter i opcjonalnie do 3 cyfr na końcu. Bez danych osobowych. Puste pole przywraca losowy nick. Zmiana obejmuje rekordy i ostatnie rundy Edek World.','Use 2 to 13 letters and up to 3 digits at the end. No personal details. Leave blank for a random nickname. Applies to Edek World records and recent rounds.')
  if(official(k))$('#hint').textContent+=t(' W osobnej tabeli zweryfikowanych wyników nick wybierzesz w grze po rundzie.',' For the separate verified leaderboard, choose your nickname in the game after a round.')
  $('form button').textContent=t('Zapisz nick','Save nickname');$('output').textContent=''
  return
 }
 msg.textContent=t('Pobieram wyniki…','Loading scores…')
 try{
  const data=await load(k,tab)
  if(id!==seq||!dialog.open)return
  msg.textContent=!data.rows.length&&tab==='week'?t('W tym tygodniu nikt jeszcze nie zagrał.','No scores this week yet.'):
   !data.rows.length&&tab!=='last'?t('Zagraj i zdobądź pierwszy wynik!','Play to set the first score!'):
   tab==='last'?data.rows.length?t('Ostatnie rozgrywki, także poniżej rekordu.','Recent rounds, including scores below a personal best.'):t('Tu zobaczysz nowe rozgrywki.','New rounds will appear here.'):
   tab==='official'&&k==='farma-edka'?t('Wygrane na planszach, także powtórki. 20 różnych poziomów tworzy mapę.','Story wins including repeats. 20 different levels make a map.'):
   data.rank&&data.own?t('Twoje miejsce','Your place')+' #'+num(data.rank)+' / '+num(data.total)+'  ·  '+(k==='all'?t('Liga','League'):t('Twój rekord','Your best'))+' '+num(data.own.score)+' '+unit(k,data.own.score):
   k==='all'?t('Łączny wynik z gier ligowych','Combined league game scores'):
   tab==='official'||tab==='metres'?t('Najlepsze zweryfikowane wyniki','Best verified results'):t('Najlepszy wynik każdego gracza','Each player’s personal best')
  $('#rows').replaceChildren(list(k,tab,data,50,true))
  if(k==='all'&&data.rows.length){
   const note=dom('p',t('Portrety rywali są przypisane do ich pseudonimów.','Rival portraits are assigned to their league aliases.'),'note')
   $('#rows').append(note)
  }
 }catch{if(id===seq){msg.textContent=t('Brak połączenia.','Connection unavailable.');const retry=dom('button',t('Spróbuj ponownie','Try again'));retry.onclick=()=>show(k,tab);$('#rows').replaceChildren(retry)}}
}
$('form').onsubmit=async e=>{
 e.preventDefault()
 const button=$('form button')
 button.disabled=true
 try{
  await api.rename($('#nick').value)
  $('output').textContent=t('Zapisano!','Saved!')
  $('p').textContent='Edek World · '+api.name(api.member)
 }catch(e){$('output').textContent=e.message==='nick'?t('Wybierz inny pseudonim.','Choose a different nickname.'):t('Nie udało się zapisać. Spróbuj ponownie.','Unable to save. Try again.')}
 finally{button.disabled=false}
}
// Wspólny układ kart. Gry bez osobnej tabeli mają dostęp do ligi, bez fikcyjnych rekordów.
const template=document.querySelector('#gry .game-heading .game-top[data-ek-open]')
function labels(pl,eng){
 return [['pl',pl],['en',eng]].map(([lang,text])=>{const out=dom('span',text);out.dataset.l=lang;return out})
}
for(const tile of document.querySelectorAll('#gry .game-tile')){
 const heading=tile.querySelector('.game-heading'),cover=tile.querySelector('.cover')
 const button=heading.querySelector('.game-top'),story=tile.querySelector('.game-story')
 const k=button?.dataset.ekOpen
 const badge=tile.querySelector('.little-badge')
 if(badge&&cover)cover.append(badge)
 const film=tile.querySelector('.game-film,.game-versus')
 if(film&&cover){
  const words=film.id==='ge-concert'?['Koncert','Concert']:film.getAttribute('href')?.includes('gracze=2')?['Na jednym ekranie','One screen']:['Film','Video']
  const content=Array.from(film.children)
  const sr=dom('span',null,'game-sr')
  for(const child of content)if(!child.matches('svg'))sr.append(child)
  film.append(...labels(...words),sr)
  film.classList.add('clip-link')
  cover.append(film)
 }
 if(!button&&template){
  const league=dom('button',null,'game-top league-link')
  league.type='button';league.dataset.ekOpen='all'
  league.setAttribute('aria-haspopup','dialog')
  league.append(template.querySelector('.cup').cloneNode(true),...labels('Liga Edka','Edek League'),template.querySelector('.arrow').cloneNode(true))
  heading.append(league)
 }
 if(story&&games[k]){
  const panel=dom('div',null,'game-detail game-scores')
  const status=dom('p','…'),ol=dom('ol')
  status.setAttribute('role','status')
  ol.dataset.limit=3
  ol.setAttribute('aria-label',button.getAttribute('aria-label'))
  panel.dataset.ekTable=k
  panel.append(status,ol)
  story.replaceWith(panel)
  button.replaceChildren(template.querySelector('.cup').cloneNode(true),' TOP 3 ',template.querySelector('.arrow').cloneNode(true))
 }
}
const cards=new Map()
async function update(card){
 const view=cards.get(card)
 if(!view||view.busy)return
 const {k,status,ol}=view
 view.busy=true
 try{
  const data=await load(k,main(k))
  view.data=data
  ol.replaceChildren(...list(k,main(k),data,Number(ol.dataset.limit)||3).children)
  const mine=!!(data.own&&data.rank)
  status.hidden=data.rows.length>0&&!mine
  status.classList.toggle('ek-personal',mine)
  status.textContent=mine?t('Twój rekord','Your best')+'  ·  '+num(data.own.score)+' '+unit(k,data.own.score)+'  ·  #'+num(data.rank)+' / '+num(data.total):status.hidden?'':t('Zagraj i zdobądź pierwszy wynik!','Play to set the first score!')
 }catch{
  if(view.data?.rows.length)return
  status.classList.remove('ek-personal')
  status.hidden=false;status.textContent=t('Ranking jest teraz niedostępny. Możesz grać dalej.','Scores are unavailable. You can still play.')
 }finally{view.busy=false}
}
const observer=new IntersectionObserver(items=>{for(const {target,isIntersecting} of items){cards.get(target).active=isIntersecting;if(isIntersecting)update(target)}},{rootMargin:'280px'})
for(const el of document.querySelectorAll('[data-ek-table]')){
 const k=el.dataset.ekTable
 if(!games[k])continue
 cards.set(el,{k,ol:el.querySelector('ol'),status:el.querySelector('p')})
 observer.observe(el)
}
for(const button of document.querySelectorAll('[data-ek-open]'))button.onclick=event=>{event.preventDefault();show(button.dataset.ekOpen)}
const refresh=()=>{if(!document.hidden){for(const [card,state] of cards)if(state.active)update(card);if(dialog.open&&tab!=='nick')show(current,tab)}}
for(const ev of ['online','pageshow','ek:refresh','ek:saved'])addEventListener(ev,refresh)
document.addEventListener('visibilitychange',refresh)
new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
setInterval(()=>{if(!document.hidden&&!dialog.open)refresh()},35000)
window.EKBoard={show,unit,get visible(){return dialog.open}}
dispatchEvent(new Event('ek:ready'))
})()

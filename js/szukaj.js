// The site is static. Read the published shelves only on demand so the next
// game appears without rebuilding a second catalogue or sending search terms.
const en = () => document.documentElement.lang === 'en'
const t = (pl, english) => en() ? english : pl
const fold = value => String(value || '').toLowerCase().replace(/ł/g,'l')
  .normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()
const text = el => el?.textContent.trim().replace(/\s+/g,' ') || ''
const label = (el, lang) => text(el?.querySelector('[data-l="'+lang+'"]')) || text(el)
const svg = path => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>'
const glass = svg('<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>')
const cross = svg('<path d="M6 6 18 18M6 18 18 6"/>')
const arrow = svg('<path d="m9 6 6 6-6 6"/>')
const words = {
  'krol-gory':'góra góry wspinanie mountain', 'edek-szczyt':'góra góry wspinanie mountain',
  'kto-tak-robi':'odgłosy dźwięki zwierzęta safari sounds animals',
  'mega-myjnia':'samochody samochodów auta car wash', 'odlotowy-garaz':'auta samochody cars',
  'edek-kart':'auta gokarty samochody karting cars', 'neon-drift':'samochody auta cars',
  'turbo-gol':'piłka nożna futbol soccer football', 'turbo-basket':'koszykówka basketball',
  'szachy-edka':'szachy chess', 'schronisko':'pies kot psy koty zwierzęta dogs cats animals',
  'moje-zoo':'zwierzęta animals', zwierzakowo:'zwierzęta animals', 'traktor-edka':'ciągnik farma',
  'edek-band':'muzyka instrumenty orkiestra music', 'pociag-kolorow':'kolej ciuchcia train',
  'pociag-donikad':'kolej pociąg train', 'pociag-bez-hamulcow':'kolej pociąg train',
  'wielki-plac-budowy':'koparka budowa construction',
  'magiczna-kolorowanka':'kolory rysowanie malowanie coloring colouring', 'edek-geo':'mapa geografia kraje geography',
}
const groups = {
  game:['Gry','Games'], movie:['Filmy','Videos'], reel:['Rolki','Shorts'],
  quiz:['Zabawy i pytania','Quizzes & activities'], page:['Na stronie','Explore']
}
const group = kind => t(...groups[kind])
function entry(kind, pl, english, href, image, extra='') {
  return {kind,pl,english,href,image, titles:[fold(pl),fold(english)],
    tokens:fold([pl,english,extra,...groups[kind]].join(' '))}
}
function score(item, q) {
  if(!q) return 1
  if(item.titles.includes(q)) return 100
  if(item.titles.some(v=>v.startsWith(q))) return 80
  if(item.titles.some(v=>v.includes(q))) return 60
  const parts=q.split(' ')
  if(!parts.every(part=>item.tokens.includes(part))) return 0
  return parts.every(part=>item.titles.some(v=>v.includes(part))) ? 40 : 10
}
function game(card, categories) {
  const title=card.querySelector('.game-heading h3')
  const href=card.querySelector('.game-start')?.getAttribute('href')?.split(/[?#]/)[0]
  if(!title || !/^\/gry\/[\w-]+\/$/.test(href)) return
  const slug=href.split('/')[2]
  const tags=(card.dataset.categories||'').split(' ').map(key=>categories.get(key)||key)
  const poster=lang=>card.querySelector('.game-poster[data-l="'+lang+'"]')?.getAttribute('src')
  const img=card.querySelector('.game-poster')?.getAttribute('src') || card.querySelector('video')?.getAttribute('poster')
  const extra=[slug, words[slug], ...tags, text(card.querySelector('.game-detail:not(.game-scores)')),
    card.querySelector('.game-duo')?'we dwoje jeden ekran 2 graczy two players':''].join(' ')
  const item=entry('game',label(title,'pl'),label(title,'en'),href,img,extra)
  item.art={pl:poster('pl')||img,en:poster('en')||img}
  return item
}
function tags(root) {
  return new Map(Array.from(root.querySelectorAll('.zone-row [data-category]'),a=>[
    a.dataset.category,Array.from(a.querySelectorAll('[data-l]'),text).join(' ')
  ]))
}

function el(tag, cls, value) {
  const n=document.createElement(tag)
  if(cls) n.className=cls
  if(value) n.textContent=value
  return n
}
function button(cls, icon, name) {
  const b=el('button',cls)
  b.type='button'
  if(icon) b.innerHTML=icon
  if(name) b.setAttribute('aria-label',name)
  return b
}
function field(name) {
  const box=el('div','ek-find-field')
  box.innerHTML=glass
  const input=el('input')
  input.type='search'
  input.autocomplete='off'
  input.spellcheck=false
  input.maxLength=80
  input.enterKeyHint='search'
  input.setAttribute('autocapitalize','off')
  const clear=button('ek-clear',cross)
  function translate(){
    input.placeholder=name()
    input.setAttribute('aria-label',name())
    clear.setAttribute('aria-label',t('Wyczyść wyszukiwanie','Clear search'))
  }
  translate()
  clear.hidden=true
  input.addEventListener('input',()=>{clear.hidden=!input.value})
  clear.onclick=()=>{
    input.value=''
    input.dispatchEvent(new Event('input',{bubbles:true}))
    input.focus({preventScroll:true})
  }
  box.append(input,clear)
  return {box,input,clear,translate}
}
function stylesheet(href) {
  if(document.querySelector('link[rel="stylesheet"][href="'+href+'"]'))return
  const link=document.createElement('link')
  link.rel='stylesheet'
  link.href=href
  document.head.append(link)
}
stylesheet('/css/szukaj.css?v=1')

export function gameSearch(zone, cards, refresh) {
  const row=zone.querySelector('.zone-row')
  const categories=tags(zone)
  const index=new Map(cards.map(card=>[card,game(card,categories)]))
  const {box,input,clear,translate}=field(()=>t('Szukaj gry…','Search games…'))
  box.classList.add('ek-game-search')
  box.setAttribute('role','search')
  const grid=zone.querySelector('.games-grid')
  grid.id=grid.id||'ek-game-results'
  input.id='ek-game-search'
  input.setAttribute('aria-controls',grid.id)
  row.querySelector('.zone-title').after(box)
  const empty=el('div','ek-game-empty')
  const hint=el('p')
  const reset=button('ek-find-reset')
  empty.hidden=true
  empty.append(hint,reset)
  grid.before(empty)
  let query=''
  function update(){
    const first=!query
    query=fold(input.value)
    zone.classList.toggle('ek-searching',!!query)
    clear.hidden=!input.value
    refresh()
    // Put the first matching card above the on-screen keyboard.
    if(first && query && document.activeElement===input && matchMedia('(max-width:620px)').matches){
      box.scrollIntoView({block:'start',behavior:'instant'})
    }
  }
  input.addEventListener('input',update)
  input.addEventListener('keydown',event=>{
    if(event.key==='Escape' && input.value){event.preventDefault();clear.click()}
    if(event.key==='Enter'||event.key==='ArrowDown'){
      const first=grid.querySelector('.game-tile:not([hidden]) .game-start')
      if(first && !zone.classList.contains('show-ranks')){event.preventDefault();first.focus()}
    }
  })
  reset.onclick=()=>clear.click()
  function checkEmpty(count){
    empty.hidden=count!==0||!query
    if(!empty.hidden){
      hint.textContent=t('Nie ma takiej gry w tym wyborze. Spróbuj innej nazwy lub zmień kategorię.',
        'No game matches this selection. Try another name or change category.')
      reset.textContent=t('Wyczyść wyszukiwanie','Clear search')
    }
  }
  window.addEventListener('pageshow',update)
  return {
    active:()=>!!query,
    matches:card=>!query || (index.get(card) && score(index.get(card),query)>0),
    checkEmpty, clear:()=>{input.value='';update()}, translate
  }
}

const shelves = {
  game:{url:'/gry/',selector:'.zone .game-tile'},
  movie:{url:'/filmy/',selector:'.movie[data-film],.seek[data-film]'},
  reel:{url:'/rolki/',selector:'.reel[data-film]'},
  quiz:{url:'/zabawy/',selector:'main a[href^="/pytania/"]:not(.more)'}
}
const pages=[
  ['Strefa gier','Game zone','/gry/','wszystkie gry games'],
  ['Gry online z przyjaciółmi','Online games with friends','/gry/#z-przyjaciolmi','multiplayer razem pokój pokoje'],
  ['Dla najmłodszych','Little ones','/gry/#dla-najmlodszych','maluchy'],
  ['Rankingi gier','Leaderboards','/gry/#rankingi','wyniki punkty rekordy scores'],
  ['Filmy Edka','Videos','/filmy/','bajki piosenki cartoons'],
  ['Rolki Edka','Shorts','/rolki/','krótkie filmy'],
  ['Zabawy i quizy','Quizzes and activities','/zabawy/','zabawa'],
  ['Pytania Edka','Edek’s questions','/pytania/','odpowiedzi'],
  ['Zabawy bez ekranu','Screen-free activities','/zabawy/#bez-ekranu',''],
  ['Dla rodziców','Parents','/dla-rodzicow/',''],
  ['Mój profil','My profile','/profil/','konto logowanie account login'],
].map(([pl,english,href,extra])=>entry('page',pl,english,href,null,extra))
function parseShelf(kind,root) {
  const {url,selector}=shelves[kind]
  const categories=kind==='game' && tags(root)
  const results=[]
  for(const card of root.querySelectorAll(selector)){
    let item
    if(kind==='game') item=game(card,categories)
    else if(kind==='quiz'){
      const href=card.getAttribute('href')
      const title=card.querySelector('b,h3')
      if(!title||!/^\/pytania\/[\w-]+\/$/.test(href)) continue
      item=entry(kind,label(title,'pl'),label(title,'en'),href,card.querySelector('img')?.getAttribute('src'),
        card.dataset.type==='read'?'czytanka czytanki reading':'quiz')
    }else{
      const id=card.dataset.film
      if(!/^[a-zA-Z0-9_-]{11}$/.test(id)) continue
      const title=card.querySelector('b')||card.querySelector('span')
      const image=card.querySelector('[poster]')?.getAttribute('poster') || card.querySelector('img')?.getAttribute('src')
        || root.querySelector('.movie[data-film="'+id+'"] [poster]')?.getAttribute('poster')
      const chapter=Number(card.dataset.at)||0
      item=entry(kind,label(title,'pl'),label(title,'en'),url+'#film-'+id+(chapter?'.'+chapter:''),image,card.dataset.type)
    }
    if(item?.pl) results.push(item)
  }
  if(!results.length) throw Error('Empty shelf')
  return results
}
async function loadShelf(kind) {
  const url=shelves[kind].url
  if(location.pathname===url||location.pathname===url+'index.html')return parseShelf(kind,document)
  const abort=new AbortController()
  const timer=setTimeout(()=>abort.abort(),9000)
  try {
    const response=await fetch(url,{signal:abort.signal,credentials:'omit',redirect:'error'})
    if(!response.ok)throw Error('Shelf unavailable')
    // A template keeps scripts and media inert. Only text and checked local URLs
    // are copied into newly created result elements.
    const tmp=el('template')
    tmp.innerHTML=await response.text()
    return parseShelf(kind,tmp.content)
  } finally {clearTimeout(timer)}
}

// A single accessible dialog for all public pages, including quiz articles.
function mount() {
  const meta=document.querySelector('.mast .meta')
  if(!meta || document.getElementById('ek-find'))return
  const toggle=button('ek-search-open',glass)
  const caption=el('span')
  toggle.append(caption)
  toggle.setAttribute('aria-haspopup','dialog')
  toggle.setAttribute('aria-controls','ek-find')
  meta.prepend(toggle)
  const home=document.querySelector('#gry.home-games .home-games-head')
  const shortcut=button('ek-game-shortcut',glass)
  const homeLabel=el('span')
  shortcut.append(homeLabel)
  shortcut.setAttribute('aria-haspopup','dialog')
  if(home)home.after(shortcut)
  const dialog=el('dialog')
  dialog.id='ek-find'
  dialog.setAttribute('aria-labelledby','ek-find-title')
  const head=el('div','ek-find-head')
  const title=el('h2')
  title.id='ek-find-title'
  const close=button('ek-find-close',cross)
  head.append(title,close)
  const {box,input,clear,translate}=field(()=>t('Wpisz, czego szukasz…','Type to search…'))
  input.setAttribute('aria-controls','ek-results')
  input.autofocus=true
  const tabs=el('div','ek-find-tabs')
  tabs.setAttribute('role','group')
  const resultStatus=el('p','ek-find-status')
  resultStatus.setAttribute('role','status')
  resultStatus.setAttribute('aria-atomic','true')
  const list=el('div','ek-find-list')
  list.id='ek-results'
  const notice=el('div','ek-find-notice')
  notice.hidden=true
  const retry=button('ek-retry')
  const warning=el('span')
  notice.append(warning,retry)
  dialog.append(head,box,tabs,resultStatus,list,notice)
  document.body.append(dialog)
  let current='all', previous
  const data=new Map([['page',pages]])
  const failures=new Set()
  const loading=new Set()
  const filters=['all',...Object.keys(shelves),'page']
  function translateAll(){
    caption.textContent=t('Szukaj','Search')
    toggle.setAttribute('aria-label',t('Szukaj w EDEK Kids','Search EDEK Kids'))
    title.textContent=t('Co chcesz znaleźć?','What are you looking for?')
    homeLabel.textContent=t('Szukaj we wszystkich grach','Search all games')
    close.setAttribute('aria-label',t('Zamknij wyszukiwarkę','Close search'))
    tabs.setAttribute('aria-label',t('Rodzaj wyników','Result type'))
    retry.textContent=t('Spróbuj ponownie','Retry')
    translate()
    tabs.replaceChildren(...filters.map(kind=>{
      const chip=button('ek-find-tab')
      chip.textContent=kind==='all'?t('Wszystko','All'):group(kind)
      chip.dataset.kind=kind
      chip.onclick=()=>{current=kind;render();chip.scrollIntoView({block:'nearest',inline:'nearest'})}
      return chip
    }))
    if(dialog.open)render()
  }
  function card(item) {
    const link=el('a','ek-result')
    link.href=item.href
    if(item.kind==='game')link.search='?lang='+(en()?'en':'pl')
    const thumb=el('span','ek-thumb')
    thumb.dataset.kind=item.kind
    const src=item.art?.[en()?'en':'pl'] || item.image
    const icons={
      game:'<path d="M8 6h8q3 0 4 5l1 6q0 4-4 1l-2-2H9l-2 2q-4 3-4-1l1-6q1-5 4-5Zm-2 5h4m-2-2v4m7-2h.1m2-2h.1"/>',
      quiz:'<path d="M7 8a5 5 0 1 1 7 4q-2 .6-2 3m0 4v.1"/>',
      page:'<path d="m12 3 3 6 6 1-4.5 4.5 1 6L12 18l-5.5 2.5 1-6L3 10l6-1Z"/>'
    }
    thumb.innerHTML=svg(icons[item.kind]||'<path d="M6 4v16l13-8Z"/>')
    if(/^\/(?:img|gry|ew)\/[\w./-]+(?:\?[\w=.-]+)?$/.test(src||'')){
      const img=el('img')
      img.alt=''
      img.loading='lazy'
      img.decoding='async'
      img.onerror=()=>img.remove()
      img.src=src
      thumb.append(img)
    }
    const info=el('span','ek-result-info')
    info.append(el('b','',en()?item.english:item.pl),el('small','',group(item.kind)))
    const go=el('span','ek-result-go')
    go.innerHTML=arrow
    link.append(thumb,info,go)
    link.addEventListener('click',event=>{
      if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey) dialog.close()
    })
    return link
  }
  function render(reset=true) {
    const q=fold(input.value)
    for(const tab of tabs.children)tab.setAttribute('aria-pressed',String(tab.dataset.kind===current))
    const relevant=kind=>current==='all'||kind===current
    const pending=Array.from(loading).some(relevant)
    const missing=Array.from(failures).filter(relevant)
    notice.hidden=!missing.length
    warning.textContent=t('Brak części wyników','Some results unavailable')+' ('+missing.map(group).join(', ')+')'
    let rows
    if(!q&&current==='all'){
      rows=pages.filter((_,i)=>[0,1,4,5,6,9].includes(i))
      resultStatus.textContent=t('Na skróty','Shortcuts')
    }else{
      const items=filters.slice(1).filter(relevant).flatMap(k=>data.get(k)||[])
      rows=items.map(item=>({item,rank:score(item,q)})).filter(x=>x.rank)
        .sort((a,b)=>b.rank-a.rank).map(x=>x.item)
      resultStatus.textContent=pending?t('Szukam…','Searching…')
        : (t('Wyniki','Results')+' · '+rows.length)
    }
    const active=list.contains(document.activeElement)?document.activeElement.href:null
    const top=list.scrollTop
    list.replaceChildren(...rows.map(card))
    if(!rows.length&&!pending&&!missing.length){
      const empty=el('div','ek-nothing')
      empty.append(el('b','',t('Nic tu nie ma','No matches yet')),
        el('p','',t('Wpisz krótszą nazwę lub sprawdź inną kategorię.','Try a shorter name or another category.')))
      const reset=button('ek-find-reset')
      reset.textContent=t('Wyczyść wyszukiwanie','Clear search')
      reset.onclick=()=>clear.click()
      empty.append(reset)
      list.append(empty)
    }
    list.scrollTop=reset?0:top
    if(!reset&&active){
      const original=Array.from(list.children).find(a=>a.href===active)
      if(original)original.focus({preventScroll:true})
    }
  }
  async function load(kind) {
    if(data.has(kind)||loading.has(kind))return
    loading.add(kind)
    failures.delete(kind)
    try { data.set(kind,await loadShelf(kind)) }
    catch {failures.add(kind)}
    finally {
      loading.delete(kind)
      if(dialog.open&&(input.value||current!=='all'))render(false)
    }
  }
  function fitKeyboard(){
    if(!dialog.open || !window.visualViewport)return
    const {height,offsetTop,scale}=window.visualViewport
    const reduced=scale===1 && height<window.innerHeight-80
    dialog.classList.toggle('ek-keyboard',reduced)
    if(reduced){
      dialog.style.setProperty('--ek-top',offsetTop+'px')
      dialog.style.setProperty('--ek-visible',height+'px')
    }
  }
  window.visualViewport?.addEventListener('resize',fitKeyboard)
  window.visualViewport?.addEventListener('scroll',fitKeyboard)
  function open(source,kind) {
    if(dialog.open||document.querySelector('dialog[open]'))return
    if(!document.querySelector('link[href^="/css/game-marks.css?"]'))stylesheet('/css/game-marks.css?v=2')
    previous=source
    current=kind
    input.value=''
    clear.hidden=true
    for(const shelf of Object.keys(shelves))load(shelf)
    render()
    dialog.showModal()
    fitKeyboard()
    input.focus({preventScroll:true})
    tabs.scrollLeft=0
  }
  retry.onclick=()=>{for(const kind of Array.from(failures))load(kind);render()}
  toggle.onclick=()=>open(toggle,'all')
  shortcut.onclick=()=>open(shortcut,'game')
  close.onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  })
  dialog.addEventListener('close',()=>{
    input.value=''
    if(previous?.isConnected&&!document.querySelector('dialog[open]'))previous.focus({preventScroll:true})
  })
  input.addEventListener('input',()=>render())
  dialog.addEventListener('keydown',e=>{
    if(e.isComposing)return
    if(e.key==='Escape'){e.preventDefault();dialog.close();return}
    const links=Array.from(list.querySelectorAll('a'))
    if(e.target===input&&e.key==='Enter'){
      e.preventDefault()
      if(![...loading].some(k=>current==='all'||current===k))links[0]?.click()
    }
    if(!['ArrowDown','ArrowUp'].includes(e.key))return
    const i=links.indexOf(document.activeElement)
    if(i===-1&&e.target!==input)return
    e.preventDefault()
    const next=e.key==='ArrowDown'?i+1:i-1
    if(next<0)input.focus()
    else links[next]?.focus()
  })
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.isComposing||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable]'))return
    if((e.key==='/'&&!e.metaKey&&!e.ctrlKey)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){
      if(document.querySelector('dialog[open]'))return
      e.preventDefault()
      open(document.activeElement,'all')
    }
  })
  translateAll()
  new MutationObserver(translateAll).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
}
mount()

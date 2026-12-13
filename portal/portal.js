(() => {
  'use strict'
  const $ = sel => document.querySelector(sel)
  const all = sel => [...document.querySelectorAll(sel)]
  const lang = document.documentElement.lang
  const pl = lang === 'pl'
  const t = (a,b) => pl ? a : b
  const fmt = n => Number(n).toLocaleString(pl ? 'pl-PL' : 'en-GB')
  const txt = (el,value) => {if (el.textContent !== value) el.textContent = value}
  const create = (tag, cls, text) => {
    const el = document.createElement(tag)
    if (cls) el.className = cls
    if (text !== undefined) el.textContent = text
    return el
  }
  const icon = name => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg')
    const use = document.createElementNS(svg.namespaceURI,'use')
    svg.setAttribute('class','icon '+name)
    svg.setAttribute('aria-hidden','true')
    use.setAttribute('href','/portal/icons.svg#'+name)
    svg.append(use)
    return svg
  }
  function local(path) {
    const url = new URL(path,location.href)
    if (url.origin !== location.origin) throw Error('Invalid internal URL')
    url.searchParams.set('lang',lang)
    return url.pathname+url.search+url.hash
  }
  const link = (path,cls,label) => {
    const el = create('a',cls,label)
    el.href = local(path)
    return el
  }
  const gameUrl = game => '/gry/'+game.id+'/'
  const img = (src,lazy=true) => {
    const el = new Image()
    el.alt = ''
    el.loading = lazy ? 'lazy' : 'eager'
    el.decoding = 'async'
    el.src = src
    return el
  }
  const guestLAN=!!document.querySelector('meta[name=ew-device],meta[name=ew-lan]');const profile = () => window.EdekWorld?.profile || {}
  let games = []
  const home = document.body.classList.contains('home')
  const catalog = document.body.classList.contains('games')
  const board = $('#results')
  if(board && guestLAN){
    document.querySelectorAll('.period').forEach(el=>el.style.display='none')
    const p=document.querySelector('.greeting p')
    if(p)p.textContent=t('Zbieraj pamiątki i pobij swoje rekordy na tym urządzeniu.','Collect souvenirs and beat your best scores on this device.')
    const label=document.querySelector('details:not(#rodzice) > summary')
    if(label && label.textContent.includes('punkty')){
      const detail=label.parentElement
      detail.replaceChildren(label,document.createTextNode(t('Każda gra daje do 1000 punktów. Liczy się Twój najlepszy wynik na tym urządzeniu.','Earn up to 1,000 points per game. Your best score on this device counts.')))
    }
  }
  const cards = $('#cards')
  const params = new URLSearchParams(location.search)
  const category = $('#category')
  const search = $('#search')
  const genres = {strategy:t('Strategia','Strategy'),creative:t('Kreatywne','Creative'),
    arcade:t('Zręcznościowe','Arcade'),platform:t('Platformowe','Platformers'),
    adventure:t('Przygoda i budowanie','Explore and build'),racing:t('Wyścigi','Racing'),
    music:t('Muzyczne','Music'),puzzle:t('Logiczne','Puzzles')
  }
  const modes = {
    duet:t('Dwie osoby','Two players'),pc:t('We dwoje na komputerze','Two players on PC'),
    turns:t('Na zmianę','Take turns'),solo:t('Jedna osoba','One player')
  }
  function score(game,n) {
    let unit = (!pl && game?.enUnit) || game?.unit || 'pkt'
    if (unit === 'dzików') {
      const few = n%10>=2 && n%10<=4 && !(n%100>=12 && n%100<=14)
      unit = t(n===1?'dzik':few?'dziki':'dzików',n===1?'boar':'boars')
    } else if (!pl) unit = ({pkt:'pts','gat.':'species'})[unit] || unit
    return fmt(n)+' '+unit
  }
  const desc = $('meta[name="description"]')
  desc.content = desc.dataset[lang]
  $('meta[property="og:title"]').content = document.title
  $('meta[property="og:description"]').content = desc.content
  for (const el of all('[data-label]')) {
    const label = t(...el.dataset.label.split('|'))
    el.setAttribute('aria-label',label)
    if (el === search) el.placeholder = label
  }
  for (const a of all('a[href^="/"]')) a.href = local(a.getAttribute('href'))
  for (const button of all('[data-lang]')) {
    button.setAttribute('aria-pressed',String(lang === button.dataset.lang))
    button.onclick = () => {
      if (lang === button.dataset.lang) return
      const url = new URL(location.href)
      url.searchParams.set('lang',button.dataset.lang)
      // Let the game SDK see the new language before its first render.
      location.assign(url)
    }
  }
  const message = $('#sdk-message')
  let notice
  function sdkError() {
    message.hidden = false
    message.textContent = t('Profil jest chwilowo niedostępny. Nadal możesz grać.','Profiles are unavailable right now. You can still play.')
    clearTimeout(notice)
    notice = setTimeout(()=>{message.hidden = true},5000)
  }
  function panel(tab) {
    const world = window.EdekWorld
    if (!world?.open || !world.profile) return sdkError()
    try {
      if (tab === 'profile') world.open(world.profile.logged || guestLAN ? 'profile':'account')
      else if(tab==='edit')world.open('profile')
      else if (tab === 'league') world.open('league')
      else if (tab === 'room') world.open('room')
    } catch { sdkError() }
  }
  for (const b of all('[data-panel]')) b.onclick = () => panel(b.dataset.panel)
  let reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  try { reduced = (localStorage.getItem('edek.motion') || String(reduced)) === 'true' } catch {}
  const motion = $('#motion')
  function motionState() {
    document.body.classList.toggle('still-page',reduced)
    motion.setAttribute('aria-pressed',String(reduced))
    motion.textContent = reduced ? t('Włącz animacje','Play animations') : t('Zatrzymaj animacje','Pause animations')
    if (reduced) stopPreviews()
  }
  motion.onclick = () => {
    reduced = !reduced
    try { localStorage.setItem('edek.motion',String(reduced)) } catch {}
    motionState()
  }
  function stopPreviews(){
    for(const video of all('video[data-preview]')){video.pause();video.hidden=true}
  }
  motionState()
  const wave = $('#edek3d')
  if (wave) {
    const ready = () => { wave.disabled = !wave.classList.contains('gotowy') }
    new MutationObserver(ready).observe(wave,{attributes:true,attributeFilter:['class']})
    ready()
  }
  const guide = $('#guide')
  const player = $('#player')
  for (const dialog of all('dialog')) {
    dialog.querySelector('.close').onclick = () => dialog.close()
    dialog.addEventListener('click',event=>{
      const r = dialog.getBoundingClientRect()
      if (event.target===dialog && (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)) dialog.close()
    })
    dialog.addEventListener('close',()=>{
      if(dialog.open)return
      for (const video of dialog.querySelectorAll('video')) video.pause()
      if (dialog===player) $('#stage').replaceChildren()
      if (dialog===guide){
        $('#guide-content').replaceChildren()
        const key=location.hash.slice(1)
        if(games.some(g=>g.id===key||g.anchors?.includes(key)))history.replaceState(null,'',location.pathname+location.search)
      }
    })
  }
  function show(dialog) {
    stopPreviews()
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
  }
  const drawings={"book":"M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14","all":"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z","duo":"M2 20v-1a6 6 0 0 1 12 0v1 M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 4a3.5 3.5 0 0 1 0 7m1 3q5 1 5 6","note":"M9 17V5l12-3v14M9 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0m12-2a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M9 9l12-3","music":"M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4","bolt":"M14 2 4 14h7l-1 8 10-12h-7Z","steer":"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M3 10h18m-9 12v-8m-9-3 9 4 9-4","side":"M2 12h20m-5-5 5 5-5 5M7 7l-5 5 5 5","jump":"M12 18V3M5 10l7-7 7 7M4 21h16","star":"m12 2 3.1 6.2L22 9.3l-5 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-4.9 6.9-1.1Z","tools":"M3 8l9-5 9 5-9 5Z M3 8v10l9 5 9-5V8M12 13v10M7.5 5.5l9 5v5","fruit":"M12 8c-9-6-12 8-5 13 2 2 4-1 5-1s3 3 5 1c7-5 4-19-5-13ZM12 8q-1-6 6-6-1 6-6 6ZM12 8 8 3","rocket":"M7 12Q12 2 22 2q0 10-10 15ZM7 12H2l3-5 6-1m1 11v5l5-3 1-6M7 17l-4 4m13-13h.2","bottle":"M9 3h6m-5 0v4l-3 4v10h10V11l-3-4V3M7 13h10M7 18h10","waves":"M2 6q2.5 3 5 0t5 0 5 0 5 0M2 12q2.5 3 5 0t5 0 5 0 5 0M2 18q2.5 3 5 0t5 0 5 0 5 0","clock":"M21 13a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 2h6m-3 11V8m0 5 4 2M19 6l2-2","snow":"M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m15 5-4-1 1-4M3 14l4 1-1 4m15-5-4 1 1 4","camera":"M4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0","close":"M6 6l12 12M6 18 18 6","play":"M6 3l15 9-15 9Z","paw":"M5 18q0-3 5-6 2-1 4 0 5 3 5 6 0 4-7 2-7 2-7-2ZM3 10v.4m5-5V6m8-1v1m5 4v.4","tap":"M9 12V5a2 2 0 1 1 4 0v6l5 1q3 0 2 4l-2 6H9l-6-8a2 2 0 0 1 3-2l3 3Zm-4-5a6 6 0 1 1 12 0","magnet":"M4 4h5v10a3 3 0 0 0 6 0V4h5v10a8 8 0 0 1-16 0ZM4 9h5m6 0h5","drop":"M12 2q8 9 8 12a8 8 0 1 1-16 0q0-3 8-12ZM8 14q0 4 4 4"}
  function details(game) {
    const title = game.title[lang]
    $('#guide-title').textContent = title
    const content = $('#guide-content')
    const play = link(gameUrl(game),'btn gold',t('Graj','Play'))
    play.prepend(icon('play'))
    const text = create('div','instructions')
    const intro = create('p','intro',game.description[lang])
    text.append(intro)
    if (game.guide?.[lang]?.length) {
      text.append(create('h3','',t('Jak grać?','How to play')))
      const steps = create('ul')
      for (const [i,tip] of game.guide[lang].entries()) {
        const row=create('li','tiprow'), ns='http://www.w3.org/2000/svg', shape=document.createElementNS(ns,'svg'), path=document.createElementNS(ns,'path')
        shape.setAttribute('viewBox','0 0 24 24')
        shape.setAttribute('aria-hidden','true')
        path.setAttribute('d',drawings[game.tipIcons?.[i]]||drawings.star)
        shape.append(path)
        row.append(shape,create('span','',tip))
        steps.append(row)
      }
      text.append(steps)
    }
    const actions = create('div','links')
    for (const a of game.links||[]) actions.append(link(a.url,'',a[lang]))
    const classic = game.leaderboard===undefined || game.leaderboard==='wozek-' ? null : game.leaderboard+'expand'
    if (classic) {
      const legacy = create('button','',t('Ranking w grze','In-game leaderboard'))
      legacy.onclick = () => {
        content.querySelector('video')?.pause()
        $('#'+classic).click()
      }
      actions.prepend(legacy)
    }
    actions.append(link('/liga/?game='+game.id,'',t('Liga Edka','Edek League')))
    text.append(actions)
    const media = create('div','guide-media')
    if (game.video) {
      const video = create('video')
      video.setAttribute('aria-label',title+' · '+t('Film z gry','Gameplay'))
      Object.assign(video,{controls:true,playsInline:true,preload:'none',poster:game.cover,src:game.video})
      if (game.captions) {
        const track = create('track')
        Object.assign(track,{kind:'captions',srclang:'pl',label:'Polski',src:game.captions})
        video.append(track)
      }
      media.append(video)
    } else media.append(img(game.cover,false))
    media.append(play)
    content.replaceChildren(media,text)
    show(guide)
  }
  const step = 6
  let limit = step
  function shuffle(list) {
    const saved = history.state?.homeOrder
    if (saved?.length===list.length && list.every(g=>saved.includes(g.id))) {
      limit = history.state.limit || step
      return [...list].sort((a,b)=>saved.indexOf(a.id)-saved.indexOf(b.id))
    }
    const order = [...list]
    for (let i=order.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1))
      ;[order[i],order[j]] = [order[j],order[i]]
    }
    history.replaceState({...history.state,homeOrder:order.map(g=>g.id)},'')
    return order
  }
  let filter = 'all'
  const norm = s => s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]/g,'')
  const cardNodes = new Map()
  function makeCard(game,index) {
    const name = game.title[lang]
    const item = create('article','game')
    item.id = 'g-'+game.id
    item.dataset.game = game.id
    const go = link(gameUrl(game),'start')
    go.setAttribute('aria-label',t('Graj w ','Play ')+name)
    const art = create('div','art')
    art.append(img(game.cover,index>=4))
    if (game.preview) {
      const video = create('video')
      Object.assign(video,{muted:true,loop:true,playsInline:true,preload:'none',hidden:true})
      video.dataset.preview=game.preview
      video.setAttribute('aria-hidden','true')
      art.append(video)
      preview(go,video)
    }
    const play = create('span','play-dot')
    play.append(icon('play'))
    const caption = create('div','caption')
    caption.append(create('h3','',name),play)
    go.append(art,caption)
    const fav = create('button','fav')
    fav.setAttribute('aria-label',t('Ulubione','Favourites')+' · '+name)
    fav.append(icon('heart'))
    fav.onclick = () => {
      if (!window.EdekWorld?.fav) return sdkError()
      try {
        window.EdekWorld.fav(game.id)
        updateCards()
      } catch { sdkError() }
    }
    const help = create('button','how',t('Jak grać?','How to play'))
    help.setAttribute('aria-haspopup','dialog')
    help.setAttribute('aria-label',help.textContent+' · '+name)
    help.prepend(icon('book'))
    help.onclick = () => details(game)
    const best = create('span','best')
    art.append(best)
    item.append(go,fav,help)
    if (game.mode && game.mode!=='solo') {
      const badge = create('span','pair',game.net?String(game.net)+' ↗':game.mode==='pc'?'2 · PC':game.mode==='turns'?(game.id==='quiz-edka'?'4 ↻':'2 ↻'):'2')
      badge.prepend(icon('duet'))
      badge.title = game.net?t('Prywatny pokój do '+game.net+' osób','Private room for up to '+game.net):modes[game.mode]
      badge.setAttribute('aria-label',badge.title)
      badge.setAttribute('role','img')
      item.append(badge)
    }
    cardNodes.set(game.id,{item,fav,best,searchKey:norm([game.title.pl,game.title.en,game.id].join(' '))})
    return item
  }
  function updateCards() {
    const p = profile()
    let shown = 0
    const query = norm(search?.value||'')
    const selected = category?.value || 'all'
    const wasFocused = document.activeElement?.closest('.game')
    const previous = [...cardNodes.values()].filter(x=>!x.item.hidden)
    for (const game of games) {
      const {item,fav,best,searchKey} = cardNodes.get(game.id)
      const saved = !!p.fav?.includes(game.id)
      fav.setAttribute('aria-pressed',String(saved))
      fav.title = saved?t('Usuń z ulubionych','Remove from favourites'):t('Dodaj do ulubionych','Add to favourites')
      const points = p.best?.[game.id]
      best.hidden = !points
      txt(best,points?t('Rekord ','Best ')+score(game,points):'')
      item.hidden = (home&&shown>=limit) || (filter==='fav'&&!saved)
        || (filter==='duet'&&(!game.mode||game.mode==='solo'))
        || (selected!=='all' && game.category!==selected) || !searchKey.includes(query)
      if (!item.hidden) shown++
    }
    if (home) {
      $('#more').hidden = games.length <= step
      $('#more').textContent = limit>=games.length?t('Pokaż mniej','Show fewer'):t('Pokaż więcej gier','Show more games')
      $('#more').setAttribute('aria-expanded',String(limit>step))
      return
    }
    for (const button of all('[data-filter]')) button.setAttribute('aria-pressed',String(button.dataset.filter===filter))
    txt($('#count'),String(shown))
    $('#count').setAttribute('aria-label',t('Liczba gier','Games found')+' '+shown)
    $('#random').disabled = !shown
    $('#duet-note').hidden = filter!=='duet' || !shown
    $('#empty').hidden = shown>0
    if (!shown) {
      const noFav = filter==='fav' && !games.some(g=>p.fav?.includes(g.id))
      $('#empty h3').textContent = noFav?t('Którą grę lubisz najbardziej?','Which game is your favourite?'):t('Nie ma tu takiej gry','No matching games')
      $('#empty p').textContent = noFav?t('Kliknij serce na okładce, żeby dodać grę do ulubionych.','Tap the heart on a cover to save a favourite.'):t('Zmień filtr albo wpisz inny tytuł.','Change a filter or try a different title.')
    }
    if (wasFocused?.hidden) {
      const current = previous.findIndex(x=>x.item===wasFocused)
      const next = previous.slice(current+1).find(x=>!x.item.hidden) || previous.find(x=>!x.item.hidden)
      ;(next?.fav||$('#reset')).focus()
    }
  }
  function setFilters() {
    const url = new URL(location.href)
    url.hash = filter==='all'?'':filter
    if (category.value==='all') url.searchParams.delete('category')
    else url.searchParams.set('category',category.value)
    history.replaceState(null,'',url)
    updateCards()
  }
  function setupCatalog() {
    const meta=$('script[type="application/ld+json"]')
    const schema=JSON.parse(meta.textContent)
    schema.name=document.title
    schema.description=desc.content
    schema.inLanguage=lang
    schema.isPartOf={'@type':'WebSite',url:'https://edek.kids/',name:'EDEK KIDS'}
    schema.primaryImageOfPage={'@type':'ImageObject',url:$('meta[property="og:image"]').content}
    schema.mainEntity={
      '@type':'ItemList',
      itemListElement:games.map((g,i)=>({'@type':'ListItem',position:i+1,name:g.title[lang],url:'https://edek.kids'+gameUrl(g)}))
    }
    meta.textContent=JSON.stringify(schema)
    const guides = $('#guide-select')
    guides.replaceChildren(new Option(t('Wybierz grę','Choose a game'),''))
    for (const g of [...games].sort((a,b)=>a.title[lang].localeCompare(b.title[lang],lang))) {
      guides.add(new Option(g.title[lang],g.id))
    }
    guides.onchange = () => {
      const game = games.find(g=>g.id===guides.value)
      if (!game && guide.open) guide.close()
    if (game) details(game)
      guides.value=''
    }
    // Keep the four independent game boards and their production data adapters.
    for (const game of games.filter(g=>g.leaderboard!==undefined)) {
      const prefix=game.leaderboard
      const chart=$('#'+prefix+'ranking') || create('div')
      chart.hidden=false
      chart.className='box'
      const heading=link(gameUrl(game),'chart-head')
      heading.append(img(game.cover),create('h3','',game.title[lang]))
      if(prefix==='wozek-'){
        const status=create('p','',t('Wczytuję…','Loading…'))
        status.id=prefix+'ek-status'
        status.setAttribute('role','status')
        const list=create('ol')
        list.id=prefix+'ek-leaders'
        const url=game.links.find(a=>a.url.includes('?ranking')).url
        chart.replaceChildren(status,list,link(url,'more',t('Pełny ranking','All scores')))
        const observer=new IntersectionObserver(entries=>{
          if(!entries[0].isIntersecting)return
          observer.disconnect()
          const adapter=create('script')
          adapter.src='/js/wozek-ranking.js?v=2'
          adapter.onerror=()=>{status.textContent=t('Nie udało się odświeżyć tabeli.','Unable to update scores.')}
          document.head.append(adapter)
        },{rootMargin:'240px'})
        observer.observe(chart)
      }else{
        const button=chart.querySelector('button')
        button.textContent=t('Pełny ranking','All scores')
        button.className='more'
        button.setAttribute('aria-haspopup','dialog')
        button.setAttribute('aria-label',button.textContent+' · '+game.title[lang])
        chart.querySelector('p').textContent=t('Wczytuję…','Loading…')
      }
      chart.prepend(heading)
      $('#charts').append(chart)
    }
    const available = [...new Set(games.map(g=>g.category))]
    category.replaceChildren(new Option(t('Wszystkie rodzaje','All genres'),'all'))
    for (const type of available) category.add(new Option(genres[type]||type,type))
    if (available.includes(params.get('category'))) category.value = params.get('category')
    category.onchange = setFilters
    for (const b of all('[data-filter]')) b.onclick = () => {filter=b.dataset.filter;setFilters()}
    search.oninput = updateCards
    $('#reset').onclick = () => {
      search.value=''
      filter='all'
      category.value='all'
      setFilters()
      $('[data-filter=all]').focus()
    }
    $('#random').onclick = () => {
      const list = all('.game:not([hidden]) .start')
      list[Math.floor(Math.random()*list.length)]?.click()
    }
  }
  function navigateHash() {
    const raw=location.hash.slice(1),map={'we-dwoje':'duet',wyscigi:'racing',przygody:'adventure',zrecznosciowe:'arcade',budowanie:'adventure',logiczne:'puzzle',muzyka:'music'}; const key=Object.hasOwn(map,raw)?map[raw]:raw
    if (key==='rodzice') {
      $('#rodzice').open=true
      $('#rodzice').scrollIntoView()
      return
    }
    if(!cards) return
    const game = games.find(g=>g.id===key || g.anchors?.includes(key))
    if (catalog) {
      filter = ['duet','fav'].includes(key)?key:'all'
      if (Object.hasOwn(genres,key)) category.value=key
    }
    if (home&&key.startsWith('g-')) limit=games.length
    updateCards()
    if (!game && guide.open) guide.close()
    if (game) details(game)
    else if (key==='zwiastun') trailer()
    else if (key.startsWith('g-')) document.getElementById(key)?.scrollIntoView({block:'center'})
    else if (catalog && (key==='katalog'||filter!=='all'||Object.hasOwn(genres,key))) $('#gry').scrollIntoView()
    else if (['ogladaj','gry','rolki','pytania','rankingi','jak-grac'].includes(key)) document.getElementById(key)?.scrollIntoView()
  }
  function displayProfile(){
    const p = profile()
    txt($('#account'),(p.logged || guestLAN)?t('Mój profil','My profile'):t('Zaloguj do Edek World','Sign in to Edek World'))
    if (cards && games.length) updateCards()
    if (!board) return
    txt($('#alias'),p.alias||t('Gracz','Player'))
    txt($('#avatar'),p.avatar||'★')
    txt($('#status'),p.logged?t('Profil Edek World','Edek World profile'):t('Gość na tym urządzeniu','Guest on this device'))
    txt($('#points'),fmt(p.points||0))
    txt($('#coins'),fmt(p.coins||0))
    txt($('#stars'),fmt(p.stars||0)+(games.length?'/'+games.length:''))
    txt($('#join'),(guestLAN||p.joined)?t('Moje wyniki','My scores'):t('Dołącz do ligi','Join the league'))
    const id = window.EdekWorld?.today?.()
    const game = games.find(g=>g.id===id)
    $('.quest').hidden = !game
    if (!game) return
    const daily = $('#mission')
    daily.href = local(gameUrl(game))
    daily.replaceChildren(img(game.cover,false),create('strong','',game.title[lang]),create('span','',p.daily?t('Misja wykonana!','Mission complete!'):t('Zdobądź punkty i odbierz 40 monet.','Score points to earn 40 coins.')))
    daily.append(icon('arrow'))
  }
  let period = params.get('period')==='all'?'all':'week'
  let revision = 0
  async function results() {
    if (!board || !games.length) return
    const ticket = ++revision
    const id = $('#game-list').value
    const game = games.find(g=>g.id===id)
    board.setAttribute('aria-busy','true')
    board.replaceChildren(create('p','pending',t('Wczytuję wyniki…','Loading scores…')))
    try {
      const data = await window.EdekWorld.leaders(id,period)
      if(ticket!==revision) return
      if(!Array.isArray(data.rows)) throw Error('Invalid results')
      if(!data.rows.length) {
        const empty = create('div','empty')
        empty.append(icon('cup'),create('h3','',t('Kto będzie pierwszy?','Who will go first?')),
          create('p','',guestLAN?t('Zagraj, aby zapisać pierwszy wynik na tym urządzeniu.','Play to set your first score on this device.'):t('Zagraj i dodaj wynik do ligi.','Play a game and post your score to the league.')),
          link(game?gameUrl(game):'/gry/','btn gold',game?t('Zagraj','Play now'):t('Wybierz grę','Pick a game')))
        board.replaceChildren(empty)
        return
      }
      const table = create('table')
      const head = table.createTHead().insertRow()
      for(const s of [t('Miejsce','Rank'),t('Gracz','Player'),t('Wynik','Score')]) head.append(create('th','',s))
      const body = table.createTBody()
      const row = (entry,rank,mine=entry.mine) => {
        const tr = body.insertRow()
        if (mine) tr.className='mine'
        tr.insertCell().append(create('span','place',String(rank)))
        tr.insertCell().textContent=(entry.name||entry.nick||t('Gracz','Player'))+(mine?t(' (Ty)',' (You)'):'')
        tr.insertCell().textContent=score(game,entry.score)
      }
      data.rows.forEach((entry,i)=>row(entry,i+1))
      if (data.rank>data.rows.length && data.own) row({...data.own,name:profile().alias||data.own.name},data.rank,true)
      board.replaceChildren(table)
    } catch {
      if(ticket!==revision) return
      const retry=create('button','btn violet',t('Spróbuj ponownie','Retry'))
      retry.onclick = results
      const offline=create('div','empty')
      offline.append(create('h3','',t('Nie udało się pobrać wyników','Could not load scores')),
        create('p','',t('Możesz dalej grać i sprawdzić wyniki później.','You can keep playing and check back later.')),retry)
      board.replaceChildren(offline)
    } finally { if(ticket===revision) board.setAttribute('aria-busy','false') }
  }
  function setupLeague(){
    const list=$('#game-list')
    list.replaceChildren(new Option(t('Wszystkie gry','All games'),'all'))
    const ordered = [...games].sort((a,b)=>a.title[lang].localeCompare(b.title[lang],lang))
    for (const g of ordered) list.add(new Option(g.title[lang],g.id))
    if (games.some(g=>g.id===params.get('game'))) list.value = params.get('game')
    function change(){
      const url=new URL(location.href)
      if(list.value==='all') url.searchParams.delete('game')
      else url.searchParams.set('game',list.value)
      if(period==='week') url.searchParams.delete('period')
      else url.searchParams.set('period',period)
      history.replaceState(null,'',url)
      for (const b of all('[data-period]')) b.setAttribute('aria-pressed',String(period===b.dataset.period))
      results()
    }
    list.onchange=change
    for(const b of all('[data-period]')) b.onclick=()=>{period=b.dataset.period;change()}
    change()
  }
  function trailer(){
    $('#video-title').textContent = t('Turbo Deska, Dziki do lasu! i Farma Edka','Turbo Board, Back to the Woods! and Edek’s Farm')
    const video=create('video')
    Object.assign(video,{controls:true,playsInline:true,poster:'/klipy/gry.webp',src:'/klipy/gry.mp4?v=3'})
    const track=create('track')
    Object.assign(track,{kind:'captions',srclang:'pl',label:'Polski',src:'/klipy/gry.vtt?v=3'})
    video.append(track)
    $('#stage').replaceChildren(video)
    $('.player-controls').hidden=true
    player.classList.remove('vertical')
    show(player)
    video.play().catch(()=>{})
  }
  function preview(button,video){
    video.hidden=true
    function start(e){
      if(reduced||e.pointerType==='touch'||document.hidden||$('dialog[open]'))return
      stopPreviews()
      if(!video.src)video.src=video.dataset.preview
      video.muted=true
      video.onplaying=()=>{if(!video.paused)video.hidden=false}
      video.play().catch(()=>{})
    }
    button.onpointerenter=button.onfocus=start
    button.onpointerleave=button.onblur=()=>{video.pause();video.hidden=true}
  }
  function media(){
    let index=-1
    const rail=$('.reels')
    const shorts=all('.short').filter(el=>new Date(el.dataset.date+'T17:45:00+01:00')<=Date.now()).reverse()
    function film(button){
      index=shorts.indexOf(button)
      const key=button.dataset.film
      const name=button.getAttribute('aria-label')||button.innerText
      const frame=create('iframe')
      frame.title=name
      frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
      frame.referrerPolicy='strict-origin-when-cross-origin'
      frame.src='https://www.youtube-nocookie.com/embed/'+key+'?autoplay=1&rel=0&playsinline=1'
      $('#video-title').textContent=name
      $('#stage').replaceChildren(frame)
      $('#youtube').href='https://www.youtube.com/watch?v='+key
      $('.player-controls').hidden=false
      $('#another').hidden=index<0
      player.classList.toggle('vertical',index>=0)
      show(player)
    }
    $('#another').onclick=()=>film(shorts[(index+1)%shorts.length])
    for(const el of shorts) {
      el.hidden=false
      el.prepend(img('/img/pion/'+el.dataset.img+'.jpg'))
      if (['tecza','deszcz','wulkan','prad','ksiezyc','zeby','kompas'].includes(el.dataset.img)) {
        const v=create('video')
        Object.assign(v,{muted:true,loop:true,playsInline:true,preload:'none'})
        v.setAttribute('aria-hidden','true')
        v.dataset.preview='/klipy/'+el.dataset.img+'.mp4'
        el.append(v)
      }
      rail.append(el)
    }
    for(const button of all('[data-film]')){
      button.onclick=()=>film(button)
      const video=button.querySelector('video')
      if(video)preview(button,video)
    }
    function arrows(){
      $('.previous').disabled=rail.scrollLeft<2
      $('.next').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2
    }
    all('.scroll').forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*rail.clientWidth*.8,behavior:reduced?'instant':'smooth'}))
    new ResizeObserver(arrows).observe(rail)
    rail.addEventListener('scroll',arrows,{passive:true})
    arrows()
  }
  if(home) media()
  if($('[data-trailer]')) $('[data-trailer]').onclick=trailer
  addEventListener('edek:profile',()=>{displayProfile();results()})
  addEventListener('pageshow',e=>{if(e.persisted){displayProfile();results()}})
  addEventListener('hashchange',navigateHash)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreviews()})
  async function load() {
    $('#catalog-error').hidden=true
    try {
      const response=await fetch('/portal/games.json',{cache:'no-cache'})
      if(!response.ok)throw Error('Missing game list')
      const list=await response.json()
      if(!Array.isArray(list)||!list.length||!list.every(g=>/^[a-z0-9-]+$/.test(g.id)&&g.title?.[lang]&&g.cover))throw Error('Invalid game list')
      games=home?shuffle(list):list
      if(board) setupLeague()
      else {
        cardNodes.clear()
        cards.replaceChildren(...games.map(makeCard))
        if(catalog)setupCatalog()
        else $('#more').onclick=()=>{
          const first=limit
          limit=limit>=games.length?step:Math.min(games.length,limit+step)
          history.replaceState({...history.state,limit},'')
          updateCards()
          if(limit>step) cards.children[first]?.querySelector('a').focus()
          else $('#more').scrollIntoView({block:'center'})
        }
        cards.setAttribute('aria-busy','false')
      }
      displayProfile()
      navigateHash()
    } catch(error) {
      console.error(error)
      $('#catalog-error').hidden=false
      cards?.setAttribute('aria-busy','false')
    }
  }
  $('#retry').onclick=load
  displayProfile()
  load()
})()

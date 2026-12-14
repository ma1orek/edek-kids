(() => {
  'use strict'
  // Only live room games, matching edek-online/worker/party.json. Local duo stays separate.
  const games = {
    "sniezki": [4,"Śnieżki","Snowballs"],
    "ekipa-od-sniegu": [5,"Ekipa od śniegu","Snow Crew"],
    "truck": [5,"EDEK TRUCK","EDEK TRUCK"],
    "akwarium": [5,"Akwarium","Aquarium"],
    "misie-u-lekarza": [4,"Misie u lekarza","Teddy Clinic"],
    "straz-pozarna": [5,"Straż pożarna","Fire Brigade"],
    "restauracja": [4,"Restauracja Babci","Grandma’s Restaurant"],
    "supermarket": [5,"Supermarket","Supermarket"],
    "fabryka-zabawek": [4,"Fabryka zabawek","Toy Factory"],
    "chowany": [5,"Chowany","Prop Hideout"],
    "policjanci-i-zlodzieje": [20,"Policjanci i złodzieje","Cops and Robbers"],
    "kamper-na-spolke": [5,"Kamper na spółkę","Camper Crew"],
    "gdzie-jest-edek": [5,"Gdzie jest Edek?","Where is Edek?"],
    "owocki": [4,"Owocki","Fruit Splash"],
    "gromada": [20,"Gromada","The Crowd"],
    "tsunami": [5,"TSUNAMI","Tsunami"],
    "tor-dla-chomika": [4,"Tor dla chomika","Hamster Run"],
    "korki": [4,"KORKI","Cat Jam"],
    "budowa": [5,"BUDOWA","Construction"],
    "wielka-ucieczka": [5,"Wielka ucieczka","The Great Escape"],
    "gaski": [5,"Gąski","Goslings"],
    "magazynier": [5,"Magazynier","Warehouse"],
    "remont": [4,"REMONT","Renovation"],
    "kopalnia": [5,"Kopalnia","Mine"],
    "moja-wyspa": [5,"Rozbitkowie","Castaways"],
    "rozbiorka": [5,"Rozbiórka","Wrecking Crew"],
    "port": [5,"PORT","Harbour"],
    "jedno-cialo": [4,"Jedno ciało","One Body"],
    "kolorowe-kulki": [5,"Kolorowe kulki","Marble Falls"],
    "satysfakcja": [4,"Satysfakcja ASMR","Satisfaction ASMR"],
    "fabryka-robotow": [5,"Fabryka Robotów","Robot Factory"],
    "kosiarka": [5,"Kosiarka","Mower"],
    "schronisko": [5,"Schronisko","Pet Shelter"],
    "wyspa-znika":[20,"Wyspa znika","Sinking Island"],
    "wielki-karton": [20,"Wielki Karton","Big Box"],
    "kolor":[20,"KOLOR!","COLOUR!"],
    "wielki-plac-budowy":[20,"Wielki plac budowy","The Big Build"],
    "lotnisko": [5,"Lotnisko","Airport"],
    "winda-do-chmur": [4,"Winda do chmur","Elevator to the Clouds"],
    "laweta": [5,"Laweta","Recovery Truck"],
    "fabryka-czekolady": [5,"Fabryka czekolady","Chocolate Factory"],
    "czerwone-zielone":[20,"Czerwone Zielone","Red Light Green Light"],
    "drwal": [4,"Drwal","Lumberjack"],
    "pociag-bez-hamulcow": [5,"Pociąg bez hamulców","Runaway Train"],
    "squishy":[4,"Squishy","Squishy"],
    "krol-kanapy": [10,"Król Kanapy","Sofa King"],
    "krol-gory": [20,"Król Góry","King of the Hill"],
    "ostatni-na-tratwie": [20,"Ostatni na tratwie","Last on the Raft"],
    "glina":[4,"Glina","Clay"],
    "przeprowadzka-gigantow": [5,"Przeprowadzka gigantów","Giant Movers"],
    "zlomowisko": [5,"Złomowisko","Scrapyard"],
    "edek-miasto": [4,"EDEK Miasto","Edek City"],
    "traktor-edka": [4,"Traktor Edka","Edek’s Tractor"],
    "minigolf": [4,"Minigolf","Minigolf"],
    "pociag-donikad": [4,"Pociąg donikąd","Runaway Railway"],
    "edek-party": [4,"EDEK Party","EDEK Party"],
    "piaskownica": [4,"Piaskownica","Sandcastle Bay"],
    "dobranoc-edku": [2,"Dobranoc Edku","Goodnight Edek"],
    "wyspa-edka": [4,"Wyspa Edka","Edek Island"],
    "edek-kurier": [4,"Edek Kurier","Edek Express"],
    "edek-lampiony": [4,"Szlak lampionów","Lantern Trail"],
    'ubieramy-edka': [4, 'Ubieramy Edka', 'Dress Up Edek'],
    'edek-parkour': [4, 'EDEK Parkour', 'Edek Parkour'],
    'kto-tak-robi': [2, 'Kto tak robi?', 'What Makes That Sound?'],
    'turbo-snieg': [4, 'Turbo Śnieg', 'Turbo Snow'],
    'moje-zoo': [4, 'Moje Zoo', 'My Zoo'],
    'edek-kart': [4, 'EDEK Kart', 'EDEK Kart'],
    'edek-band': [4, 'EDEK Band', 'EDEK Band'],
    'galaretkowe-edki': [4, 'Galaretkowe Edki', 'Jelly Eds'],
    'magiczne-ksztalty': [2, 'Magiczne kształty', 'Magic Shapes'],
    'skarby-edka': [4, 'Skarby Edka', 'Treasure Hunt'],
    'edek-szczyt': [4, 'EDEK Szczyt', 'Edek Summit'],
    'domki-edka': [4, 'Domki Edka', 'Edek’s Playhouses'],
    'pociag-kolorow': [2, 'Pociąg kolorów', 'Colour Train'],
    'tajny-rysunek': [2, 'Tajny Rysunek', 'Secret Sketch'],
    'edek-mowi': [2, 'Edek mówi', 'Edek Says'],
    'zwierzakowo': [2, 'Zwierzakowo', 'Pet Town'],
    'ogrodek-edka': [4, 'Ogródek Edka', 'Edek’s Garden'],
    'wesole-cyferki': [2, 'Wesołe cyferki', 'Happy Numbers'],
    'klocki-3d-edka': [4, 'Klocki 3D Edka', 'Edek Bricks'],
    'wielka-zjezdzalnia': [4, 'Wielka Zjeżdżalnia', 'Mega Slide'],
    'magiczna-kolorowanka': [4, 'Magiczna kolorowanka', 'Magic Colours'],
    'neon-drift': [4, 'NEON Drift', 'NEON Drift'],
    'edek-na-linie': [4, 'Edek na linie', 'Edek on a Line'],
    'warcaby-edka': [2, 'Warcaby Edka', 'Edek’s Checkers'],
    'cymbergaj-edka': [2, 'Cymbergaj Edka', "Edek's Air Hockey"],
    'mistrz-wiezy': [4, 'Mistrz Wieży', 'Tower Master'],
    'turbo-basket': [2, 'Turbo Basket', 'Turbo Basket'],
    'ping-pong-edka': [2, 'Ping-pong Edka', "Edek's Table Tennis"],
    'szachy-edka': [2, 'Szachy Edka', 'Edek Chess'],
    'kanapa': [2, 'Wnosimy razem!', 'Carry Crew!'],
    'balonowe-sumo': [4, 'Balonowe sumo', 'Bubble Bump'],
    'turbo-gol': [2, 'Turbo Gol', 'Turbo Goal'],
    'robot-rush': [4, 'Mayhem Dash', 'Mayhem Dash'],
    'wodna-arena': [4, 'Wodna arena', 'Splash Squad'],
    'edek-stars': [4, 'Edek Stars', 'Edek Stars'],
    'wyspy-przyjazni': [2, 'Wyspy Przyjaźni', 'Friendship Islands'],
    'quiz-edka': [4, 'Wielki quiz Edka', 'Edek’s Big Quiz'],
    'kolorowy-szal': [2, 'Kolorowy Szał', 'Colour Rush'],
    'turbo-deska': [2, 'Turbo Deska', 'Turbo Board'],
    'turbo-wozek': [2, 'Turbo Wózek', 'Turbo Cart'],
    'edek-geo': [2, 'EDEK Geo 2.0', 'EDEK Geo 2.0'],
    'kontra-ges': [2, "Edek kontra Gęś", "Edek vs Goose"],
    'podloga-to-lawa': [2, "Podłoga to lawa", "The Floor Is Lava"],
    'mega-magnes': [2, "Mega Magnes", "Mega Magnet"],
    'bar-mleczny': [2, "Bar mleczny Edka", "Edek’s Polish Diner"],
    'noc-w-muzeum': [4, "Noc w muzeum", "Museum After Dark"],
    'lody-gigant': [4, "Lody Gigant", "Mega Scoops"],
    'glebia': [4, "Ocean Światła", "Ocean of Light"],
    'fryzjer-edek': [4, "Edek fryzjer", "Edek’s Salon"],
    'mega-myjnia': [4, "Mega Myjnia", "Super Wash"],
    'na-rybach': [4, "Edek na rybach", "Fishing with Edek"],
    'rozmontuj-edka': [4, "Edek w rozsypce", "Edek Goes to Pieces"],
    'edek-rush': [4, "Edek Rush", "Edek Rush"],
    'pod-ziemia': [4, "Edek pod ziemią", "Edek Digs Deep"],
    'sciana-nadchodzi': [2, 'Ściana nadchodzi!', 'Strike a Pose!']
  }
  // Katalog i strona główna czytają tę listę, żeby oznaczyć gry z pokojami online.
  window.edekOnlineGames = games
  const lang = () => document.documentElement.lang === 'pl' ? 'pl' : 'en'
  const label = (pl, en) => '<span data-l="pl">' + pl + '</span><span data-l="en">' + en + '</span>'
  const globe = '<svg class="symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>'
  const room = slug => '/gry/' + slug + '/?lang=' + lang() + '#nowy-pokoj'
  const players = max => {
    const count = max === 2 ? '2' : '2-' + max
    return '<span class="ew-player-count">' + label(count + ' graczy', count + ' players') + '</span>'
  }

  // Kolejność tabulatora ma odpowiadać temu, co widać na karcie, również bez pokoju.
  for (const start of document.querySelectorAll('#gry .game-tile .zone-play a.game-start')) {
    const play = start.parentElement
    const help = play.querySelector('.zone-help')
    if (help && help !== play.lastElementChild) play.append(help)
    const slug = start.pathname.split('/')[2]
    if (!Object.hasOwn(games, slug) || play.querySelector('.ew-game-online')) continue
    const [max, pl, en] = games[slug]
    const shortcut = document.createElement('a')
    shortcut.className = 'ew-game-online'
    shortcut.href = room(slug)
    shortcut.innerHTML = globe + label('Zagraj online', 'Play online') + players(max) +
      '<span class="game-sr">' + label(pl, en) + '</span>'
    start.after(shortcut)
  }

  const menu = document.getElementById('ew-online')
  const open = document.getElementById('ew-online-open')
  const grid = document.getElementById('ew-online-games')
  const join = document.getElementById('ew-online-join')
  if (!menu || !open || !grid || !join) return

  const normal = s => s.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
  for (const [slug, [max, pl, en]] of Object.entries(games)) {
    const tile = document.createElement('a')
    tile.href = room(slug)
    tile.dataset.names = normal(pl+' '+en)
    tile.dataset.players = max
    const cover = slug === 'turbo-deska' ? 'podglad.jpg' : (slug === 'restauracja' || slug === 'supermarket' || slug === 'fabryka-zabawek' || slug === 'policjanci-i-zlodzieje') && lang() === 'en' ? 'cover-en.webp' : 'cover.webp'
    const poster = document.getElementById(slug)?.querySelector('.game-poster')?.src || '/gry/' + slug + '/' + cover
    tile.innerHTML = '<img loading="lazy" decoding="async" src="' + poster + '" width="320" height="180" alt="">' +
      '<span class="ew-game-name">' + label(pl, en) + '</span>' + players(max)
    grid.append(tile)
  }

  // Match PL / EN titles including searches without Polish accents.
  const search = document.getElementById('online-search')
  const filters = Array.from(menu.querySelectorAll('[data-capacity]'))
  const empty = document.getElementById('online-empty')
  let capacity = 0
  function filterGames() {
    const query = normal(search.value)
    for (const button of filters) button.setAttribute('aria-pressed',String(Number(button.dataset.capacity)===capacity))
    let count = 0
    for (const tile of grid.children) {
      tile.hidden = !!(capacity && Number(tile.dataset.players)!==capacity) || !tile.dataset.names.includes(query)
      if (!tile.hidden) count++
    }
    empty.hidden = count!==0
    document.getElementById('online-number').textContent = count
  }
  if (search) {
    search.addEventListener('input',filterGames)
    for (const btn of filters) btn.onclick = () => { capacity=Number(btn.dataset.capacity);filterGames() }
    document.getElementById('online-reset').onclick = () => { search.value='';capacity=0;filterGames();search.focus() }
    filterGames()
  }


  function show() {
    if (search) {
      search.placeholder = lang()==='pl' ? 'Szukaj gry' : 'Find a game'
      search.setAttribute('aria-label',search.placeholder)
      search.value='';capacity=0;filterGames()
    }
    for (const tile of grid.children) {
      const url = new URL(tile.href)
      url.searchParams.set('lang',lang())
      tile.href = url.href
      if (url.pathname === '/gry/chowany/') tile.querySelector('img').src = url.pathname + (lang() === 'en' ? 'cover-en.webp' : 'cover.webp')
      if (url.pathname === '/gry/gromada/') tile.querySelector('img').src = url.pathname + (lang() === 'en' ? 'cover-en.webp' : 'cover.webp')
      if (url.pathname === '/gry/policjanci-i-zlodzieje/') tile.querySelector('img').src = url.pathname + (lang() === 'en' ? 'cover-en.webp' : 'cover.webp')
      if (url.pathname === '/gry/korki/') tile.querySelector('img').src = url.pathname + (lang() === 'en' ? 'cover-en.webp' : 'cover.webp')
      if (url.pathname === '/gry/gdzie-jest-edek/') tile.querySelector('img').src = url.pathname + (lang() === 'en' ? 'cover-en.webp' : 'cover.webp')
      if (url.pathname === '/gry/wielka-ucieczka/') tile.querySelector('img').src = url.pathname + (lang() === 'en' ? 'cover-en.webp' : 'cover.webp')
      if (url.pathname === '/gry/fabryka-zabawek/') tile.querySelector('img').src = url.pathname + (lang() === 'en' ? 'cover-en.webp' : 'cover.webp')
    }
    join.href = '/graj/?lang=' + lang() + '#kod'
    menu.showModal()
    menu.scrollTop = 0
  }
  open.addEventListener('click', show)
  document.getElementById('room-create')?.addEventListener('click', show)
  // Wejście z profilu. Po zamknięciu można wrócić do katalogu.
  function fromProfile() {
    if (location.hash === '#online' && !menu.open) show()
  }
  menu.addEventListener('close', () => {
    if (location.hash === '#online') history.replaceState(null, '', location.pathname + location.search)
  })
  window.addEventListener('hashchange', fromProfile)
  window.addEventListener('pageshow', fromProfile)
  if (document.readyState === 'complete') fromProfile()

  // strefa.js builds the floating navigation after this script.
  document.addEventListener('DOMContentLoaded', () => {
    const quick = document.querySelector('#gry .zone-quick')
    if (!quick) return
    const online = document.createElement('button')
    online.type = 'button'
    online.className = 'ew-quick-online'
    online.setAttribute('aria-haspopup', 'dialog')
    online.setAttribute('aria-controls', menu.id)
    online.append(open.querySelector('svg').cloneNode(true), 'Online')
    online.addEventListener('click', show)
    quick.querySelector('button').after(online)
  }, { once: true })
})()

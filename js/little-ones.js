(() => {
  // Secondary category shared by the homepage and the library. Only tag cards
  // already present on the page. strefa.js reads these tags to count and filter.
  const key = 'dla-najmlodszych'
  const label = document.querySelector('#gry [data-game-label="' + key + '"], #gry a[href$="#' + key + '"]')
  if (!label) return
  const games = new Set([
    'edek-mowi', 'wesole-cyferki', 'pociag-kolorow', 'kto-tak-robi', 'magiczne-ksztalty',
    'magiczna-kolorowanka', 'tajny-rysunek', 'zwierzakowo', 'ogrodek-edka', 'domki-edka',
    'fryzjer-edek', 'mega-myjnia'
  ])
  for (const card of document.querySelectorAll('#gry .game-tile')) {
    const categories = (card.dataset.categories || '').split(' ')
    if (!categories.includes(key)) {
      if (!games.has(card.id)) continue
      card.dataset.categories = [...categories, key].join(' ').trim()
    }
    const badge = document.createElement('span')
    badge.className = 'little-badge'
    badge.append(...Array.from(label.children, el => el.cloneNode(true)))
    card.querySelector('.game-body')?.prepend(badge)
  }
})()

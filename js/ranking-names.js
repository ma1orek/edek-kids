// Match only the seeded profiles by badge and original nickname.
// Farm rows have no level in the league, level 0 in the Cup and positive levels in story mode.
(() => {
  const aliases = new Map([
    ['turbo:809465:BOTLis', 'AdamS'],
    ['turbo:117599:BOTJeż', 'Maslo1'],
    ['farm-league:494797:BOT Miś', 'KubaK'],
    ['farm-league:653101:BOT Jeż', 'Zuzia7'],
    ['farm-league:11641:BOT Lis', 'Kaktus'],
    ['farm-0:494797:BOT Miś', 'Limonka'],
    ['farm-0:653101:BOT Jeż', 'MatiX'],
    ['farm-0:11641:BOT Lis', 'Piksel9'],
    ['farm-1:494797:BOT Miś', 'Bruno8'],
    ['farm-1:653101:BOT Jeż', 'Iskra'],
    ['farm-1:11641:BOT Lis', 'Chrupcio']
  ])
  const nick = (game, row) => {
    const board = game === 'farm' ? 'farm-' + (row.level ?? 'league') : game
    return aliases.get(board + ':' + row.badge + ':' + row.nick)
  }
  window.edekComputerName = nick

  // Describe only the positions currently visible, including in the top-five preview.
  window.edekRankingNote = (list, game, rows) => {
    const places = rows.flatMap((row, i) => nick(game, row) ? [String(i + 1)] : [])
    const previous = list.nextElementSibling
    if (previous?.classList.contains('ranking-note')) previous.remove()
    if (!places.length) return
    const pl = document.documentElement.lang === 'pl'
    const note = document.createElement('small')
    note.className = 'ranking-note'
    note.style.cssText = 'display:block;font-size:.84em;line-height:1.35;margin:.38em 0 .65em;text-align:center'
    if (places.length === rows.length) {
      note.textContent = pl ? 'Pobij wyniki komputera!' : 'Beat the computer’s scores!'
    } else {
      const positions = new Intl.ListFormat(pl ? 'pl' : 'en').format(places)
      const label = pl
        ? (places.length === 1 ? 'Komputer zajmuje miejsce ' : 'Komputer zajmuje miejsca ')
        : (places.length === 1 ? 'The computer holds place ' : 'The computer holds places ')
      note.textContent = label + positions + '.'
    }
    list.after(note)
  }
})()

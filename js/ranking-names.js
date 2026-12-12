// These five computer profiles share three display names across games.
// Match the original name and the game-specific badge, never a player's name alone.
(() => {
  const aliases = new Map([
    ['turbo:809465:BOTLis', 'AdamS'],
    ['turbo:117599:BOTJeż', 'Maslo1'],
    ['farm:11641:BOT Lis', 'AdamS'],
    ['farm:653101:BOT Jeż', 'Maslo1'],
    ['farm:494797:BOT Miś', 'KubaK']
  ])
  const nick = (game, row) => aliases.get(game + ':' + row.badge + ':' + row.nick)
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

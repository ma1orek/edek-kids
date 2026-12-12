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
  window.edekComputerName = (game, row) => {
    const name = aliases.get(game + ':' + row.badge + ':' + row.nick)
    return name && name + ' 🤖'
  }
})()

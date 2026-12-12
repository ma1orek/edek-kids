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
})()

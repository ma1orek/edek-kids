// Te same trzy gry na stronie mają osobne silniki lokalne i wspólną wersję sieciową Edek World.
// Wybieramy dokładnie jeden silnik przed utworzeniem kontekstu WebGL. Na stronie zostają
// aktualne tryby jednoosobowe, rozgrywka na kanapie, zapis postępów i tablice wyników.
(() => {
 const en = document.documentElement.lang === 'en'
 const local = document.currentScript.dataset.local
 const hash = location.hash.slice(1)
 const online = hash === 'online' || hash === 'kod' || hash === 'nowy-pokoj' || new URLSearchParams(hash).has('party') || /^[a-z0-9]{12}$/i.test(hash)
 const base = '/gry/turbo-gol/duet/'
 const game = document.createElement('script')

 if (online) {
   window.ewLanguage = en ? 'en' : 'pl'
   document.querySelector('link[href^="/duet/gra.css"]').href = base + 'sieciowa.css?v=46c50e64'
   document.getElementById('dialog').append(document.getElementById('duetHelp').content)
   game.src = base + 'sieciowa.js?v=002392a0'
   // Anulowanie otwarcia pustego pokoju powinno przywrócić aktualne wydanie gry lokalnej.
   addEventListener('DOMContentLoaded', () => {
     const dialog = document.getElementById('ew-party')?.shadowRoot?.querySelector('dialog')
     dialog?.addEventListener('close', () => {
       if (window.EdekParty?.state.connected || !['#online', '#kod'].includes(location.hash)) return
       history.replaceState(null, '', location.pathname + location.search)
       location.reload()
     })
   })
 } else {
   const a = document.createElement('a')
   a.id = 'duetOnline'
   a.href = '?lang=' + (en ? 'en' : 'pl') + '#online'
   a.textContent = en ? 'Play online' : 'Zagraj online'
   a.addEventListener('click', event => {
     if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return
     event.preventDefault()
     // Również przy identycznym ?lang=, gdy przeglądarka zmieniłaby wyłącznie fragment.
     history.pushState(null, '', a.href)
     location.reload()
   })
   document.querySelector('.begin').after(a)
   // Obsłuż również pokój otwarty bezpośrednio przez API klienta, spoza przycisku gry.
   addEventListener('edek:party', event => {
     if (event.detail.type !== 'state' || !event.detail.state.connected) return
     const room = event.detail.state.room
     if (!/^[A-HJ-NP-Z2-9]{12}$/.test(room)) return
     history.replaceState(null, '', '#party=' + room)
     location.reload()
   })
   game.src = local
 }
 document.body.append(game)
})()

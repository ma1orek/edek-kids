(() => {
  const mast = document.querySelector('.mast')
  const toggle = mast?.querySelector('#hamb')
  if (!toggle) return
  function openMenu(open) {
    toggle.setAttribute('aria-expanded', String(open))
    mast.classList.toggle('open', open)
  }
  toggle.addEventListener('click', () => openMenu(!mast.classList.contains('open')))
  document.addEventListener('click', event => {
    if (!mast.contains(event.target)) openMenu(false)
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mast.classList.contains('open')) {
      openMenu(false)
      toggle.focus()
    }
  })
  matchMedia('(max-width: 600px)').addEventListener('change', () => openMenu(false))
  toggle.hidden = false
  mast.classList.add('menu-ready')
})();

// Shared search is optional. Keep the menu working if the module is unavailable.
import('/js/szukaj.js?v=1').catch(()=>{})

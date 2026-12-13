/* Artykuły o grach i huby: przyciski udostępniania (WhatsApp, Messenger/Facebook, kopiuj link, Web Share API),
   przycisk „Graj” w wybranym języku i przełącznik PL/EN na prostych stronach. Bez ciasteczek i bez zewnętrznych skryptów. */
(() => {
  'use strict'
  const html = document.documentElement
  const lang = () => (/^en/i.test(html.lang) ? 'en' : 'pl')

  // przełącznik języka na stronach bez przygoda.js (np. ODLOT)
  const sw = document.getElementById('ea-locale')
  if (sw) {
    let l
    try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('edek.lang') } catch (e) {}
    const set = v => { html.lang = v === 'en' ? 'en' : 'pl'; sw.textContent = html.lang === 'pl' ? 'EN' : 'PL' }
    set(l || html.lang)
    sw.addEventListener('click', () => {
      set(lang() === 'pl' ? 'en' : 'pl')
      try { localStorage.setItem('edek.lang', html.lang) } catch (e) {}
    })
  }

  // „Graj” prowadzi do gry w języku strony
  function play() {
    for (const a of document.querySelectorAll('a.ea-play[data-en]')) {
      if (!a.dataset.pl) a.dataset.pl = a.getAttribute('href')
      a.setAttribute('href', lang() === 'en' ? a.dataset.en : a.dataset.pl)
    }
  }
  play()
  new MutationObserver(play).observe(html, { attributes: true, attributeFilter: ['lang'] })

  const mobile = matchMedia('(pointer: coarse)').matches
  const link = (box, src) => {
    const u = new URL(box.dataset.url)
    u.searchParams.set('utm_source', src)
    u.searchParams.set('utm_medium', 'udostepnij')
    u.searchParams.set('utm_campaign', box.dataset.c || 'edek')
    return u.toString()
  }
  const text = box => (lang() === 'en' ? box.dataset.tEn : box.dataset.tPl) || document.title

  for (const box of document.querySelectorAll('.ea-share')) {
    const out = box.querySelector('.ea-ok')
    const say = (pl, en) => { if (out) out.textContent = lang() === 'en' ? en : pl }
    const wa = box.querySelector('.ea-wa'), ms = box.querySelector('.ea-ms')
    if (wa) wa.addEventListener('click', () => { wa.href = 'https://wa.me/?text=' + encodeURIComponent(text(box) + ' ' + link(box, 'whatsapp')) })
    if (ms) {
      if (mobile) ms.textContent = 'Messenger'
      ms.addEventListener('click', e => {
        if (mobile) {
          e.preventDefault()
          location.href = 'fb-messenger://share/?link=' + encodeURIComponent(link(box, 'messenger'))
        } else {
          ms.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(link(box, 'facebook'))
        }
      })
    }
    const copy = box.querySelector('.ea-copy')
    if (copy) copy.addEventListener('click', async () => {
      const u = link(box, 'kopiuj')
      try { await navigator.clipboard.writeText(u); say('Link skopiowany. Wklej go w wiadomości.', 'Link copied. Paste it into a message.') }
      catch (e) { say('Skopiuj ten link: ' + u, 'Copy this link: ' + u) }
    })
    const nat = box.querySelector('.ea-native')
    if (nat && navigator.share) {
      nat.hidden = false
      nat.addEventListener('click', () => {
        navigator.share({ title: text(box), text: text(box), url: link(box, 'udostepnij') }).catch(() => {})
      })
    }
  }
})()

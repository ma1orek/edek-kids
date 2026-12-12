/* EDEK Kids: Google Analytics 4, własna usługa „EDEK Kids (edek.kids)” (konto merarobots, G-V5752XT32Z; od 12.12.2026 osobno od stron MERA).
   Działa tylko po zgodzie rodzica z paska na dole strony. Przed zgodą i po odmowie do Google nie idzie żadne żądanie.
   Bez reklam: sygnały reklamowe i personalizacja są wyłączone na stałe. Decyzja leży w localStorage (edek.ga = granted | denied).
   Pasek nie pojawia się na stronach samych gier (/gry/<gra>/), żeby nie zasłaniał zabawy; tam liczy się wcześniejsza decyzja.
   Zmiana decyzji: window.edekZgoda() (przycisk na stronie „Dla rodziców”). Aplikacji ze sklepów ten skrypt nie dotyczy. */
(function () {
  'use strict'
  if (window.edekGA) return
  window.edekGA = true
  var ID = 'G-V5752XT32Z', KEY = 'edek.ga', W = window, D = document
  var onSite = location.hostname.replace(/^www\./, '') === 'edek.kids'
  /* podgląd na komputerze: pasek widać, ale do Google nic nie idzie */
  var local = /^(?:localhost|127\.0\.0\.1)$/.test(location.hostname)
  function skip() {
    try {
      if (!(onSite || local) || navigator.webdriver || /bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)) return true
      if (W.top !== W.self) return true
      var c = W.Capacitor
      return !!c && (typeof c.isNativePlatform === 'function' ? !!c.isNativePlatform() : !!c.getPlatform && c.getPlatform() !== 'web')
    } catch (e) { return true }
  }
  function choice() { try { return localStorage.getItem(KEY) } catch (e) { return null } }
  function save(v) { try { localStorage.setItem(KEY, v) } catch (e) {} }
  var loaded = false, bar = null
  function load() {
    if (loaded || !onSite) return
    loaded = true
    W['ga-disable-' + ID] = false
    W.dataLayer = W.dataLayer || []
    W.gtag = function () { W.dataLayer.push(arguments) }
    W.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' })
    W.gtag('js', new Date())
    W.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false })
    var s = D.createElement('script')
    s.async = true
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID
    D.head.appendChild(s)
  }
  function stop() {
    W['ga-disable-' + ID] = true
    try {
      D.cookie.split(';').forEach(function (c) {
        var n = c.split('=')[0].trim()
        if (/^_ga/.test(n)) ['', '; domain=.edek.kids', '; domain=edek.kids'].forEach(function (d) { D.cookie = n + '=; Max-Age=0; path=/' + d })
      })
    } catch (e) {}
  }
  var TXT = {
    pl: ['Rodzicu, czy możemy liczyć odwiedziny w Google Analytics? Dzięki temu wiemy, które filmy i gry się podobają. Bez reklam.', 'Zgadzam się', 'Nie zgadzam się', 'Więcej'],
    en: ['Parents: may we count visits with Google Analytics? It shows us which videos and games are liked. No ads.', 'I agree', 'I do not agree', 'More']
  }
  function lang() { return /^en/i.test(D.documentElement.lang || '') ? 'en' : 'pl' }
  function close() { if (bar) { bar.remove(); bar = null } }
  function button(label, primary, fn) {
    var b = D.createElement('button')
    b.type = 'button'
    b.textContent = label
    b.style.cssText = 'cursor:pointer;font:800 15px Nunito,"Trebuchet MS",sans-serif;border-radius:18px;padding:9px 16px;border:2px solid #202052;' +
      (primary ? 'background:#202052;color:#fff' : 'background:#fff;color:#202052')
    b.addEventListener('click', fn)
    return b
  }
  function show() {
    close()
    var t = TXT[lang()]
    bar = D.createElement('div')
    bar.setAttribute('role', 'region')
    bar.setAttribute('aria-label', 'Google Analytics')
    bar.setAttribute('lang', lang())
    bar.style.cssText = 'position:fixed;z-index:2147483000;left:12px;right:12px;bottom:12px;max-width:760px;margin:0 auto;box-sizing:border-box;' +
      'display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding:14px 16px;border-radius:22px;background:#fff;color:#202052;' +
      'border:2px solid #202052;box-shadow:0 6px 0 #202052;font:800 15px/1.4 Nunito,"Trebuchet MS",sans-serif'
    var p = D.createElement('p')
    p.style.cssText = 'margin:0;flex:1 1 300px'
    p.textContent = t[0] + ' '
    var a = D.createElement('a')
    a.href = '/dla-rodzicow/#rodzice'
    a.textContent = t[3]
    a.style.cssText = 'color:#7747f4'
    p.appendChild(a)
    var row = D.createElement('div')
    row.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px'
    row.appendChild(button(t[1], true, function () { save('granted'); close(); load() }))
    row.appendChild(button(t[2], false, function () { save('denied'); close(); stop() }))
    bar.appendChild(p)
    bar.appendChild(row)
    D.body.appendChild(bar)
  }
  /* przycisk „zmień decyzję” na stronie dla rodziców */
  W.edekZgoda = function () { if (!skip()) show() }
  if (skip()) return
  function start() {
    var c = choice()
    if (c === 'granted') { load(); return }
    if (c === 'denied') return
    if (/^\/gry\/[^/]+\//.test(location.pathname)) return
    show()
    try { new MutationObserver(function () { if (bar) show() }).observe(D.documentElement, { attributes: true, attributeFilter: ['lang'] }) } catch (e) {}
  }
  if (D.body) start(); else D.addEventListener('DOMContentLoaded', start)
})()

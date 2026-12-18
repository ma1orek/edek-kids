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
// Match MERA's estimate: foreground time, a recent input and a 5s minimum.
  // Never send a nickname, result, raw query string, room code or URL fragment.
  var game = D.currentScript && D.currentScript.hasAttribute('data-game') &&
    /^\/gry\/([a-z0-9-]{2,40})\/(?:index\.html)?$/.exec(location.pathname)
  function safeLocation() {
    var url = new URL(location.pathname, location.origin)
    var query = new URLSearchParams(location.search)
    ;['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (key) {
      var value = query.get(key)
      if (value && /^[a-z0-9_.-]{1,64}$/i.test(value)) url.searchParams.set(key, value)
    })
    return url.href
  }
  function referrer() {
    try { var u = new URL(D.referrer); return u.origin + u.pathname } catch (e) { return '' }
  }
  var running = false
  function measurePlay() {
    if (!game || running) return
    running = true
    var started = false, lastInput = 0, visible = 0, seconds = 0, pending = 0
    function send(event, delta) {
      if (!loaded || choice() !== 'granted' || W['ga-disable-' + ID]) return
      var params = {game_id: game[1], game_language: lang(), page_location: safeLocation(), page_referrer: referrer()}
      if (delta) params.value = params.active_seconds = delta
      W.gtag('event', event, params)
    }
    function arm() {
      if (started || !lastInput || visible < 5 || D.visibilityState !== 'visible') return
      started = true
      send('edek_game_start')
    }
    function input(e) {
      if (!loaded || !e.isTrusted || D.visibilityState !== 'visible') return
      if (e.type === 'keydown' && /^(Tab|Shift|Control|Alt|Meta|CapsLock|Escape|F\d+)$/.test(e.key || '')) return
      if (e.target.closest && e.target.closest('a[href],header,nav,footer,input,textarea,select,[contenteditable=true]')) return
      lastInput = Date.now()
      arm()
    }
    function flush() {
      if (pending > 0) send('edek_game_time', pending)
      pending = 0
    }
    ;['pointerdown', 'touchstart', 'keydown'].forEach(function (k) {
      D.addEventListener(k, input, {capture: true, passive: true})
    })
    setInterval(function () {
      if (!loaded || D.visibilityState !== 'visible' || seconds >= 3600) return
      visible += 5
      if (started && Date.now() - lastInput <= 60000) {
        seconds += 5
        pending += 5
      }
      arm()
      if (pending >= 60) flush()
    }, 5000)
    D.addEventListener('visibilitychange', function () { if (D.visibilityState !== 'visible') flush() })
    W.addEventListener('pagehide', flush)
    W.addEventListener('pageshow', function (e) {
      if (e.persisted) {
        started = false
        lastInput = visible = seconds = pending = 0
        if (loaded && choice() === 'granted') W.gtag('event', 'page_view', {page_location: safeLocation(), page_referrer: referrer()})
      }
    })
  }
  W.addEventListener('storage', function (e) {
    if (e.key && e.key !== KEY) return
    if (choice() !== 'granted') { if (loaded) stop() }
    else if (!loaded && !skip()) { close(); load() }
  })
  function load() {
    if (loaded || !onSite) return
    loaded = true
    if (W.gtag && W['ga-disable-' + ID]) {
      W['ga-disable-' + ID] = false
      W.gtag('consent', 'update', {analytics_storage: 'granted'})
      return
    }
    W['ga-disable-' + ID] = false
    W.dataLayer = W.dataLayer || []
    W.gtag = function () { W.dataLayer.push(arguments) }
    W.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' })
    W.gtag('js', new Date())
    W.gtag('config', ID, { page_location: safeLocation(), page_referrer: referrer(), allow_google_signals: false, allow_ad_personalization_signals: false })
    var s = D.createElement('script')
    s.async = true
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID
    s.referrerPolicy = "origin"
    D.head.appendChild(s)
    measurePlay()
  }
  function stop() {
    loaded = false
    if (W.gtag) W.gtag('consent', 'update', {analytics_storage: 'denied'})
    W['ga-disable-' + ID] = true
    try {
      D.cookie.split(';').forEach(function (c) {
        var n = c.split('=')[0].trim()
        if (/^_ga/.test(n)) ['', '; domain=.edek.kids', '; domain=edek.kids'].forEach(function (d) { D.cookie = n + '=; Max-Age=0; path=/' + d })
      })
    } catch (e) {}
  }
  var TXT = {
    pl: ['Rodzicu, czy możemy mierzyć w Google Analytics odwiedziny, rozpoczęcia gier i czas grania? Bez reklam.', 'Zgadzam się', 'Nie zgadzam się', 'Więcej'],
    en: ['Parents: may we measure visits, game starts and play time with Google Analytics? No ads.', 'I agree', 'I do not agree', 'More']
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
    a.href = /^en/.test(D.documentElement.lang || '') ? '/prywatnosc/#en' : '/prywatnosc/'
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

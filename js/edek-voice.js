// EDEK World • wcześniej nagrane kwestie ElevenLabs, bez wysyłania treści gry.
(() => {
  'use strict'
  const root = new URL('./glos/', location.href)
  const lists = new Map(), audio = new Map()
  let ctx, token = 0, current
  function stop() {
    token++
    if (current) { try { current.stop() } catch {} }
    current = null
  }
  async function get(name, json = false) {
    const cache = json ? lists : audio
    if (!cache.has(name)) {
      if (cache.size >= 8) cache.delete(cache.keys().next().value)
      const task = fetch(new URL(name, root)).then(r => {
        if (!r.ok) throw Error('audio')
        return json ? r.json() : r.arrayBuffer()
      }).catch(e => { cache.delete(name); throw e })
      cache.set(name, task)
    }
    return cache.get(name)
  }
  async function play(lang, ids, unavailable) {
    stop()
    if (!['pl','en'].includes(lang) || document.hidden) return
    const run = token
    try {
      if (!ctx || ctx.state === 'closed') ctx = new (window.AudioContext || window.webkitAudioContext)()
      await ctx.resume()
      const index = await get(lang + '.json?v=1', true)
      const bytes = id => {
        const pos = index.lines[id]
        if (!pos) throw Error('phrase')
        const [file, start, size] = pos
        return get(index.files[file]).then(data => data.slice(start, start + size))
      }
      const decode = async id => {
        const clip = await bytes(id)
        if (run !== token) return
        return ctx.decodeAudioData(clip)
      }
      if (run !== token) return
      let next = decode(ids[0])
      for (let i=0; i<ids.length; i++) {
        const buffer = await next
        if (run !== token || document.hidden) return
        if (!buffer) throw Error('decode')
        if (i+1 < ids.length) next = decode(ids[i+1]).catch(() => null)
        const source = ctx.createBufferSource()
        current = source
        source.buffer = buffer
        source.connect(ctx.destination)
        await new Promise(done => {
          source.onended = () => { source.disconnect(); done() }
          source.start()
        })
        if (run !== token) return
        current = null
      }
    } catch { if (run === token) unavailable?.() }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop() })
  window.addEventListener('pagehide', stop)
  window.EdekVoice = Object.freeze({ play, stop })
})()

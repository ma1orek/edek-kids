// Online adapter for games that already simulate both players on one device.
// The host advances both seats. The guest replays confirmed fixed steps, including
// its own input. Resend the unacknowledged tail so a brief reconnect loses no moves.
(() => {
  'use strict'
  const party = window.EdekParty
  if (!party) return
  const en = new URLSearchParams(location.search).get('lang') === 'en'
  const text = (pl, english) => en ? english : pl
  const natural = n => Number.isSafeInteger(n) && n >= 0
  const tid = () => crypto.getRandomValues(new Uint32Array(1))[0] || 1
  const maxSteps = 240
  let game, match, timer, overlay

  function clear() {
    clearInterval(timer)
    if (overlay) party.hideResults?.()
    overlay?.remove()
    overlay = null
    delete document.body.dataset.ewSeat
    if (match) game.stop()
    match = null
  }
  function send(data) {
    return party.send({ ewPair: match.id, ...data })
  }
  function result(failed = false) {
    if (overlay) return
    const m = match
    m.done = true
    const scores = m.final || game.scores()
    if (!failed && party.showResults) {
      overlay = party.showResults([{id:m.host,score:scores[0]}, {id:m.guest,score:scores[1]}], {unit:game.unit})
      if (overlay) return
    }
    const win = scores[m.seat] > scores[1 - m.seat]
    overlay = document.createElement('section')
    overlay.id = 'ew-results'
    overlay.setAttribute('role','region')
    overlay.setAttribute('aria-label', text('Wynik gry', 'Game result'))
    overlay.style.cssText = 'position:fixed;inset:0;display:grid;place-items:center;overflow:auto;background:#061248b0;z-index:100;padding:12px;pointer-events:auto;font:800 18px/1.2 Nunito,system-ui,sans-serif;color:white;text-align:center'
    const card = document.createElement('div')
    card.style.cssText = 'padding:clamp(16px,4vmin,30px);width:min(440px,96%);border-radius:26px;border:2px solid #65cdff;background:linear-gradient(145deg,#144ea2,#101650);box-shadow:0 12px 30px #03083899'
    overlay.append(card)
    function line(label, css) {
      const el = document.createElement('div')
      el.textContent = label
      el.style.cssText = css
      card.append(el)
    }
    line(failed ? text('Połączenie przerwane','Connection interrupted') :
      scores[0] === scores[1] ? text('Remis!', 'A tie!') :
      win ? text('Wygrywasz!', 'You win!') : text('Koniec rundy!', 'Round over!'),
      'color:#ffdc43;font-size:clamp(25px,6vmin,36px)')
    if (!failed) {
      for (const [i,id] of [m.host,m.guest].entries()) {
        const name = party.nameOf(id) + (i===m.seat ? text(' (Ty)',' (You)') : '')
        line(name + ' · ' + scores[i] + ' ' + game.unit,
          'margin-top:11px;padding:12px;border-radius:16px;background:'+(i===m.seat?'#0c6172':'#172564'))
      }
    }
    const button = document.createElement('button')
    button.type = 'button'
    button.style.cssText = 'background:#ffde40;color:#12235b;padding:12px 20px;min-height:50px;border-radius:22px;border:none;box-shadow:0 4px #d9770b;font:inherit;cursor:pointer;margin-top:18px'
    button.textContent = text('Wróć do pokoju', 'Back to room')
    button.onclick = () => {
      if (!m.seat && party.returnToRoom) party.returnToRoom()
      else party.open()
    }
    card.append(button)
    document.body.append(overlay)
    button.focus({preventScroll:true})
  }
  function begin(id, mode) {
    const st = party.state
    if (match || !game || !st.connected || st.players.length!==2) return
    const host = st.host, guest = st.players.find(p=>p!==host)
    const seat = st.me===host ? 0 : 1
    const m = match = { id, mode, host, guest, seat, accepted:false, elapsed:0, tick:0,
      ack:0, frames:[], inputs:[], remote:0, last:performance.now(), done:false, final:null }
    document.body.dataset.ewSeat = String(seat)
    game.start(mode,seat,text('Ty','You'))
    timer = setInterval(flush, 75)
    flush()
  }
  function flush() {
    const m = match
    if (!m) return
    if (performance.now()-m.last > 9000) {
      clearInterval(timer)
      if (!m.done) result(true)
      return
    }
    if (!m.seat) {
      if (!m.accepted) return send({begin:m.mode})
      if (m.done && m.confirmed) return clearInterval(timer)
      send({ first:m.ack, frames:m.frames, score:m.final })
    } else {
      const input = m.done ? 0 : game.read()
      send({ input, ack:m.tick+m.frames.length, confirmed:!!m.final })
      if (m.done && m.final) clearInterval(timer)
    }
  }
  function receive({detail:d}) {
    const st = party.state
    if (d.type==='state') {
      if (match && (!st.connected || st.host!==match.host || !st.players.includes(match.guest))) clear()
      return
    }
    if (d.type!=='message'||!game||!st.connected) return
    const p=d.payload
    if (!p || !natural(p.ewPair) || !p.ewPair) return
    if (!match && d.from===st.host && party.justStarted && natural(p.begin) && p.begin<=1) {
      begin(p.ewPair,p.begin)
      return
    }
    const m=match
    if (!m || p.ewPair!==m.id || d.from!==(m.seat ? m.host : m.guest)) return
    if (!m.seat) {
      if (!natural(p.ack) || p.ack<m.ack || p.ack>m.tick || !game.valid(p.input)) return
      m.accepted=true
      m.frames.splice(0,p.ack-m.ack)
      m.ack=p.ack
      m.confirmed=p.confirmed===true
      m.remote=p.input
      if (game.discrete && p.input && m.inputs.length<10) m.inputs.push(p.input)
    } else {
      const have=m.tick+m.frames.length
      if (!natural(p.first) || p.first>have || !Array.isArray(p.frames) || p.frames.length>maxSteps) return
      const tail=p.frames.slice(have-p.first)
      if (m.frames.length+tail.length>maxSteps || !tail.every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(game.valid))) return
      m.frames.push(...tail)
      if (Array.isArray(p.score) && p.score.length===2 && p.score.every(natural)) {
        m.final=p.score
        if (m.localDone) result()
      }
    }
    m.last=performance.now()
  }
  function run(dt) {
    const m=match
    if (!m || m.done || (!m.seat && !m.accepted)) return
    const step=game.dt
    m.elapsed=Math.min(.18,m.elapsed+dt)
    if (m.seat && m.frames.length*step>.14) m.elapsed=Math.min(.3,m.elapsed+.04)
    while (m.elapsed>=step && game.running()) {
      if (m.seat ? !m.frames.length : m.frames.length>=maxSteps) break
      const pair=m.seat ? m.frames.shift() : [game.read(),game.discrete ? m.inputs.shift()||0 : m.remote]
      if (!m.seat) m.frames.push(pair)
      m.elapsed-=step
      m.tick++
      game.step(pair)
    }
    if (m.seat && !m.frames.length) m.elapsed=0
  }
  window.addEventListener('edek:party',receive)
  window.ewAttachMatch = adapter => {
    game=adapter
    const button=document.getElementById('ewPlay')
    if (button) {
      button.textContent=text('Zagraj online','Play online')
      button.hidden=!party.available
    }
    window.EWMatch = Object.freeze({
      ready:true,
      start() {
        if (party.state.me===party.state.host && party.justStarted) begin(tid(),game.mode())
      },
      get active(){return !!match},
      get seat(){return match?.seat},
      get tick(){return match?.tick||0},
      get scores(){return match ? match.final || game.scores() : []},
      get positions(){return match ? game.positions() : []},
      run,
      finish(){
        if (!match) return
        match.localDone=true
        if (!match.seat) match.final=game.scores()
        if (!match.seat || match.final) result()
      }
    })
  }
})()

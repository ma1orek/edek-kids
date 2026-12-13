// Bar mleczny i Mega Magnes. Oba silniki odtwarzają ten sam ciąg ruchów przy kroku 1/60 s.
// Gospodarz wybiera ziarno i kolejność, gość potwierdza odebrane klatki. Każda strona
// renderuje własne 3D. Pakiety zawierają tylko liczby, także przy powrocie po zerwaniu sieci.
(() => {
 'use strict'
 const party = window.EdekParty
 if (!party) return
 const game = location.pathname.split('/')[2]
 const en = (new URLSearchParams(location.search).get('lang') || document.documentElement.lang) === 'en'
 const interval = 73
 const dt = 1/60
 const axis = v => Math.round(Math.max(-1, Math.min(1, v || 0))*1000)
 const validAxis = v => Number.isInteger(v) && Math.abs(v) <= 1000
 const sequence = v => Number.isSafeInteger(v) && v >= 0
 const actions = v => Array.isArray(v) && v.length <= 8 && v.every(a => Array.isArray(a) && a.length === 3 && a.every(i => Number.isInteger(i) && i >= 0 && i < 10))
 const nickname = (id, index) => party.nameOf?.(id) || (en ? 'Player ' : 'Gracz ') + (index + 1)

 window.ewInstallMatch = engine => {
   let active = false, guest = false, running = false, seed = 0, peer = '', room = ''
   let tick = 0, debt = 0, sent = 0, seen = 0, ack = 0, seq = 0, confirmed = 0
   let own = [], remote = [], other = [0,0], pending = [], history = [], held = true
   let notice, resultSent = false
   function status(show, text) {
     if (!notice && !show) return
     if (!notice) {
       notice = document.createElement('div')
       notice.id = 'ewCoopStatus'
       notice.setAttribute('role','status')
       document.body.append(notice)
     }
     if (show && notice.textContent !== text) notice.textContent = text
     notice.hidden = !show
   }
   function ready() {
     const s = party.state
     return s.connected && s.game === game && s.players.length === 2 && s.players.includes(s.host) && s.players.includes(s.me)
   }
   function begin(key) {
     if (!ready() || !sequence(key) || !key || key > 2147483647) return
     const s = party.state
     peer = s.players.find(x=>x!==s.me)
     room = s.room
     guest = s.me !== s.host
     active = true
     seed = key
     tick = debt = sent = ack = seq = confirmed = 0
     seen = performance.now()
     own = []; remote = []; other = [0,0]; pending = []; history = []
     resultSent = false
window.EdekParty?.hideResults?.();     held = !guest
     document.body.dataset.coop = guest ? '2' : '1'
     running = true
     try { engine.begin(seed,guest) } finally { running = false }
     pump()
   }
   function emit(msg) {
     return party.send({coop:game,key:seed,...msg})
   }
   function operate(data) {
     running = true
     try {
       engine.step(dt, data, tick)
       tick++
       if (engine.finished() && !resultSent) {
         resultSent = true
         engine.result?.()
         if(ready())party.showResults?.(party.state.players.map(id=>({id,score:engine.score()})),{team:true,details:true})
       }
     } finally { running = false }
   }
   function onState(s) {
     if (!active) return
     if (!s.connected) { held = true; return }
     if (s.room !== room || !s.players.includes(peer) || guest !== (s.me!==s.host)) {
       active = false
       delete document.body.dataset.coop
       status(false)
       engine.reset()
       if (s.connected) party.open()
     }
   }
   window.addEventListener('edek:party', ({detail:m}) => {
     if (m.type==='state') { onState(m.state); return }
     if (m.type!=='message' || !ready()) return
     const p=m.payload
     if (!p || p.coop!==game || m.from===party.state.me || !party.state.players.includes(m.from)) return
     if (m.from===party.state.host && (!active || p.key!==seed)) {
       if (p.at!==0 || !Array.isArray(p.steps) || (active && !party.justStarted)) return
       begin(p.key)
     }
     if (!active || p.key!==seed || m.from!==peer) return
     if (!guest) {
       if (!sequence(p.ack) || p.ack>tick || p.ack<ack || !validAxis(p.x) || !validAxis(p.z) || !sequence(p.seq) || !actions(p.moves)) return
       ack=p.ack
       other=[p.x,p.z]
       if (p.seq===confirmed+1 && remote.length+p.moves.length<=8) {
         remote.push(...p.moves)
         confirmed=p.seq
       }
     } else {
       if (!sequence(p.at) || p.at > tick+pending.length || !sequence(p.seq) || !Array.isArray(p.steps) || p.steps.length > 36) return
       if (p.seq===seq && seq>0) confirmed=seq
       for (let i=0;i<p.steps.length;i++) {
         const step=p.steps[i]
         if (p.at+i < tick+pending.length) continue
         if (!Array.isArray(step) || step.length!==6 || !step.slice(0,4).every(validAxis) || !actions(step[4]) || !actions(step[5])) return
         if (pending.length<180) pending.push(step)
       }
     }
     seen=performance.now()
     held=p.hold===true
   })
   let batch=[]
   function pump() {
     if (!active || !ready()) return
     const now=performance.now()
     if (sent && now-sent<interval) return
     sent=now
     const hold=document.hidden || party.isOpen
     if (guest) {
       if (confirmed===seq) {
         if (own.length) { batch=own.splice(0,8); seq++ }
         else batch=[]
       }
       const [x,z]=engine.axes()
       emit({ack:tick+pending.length,x:axis(x),z:axis(z),seq,moves:batch,hold})
     } else {
       const offset = Math.max(0,ack-(tick-history.length))
       emit({at:ack,seq:confirmed,steps:history.slice(offset,offset+36),hold})
     }
   }
   function update(elapsed) {
     if (!active) return false
     pump()
     const lost=performance.now()-seen>1300
     const wait=lost || held || !ready() || party.isOpen || document.hidden
     status(wait && !party.isOpen && !engine.finished(), lost || !ready()
       ? en?'Reconnecting…':'Odnawiamy połączenie…'
       : en?'Waiting for your friend…':'Czekamy na znajomego…')
     if (wait) {
       // Po pauzie gospodarza odtwórz końcówkę zatwierdzonego ruchu.
       // Oba ekrany zatrzymają się na tej samej klatce i z tym samym wynikiem.
       if (guest && held && !lost && ready() && !document.hidden && !party.isOpen) {
         let count = Math.min(12,pending.length)
         while (count-- > 0) operate(pending.shift())
       }
       debt=0
       return true
     }
     debt=Math.min(.14,debt+elapsed)
     const [a,b]=engine.axes()
     let count=Math.floor(debt/dt)
     debt-=dt*count
     if (guest) {
       count=Math.min(pending.length,count+Math.min(5,Math.max(0,pending.length-6)))
       while (count-->0) operate(pending.shift())
     } else {
       while(count-->0 && tick-ack<156 && !engine.finished()) {
         const row=[axis(a),axis(b),other[0],other[1],own.splice(0,8),remote.splice(0,8)]
         operate(row)
         history.push(row)
         if(history.length>180) history.shift()
       }
     }
     return true
   }
   const net={
     get active(){return active},
     get running(){return running},
     get guest(){return guest},
     get me(){return guest?1:0},
     label(i) {
       if (i===net.me) return en?'You':'Ty'
       return nickname(peer,i)
     },
     action(id,a=0,b=0){
       if (active && !running && !party.isOpen && own.length<8) own.push([id,a,b])
     },
     update,
     room(){ party.open() }
   }
   setInterval(pump,100)
   window.EWMatch=Object.freeze({
     ready:true,
     start(){
       if (!ready() || party.state.host!==party.state.me) return
       begin(1+Math.floor(Math.random()*2147483646))
     },
     get active(){return active},
     get tick(){return tick},
     get score(){return active?engine.score():null}
   })
   return net
 }
})()

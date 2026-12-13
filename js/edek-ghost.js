(()=>{
'use strict'
// EDEK World: wyścig z duchem znajomego (tryb asynchroniczny Turbo Deski i Turbo Wózka).
// Gra nagrywa swoją pozycję kilka razy na sekundę, zapisuje przejazd na serwerze i dostaje 8-znakowy kod.
// Znajomy otwiera link z #duch=KOD, gra pobiera przejazd i rysuje półprzezroczystego rywala.
// Na serwer trafiają tylko liczby: gra, trasa, czas, gotowy nick (dwa indeksy) i klatki pozycji.
if(window.EdekGhost)return
const meta=n=>document.querySelector('meta[name='+n+']')?.content
const base=()=>{
 const own=meta('ew-ghost')
 if(own)return own
 const party=meta('ew-party')
 if(!party)return ''
 const u=new URL(party,location.href)
 u.protocol=u.protocol==='ws:'?'http:':u.protocol==='wss:'?'https:':u.protocol
 u.pathname='/api/ghost';u.search='';return u.href
}
const valid=c=>/^[A-HJ-NP-Z2-9]{8}$/.test(c)
const nick=()=>{try{const n=(localStorage.getItem('ew.party.nick')||'').split(',').map(Number);return n.length===2&&n.every(x=>Number.isInteger(x)&&x>=0&&x<16)?n:undefined}catch{}}
// Nagrywanie: push([x,y,z]) w metrach, zapis w centymetrach jako liczby całkowite.
function recorder(hz=10){
 const frames=[];let last=-1e9,t0=0
 return {
  hz,frames,
  start(now=performance.now()){frames.length=0;t0=now;last=-1e9},
  push(pos,now=performance.now()){
   if(now-last<1000/hz-2)return
   last=now
   if(frames.length<4000)frames.push(pos.slice(0,6).map(v=>Math.round(v*100)))
  },
  get ms(){return Math.round(performance.now()-t0)}
 }
}
// Odtwarzanie: pozycja ducha w chwili `ms` od startu (interpolacja liniowa, wynik w metrach).
function player(run){
 const step=1000/run.hz
 return ms=>{
  const f=run.f,i=Math.min(f.length-1,Math.max(0,Math.floor(ms/step))),j=Math.min(f.length-1,i+1),k=Math.min(1,Math.max(0,ms/step-i))
  return f[i].map((v,n)=>(v+(f[j][n]-v)*k)/100)
 }
}
async function save({game,track,ms,hz,frames}){
 const url=base()
 if(!url)throw Error('offline')
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',
  body:JSON.stringify({game,track,ms:Math.round(ms),hz,nick:nick(),f:frames})})
 if(!r.ok)throw Error(String(r.status))
 const {code}=await r.json()
 return {code,link:(meta('ew-share')||location.origin)+'/graj/#duch='+code}
}
async function load(code){
 code=String(code||'').trim().toUpperCase()
 if(!valid(code))throw Error('code')
 const r=await fetch(base()+'/'+code,{credentials:'omit',referrerPolicy:'no-referrer'})
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
const incoming=()=>{const c=new URLSearchParams(location.hash.slice(1)).get('duch');return c&&valid(c.toUpperCase())?c.toUpperCase():''}
window.EdekGhost=Object.freeze({get available(){return !!base()},recorder,player,save,load,incoming})
// Link zaproszenia https://edek.kids/graj/#duch=KOD: pobieramy przejazd i przechodzimy do jego gry.
if(location.pathname.replace(/\/$/,'')==='/graj'&&incoming())load(incoming()).then(run=>{
 if(/^[a-z-]+$/.test(run.game))location.replace('/gry/'+run.game+'/#duch='+incoming())
}).catch(()=>{document.documentElement.dataset.ghost='missing'})
})()

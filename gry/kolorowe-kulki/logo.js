// The two neon marks are generated locally from the hand-drawn paths in neon/make.mjs.
export function logo(pl){
 const lang=pl?'pl':'en'
 const glints=[[20,24,1],[72,21,.58],[83,68,.93],[39,78,.53],[51,88,.75]]
 return `<img draggable="false" width="1000" height="510" src="neon-${lang}.webp" alt="${pl?'Kolorowe kulki':'Marble Falls'}">`+
 glints.map(([x,y,r],k)=>`<i aria-hidden="true" style="left:${x}%;top:${y}%;--size:${r};animation-delay:-${k*1.35}s"></i>`).join('')
}

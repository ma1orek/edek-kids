// The same optical accents appear on the motor icons, the progress lamps and P-44.
const icons={
 trophy:'<path d="M7 4h26v8c0 12-6 15-13 15S7 22 7 12z" fill="#ffb528" stroke="#ffe691" stroke-width="2"/><path d="M7 8H2q0 11 8 11M33 8h5q0 11-8 11M20 26v7m-8 2h16" fill="none" stroke="#ffce43" stroke-width="4"/><path d="M20 7l2 5 6 1-4 4 1 5-5-3-5 3 1-5-4-4 6-1z" fill="#fff5aa"/>',
 motor:'<path fill="#405475" stroke="#a3d8ef" stroke-width="2" d="M2 12l8-6h18l9 7v15l-9 6H10l-8-7z"/><path d="M7 14v12m5-15v18m4-18v18" stroke="#ffa32e" stroke-width="3"/><circle cx="26" cy="20" r="13" fill="#173147" stroke="#e9faff" stroke-width="2.5"/><circle cx="26" cy="20" r="8" fill="#192a3b" stroke="#ff952e" stroke-width="3"/><circle cx="26" cy="20" r="4" fill="white"/>',
 arm:'<path d="M8 32l10-17 12 9" fill="none" stroke="#243553" stroke-width="13"/><path d="M8 32l10-17 12 9" fill="none" stroke="#ffb037" stroke-width="9"/><path d="M4 35h13M28 20l5-6 5 1M28 24l5 8h4" fill="none" stroke="#d7f0ff" stroke-width="4"/><circle cx="18" cy="15" r="7" stroke="#e3f6ff" stroke-width="3" fill="#455978"/><circle cx="18" cy="15" r="2" fill="#5cf1eb"/>',
 mono:'<rect x="1" y="6" width="38" height="28" rx="12" fill="#ff9427"/><rect x="4" y="9" width="32" height="22" rx="10" stroke="#cbe2f2" stroke-width="2" fill="#061a2b"/><circle cx="20" cy="20" r="8" fill="#132f4d" stroke="#ffce72" stroke-width="2.5"/><circle cx="19" cy="18" r="3" fill="white"/>',
 eye:'<rect x="1" y="6" width="38" height="28" rx="12" fill="#ff9427"/><rect x="4" y="9" width="32" height="22" rx="10" stroke="#cbe2f2" stroke-width="2" fill="#061a2b"/><g stroke="#6de0ff" stroke-width="2.5" fill="#132f4d"><circle cx="13" cy="20" r="5"/><circle cx="27" cy="20" r="5"/></g><path d="M12 18h1m13 0h1" stroke="#fff" stroke-width="3"/>',
 ink:'<path d="M20 3C15 12 7 16 7 24a13 13 0 0 0 26 0C33 16 25 12 20 3Z" fill="currentColor" stroke="#e6fafc" stroke-width="2.3"/><path d="M13 24q0 6 7 7" fill="none" stroke="white" stroke-width="3"/>',
 crew:'<g fill="currentColor"><circle cx="14" cy="12" r="8"/><path d="M1 34v-4c0-14 26-14 26 0v4z"/><circle cx="30" cy="15" r="6" opacity=".8"/><path d="M26 23q13-2 13 10h-9q1-6-4-10" opacity=".8"/></g>',
 play:'<path fill="currentColor" d="M10 6q0-5 5-2l22 13q5 3 0 6L15 36q-5 3-5-2Z"/>',
 target:'<g stroke="currentColor" stroke-width="3.7" fill="none"><circle cx="18" cy="22" r="15"/><circle cx="18" cy="22" r="8"/><path d="M18 22L37 3M29 5v6h6"/></g>',
 weight:'<path d="M14 12a6 6 0 1 1 12 0M8 13h24l5 21H3z" fill="none" stroke="currentColor" stroke-width="4"/>',
 reach:'<path d="M4 14V8h32v6M4 26v6h32v-6M5 20h30M11 14l-6 6 6 6m18-12 6 6-6 6" fill="none" stroke="currentColor" stroke-width="3"/>',
 check:'<path d="M7 22l8 9L34 9" stroke="currentColor" stroke-width="6" fill="none"/>',
 rotate:'<path d="M7 13a16 16 0 0 1 29 10M32 29A16 16 0 0 1 4 17M6 4v10h10m18 23V27H24" stroke="currentColor" stroke-width="4" fill="none"/>',
 star:'<path d="M20 2l5.5 11.6 12.5 2-9.2 9 2.4 12.4-11.2-6-11.2 6 2.4-12.4-9.2-9 12.5-2Z" fill="currentColor" stroke="#fff4b1" stroke-width="2"/>'
}
export const art=n=>'<svg aria-hidden="true" class="i-'+n+'" viewBox="0 0 40 40" stroke-linejoin="round" stroke-linecap="round">'+icons[n]+'</svg>'
export const names=[['Mandarynka','Tangerine'],['Laguna','Lagoon'],['Malina','Raspberry'],['Fiolet','Violet'],['Limonka','Lime'],['Perła','Pearl']]
export function titleScreen({btn,icon,t,paint,progress,tint}){
 const text=t('Fabryka Robotów','Robot Factory'),logo=t('logo.webp','logo-en.webp')
 const high=Math.max(...progress.best)
 return '<section class="startplate"><h1><img class="mark" src="./'+logo+'" alt="'+text+'" draggable="false"></h1>'+
 '<div class="startkeys">'+btn('solo',art('play')+'<span>'+t('Graj solo','Play solo')+'</span>'+icon('next'),'go startbtn')+
 btn('online',art('crew')+'<span>'+t('Zagraj online','Play online')+'</span><b>2-5</b>','blue startbtn')+
 '<div class="footline">'+btn('help',icon('help')+t('Jak grać','How to play'),'how')+
 '<div class="high">'+art('trophy')+'<b>'+high+'</b><small> / 1000</small></div></div></div></section>'+
 '<div class="livery"><div class="enamel">'+art('ink')+'<span>'+t('Lakier','Paint')+'</span></div>'+
 paint.slice(0,progress.unlocked>=3?6:5).map((hex,i)=>'<button data-act="tint'+i+'" class="swatch" aria-label="'+t(...names[i])+'" title="'+t(...names[i])+'" aria-pressed="'+(tint===i)+'" style="--ink:'+hex+'">'+art('check')+'</button>').join('')+
 btn('turn',art('rotate'),'turn',t('Obróć robota','Spin robot'))+'</div>'
}
export function gauges(st,t,arm){
 const reach=Math.round(st.reach*100)
 return '<div class="gauges"><span class="'+(reach===[85,104,95][arm]?'same':'wrong')+'">'+art('reach')+t('Zasięg','Reach')+' <b>'+reach+' cm</b></span><span>'+art('weight')+t('Ładunek','Load')+' <b>'+Math.round(st.mass*1000)+' g</b></span><span>'+art('target')+t('Cel','Goal')+' <b>'+st.pass+'</b></span></div>'
}
export function precision(n,t){
 return '<div id="dial" class="fit meter" style="--val:'+n+'%;--grade:'+(n>=80?'#84f584':n>=55?'#ffcd53':'#ff9671')+'"><strong id="quality">'+n+'%</strong><small>'+t('Precyzja','Precision')+'</small></div>'
}
export function medal(win,accuracy,hits,n){
 if(!win)return ''
 let html='<div class="medals" aria-hidden="true">'
 for(let i=0;i<3;i++)html+='<i class="'+([true,accuracy>=80,hits===n][i]?'gold':'')+'" style="--delay:'+(.13*i)+'s">'+art('star')+'</i>'
 html+='</div><div class="sparkRain" aria-hidden="true">'
 for(let i=0;i<32;i++)html+='<i style="--px:'+(i*29%101)+'%;--delay:'+(i*7%26)*.031+'s;--tilt:'+(i%2?-1:1)*((i*3)%11)+'vw;--color:'+['#5cf9ff','#fed85a','#ff7a42','#8dff95'][i%4]+'"></i>'
 return html+'</div>'
}
export function rating(n){
 const dial=document.getElementById('dial')
 if(!dial)return
 dial.style.setProperty('--val',n+'%')
 dial.style.setProperty('--grade',n>=80?'#84f584':n>=55?'#ffcd53':'#ff9671')
 document.getElementById('quality').textContent=n+'%'
}

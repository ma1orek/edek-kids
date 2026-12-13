// Ocean. The shared league takes precedence when present.
(()=>{
 'use strict'
 const cap=window.Capacitor,native=cap?.isNativePlatform?.()
 if(window.EdekWorld&&!window.EdekWorld.embeddedBoard&&!native)return
 const $=id=>document.getElementById(id)
 let last=null,active=false
 let rows=[]
 try{let data=JSON.parse(localStorage.getItem('edek.ocean.top')||'[]')
 if(Array.isArray(data))rows=data.filter(x=>x&&Number.isSafeInteger(x.score)&&x.score>0&&typeof x.detail==='string').slice(0,5)}catch{}
 const style=document.createElement('style')
 style.textContent=`
 #oceanPanel{margin:auto;padding:21px 19px;max-height:88dvh;overflow:auto;overscroll-behavior:contain;color:white;background:linear-gradient(149deg,#096192,#032056 68%);border:2px solid #54e5fa80;border-radius:26px;text-align:center;width:min(92vw,428px);text-shadow:0 2px 3px #011241}
 #oceanPanel::backdrop{background:#000c28bd}#oceanPanel h2{font-size:27px;margin:0 0 15px}
 #oceanPanel p{font-size:16px;margin:.6em 0;overflow-wrap:anywhere;user-select:text;touch-action:pan-y}
 #oceanPanel ol{padding:0;list-style:none}#oceanPanel li{text-align:left;padding:7px 12px;border-top:1px solid #8cc9ed3d;font-size:13px;line-height:1.28}
 #oceanPanel li strong{font-size:18px;display:block;color:#ffdd5f}
 #oceanPanel input{max-width:7em;padding:8px 12px;border-radius:16px;border:0;text-align:center;font:inherit;color:#032445}
 #oceanPanel button{margin:8px 3px 2px;font-size:16px}
 #oceanPanel button[type=submit]{background:#ffce41;color:#422400;text-shadow:none}
 `
 document.head.append(style)
 const panel=document.createElement('dialog');panel.id='oceanPanel';panel.setAttribute('aria-labelledby','oceanName');document.body.append(panel)
 function el(tag,txt,parent){
 let e=document.createElement(tag);e.textContent=txt;parent.appendChild(e);return e}
 function show(name){
 panel.replaceChildren();el('h2',name,panel).id='oceanName'
 }
 function close(parent,txt='Wróć'){
 let x=el('button',txt,parent);x.className='chip';x.type='button';x.onclick=()=>panel.close()}
 function display(){if(!panel.open)panel.showModal()}
 function scores(){
 show('Moje rekordy')
 if(!rows.length)el('p','Ukończ pierwszą rundę, aby zapisać wynik.',panel)
 else{
 let list=el('ol','',panel)
 rows.forEach(({score,detail},i)=>{let item=el('li','',list)
 el('strong',(i+1)+'.  '+score+' pkt',item);el('span',detail,item)})}
 el('p','Pięć najlepszych wyników na tym urządzeniu.',panel)
 close(panel);display()}
 function info(name,txt){show(name);el('p',txt,panel);close(panel);display()}
 function adult(action){
 const a=3+Math.floor(Math.random()*7),b=4+Math.floor(Math.random()*6)
 show('Dla dorosłego')
 el('p','Aby udostępnić wynik, rozwiąż działanie.',panel)
 const f=el('form','',panel),label=el('label',a+' × '+b+' + 5 = ',f)
 let field=el('input','',label);field.inputMode='numeric';field.maxLength=3;field.autocomplete='off';field.required=true
 const alert=el('p','',f);alert.setAttribute('role','status')
 close(f,'Anuluj')
 el('button','Dalej',f).type='submit'
 f.onsubmit=e=>{e.preventDefault()
 if(Number(field.value)!==a*b+5){field.value='';alert.textContent='Spróbuj ponownie.';field.focus();return}
 panel.close();Promise.resolve().then(action).catch(err=>{
 if(!/cancel|abort/i.test(String(err)))info('Udostępnianie','Nie udało się otworzyć okna udostępniania.')})}
 display();field.focus()}
 const title='Edek i Ocean Światła'
 const signal=(key,item)=>window.dispatchEvent(new CustomEvent('edek:'+key,{detail:{slug:'glebia',...item}}))
 window.EdekWorld={
 oceanLocal:true,
 start(){active=true;last=null;signal('start')},
 finish(item){
 if(!active||!Number.isSafeInteger(item?.score)||item.score<0)return
 active=false;last={score:item.score,detail:String(item.detail||'').slice(0,120)}
 if(last.score>0){rows.push(last);rows.sort((a,b)=>b.score-a.score);rows=rows.slice(0,5)
 try{localStorage.setItem('edek.ocean.top',JSON.stringify(rows))}catch{}}
 signal('finish',last)
 },
 open:scores,
 share({seed,score,map,lap}={}){
 if(!last||last.score!==score||![seed,score,map,lap].every(Number.isSafeInteger))return
 const url='https://edek.kids/gry/glebia/#lumi-'+seed+'-'+score+'-'+map+'-'+lap
 const text='Zdobądź więcej niż '+score+' pkt w grze Edek i Ocean Światła!'
 adult(async()=>{
 if(native)return cap.Plugins.Share.share({title,text,url,dialogTitle:'Udostępnij z dorosłym'})
 if(navigator.share)return navigator.share({title,text,url})
 try{await navigator.clipboard.writeText(text+' '+url);info('Gotowe!','Skopiowano wyzwanie.')}
 catch{info('Link do wyzwania',url)}})
 }}
 for(const e of document.querySelectorAll('.profile'))e.lastChild.textContent='Moje rekordy'
 if(!native)return
 const {App,Filesystem,Share}=cap.Plugins
 window.nativeShare=({files})=>adult(async()=>{
 let file=files?.[0]
 if(!file||!['image/png','video/mp4','video/webm'].includes(file.type)||file.size>32*1024*1024)throw Error('format')
 let path='ocean-share/'+Date.now()+'.'+file.type.split('/')[1]
 let data=await new Promise((ok,no)=>{let reader=new FileReader()
 reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=no;reader.readAsDataURL(file)})
 let {uri}=await Filesystem.writeFile({path,directory:'CACHE',recursive:true,data})
 try{await Share.share({title,files:[uri],dialogTitle:'Udostępnij z dorosłym'})}
 finally{setTimeout(()=>Filesystem.deleteFile({path,directory:'CACHE'}).catch(()=>{}),180000)}})
 const pause=()=>{if(!$('hud').hidden&&!$('pause').hidden)$('pause').click()}
 App.addListener('appStateChange',ev=>{if(!ev.isActive)pause()})
 App.addListener('backButton',()=>{
 let d=document.querySelector('dialog[open]')
 if(d){d.close();return}
 if(!$('clipModal').hidden){$('closeMovie').click();return}
 if(!$('home').hidden){App.minimizeApp();return}
 if(!$('overlay').hidden){
 if(!$('paused').hidden)$('resume').click()
 else location.assign('./index.html')
 return}
 pause()})
})()

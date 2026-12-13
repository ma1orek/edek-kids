(()=>{
 const q=s=>document.querySelector(s)
 const cv=q('.garage canvas'),ctx=cv.getContext('2d',{willReadFrequently:true})
 const more=q('.more'),shine=q('.shower'),meter=q('#meter')
 let base=1,percent=0,pointer=null,prev=null,progress=0,frame=0
 const text=(pl,en)=>document.documentElement.lang==='en'?en:pl
 function update(){
  meter.textContent=percent===100?text('100% · Lśni!','100% · Clean!'):percent+'%'
  more.textContent=percent===100?text('Jeszcze raz ↻','Again ↻'):text('Spłucz','Rinse')
  q('.progress div').style.width=percent+'%'
  q('.garage').classList.toggle('clean',percent===100)
 }
 function count(){
  const a=ctx.getImageData(0,0,cv.width,cv.height).data
  let sum=0
  for(let i=3;i<a.length;i+=32)sum+=a[i]
  return sum
 }
 function dust(){
  ctx.globalCompositeOperation='source-over'
  ctx.clearRect(0,0,840,420)
  const brown=['#4a2d21','#63422b','#7b5032','#945f35','#744f37']
  let r=511
  const rand=()=>(r=r*16807%2147483647)/2147483647
  for(let i=0;i<195;i++){
   const x=181+rand()*496,y=(x>335?71:168)+rand()*(x>335?252:168),size=10+rand()*41
   ctx.fillStyle=brown[Math.floor(rand()*brown.length)]
   ctx.beginPath();ctx.arc(x,y,size,0,7);ctx.fill()
   for(let j=0;j<7;j++){
    ctx.beginPath();ctx.arc(x-69+rand()*137,y-46+rand()*96,rand()*8,0,7);ctx.fill()
   }
   ctx.fillStyle='#ffcb803d';ctx.beginPath();ctx.ellipse(x-size*.32,y-size*.67,size*.29,2.7,-.56,0,7);ctx.fill()
  }
  ctx.globalCompositeOperation='destination-out'
  ctx.lineWidth=118;ctx.lineCap='round'
  percent=0;base=count();prev=null;progress=0;update()
 }
 function paint(x,y){
  if(percent===100)return
  ctx.beginPath();ctx.moveTo(...(prev||[x,y]));ctx.lineTo(x+.1,y+.1);ctx.stroke();prev=[x,y]
  shine.style.left=x/8.4+'%';shine.style.top=y/4.2+'%';shine.style.opacity='1'
  if(!frame)frame=requestAnimationFrame(()=>{
   frame=0
   percent=Math.round(100-100*count()/base)
   if(percent>=96){
    ctx.clearRect(0,0,840,420);percent=100;shine.style.opacity='0'
   }
   update()
  })
 }
 function wipe(e){
  const box=cv.getBoundingClientRect()
  paint((e.clientX-box.left)*840/box.width,(e.clientY-box.top)*420/box.height)
 }
 cv.onpointerdown=e=>{
  if(pointer!==null||percent===100)return
  pointer=e.pointerId;cv.setPointerCapture(pointer);wipe(e)
 }
 cv.onpointermove=e=>{if(pointer===e.pointerId)wipe(e)}
 cv.onlostpointercapture=()=>{pointer=prev=null;shine.style.opacity='0'}
 more.onclick=()=>{
  if(percent===100){dust();return}
  prev=null;const y=53+progress++%4*105
  paint(24,y);paint(812,y);prev=null;shine.style.opacity='0'
 }
 dust()

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Super Wash • How to play | Edek Kids':'Mega Myjnia • Jak grać? | Edek Kids'
  for(const a of document.querySelectorAll('.actions a.gold'))a.setAttribute('href','../?lang='+lang)
  update()
 }
 if(!new URLSearchParams(location.search).has('lang')){
  let preset
  try{preset=localStorage.getItem('edek.lang')}catch{}
  if(!preset&&!/^pl\b/i.test(navigator.language)&&document.documentElement.lang==='pl'){
   const u=new URL(location);u.searchParams.set('lang','en')
   history.replaceState(history.state,'',u)
  }
 }
 new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 language()
})()

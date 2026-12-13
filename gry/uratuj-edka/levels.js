'use strict';
const Isles = ((P)=>{
  // The paths are optional tutorial examples. The solver only checks the physical outcome.
  function volley(name,x,y,width,ink,gem,guide,origins,rails=[]) {
    return {name,kind:'wave',x,y,width,ink,gem,guide,origins,rails,time:4.15,dx:0}
  }
  function swarm(name,x,y,width,ink,gem,guide,nests,rails=[]) {
    return {name,kind:'swarm',x,y,width,ink,gem,guide,nests,rails,time:4.6,dx:0}
  }
  function drop(name,x,y,dx,zx,zy,zr,ink,gem,guide,rails=[]) {
    return {name,kind:'drop',x,y,dx,zone:{x:zx,y:zy,r:zr},width:0,ink,gem,guide,rails,time:4.6}
  }
  function duel(name,x,bx,ink,gem,guide,origins,hp=1){
    const L=volley(name,x,560,102,ink,gem,guide,origins)
    L.boss={x:bx,y:89,r:61,hp}
    L.time=4.4
    return L
  }
  const levels=[
    volley(['Deszcz kulek','Marble shower'],300,550,116,555,[300,265],[[155,335],[206,293],[253,272],[300,265],[347,272],[394,293],[445,335]],
      [[300,115],[217,66],[383,66],[145,133],[455,133]]),
    swarm(['Bzyki na kursie','Buzz patrol'],393,520,113,505,[296,396],[[308,249],[286,336],[296,396],[291,514]],
      [[86,176,5]]),
    drop(['Pierwszy lot','First flight'],300,203,0,300,413,116,392,[300,500],[[197,458],[241,482],[300,500],[359,482],[403,458]]),
    volley(['Z lewej flanki','From the left'],422,488,100,437,[306,302],[[300,394],[306,302],[362,228],[440,204]],
      [[67,229],[108,132],[140,267],[194,140],[176,56]]),
    swarm(['Dwa roje','Twin swarms'],300,529,102,795,[300,307],[[216,528],[209,373],[236,317],[300,307],[370,329],[390,383],[384,528]],
      [[80,138,4],[505,220,4]]),
    drop(['Ślizg','Glide'],148,207,167,348,406,85,410,[374,512],[[231,456],[312,503],[374,512],[426,454]]),
    volley(['Nad wąwozem','Over the canyon'],310,550,83,488,[265,284],[[188,352],[265,284],[349,284],[431,360]],
      [[84,153],[523,148],[128,82],[469,69],[305,62],[235,45],[373,110]],[[46,297,134,323],[480,321,558,284]]),
    swarm(['Pod wiatr','Upwind'],236,481,92,460,[325,315],[[249,259],[325,315],[327,474]],
      [[492,143,4],[504,415,3]],[[122,262,253,262]]),
    drop(['Ciasny zakręt','Narrow turn'],465,207,-223,220,424,61,312,[213,487],[[143,411],[179,469],[213,487],[297,473]]),
    swarm(['Od spodu','From below'],315,398,78,1090,[320,488],[[306,210],[230,258],[214,425],[320,488],[411,446],[408,269],[312,208]],
      [[108,553,4],[512,511,4]]),
    volley(['Kleszcze','Pincer'],302,539,118,603,[298,302],[[186,413],[231,318],[298,302],[362,317],[420,412]],
      [[51,304],[548,309],[55,229],[546,230],[254,92],[342,117]]),
    drop(['Ślad na niebie','Sky trail'],140,215,299,420,441,58,358,[461,524],[[328,490],[416,525],[461,524],[503,445]],[[203,375,250,375]]),
    swarm(['Wąski przesmyk','Tight squeeze'],298,530,99,349,[297,322],[[195,331],[297,322],[407,330]],
      [[102,185,4],[299,99,4],[489,162,4]],[[192,329,197,522],[408,329,399,522]]),
    drop(['Odbij w lewo','Bank left'],441,188,-100,221,457,66,417,[230,545],[[155,464],[189,528],[230,545],[298,493],[369,410]]),
    volley(['Wyrzutnia','Catapult'],175,484,88,399,[273,317],[[220,258],[273,317],[280,453]],
      [[525,355],[514,275],[440,201],[417,352],[532,113],[405,106]]),
    swarm(['Wielkie koło','Full circle'],300,431,69,1340,[301,211],[[180,450],[184,275],[228,213],[301,211],[389,245],[420,340],[415,459],[285,501],[171,450]],
      [[65,218,3],[527,242,3],[318,570,4]]),
    drop(['Hamak','Hammock'],94,212,315,441,469,53,270,[456,533],[[357,505],[405,533],[456,533],[501,455]]),
    volley(['Po skosie','On the slant'],398,548,85,435,[329,321],[[281,451],[329,321],[412,304],[498,351]],
      [[64,260],[86,180],[149,137],[221,71],[294,65],[367,71],[439,64],[522,104]],[[55,401,186,414]]),
    swarm(['Otwarte drzwi','Open door'],185,524,124,385,[272,402],[[274,284],[272,402],[273,519]],
      [[508,109,4],[445,412,4],[468,255,3]],[[69,284,275,284]]),
    volley(['Boczny wiatr','Crosswind'],302,496,120,633,[316,257],[[174,380],[228,283],[316,257],[385,290],[429,378]],
      [[48,311],[549,304],[47,228],[542,227],[100,143],[500,133],[162,81],[413,78],[293,61]]),
    drop(['Złota rampa','Golden ramp'],452,196,-241,172,476,47,282,[148,540],[[99,474],[148,540],[193,540],[262,499]]),
    swarm(['Zygzak','Zigzag'],301,524,79,884,[214,362],[[208,520],[214,362],[219,291],[382,290],[390,386],[387,520]],
      [[100,392,4],[131,103,4],[496,210,4]],[[372,300,500,304],[77,274,205,272]]),
    volley(['Dwie fale','Double wave'],286,540,88,447,[290,312],[[168,396],[210,333],[290,312],[356,330],[410,403]],
      [[99,236],[494,268],[61,160],[545,156],[166,153],[420,120],[219,83],[304,77],[380,69],[127,69],[504,77]]),
    drop(['Na włosku','By a whisker'],120,192,234,474,474,43,470,[456,546],[[277,378],[374,495],[447,546],[484,546],[523,484]]),
    duel(['Kapitan Huk','Captain Boom'],300,300,416,[300,328],[[179,309],[273,328],[327,328],[421,309]],[[300,204],[175,158],[425,158]]),
    duel(['Słoneczny pirat','Solar pirate'],216,430,404,[245,324],[[136,281],[245,324],[350,365]],[[210,126],[124,176],[309,141]]),
    duel(['Admirał Mróz','Admiral Frost'],375,155,471,[354,313],[[216,367],[354,313],[485,262]],[[370,126],[432,168],[289,175],[490,108]],2)
  ]
  function create(seed,stable=false) {
    seed=seed>>>0
    const random=P.rng(seed),custom=!(seed>=1&&seed<=levels.length)
    const index=custom?Math.floor(random()*24):seed-1
    const L=JSON.parse(JSON.stringify(levels[index]))
    L.id=seed;L.index=index;L.custom=custom;L.theme=custom?Math.floor(random()*3):L.boss?index-24:Math.floor(index/8)
    // Generated puzzles preserve the landing envelope or the protected side of a wall.
    const flip=custom&&!stable&&random()<.5
    const shift=custom?Math.round(random()*26)-13:0
    const lift=custom?Math.round(random()*28)-14:0
    const point=([x,y])=>[(flip?600-x:x)+shift,y+lift]
    ;[L.x,L.y]=point([L.x,L.y])
    L.gem=point(L.gem);L.guide=L.guide.map(point)
    L.rails=L.rails.map(([a,b,c,d])=>[...point([a,b]),...point([c,d])])
    if(custom)L.ink+=Math.floor(random()*58)
    L.balls=[]
    if(L.zone){
      ;[L.zone.x,L.zone.y]=point([L.zone.x,L.zone.y]);L.dx*=flip?-1:1
      if(custom&&!stable){L.y+=Math.round(random()*10)-5;L.dx+=Math.round(random()*14)-7;L.zone.r+=Math.round(random()*18)}
    }
    if(L.origins) L.origins.forEach((v,i)=>{
      const [x,y]=point(v)
      const flight=.83+(i%3)*.07+(custom&&!stable?random()*.10:0)
      const offset=([0,-31,31,-16,16][i%5]+(custom&&!stable?random()*32-16:0))*(flip?-1:1)
      const delta=L.y-85-y
      L.balls.push({x,y,r:i===0?32:i%3===0?26:23,delay:L.boss?i*.57:i*.192+(i>=6?.37:0),
        vx:(L.x+offset-x)/flight,vy:delta/flight-265*flight})
    })
    if(L.nests)L.nests.forEach(([a,b,count])=>{
      const [x,y]=point([a,b])
      for(let i=0;i<count;i++){
        const angle=(i-1)*Math.PI*2/count+(custom&&!stable?random()*.44:0),d=count>3?47:35
        L.balls.push({x:x+d*Math.cos(angle),y:y+d*Math.sin(angle),vx:0,vy:0,r:17,
          speed:211+i*9+(custom&&!stable?random()*25:0),phase:i*2.35,curl:i%2?1:-1,delay:.135*i})
      }
    })
    return L
  }
  function build(seed){
    const L=create(seed)
    if(L.custom){
      // Check the optional hint before handing out a new generated puzzle.
      const path=P.stroke(L,L.guide),test=P.begin(L,path)
      while(!test.finish)P.step(test)
      if(!path.ok||test.finish!==1)return create(seed,true)
    }
    return L
  }
  return {build,count:levels.length}
})(typeof module!=='undefined'?require('./physics.js'):Rescue)
if(typeof module!=='undefined')module.exports=Isles

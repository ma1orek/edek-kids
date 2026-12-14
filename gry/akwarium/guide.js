import {art} from './art.js?v=43181809e4'
import {eco,mission,check,clamp,distance} from './ocean.js?v=383845a81c'

export const fishName=(v,t)=>[
 t('Błazenek','Clownfish'),t('Motylek','Butterflyfish'),t('Neon','Neon tetra'),
 t('Welonka','Fantail'),t('Pokolec','Blue tang'),t('Skalar','Angelfish')
][v]
export const fishNote=(v,t)=>[
 t('Pomarańczowe pręgi i zwarta ławica. Pływa w średnim tempie.','Orange bands and a tight school. Swims at a steady pace.'),
 t('Płaski tułów i czarne pasy. Spokojnie zawraca nad koralami.','A flat body and black stripes. Glides gently over coral.'),
 t('Mały i szybki. Tworzy najliczniejszą ławicę w akwarium.','Small and fast. Forms the largest school in the tank.'),
 t('Długi, falujący ogon. Najwolniejsza ryba w naszym ogrodzie.','A long, flowing tail. The slowest swimmer in our garden.'),
 t('Granatowy wzór i żółty ogon. Szybko przemierza rafę.','A navy pattern and yellow tail. Races across the reef.'),
 t('Wysokie płetwy i różowe łuski. Płynie powoli, jak pod żaglami.','Tall fins and pink scales. Sails slowly through the water.')
][v]
export const plants=['grass','rose','kelp','coral']
export function lesson(i,t){
 const lessons=[
  [t('Posadź dwie trawy','Plant two grasses'),['grass','grass','oxygen'],
   t('Dotknij piasku w dwóch różnych miejscach. Świecący krąg podpowiada, gdzie można sadzić.','Tap two different spots on the sand. The glowing ring suggests a good spot.'),
   t('Tlen na starcie 34%  +  2 × 18%  =  70%','Starting oxygen 34%  +  2 × 18%  =  70%')],
  [t('Wybierz ławicę','Choose a school'),[3,0,2],
   t('Wybierz rybę na pasku i dotknij piasku przy trawie. Od drugiego etapu potrzebujesz też korala przy nowej roślinie.','Pick a fish on the bar and tap sand by the grass. From stage two, place coral by the new plant as well.'),
   t('Zbierz 64% tlenu. Po dodaniu ryb zostanie co najmniej 40%.','Reach 64% oxygen. A school uses 24%, leaving at least 40%.')],
  [t('Odszukaj muszlę','Find the shell'),['mask','shell','sonar'],
   t('Wybierz Nurkuj. Podpłyń Edkiem do złotej muszli. Gdy zobaczysz ✓, naciśnij Sonar. Wyklują się trzy młode!','Choose Dive. Swim to the golden shell with Edek. When you see ✓, press Sonar to hatch three fry!'),
   t('Zasięg sonaru to 2,25 m. Głębokość nie ma znaczenia.','Sonar range is 2.25 m at any depth.')],
  [t('Zbuduj trzy siedliska','Build three habitats'),['rose','coral','kelp'],
   t('Wróć do ogrodu. Przygotuj dom dla kolejnej ławicy. Po trzecim wykluciu poznasz wynik i możesz dalej urządzać akwarium.','Return to the garden and build the next home. After three hatchings, see your score and keep decorating.'),
   t('Więcej tlenu, bliższy sonar i mniej poprawek dają więcej punktów.','Earn more for higher oxygen, a closer sonar pulse and fewer edits.')],
  [t('Sterowanie','Controls'),['spade','book','mask'],
   t('Dotknij piasku, by sadzić. Łopatką usuń roślinę lub koral. Pod wodą przeciągnij drążek. Przyciski + i − zmieniają głębokość.','Tap sand to plant. Use the spade to remove plants or coral. Drag the stick to swim. Use + and − for depth.'),
   t('WASD lub strzałki · ruch\nSpacja · akcja\nEnter · nurkowanie\nQ / E · głębokość\nF · atlas ryb\n1–7 · narzędzia','WASD or arrows · move\nSpace · action\nEnter · dive\nQ / E · depth\nF · fish guide\n1–7 · tools')]
 ]
 const [title,row,text,caption]=lessons[i]
 return {title,scene:i===1?art(3)+'<span class="sample">'+art(0)+'</span>'+art(2):row.map(art).join('<i></i>'),text,caption}
}

// Search only when the board changes. Validate each hint with the same rules as a tap.
export function suggest(g,tool){
 let a=mission(g),n=g.stage
 if(g.done||g.free||tool===7||a==='swim')return
 const {plants,reefs}=eco(g)
 let home=g.shoals[n],seed={x:[0,-4,4][n],z:0}
 let root=plants.filter(o=>o.k===n).at(-1)
 let aim=seed,kind=n
 if(a==='reef'){kind=3;aim={x:root.x+1.65,z:root.z}}
 if(a==='school'){kind=n+4;aim={x:root.x,z:root.z+1}}
 if(a==='plant'&&root)aim={x:root.x,z:root.z-2}
 if(a==='home'&&home){
  aim=home
  if(n&&plants.some(o=>o.k===n&&distance(o,home)<3.8))kind=3
 }
 if(kind!==tool)return {kind}
 aim={x:clamp(aim.x,-7.75,7.75),z:clamp(aim.z,-3.85,3.8)}
 for(let i=0;i<1450;i++){
  const r=i===0?0:Math.sqrt(i)*.45,theta=i*2.4,x=aim.x+r*Math.sin(theta),z=aim.z+r*Math.cos(theta)
  if(Math.abs(x)>8.42||Math.abs(z)>4.4||check(g,kind,x,z))continue
  if(kind>=4&&(plants.some(o=>distance(o,{x,z})<.83)||reefs.some(o=>distance(o,{x,z})<.88)))continue
  return {x,z,kind}
 }
 return {kind,missing:true}
}

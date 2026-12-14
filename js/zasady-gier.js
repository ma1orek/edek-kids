// „Jak grać?” dla gier bez osobnej strony z prezentacją. Wskazówki bazują na ekranach
// „Jak grać?” i opisie gry w katalogu.
(() => {
 const rules={
 "edek-miasto":[["tap","Ruszaj drążkiem. Dotknij bursztynowego przycisku na przystanku.","Use the stick to move. Tap the amber button at a stop."],["keys","Poruszaj się klawiszami WASD. Naciśnij E przy drzwiach.","Move with WASD. Press E at a door."],["star","Przesuń palcem po ulicy, żeby rozejrzeć się po mieście.","Swipe across the street to look around town."]],
 "traktor-edka":[["tap","Dotknij znaku na polu, potem obracaj kierownicę.","Tap a field marker, then turn the wheel."],["keys","Jedź strzałkami. Spacja wybiera najbliższy cel.","Drive with the arrows. Space picks the nearest task."],["star","Wciśnij C, żeby zobaczyć pole z innej strony.","Press C to see the field from another angle."]],
 "minigolf":[["tap","Odciągnij piłkę do tyłu i wyceluj w dołek.","Pull back on the ball and aim for the cup."],["keys","Celuj strzałkami w bok. Ustaw siłę strzałkami w górę i w dół. Uderz spacją.","Aim with Left and Right. Set power with Up and Down. Press Space to putt."],["star","Spróbuj odbić piłkę od bandy, żeby ominąć przeszkodę.","Bounce off the side to get around a tricky obstacle."]],
 "pociag-donikad":[["tap","Dotknij znaku tam, gdzie brakuje torów, mostu lub tunelu.","Tap the sign where the track, bridge or tunnel is missing."],["keys","Klawisz 1 wybiera tory, 2 most, a 3 tunel.","Press 1 for track, 2 for a bridge or 3 for a tunnel."],["star","Zacznij od przerwy najbliżej lokomotywy.","Fix the gap closest to the engine first."]],
 "edek-party":[["tap","W pierwszej zabawie z kwiatem dotknij sceny, gdy pąk rozkwitnie na zielono.","In the flower game, tap the stage when the bud blooms green."],["keys","Spacją skacz i łap rytm. Strzałkami utrzymuj równowagę.","Jump and keep the beat with Space. Balance with the arrows."],["star","Każdy gra do końca. Cztery rundy wyłonią zwycięzcę.","Everyone plays all four rounds. The highest total wins."]],
 "piaskownica":[["tap","Przesuwaj palcem po piasku, żeby kopać. Dotknij miejsca na babkę.","Drag through the sand to dig. Tap to place a sand mould."],["keys","Wybierz narzędzie klawiszami od 1 do 5. Przeciągnij myszą.","Pick a tool with keys 1 to 5. Drag with the mouse."],["star","Wykop fosę i wlej do niej wodę.","Dig a moat and fill it with water."]],
 "dobranoc-edku":[["tap","Potrzyj każdy ząbek dwa razy. Dopasuj misia do serduszka.","Brush each tooth twice. Match teddy to the heart."],["keys","Wybieraj strzałkami. Potwierdzaj spacją lub klawiszem Enter.","Choose with the arrows. Press Space or Enter to confirm."],["star","Pociągnij kołdrę w górę, a potem zgaś lampkę.","Pull up the blanket and turn off the light."]],
 "wyspa-edka":[["tap","Dotknij miejsca na wyspie. Przy wodzie użyj przycisku akcji.","Tap a spot on the island. Use the action button by the water."],["keys","Chodź strzałkami. Spacją zarzuć wędkę lub zacznij rozmowę.","Move with the arrows. Press Space to fish or chat."],["star","Zajrzyj do torby i sprawdź swój album.","Open the bag to see your collection."]],
 "edek-kurier":[["tap","Użyj przycisku akcji przy paczce. Prawy pedał rusza autem.","Tap the action button by the parcel. Use the right pedal to drive."],["keys","Jedź klawiszami WASD. Naciśnij E, żeby zeskanować lub oddać paczkę.","Drive with WASD. Press E to scan or hand over the parcel."],["star","Zatrzymaj auto i wysiądź przy celu.","Stop and get out at the destination."]],
 "edek-lampiony":[["tap","Prowadź łódkę palcem po wodzie. Zapalaj lampiony w rytm melodii.","Drag across the water to steer. Light the lanterns to the tune."],["keys","Steruj strzałkami. Spacja zapala lampion. Q powtarza melodię.","Steer with the arrows. Space lights a lantern. Q replays the tune."],["star","Najpierw posłuchaj całej melodii. Potem powtórz kolejność świateł.","Listen to the whole tune first. Then repeat the lights in order."]],
 "ubieramy-edka":[["tap","Znajdź taki sam obrazek i dotknij go!","Tap the matching picture!"],["duo","Zbierz 9 gwiazdek. Online zbieracie je razem!","Collect 9 stars. Online, you collect them together!"],["tap","W garderobie przeciągnij ubranie na Edka.","In the wardrobe, drag an outfit onto Edek."],["keys","1-6 wybiera, strzałki obracają, spacja włącza taniec.","1-6 to pick, arrows to turn, space to dance."]],
 "edek-parkour":[["keys","Użyj strzałek, WASD lub drążka. Dobiegnij do klucza w 3 minuty.","Use arrows, WASD or the stick. Reach the key in 3 minutes."],["keys","Spacja lub Skok. Po chwycie skocz ponownie. Bęben wybija wyżej.","Press Space or tap Jump. Jump again to climb. Drums launch you higher."],["star","Zbieraj gwiazdy. Wygraj na czas! Masz 20 s od mety lidera.","Collect stars. Fastest wins! Finish within 20 s of the leader."]],
 "kto-tak-robi":[["tap","Dotknij zabawki, którą słyszysz.","Tap the toy that makes the sound."],["duo","Dwie gwiazdki za pierwszym razem. Jedna po pomyłce.","Two stars on your first try. One if you try again."],["duo","Online zgadujecie razem. Na jednym ekranie gracie na zmianę.","Guess together online. Take turns on one screen."]],
 "turbo-snieg":[["keys","Skręcaj strzałkami lub A i D. Na lodzie zacznij skręt wcześniej.","Steer with arrows or A and D. Start turning earlier on ice."],["keys","Skacz spacją nad barierkami. Na śnieżnej hopce wybijesz się automatycznie.","Jump over barriers with Space. Snow ramps launch you automatically."],["star","Gwiazdka daje 25 pkt. Trik to 100 pkt. Łącz triki bez zderzeń, aby mnożyć punkty do ×5.","Get 25 points per star and 100 per trick. Avoid crashes to build up to a ×5 multiplier."]],
 "edek-kart":[["tap","Wyprzedź rywali i dojedź do mety. Gaz działa automatycznie.","Beat your rivals to the finish. Acceleration is automatic."],["keys","Skręcaj strzałkami lub A i D. Hamuj strzałką w dół lub S.","Steer with the arrows or A and D. Brake with ↓ or S."],["keys","Na zakręcie trzymaj spację lub DRIFT. Gdy pasek zrobi się złoty, puść, żeby przyspieszyć.","Hold Space or DRIFT in a turn. Release when the bar turns gold to boost."],["duo","We dwoje użyjcie A, D, S i spacji oraz strzałek i prawego Shiftu.","For two players, use A, D, S and Space plus arrows and Right Shift."]],
 "edek-band":[["tap","Wybierz instrument. Edki zagrają pozostałe partie.","Pick an instrument. The other robots play the rest."],["keys","Naciśnij przycisk, gdy nuta trafi w taki sam kontur. Użyj A S D lub strzałek ← ↓ →.","Tap as each note reaches its matching outline. Use A S D or the arrow keys ← ↓ →."],["star","Im bliżej rytmu, tym więcej punktów. Zbierz 50% na pierwszą gwiazdkę.","Better timing earns more points. Reach 50% for a star."]],
 "galaretkowe-edki":[["duo","Naciśnij spację. W grupie chwyćcie we dwoje.","Press Space. In a team, two Eds need to lift."],["tap","Stańcie na obu guzikach. Solo wciśnij je po kolei.","Step on both buttons. On your own, press them one by one."],["star","Podejdź z tacą. Gwiazdka sama przyciągnie deser!","Get close. The star pulls the jelly in for you!"]],
 "magiczne-ksztalty":[["tap","Przesuń klocek do takiego samego otworu.","Drag a block to its matching hole."],["tap","Możesz też stuknąć najpierw klocek, potem otwór.","You can also tap the block, then the hole."],["keys","Klawisze L, strzałki i Enter też działają.","Use L, the arrow keys and Enter on a keyboard."]],
 "skarby-edka":[["tap","Znajdź skarb z obrazka i dotknij go. Odsuń inne rzeczy. Przesuń palcem po piasku, żeby go odgarnąć.","Tap the treasure shown above. Move other items aside. Swipe the sand to brush it away."],["star","Lupa wskazuje skarb. Z podpowiedzią nie ma premii za szybkość.","The lens reveals the treasure. Using it skips the speed bonus."],["duo","W pokoju wspólnie szukacie 15 skarbów na 3 stanowiskach.","Work together online to find 15 treasures at 3 dig sites."]],
 "edek-szczyt":[["duo","Wszyscy muszą wejść na szczyt. Przy każdej fladze odzyskacie trzy próby.","Reach the top together. Each flag restores all three tries."],["star","Biegnij w stronę gwiazdy. Przytrzymaj skok, żeby złapać krawędź i wejść na półkę.","Move toward the star. Hold jump to grab the edge and climb up."]],
 "domki-edka":[["tap","Wykonuj zadania po kolei albo wymyśl własną historię.","Follow the clues in order or make up your own story."],["tap","Dotknij postaci, a potem podłogi. Otwórz lodówkę lub skrzynię.","Tap a character, then the floor. Open the fridge or the chest."],["keys","WASD lub strzałki to ruch. Tab wybiera rzecz, Enter jej używa, spacja to gest.","Move with WASD or arrows. Tab selects an item, Enter uses it, Space waves."],["duo","Dotknij książki, by wybrać zabawę bez zadań. Online każdy prowadzi własną postać.","Tap the book to play without tasks. Online, each player controls a character."]],
 "pociag-kolorow":[["tap","Stuknij zabawkę, potem wagon w tym samym kolorze. Możesz też przeciągać!","Tap a toy, then tap the wagon of the same colour. You can drag it too!"],["tap","Wybierz drogę i zagwiżdż!","Pick a route and toot the whistle!"],["keys","Strzałki i Enter · Esc zatrzymuje grę","Arrows and Enter · Esc to pause"]],
 "tajny-rysunek":[["star","Co rysuje Edek? Wskaż obrazek. Im szybciej zgadniesz, tym więcej punktów.","What’s Edek drawing? Pick a picture. Guess early for more points."],["tap","Masz dwie próby. Zgadnij 4 z 6 rysunków!","Two tries per round. Get 4 out of 6 right!"],["duo","Zaproś drugą osobę kodem. Dotknij karty lub zarysu na papierze. Druga osoba zgaduje. Potem zamiana!","Invite a friend with a code. Tap a card or an outline on paper. Your friend guesses, then you swap!"],["keys","Klawisze 1 do 5 lub strzałki i Enter. Esc pauzuje grę.","Use 1 to 5 or arrows and Enter. Esc pauses the game."]],
 "edek-mowi":[["tap","Posłuchaj Edka. Prosi o czerwone jabłko? Dotknij czerwonego jabłka!","Listen to Edek. Did he ask for a red apple? Tap the red apple!"],["duo","Dotknij Edka, żeby powtórzyć. W parze grajcie na zmianę.","Tap Edek to hear it again. In pairs, take turns."]],
 "zwierzakowo":[["tap","Znajdź na dywanie to, o co prosi panda. Zbierz cztery łapki, zanim skończy się czas!","Find what the panda wants on the rug. Collect four paws before time runs out!"],["duo","Dotknij Edka, a zatańczy! Online pomagacie pandzie razem.","Tap Edek to dance! Play online to care for your panda together."],["keys","Klawisze 1 do 4 wybierają przedmiot. Spacja zastępuje dotyk.","Keys 1 to 4 choose an item. Space works like a tap."]],
 "moje-zoo":[["tap","Wybierz zwierzątko. Dodaj dwie rzeczy na wybiegu.","Pick an animal. Add two things to its habitat."],["tap","Na dole znajdź obrazek z dymka. Dotknij go, a potem zwierzątka. Możesz też przeciągać!","Find the matching picture below. Tap it, then tap the animal. You can drag it too!"],["star","Zapełnij cztery kropki. Za trafienie od razu dostaniesz 100 punktów, a po pomyłce 80.","Fill the four dots. Earn 100 points on your first try or 80 if you try again."],["keys","Klawisze 1-5 wybierają. Strzałki zmieniają zwierzątko. Spacja podaje. Esc to pauza.","Keys 1-5 select an item. Arrows switch animals. Space gives the item. Esc pauses."]],
 "ogrodek-edka":[["duo","Podlej, gdy kropla ma złotą obwódkę. Wyrośnie rzadka odmiana! Znajomy może podlać drugi raz.","Water when the drop has a gold rim for a rare bloom! A friend can water it again."],["tap","Zbierz kwiaty z listy u góry. Rosną także po wyjściu z gry i nigdy nie więdną.","Pick the flowers shown at the top. They grow while you’re away and never wilt."],["keys","1, 2, 3 wybierają nasiona. Strzałki wybierają grządkę, spacja wykonuje ruch.","1, 2, 3 select seeds. Arrows select a bed. Press Space to act."]],
 "wesole-cyferki":[["tap","Dotknij jabłek","Tap the apples"],["tap","Policz je","Count them"],["tap","Wybierz cyfrę","Pick a number"],["duo","Za każdą zagadkę dostajecie gwiazdkę. Za trafienie od razu dostajecie drugą. W parze liczycie razem, a cyfrę wybieracie osobno.","Earn one star for each puzzle and one more for a first try. In a pair you count together, then each pick a number."]],
 "klocki-3d-edka":[["tap","Wybierz część z paska. Dotknij jej zarysu na stole.","Choose a part below. Tap its outline on the table."],["keys","Obróć klocek przyciskiem lub klawiszem R. Przeciągnij, żeby obejrzeć model.","Use the turn button or R to rotate a part. Drag to orbit the model."],["duo","Leć przez obręcze. Zmieniaj pas strzałkami. W grupie każdy może sterować.","Fly through the hoops. Use arrows to switch lanes. Everyone can steer online."]],
 "wielka-zjezdzalnia":[["tap","Kto pierwszy w basenie?","Who’ll reach the pool first?"],["tap","Przeskocz piłkę!","Hop over the ball!"],["star","Łap gwiazdki!","Grab stars!"],["duo","Każdy na swojej połowie","Use your half of the screen"]],
 "magiczna-kolorowanka":[["tap","Wybierz kolor.","Choose a colour."],["tap","Dotknij części figurki, żeby ją pomalować.","Tap a part of the figure to paint it."],["tap","Przesuń szybko, żeby obrócić figurkę. Przytrzymaj palec i maluj po figurce.","Swipe to turn the toy. Hold and drag to paint across the toy."],["tap","Pomaluj trzy zwierzaki. Zobacz, jak tańczą!","Paint three animals and watch them dance!"]],
 "neon-drift":[["star","Gaz działa sam. Wygraj wyścig na dwa okrążenia.","Auto throttle is on. Win the two-lap race."],["keys","Skręcaj strzałkami lub klawiszami A i D. Hamuj strzałką w dół. R to widok w tył, C przełącza kamerę.","Steer with arrows or A and D. Brake with ↓. R looks back, C switches camera."],["keys","Na zakręcie trzymaj kierunek i spację lub przycisk DRIFT.","In a bend, hold a direction and Space or DRIFT."],["duo","Na jednym ekranie użyj A, D i S oraz ←, → i ↓. Hamulce to W i ↑.","On one screen use A, D, S and ←, →, ↓. Brake with W and ↑."]],
 "edek-na-linie":[["keys","Naciśnij spację lub dotknij ekranu, żeby wystrzelić linę. Trzymaj, żeby się rozbujać.","Press Space or touch the screen to fire. Keep holding to swing."],["tap","Puść na zielonym, żeby polecieć. Naciśnij ponownie, żeby złapać kolejny magnes.","Release on green to fly. Press again to catch the next magnet."],["keys","Wygrywa najdłuższy lot. Poziom rośnie co 400 m. Na boki steruj palcem lub strzałkami.","Longest flight wins. Level up every 400 m. Drag or use arrows to steer."]],
 "warcaby-edka":[["tap","Zbij albo zablokuj wszystkie figury przeciwnika.","Capture or block every opposing piece."],["tap","Przeciągnij pionek lub wybierz go i dotknij żółtego pola. Idź o jedno ciemne pole po skosie do przodu.","Drag a piece or tap it and a yellow target. Move one dark square diagonally forward."],["keys","Strzałki przesuwają kursor, Enter wybiera pole, Esc otwiera pauzę.","Move with arrow keys, select with Enter and pause with Esc."]],
 "cymbergaj-edka":[["star","Wbij złoty krążek do bramki rywala. Kto pierwszy strzeli 5 goli, wygrywa.","Hit the gold puck into the other goal. First to 5 wins."],["keys","Prowadź uchwyt palcem lub myszką. Szybszy ruch to mocniejszy strzał.","Drag with your finger or mouse. Swipe faster for a harder shot."],["duo","W duecie każdy gra na własnej połowie.","Two players? Each of you plays on your own half."]],
 "mistrz-wiezy":[["keys","Przesuń piętro palcem lub strzałkami. Możesz też poczekać, aż samo nadjedzie.","Drag the floor, use the arrows or wait for it to swing into place."],["keys","Gdy cel świeci na zielono, stuknij, pociągnij w dół lub naciśnij spację.","When the target turns green, tap, pull down or press Space."],["star","Wiatr mocniej znosi lekkie piętra. Gwiazda pokazuje, gdzie jest środek ciężkości.","Wind pushes light floors further. The star marks the weight balance."],["tap","Solo możesz zbudować 30 pięter.","Stack up to 30 floors solo."]],
 "turbo-basket":[["star","Masz 12 sekund na akcję. Przytrzymaj rzut i puść na zielonym polu. Trafienie daje 2 punkty, a zza łuku 3.","You have 12 seconds to shoot. Hold shoot and release in the green zone. Score 2 points inside the arc or 3 from outside."],["tap","Pod koszem naciśnij rzut, żeby zrobić wsad. Zwód pomaga ominąć rywala.","Tap shoot near the hoop to dunk. Dash past the defender."],["star","Do 7 punktów","First to 7"]],
 "ping-pong-edka":[["keys","Przeciągaj palcem lub myszką. Możesz też użyć strzałek. Rakietka odbija sama.","Drag or use the arrow keys. Your paddle hits automatically."],["tap","Złoty krąg pokazuje odbicie. Przesuń rakietkę w bok tuż przed kontaktem, żeby podkręcić piłkę.","The gold ring marks the bounce. Sweep sideways just before contact to add spin."],["duo","Szybki ruch w stronę siatki lub ↑ daje mocne uderzenie. W duecie drugi gracz używa A, D i W.","Swipe towards the net or press ↑ for a power shot. Player two uses A, D and W."],["star","Zdobądź 5 punktów z przewagą dwóch. Serwis jest automatyczny.","Get 5 points and win by two. Serves are automatic."]],
 "szachy-edka":[["tap","Wybierz swoją figurę, potem pole z kropką. Możesz też przeciągać figury. Pomarańczowa ramka oznacza bicie. Białe zaczynają.","Select one of your pieces, then a dot. You can also drag. An orange frame marks a capture. White moves first."],["tap","Daj mata! Zaatakuj króla tak, żeby nie mógł uciec, zasłonić się ani zbić atakującego.","Checkmate the king! Attack it so it cannot move away, block or capture the attacker."],["tap","Pion idzie o jedno pole w przód, ze startu może o dwa. Bije po skosie.","Pawns move forward one square, or two on their first move. They capture diagonally."]],
 "sciana-nadchodzi":[["tap","Ustaw Edka tak jak w otworze. Przeciągaj ręce, nogi i głowę albo dotykaj przycisków pod robotem.","Match Edek to the opening. Drag his arms, legs and head or tap the controls below him."],["tap","Zielony haczyk oznacza, że ta część pasuje. Po 3 ścianach podpowiedzi znikają. Wrócą, jeśli utkniesz.","A green check means that part fits. After 3 walls the hints fade. They return if you get stuck."],["keys","Graj szybko i oszczędzaj ruchy, żeby zdobyć premię. Przy złotej ścianie dotknij ekranu lub wciśnij spację, gdy pojawi się „Salto”.","Earn bonuses for speed and using the fewest moves. On gold walls, tap the screen or press space when “Flip” appears."]]
}
 const icons={
  tap:"M9 12V5a2 2 0 1 1 4 0v6l5 1q3 0 2 4l-2 6H9l-6-8a2 2 0 0 1 3-2l3 3Zm-4-5a6 6 0 1 1 12 0",
  keys:"M2 6h20v12H2z M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10",
  star:"m12 2 3.1 6.2L22 9.3l-5 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-4.9 6.9-1.1Z",
  duo:"M2 20v-1a6 6 0 0 1 12 0v1 M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 4a3.5 3.5 0 0 1 0 7m1 3q5 1 5 6",
  book:"M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14",
  close:"M6 6l12 12M6 18 18 6",
  play:"M6 3l15 9-15 9Z"
 }
 const icon=k=>'<svg class="gi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
 const both=(pl,en)=>'<span data-l="pl">'+pl+'</span><span data-l="en" lang="en">'+en+'</span>'
 const esc=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[c])
 const lang=()=>document.documentElement.lang==="en"?"en":"pl"
 let dialog=null,opener=null
 function build(){
  dialog=document.createElement("dialog")
  dialog.id="game-rules"
  dialog.setAttribute("aria-labelledby","rules-heading")
  dialog.innerHTML='<header><b>'+icon("book")+'</b><h2 id="rules-heading">'+both("Jak grać?","How to play")+'</h2><button type="button" class="close">'+icon("close")+'<span class="game-sr">'+both("Zamknij","Close")+'</span></button></header><div class="guide-detail"></div>'
  document.body.append(dialog)
  dialog.querySelector(".close").onclick=()=>dialog.close()
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()})
  dialog.addEventListener("close",()=>{
   const v=dialog.querySelector("video")
   if(v){v.pause();v.removeAttribute("src");v.load()}
   if(opener?.isConnected)opener.focus({preventScroll:true})
   opener=null
  })
 }
 function show(card,slug,btn){
  if(!dialog)build()
  opener=btn
  const title=card.querySelector(".game-heading h3")
  const start=card.querySelector("a.game-start")
  const online=card.querySelector("a.ew-game-online")
  const video=card.querySelector("video")
  const poster=card.querySelector(".game-poster")?.src||video?.poster
  const src=video?.dataset.src||video?.getAttribute("src")||""
  const list=rules[slug].map(([k,pl,en])=>'<li><b>'+icon(k)+'</b><span>'+both(esc(pl),esc(en))+'</span></li>').join("")
  const pane=dialog.querySelector(".guide-detail")
  pane.innerHTML='<div class="guide-info"><div class="guide-left"><div class="guide-preview"><video muted loop playsinline controls preload="none"'+(poster?' poster="'+poster+'"':"")+(src?' src="'+src+'"':"")+'></video></div></div><div class="guide-tips"><h3></h3><ul>'+list+'</ul></div></div><div class="guide-actions"></div>'
  if(title)pane.querySelector("h3").append(...Array.from(title.childNodes,n=>n.cloneNode(true)))
  if(slug!=="sciana-nadchodzi"){
   const tour=document.createElement("a")
   tour.className="guide-switch"
   tour.style.cssText="margin-top:10px;width:100%;text-decoration:none"
   tour.href="/gry/"+slug+"/prezentacja/"+(lang()==="en"?"en/":"")
   tour.innerHTML=icon("play")+both("Poznaj grę","Explore the game")
   pane.querySelector(".guide-left").append(tour)
  }
  const actions=pane.querySelector(".guide-actions")
  if(online){const a=online.cloneNode(true);actions.append(a)}
  if(start){
   const a=document.createElement("a")
   a.className="cta gold"
   a.href=start.getAttribute("href")
   a.innerHTML=icon("play")+both("Zagraj teraz","Play now")
   actions.append(a)
  }
  dialog.showModal()
  dialog.scrollTop=0
  dialog.querySelector(".close").focus({preventScroll:true})
 }
 for(const card of document.querySelectorAll("#gry .game-tile")){
  const play=card.querySelector(".zone-play")
  const start=play?.querySelector("a.game-start")
  if(!start||play.querySelector(".zone-help"))continue
  const slug=new URL(start.href,location.href).pathname.split("/")[2]
  if(!rules[slug]?.length)continue
  const btn=document.createElement("button")
  btn.type="button"
  btn.className="zone-help"
  btn.setAttribute("aria-haspopup","dialog")
  btn.dataset.rules=slug
  btn.innerHTML=icon("book")+both("Jak grać?","How to play")+'<span class="game-sr"> · '+esc(card.querySelector(".game-heading h3")?.textContent.trim()||slug)+'</span>'
  btn.addEventListener("click",()=>show(card,slug,btn))
  play.append(btn)
 }
})()

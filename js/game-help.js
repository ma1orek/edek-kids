// Shared by the home page and the game library. Each entry has a stable fragment,
// one film with captions and three short illustrated tips.
(() => {
 const icons={
  "book": "M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14",
  "all": "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  "duo": "M2 20v-1a6 6 0 0 1 12 0v1 M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 4a3.5 3.5 0 0 1 0 7m1 3q5 1 5 6",
  "note": "M9 17V5l12-3v14M9 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0m12-2a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M9 9l12-3",
  "music": "M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4",
  "bolt": "M14 2 4 14h7l-1 8 10-12h-7Z",
  "steer": "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M3 10h18m-9 12v-8m-9-3 9 4 9-4",
  "side": "M2 12h20m-5-5 5 5-5 5M7 7l-5 5 5 5",
  "jump": "M12 18V3M5 10l7-7 7 7M4 21h16",
  "star": "m12 2 3.1 6.2L22 9.3l-5 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-4.9 6.9-1.1Z",
  "tools": "M3 8l9-5 9 5-9 5Z M3 8v10l9 5 9-5V8M12 13v10M7.5 5.5l9 5v5",
  "fruit": "M12 8c-9-6-12 8-5 13 2 2 4-1 5-1s3 3 5 1c7-5 4-19-5-13ZM12 8q-1-6 6-6-1 6-6 6ZM12 8 8 3",
  "rocket": "M7 12Q12 2 22 2q0 10-10 15ZM7 12H2l3-5 6-1m1 11v5l5-3 1-6M7 17l-4 4m13-13h.2",
  "bottle": "M9 3h6m-5 0v4l-3 4v10h10V11l-3-4V3M7 13h10M7 18h10",
  "waves": "M2 6q2.5 3 5 0t5 0 5 0 5 0M2 12q2.5 3 5 0t5 0 5 0 5 0M2 18q2.5 3 5 0t5 0 5 0 5 0",
  "clock": "M21 13a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 2h6m-3 11V8m0 5 4 2M19 6l2-2",
  "snow": "M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m15 5-4-1 1-4M3 14l4 1-1 4m15-5-4 1 1 4",
  "camera": "M4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  "close": "M6 6l12 12M6 18 18 6",
  "play": "M6 3l15 9-15 9Z",
  "paw": "M5 18q0-3 5-6 2-1 4 0 5 3 5 6 0 4-7 2-7 2-7-2ZM3 10v.4m5-5V6m8-1v1m5 4v.4",
  "tap": "M9 12V5a2 2 0 1 1 4 0v6l5 1q3 0 2 4l-2 6H9l-6-8a2 2 0 0 1 3-2l3 3Zm-4-5a6 6 0 1 1 12 0",
  "magnet": "M4 4h5v10a3 3 0 0 0 6 0V4h5v10a8 8 0 0 1-16 0ZM4 9h5m6 0h5",
  "drop": "M12 2q8 9 8 12a8 8 0 1 1-16 0q0-3 8-12ZM8 14q0 4 4 4"
 }
 const guides={
  "edek-geo": {"anchor":"edek-geo-instr","title":"EDEK Geo 2.0","titleEN":"EDEK Geo 2.0","video":"/gry/edek-geo/prezentacja/film.mp4","captions":"/gry/edek-geo/prezentacja/passport.pl.vtt","poster":"/gry/edek-geo/cover.webp","help":false,"privacy":false,"steps":[["tap","Przeciągnij panoramę.","Drag to look around."],["star","Postaw pinezkę na mapie.","Place a pin on the map."],["duo","Zaproś drugą osobę do pokoju.","Invite a friend to a room."]]},
  "noc-w-muzeum": {"anchor":"noc-w-muzeum-instr","title":"Noc w muzeum","titleEN":"Museum After Dark","video":"/gry/noc-w-muzeum/gameplay.mp4","captions":"/gry/noc-w-muzeum/gameplay.vtt","poster":"/gry/noc-w-muzeum/cover.webp","help":false,"privacy":false,"steps":[["star","Zbierz trzy gwiazdki w każdej sali.","Collect three stars in every gallery."],["tap","Przytrzymaj różdżkę lub spację, gdy miś świeci latarką.","Hold the wand or Space when the bear shines his torch."],["duo","W duecie gracie na zmianę na jednym urządzeniu.","In Duet, take turns on one device."]]},
  "quiz-edka": {"anchor":"quiz-edka-instr","title":"Wielki quiz Edka","titleEN":"Edek’s Big Quiz","video":"/gry/quiz-edka/gameplay.mp4","captions":"/gry/quiz-edka/gameplay.vtt","poster":"/gry/quiz-edka/cover.webp","help":false,"privacy":false,"steps":[["star","Wybierz wiek: 5-7, 8-10 albo 11+.","Pick an age group: 5-7, 8-10 or 11+."],["tap","Dotknij odpowiedzi. Skan i Echo pomogą raz na rundę.","Tap an answer. Scan and Echo help once per round."],["duo","Z rodziną gra od 2 do 4 osób na zmianę.","Play with family: 2 to 4 players take turns."]]},
  "lody-gigant": {"anchor":"lody-gigant-instr","title":"Lody Gigant","titleEN":"Mega Scoops","video":"/gry/lody-gigant/gameplay.mp4","captions":"/gry/lody-gigant/gameplay.vtt","poster":"/gry/lody-gigant/cover.webp","help":false,"privacy":false,"steps":[["tap","Naciśnij „Rzut” lub spację, gdy łyżka jest w górze.","Press Throw or Space when the scoop is up."],["side","Przesuwaj rożek pod spadającą gałkę.","Move the cone under the falling scoop."],["star","Ułóż 24 gałki i zdobądź premię za cały deser.","Stack all 24 scoops for the full dessert bonus."]]},
  "uratuj-edka": {"anchor":"uratuj-edka-instr","title":"Uratuj Edka!","titleEN":"Save Edek!","video":"/gry/uratuj-edka/gameplay.mp4","captions":"/gry/uratuj-edka/gameplay.vtt","poster":"/gry/uratuj-edka/cover.webp","help":false,"privacy":false,"steps":[["tap","Narysuj palcem lub myszą jedną kreskę nad Edkiem.","Draw one line above Edek with a finger or mouse."],["bolt","Stuknij w dobrym momencie, żeby uwolnić impuls.","Tap at the right moment to unleash a pulse."],["star","Oszczędzaj atrament, żeby zdobyć trzy gwiazdki.","Save ink to earn three stars."]]},
  "edek-rush": {"anchor":"edek-rush-instr","title":"Edek Rush: Tower Defence","titleEN":"Edek Rush: Tower Defence","video":"/gry/edek-rush/prezentacja/film.mp4","captions":"/gry/edek-rush/prezentacja/picnic.pl.vtt","poster":"/gry/edek-rush/cover.webp","help":false,"privacy":false,"steps":[["tap","Wybierz miejsce na wieżę.","Pick a spot for a tower."],["waves","Połącz wodę z wiatrem.","Pair water with wind."],["star","Zbieraj z Edkiem truskawki.","Collect strawberries with Edek."]]},
  "edek-stars": {"anchor":"edek-stars-instr","title":"Edek Stars","titleEN":"Edek Stars","video":"/gry/edek-stars/prezentacja/film.mp4","captions":"/gry/edek-stars/prezentacja/comet.pl.vtt","poster":"/gry/edek-stars/cover.webp","help":false,"privacy":false,"steps":[["tap","Wybierz robota i arenę.","Pick a robot and an arena."],["duo","Podaj kometę partnerowi.","Pass the comet to your teammate."],["star","Rzuć do bazy swojej pary.","Throw it into your team’s base."]]},
  "wodna-arena": {"anchor":"wodna-arena-instr","title":"Wodna arena","titleEN":"Splash Squad","video":"/gry/wodna-arena/prezentacja/film.mp4","captions":"/gry/wodna-arena/prezentacja/splash.pl.vtt","poster":"/gry/wodna-arena/cover.webp","help":false,"privacy":false,"steps":[["tap","Przytrzymaj kroplę lub spację.","Hold the drop or Space."],["waves","Uzupełnij wodę w fontannie.","Refill at a fountain."],["star","Złap złotą perłę.","Grab the golden pearl."]]},
  "pod-ziemia": {"anchor":"pod-ziemia-instr","title":"Edek pod ziemią","titleEN":"Edek Digs Deep","video":"/gry/pod-ziemia/prezentacja/film.mp4","captions":"/gry/pod-ziemia/prezentacja/tunnel.pl.vtt","poster":"/gry/pod-ziemia/cover.webp","help":false,"privacy":false,"steps":[["tap","Wierć strzałkami lub drążkiem.","Drill with the arrows or stick."],["star","Odszukaj trzy Lumiki.","Find three Glimmers."],["jump","Przebij kolce z turbo.","Boost through spikes."]]},
  "na-rybach": {"anchor":"na-rybach-instr","title":"Edek na rybach","titleEN":"Fishing with Edek","video":"/gry/na-rybach/prezentacja/film.mp4","captions":"/gry/na-rybach/prezentacja/lake.pl.vtt","poster":"/gry/na-rybach/cover.webp","help":false,"privacy":false,"steps":[["tap","Wybierz przynętę i dotknij ryby.","Select a lure and tap a fish."],["waves","Przeprowadź przynętę przez obręcze.","Guide your lure through the rings."],["star","Utrzymaj spławik w zielonym polu.","Keep the float in the green zone."]]},
  "balonowe-sumo": {"anchor":"balonowe-sumo-instr","title":"Balonowe sumo","titleEN":"Bubble Bump","video":"/gry/balonowe-sumo/prezentacja/film.mp4","captions":"/gry/balonowe-sumo/prezentacja/bubble.pl.vtt","poster":"/gry/balonowe-sumo/cover.webp","help":false,"privacy":false,"steps":[["tap","Steruj drążkiem lub WASD.","Steer with the stick or WASD."],["star","Wykonaj zryw tuż przed zderzeniem.","Dash just before impact."],["duo","Zaproś znajomych do pokoju.","Invite friends to a room."]]},
  "rozmontuj-edka": {"anchor":"rozmontuj-edka-instr","title":"Edek w rozsypce","titleEN":"Edek Goes to Pieces","video":"/gry/rozmontuj-edka/prezentacja/film.mp4","captions":"/gry/rozmontuj-edka/prezentacja/repair.pl.vtt","poster":"/gry/rozmontuj-edka/cover.webp","help":false,"privacy":false,"steps":[["jump","Skacz spacją lub strzałką.","Jump with Space or the up arrow."],["tap","Klawiszem E użyj części.","Press E to use a part."],["star","Uratuj robocika i wskocz do portalu.","Rescue a little bot and jump into the portal."]]},
  "laboratorium": {"anchor":"laboratorium-instr","title":"Laboratorium Edka","titleEN":"Edek’s Critter Lab","video":"/gry/laboratorium/prezentacja/film.mp4","captions":"/gry/laboratorium/prezentacja/brew.pl.vtt","poster":"/gry/laboratorium/cover.webp","help":false,"privacy":false,"steps":[["tap","Połącz dwa składniki.","Mix two ingredients."],["star","Złap trzy gwiazdki.","Collect three stars."],["book","Odkryj stworka w atlasie.","Find your critter in the guide."]]},
  "fryzjer-edek": {"anchor":"fryzjer-edek-instr","title":"Edek fryzjer","titleEN":"Edek’s Salon","video":"/gry/fryzjer-edek/prezentacja/salon.mp4","captions":"/gry/fryzjer-edek/prezentacja/salon.pl.vtt","poster":"/gry/fryzjer-edek/cover.webp","help":false,"privacy":false,"steps":[["tap","Wybierz zwierzaka i dotknij jego życzenia.","Choose a pet and tap its wish."],["star","Przeciągnij narzędzie po zaznaczonych pasmach.","Drag the tool over the highlighted strands."],["book","Wybierz „Gotowe!”, żeby zapisać fryzurę.","Tap Done to save your style."]]},
  "bar-mleczny": {"anchor":"bar-mleczny-instr","title":"Bar mleczny Edka","titleEN":"Edek’s Polish Diner","video":"/gry/bar-mleczny/prezentacja/bar.mp4","captions":"/gry/bar-mleczny/prezentacja/bar.pl.vtt","poster":"/gry/bar-mleczny/cover.webp","help":false,"privacy":false,"steps":[["tap","Wybierz dymek, żeby znaleźć danie.","Tap a bubble to find the dish."],["star","Ulep pierogi, podrzuć naleśnik albo nalej zupy.","Pinch pierogi, flip a pancake or pour some soup."],["duo","Dodaj to, co w dymku, i wybierz „Podaj”.","Match the topping and tap Serve."]]},
  "wyspy-przyjazni": {"anchor":"wyspy-przyjazni-instr","title":"Wyspy Przyjaźni","titleEN":"Friendship Islands","video":"/gry/wyspy-przyjazni/prezentacja/port.mp4","captions":"/gry/wyspy-przyjazni/prezentacja/port.pl.vtt","poster":"/gry/wyspy-przyjazni/cover.webp","help":false,"privacy":false,"steps":[["tap","Stań na przycisku w swoim kolorze. Kładka połączy wyspy. Otwórzcie wszystkie mosty, żeby uruchomić portal.","Stand on your colour switch. A bridge will connect the islands. Open every bridge to activate the portal."],["bolt","Skocz z czerwonej trampoliny. Tuż przed opadaniem naciśnij skok jeszcze raz, żeby dolecieć wyżej.","Jump from the red spring. Jump again just before you start falling to reach higher islands."],["star","Poczekaj, aż wyspa z żółtym paskiem zjedzie niżej. Wyląduj na środku i daj się podwieźć do gwiazdki.","Wait for the island with the yellow stripe to descend. Land in the middle and ride it up to the star."],["snow","Na lodzie puść drążek trochę wcześniej. Gdy portal rozbłyśnie na turkusowo, stańcie w nim razem.","On ice, release the stick a little earlier. When the portal turns turquoise, both players must stand in it together."]]},
  "turbo-gol": {"anchor":"turbo-gol-instr","title":"Turbo Gol","titleEN":"Turbo Goal","video":"/gry/turbo-gol/prezentacja/port.mp4","captions":"/gry/turbo-gol/prezentacja/port.pl.vtt","poster":"/gry/turbo-gol/cover.webp","help":false,"privacy":false,"steps":[["tap","Ustaw Edka za piłką, twarzą do bramki rywala. Niebieski strzela do pomarańczowej bramki.","Line up behind the ball, facing your opponent’s goal. Blue shoots at the orange net."],["tap","Zanim dotkniesz piłki, naciśnij Zryw. Piłka poleci szybciej i odbije się od murawy.","Dash just before you reach the ball. It will fly faster and bounce on the grass."],["star","Po golu obaj gracze wracają na swoje połowy. Do zwycięstwa wystarczy pięć goli lub prowadzenie po 75 sekundach.","Both players return to their own half after a goal. Score five goals or lead after 75 seconds to win."]]},
  "kolorowy-szal": {"anchor":"kolorowy-szal-instr","title":"Kolorowy Szał","titleEN":"Colour Rush","video":"/gry/kolorowy-szal/prezentacja/port.mp4","captions":"/gry/kolorowy-szal/prezentacja/port.pl.vtt","poster":"/gry/kolorowy-szal/cover.webp","help":false,"privacy":false,"steps":[["tap","Edek maluje kratki, po których biegnie. Za każdą świeżo zamalowaną kratkę dostajesz punkt.","Edek paints as you run. Each newly painted square gives you a point."],["waves","Zakręć kilka razy i kieruj się z powrotem do swojego śladu. Uważaj, żeby rywal nie przeciął pętli.","Turn a few times and head back to your own trail. Avoid letting your opponent cut through your loop."],["star","Połącz oba końce śladu. Każda kratka zalana farbą w środku daje dwa punkty. Już zdobyte punkty są bezpieczne.","Join the ends of your trail. Each newly filled square inside is worth two points. Points you’ve earned are safe."]]},
  "mega-myjnia": {"anchor":"mega-myjnia-instr","title":"Mega Myjnia","titleEN":"Super Wash","video":"/gry/mega-myjnia/prezentacja/port.mp4","captions":"/gry/mega-myjnia/prezentacja/port.pl.vtt","poster":"/gry/mega-myjnia/cover.webp","help":false,"privacy":false,"steps":[["tap","Wybierz pojazd i przeciągaj strumień po błocie.","Pick a vehicle and drag the spray over the mud."],["waves","Włącz superpianę, gdy przycisk się naładuje.","Switch on super foam when it charges up."],["star","Dotknij lupy, żeby znaleźć ostatnią plamę.","Use the magnifying glass to find the last stain."]]},
  "glebia": {"anchor":"ocean-instr","title":"Ocean Światła","video":"/gry/glebia/gameplay.mp4","captions":"/gry/glebia/lumi.vtt","poster":"/gry/glebia/cover.webp","help":true,"privacy":true,"steps":[["waves","Płyń palcem, myszą lub strzałkami.","Steer by touch, mouse or arrow keys."],["star","Przepłyń przez 8 bram i dotrzyj do Lumi z sercem.","Pass 8 gates and reach Lumi with a heart left."],["duo","Na mecie wybierz „Pojedynek” i zamieńcie się.","Pick Pojedynek at the finish and take turns."]]},
  "dino-wyprawa": {"anchor":"dino-instr","title":"Dino Wyprawa","video":"/gry/dino-wyprawa/gameplay.mp4","captions":"/gry/dino-wyprawa/gameplay.vtt","poster":"/gry/dino-wyprawa/cover.webp","help":true,"privacy":true,"steps":[["paw","Idź po tropach. Użyj drążka lub strzałek.","Follow tracks using the joystick or arrow keys."],["camera","Wybierz „Aparat” i „Zrób zdjęcie” lub naciśnij dwa razy spację.","Tap Aparat and Zrób zdjęcie, or press Space twice."],["star","Każdy nowy gatunek na zdjęciu daje punkt.","Earn one point for each new species you photograph."]]},
  "kanapa": {"anchor":"kanapa","title":"Wnosimy razem!","titleEN":"Carry Crew!","video":"/gry/kanapa/gameplay.mp4","captions":"/gry/kanapa/gameplay.vtt","poster":"/gry/kanapa/cover.webp","help":false,"privacy":false,"steps":[["steer","Ruszaj drążkiem lub klawiszami WASD. Obróć ładunek klawiszami Q i E.","Move with the stick or WASD. Use Q and E to turn the load."],["jump","Spacja lub Hop! pozwala przeskoczyć karton. Gdy tracisz chwyt, użyj tego samego przycisku.","Press Space or tap Hop! to jump over a box. Use the same button to catch a slipping load."],["duo","Zabierz szarego kotka z różowej maty. Dowieź oba kotki na zielony dywan.","Pick the grey kitten up from the pink mat. Bring both kittens to the green rug."]]},
  "turbo-wozek": {"anchor":"instr","title":"Turbo Wózek","video":"/gry/turbo-wozek/gameplay.mp4","captions":"/gry/turbo-wozek/gameplay.vtt","poster":"/gry/turbo-wozek/cover.webp","help":false,"privacy":false,"steps":[["steer","Steruj strzałkami. Skacz spacją lub przyciskiem „Skok”.","Steer with arrows. Press Space or tap Skok to jump."],["bolt","Na zakręcie przytrzymaj Shift lub „Drift”. Puść, żeby przyspieszyć.","Hold Shift or Drift in a corner. Release to boost."],["duo","Podzielcie ekran. Gracz 1 używa WASD, gracz 2 strzałek.","Split the screen. Use WASD for player 1 and arrows for player 2."]]},
  "turbo-deska": {"anchor":"deska-instr","title":"Turbo Deska","video":"/gry/turbo-deska/jazda.mp4","captions":"/gry/turbo-deska/jazda.vtt","poster":"/gry/turbo-deska/okladka.jpg","help":true,"privacy":true,"steps":[["side","Przesuń palcem lub użyj strzałek, żeby ominąć krzyżyki.","Swipe or press an arrow key to dodge crosses."],["jump","Dotknij trasy lub naciśnij spację, żeby skoczyć.","Tap the track or press Space to jump."],["drop","Zbierz 14 kropli. Turbo potroi punkty!","Collect 14 drops. Turbo triples your points!"]]},
  "dziki-do-lasu": {"anchor":"dziki-instr","title":"Dziki do lasu!","video":"/gry/dziki-do-lasu/bieg.mp4","captions":"/gry/dziki-do-lasu/bieg.vtt","poster":"/gry/dziki-do-lasu/okladka.jpg","help":true,"privacy":true,"steps":[["side","Zmieniaj pas palcem lub strzałkami.","Swipe or use the arrow keys to change lanes."],["paw","Podbiegnij do dzika. Za rodzinkę dostaniesz 3 punkty.","Run up to a boar. A family earns 3 points."],["jump","Dotknij trasy lub naciśnij spację, żeby skoczyć. Auta omijaj.","Tap or press Space to jump. Steer around cars."]]},
  "farma-edka": {"anchor":"farma-instr","title":"Farma Edka","video":"/gry/farma-edka/gra.mp4","captions":"/gry/farma-edka/gra.vtt","poster":"/gry/farma-edka/plony.jpg","help":true,"privacy":true,"steps":[["fruit","Zamień owoce miejscami. Ułóż 3 takie same w linii.","Swap fruits. Match 3 in a row."],["rocket","Ułóż 4 w linii, żeby zdobyć rakietę. Kwadrat daje pszczółkę.","Match 4 in a row for a rocket or in a square for a bee."],["star","Zbieraj gwiazdki i rozbudowuj wioskę.","Collect stars to build your village."]]},
  "gitara-edka": {"anchor":"gitara-instr","title":"Gitara Edka","video":"/gry/gitara-edka/gameplay.mp4","captions":"/gry/gitara-edka/gameplay.vtt","poster":"/gry/gitara-edka/cover.webp","help":true,"privacy":true,"steps":[["note","Wybierz „Słoneczny riff” i zacznij próbę.","Pick Słoneczny riff and start practice."],["tap","Gdy znaki się pokryją, dotknij pola lub naciśnij D, F, J albo K.","When the shapes match, tap or press D, F, J or K."],["music","W studiu połącz gitarę, bas i perkusję.","Mix guitar, bass and drums in the studio."]]},
  "mega-magnes": {"anchor":"mega-magnes-film","title":"Mega Magnes","video":"/gry/mega-magnes/gameplay.mp4","captions":"/gry/mega-magnes/gameplay.vtt","poster":"/gry/mega-magnes/cover.webp","help":false,"privacy":false,"steps":[["magnet","Przyciągnij metal i odwieź kulę na zielone pole.","Pull in metal and deliver the ball to the green zone."],["bolt","Rozbijaj pralki impulsem. Cztery dostawy i lecisz w kosmos!","Zap washers with a pulse. Deliver 4 loads to blast off!"],["duo","We dwoje użyjcie WASD i spacji oraz strzałek i Enter.","Two players use WASD and Space, or arrows and Enter."]]},
  "misja-kosmos": {"anchor":"misja-kosmos","title":"Misja Kosmos","video":"/gry/misja-kosmos/prezentacja/lot.mp4","captions":"/gry/misja-kosmos/prezentacja/lot.pl.vtt","poster":"/gry/misja-kosmos/podglad.jpg","help":true,"privacy":true,"steps":[["rocket","Wybierz części i zbuduj rakietę.","Pick parts and build your rocket."],["star","Steruj palcem lub klawiszami A i D. Łap gwiazdki.","Steer by touch or with A and D. Catch stars."],["bolt","Gdy przycisk zmieni kolor na zielony, dotknij go lub naciśnij spację.","Tap the button or hit Space when it turns green."]]},
  "kaucjomat": {"anchor":"kaucjomat","title":"Król Kaucjomatów","video":"/gry/kaucjomat/o-grze/rozgrywka.mp4","captions":"/gry/kaucjomat/o-grze/napisy.vtt","poster":"/gry/kaucjomat/podglad.jpg","help":true,"privacy":true,"steps":[["steer","Biegaj drążkiem, klawiszami WASD lub strzałkami.","Run with the joystick, WASD or arrow keys."],["bottle","Zbieraj butelki i puszki. Strzałka prowadzi do kaucjomatu.","Grab bottles and cans. Follow the arrow to the return machine."],["clock","Oddaj 36 sztuk w 3 minuty, żeby zdobyć koronę!","Return 36 items in 3 minutes to win the crown!"]]},
  "kontra-ges": {"anchor":"kontra-ges","title":"Edek kontra Gęś","video":"/gry/kontra-ges/zwiastun.mp4","captions":"/gry/kontra-ges/zwiastun.vtt","poster":"/gry/kontra-ges/podglad.jpg","help":true,"privacy":true,"steps":[["drop","Wbiegnij w 6 niebieskich kałuż, żeby ochlapać gęś.","Run through 6 blue puddles to splash the goose."],["jump","Przy żółtych strzałkach przesuń palcem w górę lub wciśnij spację.","Swipe up or press Space at the yellow arrows."],["duo","We dwoje użyjcie A, W, D i strzałek lub przycisków po swojej stronie.","Use A, W, D and the arrows, or tap your side of the screen."]]},
  "podloga-to-lawa": {"anchor":"podloga-to-lawa","title":"Podłoga to lawa","video":"/gry/podloga-to-lawa/rozgrywka.mp4","captions":"/gry/podloga-to-lawa/rozgrywka.vtt","poster":"/gry/podloga-to-lawa/podglad.jpg","help":true,"privacy":true,"steps":[["jump","Skacz po wyspach. Drugi skok w locie włącza plecak.","Jump across islands. Jump again in mid-air to activate the jetpack."],["snow","Złap śnieżynkę, żeby zamrozić lawę na 5 sekund.","Grab a snowflake to freeze lava for 5 seconds."],["duo","We dwoje na komputerze użyjcie WASD i spacji oraz strzałek i Enter.","On a computer, use WASD and Space for one player, arrows and Enter for the other."]]},
  "robot-rush": {"anchor":"mayhem-dash","title":"Mayhem Dash","video":"/gry/robot-rush/gameplay.mp4","captions":"/gry/robot-rush/gameplay.vtt","poster":"/gry/robot-rush/cover.webp","help":true,"privacy":true,"steps":[["side","Skręcaj strzałkami. Robot biegnie sam.","Steer with the arrow keys. Your robot runs on its own."],["jump","Skocz tuż przed belką. W powietrzu skocz drugi raz, by przyspieszyć.","Jump just before a bar. Jump again in the air to dash."],["bolt","Przeskocz przez obręcz, żeby naładować skrzydła.","Jump through a ring to recharge your wings."]]},
  "odlotowy-garaz": {"anchor":"lot-garaz","title":"Odlotowy Garaż","video":"/gry/odlotowy-garaz/gameplay.mp4","captions":"/gry/odlotowy-garaz/gameplay.vtt","poster":"/gry/odlotowy-garaz/cover.webp","help":true,"privacy":true,"steps":[["tools","Przeciągnij części. Dodaj napęd i skrzydła.","Drag parts into place. Add an engine and wings."],["bolt","Wybierz „Jazda!” i przytrzymaj Turbo lub spację.","Pick Jazda! and hold Turbo or Space."],["steer","Strzałkami w górę i w dół ustaw auto kołami do ziemi.","Use the up and down arrows to land on your wheels."]]}
 }
 const dialog=document.createElement('dialog')
 dialog.id='game-help'
 dialog.setAttribute('aria-labelledby','guide-heading')
 const isEN=()=>document.documentElement.lang==='en'
 const text=(pl,en)=>isEN()?en:pl
 const icon=k=>'<svg class="gi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='paw'?3:2.2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
 dialog.innerHTML='<header><b>'+icon('book')+'</b><h2 id="guide-heading"></h2><button type="button" class="close" autofocus>'+icon('close')+'</button></header><div class="guide-pane"></div>'
 document.body.append(dialog)
 const pane=dialog.querySelector('.guide-pane')
 const close=dialog.querySelector('.close')
 const title=dialog.querySelector('h2')
 const prefix=document.querySelector('#gry.zone')?'':'jak-'
 const byAnchor=new Map(Object.entries(guides).map(([id,g])=>[prefix+g.anchor,id]))
 let opener=null,active=null
 function stop(){
  const v=pane.querySelector('video')
  if(v){v.pause();v.removeAttribute('src');v.load()}
 }
 function show(id){
  const g=guides[id]
  if(!g&&id!=='all')return
  if(dialog.open&&active===id)return
  stop()
  active=id
  title.textContent=text('Jak grać?','How to play')
  close.setAttribute('aria-label',text('Zamknij','Close'))
  if(!g){
   const pick=document.createElement('div')
   pick.className='guide-pick'
   // Wspólna lista dla prezentacji i zasad w oknie, także dla gier ukrytych filtrem.
   for(const help of document.querySelectorAll('#gry .game-tile .zone-help')){
    const card=help.closest('.game-tile')
    const heading=card.querySelector('.game-heading h3')
    const poster=card.querySelector('.game-poster')?.src||card.querySelector('video[poster]')?.poster
    const el=document.createElement('button')
    el.type='button'
    if(poster){
     const img=document.createElement('img')
     img.alt=''
     img.loading='lazy'
     img.src=poster
     el.append(img)
    }
    const label=document.createElement('span')
    label.textContent=(heading.querySelector('[data-l="'+text('pl','en')+'"]')||heading).textContent.trim()
    el.append(label)
    el.onclick=()=>help.click()
    pick.append(el)
   }
   pane.replaceChildren(pick)
  }else{
   const group=document.createElement('div')
   group.className='guide-detail'
   const url='/gry/'+id+'/'
   const more=g.help?'<a href="'+url+'pomoc/">'+text('Więcej wskazówek','More tips')+'</a>':''
   const privacy=g.privacy?'<a href="'+url+'prywatnosc/">'+text('Dane w grze','Privacy')+'</a>':''
   const list=g.steps.map(([k,pl,en])=>'<li><b>'+icon(k)+'</b><span>'+text(pl,en)+'</span></li>').join('')
   group.innerHTML='<div class="guide-info"><div class="guide-left"><div class="guide-preview"><video preload="none" playsinline controls poster="'+g.poster+'" aria-label="'+g.title+'" src="'+g.video+'"><track kind="captions" label="Polski" srclang="pl" src="'+g.captions+'"></video></div><div class="guide-extras">'+more+privacy+'</div></div><div class="guide-tips"><h3>'+g.title+'</h3><ul>'+list+'</ul></div></div>'+
    '<div class="guide-actions"><button type="button" class="guide-switch">'+icon('all')+text('Wybierz grę','Choose a game')+'</button><a class="cta gold" href="'+url+'">'+icon('play')+text('Zagraj teraz','Play now')+'</a></div>'
   pane.replaceChildren(group)
   group.querySelector('.guide-switch').onclick=()=>navigate('all',true)
  }
  if(!dialog.open)dialog.showModal()
  close.focus({preventScroll:true})
  dialog.scrollTop=0;pane.scrollTop=0
 }
 const hashId=()=>location.hash==='#jak-grac'?'all':byAnchor.get(location.hash.slice(1))
 function navigate(id,replace=false){
  if(id!=='all'&&Object.hasOwn(guides,id)){location.assign('/gry/'+id+'/prezentacja/'+(['kanapa','robot-rush','kolorowy-szal','turbo-gol','wyspy-przyjazni','fryzjer-edek','mega-myjnia','bar-mleczny','na-rybach','balonowe-sumo','rozmontuj-edka','laboratorium','edek-rush','edek-stars','wodna-arena','pod-ziemia','edek-geo'].includes(id)?'?lang='+document.documentElement.lang:''));return}
  if(!dialog.open)opener=document.activeElement
  const hash=id==='all'?'jak-grac':prefix+guides[id].anchor
  const state={...history.state,edekHelp:replace?!!history.state?.edekHelp:true}
  history[replace?'replaceState':'pushState'](state,'','#'+hash)
  show(id)
 }
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
  const el=e.target.closest('a[data-guide]')
  if(!el)return
  e.preventDefault()
  const id=el.dataset.guide
  if(!dialog.open)opener=el
  navigate(id)
  opener=el
 })
 function sync(){
  const id=hashId()
  if(id&&id!=='all'){location.replace('/gry/'+id+'/prezentacja/'+location.search);return}
  if(id)show(id)
  else if(dialog.open){
   document.querySelector('#game-rules[open]')?.close()
   dialog.close()
  }
 }
 dialog.addEventListener('close',()=>{
  // The browser may deliver a queued close event after a rapid Back / Forward.
  if(dialog.open||!active)return
  stop();pane.replaceChildren();active=null
  if(hashId()){
   if(history.state?.edekHelp)history.back()
   else history.replaceState(null,'',location.pathname+location.search)
  }
  if(opener?.isConnected)opener.focus({preventScroll:true})
  opener=null
 })
 window.addEventListener('popstate',sync)
 window.addEventListener('hashchange',sync)
 // Poczekaj na przyciski dodawane przez zasady-gier.js przy wejściu wprost na #jak-grac.
 document.addEventListener('DOMContentLoaded',sync,{once:true})
})()

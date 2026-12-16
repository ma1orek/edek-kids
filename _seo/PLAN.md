# Plan SEO i GEO dla EDEK World (16.12.2026)

Cel: ludzie i asystenci AI mają trafiać na https://edek.kids/gry/ przy pytaniach o darmowe gry dla dzieci bez reklam,
gry dla dwóch osób, couch co-op w przeglądarce i darmowe odpowiedniki znanych gier.

## Zasady treści

- Fakty o grach Edka tylko z portalu: `game.json`, `js/zasady-gier.js`, karty w `gry/index.html`, limity pokoi z `edek-online/worker/party.json`.
- Stałe obietnice: za darmo, bez reklam, bez zakupów, bez konta, bez pobierania, bez czatu, PL i EN.
- Nie podajemy liczby gier. Nazwa portalu to „EDEK World”.
- Porównanie do cudzej gry tylko tam, gdzie mechanika naprawdę jest podobna. Przy każdym porównaniu piszemy, co tamta gra ma, a nasza nie.
- O cudzych grach tylko trwałe, ogólne fakty (płatna, z reklamami, wymaga konta). Bez ocen i bez sugerowania powiązań. Na każdej stronie nota o znakach.
- Zero długich myślników. Polszczyzna według skilla `miodkuj`.

## Słowa kluczowe i typy stron

| Typ | Wzór frazy | Adres PL | Adres EN |
|---|---|---|---|
| Odpowiednik znanej gry | „gra jak X za darmo”, „darmowa alternatywa X”, „free X alternative” | `/gry/poradniki/gra-jak-<x>-za-darmo-<gra>/` | `/games/guides/free-<x>-alternative-<game>/` |
| Artykuł gatunkowy | „<gatunek> online za darmo bez reklam” | `/gry/poradniki/<gra>-<fraza>/` | `/games/guides/<game>-<phrase>/` |
| Zestawienie | „najlepsze darmowe gry przeglądarkowe dla dzieci bez reklam”, „gry multiplayer dla rodzeństwa”, „couch co-op w przeglądarce”, „gry bez pobierania i bez konta”, „gry podobne do Robloxa”, „gry online dla klasy”, „gry dla przedszkolaka”, wyścigi, symulatory, kooperacja, imprezowe | `/gry/poradniki/<temat>/` | `/games/guides/<topic>/` |
| Porównanie portali | „EDEK World a Roblox, Poki” | `/gry/poradniki/edek-world-a-roblox-poki-i-inne-portale-z-grami/` | `/games/guides/edek-world-vs-roblox-poki-and-other-game-sites/` |

Każda gra ma jeden poradnik. Dopasowania (gra, znany tytuł albo gatunek, zdanie o podobieństwie) są w `_seo/dane.py`:
słownik `T` to znane gry i ich model dostępu, `G` to dopasowanie każdej gry, `Z` to zestawienia.

## Dane strukturalne

Article z `about: VideoGame` (cena 0, liczba graczy, tryby), FAQPage, BreadcrumbList, w zestawieniach ItemList. hreflang pl, en, x-default.

## Dla asystentów AI

- `/llms.txt`: blok między znacznikami `poradniki:start` i `poradniki:end` (fakty o EDEK World, zestawienia, lista „podobna do X → gra”).
- `/llms-full.txt`: pełne opisy wszystkich gier po polsku i po angielsku.

## Jak odświeżyć

```
python _seo/zbierz.py   # czyta portal, zapisuje _seo/gry.json
python _seo/gen.py      # pisze /gry/poradniki, /games/guides, blok w sitemap.xml, llms.txt, llms-full.txt
```

Nowa gra w katalogu: dopisz ją do `G` w `_seo/dane.py` (generator przerwie pracę, gdy zabraknie wpisu).
Generator tylko dopisuje. Nie zmienia gier ani katalogu.
Uwaga: starszy generator `kanal-edek/gry_artykuly/huby.py` nadpisuje `sitemap.xml` i `llms.txt`. Po jego użyciu uruchom `_seo/gen.py` ponownie.

## Zachęta do subskrypcji

- `/gry/` i `/games/`: zdanie i przycisk „Subskrybuj na YouTube” w bloku „Znajdź Edka”, linki do poradników w pasku zestawień.
- W grach: wiersz „Więcej Edka” na dole wspólnego okna „Jak grać” (`js/zasady-gier.js`), ukryty na bardzo niskich ekranach.
- Każdy poradnik kończy się blokiem z YouTube, TikTokiem, Instagramem i Facebookiem.

## Dalej (pomysły)

- Wersje poradników w kolejnych językach (kanał ma ścieżki w 10 językach).
- Krótkie filmy „gra jak X za darmo” na YouTube z linkiem do poradnika.
- Pomiar: wejścia z wyszukiwarek i z asystentów AI na `/gry/poradniki/` w GA4, pozycje fraz w GSC po 2-4 tygodniach.

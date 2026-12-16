# Zgłoszenia do indeksów

## 16.12.2026

edek.kids, IndexNow (klucz w pliku `/bf31658b4b704782874b3783b645e5f8.txt`), 291 adresów:
286 stron poradników PL i EN z `_seo/adresy.json`, do tego `/gry/`, `/games/`, `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`.

| Punkt zgłoszeń | Odpowiedź |
|---|---|
| api.indexnow.org | 200 |
| www.bing.com/indexnow | 200 |
| yandex.com/indexnow | 202 |
| search.seznam.cz/indexnow | 200 |
| searchadvisor.naver.com/indexnow | 200 |

Mapa strony `https://edek.kids/sitemap.xml` zawiera 631 adresów (wcześniej 345), jest wskazana w `robots.txt`.

warchocki.pl, IndexNow (api.indexnow.org i Yandex): nowy poradnik PL i EN oraz strony główne `/edek-world/`.
merarobotics.com, IndexNow: nowy poradnik PL i EN oraz strony główne `/edek-world/`.

Google Search Console, 16.12.2026: usługa `https://edek.kids/` (prefiks URL) dodana na koncie właściciela i zweryfikowana plikiem `google016936a5879b330b.html` w katalogu głównym portalu. Tego pliku nie wolno usuwać ani nadpisywać, bo weryfikacja przepadnie. Mapa `sitemap.xml` zgłoszona, stan „Success”, 631 stron i 11 filmów. Prośba o indeksację wysłana dla `/gry/poradniki/` i `/games/guides/` (`/gry/` było już w indeksie) oraz dla wpisów wspierających PL i EN na merarobotics.com i warchocki.pl.

## Jak powtórzyć

Po każdym `python _seo/zbierz.py && python _seo/gen.py` i wypchnięciu zmian wysłać listę z `_seo/adresy.json` metodą POST na `https://api.indexnow.org/indexnow` (host `edek.kids`, klucz jak wyżej).

Google: po większej zmianie wystarczy, że mapa jest aktualna. Ręczna prośba o indeksację w Search Console (pole u góry, „Request indexing”) ma sens tylko dla kilku najważniejszych nowych adresów, limit to kilkanaście dziennie.

# Aplikacja EDEK World na stronach edek.kids: Smart App Banner na iOS, blok „EDEK World na telefon” z przyciskami
# App Store i Google Play (przez jeden link /app?z=<źródło>), dane strukturalne aplikacji.
# Skrypt jest powtarzalny: bloki stoją między znacznikami <!-- ew-app:start --> i <!-- ew-app:end -->, meta ma stały tekst.
# Poradniki dostają blok z _seo/gen.py (funkcja pobierz), ten skrypt obsługuje strony stałe:
#   python _seo/pobierz.py
import json, os, re, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APPLE_ID = '6846899077'
IOS = f'https://apps.apple.com/app/id{APPLE_ID}'
PLAY = 'https://play.google.com/store/apps/details?id=com.merarobotics.edekworld'
LINK = 'https://edek.kids/app'
META = f'<meta name="apple-itunes-app" content="app-id={APPLE_ID}">'
CSS = '<link rel="stylesheet" href="/css/ew-app.css?v=1">'
# strony innych aplikacji i strony techniczne: bez banera EDEK World
POMIN = re.compile(r'^(?:app/|gry/cats-and-the-bot/|google[0-9a-f]+\.html$|_seo/|\.)')

OPIS = ("Darmowa aplikacja z grami Edka na iPhone'a, iPada i Androida. Bez reklam, bez zakupów i bez konta, działa też bez internetu.",
        'A free app with Edek’s games for iPhone, iPad and Android. No ads, no purchases and no account, and it works offline.')
TYT = ('EDEK World na telefon', 'EDEK World on your phone')
BTN = (('Pobierz z App Store', 'Pobierz z Google Play'), ('Get it on the App Store', 'Get it on Google Play'))


def app_ld(l=0):
    return {'@context': 'https://schema.org', '@type': ['SoftwareApplication', 'MobileApplication'], '@id': 'https://edek.kids/edek-world/#app',
            'name': 'EDEK World', 'url': ('https://edek.kids/edek-world/', 'https://edek.kids/edek-world/en/')[l],
            'description': OPIS[l], 'image': 'https://edek.kids/ew/app-ikona.webp',
            'operatingSystem': 'iOS, iPadOS, Android', 'applicationCategory': 'GameApplication', 'applicationSubCategory': 'Family',
            'inLanguage': ['pl', 'en'], 'isAccessibleForFree': True, 'isFamilyFriendly': True, 'contentRating': 'PEGI 3',
            'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'PLN', 'availability': 'https://schema.org/InStock'},
            'installUrl': LINK, 'downloadUrl': [IOS, PLAY], 'sameAs': [IOS, PLAY],
            'author': {'@type': 'Organization', 'name': 'EDEK Kids', 'url': 'https://edek.kids/'},
            'publisher': {'@type': 'Organization', 'name': 'MERA Robotics', 'url': 'https://merarobotics.com/'}}


def ld_tag(l=0):
    return '<script type="application/ld+json">' + json.dumps(app_ld(l), ensure_ascii=False, separators=(',', ':')) + '</script>'


def blok(l, z, dwujezyczny=False):
    """l: 0 PL, 1 EN; z: źródło w liczniku; dwujezyczny: strona z przełącznikiem PL/EN (span data-l)."""
    def t(pl, en):
        return f'<span data-l="pl">{pl}</span><span data-l="en" lang="en">{en}</span>' if dwujezyczny else (pl, en)[l]
    return ('<!-- ew-app:start --><section class="ew-app">'
            f'<img src="/ew/app-ikona.webp" width="84" height="84" alt="" loading="lazy">'
            f'<div class="ew-app-t"><h2>{t(*TYT)}</h2><p>{t(*OPIS)}</p></div>'
            f'<div class="ew-app-b"><a class="ew-ios" href="/app/?z={z}&amp;p=ios">{t(BTN[0][0], BTN[1][0])}<small>iPhone, iPad</small></a>'
            f'<a class="ew-and" href="/app/?z={z}&amp;p=android">{t(BTN[0][1], BTN[1][1])}<small>Android</small></a></div>'
            '</section><!-- ew-app:end -->')


def bez_bloku(doc):
    return re.sub(r'<!-- ew-app:start -->.*?<!-- ew-app:end -->', '', doc, flags=re.S)


def glowa(doc, ld=None):
    """Smart App Banner, CSS bloku i (opcjonalnie) JSON-LD aplikacji w <head>, bez powtórzeń."""
    doc = re.sub(r'<!-- ew-app-head:start -->.*?<!-- ew-app-head:end -->\n?', '', doc, flags=re.S)
    if META in doc:
        doc = doc.replace(META, '')
    extra = META + (CSS if ld is not None else '') + (ld_tag(ld) if ld is not None else '')
    return doc.replace('</head>', f'<!-- ew-app-head:start -->{extra}<!-- ew-app-head:end -->\n</head>', 1)


# Pobieranie na głównych stronach serwisu z paskiem EDEK Kids.
MENU = ('index.html', 'en/index.html', 'gry/index.html', 'games/index.html',
        'filmy/index.html', 'rolki/index.html', 'zabawy/index.html', 'dla-rodzicow/index.html',
        'edek-world/index.html', 'edek-world/en/index.html', 'pytania/index.html')
MENU_CSS = '<link rel="stylesheet" href="/css/ew-pobierz.css?v=1">'
POBIERZ = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v3q0 2 2 2h12q2 0 2-2v-3"/></svg>'
APPLE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.08 1c.12 1.28-.46 2.64-1.23 3.5-.83.94-2.16 1.65-3.45 1.56-.15-1.19.46-2.57 1.27-3.45C14.55 1.63 15.92 1.07 17.08 1Zm3.49 7.65c-.15.09-2.85 1.65-2.82 4.86.04 3.75 3.37 5.02 3.4 5.03-.02.09-.53 1.85-1.76 3.66-1.06 1.56-2.19 3.1-3.93 3.14-1.69.03-2.23-1-4.16-1-1.95 0-2.56.97-4.15 1.03-1.68.07-2.97-1.69-4.04-3.23-2.2-3.18-3.86-8.99-1.61-12.89 1.12-1.93 3.12-3.15 5.3-3.18 1.66-.04 3.24 1.12 4.24 1.12 1 0 2.87-1.38 4.85-1.18.83.03 3.2.34 4.68 2.64Z" transform="translate(2 -.5) scale(.93)"/></svg>'
GOOGLE = '<svg viewBox="0 0 32 36" aria-hidden="true"><path fill="#48cafa" d="M2 1.3Q.7 2 .7 3.8v28.4Q.7 34 2 34.7L19 18Z"/><path fill="#34d28d" d="M2 1.3Q3.3.4 5 1.4l19.3 11L18.6 18Z"/><path fill="#ffcc25" d="m18.5 18 5.7-5.7 6.4 3.6q2.7 2.1 0 4.2l-6.4 3.6Z"/><path fill="#ff4c61" d="M2 34.7q1.3.9 3-.1l19.3-11-5.7-5.7Z"/></svg>'


def pasek(doc):
    doc = re.sub(r'<!-- ew-install:start -->.*?<!-- ew-install:end -->', '', doc, flags=re.S)
    doc = re.sub(r'<link rel="stylesheet" href="/css/ew-pobierz\.css\?v=[^"]+">', '', doc)
    linki = ''.join(
        f'<a class="ew-install" data-l="{lang}" lang="{lang}" href="/app/?z=ek-menu&amp;lang={lang}" '
        f'aria-label="{opis}">{POBIERZ}<span class="full-label">{dlugi}</span><span class="short-label">{krotki}</span></a>'
        for lang, dlugi, krotki, opis in (
            ('pl', 'Pobierz aplikację', 'Aplikacja', 'Pobierz aplikację EDEK World'),
            ('en', 'Get the app', 'App', 'Get the EDEK World app')))
    marker = '<div class="meta">'
    assert doc.count(marker) == 1
    return doc.replace(marker, marker + '<!-- ew-install:start -->' + linki + '<!-- ew-install:end -->', 1).replace(
        '</head>', MENU_CSS + '</head>', 1)


def sekcja_aplikacji():
    def sklep(platforma, znak, sklep, en):
        return (f'<a href="/app/?z=ek&amp;p={platforma}">{znak}<span>'
                f'<small><span data-l="pl">Pobierz z</span><span data-l="en">{en}</span></small>{sklep}</span></a>')

    return ('<!-- ew-app:start --><section class="wrap ew-pocket" id="aplikacja" aria-labelledby="ew-app-title">'
            '<img class="ew-pocket-icon" src="/ew/app-ikona.webp" width="112" height="112" alt="">'
            '<div><h2 id="ew-app-title">'
            '<a data-l="pl" href="/app/?z=ek&amp;lang=pl">EDEK World <span>na telefon</span></a>'
            '<a data-l="en" href="/app/?z=ek&amp;lang=en">EDEK World <span>on mobile</span></a></h2>'
            '<p data-l="pl">Graj z Edkiem za darmo, nawet bez internetu. Bez reklam i zakupów w aplikacji.</p>'
            '<p data-l="en">Play with Edek for free, even offline. No ads or in-app purchases.</p></div>'
            '<div class="ew-stores">' + sklep('ios', APPLE, 'App Store', 'Download on the')
            + sklep('android', GOOGLE, 'Google Play', 'Get it on')
            + '</div></section><!-- ew-app:end -->')


# strony stałe: (plik, język, źródło, dwujęzyczna, (wzorzec, przed/po))
STRONY = [
    ('index.html', 0, 'ek', True, ('<section id="ogladaj"', 'przed')),
    ('en/index.html', 1, 'ek', True, ('<section id="ogladaj"', 'przed')),
    ('gry/index.html', 0, 'ek', False, ('<section id="gry" class="library', 'przed')),
    ('games/index.html', 1, 'ek', False, ('<section id="gry" class="library', 'przed')),
    ('edek-world/index.html', 0, 'ek', False, ('<div class="wrap"><div class="hg">', 'po')),
    ('edek-world/en/index.html', 1, 'ek', False, ('<div class="wrap"><div class="hg">', 'po')),
    ('dla-rodzicow/index.html', 0, 'ek', True, ('</main>', 'przed')),
]

# liczba gier w tekstach (zasada: nigdy liczby gier, bo gier przybywa) i stara wzmianka o aplikacji „w przygotowaniu”
TEKSTY = {
    'edek-world/index.html': [
        ('PONAD 100 GIER · ZA DARMO · BEZ REKLAM', 'ZA DARMO · BEZ REKLAM · PRZEGLĄDARKA I TELEFON'),
        ('Ponad 100 darmowych gier z Edkiem w przeglądarce. Graj solo, we dwoje na jednym ekranie albo ze znajomymi w prywatnym pokoju dla 2–20 osób.',
         'Mnóstwo darmowych gier z Edkiem w przeglądarce i w aplikacji na telefon. Graj solo, we dwoje na jednym ekranie albo ze znajomymi w prywatnym pokoju dla 2-20 osób.'),
        ('ponad 100 darmowych gier dla dzieci i rodziny, bez reklam', 'darmowe gry dla dzieci i rodziny, bez reklam, w przeglądarce i na telefonie'),
        ('ponad 100 darmowych gier z Edkiem, bez reklam', 'darmowe gry z Edkiem, bez reklam'),
        ('over 100 free games with Edek, no ads', 'free games with Edek, no ads'),
        ('Na edek.kids zagrasz w ponad 100 gier. Są tu', 'Gier stale przybywa. Są tu'),
        ('"numberOfEpisodes":39,', ''),
    ],
    'edek-world/en/index.html': [
        ('100+ GAMES · FREE · NO ADS', 'FREE · NO ADS · BROWSER AND PHONE'),
        ('Over 100 free browser games with Edek. Play solo, share a screen with a friend or invite 2–20 players to a private room.',
         'Lots of free games with Edek, in the browser and in the phone app. Play solo, share a screen with a friend or invite 2-20 players to a private room.'),
        ('over 100 free games for kids, teens and families, no ads', 'free games for kids, teens and families, no ads, in the browser and on phones'),
        ('over 100 free games with Edek, no ads', 'free games with Edek, no ads'),
        ('ponad 100 darmowych gier z Edkiem, bez reklam', 'darmowe gry z Edkiem, bez reklam'),
        ('You can play over 100 games at edek.kids, including', 'New games are added all the time, including'),
        ('"numberOfEpisodes":39,', ''),
    ],
    'gry/index.html': [
        ('Ponad 100 darmowych gier z Edkiem w przeglądarce. Graj solo, na jednym ekranie lub online ze znajomymi.',
         'Mnóstwo darmowych gier z Edkiem w przeglądarce i w aplikacji na telefon. Graj solo, na jednym ekranie lub online ze znajomymi.'),
    ],
    'games/index.html': [
        ('over 100 free browser games with Edek.', 'lots of free games with Edek, in the browser and in the phone app.'),
    ],
    'llms.txt': [
        ('Ponad 100 gier działa w przeglądarce', 'Gry działają w przeglądarce'),
        ('Aplikacja na telefon jest w przygotowaniu.',
         f'Darmowa aplikacja EDEK World na iPhone\'a, iPada i Androida (bez reklam, bez zakupów, bez konta, działa offline): {LINK} (App Store: {IOS}, Google Play: {PLAY}).'),
    ],
}


def main():
    zmienione = set()
    # 1. teksty
    for p, pary in TEKSTY.items():
        f = os.path.join(R, p); doc = open(f, encoding='utf-8').read(); stary = doc
        for a, b in pary:
            doc = doc.replace(a, b)
        if doc != stary:
            open(f, 'w', encoding='utf-8', newline='').write(doc); zmienione.add(p)
    # 2. bloki i dane strukturalne na stronach stałych
    stale = {}
    for p, l, z, dw, (wz, gdzie) in STRONY:
        f = os.path.join(R, p); doc = bez_bloku(open(f, encoding='utf-8').read())
        assert doc.count(wz) >= 1, (p, wz)
        b = sekcja_aplikacji() if p in ("index.html", "en/index.html") else blok(l, z, dw)
        doc = doc.replace(wz, b + wz, 1) if gdzie == 'przed' else doc.replace(wz, wz + b, 1)
        stale[p] = glowa(doc, l)
    for p in MENU:
        doc = stale[p] if p in stale else open(os.path.join(R, p), encoding="utf-8").read()
        stale[p] = pasek(doc)
    for p, doc in stale.items():
        f = os.path.join(R, p)
        if open(f, encoding='utf-8').read() != doc:
            open(f, 'w', encoding='utf-8', newline='').write(doc); zmienione.add(p)
    # 3. Smart App Banner na pozostałych stronach (gry, poradniki, filmy, pytania…)
    for d, _, pliki in os.walk(R):
        if '.git' in d:
            continue
        for n in pliki:
            if not n.endswith('.html'):
                continue
            f = os.path.join(d, n); p = os.path.relpath(f, R).replace(os.sep, '/')
            if POMIN.match(p) or p in stale:
                continue
            doc = open(f, encoding='utf-8', errors='surrogateescape').read()
            if '</head>' not in doc or META in doc:
                continue
            nowy = doc.replace('</head>', META + '\n</head>', 1)
            open(f, 'w', encoding='utf-8', errors='surrogateescape', newline='').write(nowy); zmienione.add(p)
    print(len(zmienione), 'plików zmienionych')


if __name__ == '__main__':
    main()

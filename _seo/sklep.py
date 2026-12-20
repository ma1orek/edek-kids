# Jeden pasek aplikacji na stronach głównych i w katalogu. python _seo/sklep.py
import re, pathlib
from html import escape

ROOT = pathlib.Path(__file__).resolve().parent.parent
STRONY = ['index.html', 'en/index.html', 'gry/index.html', 'games/index.html']

GRY = [
    ('6848250445', 'grab', ('Złap za drugi koniec!', 'Grab the Other End!'),
     ('Wnieście kanapę z kotami na 30. piętro. Do 4 osób online.', 'Carry a sofa with two cats to the 30th floor. Up to 4 players online.'),
     ('Darmowy start', 'Free to start')),
    ('6848132293', 'cats', ('Cats & the Bot', 'Cats & the Bot'),
     ('Spokojne kocie zagadki na wieczór.', 'Calm cat puzzles for the evening.'),
     ('Darmowy start', 'Free to start')),
    ('6849000491', 'dino', ('Dino Wyprawa', 'Dino Expedition'),
     ('Fotografuj ponad 170 prehistorycznych zwierząt.', 'Photograph more than 170 prehistoric animals.'),
     ('Darmowy start', 'Free to start')),
    ('6848347677', 'muddy', ('Muddy Miles', 'Muddy Miles'),
     ('Rodzinna wyprawa kamperem z robotem Edkiem.', 'A family camper trip with Edek the robot.'),
     ('Pełna gra', 'Full game')),
]

APPLE = ('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.08 1c.12 1.28-.46 2.64-1.23 3.5-.83.94-2.16 1.65-3.45 1.56-.15-1.19.46-2.57 1.27-3.45C14.55 1.63 15.92 1.07 17.08 1Zm3.49 7.65c-.15.09-2.85 1.65-2.82 4.86.04 3.75 3.37 5.02 3.4 5.03-.02.09-.53 1.85-1.76 3.66-1.06 1.56-2.19 3.1-3.93 3.14-1.69.03-2.23-1-4.16-1-1.95 0-2.56.97-4.15 1.03-1.68.07-2.97-1.69-4.04-3.23-2.2-3.18-3.86-8.99-1.61-12.89 1.12-1.93 3.12-3.15 5.3-3.18 1.66-.04 3.24 1.12 4.24 1.12 1 0 2.87-1.38 4.85-1.18.83.03 3.2.34 4.68 2.64Z" transform="translate(2 -.5) scale(.93)"/></svg>')
PLAY = ('<svg viewBox="0 0 32 36" aria-hidden="true"><path fill="#48cafa" d="M2 1.3Q.7 2 .7 3.8v28.4Q.7 34 2 34.7L19 18Z"/><path fill="#34d28d" d="M2 1.3Q3.3.4 5 1.4l19.3 11L18.6 18Z"/>'
        '<path fill="#ffcc25" d="m18.5 18 5.7-5.7 6.4 3.6q2.7 2.1 0 4.2l-6.4 3.6Z"/><path fill="#ff4c61" d="M2 34.7q1.3.9 3-.1l19.3-11-5.7-5.7Z"/></svg>')
STRZALKA = ('<svg class="em-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            'stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
            '<path d="m9 5 7 7-7 7"/></svg>')


def t(pl, en):
    return f'<span data-l="pl">{escape(pl)}</span><span data-l="en" lang="en">{escape(en)}</span>'


def sklepy():
    def link(os, znak, pl, en, nazwa):
        return (f'<a href="/app/?z=ek&amp;p={os}">{znak}<span><small>{t(pl, en)}</small>'
                f'{nazwa}<span class="em-sr">, EDEK World</span></span></a>')
    return ('<div class="em-stores">' +
            link('ios', APPLE, 'Pobierz z', 'Download on the', 'App Store') +
            link('android', PLAY, 'Pobierz z', 'Get it on', 'Google Play') + '</div>')


def blok(kraj):
    ikony, karty = [], []
    for aid, ik, nazwa, opis, oferta in GRY:
        obraz = f'<img src="/ew/sklep/{ik}.webp" width="56" height="56" alt="" loading="lazy">'
        ikony.append(obraz)
        karty.append(
            f'<li><a href="https://apps.apple.com/{kraj}/app/id{aid}" rel="noopener">'
            f'{obraz}<span class="em-game"><b>{t(*nazwa)}</b><small>{t(*opis)}</small></span>'
            f'<span class="em-buy"><strong>{t(*oferta)}</strong>{APPLE} App Store {STRZALKA}</span>'
            '</a></li>')
    return (
        '<!-- ew-app:start --><section class="ew-mobile" id="aplikacja" aria-labelledby="ew-app-title">'
        '<div class="wrap em-row"><div class="em-app">'
        '<h2 id="ew-app-title">'
        + ''.join(
            f'<a data-l="{lang}" lang="{lang}" href="/app/?z=ek&amp;lang={lang}">'
            '<img src="/ew/app-ikona.webp" width="56" height="56" alt="">'
            f'<span><b>EDEK World <em>{tytul}</em></b><small>{opis}</small>'
            f'<strong>{krotki}</strong></span></a>'
            for lang, tytul, opis, krotki in (
                ('pl', 'na telefon', 'Za darmo · Bez reklam · Także offline', 'Pobierz za darmo'),
                ('en', 'on mobile', 'Free to play · No ads · Works offline', 'Download free')))
        + '</h2>' + sklepy() + '</div>'
        '<details class="ew-sklep"><summary>'
        f'<span class="em-icons" aria-hidden="true">{"".join(ikony)}</span>'
        f'<span>{t("Więcej gier", "More games")}<small>{t("na iPhone’a i iPada", "for iPhone and iPad")}</small></span>'
        f'{STRZALKA}</summary><div class="em-drawer">'
        '<div class="em-download"><b>EDEK World</b>' + sklepy() + '</div>'
        f'<div class="em-head"><h2>{t("Gry Edka w App Store", "Edek games on the App Store")}</h2>'
        f'<p>{t("Na iPhone’a i iPada. Wersje na Androida są w drodze.", "For iPhone and iPad. Android versions are on the way.")}</p></div>'
        f'<ul>{"".join(karty)}</ul></div></details></div></section><!-- ew-app:end -->')


def wstaw(doc, strona):
    # Usuń starszą, oddzielną sekcję, także po ponownym uruchomieniu pobierz.py.
    doc = re.sub(r'<!-- ew-sklep:start -->.*?<!-- ew-sklep:end -->', '', doc, flags=re.S)
    doc = re.sub(r'<link rel="stylesheet" href="/css/ew-katalog\.css\?v=[^"]+">', '', doc)
    if doc.count('<!-- ew-app:start -->') != 1 or doc.count('<!-- ew-app:end -->') != 1:
        raise ValueError(f'Nieprawidłowy blok aplikacji w {strona}')
    kraj = 'us' if strona.startswith(('games/', 'en/')) else 'pl'
    doc = re.sub(r'<!-- ew-app:start -->.*?<!-- ew-app:end -->', lambda _: blok(kraj), doc, flags=re.S)
    return doc.replace('</head>', '<link rel="stylesheet" href="/css/ew-katalog.css?v=1"></head>', 1)


def main():
    for s in STRONY:
        p = ROOT / s
        doc = p.read_text(encoding='utf-8')
        nowy = wstaw(doc, s)
        if nowy != doc:
            p.write_text(nowy, encoding='utf-8')
            print('ok', s)


if __name__ == '__main__':
    main()

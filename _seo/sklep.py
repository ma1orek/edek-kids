# Blok „Większe gry Edka w App Store” (Grab, Cats, Dino, Muddy Miles) pod blokiem EDEK World.
# Powtarzalny: blok stoi między <!-- ew-sklep:start --> i <!-- ew-sklep:end -->. Uruchamiaj po pobierz.py i gen.py.
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
STRONY = ['index.html', 'gry/index.html', 'games/index.html']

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

STYL = ('<style>.ew-sklep{width:min(980px,92vw);margin:26px auto;padding:18px 22px;background:#e9f6ff;border:3px solid #191a43;'
        'border-radius:24px;box-shadow:0 6px 0 #191a43;color:#191a43;box-sizing:border-box}'
        '.wrap .ew-sklep{width:auto;max-width:980px;margin:22px 0}'
        '.ew-sklep h2{margin:0 0 2px;font-size:clamp(22px,2.6vw,30px);line-height:1.1;display:block}'
        '.ew-sklep>p{margin:0 0 14px;font-size:15px}'
        '.ew-sklep ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}'
        '.ew-sklep a{display:grid;grid-template-columns:64px 1fr;gap:4px 12px;align-items:center;padding:10px;border:2px solid #191a43;'
        'border-radius:18px;background:#fff;color:#191a43;text-decoration:none;transition:transform .2s;height:100%;box-sizing:border-box}'
        '.ew-sklep a:hover{transform:translateY(-2px)}'
        '.ew-sklep img{width:64px;height:64px;border-radius:15px;grid-row:span 3}'
        '.ew-sklep b{font-size:16px;line-height:1.15}.ew-sklep small{font-size:13px;line-height:1.3}'
        '.ew-sklep i{font-style:normal;font-weight:800;font-size:12.5px;color:#0b6b2f}'
        'html[lang=pl] .ew-sklep [data-l=en],html[lang=en] .ew-sklep [data-l=pl]{display:none}</style>')


def t(pl, en, tylko=None):
    if tylko == 'pl':
        return pl
    if tylko == 'en':
        return en
    return f'<span data-l="pl">{pl}</span><span data-l="en" lang="en">{en}</span>'


def blok(tylko=None):
    karty = ''
    for aid, ik, nazwa, opis, cena in GRY:
        kraj = 'us' if tylko == 'en' else 'pl'
        karty += (f'<li><a href="https://apps.apple.com/{kraj}/app/id{aid}" rel="noopener">'
                  f'<img src="/ew/sklep/{ik}.webp" width="64" height="64" alt="" loading="lazy">'
                  f'<b>{t(*nazwa, tylko)}</b><small>{t(*opis, tylko)}</small><i>{t(*cena, tylko)}</i></a></li>')
    return ('<!-- ew-sklep:start -->' + STYL + '<section class="ew-sklep">'
            f'<h2>{t("Większe gry Edka w App Store", "Bigger Edek games on the App Store", tylko)}</h2>'
            f'<p>{t("Osobne gry na iPhone’a i iPada.", "Separate games for iPhone and iPad.", tylko)}</p>'
            f'<ul>{karty}</ul></section><!-- ew-sklep:end -->')


def main():
    for s in STRONY:
        p = ROOT / s
        doc = p.read_text(encoding='utf-8')
        doc = re.sub(r'<!-- ew-sklep:start -->.*?<!-- ew-sklep:end -->', '', doc, flags=re.S)
        if '<!-- ew-app:end -->' not in doc:
            print('brak bloku ew-app:', s)
            continue
        tylko = 'en' if s.startswith('games/') else None
        doc = doc.replace('<!-- ew-app:end -->', '<!-- ew-app:end -->' + blok(tylko), 1)
        p.write_text(doc, encoding='utf-8')
        print('ok', s)


if __name__ == '__main__':
    main()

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

STYL = ('<style>.ew-sklep{position:relative;margin:clamp(18px,2vw,38px) auto;padding:clamp(18px,1.6vw,32px) clamp(18px,3vw,54px);'
        'color:#fff;background:radial-gradient(ellipse at 2% 110%,#3850df 0,transparent 58%),linear-gradient(112deg,#162d89,#5336cc 72%,#643de4);'
        'border-radius:clamp(24px,2.2vw,38px);box-shadow:0 6px 0 #291b79;box-sizing:border-box;text-align:left}'
        '@media(max-width:1000px){.ew-sklep{width:92%}}.ew-app~.ew-sklep{width:min(980px,92vw);padding:22px;box-shadow:0 6px 0 #191a43;border:3px solid #191a43}'
        '.ew-sklep h2{display:block;margin:0;font:400 clamp(26px,2.5vw,42px)/1.05 var(--font);letter-spacing:-.02em;color:#fff}'
        '.ew-sklep h2 em{color:#ffdf49;font-style:normal}'
        '.ew-sklep>p{margin:6px 0 16px;font:800 clamp(15px,1.1vw,18px)/1.35 Nunito,Arial,sans-serif}'
        '.ew-sklep ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:14px}'
        '.ew-sklep li{display:grid;grid-template-columns:72px 1fr;grid-template-rows:auto 1fr;gap:10px 14px;padding:14px;border-radius:22px;'
        'background:rgba(11,14,36,.38);border:2px solid rgba(255,255,255,.35)}'
        '.ew-sklep li img{width:72px;height:72px;border-radius:18px;border:3px solid #fff;box-sizing:border-box}'
        '.ew-sklep li>div>b{display:block;font:400 clamp(19px,1.5vw,23px)/1.1 var(--font)}'
        '.ew-sklep li>div>small{display:block;margin-top:4px;font:800 14px/1.3 Nunito,Arial,sans-serif;opacity:.95}'
        '.ew-sklep li>div>i{display:inline-block;margin-top:6px;padding:2px 9px;border-radius:99px;background:#ffdf49;color:#191a43;font:800 12.5px/1.5 Nunito,Arial,sans-serif;font-style:normal}'
        '.ew-sklep .ew-stores{grid-column:1/-1;align-self:end;display:flex;flex-wrap:wrap;gap:8px}.ew-sklep .ew-stores svg{flex:none;width:1.1em;height:1.25em}'
        '.ew-sklep .ew-stores a,.ew-sklep .ew-stores span.ew-wkrotce{flex:1 1 130px;box-sizing:border-box;font-size:16px;min-height:2.7em;padding:.35em .5em}'
        '.ew-sklep .ew-stores span.ew-wkrotce{display:flex;align-items:center;justify-content:center;gap:.42em;color:#fff;background:#0b0e24;'
        'border:2px solid rgba(255,255,255,.45);border-radius:.72em;font-family:var(--font);opacity:.55;white-space:nowrap}'
        'html[lang=pl] .ew-sklep [data-l=en],html[lang=en] .ew-sklep [data-l=pl]{display:none}</style>')

APPLE = ('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.08 1c.12 1.28-.46 2.64-1.23 3.5-.83.94-2.16 1.65-3.45 1.56-.15-1.19.46-2.57 1.27-3.45C14.55 1.63 15.92 1.07 17.08 1Zm3.49 7.65c-.15.09-2.85 1.65-2.82 4.86.04 3.75 3.37 5.02 3.4 5.03-.02.09-.53 1.85-1.76 3.66-1.06 1.56-2.19 3.1-3.93 3.14-1.69.03-2.23-1-4.16-1-1.95 0-2.56.97-4.15 1.03-1.68.07-2.97-1.69-4.04-3.23-2.2-3.18-3.86-8.99-1.61-12.89 1.12-1.93 3.12-3.15 5.3-3.18 1.66-.04 3.24 1.12 4.24 1.12 1 0 2.87-1.38 4.85-1.18.83.03 3.2.34 4.68 2.64Z" transform="translate(2 -.5) scale(.93)"/></svg>')
PLAY = ('<svg viewBox="0 0 32 36" aria-hidden="true"><path fill="#48cafa" d="M2 1.3Q.7 2 .7 3.8v28.4Q.7 34 2 34.7L19 18Z"/><path fill="#34d28d" d="M2 1.3Q3.3.4 5 1.4l19.3 11L18.6 18Z"/>'
        '<path fill="#ffcc25" d="m18.5 18 5.7-5.7 6.4 3.6q2.7 2.1 0 4.2l-6.4 3.6Z"/><path fill="#ff4c61" d="M2 34.7q1.3.9 3-.1l19.3-11-5.7-5.7Z"/></svg>')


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
        karty += (f'<li><img src="/ew/sklep/{ik}.webp" width="72" height="72" alt="" loading="lazy">'
                  f'<div><b>{t(*nazwa, tylko)}</b><small>{t(*opis, tylko)}</small><i>{t(*cena, tylko)}</i></div>'
                  f'<div class="ew-stores"><a href="https://apps.apple.com/{kraj}/app/id{aid}" rel="noopener">{APPLE}'
                  f'<span><small>{t("Pobierz z", "Download on the", tylko)}</small>App Store</span></a>'
                  f'<span class="ew-wkrotce" aria-disabled="true">{PLAY}<span><small>{t("Wkrótce w", "Coming soon to", tylko)}</small>Google Play</span></span>'
                  '</div></li>')
    return ('<!-- ew-sklep:start -->' + STYL + '<section class="wrap ew-sklep">'
            f'<h2>{t("Więcej gier Edka <em>w App Store</em>", "More Edek games <em>on the App Store</em>", tylko)}</h2>'
            f'<p>{t("Osobne gry na iPhone’a i iPada. Wersje na Androida są w drodze.", "Separate games for iPhone and iPad. Android versions are on the way.", tylko)}</p>'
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

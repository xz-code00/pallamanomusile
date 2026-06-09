# A.S.D. Pallamano Musile 2006 — sito statico

Sito ufficiale statico in HTML, CSS e JavaScript vanilla. La versione aggiornata usa un’identità sportiva rossoblù più pulita, editoriale e moderna, senza immagini artificiali di giocatori o illustrazioni generative.

## Struttura file

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── logo-original.jpg
│   ├── logo.png
│   ├── logo-card.png
│   ├── og-image.jpg
│   ├── icon-32.png
│   ├── icon-48.png
│   ├── icon-96.png
│   ├── icon-180.png
│   ├── icon-192.png
│   └── icon-512.png
├── favicon.ico
├── site.webmanifest
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

## Cosa è stato aggiornato

- Hero completamente ridisegnata con logo proporzionato, numero 2006, linee campo sottili e badge “Serie B” / “Settore giovanile”.
- Header sticky più leggero, menu ordinato, CTA “Vieni a provare” e social Instagram/Facebook.
- Card squadre più coerenti e leggibili.
- Sezione campionati trasformata in pannello ufficiale FIGH.
- Timeline storia più editoriale.
- Sezione “Cresci in squadra” più forte per famiglie e ragazzi.
- Campo e contatti riscritti come call to action chiare.
- JSON-LD aggiornato con Instagram e Facebook in `sameAs`.
- Manifest aggiornato con theme color rossoblù.

## Pubblicazione

Carica il contenuto della cartella nella root del server o del repository GitHub Pages. Non serve build.

## Link principali configurati

- Email: `info@pallamanomusile.it`
- Instagram: `https://www.instagram.com/pallamanomusile/`
- Facebook: `https://www.facebook.com/AsdPallamanoMusile2006`
- FIGH Area 3: `https://www.federhandball.it/campionati-territoriali/area-3/`
- Google Maps: ricerca per `Strada Provinciale Caposile Musile, 30024 Musile di Piave VE`

## Dominio personalizzato

Il sito usa come URL principale:

```text
https://www.pallamanomusile.it/
```

Se il dominio finale cambia, aggiorna:

- `index.html`: canonical, Open Graph, Twitter image, JSON-LD `url`, `logo`, `image`.
- `robots.txt`
- `sitemap.xml`

## Modifica squadre e link FIGH

Apri `index.html` e cerca:

```html
<section class="teams section section-light" id="squadre">
```

Le squadre presenti sono:

- Serie B Maschile
- Under 16 Maschile
- Under 14 Maschile
- Under 12 Maschile

I link FIGH sono anche nella sezione:

```html
<section class="championships section" id="campionati">
```

## Nota immagini e logo

Il CSS imposta le immagini in modo da non stirare il logo:

```css
img {
  max-width: 100%;
  height: auto;
  object-fit: contain;
}
```

Per eventuali foto reali future, usare proporzioni coerenti e `object-fit: cover` solo su contenitori fotografici, mai sul logo.

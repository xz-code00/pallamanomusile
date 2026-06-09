# A.S.D. Pallamano Musile 2006 — sito statico

Sito ufficiale statico in HTML, CSS e JavaScript vanilla. Design sportivo rossoblù, logo originale, contenuti pronti all'uso e manutenzione minima.

## Struttura file

```text
.
├── index.html
├── privacy.html
├── cookie-policy.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── logo.png
│   ├── logo-round.png
│   ├── logo-original.jpg
│   ├── logo-card.png
│   ├── og-image.jpg
│   └── icone favicon / manifest
├── favicon.ico
├── site.webmanifest
├── robots.txt
└── sitemap.xml
```

## Aggiornamenti principali

- Home con logo tondo e hero più umana.
- Sezioni Club, Squadre, Giovani, Stagione, Campo e Contatti.
- Indirizzo aggiornato: Via Argine San Marco Inferiore, 71/A, 30024 Musile di Piave (Venezia).
- Codice fiscale: 93040750270.
- Cenni storici del club nella sezione Club.
- Footer con credito: Created by vysio.it.
- SEO tecnico: title, description, canonical, Open Graph, sitemap, robots e JSON-LD SportsOrganization.
- Privacy/GDPR light:
  - rimosse dipendenze esterne per i font;
  - nessun analytics, pixel marketing o cookie di profilazione;
  - banner informativo privacy/cookie;
  - pagine `privacy.html` e `cookie-policy.html`;
  - preference tecnica salvata in localStorage (`pm_privacy_notice_v1`).

## Nota privacy

Il sito non incorpora mappe, video, feed social, analytics o pixel pubblicitari. I link esterni si aprono solo dopo clic dell'utente.

Per la gestione completa dell'associazione restano da mantenere separatamente eventuali informative e moduli per tesseramenti, minori, certificati, foto/video, soci, sponsor, fornitori e mailing list.

## Pubblicazione

Carica il contenuto della cartella nella root del server o del repository GitHub Pages. Non serve build.

## Link principali configurati

- Email: `info@pallamanomusile.it`
- Instagram: `https://www.instagram.com/pallamanomusile/`
- Facebook: `https://www.facebook.com/AsdPallamanoMusile2006`
- FIGH Area 3: `https://www.federhandball.it/campionati-territoriali/area-3/`
- Google Maps: ricerca per `Via Argine San Marco Inferiore, 71/A, 30024 Musile di Piave VE`

## Dominio personalizzato

Il sito usa come URL principale:

```text
https://www.pallamanomusile.it/
```

Se il dominio finale cambia, aggiorna:
- canonical e Open Graph in `index.html`, `privacy.html`, `cookie-policy.html`;
- JSON-LD in `index.html`;
- `robots.txt`;
- `sitemap.xml`.

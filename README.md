# FuturGamerOfficial — sito ufficiale

Sito statico (HTML, CSS, JavaScript, nessuna dipendenza) del brand personale **FuturGamerOfficial**.
Indirizzo previsto: https://pesol2013.github.io/futurgamerofficial/

Progetto indipendente: non contiene codice né dipendenze di altri progetti.

## Come aggiornare i contenuti

Quasi tutto si cambia in **un solo file**: `assets/js/content.js`
(testi, storia, giochi, prossime live, video, annunci, specifiche del PC, link social, logo).

- Testo vuoto `""` → il sito mostra un riquadro "Testo da scrivere".
- Le immagini vanno in `assets/img/...` e in `content.js` si scrive il percorso.
- **Logo**: metti `logo.png` (homepage) e `logo-menu.png` (menu) in `assets/img/logo/`. Il logo viene mostrato con proporzioni e colori originali.
- Per usare solo immagini tue o con licenza libera: niente immagini ufficiali dei giochi senza permesso.

Dopo ogni modifica salvata su GitHub (ramo `main`) il sito si aggiorna da solo in 1–2 minuti.

## Anteprima sul PC

```
node tools/serve.mjs
```
poi apri http://localhost:8080/futurgamerofficial/

## Struttura

```
index.html  storia.html  giochi.html  live.html  video.html
community.html  setup.html  progetti.html  note-legali.html  404.html
assets/css/style.css     grafica
assets/js/content.js     CONTENUTI (da modificare)
assets/js/main.js        logica del sito
assets/img/              logo, foto, icone, immagine di anteprima social
tools/serve.mjs          anteprima locale
tools/genera-immagini.ps1  rigenera og-image e icone
.github/workflows/pages.yml  pubblicazione automatica su GitHub Pages
```

## Privacy

Nessun cookie proprio, nessuna statistica. Player Twitch e video YouTube/TikTok si caricano solo dopo un clic.
L'indicatore LIVE usa il servizio gratuito decapi.me (disattivabile in `content.js` → `indicatoreLive: false`).

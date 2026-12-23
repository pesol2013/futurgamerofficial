/* =====================================================================
   FuturGamerOfficial — CONTENUTI DEL SITO
   ---------------------------------------------------------------------
   Questo è l'UNICO file da modificare per aggiornare testi, link,
   giochi, live, video, annunci e specifiche del PC.

   Regole semplici:
   - Cambia solo il testo tra le virgolette "...".
   - Non cancellare virgole, parentesi { } [ ] e due punti.
   - Un testo vuoto ""  =  il sito mostra un riquadro "da completare".
   - Le immagini vanno messe nella cartella  assets/img/...
     e qui si scrive il percorso, es. "assets/img/giochi/star-citizen.jpg".
   ===================================================================== */

window.SITE = {

  /* ---------------- DATI GENERALI ---------------- */
  nome: "FuturGamerOfficial",
  motto: "STA PER RITORNARE!",
  descrizioneBreve:
    "Il canale gaming di FuturGamerOfficial: live su Twitch, clip su TikTok e una community su Discord. Star Citizen, Arena Breakout e molto altro.",

  /* ---------------- LOGO ----------------
     Quando hai il logo, mettilo nella cartella assets/img/logo/
     con questi nomi (PNG trasparente o SVG):
       logo.png       -> logo grande della homepage
       logo-menu.png  -> versione piccola per il menu
     Il logo viene mostrato con le sue proporzioni e i suoi colori
     originali, senza modifiche. Finché il file non c'è, il sito
     mostra uno spazio riservato. */
  logo: {
    home: "assets/img/logo/logo.webp",
    menu: "assets/img/logo/logo.webp",
    testoAlternativo: "Logo FuturGamerOfficial"
  },

  /* ---------------- SOCIAL UFFICIALI ---------------- */
  social: {
    twitch:  { nome: "Twitch",  url: "https://www.twitch.tv/futurgamerofficial/", azione: "Seguimi su Twitch" },
    tiktok:  { nome: "TikTok",  url: "https://www.tiktok.com/@futurgamerofficial", azione: "Guarda su TikTok" },
    /* Il TUO server Discord (community delle live). Quello della Legio è in starCitizen.org.discord */
    discord: { nome: "Discord FuturGamerOfficial", url: "https://discord.gg/hHhvmrtYf", azione: "Discord FuturGamerOfficial" },
    /* Discord della org Star Citizen (Legio Stellaris) */
    discordOrg: { nome: "Discord Org", url: "https://discord.gg/H85rakd9sg", azione: "Discord Org" },
    /* YouTube: quando apri il canale, scrivi qui l'indirizzo (es. "https://www.youtube.com/@...") */
    youtube: { nome: "YouTube", url: "", azione: "Iscriviti su YouTube" }
  },

  /* Nome del canale Twitch (serve per il player e l'indicatore LIVE) */
  twitchCanale: "futurgamerofficial",

  /* Gioco animato nello sfondo (astronave che caccia sfere e droni). Metti false per spegnerlo. */
  giocoSfondo: true,

  /* Indicatore LIVE automatico (servizio gratuito decapi.me, senza chiavi).
     Metti false per spegnerlo. */
  indicatoreLive: true,

  /* ---------------- HOME ---------------- */
  home: {
    titoloPresentazione: "Il futuro del gaming sta per tornare in diretta",
    presentazione:
      "Dirette, esplorazione spaziale, battaglie e community. FuturGamerOfficial si sta preparando a riaccendere i riflettori: resta collegato per non perdere il ritorno.",
    /* Frase sotto il motto. Lasciala vuota "" se non la vuoi. */
    sottotitolo: "Live su Twitch · Clip su TikTok · Community su Discord",
    /* Video del ritorno mostrato in homepage ("" per nasconderlo) */
    videoRitorno: "assets/video/legio-tactical.mp4",
    /* Immagine di copertina del video ("" per nessuna) */
    copertinaRitorno: "assets/video/legio-tactical.jpg",
    titoloVideo: "Legio Tactical, la nuova app",
    /* Secondo video in homepage, sotto il primo ("" per nasconderlo) */
    videoSecondo: "assets/video/futurgamer-ritorno.mp4",
    copertinaSecondo: "assets/video/futurgamer-ritorno.jpg",
    titoloVideoSecondo: "Il mio ritorno su Twitch"
  },

  /* ---------------- PROSSIME LIVE / CALENDARIO ----------------
     Aggiungi una riga per ogni live. Formato data: "AAAA-MM-GG", ora "HH:MM".
     Esempio:
       { data: "2027-01-10", ora: "21:00", gioco: "Star Citizen", titolo: "Ritorno nello spazio", note: "" },
     Le live passate spariscono da sole. */
  prossimeLive: [
  ],
  /* Testo mostrato quando non ci sono live in programma */
  testoNessunaLive: "Le date del ritorno saranno annunciate a breve. Segui il canale Twitch ed entra nel Discord per essere avvisato per primo!",

  /* Giorni e orari abituali (facoltativo). Esempio: { giorno: "Venerdì", ora: "21:00 – 00:00", contenuto: "Star Citizen" } */
  orariAbituali: [
    { giorno: "Dal lunedì alla domenica", ora: "Mattina · Pomeriggio · Sera", contenuto: "Live ogni giorno su Twitch" }
  ],

  /* ---------------- LA MIA STORIA ----------------
     Scrivi il tuo testo in "testo". Puoi andare a capo con \n\n
     Finché il testo è vuoto, il sito mostra il segnaposto. */
  storia: {
    /* LA TUA STORIA. Si può scrivere con:  # Titolo grande   ## Titolo   **grassetto**
       Lascia una riga vuota tra un paragrafo e l'altro. */
    introduzione: `# Ciao bella gente! 👋 Benvenuti nel mio mondo!

Mi presento: sono Salvatore, ma nel mondo del gaming mi conoscete come **FuturGamerOfficial**!

Sono un appassionato di videogiochi e content creator. Ho iniziato questo percorso con tanta passione, voglia di divertirmi e soprattutto il desiderio di condividere le mie avventure videoludiche con tutti voi.

Sul mio canale troverete gameplay, dirette, avventure, momenti divertenti e tante novità. Dai viaggi nello spazio di **Star Citizen** alle sfide di **Arena Breakout**, passando per Fortnite e tanti altri giochi: qui c'è spazio per ogni tipo di avventura!

Non sono qui per essere il migliore, ma per migliorare giorno dopo giorno, imparare, divertirmi e costruire una community di persone che condividono la mia stessa passione.

## Cresciamo insieme! ❤️

Se sei arrivato fin qui, ti chiedo solo una cosa: dammi una possibilità!

Seguimi, guarda i miei video, partecipa alle live e, se hai un consiglio per migliorare, sarò felice di ascoltarti. Anche un semplice commento, un like o una condivisione possono fare davvero la differenza.

## Vuoi sostenermi?

Se ti piace quello che faccio e desideri aiutarmi a portare avanti questo progetto, puoi anche supportarmi con una piccola donazione volontaria.

Non è assolutamente obbligatorio: il tuo sostegno più grande resta esserci, seguirmi e far parte della community!

**Grazie di cuore a tutti quelli che decideranno di accompagnarmi in questo viaggio.**

Ci vediamo online, bella gente!

**FuturGamerOfficial – STA PER RITORNARE!** 🚀🎮`,
    /* Capitoli facoltativi: compaiono sul sito solo quando "testo" non è vuoto. */
    capitoli: [
      { titolo: "La passione per i videogiochi", icona: "🎮", testo: "",
        segnaposto: "Come e quando è nata la tua passione? Il primo gioco, la prima console o il primo PC." },
      { titolo: "Il mio percorso da gamer", icona: "🧭", testo: "",
        segnaposto: "Le tappe principali: generi preferiti, competizioni, community, momenti importanti." },
      { titolo: "La nascita di FuturGamerOfficial", icona: "🚀", testo: "",
        segnaposto: "Quando e perché hai creato FuturGamerOfficial? Da dove viene il nome?" },
      { titolo: "L'esperienza con le dirette", icona: "🎥", testo: "",
        segnaposto: "Le prime live, cosa hai imparato, i ricordi più belli con chi ti segue." },
      { titolo: "I giochi più importanti", icona: "🏆", testo: "",
        segnaposto: "I giochi che hanno segnato il tuo percorso e perché." },
      { titolo: "Il motivo del ritorno", icona: "🔥", testo: "",
        segnaposto: "Perché FuturGamerOfficial \"sta per ritornare\"? Cosa è cambiato e cosa ti ha spinto a ripartire?" },
      { titolo: "I progetti futuri", icona: "✨", testo: "",
        segnaposto: "Cosa vuoi costruire nei prossimi mesi: contenuti, giochi, community." }
    ]
  },

  /* ---------------- GIOCHI ----------------
     immagine: percorso di un'immagine TUA o con licenza libera (lascia "" per lo sfondo grafico).
     Non usare immagini ufficiali dei giochi senza permesso. */
  giochi: [
    {
      nome: "Star Citizen",
      genere: "Simulazione spaziale · MMO",
      immagine: "assets/img/giochi/star-citizen.jpg", posizione: "35% center", crediti: "Immagine © Cloud Imperium Games",
      colore: "#7b2ff7",
      icona: "🚀",
      descrizione: "Combattimenti, esplorazione, mining, missioni e operazioni di flotta. Nello spazio nessuno costruisce un impero da solo: servono coraggio, strategia, collaborazione e una squadra pronta a superare ogni sfida.",
      segnaposto: "Cosa ti piace di Star Citizen, che ruolo giochi, da quanto ci giochi.",
      link: [
        { testo: "Inizia con il mio referral", url: "https://www.robertsspaceindustries.com/enlist?referral=STAR-BLX3-JSJT" },
        { testo: "La nostra org", url: "org.html" }
      ]
    },
    {
      nome: "Arena Breakout",
      genere: "Tactical shooter · Extraction",
      immagine: "assets/img/giochi/arena-breakout.jpg", posizione: "center 28%", crediti: "Immagine © MoreFun Studios",
      colore: "#b14cff",
      icona: "🎯",
      descrizione: "",
      segnaposto: "Il tuo stile di gioco in Arena Breakout, mappe preferite, momenti epici.",
      link: [
        { testo: "Sito ufficiale", url: "https://www.arenabreakout.com/" }
      ]
    }
    /* Per aggiungere un gioco copia un blocco { ... } qui sopra,
       mettilo dopo una virgola e cambia i testi.
       Esempio pronto (per ora spento):
    ,{
      nome: "Fortnite",
      genere: "Battle royale",
      immagine: "",
      colore: "#d16bff",
      icona: "⚡",
      descrizione: "",
      segnaposto: "Cosa giochi in Fortnite: modalità, sfide, eventi in live.",
      link: [ { testo: "Sito ufficiale", url: "https://www.fortnite.com/" } ]
    }
    */
  ],

  /* ---------------- DONAZIONI ----------------
     Link per le donazioni volontarie (es. Streamlabs, PayPal.me, Ko-fi).
     Finché è vuoto, il pulsante "Sostienimi" non compare. */
  donazioni: { url: "https://streamelements.com/futurgamerofficial/tip", testo: "Sostienimi con una donazione" },

  /* ---------------- STAR CITIZEN: ORG E REFERRAL ---------------- */
  starCitizen: {
    referralCodice: "STAR-BLX3-JSJT",
    referralLink: "https://www.robertsspaceindustries.com/enlist?referral=STAR-BLX3-JSJT",
    referralTesto: "Vuoi iniziare a giocare a Star Citizen? Registrati con il mio codice referral: ricevi il bonus di benvenuto previsto da RSI per i nuovi giocatori e sostieni il canale.",
    org: {
      nome: "Legio Stellaris",
      /* Quando il sito della org è pronto, scrivi qui il suo indirizzo (es. "https://...").
         Finché è vuoto, il pulsante mostra "Link in arrivo". */
      linkSito: "",
      /* Link Discord per entrare nella Legione (questo invito non scade) */
      discord: "https://discord.gg/H85rakd9sg",
      /* Testo della org. Si può usare **grassetto** e lasciare una riga vuota tra i paragrafi. */
      presentazione: `**OGNI LEGIONE HA UN INIZIO. LA NOSTRA STORIA COMINCIA QUI.**

Nello spazio nessuno costruisce un impero da solo. Servono coraggio, strategia, collaborazione e una squadra pronta a superare ogni sfida.

⚔️ La Legio Stellaris è pronta a scrivere il prossimo capitolo.

🚀 Combattimenti, esplorazione, mining, missioni e operazioni di flotta.

Non importa se sei un veterano o un nuovo pilota: il tuo posto potrebbe essere qui.

🔥 **NON CERCHIAMO SEMPLICI GIOCATORI. CERCHIAMO NUOVI LEGIONARI.**

🤝 Il prossimo capitolo potrebbe essere scritto anche da te.

«Nello spazio siamo milioni. Nella Legione siamo una cosa sola.» 🌌`,
      segnaposto: "Presenta la org: chi siete, cosa fate in gioco, che tipo di giocatori cercate e come si entra."
    }
  },

  /* ---------------- LIVE ---------------- */
  live: {
    /* Trailer mostrato in cima alla pagina Live ("" per nasconderlo) */
    trailer: "assets/video/futurgamer-ritorno.mp4",
    copertinaTrailer: "assets/video/futurgamer-ritorno.jpg",
    titoloTrailer: "Il mio ritorno su Twitch",
    presentazione: "🌟 FuturGamer su Twitch: ogni giorno live epiche! 🌟🎮\n\nUnisciti al viaggio nel gaming più adrenalinico! Dal lunedì alla domenica, mattina, pomeriggio e sera, vivi gameplay mozzafiato e vibrazioni di community uniche.\n\nSegui il canale e diventa parte della leggenda!",
    segnaposto: "Racconta come sono le tue dirette: che atmosfera trovi, cosa giochi, come partecipa la chat."
  },

  /* ---------------- VIDEO ----------------
     tipo: "youtube" (id = la parte dopo v= nel link)
           "tiktok"  (id = il numero alla fine del link del video)
           "file"    (id = percorso di un video mp4 nella cartella del sito)
     categoria: "trailer", "promo" oppure "clip".
     Esempio: { tipo: "tiktok", id: "7300000000000000000", titolo: "Clip epica", categoria: "clip" } */
  video: [
    { tipo: "file", id: "assets/video/futurgamer-ritorno.mp4", copertina: "assets/video/futurgamer-ritorno.jpg", titolo: "Il mio ritorno su Twitch", categoria: "trailer" },
    { tipo: "file", id: "assets/video/legio-tactical.mp4", copertina: "assets/video/legio-tactical.jpg", titolo: "Legio Tactical, la nuova app", categoria: "trailer" }
  ],

  /* ---------------- ARCHIVIO VIDEO (pagina "Archivio") ----------------
     Tutti i video da rivedere, divisi tra Twitch e TikTok, con ricerca.
     - Le ultime dirette registrate di Twitch compaiono DA SOLE (se presenti sul canale).
     - Per aggiungere un video basta incollare il suo link:
       { piattaforma: "tiktok", link: "https://www.tiktok.com/@futurgamerofficial/video/7300000000000000000",
         titolo: "Titolo del video", gioco: "Star Citizen", data: "2027-01-10", descrizione: "" },
       { piattaforma: "twitch", link: "https://www.twitch.tv/videos/1234567890",
         titolo: "Titolo della live", gioco: "Arena Breakout", data: "2027-01-10", descrizione: "" },
     gioco: serve per il filtro (Star Citizen, Arena Breakout, oppure un altro nome). */
  archivioTwitchAutomatico: true,
  archivio: [
  ],

  /* ---------------- COMMUNITY ---------------- */
  community: {
    presentazione: "# 🚀 CHI SONO, COSA HO CREATO E COSA STO CERCANDO!\n\n**Ciao a tutti, comandante! 👋**\n\nMi presento: sono **FuturGamerOfficial**, conosciuto in gioco come **Pesol2013**.\n\nSono un appassionato di videogiochi e tecnologia, ma soprattutto una persona che ama creare, sperimentare e trasformare le proprie idee in qualcosa di concreto.\n\nNegli ultimi tempi ho dedicato tantissimo lavoro e passione a un progetto che per me rappresenta molto più di una semplice applicazione: **LEGIO TACTICAL**.\n\n## ⚙️ COSA HO CREATO?\n\nLegio Tactical è un'applicazione che ho ideato e sviluppato per migliorare l'esperienza di Star Citizen e aiutare i giocatori e le organizzazioni a gestire meglio le proprie attività.\n\nTra le sue funzionalità troviamo:\n\n🇮🇹 Traduzione italiana di Star Citizen, con un enorme lavoro dedicato anche a missioni, contratti, oggetti e Blueprint.\n🚀 Hangar personale e gestione delle astronavi.\n🗺️ Organizzazione delle missioni e degli equipaggi.\n🖥️ Overlay per utilizzare informazioni direttamente durante il gioco.\n📐 Integrazione dei Blueprint nelle missioni.\n🔥 Fenice, un assistente AI integrato nell'app.\n📡 Radio, chat e strumenti di comunicazione.\n🎁 Community, eventi, carte collezionabili e ricompense.\n\n## 📱 DISPONIBILE DA ORA PER PC WINDOWS E ANDROID!\n\nL'applicazione è attualmente in **FASE ALPHA**, ma è già funzionante e utilizzabile su entrambe le piattaforme.\n\nÈ un progetto in continua evoluzione: sto lavorando costantemente per migliorarne la grafica, perfezionare le funzionalità e introdurre nuove possibilità.\n\n⚠️ Essendo una versione Alpha, potrebbero esserci ancora imperfezioni: segnalazioni, consigli e suggerimenti sono sempre benvenuti!\n\nIl progetto nasce per Legio Stellaris, ma il mio obiettivo è continuare a migliorarlo e renderlo una risorsa utile anche per altri giocatori.\n\n## 🎮 COSA STO CERCANDO?\n\nNon cerco semplicemente numeri o iscritti.\n\nCerco persone che abbiano voglia di giocare insieme, divertirsi, collaborare e condividere la passione per Star Citizen.\n\nMi piacerebbe conoscere:\n\n• Piloti pronti a partecipare alle nostre missioni.\n• Giocatori interessati a esplorazione, combattimento, commercio e mining.\n• Persone che vogliano partecipare alle mie LIVE su Twitch.\n• Appassionati che abbiano voglia di entrare nella community, dare suggerimenti e contribuire alla crescita dei progetti.\n• Creator e streamer con cui organizzare collaborazioni e serate di gioco.\n\n## 🎥 LE LIVE SU TWITCH\n\nVorrei far crescere la mia community, conoscere nuovi giocatori e creare dirette dove non ci sia soltanto qualcuno che gioca, ma un gruppo di persone che si diverte, collabora e costruisce qualcosa insieme.\n\nSe vuoi partecipare alle live, giocare con noi o semplicemente passare a salutare, sei il benvenuto!\n\n## ❤️ UN'ULTIMA COSA\n\nDietro FuturGamerOfficial c'è una persona che ha deciso di mettersi in gioco, imparare, creare e investire il proprio tempo per realizzare qualcosa di utile per gli altri.\n\nNon prometto una community perfetta, ma tanta passione, voglia di migliorare e nuovi progetti da condividere.\n\nSe anche tu cerchi un gruppo con cui vivere nuove avventure, seguire le live e lasciare il segno nell'universo di Star Citizen, allora ti aspetto!\n\n**Non restare a guardare. Entra nell'equipaggio!**\n\n**🌌 FUTURGAMEROFFICIAL — STA PER RITORNARE! 🚀**",
    segnaposto: "Presenta la tua community: chi siete, cosa fate insieme, le regole principali del Discord.",
    invito: "Le live sono più belle insieme: entra nel Discord, attiva le notifiche su Twitch e partecipa in chat!"
  },

  /* ANNUNCI — il più recente in alto. Formato data "AAAA-MM-GG".
     Esempio: { data: "2027-01-05", titolo: "Il ritorno è vicino", testo: "..." } */
  annunci: [
    { data: "", titolo: "FuturGamerOfficial sta per ritornare!", testo: "Il nuovo sito è online. Presto arriveranno date delle live, video e novità." }
  ],

  /* ---------------- MY GAMING SETUP ----------------
     stato: "" = confermato, "da confermare" = mostrato con un'etichetta.
     foto: percorso di una TUA foto in assets/img/setup/ ("" = spazio vuoto). */
  setup: {
    introduzione: "La postazione da cui nascono le live di FuturGamerOfficial.",
    fotoPostazione: [
      { foto: "assets/img/setup/postazione-completa.jpg", didascalia: "La postazione completa" },
      { foto: "assets/img/setup/postazione-pc.jpg", didascalia: "Il PC" },
      { foto: "assets/img/setup/postazione-periferiche.jpg", didascalia: "Periferiche e streaming" }
    ],
    categorie: [
      {
        titolo: "PC",
        icona: "🖥️",
        componenti: [
          { nome: "Processore (CPU)", valore: "Intel Core i9-14900KF", dettaglio: "24 core / 32 thread", stato: "", foto: "" },
          { nome: "Scheda video (GPU)", valore: "NVIDIA GeForce RTX 4090", dettaglio: "24 GB", stato: "", foto: "" },
          { nome: "Scheda madre", valore: "ASUS ROG STRIX Z790-E GAMING WIFI", dettaglio: "", stato: "", foto: "" },
          { nome: "Memoria RAM", valore: "32 GB DDR5", dettaglio: "7000 MHz (valore indicato in precedenza)", stato: "", foto: "" },
          { nome: "Archiviazione", valore: "WD_BLACK SN850X", dettaglio: "SSD NVMe 2 TB", stato: "", foto: "" },
          { nome: "Sistema operativo", valore: "Windows 11 Home", dettaglio: "", stato: "", foto: "" },
          { nome: "Alimentatore", valore: "be quiet! 1200 W", dettaglio: "80 PLUS Gold", stato: "", foto: "" },
          { nome: "Case", valore: "Lian Li O11 Dynamic", dettaglio: "Illuminazione RGB (Razer Chroma)", stato: "", foto: "assets/img/setup/case-lian-li-o11.jpg" },
          { nome: "Raffreddamento", valore: "Razer Hanbo AIO 360 mm", dettaglio: "Liquido all-in-one · 3 ventole RGB", stato: "", foto: "assets/img/setup/raffreddamento-hanbo-360.jpg" },
          { nome: "Altre unità di archiviazione", valore: "", dettaglio: "", stato: "da confermare", foto: "" }
        ]
      },
      {
        titolo: "Monitor",
        icona: "🖵",
        componenti: [
          { nome: "Monitor principale", valore: "SKG PMO G270-CQK", dettaglio: "27\" · 2560 × 1440", stato: "", foto: "" },
          { nome: "Monitor secondario", valore: "ASUS VA24EQSB", dettaglio: "24\" · 1920 × 1080", stato: "", foto: "" }
        ]
      },
      {
        titolo: "Periferiche",
        icona: "🖱️",
        componenti: [
          { nome: "Mouse", valore: "Razer Basilisk V3", dettaglio: "", stato: "", foto: "assets/img/setup/mouse-razer-basilisk-v3.jpg",
          crediti: "Foto: Chaddy, Wikimedia Commons, CC BY-SA 4.0", creditiLink: "https://commons.wikimedia.org/wiki/File:Razer_Basilisk_V3_1.jpg" },
          { nome: "Cuffie", valore: "SteelSeries Arctis Nova Pro Wireless", dettaglio: "", stato: "", foto: "" }
        ]
      },
      {
        titolo: "Streaming",
        icona: "🎙️",
        componenti: [
          { nome: "Microfono", valore: "Razer Seiren V3 Mini", dettaglio: "", stato: "", foto: "assets/img/setup/microfono-seiren.jpg" },
          { nome: "Webcam", valore: "Razer Kiyo", dettaglio: "Con luce ad anello integrata", stato: "", foto: "assets/img/setup/webcam-razer-kiyo.jpg" },
          { nome: "Scheda di acquisizione", valore: "Elgato Game Capture Neo", dettaglio: "", stato: "", foto: "" },
          { nome: "Controller per le live", valore: "Elgato Stream Deck", dettaglio: "15 tasti personalizzabili per scene, suoni e comandi", stato: "", foto: "assets/img/setup/stream-deck.jpg" },
          { nome: "Effetti voce e video", valore: "NVIDIA Broadcast", dettaglio: "", stato: "", foto: "" }
        ]
      },
      {
        titolo: "Audio",
        icona: "🔊",
        componenti: [
          { nome: "Mixer audio", valore: "SteelSeries Sonar", dettaglio: "", stato: "", foto: "" },
          { nome: "Audio spaziale", valore: "THX Spatial Audio", dettaglio: "", stato: "", foto: "" },
          { nome: "Software audio scheda madre", valore: "Sonic Studio", dettaglio: "", stato: "", foto: "" },
          { nome: "Driver audio", valore: "Realtek USB Audio", dettaglio: "", stato: "", foto: "" },
          { nome: "Soundbar", valore: "Sony HT-G700", dettaglio: "", stato: "", foto: "" },
          { nome: "Speaker portatile", valore: "JBL Flip Essential", dettaglio: "", stato: "", foto: "" }
        ]
      }
    ],
    /* Configurazioni: scrivi i dettagli quando vuoi (programma di streaming, impostazioni, ecc.) */
    configurazioni: [
      { titolo: "Configurazione streaming", icona: "📡", testo: "",
        segnaposto: "Programma usato per trasmettere, risoluzione, bitrate, scene, overlay…" },
      { titolo: "Configurazione per Star Citizen", icona: "🛰️", testo: "Nello spazio volo con tastiera e mouse: Razer Basilisk V3.\n\nPer l'audio e le comunicazioni con la squadra: cuffie SteelSeries Arctis Nova Pro Wireless e microfono Razer Seiren V3 Mini.\n\nIn diretta: webcam Razer Kiyo, scheda di acquisizione Elgato Game Capture Neo ed effetti voce e video con NVIDIA Broadcast.",
        segnaposto: "Impostazioni grafiche, periferiche di volo (HOTAS, pedaliere…), uso dei due monitor…" }
    ]
  },

  /* ---------------- DOWNLOAD LEGIO TACTICAL (box nella pagina Org: futurgamer.it/org.html#scarica-legio-tactical) ---------------- */
  legioTactical: {
    download: "https://github.com/pesol2013/legio-tactical-releases/releases/latest",
    etichetta: "Alpha · PC Windows e Android",
    testo: "L'app per Star Citizen ideata e sviluppata da FuturGamerOfficial: traduzione italiana, hangar, missioni, overlay, Fenice e molto altro.",
    avviso: "Per usare Legio Tactical serve l'approvazione: entra nel Discord della org Legio Stellaris e chiedi l'accesso a",
    contatti: ["pesol2013 (FuturGamerOfficial)", "MalcomTTV", "topogigio"],
    discord: "https://discord.gg/H85rakd9sg",
    disclaimer: "App fan non ufficiale, non affiliata a Cloud Imperium Games o Roberts Space Industries. Star Citizen® è un marchio di Cloud Imperium Games."
  },

  /* ---------------- PROGETTI FUTURI ---------------- */
  progetti: [
    { titolo: "Legio Tactical", icona: "🛡️", stato: "Alpha · PC e Android",
      testo: "L'app per Star Citizen ideata e sviluppata da me per la org Legio Stellaris. Per usarla serve il consenso: chiedilo nel Discord della org.",
      link: "org.html#scarica-legio-tactical" },
    { titolo: "Community Star Citizen", icona: "🌌", stato: "Attivo", testo: "Entra nell'universo di Star Citizen con FuturGamerOfficial: live su Twitch, missioni insieme, la community e Legio Tactical, l'app ideata e sviluppata da me.", link: "community-star-citizen.html" },
    { titolo: "Nuovi contenuti", icona: "🎬", stato: "In arrivo", testo: "", segnaposto: "Nuovi format, rubriche, video, clip.", link: "" },
    { titolo: "Nuovi giochi", icona: "🕹️", stato: "In valutazione", testo: "", segnaposto: "Quali giochi vorresti portare in live?", link: "" },
    { titolo: "Progetti di streaming", icona: "📺", stato: "In arrivo", testo: "", segnaposto: "Eventi, collaborazioni, maratone, obiettivi del canale.", link: "" }
  ],

  /* ---------------- COMMUNITY STAR CITIZEN (pagina community-star-citizen.html) ---------------- */
  communityStarCitizen: {
    testo: "# 🚀 BENVENUTO NELL'UNIVERSO DI FUTURGAMEROFFICIAL!\n\n**Non limitarti a giocare. Vivi l'avventura insieme a noi!**\n\nSe ami i videogiochi, la fantascienza, le grandi battaglie spaziali e le community dove ogni giocatore può fare la differenza, sei nel posto giusto!\n\nSono **FuturGamerOfficial**, conosciuto anche come **Pesol2013**, e ti do il benvenuto nel mio mondo.\n\nIl nostro universo principale è **STAR CITIZEN**: un'avventura spaziale in continua evoluzione, dove esplorazione, combattimenti, commercio, missioni e collaborazione trasformano ogni sessione in una nuova storia.\n\nMa non voglio che tu sia soltanto uno spettatore: voglio averti con noi!\n\n## 🌌 ENTRA NELL'UNIVERSO DI STAR CITIZEN\n\nUnisciti alla community, conosci altri piloti, partecipa alle missioni e vivi insieme a noi le avventure nello spazio.\n\nChe tu sia un veterano o un nuovo comandante, troverai sempre un posto per iniziare la tua avventura.\n\n## 🎮 SEGUI LE MIE LIVE!\n\nVieni a trovarmi su Twitch e partecipa alle dirette!\n\nPotrai seguire le nostre avventure su Star Citizen, scoprire nuovi aggiornamenti, assistere alle missioni e conoscere la community.\n\nNon essere soltanto uno spettatore: entra in chat, fatti conoscere e diventa parte del nostro equipaggio!\n\n## ⚙️ SCOPRI LEGIO TACTICAL\n\nNon è soltanto un'app: è uno strumento pensato per portare l'organizzazione di Star Citizen a un livello superiore.\n\n**Legio Tactical**, ideata e sviluppata da me, FuturGamerOfficial (Pesol2013), mette a disposizione:\n\n🇮🇹 Traduzione italiana di Star Citizen.\n🚀 Hangar personale e gestione delle navi.\n🗺️ Organizzazione delle missioni e degli equipaggi.\n🖥️ Overlay utilizzabile durante il gioco.\n📐 Blueprint integrati nelle missioni.\n🔥 Fenice, assistente AI interno.\n📡 Radio, chat e comunicazioni della community.\n🎁 Eventi, carte collezionabili e ricompense.\n\nDisponibile per **Windows** e **Android**.\n\nScarica Legio Tactical e preparati alla prossima missione!\n\n## 🤝 NON RESTARE FUORI!\n\nUna community cresce grazie alle persone che ne fanno parte.\n\nIscriviti, partecipa, condividi le tue idee e aiutaci a costruire qualcosa di speciale.\n\nSeguici, entra nelle nostre community e diventa protagonista delle prossime avventure!",
    canali: [
      { nome: "Twitch", url: "https://www.twitch.tv/futurgamerofficial/", social: "twitch" },
      { nome: "TikTok", url: "https://www.tiktok.com/@futurgamerofficial", social: "tiktok" },
      { nome: "Discord", url: "https://discord.gg/H85rakd9sg", social: "discordOrg" },
      { nome: "Scarica Legio Tactical", url: "https://github.com/pesol2013/legio-tactical-releases/releases/latest", social: "" }
    ],
    chiusura: "## 🔥 FUTURGAMEROFFICIAL — STA PER RITORNARE!\n\nIl gioco è solo l'inizio. La community è ciò che rende ogni avventura indimenticabile.\n\n**Ci vediamo nello spazio, piloti! 🚀**"
  },

  /* ---------------- NOTE LEGALI ----------------
     In Germania molti siti personali devono avere un "Impressum".
     Scrivi qui i dati SOLO se e quando decidi di pubblicarli. */
  noteLegali: {
    impressum: "",
    contatto: ""
  }
};

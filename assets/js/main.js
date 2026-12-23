/* FuturGamerOfficial — logica del sito (non serve modificarlo per aggiornare i contenuti: usa content.js) */
(function () {
  "use strict";
  var S = window.SITE || {};

  /* ---------- utilità ---------- */
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function paragrafi(t) {
    return String(t).split(/\n\s*\n/).map(function (p) { return "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>"; }).join("");
  }
  /* testo con  # Titolo,  ## Sottotitolo  e  **grassetto** */
  function testoFormattato(t) {
    return String(t).split(/\n\s*\n/).map(function (b) {
      var x = esc(b.trim()).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
      if (/^## /.test(x)) return '<h3 class="storia-h3">' + x.slice(3) + "</h3>";
      if (/^# /.test(x)) return '<h2 class="storia-h2">' + x.slice(2) + "</h2>";
      return "<p>" + x + "</p>";
    }).join("");
  }
  function testoOSegnaposto(testo, segnaposto) {
    if (testo && String(testo).trim()) return paragrafi(testo);
    return '<div class="segnaposto">' + esc(segnaposto || "Contenuto in arrivo.") + "</div>";
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function sicuro(url) { return /^(https?:\/\/|assets\/|\.\/|\/|[\w-]+\.html(#[\w-]*)?$)/.test(url || "") ? url : ""; }
  function esterno(url) { return /^https?:\/\//.test(url || ""); }
  function attrLink(url) { return esterno(url) ? ' target="_blank" rel="noopener noreferrer"' : ""; }

  var MESI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
  var GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function dataLeggibile(iso) {
    var d = new Date(iso + "T12:00:00");
    if (isNaN(d)) return iso;
    return d.getDate() + " " + MESI[d.getMonth()] + " " + d.getFullYear();
  }

  /* ---------- icone social (forme semplici, Simple Icons CC0) ---------- */
  var ICONE = {
    twitch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
  };
  ICONE.discordOrg = ICONE.discord;

  function bottoneSocial(chiave, extraClasse, testo) {
    var s = (S.social || {})[chiave];
    if (!s) return "";
    if (!s.url) {
      return '<span class="btn btn-social btn-' + chiave + ' disattivato ' + (extraClasse || "") + '" aria-disabled="true">' +
        ICONE[chiave] + "<span>" + esc(s.nome) + " · in arrivo</span></span>";
    }
    return '<a class="btn btn-social btn-' + chiave + " " + (extraClasse || "") + '" href="' + esc(s.url) +
      '" target="_blank" rel="noopener noreferrer">' + ICONE[chiave] + "<span>" + esc(testo || s.azione || s.nome) +
      '</span><span class="sr-only"> (si apre in una nuova scheda)</span></a>';
  }
  function bottoniSocialPrincipali() {
    return '<div class="gruppo-btn">' + bottoneSocial("twitch") + bottoneSocial("tiktok") + bottoneSocial("discord") + bottoneSocial("discordOrg") + "</div>";
  }

  /* ---------- menu ---------- */
  var MENU = [
    ["index.html", "Home"],
    ["storia.html", "La mia storia"],
    ["giochi.html", "Giochi"],
    ["org.html", "Org Star Citizen"],
    ["live.html", "Live"],
    ["video.html", "Video"],
    ["archivio.html", "Archivio"],
    ["community.html", "Community"],
    ["setup.html", "My Gaming Setup"],
    ["progetti.html", "Progetti"]
  ];
  var pagina = document.body.getAttribute("data-pagina") || "index.html";

  function logoMenu() {
    var L = S.logo || {};
    return '<img class="brand-logo" src="' + esc(L.menu) + '" alt="' + esc(L.testoAlternativo || S.nome) +
      '" width="42" height="42" decoding="async" data-segnaposto="menu" hidden>' +
      '<span class="brand-logo-segnaposto" aria-hidden="true">FG</span>';
  }

  /* ---------- LINGUE (traduzione automatica Google, caricata solo se scegli un'altra lingua) ---------- */
  var LINGUE = [
    ["it", "IT", "Italiano"],
    ["de", "DE", "Deutsch"],
    ["en", "EN", "English"],
    ["fr", "FR", "Français"]
  ];
  function linguaAttuale() {
    var c = document.cookie.match(/(?:^|;\s*)googtrans=\/it\/([a-z-]+)/i);
    return c && c[1] !== "it" ? c[1] : "it";
  }
  function scriviCookieLingua(val) {
    var scade = val ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    var v = "googtrans=" + (val || "") + "; path=/" + scade;
    document.cookie = v;
    var h = location.hostname.replace(/^www\./, "");
    if (h.indexOf(".") > 0) document.cookie = v + "; domain=." + h;
  }
  function scegliLingua(l) {
    if (l === linguaAttuale()) return;
    scriviCookieLingua(l === "it" ? "" : "/it/" + l);
    location.reload();
  }
  function caricaTraduttore() {
    if (linguaAttuale() === "it" || window.__traduttore) return;
    window.__traduttore = true;
    var d = document.createElement("div"); d.id = "google_translate_element"; d.hidden = true; document.body.appendChild(d);
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({ pageLanguage: "it", autoDisplay: false }, "google_translate_element");
    };
    var s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true; document.body.appendChild(s);
  }
  function bandierine() {
    var att = linguaAttuale();
    return '<label class="lingue" translate="no"><span class="sr-only">Lingua del sito</span><span class="lingue-globo" aria-hidden="true">🌐</span>' +
      '<select class="lingua-scelta" aria-label="Lingua del sito">' + LINGUE.map(function (x) {
        return '<option value="' + x[0] + '"' + (x[0] === att ? " selected" : "") + ' title="' + x[2] + '">' + x[1] + "</option>";
      }).join("") + "</select></label>";
  }

  function header() {
    var el = $("#site-header");
    if (!el) return;
    el.className = "site-header";
    el.innerHTML =
      '<div class="contenitore header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + esc(S.nome) + ' – Home">' + logoMenu() +
          '<span class="brand-nome" translate="no">Futur<b>Gamer</b>Official</span></a>' +
        '<a class="live-badge" href="live.html">LIVE</a>' +
        bandierine() +
        '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-principale"><span class="barre" aria-hidden="true"></span><span class="sr-only">Apri il menu</span></button>' +
        '<nav class="nav-principale" id="nav-principale" aria-label="Menu principale"><ul>' +
          MENU.map(function (m) {
            return '<li><a href="' + m[0] + '"' + (m[0] === pagina ? ' aria-current="page"' : "") + ">" + m[1] + "</a></li>";
          }).join("") +
        "</ul></nav>" +
      "</div>";

    var sel = $(".lingua-scelta", el); if (sel) sel.addEventListener("change", function () { scegliLingua(sel.value); });
    caricaTraduttore();
    var btn = $(".menu-toggle", el), nav = $("#nav-principale", el);
    btn.addEventListener("click", function () {
      var aperto = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!aperto));
      nav.classList.toggle("aperto", !aperto);
      $(".sr-only", btn).textContent = aperto ? "Apri il menu" : "Chiudi il menu";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("aperto")) { btn.click(); btn.focus(); }
    });
  }

  function footer() {
    var el = $("#site-footer");
    if (!el) return;
    el.className = "site-footer";
    var anno = new Date().getFullYear();
    el.innerHTML =
      '<div class="contenitore">' +
        '<div class="footer-grid">' +
          "<div><p class=\"brand-nome\" style=\"font-size:1.3rem;margin-bottom:.3rem\">Futur<b>Gamer</b>Official</p>" +
            '<p class="footer-motto">' + esc(S.motto) + "</p>" +
            '<p style="color:var(--testo-2);font-size:.95rem">' + esc(S.descrizioneBreve) + "</p>" +
            '<div class="social-icone">' + ["twitch", "tiktok", "discord", "discordOrg"].map(function (k) {
              var s = S.social[k];
              if (!s || !s.url) return "";
              return '<a class="btn-' + k + '" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.nome) + ' (nuova scheda)">' + ICONE[k] + "</a>";
            }).join("") + "</div></div>" +
          '<nav aria-label="Pagine"><h2>Pagine</h2><ul>' + MENU.map(function (m) { return '<li><a href="' + m[0] + '">' + m[1] + "</a></li>"; }).join("") + "</ul></nav>" +
          '<div><h2>Seguimi</h2><ul>' + ["twitch", "tiktok", "discord", "discordOrg"].map(function (k) {
              var s = S.social[k];
              if (!s) return "";
              return s.url ? '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.nome) + "</a></li>" : '<li style="color:var(--argento-scuro)">' + esc(s.nome) + " · in arrivo</li>";
            }).join("") + '<li><a href="note-legali.html">Note legali e privacy</a></li></ul></div>' +
        "</div>" +
        '<div class="footer-basso"><span>© ' + anno + " " + esc(S.nome) + "</span><span>Sito non ufficiale dei giochi citati: tutti i marchi appartengono ai rispettivi proprietari.</span></div>" +
      "</div>";
  }

  /* logo: se il file non esiste ancora resta lo spazio riservato */
  function gestisciLoghi() {
    $$("img[data-segnaposto]").forEach(function (img) {
      function ok() { img.hidden = false; if (img.nextElementSibling) img.nextElementSibling.hidden = true; }
      if (img.complete && img.naturalWidth) ok();
      else img.addEventListener("load", ok);
    });
  }

  /* ---------- HOME ---------- */
  function mostraTrailerLive() {
    var sez = $("#live-trailer"), L = S.live || {};
    if (!sez) return;
    if (!sicuro(L.trailer)) { sez.hidden = true; return; }
    $("#live-trailer-titolo").textContent = L.titoloTrailer || "Trailer";
    $("#live-trailer-box").innerHTML = '<video src="' + esc(L.trailer) + (sicuro(L.copertinaTrailer) ? '" poster="' + esc(L.copertinaTrailer) : '#t=0.1') + '" controls playsinline preload="metadata" aria-label="' + esc(L.titoloTrailer) + '"></video>';
  }
  function renderHome() {
    var el = $("#hero-home");
    if (!el) return;
    var L = S.logo || {}, H = S.home || {};
    el.innerHTML =
      '<div class="contenitore hero-entra">' +
        '<div class="hero-logo-spazio">' +
          '<img class="hero-logo" src="' + esc(L.home) + '" alt="' + esc(L.testoAlternativo || S.nome) + '" width="340" height="340" fetchpriority="high" data-segnaposto="home" hidden>' +
          '<div class="logo-segnaposto" role="img" aria-label="Spazio riservato al logo"><div><strong>FG</strong><br><small>Spazio logo</small></div></div>' +
        "</div>" +
        '<h1 class="hero-nome">' + esc(S.nome) + "</h1>" +
        '<p class="motto">' + esc(S.motto) + "</p>" +
        (H.sottotitolo ? '<p class="hero-sottotitolo">' + esc(H.sottotitolo) + "</p>" : "") +
        bottoniSocialPrincipali() +
        (S.legioTactical && sicuro(S.legioTactical.download) ? '<div class="hero-download"><a class="btn btn-primario btn-download-lt" href="org.html#scarica-legio-tactical">⬇️ <span>Scarica Legio Tactical · PC e Android</span></a><p class="hero-download-nota">🔒 Per usarla serve il consenso dal Discord della org</p></div>' : "") +
      "</div>" +
      '<a class="scorri" href="#presentazione">Scopri</a>';

    var vr = $("#video-ritorno");
    if (vr) {
      if (sicuro(H.videoRitorno)) {
        $("#video-ritorno-titolo").textContent = H.titoloVideo || "Il ritorno";
        $("#video-ritorno-box").innerHTML = '<video src="' + esc(H.videoRitorno) + (sicuro(H.copertinaRitorno) ? '" poster="' + esc(H.copertinaRitorno) : '#t=0.1') + '" controls playsinline preload="metadata" aria-label="' + esc(H.titoloVideo) + '"></video>';
      } else vr.hidden = true;
    }
    var v2 = $("#video-secondo");
    if (v2) {
      if (sicuro(H.videoSecondo)) {
        $("#video-secondo-titolo").textContent = H.titoloVideoSecondo || "Video";
        $("#video-secondo-box").innerHTML = '<video src="' + esc(H.videoSecondo) + (sicuro(H.copertinaSecondo) ? '" poster="' + esc(H.copertinaSecondo) : '#t=0.1') + '" controls playsinline preload="metadata" aria-label="' + esc(H.titoloVideoSecondo) + '"></video>';
      } else v2.hidden = true;
    }
    var pres = $("#presentazione-testo");
    if (pres) pres.innerHTML = "<h2>" + esc(H.titoloPresentazione) + "</h2>" + paragrafi(H.presentazione || "");
  }

  function renderProssimeLive() {
    var el = $("#prossime-live");
    if (!el) return;
    var oggi = new Date(); oggi.setHours(0, 0, 0, 0);
    var lista = (S.prossimeLive || []).filter(function (l) {
      var d = new Date(l.data + "T23:59:59"); return !isNaN(d) && d >= oggi;
    }).sort(function (a, b) { return (a.data + a.ora).localeCompare(b.data + b.ora); });
    var max = parseInt(el.getAttribute("data-max") || "99", 10);
    lista = lista.slice(0, max);

    if (!lista.length) {
      el.innerHTML = '<div class="card annuncio-vuoto rivela"><p class="grande">' + esc(S.motto) + "</p><p>" + esc(S.testoNessunaLive) +
        '</p><div class="gruppo-btn" style="justify-content:center">' + bottoneSocial("twitch") + bottoneSocial("discord") + "</div></div>";
      return;
    }
    el.innerHTML = '<div class="lista-live">' + lista.map(function (l) {
      var d = new Date(l.data + "T12:00:00");
      return '<article class="card live-item rivela">' +
        '<div class="live-data" aria-hidden="true"><div class="giorno">' + d.getDate() + '</div><div class="mese">' + MESI[d.getMonth()] + "</div></div>" +
        '<div class="live-info"><h3>' + esc(l.titolo || l.gioco) + "</h3><p><time datetime=\"" + esc(l.data + "T" + (l.ora || "00:00")) + "\">" +
          GIORNI[d.getDay()] + " " + dataLeggibile(l.data) + (l.ora ? " · ore " + esc(l.ora) : "") + "</time>" +
          (l.gioco && l.titolo ? " · " + esc(l.gioco) : "") + (l.note ? " — " + esc(l.note) : "") + "</p></div>" +
        bottoneSocial("twitch") + "</article>";
    }).join("") + "</div>";
  }

  function renderOrari() {
    var el = $("#orari-abituali");
    if (!el) return;
    var o = S.orariAbituali || [];
    if (!o.length) { el.innerHTML = '<div class="segnaposto">Giorni e orari abituali delle live (es. "Venerdì 21:00 – Star Citizen"). Aggiungili in content.js → orariAbituali.</div>'; return; }
    el.innerHTML = '<div class="griglia">' + o.map(function (x) {
      return '<div class="card rivela"><h3>' + esc(x.giorno) + '</h3><p style="font-size:1.2rem;color:#fff;margin:0">' + esc(x.ora) + '</p><p style="color:var(--testo-2)">' + esc(x.contenuto) + "</p></div>";
    }).join("") + "</div>";
  }

  /* ---------- GIOCHI ---------- */
  function cardGioco(g) {
    var img = sicuro(g.immagine);
    return '<article class="card gioco rivela" style="--c:' + esc(g.colore || "#7b2ff7") + '">' +
      '<div class="gioco-copertina">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(g.nome) + '" loading="lazy" decoding="async"' + (g.posizione ? ' style="object-position:' + esc(g.posizione) + '"' : "") + (g.crediti ? ' title="' + esc(g.crediti) + '"' : "") + ">" + (g.crediti ? '<span class="crediti-copertina">' + esc(g.crediti) + "</span>" : "") : '<span class="grande-icona" aria-hidden="true">' + esc(g.icona || "🎮") + "</span>") + "</div>" +
      '<div class="gioco-corpo"><span class="gioco-genere">' + esc(g.genere) + "</span><h3>" + esc(g.nome) + "</h3>" +
        testoOSegnaposto(g.descrizione, g.segnaposto) +
        ((g.link || []).length ? '<div class="gruppo-btn">' + g.link.map(function (l) {
          return '<a class="btn btn-contorno" href="' + esc(sicuro(l.url)) + '"' + attrLink(l.url) + ">" + esc(l.testo) + (esterno(l.url) ? ' ↗<span class="sr-only"> – ' + esc(g.nome) + " (nuova scheda)</span>" : " →") + "</a>";
        }).join("") + "</div>" : "") +
      "</div></article>";
  }
  function renderGiochi() {
    var el = $("#lista-giochi");
    if (!el) return;
    var lista = S.giochi || [];
    var max = parseInt(el.getAttribute("data-max") || "99", 10);
    var html = lista.slice(0, max).map(cardGioco).join("");
    if (el.hasAttribute("data-con-nuovo")) {
      html += '<article class="card gioco-nuovo rivela"><div><span class="icona" aria-hidden="true">➕</span><h3>Altri giochi in arrivo</h3>' +
        '<p style="color:var(--testo-2)">Spazio pronto per nuovi giochi: si aggiungono da <code>content.js</code> → <code>giochi</code>.</p></div></article>';
    }
    el.innerHTML = html;
  }

  /* ---------- LIVE: player con consenso ---------- */
  function parentTwitch() {
    var p = ["futurgamer.it", "www.futurgamer.it", "pesol2013.github.io"];
    if (location.hostname && p.indexOf(location.hostname) < 0) p.push(location.hostname);
    return p.map(function (h) { return "parent=" + encodeURIComponent(h); }).join("&");
  }
  function renderPlayer() {
    $$("[data-twitch]").forEach(function (box) {
      var tipo = box.getAttribute("data-twitch"); // "player" | "chat"
      var canale = encodeURIComponent(S.twitchCanale || "");
      var src = tipo === "chat"
        ? "https://www.twitch.tv/embed/" + canale + "/chat?darkpopout&" + parentTwitch()
        : "https://player.twitch.tv/?channel=" + canale + "&" + parentTwitch() + "&muted=false&autoplay=true";
      box.innerHTML = '<div class="embed-consenso"><div>' +
        '<button class="btn btn-primario" type="button">' + ICONE.twitch + "<span>" + (tipo === "chat" ? "Carica la chat di Twitch" : "Carica il player di Twitch") + "</span></button>" +
        "<p>Il contenuto viene caricato da Twitch (Amazon) solo dopo il tuo clic: Twitch può usare cookie e ricevere il tuo indirizzo IP.</p>" +
        "</div></div>";
      $("button", box).addEventListener("click", function () {
        box.innerHTML = '<iframe src="' + src + '" title="' + (tipo === "chat" ? "Chat Twitch" : "Player Twitch") + " di " + esc(S.nome) + '" allowfullscreen allow="autoplay; fullscreen"></iframe>';
      });
    });
  }

  function controllaLive() {
    if (!S.indicatoreLive || !S.twitchCanale || !window.fetch) return;
    var stato = $$(".stato-live");
    fetch("https://decapi.me/twitch/uptime/" + encodeURIComponent(S.twitchCanale), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (t) {
        var live = t && !/offline|error|not found|invalid/i.test(t);
        document.body.classList.toggle("is-live", !!live);
        stato.forEach(function (s) {
          s.classList.toggle("on", !!live);
          $(".testo", s).textContent = live ? "IN DIRETTA ORA" : "Offline in questo momento";
        });
      })
      .catch(function () {
        stato.forEach(function (s) { $(".testo", s).textContent = "Stato della live non disponibile"; });
      });
  }

  function renderTestiSemplici() {
    var mappa = {
      "#live-presentazione": [S.live && S.live.presentazione, S.live && S.live.segnaposto],
      "#community-presentazione": [S.community && S.community.presentazione, S.community && S.community.segnaposto],
    };
    var si = $("#storia-intro");
    if (si) {
      var st = S.storia && S.storia.introduzione;
      si.innerHTML = st && String(st).trim() ? testoFormattato(st) : testoOSegnaposto("", "La tua storia.");
      var don = S.donazioni || {};
      if (sicuro(don.url)) si.innerHTML += '<p><a class="btn btn-primario" href="' + esc(don.url) + '"' + attrLink(don.url) + ">❤️ <span>" + esc(don.testo || "Sostienimi") + "</span></a></p>";
    }
    Object.keys(mappa).forEach(function (sel) {
      var el = $(sel); if (el) el.innerHTML = testoOSegnaposto(mappa[sel][0], mappa[sel][1]);
    });
    var cp = $("#community-presentazione");
    if (cp && S.community && S.community.presentazione && String(S.community.presentazione).trim()) {
      var can = ((S.communityStarCitizen || {}).canali || []).filter(function (x) { return sicuro(x.url); });
      cp.innerHTML = '<div class="card storia-testo">' + testoFormattato(S.community.presentazione) + "</div>" +
        (can.length ? '<div class="card storia-testo" style="margin-top:1.4rem"><h2 class="storia-h2">🌐 DOVE TROVARMI</h2><div class="gruppo-btn">' + can.map(function (x) {
          var ic = x.social ? ICONE[x.social === "discordOrg" ? "discord" : x.social] || "" : "⬇️ ";
          return '<a class="' + (x.social ? "btn btn-social btn-" + x.social : "btn btn-primario") + '" href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + ic + "<span>" + esc(x.nome) + '</span><span class="sr-only"> (nuova scheda)</span></a>';
        }).join("") + "</div></div>" : "");
    }
    var inv = $("#community-invito"); if (inv && S.community) inv.textContent = S.community.invito;
    $$("[data-social-principali]").forEach(function (el) { el.innerHTML = bottoniSocialPrincipali(); });
    $$("[data-social]").forEach(function (el) { el.innerHTML = bottoneSocial(el.getAttribute("data-social"), "", el.getAttribute("data-testo")); });
    $$("[data-motto]").forEach(function (el) { el.textContent = S.motto; });
  }

  /* ---------- STORIA ---------- */
  function renderStoria() {
    var el = $("#timeline-storia");
    if (!el) return;
    el.innerHTML = ((S.storia || {}).capitoli || []).filter(function (c) { return c.testo && String(c.testo).trim(); }).map(function (c, i) {
      return '<section class="capitolo rivela"><div class="capitolo-nodo" aria-hidden="true">' + esc(c.icona) + "</div>" +
        '<div class="card"><p class="numero">Capitolo ' + (i + 1) + "</p><h2>" + esc(c.titolo) + "</h2>" + testoOSegnaposto(c.testo, c.segnaposto) + "</div></section>";
    }).join("");
  }

  /* ---------- VIDEO ---------- */
  function embedVideo(v) {
    var id = String(v.id || "");
    if (v.tipo === "youtube") {
      return '<div class="embed-16-9" data-src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1" data-fonte="YouTube (Google)"></div>';
    }
    if (v.tipo === "tiktok") {
      return '<div class="embed-verticale" data-src="https://www.tiktok.com/embed/v2/' + encodeURIComponent(id) + '" data-fonte="TikTok"></div>';
    }
    if (v.tipo === "file" && sicuro(id)) {
      return '<div class="embed-16-9"><video src="' + esc(id) + (sicuro(v.copertina) ? '" poster="' + esc(v.copertina) : '#t=0.1') + '" controls playsinline preload="metadata"></video></div>';
    }
    return "";
  }
  function renderVideo() {
    var el = $("#lista-video");
    if (!el) return;
    var lista = S.video || [];
    var categorie = [["tutti", "Tutti"], ["trailer", "Trailer"], ["promo", "Promo"], ["clip", "Clip"]];
    var filtri = $("#filtri-video");

    function disegna(cat) {
      var scelti = lista.filter(function (v) { return cat === "tutti" || v.categoria === cat; });
      if (!scelti.length) {
        el.innerHTML = '<div class="griglia">' + ["trailer", "promo", "clip"].filter(function (c) { return cat === "tutti" || c === cat; }).map(function (c) {
          var nomi = { trailer: ["🎬", "Trailer del ritorno"], promo: ["📣", "Video promo"], clip: ["⚡", "Clip migliori delle live"] };
          return '<div class="card rivela visibile"><div class="slot-video"><div><span class="icona-grande" aria-hidden="true">' + nomi[c][0] + "</span>Spazio per " + nomi[c][1].toLowerCase() +
            "</div></div><h3>" + nomi[c][1] + '</h3><p style="color:var(--testo-2)">In arrivo. Si aggiunge da <code>content.js</code> → <code>video</code> (TikTok o file mp4).</p></div>';
        }).join("") + "</div>";
        return;
      }
      el.innerHTML = '<div class="griglia">' + scelti.map(function (v) {
        return '<article class="card video-card rivela visibile">' + embedVideo(v) + '<div class="didascalia"><span class="etichetta">' + esc(v.categoria || "video") + "</span><h3 style=\"margin-top:.5rem\">" + esc(v.titolo) + "</h3></div></article>";
      }).join("") + "</div>";
      $$("[data-src]", el).forEach(function (box) {
        box.innerHTML = '<div class="embed-consenso"><div><button class="btn btn-primario" type="button">' + ICONE.play + "<span>Guarda il video</span></button><p>Il video viene caricato da " + esc(box.getAttribute("data-fonte")) + " solo dopo il clic.</p></div></div>";
        $("button", box).addEventListener("click", function () {
          box.innerHTML = '<iframe src="' + esc(box.getAttribute("data-src")) + '" title="Video" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
        });
      });
    }
    if (filtri) {
      filtri.innerHTML = categorie.map(function (c, i) { return '<button type="button" data-cat="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + c[1] + "</button>"; }).join("");
      filtri.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        $$("button", filtri).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        disegna(b.getAttribute("data-cat"));
      });
    }
    disegna("tutti");
  }

  /* ---------- COMMUNITY: annunci ---------- */
  function renderAnnunci() {
    var el = $("#lista-annunci");
    if (!el) return;
    var a = (S.annunci || []).slice().sort(function (x, y) { return String(y.data).localeCompare(String(x.data)); });
    if (!a.length) { el.innerHTML = '<div class="segnaposto">Nessun annuncio per ora. Si aggiungono da content.js → annunci.</div>'; return; }
    el.innerHTML = '<div class="griglia">' + a.map(function (x) {
      return '<article class="card annuncio rivela">' + (x.data ? '<time datetime="' + esc(x.data) + '">' + dataLeggibile(x.data) + "</time>" : '<span class="etichetta">Novità</span>') +
        "<h3>" + esc(x.titolo) + "</h3>" + paragrafi(x.testo || "") + "</article>";
    }).join("") + "</div>";
  }

  /* ---------- SETUP ---------- */
  /* ---------- disegni originali dei componenti (quando non c'è una foto vera) ---------- */
  var DISEGNI = {
    cpu: '<rect x="38" y="18" width="44" height="44" rx="4"/><rect x="48" y="28" width="24" height="24" rx="2"/><path d="M44 12v6M52 12v6M60 12v6M68 12v6M76 12v6M44 62v6M52 62v6M60 62v6M68 62v6M76 62v6M32 24h6M32 32h6M32 40h6M32 48h6M32 56h6M82 24h6M82 32h6M82 40h6M82 48h6M82 56h6"/>',
    gpu: '<rect x="14" y="22" width="92" height="34" rx="5"/><circle cx="40" cy="39" r="12"/><circle cx="80" cy="39" r="12"/><path d="M40 27v24M28 39h24M80 27v24M68 39h24M20 56v6h40v-6"/>',
    mobo: '<rect x="22" y="10" width="76" height="60" rx="4"/><rect x="32" y="20" width="20" height="20" rx="2"/><path d="M62 18v26M68 18v26M74 18v26M80 18v26"/><rect x="30" y="50" width="56" height="5" rx="1"/><rect x="30" y="60" width="56" height="5" rx="1"/>',
    ram: '<rect x="12" y="26" width="96" height="26" rx="3"/><path d="M22 32h12v12H22zM40 32h12v12H40zM68 32h12v12H68zM86 32h12v12H86zM58 52v-6M18 52v6M26 52v6M34 52v6M42 52v6M74 52v6M82 52v6M90 52v6M98 52v6"/>',
    ssd: '<rect x="14" y="30" width="92" height="20" rx="3"/><path d="M20 36h20v8H20zM46 36h16v8H46zM68 36h16v8H68zM100 33v14"/><circle cx="92" cy="40" r="2"/>',
    os: '<rect x="30" y="14" width="27" height="25"/><rect x="63" y="14" width="27" height="25"/><rect x="30" y="45" width="27" height="25"/><rect x="63" y="45" width="27" height="25"/>',
    psu: '<rect x="22" y="16" width="76" height="50" rx="4"/><circle cx="60" cy="41" r="18"/><path d="M60 23v36M42 41h36M47 28l26 26M73 28L47 54"/><path d="M90 22l-4 8h6l-4 8" stroke-width="2.5"/>',
    monitor: '<rect x="16" y="10" width="88" height="50" rx="4"/><path d="M52 60l-4 10h24l-4-10M40 70h40"/><path d="M26 48l14-14 10 8 16-18 14 12" opacity=".7"/>',
    mouse: '<path d="M60 10c-15 0-24 12-24 28v12c0 12 10 22 24 22s24-10 24-22V38c0-16-9-28-24-28z"/><path d="M60 10v22M36 32h48"/><rect x="57" y="18" width="6" height="9" rx="3"/>',
    cuffie: '<path d="M30 50V40a30 30 0 0 1 60 0v10"/><rect x="22" y="46" width="16" height="24" rx="6"/><rect x="82" y="46" width="16" height="24" rx="6"/><path d="M30 70c0 4 6 6 14 6"/>',
    mic: '<rect x="48" y="8" width="24" height="40" rx="12"/><path d="M38 36a22 22 0 0 0 44 0M60 58v12M46 72h28M52 20h16M52 28h16M52 36h16"/>',
    webcam: '<circle cx="60" cy="34" r="22"/><circle cx="60" cy="34" r="10"/><circle cx="60" cy="34" r="3"/><path d="M48 62l-6 10h36l-6-10"/><circle cx="78" cy="18" r="2"/>',
    capture: '<rect x="20" y="24" width="80" height="32" rx="6"/><path d="M8 40h12M100 40h12"/><circle cx="84" cy="40" r="4"/><path d="M32 34l10 6-10 6z"/>',
    audio: '<path d="M14 40h8l6-16 8 32 8-40 8 48 8-36 8 24 8-12 8 8 6-8h12"/>',
    soundbar: '<rect x="10" y="30" width="100" height="20" rx="6"/><circle cx="26" cy="40" r="5"/><circle cx="94" cy="40" r="5"/><path d="M40 40h40" stroke-dasharray="2 4"/>',
    speaker: '<rect x="28" y="22" width="64" height="36" rx="18"/><circle cx="60" cy="40" r="10"/><circle cx="60" cy="40" r="3"/>',
    case: '<rect x="34" y="8" width="52" height="64" rx="4"/><rect x="40" y="14" width="40" height="40" rx="2"/><circle cx="60" cy="34" r="12"/><path d="M42 62h10M68 62h10"/>'
  };
  function tipoComponente(nome) {
    var n = (nome || "").toLowerCase();
    var mappa = [["processore","cpu"],["scheda video","gpu"],["scheda madre","mobo"],["ram","ram"],["archiviazione","ssd"],["sistema operativo","os"],
      ["alimentatore","psu"],["monitor","monitor"],["mouse","mouse"],["cuffie","cuffie"],["microfono","mic"],["webcam","webcam"],["acquisizione","capture"],["controller","capture"],
      ["soundbar","soundbar"],["speaker","speaker"],["case","case"],["raffreddamento","psu"]];
    for (var i = 0; i < mappa.length; i++) if (n.indexOf(mappa[i][0]) >= 0) return mappa[i][1];
    return "audio";
  }
  function disegnoComponente(c) {
    return '<div class="disegno-comp" aria-hidden="true"><svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      DISEGNI[tipoComponente(c.nome)] + "</svg></div>";
  }

  function renderSetup() {
    var el = $("#setup-categorie");
    if (!el) return;
    var SU = S.setup || {};
    var intro = $("#setup-intro"); if (intro) intro.textContent = SU.introduzione || "";

    var foto = $("#setup-foto");
    if (foto) foto.innerHTML = (SU.fotoPostazione || []).map(function (f) {
      var src = sicuro(f.foto);
      return '<figure class="rivela"><div class="foto-slot">' + (src ? '<img src="' + esc(src) + '" alt="' + esc(f.didascalia) + '" loading="lazy" decoding="async">' :
        '<div><span class="icona-grande" aria-hidden="true">📷</span>Spazio foto</div>') + "</div><figcaption>" + esc(f.didascalia) + "</figcaption></figure>";
    }).join("");

    el.innerHTML = (SU.categorie || []).map(function (cat) {
      return '<section class="categoria-setup"><h2><span aria-hidden="true">' + esc(cat.icona) + "</span>" + esc(cat.titolo) + '</h2><div class="griglia">' +
        cat.componenti.map(function (c) {
          var src = sicuro(c.foto);
          return '<article class="card componente rivela">' + (src ? '<img class="foto-comp" src="' + esc(src) + '" alt="' + esc(c.valore) + '" loading="lazy">' : (c.valore ? disegnoComponente(c) : "")) +
            '<span class="tipo">' + esc(c.nome) + "</span>" +
            '<span class="modello' + (c.valore ? "" : " vuoto") + '">' + esc(c.valore || "Da completare") + "</span>" +
            (c.dettaglio ? '<span class="dettaglio">' + esc(c.dettaglio) + "</span>" : "") + (c.crediti ? '<a class="crediti-foto" href="' + esc(sicuro(c.creditiLink) || "#") + '" target="_blank" rel="noopener">' + esc(c.crediti) + "</a>" : "") +
            (c.stato ? '<span><span class="etichetta attenzione">' + esc(c.stato) + "</span></span>" : "") + "</article>";
        }).join("") + "</div></section>";
    }).join("");

    var conf = $("#setup-config");
    if (conf) conf.innerHTML = (SU.configurazioni || []).map(function (c) {
      return '<article class="card rivela"><span class="icona" aria-hidden="true">' + esc(c.icona) + "</span><h3>" + esc(c.titolo) + "</h3>" + testoOSegnaposto(c.testo, c.segnaposto) + "</article>";
    }).join("");
  }

  /* ---------- PROGETTI ---------- */
  function renderProgetti() {
    var el = $("#lista-progetti");
    if (!el) return;
    var max = parseInt(el.getAttribute("data-max") || "99", 10);
    el.innerHTML = (S.progetti || []).slice(0, max).map(function (p) {
      return '<article class="card rivela"><span class="icona" aria-hidden="true">' + esc(p.icona) + '</span> <span class="etichetta">' + esc(p.stato) + "</span>" +
        '<h3 style="margin-top:.6rem">' + esc(p.titolo) + "</h3>" + testoOSegnaposto(p.testo, p.segnaposto) +
        (sicuro(p.link) ? '<a class="btn btn-contorno" href="' + esc(p.link) + '"' + attrLink(p.link) + ">Scopri di più " + (esterno(p.link) ? "↗" : "→") + "</a>" : "") + "</article>";
    }).join("");
  }

  /* ---------- COMMUNITY STAR CITIZEN ---------- */
  function renderCommunitySC() {
    var el = $("#community-sc-testo");
    var C = S.communityStarCitizen;
    if (!el || !C) return;
    el.innerHTML = testoFormattato(C.testo || "");
    var k = $("#community-sc-canali");
    if (k) k.innerHTML = '<h2 class="storia-h2">I NOSTRI CANALI</h2><div class="gruppo-btn">' + (C.canali || []).filter(function (x) { return sicuro(x.url); }).map(function (x) {
      var classe = x.social ? "btn btn-social btn-" + x.social : "btn btn-primario";
      var icona = x.social && ICONE[x.social === "discordOrg" ? "discord" : x.social] ? ICONE[x.social === "discordOrg" ? "discord" : x.social] : "⬇️ ";
      return '<a class="' + classe + '" href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + icona + "<span>" + esc(x.nome) + '</span><span class="sr-only"> (nuova scheda)</span></a>';
    }).join("") + "</div>";
    var f = $("#community-sc-fine");
    if (f) f.innerHTML = testoFormattato(C.chiusura || "");
  }

  /* ---------- DOWNLOAD LEGIO TACTICAL ---------- */
  function renderDownloadLT() {
    var L = S.legioTactical;
    if (!L || !sicuro(L.download)) return;
    $$("[data-download-lt]").forEach(function (el) {
      el.innerHTML =
        '<div class="download-lt card rivela' + (el.getAttribute("data-download-lt") === "compatto" ? " compatto" : "") + '">' +
          '<span class="etichetta">' + esc(L.etichetta) + "</span>" +
          '<h2 id="t-download-lt">🛡️ Scarica Legio Tactical</h2>' +
          "<p>" + esc(L.testo) + "</p>" +
          '<a class="btn btn-primario btn-download-lt" href="' + esc(L.download) + '" target="_blank" rel="noopener noreferrer">⬇️ <span>Scarica Legio Tactical (PC e Android)</span><span class="sr-only"> (GitHub, nuova scheda)</span></a>' +
          '<div class="avviso-consenso" role="note"><span class="avviso-icona" aria-hidden="true">🔒</span><div><p><strong>' + esc(L.avviso) + (L.contatti && L.contatti.length ? " " + L.contatti.map(function (n, i) { return (i === 0 ? "" : i === L.contatti.length - 1 ? " o " : ", ") + '<span class="nome-contatto" translate="no">' + esc(n) + "</span>"; }).join("") : "") + ".</strong></p>" +
            (sicuro(L.discord) ? '<a class="btn btn-social btn-discordOrg" href="' + esc(L.discord) + '" target="_blank" rel="noopener noreferrer">' + ICONE.discord + '<span>Entra nel Discord della org e chiedi l\'accesso</span><span class="sr-only"> (nuova scheda)</span></a>' : "") +
          "</div></div>" +
          '<p class="disclaimer-lt">' + esc(L.disclaimer) + "</p>" +
        "</div>";
    });
  }

  /* ---------- ORG STAR CITIZEN ---------- */
  function renderOrg() {
    var SC = S.starCitizen;
    if (!SC) return;
    var o = SC.org || {};
    $$("[data-org-nome]").forEach(function (el) { el.textContent = o.nome || ""; });
    var p = $("#org-presentazione");
    if (p) p.innerHTML = o.presentazione && String(o.presentazione).trim() ? '<div class="storia-testo">' + testoFormattato(o.presentazione) + "</div>" : testoOSegnaposto("", o.segnaposto);
    $$("[data-org-link]").forEach(function (el) {
      var h = "";
      if (sicuro(o.discord)) h += '<a class="btn btn-social btn-discordOrg" href="' + esc(o.discord) + '" target="_blank" rel="noopener noreferrer">' + ICONE.discord + "<span>Discord Org · Entra nella Legione</span>" + '<span class="sr-only"> (Discord, nuova scheda)</span></a>';
      h += sicuro(o.linkSito)
        ? '<a class="btn btn-primario" href="' + esc(o.linkSito) + '"' + attrLink(o.linkSito) + ">🛡️ <span>Sito della org " + esc(o.nome) + "</span>" + (esterno(o.linkSito) ? '<span class="sr-only"> (nuova scheda)</span>' : "") + "</a>"
        : '<span class="btn btn-contorno disattivato" aria-disabled="true">🛡️ <span>Sito della org · link in arrivo</span></span>';
      el.innerHTML = h;
    });
    $$("[data-referral]").forEach(function (el) {
      el.innerHTML = '<p>' + esc(SC.referralTesto) + "</p>" +
        '<div class="referral-codice"><span class="sr-only">Codice referral: </span><code>' + esc(SC.referralCodice) + '</code>' +
        '<button type="button" class="btn btn-contorno copia">Copia codice</button></div>' +
        '<div class="gruppo-btn"><a class="btn btn-primario" href="' + esc(SC.referralLink) + '" target="_blank" rel="noopener noreferrer">🚀 <span>Registrati con il mio referral</span><span class="sr-only"> (nuova scheda)</span></a></div>';
      var b = $(".copia", el);
      b.addEventListener("click", function () {
        var fatto = function () { b.textContent = "Copiato! ✓"; setTimeout(function () { b.textContent = "Copia codice"; }, 2000); };
        if (navigator.clipboard) navigator.clipboard.writeText(SC.referralCodice).then(fatto, function () {});
      });
    });
  }

  /* ---------- ARCHIVIO VIDEO (Twitch + TikTok, con ricerca) ---------- */
  function idDaLink(v) {
    var l = String(v.link || "");
    if (v.piattaforma === "twitch") { var t = l.match(/videos\/(\d+)/); if (t) return { tipo: "video", id: t[1] }; var c = l.match(/clip\/([\w-]+)|clips\.twitch\.tv\/([\w-]+)/); if (c) return { tipo: "clip", id: c[1] || c[2] }; }
    if (v.piattaforma === "tiktok") { var k = l.match(/video\/(\d+)/); if (k) return { tipo: "tiktok", id: k[1] }; }
    return null;
  }
  function srcEmbed(v) {
    var x = idDaLink(v); if (!x) return "";
    if (x.tipo === "video") return "https://player.twitch.tv/?video=" + x.id + "&" + parentTwitch() + "&autoplay=true";
    if (x.tipo === "clip") return "https://clips.twitch.tv/embed?clip=" + encodeURIComponent(x.id) + "&" + parentTwitch() + "&autoplay=true";
    return "https://www.tiktok.com/embed/v2/" + x.id;
  }
  function renderArchivio() {
    var el = $("#archivio-lista");
    if (!el) return;
    var manuali = (S.archivio || []).filter(function (v) { return v.link; });
    var auto = [];
    var stato = { piattaforma: "tutti", testo: "", gioco: "" };
    var cerca = $("#archivio-cerca"), selGioco = $("#archivio-gioco"), conta = $("#archivio-conta"), schede = $("#archivio-schede");

    function tutti() {
      var visti = {}, out = [];
      manuali.concat(auto).forEach(function (v) { var k = (idDaLink(v) || {}).id || v.link; if (!visti[k]) { visti[k] = 1; out.push(v); } });
      return out.sort(function (a, b) { return String(b.data || "").localeCompare(String(a.data || "")); });
    }
    function aggiornaGiochi() {
      var g = {}; tutti().forEach(function (v) { if (v.gioco) g[v.gioco] = 1; });
      (S.giochi || []).forEach(function (x) { g[x.nome] = 1; });
      var att = selGioco.value;
      selGioco.innerHTML = '<option value="">Tutti i giochi</option>' + Object.keys(g).sort().map(function (n) { return '<option' + (n === att ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("");
    }
    function card(v) {
      var tw = v.piattaforma === "twitch";
      var src = srcEmbed(v);
      return '<article class="card video-card archivio-card ' + (tw ? "is-twitch" : "is-tiktok") + '">' +
        '<div class="' + (tw ? "embed-16-9" : "embed-verticale") + ' archivio-media" data-embed="' + esc(src) + '" data-fonte="' + (tw ? "Twitch" : "TikTok") + '">' +
          '<div class="embed-consenso"><div><span class="archivio-icona" aria-hidden="true">' + ICONE[tw ? "twitch" : "tiktok"] + "</span>" +
          (src ? '<button class="btn btn-primario" type="button">' + ICONE.play + "<span>Guarda qui</span></button>" : "") + "</div></div></div>" +
        '<div class="didascalia"><span class="etichetta">' + (tw ? "Twitch" : "TikTok") + "</span>" + (v.gioco ? ' <span class="etichetta etichetta-gioco">' + esc(v.gioco) + "</span>" : "") +
          '<h3 style="margin:.55rem 0 .2rem">' + esc(v.titolo || "Video senza titolo") + "</h3>" +
          (v.data ? '<p class="archivio-data"><time datetime="' + esc(v.data) + '">' + dataLeggibile(v.data) + "</time></p>" : "") +
          (v.descrizione ? '<p style="color:var(--testo-2)">' + esc(v.descrizione) + "</p>" : "") +
          '<a class="link-esterno" href="' + esc(v.link) + '" target="_blank" rel="noopener noreferrer">Apri su ' + (tw ? "Twitch" : "TikTok") + ' ↗<span class="sr-only"> (nuova scheda)</span></a>' +
        "</div></article>";
    }
    function disegna() {
      var q = stato.testo.toLowerCase().trim();
      var lista = tutti().filter(function (v) {
        if (stato.piattaforma !== "tutti" && v.piattaforma !== stato.piattaforma) return false;
        if (stato.gioco && v.gioco !== stato.gioco) return false;
        if (q && (v.titolo + " " + (v.gioco || "") + " " + (v.descrizione || "")).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      conta.textContent = lista.length === 1 ? "1 video" : lista.length + " video";
      if (!lista.length) {
        var vuotoTot = !tutti().length;
        var p = stato.piattaforma;
        el.innerHTML = '<div class="card annuncio-vuoto"><p class="grande">' + (vuotoTot ? "L'archivio si sta preparando" : "Nessun video trovato") + "</p><p>" +
          (vuotoTot ? "Qui arriveranno tutte le dirette di Twitch e i video di TikTok da rivedere. Nel frattempo li trovi sui canali ufficiali:" : "Prova a cambiare parola o filtro.") +
          '</p><div class="gruppo-btn" style="justify-content:center">' + (p !== "tiktok" ? bottoneSocial("twitch") : "") + (p !== "twitch" ? bottoneSocial("tiktok") : "") + "</div></div>";
        return;
      }
      el.innerHTML = '<div class="griglia archivio-griglia">' + lista.map(card).join("") + "</div>";
      $$("[data-embed]", el).forEach(function (box) {
        var b = $("button", box); if (!b) return;
        b.addEventListener("click", function () {
          box.innerHTML = '<iframe src="' + esc(box.getAttribute("data-embed")) + '" title="Video ' + esc(box.getAttribute("data-fonte")) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
        });
      });
    }
    schede.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", schede).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      stato.piattaforma = b.getAttribute("data-p"); disegna();
    });
    cerca.addEventListener("input", function () { stato.testo = cerca.value; disegna(); });
    selGioco.addEventListener("change", function () { stato.gioco = selGioco.value; disegna(); });
    aggiornaGiochi(); disegna();

    /* ultime dirette registrate di Twitch, caricate da sole (servizio gratuito decapi.me) */
    if (S.archivioTwitchAutomatico && S.twitchCanale && window.fetch) {
      var fmt = encodeURIComponent("${title} :: ${url}");
      fetch("https://decapi.me/twitch/videos/" + encodeURIComponent(S.twitchCanale) + "?limit=50&video_format=" + fmt + "&separator=" + encodeURIComponent(" ## "), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.text() : ""; })
        .then(function (t) {
          if (!t || t.indexOf("twitch.tv/videos/") < 0) return;
          auto = t.split(" ## ").map(function (riga) {
            var p = riga.split(" :: ");
            return p.length >= 2 && /twitch\.tv\/videos\/\d+/.test(p[1]) ? { piattaforma: "twitch", titolo: p[0].trim(), link: p[1].trim(), gioco: "", data: "", descrizione: "Diretta registrata" } : null;
          }).filter(Boolean);
          aggiornaGiochi(); disegna();
        }).catch(function () {});
    }
  }

  /* ---------- NOTE LEGALI ---------- */
  function renderLegali() {
    var el = $("#impressum");
    if (!el) return;
    var N = S.noteLegali || {};
    el.innerHTML = testoOSegnaposto(N.impressum, "Dati dell'Impressum (nome e indirizzo per le comunicazioni). Da decidere insieme prima di inserirli.");
    var c = $("#contatto"); if (c) c.innerHTML = testoOSegnaposto(N.contatto, "Un contatto (es. email dedicata al canale o il server Discord).");
  }

  /* ---------- effetti ---------- */
  function rivelaAlloScroll() {
    var el = $$(".rivela:not(.visibile)");
    if (!("IntersectionObserver" in window)) { el.forEach(function (e) { e.classList.add("visibile"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visibile"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    el.forEach(function (e) { io.observe(e); });
  }

  function stelle() {
    var c = $("#stelle");
    if (!c || !c.getContext) return;
    var ridotto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ctx = c.getContext("2d"), punti = [], w, h, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function dimensiona() {
      w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
      c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px";
      var n = Math.round(Math.min(160, innerWidth * innerHeight / 9000));
      punti = [];
      for (var i = 0; i < n; i++) punti.push({ x: Math.random() * w, y: Math.random() * h, r: (Math.random() * 1.4 + .3) * dpr, v: (Math.random() * .25 + .05) * dpr, a: Math.random(), viola: Math.random() < .35 });
    }
    function disegna() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < punti.length; i++) {
        var p = punti[i];
        if (!ridotto) { p.y -= p.v; p.a += .015; if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; } }
        ctx.globalAlpha = .35 + Math.abs(Math.sin(p.a)) * .6;
        ctx.fillStyle = p.viola ? "#c04bff" : "#e6e8f0";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (!ridotto && !document.hidden) requestAnimationFrame(disegna);
    }
    dimensiona(); disegna();
    addEventListener("resize", dimensiona);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && !ridotto) requestAnimationFrame(disegna); });
  }

  /* ---------- contatore visitatori (gratuito, senza account: abacus.jasoncameron.dev) ----------
     Conta ogni persona una sola volta (per browser); le volte dopo legge solo il totale. */
  function contatoreVisite() {
    const API = "https://abacus.jasoncameron.dev";
    const CHIAVE = "futurgamer-it/visitatori";
    const box = document.createElement("div");
    box.className = "contatore-visite";
    box.setAttribute("aria-live", "polite");
    box.innerHTML = '<span class="cv-occhio" aria-hidden="true">👁</span><span class="cv-num">…</span><span class="cv-testo">visitatori</span>';
    document.body.appendChild(box);
    let giaContato = false;
    try { giaContato = localStorage.getItem("fg-visitato") === "1"; } catch (e) {}
    // in prova sul PC (localhost) legge soltanto, non conta
    const online = location.hostname.endsWith("futurgamer.it");
    const azione = (!giaContato && online) ? "hit" : "get";
    fetch(API + "/" + azione + "/" + CHIAVE)
      .then(r => r.json())
      .then(d => {
        if (typeof d.value !== "number") { box.querySelector(".cv-num").textContent = "0"; box.classList.add("pronto"); return; }
        if (azione === "hit") { try { localStorage.setItem("fg-visitato", "1"); } catch (e) {} }
        box.querySelector(".cv-num").textContent = d.value.toLocaleString("it-IT");
        box.classList.add("pronto");
      })
      .catch(() => box.remove());
  }

  /* ---------- avvio ---------- */
  header();
  footer();
  renderHome();
  mostraTrailerLive();
  renderProssimeLive();
  renderOrari();
  renderGiochi();
  renderTestiSemplici();
  renderStoria();
  renderVideo();
  renderAnnunci();
  renderSetup();
  renderProgetti();
  renderOrg();
  renderDownloadLT();
  renderCommunitySC();
  renderArchivio();
  renderLegali();
  renderPlayer();
  gestisciLoghi();
  rivelaAlloScroll();
  stelle();
  controllaLive();
  contatoreVisite();
})();

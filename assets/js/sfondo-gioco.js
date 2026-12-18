/* FuturGamerOfficial — gioco nello sfondo (originale)
   Un'astronave neon dà la caccia a sfere di energia e droni alieni.
   - Muovi il mouse: lasci una scia di sfere di energia.
   - Clicca (o tocca) uno spazio vuoto: compare un drone che scappa.
   L'astronave li raggiunge e li assorbe con il raggio traente.
   Si spegne con il pulsante 🚀 in basso a sinistra (la scelta viene ricordata)
   oppure da content.js → giocoSfondo: false. */
(function () {
  "use strict";
  var S = window.SITE || {};
  if (S.giocoSfondo === false) return;
  var ridotto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (ridotto) return;
  /* solo su PC: su telefono/tablet il gioco non parte (schermo piccolo, niente mouse) */
  if (window.matchMedia && (window.matchMedia("(max-width: 820px)").matches || window.matchMedia("(hover: none)").matches)) return;

  var CHIAVE = "fgo-gioco-sfondo";
  var attivo = true;
  try { attivo = localStorage.getItem(CHIAVE) !== "off"; } catch (e) {}

  /* ---------- canvas ---------- */
  var c = document.createElement("canvas");
  c.id = "gioco-sfondo";
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;inset:0;z-index:-1;pointer-events:none";
  document.body.appendChild(c);
  var ctx = c.getContext("2d");
  var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0;
  function dimensiona() {
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; c.style.width = W + "px"; c.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  dimensiona();
  addEventListener("resize", dimensiona);

  /* ---------- pulsante ON/OFF + punteggio ---------- */
  var box = document.createElement("div");
  box.className = "gioco-hud";
  box.innerHTML = '<button type="button" class="gioco-toggle" aria-pressed="' + attivo + '" title="Gioco nello sfondo">🚀<span class="sr-only">Gioco nello sfondo</span></button>' +
    '<span class="gioco-punti" aria-hidden="true">⚡ <b>0</b></span>';
  document.body.appendChild(box);
  var btn = box.querySelector("button"), puntiEl = box.querySelector("b");
  function aggiornaHud() { btn.setAttribute("aria-pressed", String(attivo)); box.classList.toggle("spento", !attivo); c.style.display = attivo ? "" : "none"; }
  btn.addEventListener("click", function () {
    attivo = !attivo;
    try { localStorage.setItem(CHIAVE, attivo ? "on" : "off"); } catch (e) {}
    aggiornaHud();
    if (attivo) avvia();
  });
  aggiornaHud();

  /* ---------- stato ---------- */
  var nave = { x: W * 0.15, y: H * 0.7, vx: 0, vy: 0, ang: 0, bersaglio: null };
  var sfere = [], droni = [], particelle = [], scritte = [];
  var punti = 0, ultimoPunto = null, ultimaAttivita = 0;
  var MAX_SFERE = 60, MAX_DRONI = 8;

  function aggiungiSfera(x, y) {
    if (sfere.length >= MAX_SFERE) sfere.shift();
    sfere.push({ x: x, y: y, r: 3 + Math.random() * 2, t: 0, vita: 14 + Math.random() * 4, presa: 0 });
  }
  function aggiungiDrone(x, y) {
    if (droni.length >= MAX_DRONI) droni.shift();
    droni.push({ x: x, y: y, vx: (Math.random() - .5) * 60, vy: (Math.random() - .5) * 60, t: Math.random() * 6, presa: 0, colore: Math.random() < .5 ? "#ff4fd8" : "#5ee7ff" });
  }

  /* ---------- input ---------- */
  var interattivo = "a,button,input,select,textarea,label,iframe,video,summary,[role=button],.card a";
  addEventListener("pointermove", function (e) {
    if (!attivo || e.pointerType === "touch") return;
    ultimaAttivita = performance.now();
    if (!ultimoPunto || Math.hypot(e.clientX - ultimoPunto.x, e.clientY - ultimoPunto.y) > 46) {
      ultimoPunto = { x: e.clientX, y: e.clientY };
      aggiungiSfera(e.clientX, e.clientY);
    }
  }, { passive: true });
  addEventListener("pointerdown", function (e) {
    if (!attivo || (e.target.closest && e.target.closest(interattivo))) return;
    ultimaAttivita = performance.now();
    if (e.pointerType === "touch") aggiungiSfera(e.clientX, e.clientY);
    aggiungiDrone(e.clientX, e.clientY);
  }, { passive: true });

  /* ---------- logica ---------- */
  function scegliBersaglio() {
    var best = null, bd = Infinity;
    function prova(o, peso) { var d = Math.hypot(o.x - nave.x, o.y - nave.y) * peso; if (d < bd) { bd = d; best = o; } }
    sfere.forEach(function (s) { prova(s, 1); });
    droni.forEach(function (d) { prova(d, 0.8); }); // i droni sono più appetitosi
    return best;
  }
  function esplosione(x, y, colore, n) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * 6.283, v = 40 + Math.random() * 160;
      particelle.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vita: .5 + Math.random() * .5, t: 0, colore: colore });
    }
  }
  function mangia(o, isDrone) {
    punti += isDrone ? 50 : 10;
    puntiEl.textContent = punti;
    esplosione(o.x, o.y, isDrone ? o.colore : "#e29bff", isDrone ? 26 : 10);
    scritte.push({ x: o.x, y: o.y, testo: isDrone ? "+50" : "+10", t: 0 });
  }

  var idleTimer = 0;
  function aggiorna(dt, ora) {
    /* quando nessuno gioca, lo sfondo si anima da solo */
    idleTimer += dt;
    if (ora - ultimaAttivita > 6000 && idleTimer > 1.6) {
      idleTimer = 0;
      if (sfere.length < 14) {
        var bx = 60 + Math.random() * (W - 120), by = 80 + Math.random() * (H - 160);
        for (var k = 0; k < 5; k++) aggiungiSfera(bx + k * 26 * Math.cos(by), by + k * 26 * Math.sin(bx));
      }
      if (droni.length < 2 && Math.random() < .35) aggiungiDrone(Math.random() * W, Math.random() * H);
    }

    sfere.forEach(function (s) { s.t += dt; });
    sfere = sfere.filter(function (s) { return s.t < s.vita && !s.mangiata; });

    droni.forEach(function (d) {
      d.t += dt;
      var dx = d.x - nave.x, dy = d.y - nave.y, dist = Math.hypot(dx, dy) || 1;
      if (dist < 220 && !d.presa) { d.vx += dx / dist * 220 * dt; d.vy += dy / dist * 220 * dt; } // scappa
      d.vx += Math.sin(d.t * 1.7) * 30 * dt; d.vy += Math.cos(d.t * 1.3) * 30 * dt;
      var v = Math.hypot(d.vx, d.vy), max = 120;
      if (v > max) { d.vx *= max / v; d.vy *= max / v; }
      d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.x < 20 || d.x > W - 20) { d.vx *= -1; d.x = Math.max(20, Math.min(W - 20, d.x)); }
      if (d.y < 70 || d.y > H - 20) { d.vy *= -1; d.y = Math.max(70, Math.min(H - 20, d.y)); }
    });

    if (!nave.bersaglio || nave.bersaglio.mangiata || (sfere.indexOf(nave.bersaglio) < 0 && droni.indexOf(nave.bersaglio) < 0)) nave.bersaglio = scegliBersaglio();
    var b = nave.bersaglio;
    var tx, ty;
    if (b) { tx = b.x; ty = b.y; }
    else { tx = W / 2 + Math.cos(ora / 3000) * W * .35; ty = H / 2 + Math.sin(ora / 2100) * H * .3; } // pattuglia
    var ax = tx - nave.x, ay = ty - nave.y, d = Math.hypot(ax, ay) || 1;
    var spinta = b ? 520 : 160;
    nave.vx += ax / d * spinta * dt; nave.vy += ay / d * spinta * dt;
    nave.vx *= Math.pow(.18, dt); nave.vy *= Math.pow(.18, dt);
    var vmax = b ? 340 : 120, vel = Math.hypot(nave.vx, nave.vy);
    if (vel > vmax) { nave.vx *= vmax / vel; nave.vy *= vmax / vel; }
    nave.x += nave.vx * dt; nave.y += nave.vy * dt;
    if (vel > 4) {
      var target = Math.atan2(nave.vy, nave.vx), diff = target - nave.ang;
      while (diff > Math.PI) diff -= 6.283; while (diff < -Math.PI) diff += 6.283;
      nave.ang += diff * Math.min(1, dt * 8);
    }
    /* scia del motore */
    if (Math.random() < .9) particelle.push({ x: nave.x - Math.cos(nave.ang) * 16, y: nave.y - Math.sin(nave.ang) * 16, vx: -nave.vx * .2 + (Math.random() - .5) * 30, vy: -nave.vy * .2 + (Math.random() - .5) * 30, vita: .45, t: 0, colore: "#c04bff" });

    /* raggio traente: assorbe ciò che è vicino */
    nave.raggio = null;
    [sfere, droni].forEach(function (lista, isD) {
      lista.forEach(function (o) {
        var dd = Math.hypot(o.x - nave.x, o.y - nave.y);
        if (dd < 70) {
          o.presa = Math.min(1, (o.presa || 0) + dt * 2.6);
          o.x += (nave.x - o.x) * Math.min(1, dt * 5); o.y += (nave.y - o.y) * Math.min(1, dt * 5);
          if (!nave.raggio || o === b) nave.raggio = o;
          if (dd < 14) { o.mangiata = true; mangia(o, !!isD); }
        }
      });
    });
    droni = droni.filter(function (x) { return !x.mangiata; });
    sfere = sfere.filter(function (x) { return !x.mangiata; });

    particelle.forEach(function (p) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96; });
    particelle = particelle.filter(function (p) { return p.t < p.vita; });
    scritte.forEach(function (s) { s.t += dt; s.y -= 30 * dt; });
    scritte = scritte.filter(function (s) { return s.t < 1; });
  }

  /* ---------- disegno ---------- */
  function disegnaSfera(s) {
    var alpha = Math.min(1, s.t * 3) * Math.min(1, (s.vita - s.t) / 2);
    var r = s.r * (1 + Math.sin(s.t * 5) * .2) * (1 - (s.presa || 0) * .6);
    ctx.globalAlpha = alpha;
    var g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 4);
    g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.25, "rgba(226,155,255,.9)"); g.addColorStop(1, "rgba(192,75,255,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, r * 4, 0, 6.283); ctx.fill();
  }
  function disegnaDrone(d) {
    var s = 1 - (d.presa || 0) * .5, bob = Math.sin(d.t * 4) * 2;
    ctx.save(); ctx.translate(d.x, d.y + bob); ctx.rotate(Math.sin(d.t * 2) * .25); ctx.scale(s, s);
    ctx.globalAlpha = .95;
    ctx.shadowColor = d.colore; ctx.shadowBlur = 16;
    // corpo esagonale
    ctx.beginPath();
    for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + Math.PI / 6; ctx.lineTo(Math.cos(a) * 13, Math.sin(a) * 13); }
    ctx.closePath(); ctx.fillStyle = "rgba(10,6,20,.9)"; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = d.colore; ctx.stroke();
    // antenne
    ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(-10, -20); ctx.moveTo(6, -12); ctx.lineTo(10, -20); ctx.stroke();
    ctx.beginPath(); ctx.arc(-10, -21, 2, 0, 6.283); ctx.arc(10, -21, 2, 0, 6.283); ctx.fillStyle = d.colore; ctx.fill();
    // occhio che guarda la nave
    var ea = Math.atan2(nave.y - d.y, nave.x - d.x);
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, 6.283); ctx.fillStyle = "#fff"; ctx.fill();
    ctx.beginPath(); ctx.arc(Math.cos(ea) * 2.2, Math.sin(ea) * 2.2, 2.6, 0, 6.283); ctx.fillStyle = "#14081f"; ctx.fill();
    ctx.restore();
  }
  function disegnaNave() {
    if (nave.raggio) {
      var o = nave.raggio, a = Math.atan2(o.y - nave.y, o.x - nave.x), dd = Math.hypot(o.x - nave.x, o.y - nave.y);
      ctx.save(); ctx.globalAlpha = .55;
      var g = ctx.createLinearGradient(nave.x, nave.y, o.x, o.y);
      g.addColorStop(0, "rgba(226,155,255,.9)"); g.addColorStop(1, "rgba(94,231,255,.15)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(nave.x, nave.y);
      ctx.lineTo(nave.x + Math.cos(a - .32) * dd * 1.1, nave.y + Math.sin(a - .32) * dd * 1.1);
      ctx.lineTo(nave.x + Math.cos(a + .32) * dd * 1.1, nave.y + Math.sin(a + .32) * dd * 1.1);
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    ctx.save(); ctx.translate(nave.x, nave.y); ctx.rotate(nave.ang);
    ctx.globalAlpha = 1;
    // fiamma del motore
    var f = 10 + Math.random() * 8;
    var gf = ctx.createLinearGradient(-14, 0, -14 - f, 0);
    gf.addColorStop(0, "rgba(255,255,255,.95)"); gf.addColorStop(.4, "rgba(192,75,255,.9)"); gf.addColorStop(1, "rgba(123,47,247,0)");
    ctx.fillStyle = gf; ctx.beginPath(); ctx.moveTo(-12, -5); ctx.lineTo(-14 - f, 0); ctx.lineTo(-12, 5); ctx.closePath(); ctx.fill();
    // scafo argento
    ctx.shadowColor = "#c04bff"; ctx.shadowBlur = 18;
    var gs = ctx.createLinearGradient(0, -12, 0, 12);
    gs.addColorStop(0, "#ffffff"); gs.addColorStop(.5, "#a9adbd"); gs.addColorStop(1, "#e9e6f2");
    ctx.fillStyle = gs;
    ctx.beginPath();
    ctx.moveTo(20, 0); ctx.lineTo(2, -6); ctx.lineTo(-6, -15); ctx.lineTo(-12, -14); ctx.lineTo(-9, -5);
    ctx.lineTo(-13, 0); ctx.lineTo(-9, 5); ctx.lineTo(-12, 14); ctx.lineTo(-6, 15); ctx.lineTo(2, 6); ctx.closePath(); ctx.fill();
    // linee neon
    ctx.shadowBlur = 10; ctx.strokeStyle = "#c04bff"; ctx.lineWidth = 1.6; ctx.stroke();
    // cabina
    ctx.shadowBlur = 8; ctx.shadowColor = "#5ee7ff";
    ctx.beginPath(); ctx.ellipse(5, 0, 5, 2.6, 0, 0, 6.283); ctx.fillStyle = "#5ee7ff"; ctx.fill();
    ctx.restore();
  }
  function disegna() {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    sfere.forEach(disegnaSfera);
    particelle.forEach(function (p) {
      ctx.globalAlpha = 1 - p.t / p.vita; ctx.fillStyle = p.colore;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2 * (1 - p.t / p.vita) + .5, 0, 6.283); ctx.fill();
    });
    ctx.globalCompositeOperation = "source-over";
    droni.forEach(disegnaDrone);
    disegnaNave();
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    ctx.font = "700 14px Bahnschrift, 'Segoe UI', sans-serif"; ctx.textAlign = "center";
    scritte.forEach(function (s) { ctx.globalAlpha = 1 - s.t; ctx.fillStyle = "#e29bff"; ctx.fillText(s.testo, s.x, s.y); });
    ctx.globalAlpha = 1;
  }

  /* ---------- ciclo ---------- */
  var ultimo = 0, inCorso = false;
  function frame(ora) {
    if (!attivo || document.hidden) { inCorso = false; return; }
    var dt = Math.min(.05, (ora - (ultimo || ora)) / 1000); ultimo = ora;
    aggiorna(dt, ora); disegna();
    requestAnimationFrame(frame);
  }
  function avvia() { if (!inCorso && attivo) { inCorso = true; ultimo = 0; requestAnimationFrame(frame); } }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) avvia(); });
  avvia();
})();

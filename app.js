/* Lesecafé – Spielsteuerung und Oberfläche */
(function () {
  'use strict';
  var SERVE_ICON = '<svg viewBox="0 0 128 64" aria-hidden="true" focusable="false"><g stroke="#233039" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">' +
    '<rect x="5" y="46" width="56" height="10" rx="5" fill="#FFF4E1"/><path d="M12 46 Q12 20 33 20 Q54 20 54 46 Z" fill="#fff"/><circle cx="33" cy="16.5" r="4" fill="#E9AF46"/>' +
    '<path d="M18 40 Q19 30 27 26" fill="none" stroke="#8ECBC4" stroke-width="3"/>' +
    '<path d="M66 26 H77 V17 L92 32 L77 47 V38 H66 Z" fill="#E9AF46"/>' +
    '<circle cx="110" cy="32" r="17" fill="#F9DCC0"/></g>' +
    '<ellipse cx="103.5" cy="30" rx="2.6" ry="3.4" fill="#233039"/><ellipse cx="116.5" cy="30" rx="2.6" ry="3.4" fill="#233039"/>' +
    '<ellipse cx="98.5" cy="37" rx="4" ry="2.6" fill="#F27F77" opacity=".5"/><ellipse cx="121.5" cy="37" rx="4" ry="2.6" fill="#F27F77" opacity=".5"/>' +
    '<path d="M105 37 Q110 43 115 37" fill="none" stroke="#233039" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var KEY = LC.CFG.SAVE_KEY, S, busy = false, tab = 'vitrine', hint = [], fast = false, anim = {}, bonBig = false, audio = null;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var T = function (ms) { return (RM || fast) ? Math.min(ms, 20) : ms; };
  var esc = LC.esc, I = LC.ICON, KIND = LC.KIND;

  /* ---------- Speicher ---------- */
  function load() { var raw = null; try { raw = localStorage.getItem(KEY); } catch (e) {} S = LC.loadState(raw); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function lvl() { return LC.LEVELS[S.klass] || LC.LEVELS[1]; }
  function prog() { return S.progress[S.klass]; }
  function curOrder() { var p = prog(); return p.queue.length ? LC.orderById(S.klass, p.queue[p.pos]) : null; }
  function activeDish() { return S.tray.filter(function (d) { return d.id === S.active; })[0] || null; }

  /* ---------- Ton und Sprache ---------- */
  function tone(seq) {
    if (!S.settings.sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      var t = audio.currentTime;
      seq.forEach(function (n) {
        var o = audio.createOscillator(), g = audio.createGain();
        o.type = n.type || 'sine'; o.frequency.setValueAtTime(n.f, t + n.t);
        if (n.to) o.frequency.linearRampToValueAtTime(n.to, t + n.t + n.d);
        g.gain.setValueAtTime(0.0001, t + n.t); g.gain.exponentialRampToValueAtTime(n.v || .12, t + n.t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + n.t + n.d);
        o.connect(g); g.connect(audio.destination); o.start(t + n.t); o.stop(t + n.t + n.d + .05);
      });
    } catch (e) {}
  }
  var SND = {
    tap: [{ f: 520, to: 700, t: 0, d: .08, v: .09 }],
    off: [{ f: 420, to: 300, t: 0, d: .09, v: .08 }],
    fill: [{ f: 300, to: 620, t: 0, d: .4, v: .06, type: 'triangle' }],
    close: [{ f: 180, to: 120, t: 0, d: .14, v: .14, type: 'triangle' }],
    ok: [{ f: 523, t: 0, d: .16 }, { f: 659, t: .13, d: .16 }, { f: 784, t: .26, d: .26 }],
    coin: [{ f: 988, t: 0, d: .09, v: .1, type: 'square' }, { f: 1319, t: .09, d: .22, v: .1, type: 'square' }],
    try: [{ f: 392, t: 0, d: .18, v: .08, type: 'triangle' }, { f: 330, t: .16, d: .26, v: .08, type: 'triangle' }]
  };
  function snd(n) { tone(SND[n]); }
  function speak(text) {
    if (!S.settings.speech || !('speechSynthesis' in window)) return;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = .95; speechSynthesis.speak(u); } catch (e) {}
  }
  function announce(t) { var a = $('#announce'); a.textContent = ''; setTimeout(function () { a.textContent = t; }, 20); }

  /* ---------- Einstellungen anwenden ---------- */
  function applySettings() {
    document.documentElement.style.setProperty('--fs', [1, 1.3, 1.6][S.settings.font - 1]);
    document.documentElement.setAttribute('data-syl', S.settings.syl ? 'on' : 'off');
  }

  /* ---------- Gast ---------- */
  function guestFor() {
    var p = prog(); var idx = (p.pos + p.cycles * 3 + S.klass * 2) % LC.GUESTS.length; return LC.GUESTS[idx];
  }
  function renderRoom(o) { $('#room').innerHTML = LC.roomSvg(S.equipped, { guest: guestFor(), wave: o && o.wave, enter: o && o.enter }); }

  /* ---------- Startseite ---------- */
  function renderStart() {
    var h = '<div class="startroom">' + LC.roomSvg(S.equipped, { guest: LC.GUESTS[2], wave: true }) + '</div>' +
      '<div class="startdesk"><div class="startsign">' + LC.signSvg() + '</div><h1>Willkommen im Lesecafé!</h1><p>Wähle deine Klasse und fang an zu servieren.</p><div class="klassbtns">';
    [1, 2, 3, 4].forEach(function (k) {
      var p = S.progress[k], n = LC.POOLS[k].length;
      h += '<button class="kbtn k' + k + '" data-act="class" data-k="' + k + '">Klasse ' + k + '<small>' + (p.solved ? 'Bon ' + (p.queue.length ? p.pos + 1 : 1) + ' von ' + n : LC.LEVELS[k].sub) + '</small></button>';
    });
    h += '</div><div class="startlinks"><span class="coins">' + LC.coinSvg() + '<b>' + S.coins + '</b><span class="sr"> Münzen</span></span>' +
      '<button class="ibtn txt" data-act="shop">' + I.lamp + '<span style="display:inline">Einrichten</span></button>' +
      '<button class="ibtn txt" data-act="settings">' + I.gear + '<span style="display:inline">Einstellungen</span></button></div></div>';
    $('#start').innerHTML = h;
  }
  function showStart() { $('#game').hidden = true; $('#start').hidden = false; renderStart(); }

  /* ---------- Spielbild aufbauen ---------- */
  function buildGame() {
    $('#game').innerHTML =
      '<header class="top"><button class="ibtn" data-act="home" aria-label="Zur Startseite">' + I.home + '</button><div class="signw">' + LC.signSvg(true) + '</div><span class="klasstag" id="klassTag"></span><span class="sp"></span>' +
      '<span class="coins" id="coins" role="status">' + LC.coinSvg() + '<b id="coinNum">0</b><span class="sr"> Münzen</span></span>' +
      '<button class="ibtn txt" data-act="shop" aria-label="Einrichten">' + I.lamp + '<span>Einrichten</span></button>' +
      '<button class="ibtn txt" data-act="settings" aria-label="Einstellungen">' + I.gear + '<span>Einstellungen</span></button></header>' +
      '<section id="room" aria-label="Gast"></section>' +
      '<section id="counter"><div id="left" class="panelwrap"><div id="tabs" role="tablist" aria-label="Stationen"></div><div id="panelbox"><div id="panel" role="tabpanel"></div><i class="fade ft" aria-hidden="true"></i><i class="fade fb" aria-hidden="true"></i></div><button id="scrl" data-act="scrl" aria-label="Weiter nach unten" hidden></button></div>' +
      '<div id="work"><div id="tray" aria-label="Tablett"></div><div id="dishbar"></div></div>' +
      '<aside id="bonCol" aria-label="Bestellbon"><div id="bonHolder"><div class="rail"></div><div class="paper"><div class="bonhead"><span id="bonNo"></span><button class="bz" data-act="bonzoom" aria-label="Bon größer oder kleiner" aria-expanded="false">' + I.zoom + '</button></div><div class="bontext" id="bon" tabindex="0"></div></div></div>' +
      '<div id="serverow"><button id="serve" data-act="serve" aria-label="Servieren">' + SERVE_ICON + '<span class="sr">Servieren</span></button><div id="msg" role="status" aria-live="polite"></div></div></aside></section>';
  }
  function renderAll() { renderTop(); renderTabs(); renderPanel(); renderTray(); renderDishbar(); renderBon(); }
  function renderTop() { $('#coinNum').textContent = S.coins; $('#klassTag').textContent = lvl().label; }

  /* Bon */
  function renderBon() {
    var o = curOrder(), p = prog(); if (!o) return;
    $('#bonNo').textContent = 'Bon ' + (p.pos + 1) + ' von ' + p.queue.length;
    $('#bon').innerHTML = o.sent.map(function (s, i) { return '<p data-s="' + i + '"' + (hint.indexOf(i) >= 0 ? ' class="hl"' : '') + '>' + (S.settings.syl ? LC.sylHtml(s[0]) : esc(s[0])) + '</p>'; }).join('');
    var bn = $('#bon'); bn.classList.toggle('more', bn.scrollHeight > bn.clientHeight + 2);
    $('#bon').setAttribute('aria-label', 'Bestellung: ' + o.sent.map(function (s) { return s[0]; }).join(' '));
  }

  /* Stationen */
  function renderTabs() {
    var st = lvl().stations; if (st.indexOf(tab) < 0) tab = st[0];
    var short = { vitrine: 'Süßes', zutaten: 'Sandwich', getraenke: 'Getränke', grill: 'Burger' }, icon = { vitrine: 'schokokuchen', zutaten: 'sandwich', getraenke: 'apfelsaft', grill: 'burger' };
    $('#tabs').innerHTML = st.map(function (k) {
      return '<button class="tab" role="tab" data-act="tab" data-tab="' + k + '" aria-selected="' + (k === tab) + '" aria-label="' + LC.STATIONS[k].label + '">' + LC.foodIcon(icon[k], false) + '<span>' + short[k] + '</span></button>';
    }).join('');
  }
  function itemBtn(kind) {
    return '<button class="item" data-act="add" data-kind="' + kind + '" aria-label="' + KIND[kind].label + ' auf das Tablett legen">' + LC.foodIcon(kind) + '<span>' + KIND[kind].label + '</span></button>';
  }
  function renderPanel() {
    var a = activeDish(), h = '', L = lvl();
    if (tab === 'vitrine') {
      h += '<p class="hintline">Süßes: Tippe auf eine Speise. Sie landet auf dem Tablett.</p>';
      [['Kuchen', ['apfelkuchen', 'schokokuchen', 'kaesekuchen']], ['Gebäck', ['brezel', 'croissant', 'muffin']], ['Obst', ['apfel', 'banane', 'erdbeeren']]].forEach(function (r) {
        h += '<div class="shelf"><span class="shl">' + r[0] + '</span><div class="items">' + r[1].map(itemBtn).join('') + '</div></div>';
      });
    } else if (tab === 'zutaten') {
      var sw = a && a.kind === 'sandwich' ? a : null;
      h += '<p class="hintline">' + (sw ? 'Du belegst: ' + esc(LC.dishLabel(S.tray, sw)) + '. Tippe ein Fach noch einmal, um die Zutat wieder wegzunehmen.' : 'Tippe auf ein Fach, dann beginnt ein neues Sandwich. Mit „Neues Sandwich“ legst du ein weiteres Sandwich aufs Tablett.') + '</p>';
      h += '<div class="bigrow"><button class="bigbtn" data-act="add" data-kind="sandwich">' + LC.foodIcon('sandwich') + '<span>Neues Sandwich</span></button></div><div class="bins">';
      LC.KIND.sandwich.tops.forEach(function (t) {
        var on = sw && sw.toppings.indexOf(t) >= 0;
        h += '<button class="bin' + (on ? ' on' : '') + '" data-act="top" data-for="sandwich" data-t="' + t + '" aria-pressed="' + !!on + '" aria-label="' + LC.TOP[t].label + (on ? ', liegt auf dem Sandwich' : '') + '">' + LC.binSvg(t) + '<span>' + LC.TOP[t].label + '</span><span class="badge">' + I.check + '</span></button>';
      });
      h += '</div>';
    } else if (tab === 'getraenke') {
      h += '<p class="hintline">Getränke: Tippe auf eine Flasche. Das Getränk füllt sich im Glas.</p><div class="drinks">';
      LC.STATIONS.getraenke.kinds.forEach(function (k) { h += '<button class="drink" data-act="add" data-kind="' + k + '" aria-label="' + KIND[k].label + ' einschenken">' + LC.drinkIcon(k) + '<span>' + KIND[k].label + '</span></button>'; });
      h += '</div>';
    } else {
      var bg = a && a.kind === 'burger' ? a : null;
      h += '<p class="hintline">Burger &amp; Pommes: Tippe auf eine Speise.' + (L.editBurger ? ' Den Burger kannst du danach verändern.' : '') + '</p><div class="bigrow">' +
        '<button class="bigbtn" data-act="add" data-kind="burger">' + LC.foodIcon('burger') + '<span>Burger</span></button><button class="bigbtn" data-act="add" data-kind="pommes">' + LC.foodIcon('pommes') + '<span>Pommes</span></button></div>';
      if (L.editBurger) {
        h += '<p class="subhead">' + (bg ? 'Du veränderst: ' + esc(LC.dishLabel(S.tray, bg)) : 'Wähle einen Burger auf dem Tablett aus, um ihn zu verändern.') + '</p><div class="chips">';
        LC.KIND.burger.tops.forEach(function (t) {
          var on = bg && bg.toppings.indexOf(t) >= 0;
          h += '<button class="chip' + (on ? ' on' : (bg ? ' off' : '')) + '" data-act="top" data-for="burger" data-t="' + t + '"' + (bg ? '' : ' disabled') + ' aria-pressed="' + !!on + '">' + LC.topIcon(t) +
            '<span><span class="nm">' + LC.TOP[t].label + '</span><span class="st">' + (bg ? (on ? 'mit' : 'ohne') : '') + '</span></span><span class="badge">' + I.check + '</span></button>';
        });
        h += '</div>';
      }
    }
    var keep = $('#panel').scrollTop; $('#panel').innerHTML = h; $('#panel').scrollTop = keep;
    updateScroll();
  }
  /* Sichtbarer Hinweis, wenn die Station mehr enthält als sichtbar ist: Verlauf + großer Pfeil */
  var CHEV = '<svg viewBox="0 0 64 28" aria-hidden="true" focusable="false"><path d="M10 6 L32 22 L54 6" fill="none" stroke="#233039" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 6 L32 22 L54 6" fill="none" stroke="#FFF4E1" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function updateScroll() {
    var p = $('#panel'), b = $('#scrl'), box = $('#panelbox'); if (!p || !b || !box) return;
    var more = p.scrollHeight - p.clientHeight > 8, down = more && p.scrollTop + p.clientHeight < p.scrollHeight - 6, up = more && p.scrollTop > 6;
    box.classList.toggle('can-down', down); box.classList.toggle('can-up', up);
    b.hidden = !more; b.className = down ? 'down' : 'up';
    b.setAttribute('aria-label', down ? 'Weiter nach unten' : 'Zurück nach oben');
    if (more && b.getAttribute('data-d') !== (down ? 'd' : 'u')) { b.setAttribute('data-d', down ? 'd' : 'u'); b.innerHTML = CHEV; }
  }
  function scrollStep() {
    var p = $('#panel'), down = p.scrollTop + p.clientHeight < p.scrollHeight - 6, top = down ? Math.min(p.scrollTop + p.clientHeight * .8, p.scrollHeight) : 0;
    if (p.scrollTo && !RM) p.scrollTo({ top: top, behavior: 'smooth' }); else p.scrollTop = top;
    setTimeout(updateScroll, 60);
  }

  /* Tablett */
  function packText(d) { return d.pack === 'mit' ? 'zum Mitnehmen' : 'hier essen'; }
  function cellLabel(d) {
    var t = LC.dishLabel(S.tray, d), k = KIND[d.kind], parts = [t];
    if (k.edit) parts.push('mit ' + (d.toppings.length ? d.toppings.map(function (x) { return LC.TOP[x].label; }).join(', ') : 'nichts dazu'));
    if (d.extras.length) parts.push('mit ' + d.extras.map(function (x) { return LC.EXTRA[x].label; }).join(', '));
    if (lvl().pack) parts.push(packText(d));
    return parts.join(', ');
  }
  function renderTray() {
    var h = '';
    if (!S.tray.length) h = '<div class="cell empty">Hier siehst du, was du zusammenstellst. Lies zuerst den Bon.</div>';
    S.tray.forEach(function (d) {
      var act = d.id === S.active;
      h += '<button class="cell' + (act ? ' active' : '') + (anim.newId === d.id ? ' enter' : '') + '" data-act="sel" data-id="' + d.id + '" aria-pressed="' + act + '" aria-label="' + esc(cellLabel(d)) + (act ? ' (ausgewählt)' : '') + '">' +
        LC.dishSvg(d, { fill: anim.fillId === d.id, newTop: anim.layerFor === d.id ? anim.layer : null }) +
        '<span class="sel">' + I.check + 'dran</span><span class="dl">' + esc(LC.dishLabel(S.tray, d)) + '</span>' +
        (lvl().pack ? '<span class="dp">' + (d.pack === 'mit' ? I.bag : I.plate) + packText(d) + '</span>' : '') + '</button>';
    });
    $('#tray').innerHTML = h; $('#counter').setAttribute('data-n', S.tray.length > 3 ? 'many' : 'few');
    runAnim();
  }
  function runAnim() { anim = {}; }               // Bewegung kommt jetzt rein aus CSS (ruhiges Aufpoppen am Zielort)
  function renderDishbar() {
    var a = activeDish(), L = lvl(), h = '';
    if (!a) { $('#dishbar').innerHTML = '<span>' + (S.tray.length ? 'Tippe ein Gericht an, um es zu bearbeiten oder zu entfernen.' : 'Das Tablett ist noch leer.') + '</span>'; return; }
    h += '<span class="nm">' + esc(LC.dishLabel(S.tray, a)) + '</span>';
    if (L.pack) h += '<span class="seg" role="group" aria-label="Hier essen oder zum Mitnehmen"><button data-act="pack" data-v="hier" aria-pressed="' + (a.pack === 'hier') + '">' + I.plate + 'Hier</button><button data-act="pack" data-v="mit" aria-pressed="' + (a.pack === 'mit') + '">' + I.bag + 'Mitnehmen</button></span>';
    if (L.extras && KIND[a.kind].ext) KIND[a.kind].ext.forEach(function (e) {
      var on = a.extras.indexOf(e) >= 0; h += '<button class="tg" data-act="extra" data-e="' + e + '" aria-pressed="' + on + '">' + (on ? I.check : '') + LC.EXTRA[e].label + '</button>';
    });
    h += '<button class="rm" data-act="remove" aria-label="' + esc(LC.dishLabel(S.tray, a)) + ' vom Tablett nehmen">' + I.trash + '<span class="lbl">Wegnehmen</span></button>';
    $('#dishbar').innerHTML = h;
  }
  function say(kind, text) {
    var m = $('#msg'); if (!m) return;
    if (!text) { m.className = ''; m.innerHTML = ''; return; }
    m.className = kind; m.innerHTML = (kind === 'ok' ? I.check : I.hint) + '<span>' + esc(text) + '</span>'; speak(text);
  }
  function changed() { hint = []; renderTop(); renderPanel(); renderTray(); renderDishbar(); renderBon(); save(); }

  /* ---------- Handlungen ---------- */
  function addDish(kind, btn) {
    if (busy) return;
    if (S.tray.length >= LC.CFG.MAX_DISHES) { say('try', 'Das Tablett ist voll. Nimm zuerst etwas weg.'); snd('off'); return; }
    var d = LC.newDish(kind, S.uid++); S.tray.push(d); S.active = d.id;
    var r = btn && btn.getBoundingClientRect(); anim = { newId: d.id, from: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null, fillId: KIND[kind].group === 'getraenk' ? d.id : null };
    snd(KIND[kind].group === 'getraenk' ? 'fill' : 'tap'); speak(KIND[kind].label); say('', ''); changed();
    return d;
  }
  function toggleTop(t, forKind, btn) {
    if (busy) return;
    var a = activeDish();
    if (!a || a.kind !== forKind) {
      if (forKind !== 'sandwich') return;                                  // Burger-Zutaten wirken nur auf einen ausgewählten Burger
      a = addDish('sandwich', null); if (!a) return;
    }
    var had = a.toppings.indexOf(t) >= 0; LC.toggleTopping(a, t);
    var r = btn && btn.getBoundingClientRect();
    anim = { layerFor: had ? null : a.id, layer: had ? null : t, from: r && !had ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null };
    snd(had ? 'off' : 'tap'); speak((had ? 'ohne ' : '') + LC.TOP[t].label); say('', ''); changed();
  }
  function serve() {
    if (busy) return; var o = curOrder(); if (!o) return;
    var r = LC.check(o, S.tray);
    if (!r.ok) {
      S.attempts++; hint = [];
      if (S.attempts >= (S.klass === 1 ? LC.CFG.HINT_AFTER_K1 : LC.CFG.HINT_AFTER) && r.hintItems.length) hint = LC.hintSentences(o, r.hintItems);
      snd('try'); say('try', r.msg); renderBon(); save(); announce(r.msg); return;
    }
    busy = true; $('#serve').disabled = true;
    var p = prog(), first = !p.paid[o.id];
    if (first) { S.coins += LC.CFG.REWARD; p.paid[o.id] = true; p.solved++; }      // genau einmal pro Bon und Runde
    p.last = o.id; hint = []; save();
    $$('#tray .dish').forEach(function (s) { s.classList.add('closing'); });
    snd('close'); say('ok', 'Super gelesen! Der Gast bedankt sich.' + (first ? ' Du bekommst ' + LC.CFG.REWARD + ' Münzen.' : ''));
    setTimeout(function () {
      $('#tray').classList.add('out'); renderRoom({ wave: true }); sparkle();
      if (first) { snd('ok'); setTimeout(function () { snd('coin'); }, T(350)); coinPop(LC.CFG.REWARD); }
      $('#coinNum').textContent = S.coins;
    }, T(450));
    setTimeout(nextOrder, T(450 + 1700));
  }
  function sparkle() {
    var r = $('#room'); if (!r || RM) return;
    var st = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1 L15 9 L23 12 L15 15 L12 23 L9 15 L1 12 L9 9 Z" fill="#E9AF46" stroke="#233039" stroke-width="1.8" stroke-linejoin="round"/></svg>';
    [[36, 30], [44, 12], [58, 18], [64, 38], [30, 48], [52, 44]].forEach(function (p, i) {
      var e = document.createElement('span'); e.className = 'spark'; e.style.left = p[0] + '%'; e.style.top = p[1] + '%'; e.style.setProperty('--d', (i * .12) + 's'); e.innerHTML = st; r.appendChild(e);
      setTimeout(function () { e.remove(); }, T(2200));
    });
  }
  function coinPop(n) { var c = $('#coins'); if (!c) return; var e = document.createElement('span'); e.className = 'coinpop'; e.textContent = '+' + n; c.appendChild(e); setTimeout(function () { e.remove(); }, 1500); }
  function nextOrder() {
    var p = prog(); p.pos++;
    if (p.pos >= p.queue.length) { p.cycles++; p.paid = {}; p.queue = LC.buildQueue(S.klass, LC.orderById(S.klass, p.last)); p.pos = 0; }
    S.tray = []; S.active = null; S.attempts = 0; hint = [];
    save(); busy = false;
    var m = $('#msg'); $('#tray').classList.remove('out'); $('#serve').disabled = false;
    renderRoom({ enter: true }); renderAll();
    say('', ''); if (p.pos === 0 && p.cycles > 0) say('ok', 'Alle Bons dieser Runde sind geschafft! Es geht mit neuen Gästen weiter.');
  }

  /* ---------- Klasse starten ---------- */
  function startClass(k) {
    if (S.klass !== k) { S.tray = []; S.active = null; S.attempts = 0; }
    S.klass = k; var p = prog();
    if (p.queue.length !== LC.POOLS[k].length) { p.queue = LC.buildQueue(k, p.last ? LC.orderById(k, p.last) : null); p.pos = 0; }
    if (!lvl().stations.length || lvl().stations.indexOf(tab) < 0) tab = lvl().stations[0];
    save(); $('#start').hidden = true; $('#game').hidden = false;
    buildGame(); hint = []; renderRoom({ enter: true }); renderAll(); say('', '');
    var b = $('#bonCol'); if (bonBig) { bonBig = false; b.classList.remove('big'); }
  }

  /* ---------- Einstellungen ---------- */
  function openSettings() {
    var st = S.settings;
    var sw = function (id, on, name, desc) { return '<div class="row"><div><b>' + name + '</b><span class="d">' + desc + '</span></div><button class="sw" role="switch" data-act="sw" data-id="' + id + '" aria-checked="' + on + '" aria-label="' + name + '"><span class="t">' + (on ? 'an' : 'aus') + '</span></button></div>'; };
    var sample = 'Ein Sandwich mit Käse und Gurke.';
    $('#settings').innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="Einstellungen"><h2>Einstellungen</h2>' +
      '<div class="row"><div><b>Schriftgröße</b><span class="d">Gilt für den Bon.</span></div><div class="sizes" role="group" aria-label="Schriftgröße">' +
      [1, 2, 3].map(function (n) { return '<button data-act="font" data-n="' + n + '" aria-pressed="' + (st.font === n) + '" aria-label="' + ['Normal', 'Groß', 'Sehr groß'][n - 1] + '" style="font-size:' + [16, 21, 27][n - 1] + 'px">Aa</button>'; }).join('') + '</div></div>' +
      sw('syl', st.syl, 'Silbenschrift', 'Die Silben im Bon haben abwechselnd zwei Farben.') +
      sw('sound', st.sound, 'Spielgeräusche', 'Kleine Töne beim Auswählen und Servieren.') +
      sw('speech', st.speech, 'Gesprochene Bedienungshilfe', 'Liest Namen und Rückmeldungen vor. Der Bon bleibt zum Selberlesen.') +
      '<div class="preview" id="pv">' + (st.syl ? LC.sylHtml(sample) : esc(sample)) + '</div>' +
      '<div class="foot"><button class="btn alt" data-act="resetask">Spielstand löschen</button><button class="btn" data-act="closeset">Fertig</button></div></div>';
    $('#settings').hidden = false; var b = $('#settings .btn:last-child'); if (b) b.focus();
  }
  function confirmBox(text, label, fn) {
    $('#confirm').innerHTML = '<div class="sheet" role="alertdialog" aria-modal="true" style="width:min(460px,100%)"><h2>' + esc(text) + '</h2><div class="foot"><button class="btn alt" data-act="cno">Abbrechen</button><button class="btn red" data-act="cyes">' + esc(label) + '</button></div></div>';
    $('#confirm').hidden = false; $('#confirm')._fn = fn; $('#confirm .btn').focus();
  }

  /* ---------- Einrichtung (Shop) ---------- */
  var shop = { cat: 'lamp', sel: null, msg: '' };
  function openShop() { shop.sel = JSON.parse(JSON.stringify(S.equipped)); shop.cat = 'lamp'; shop.msg = ''; renderShop(); $('#shop').hidden = false; var b = $('#shop .btn:last-child'); if (b) b.focus(); }
  function renderShop() {
    var cat = shop.cat, items = LC.SHOP[cat].items, sel = shop.sel[cat], it = items.filter(function (x) { return x.id === sel; })[0], owned = S.owned[cat].indexOf(sel) >= 0, eq = S.equipped[cat] === sel;
    var info, btn;
    if (eq) { info = it.name + ' steht schon im Café.'; btn = '<button class="btn" disabled>Aufgestellt</button>'; }
    else if (owned) { info = it.name + ' gehört dir. Du kannst es aufstellen.'; btn = '<button class="btn" data-act="equip">Aufstellen</button>'; }
    else if (S.coins >= it.price) { info = it.name + ' kostet ' + it.price + ' Münzen.'; btn = '<button class="btn red" data-act="buy">Kaufen für ' + it.price + '</button>'; }
    else { info = it.name + ' kostet ' + it.price + ' Münzen. Dir fehlen noch ' + (it.price - S.coins) + '.'; btn = '<button class="btn" disabled>Kaufen für ' + it.price + '</button>'; }
    $('#shop').innerHTML = '<div class="sheet shopview" role="dialog" aria-modal="true" aria-label="Café einrichten"><div class="shopbar" style="margin:0 0 8px"><h2 style="margin:0">Café einrichten</h2><span class="coins">' + LC.coinSvg() + '<b id="shopCoins">' + S.coins + '</b><span class="sr"> Münzen</span></span></div>' +
      '<div class="shoproom" id="shoproom">' + LC.roomSvg(shop.sel, { guest: null }) + '</div>' +
      '<div class="shopcats" role="tablist">' + LC.SHOP_ORDER.map(function (c) { return '<button role="tab" data-act="shopcat" data-c="' + c + '" aria-selected="' + (c === cat) + '">' + LC.SHOP[c].label + '</button>'; }).join('') + '</div>' +
      '<div class="shopitems">' + items.map(function (x) {
        var o = S.owned[cat].indexOf(x.id) >= 0, e = S.equipped[cat] === x.id;
        return '<button class="sitem" data-act="shopsel" data-id="' + x.id + '" aria-pressed="' + (x.id === sel) + '">' + LC.shopIcon(cat, x.id) + '<span>' + x.name + '</span>' +
          (e ? '<span class="tagx">Aufgestellt</span>' : o ? '<span class="tagx">Gekauft</span>' : '<span class="pr">' + LC.coinSvg() + x.price + '</span>') + '</button>';
      }).join('') + '</div>' +
      '<div class="shopbar"><div class="info" role="status">' + (shop.msg || info) + '</div>' + btn + '<button class="btn alt" data-act="closeshop">Fertig</button></div></div>';
  }
  function shopBuy() {
    var cat = shop.cat, sel = shop.sel[cat], it = LC.SHOP[cat].items.filter(function (x) { return x.id === sel; })[0];
    if (S.owned[cat].indexOf(sel) >= 0 || S.coins < it.price) return;
    S.coins -= it.price; S.owned[cat].push(sel); S.equipped[cat] = sel; save(); snd('coin'); shop.msg = it.name + ' gekauft und aufgestellt!'; renderShop();
    refreshBehind();
  }
  function shopEquip() { var cat = shop.cat, sel = shop.sel[cat]; if (S.owned[cat].indexOf(sel) < 0) return; S.equipped[cat] = sel; save(); snd('tap'); shop.msg = ''; renderShop(); refreshBehind(); }
  function refreshBehind() { if (!$('#game').hidden) { renderRoom(); renderTop(); } else renderStart(); }

  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    var a = b.getAttribute('data-act'), d = b.dataset;
    switch (a) {
      case 'class': startClass(+d.k); break;
      case 'home': showStart(); break;
      case 'tab': tab = d.tab; snd('tap'); speak(LC.STATIONS[tab].label); renderTabs(); renderPanel(); break;
      case 'add': addDish(d.kind, b); break;
      case 'top': toggleTop(d.t, d.for, b); break;
      case 'sel': S.active = +d.id; snd('tap'); { var dd = activeDish(); if (dd) speak(LC.dishLabel(S.tray, dd)); }
        if (activeDish()) { var k = activeDish().kind; if (KIND[k].edit === 'sandwich' && lvl().stations.indexOf('zutaten') >= 0) tab = 'zutaten'; else if (KIND[k].edit === 'burger' && lvl().editBurger) tab = 'grill'; }
        renderTabs(); renderPanel(); renderTray(); renderDishbar(); save(); break;
      case 'pack': { var x = activeDish(); if (x) { x.pack = d.v; snd('tap'); speak(packText(x)); say('', ''); changed(); } break; }
      case 'extra': { var y = activeDish(); if (y) { LC.toggleExtra(y, d.e); snd(y.extras.indexOf(d.e) >= 0 ? 'tap' : 'off'); speak(LC.EXTRA[d.e].label); say('', ''); changed(); } break; }
      case 'remove': { var z = activeDish(); if (z && !busy) { S.tray = S.tray.filter(function (q) { return q.id !== z.id; }); S.active = S.tray.length ? S.tray[S.tray.length - 1].id : null; snd('off'); say('', ''); changed(); } break; }
      case 'serve': serve(); break;
      case 'scrl': scrollStep(); break;
      case 'bonzoom': bonBig = !bonBig; $('#bonCol').classList.toggle('big', bonBig); b.setAttribute('aria-expanded', bonBig); break;
      case 'settings': openSettings(); break;
      case 'font': S.settings.font = +d.n; applySettings(); save(); $$('.sizes button').forEach(function (q) { q.setAttribute('aria-pressed', q.dataset.n === d.n); }); break;
      case 'sw': { var id = d.id, on = b.getAttribute('aria-checked') !== 'true'; S.settings[id] = on; b.setAttribute('aria-checked', on); $('.t', b).textContent = on ? 'an' : 'aus';
        applySettings(); save(); if (id === 'syl') $('#pv').innerHTML = on ? LC.sylHtml('Ein Sandwich mit Käse und Gurke.') : 'Ein Sandwich mit Käse und Gurke.'; if (id === 'sound' && on) snd('tap'); if (id === 'speech' && on) speak('Ich lese dir die Knöpfe vor.'); break; }
      case 'closeset': $('#settings').hidden = true; if (!$('#game').hidden) renderBon(); break;
      case 'resetask': confirmBox('Wirklich alles löschen? Münzen, Einrichtung und Fortschritt gehen verloren.', 'Ja, löschen', function () {
        var keepSet = S.settings; S = LC.freshState(); S.settings = keepSet; save(); $('#settings').hidden = true; showStart(); }); break;
      case 'cno': $('#confirm').hidden = true; break;
      case 'cyes': { var fn = $('#confirm')._fn; $('#confirm').hidden = true; if (fn) fn(); break; }
      case 'shop': openShop(); break;
      case 'shopcat': shop.cat = d.c; shop.msg = ''; renderShop(); break;
      case 'shopsel': shop.sel[shop.cat] = d.id; shop.msg = ''; renderShop(); break;
      case 'buy': shopBuy(); break;
      case 'equip': shopEquip(); break;
      case 'closeshop': $('#shop').hidden = true; refreshBehind(); break;
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('#confirm').hidden) $('#confirm').hidden = true; else if (!$('#shop').hidden) { $('#shop').hidden = true; refreshBehind(); } else if (!$('#settings').hidden) $('#settings').hidden = true;
  });
  function fitScale() {
    var z = Math.min(window.innerWidth / 1280, window.innerHeight / 800); z = z >= 1.2 ? Math.round(Math.min(z, 2) * 20) / 20 : 1;
    document.documentElement.style.setProperty('--z', String(z));
  }
  fitScale();
  window.addEventListener('resize', function () { fitScale(); updateScroll(); /* Bon bei Drehung zurücksetzen */ if (bonBig && window.innerWidth > window.innerHeight) { bonBig = false; var b = $('#bonCol'); if (b) b.classList.remove('big'); } });

  /* ---------- Start ---------- */
  document.addEventListener('scroll', function (e) { if (e.target && e.target.id === 'panel') updateScroll(); }, true);
  function init() { load(); applySettings(); buildGame(); if (window.ResizeObserver) new ResizeObserver(updateScroll).observe($('#panel')); showStart(); }
  init();

  /* Testzugang (ohne Wirkung im normalen Spiel) */
  window.__lc = {
    state: function () { return S; }, order: curOrder, setFast: function (v) { fast = !!v; }, busy: function () { return busy; },
    serve: serve, save: save, reload: function () { load(); applySettings(); },
    solve: function () { var o = curOrder(); S.tray = LC.solve(S.klass, o).map(function (d) { d.id = S.uid++; return d; }); S.active = null; changed(); return o; },
    showStart: showStart, tab: function (t) { tab = t; renderTabs(); renderPanel(); }
  };
})();

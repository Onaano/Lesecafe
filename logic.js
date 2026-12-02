/* Lesecafé – Spiellogik ohne Oberfläche (auch in Node testbar). */
(function (root) {
  'use strict';
  var LC = root.LC = root.LC || {};
  var K = function () { return LC.KIND; };

  function uniq(a) { var o = []; (a || []).forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
  function eq(a, b) { return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  LC.esc = esc;

  /* ---------- Gerichte auf dem Tablett ---------- */
  LC.newDish = function (kind, id) {
    var k = K()[kind];
    return { id: id, kind: kind, toppings: (k.def || []).slice(), extras: [], pack: 'hier' };
  };
  LC.dishLabel = function (tray, d) {
    var same = tray.filter(function (x) { return x.kind === d.kind; });
    var n = K()[d.kind].label;
    return same.length > 1 ? n + ' ' + (same.indexOf(d) + 1) : n;
  };
  LC.toggleTopping = function (d, t) {
    var k = K()[d.kind]; if (!k.tops || k.tops.indexOf(t) < 0) return false;
    var i = d.toppings.indexOf(t); if (i >= 0) d.toppings.splice(i, 1); else d.toppings.push(t);
    return true;
  };
  LC.toggleExtra = function (d, e) {
    var k = K()[d.kind]; if (!k.ext || k.ext.indexOf(e) < 0) return false;
    var i = d.extras.indexOf(e); if (i >= 0) d.extras.splice(i, 1); else d.extras.push(e);
    return true;
  };

  /* ---------- Prüfung ---------- */
  function norm(it) {
    var k = K()[it.kind];
    return { kind: it.kind, tops: k.edit ? uniq(it.toppings).sort() : [], ex: uniq(it.extras).sort(), pack: it.pack || null, id: it.id };
  }
  function core(a, b) { return a.kind === b.kind && eq(a.tops, b.tops) && eq(a.ex, b.ex); }
  function packOk(e, a) { return e.pack === null || e.pack === a.pack; }

  /* Vergleicht die erwartete Lösung mit dem Tablett. Ergebnis: {ok, issues[], msg, hintItems[]} */
  LC.check = function (order, tray) {
    var E = order.items.map(function (x, i) { var n = norm(x); n.idx = i; return n; });
    var A = tray.map(norm), issues = [];
    if (!A.length) return { ok: false, empty: true, issues: [{ type: 'leer' }], msg: 'Auf dem Tablett liegt noch nichts. Lies zuerst den Bon.', hintItems: [] };
    var remE = E.slice(), remA = A.slice(), i, j;
    for (i = remE.length - 1; i >= 0; i--) {
      for (j = 0; j < remA.length; j++) if (core(remE[i], remA[j]) && packOk(remE[i], remA[j])) { remE.splice(i, 1); remA.splice(j, 1); break; }
    }
    var left = [];
    remE.forEach(function (e) {
      var j2 = -1, a;
      for (j = 0; j < remA.length; j++) if (remA[j].kind === e.kind) { j2 = j; break; }
      if (j2 < 0) { left.push(e); return; }
      a = remA.splice(j2, 1)[0];
      if (!eq(e.tops, a.tops)) issues.push({ type: 'zutaten', idx: e.idx, kind: e.kind });
      else if (!eq(e.ex, a.ex)) issues.push({ type: 'extras', idx: e.idx, kind: e.kind });
      else issues.push({ type: 'pack', idx: e.idx, kind: e.kind });
    });
    var kindsA = A.map(function (x) { return x.kind; });
    left.forEach(function (e) { issues.push({ type: kindsA.indexOf(e.kind) >= 0 ? 'menge' : 'fehlt', idx: e.idx, kind: e.kind }); });
    var kindsE = E.map(function (x) { return x.kind; });
    remA.forEach(function (a) { issues.push({ type: kindsE.indexOf(a.kind) >= 0 ? 'menge' : 'zuviel', id: a.id, kind: a.kind }); });
    if (!issues.length) return { ok: true, issues: [], msg: '', hintItems: [] };
    var order_ = ['fehlt', 'zuviel', 'menge', 'zutaten', 'extras', 'pack'], text = {
      fehlt: 'Es fehlt noch etwas. Lies den Bon noch einmal genau.',
      zuviel: 'Auf dem Tablett liegt etwas, das nicht bestellt wurde.',
      menge: 'Die Menge stimmt noch nicht. Zähle noch einmal nach.',
      zutaten: 'Bei einem Gericht stimmen die Zutaten noch nicht.',
      extras: 'Bei den Extras stimmt noch etwas nicht. Gehören sie zum richtigen Gericht?',
      pack: 'Hier essen oder zum Mitnehmen? Prüfe die Verpackung noch einmal.'
    };
    var types = order_.filter(function (t) { return issues.some(function (x) { return x.type === t; }); });
    var msg = (types.length === 1 && issues.length === 1 ? 'Fast geschafft! ' : 'Noch nicht ganz. ') + types.slice(0, 2).map(function (t) { return text[t]; }).join(' ');
    var hint = uniq(issues.filter(function (x) { return x.idx != null; }).map(function (x) { return x.idx; }));
    return { ok: false, issues: issues, msg: msg, hintItems: hint };
  };

  /* Welche Satznummern des Bons gehören zu den Lösungsgerichten? */
  LC.hintSentences = function (order, items) {
    var out = [];
    order.sent.forEach(function (s, i) { if ((s[1] || []).some(function (x) { return items.indexOf(x) >= 0; })) out.push(i); });
    return out;
  };

  /* ---------- Reihenfolge der Bons ---------- */
  LC.sig = function (o) { return o.items.map(function (x) { return x.kind; }).sort().join(','); };
  /* Eine volle Runde: jeder Bon genau einmal; gleiche Typen/Gerichtsmengen nicht direkt hintereinander */
  /* Schwierigkeit eines Klasse-1-Bons: 1 = kurze, lautgetreue Wörter; 2 = lange, zusammengesetzte oder englische/französische Wörter */
  var HARD = ['Schokokuchen', 'Apfelkuchen', 'Käsekuchen', 'Orangensaft', 'Apfelsaft', 'Croissant', 'Burger', 'Erdbeeren'];
  LC.tier = function (o) { return o.sent.some(function (p) { return HARD.indexOf(String(p[0]).replace(/[.\s]+$/, '')) >= 0; }) ? 2 : 1; };
  LC.buildQueue = function (klass, last, rng) {
    rng = rng || Math.random;
    var pool = LC.POOLS[klass].slice(), out = [], prev = last || null;
    while (pool.length) {
      var src = pool;
      if (klass === 1) {                                  /* Klasse 1: erst die leichten Wörter, dann die schwereren */
        var low = Math.min.apply(null, pool.map(LC.tier)); src = pool.filter(function (o) { return LC.tier(o) === low; });
      }
      var cand = src.filter(function (o) { return !prev || (o.type !== prev.type && LC.sig(o) !== LC.sig(prev)); });
      if (!cand.length) cand = src.filter(function (o) { return !prev || LC.sig(o) !== LC.sig(prev); });
      if (!cand.length) cand = pool.filter(function (o) { return !prev || LC.sig(o) !== LC.sig(prev); });
      if (!cand.length) cand = pool;
      var pick = cand[Math.floor(rng() * cand.length)];
      out.push(pick.id); pool.splice(pool.indexOf(pick), 1); prev = pick;
    }
    return out;
  };
  LC.orderById = function (klass, id) { return LC.POOLS[klass].filter(function (o) { return o.id === id; })[0]; };

  /* ---------- Spielstand ---------- */
  LC.freshState = function () {
    return {
      v: 1, coins: 0,
      owned: { lamp: ['std'], sign: ['std'], seat: ['std'] },
      equipped: { lamp: 'std', sign: 'std', seat: 'std' },
      settings: { font: 1, syl: false, sound: true, speech: false },
      klass: null, uid: 1, tray: [], active: null, attempts: 0,
      progress: { 1: LC.freshProg(), 2: LC.freshProg(), 3: LC.freshProg(), 4: LC.freshProg() }
    };
  };
  LC.freshProg = function () { return { queue: [], pos: 0, cycles: 0, paid: {}, solved: 0, last: null }; };

  /* Zuverlässiges Zusammenführen eines gespeicherten Stands mit den Standardwerten */
  LC.loadState = function (raw) {
    var s = LC.freshState(); if (!raw) return s;
    try {
      var r = typeof raw === 'string' ? JSON.parse(raw) : raw; if (!r || r.v !== 1) return s;
      if (typeof r.coins === 'number' && r.coins >= 0) s.coins = Math.floor(r.coins);
      LC.SHOP_ORDER.forEach(function (c) {
        var ids = LC.SHOP[c].items.map(function (i) { return i.id; });
        var o = (r.owned && r.owned[c] || []).filter(function (x) { return ids.indexOf(x) >= 0; });
        if (o.indexOf('std') < 0) o.unshift('std'); s.owned[c] = uniq(o);
        var e = r.equipped && r.equipped[c]; s.equipped[c] = (e && s.owned[c].indexOf(e) >= 0) ? e : 'std';
      });
      if (r.settings) { var st = r.settings;
        if ([1, 2, 3].indexOf(st.font) >= 0) s.settings.font = st.font;
        s.settings.syl = !!st.syl; s.settings.sound = st.sound !== false; s.settings.speech = !!st.speech; }
      [1, 2, 3, 4].forEach(function (k) {
        var p = r.progress && r.progress[k]; if (!p) return;
        var ids = LC.POOLS[k].map(function (o) { return o.id; });
        var q = (p.queue || []).filter(function (id) { return ids.indexOf(id) >= 0; });
        if (q.length === ids.length && uniq(q).length === q.length) { s.progress[k].queue = q; s.progress[k].pos = Math.max(0, Math.min(q.length, p.pos | 0)); }
        s.progress[k].cycles = Math.max(0, p.cycles | 0); s.progress[k].solved = Math.max(0, p.solved | 0);
        s.progress[k].paid = {}; Object.keys(p.paid || {}).forEach(function (id) { if (ids.indexOf(id) >= 0) s.progress[k].paid[id] = true; });
        s.progress[k].last = ids.indexOf(p.last) >= 0 ? p.last : null;
      });
      if ([1, 2, 3, 4].indexOf(r.klass) >= 0) s.klass = r.klass;
      s.uid = Math.max(1, r.uid | 0);
      if (Array.isArray(r.tray)) s.tray = r.tray.filter(function (d) { return d && K()[d.kind]; }).slice(0, LC.CFG.MAX_DISHES).map(function (d) {
        var k = K()[d.kind];
        return { id: d.id | 0, kind: d.kind, toppings: (d.toppings || []).filter(function (t) { return k.tops && k.tops.indexOf(t) >= 0; }),
          extras: (d.extras || []).filter(function (t) { return k.ext && k.ext.indexOf(t) >= 0; }), pack: d.pack === 'mit' ? 'mit' : 'hier' };
      });
      s.active = s.tray.some(function (d) { return d.id === r.active; }) ? r.active : null;
      s.attempts = Math.max(0, r.attempts | 0);
    } catch (e) { return LC.freshState(); }
    return s;
  };

  /* ---------- Silbenschrift ---------- */
  var V = 'aeiouyäöüAEIOUYÄÖÜ', DIG = ['sch', 'ch', 'ck', 'ph', 'qu', 'pf'];
  var EXC = { sandwich: ['sand', 'wich'], sandwiches: ['sand', 'wiches'], pommes: ['pom', 'mes'], ketchup: ['ket', 'chup'], croissant: ['crois', 'sant'], croissants: ['crois', 'sants'], muffin: ['muf', 'fin'], muffins: ['muf', 'fins'] };
  function isV(c) { return V.indexOf(c) >= 0; }
  LC.syllables = function (w) {
    var low = w.toLowerCase(); if (EXC[low]) { var p = EXC[low], o = [], at = 0; p.forEach(function (x) { o.push(w.substr(at, x.length)); at += x.length; }); return o; }
    var n = w.length, cuts = [], i = 0, groups = [];
    while (i < n) { if (isV(w[i])) { var s = i; while (i < n && isV(w[i])) i++; groups.push([s, i]); } else i++; }
    for (var g = 0; g < groups.length - 1; g++) {
      var a = groups[g][1], b = groups[g + 1][0], len = b - a;
      if (len === 0) { cuts.push(b); continue; }
      var cut = b - 1;                       // genau ein Konsonant: vor ihn
      if (len >= 2) { var tail = w.substr(b - 3, 3).toLowerCase(), tail2 = w.substr(b - 2, 2).toLowerCase();
        if (tail === 'sch') cut = b - 3; else if (DIG.indexOf(tail2) >= 0) cut = b - 2; if (cut < a) cut = a; }
      cuts.push(cut);
    }
    var out = [], prev = 0; cuts.forEach(function (c) { if (c > prev) { out.push(w.slice(prev, c)); prev = c; } });
    out.push(w.slice(prev)); return out;
  };
  /* Text → HTML mit abwechselnd gefärbten Silben (Bindestrich-Wörter werden getrennt behandelt) */
  LC.sylHtml = function (text) {
    var c = 0;
    return text.split(/(\s+)/).map(function (tok) {
      if (/^\s*$/.test(tok)) return tok;
      return tok.split(/([^A-Za-zÄÖÜäöüß])/).map(function (part) {
        if (!/^[A-Za-zÄÖÜäöüß]+$/.test(part)) return esc(part);
        return LC.syllables(part).map(function (s) { c++; return '<span class="sy' + (c % 2) + '">' + esc(s) + '</span>'; }).join('');
      }).join('');
    }).join('');
  };

  /* ---------- Pool-Prüfung (Text ↔ Lösung) ---------- */
  var NUM = { ein: 1, eine: 1, einen: 1, einem: 1, einer: 1, zwei: 2, drei: 3, vier: 4 };
  function allKindRe() { return Object.keys(K()).map(function (k) { return new RegExp(K()[k].re, 'i'); }); }
  LC.lintOrder = function (klass, o) {
    var errs = [], text = o.sent.map(function (s) { return s[0]; }).join(' '), low = text.toLowerCase(), lv = LC.LEVELS[klass];
    var counts = {}; o.items.forEach(function (it) { counts[it.kind] = (counts[it.kind] || 0) + 1; });
    if (o.items.length > LC.CFG.MAX_DISHES) errs.push('zu viele Gerichte');
    var res = allKindRe();
    Object.keys(K()).forEach(function (kind) {
      var perSent = [], found = false;
      o.sent.forEach(function (sn) {
        var st = sn[0], re = new RegExp(K()[kind].re, 'gi'), m, total = 0;
        while ((m = re.exec(st))) {
          found = true;
          var before = st.slice(0, m.index).split(/\s+/).filter(Boolean).slice(-3), n = 1;
          for (var b = before.length - 1; b >= 0; b--) {
            var tk = before[b], tl = tk.toLowerCase().replace(/[^a-zäöüß]/g, '');
            if (/[.,]$/.test(tk) && b < before.length - 1) break;
            if (tl === 'und') break;
            if (NUM[tl]) { n = NUM[tl]; break; }
            if (res.some(function (r) { return r.test(tl); })) break;
          }
          total += n;
        }
        perSent.push(total);
      });
      var want = counts[kind] || 0, sum = perSent.reduce(function (a, b) { return a + b; }, 0), mx = Math.max.apply(null, perSent);
      /* Rückbezüge in späteren Sätzen ("Der Burger ist ...") zählen nicht als neue Gerichte */
      var okCount = (sum === want || mx === want) && mx <= want;
      if (want && !found) errs.push('"' + kind + '" steht nicht im Text');
      if (!want && found) errs.push('"' + kind + '" steht im Text, fehlt aber in der Lösung');
      if (want && found && !okCount) errs.push('Menge von "' + kind + '": Text ' + sum + ' (max. ' + mx + '), Lösung ' + want);
    });
    /* Zutaten */
    var allowed = {}, needed = {};
    o.items.forEach(function (it) {
      var k = K()[it.kind];
      it.toppings.forEach(function (t) { allowed[t] = 1; if ((k.def || []).indexOf(t) < 0) needed[t] = 1; });
      (k.def || []).forEach(function (t) { if (it.toppings.indexOf(t) < 0) { allowed[t] = 1; needed[t] = 1; } });
      if (k.edit && !(klass >= 3 && k.edit === 'burger') && !(klass >= 2 && k.edit === 'sandwich')) {
        if (it.toppings.join() !== (k.def || []).join()) errs.push('Zutaten von ' + it.kind + ' in Klasse ' + klass + ' nicht änderbar');
      }
    });
    Object.keys(LC.TOP).forEach(function (t) {
      var m = new RegExp(LC.TOP[t].re, 'i').test(low);
      if (needed[t] && !m) errs.push('Zutat "' + t + '" fehlt im Text');
      if (m && !allowed[t]) errs.push('Zutat "' + t + '" im Text, aber nicht in der Lösung');
    });
    /* Extras */
    Object.keys(LC.EXTRA).forEach(function (e) {
      var has = o.items.some(function (it) { return it.extras.indexOf(e) >= 0; }), m = new RegExp(LC.EXTRA[e].re, 'i').test(low);
      if (has && !m) errs.push('Extra "' + e + '" fehlt im Text');
      if (m && !has) errs.push('Extra "' + e + '" im Text, aber nicht in der Lösung');
      if (has && !lv.extras) errs.push('Extras in Klasse ' + klass + ' nicht verfügbar');
    });
    /* Verpackung */
    var mit = o.items.some(function (i) { return i.pack === 'mit'; }), hier = o.items.some(function (i) { return i.pack === 'hier'; });
    if (mit && !/mitnehm|\bmit[.,]|\bmit$/i.test(text)) errs.push('Mitnehmen steht nicht im Text');
    if (/mitnehm|\bmit[.,]/i.test(text) && !mit) errs.push('Text nennt Mitnehmen, Lösung nicht');
    if (hier && !/\bhier\b/i.test(text)) errs.push('"hier" steht nicht im Text');
    if (/\bhier\b/i.test(text) && !hier) errs.push('Text nennt "hier", Lösung nicht');
    if ((mit || hier) && !lv.pack) errs.push('Verpackung in Klasse ' + klass + ' nicht verfügbar');
    /* Stationen */
    o.items.forEach(function (it) { if (lv.stations.indexOf(K()[it.kind].station) < 0) errs.push(it.kind + ' ist in Klasse ' + klass + ' nicht verfügbar'); });
    /* Satzverweise */
    o.sent.forEach(function (s) { (s[1] || []).forEach(function (n) { if (n < 0 || n >= o.items.length) errs.push('Satzverweis ' + n + ' ungültig'); }); });
    o.items.forEach(function (_, i) { if (!o.sent.some(function (s) { return (s[1] || []).indexOf(i) >= 0; })) errs.push('Gericht ' + i + ' ist keinem Satz zugeordnet'); });
    return errs;
  };

  /* Löst einen Bon über dieselben Funktionen, die das Spiel benutzt (für Tests) */
  LC.solve = function (klass, o) {
    var tray = [], uid = 1;
    o.items.forEach(function (it) {
      var d = LC.newDish(it.kind, uid++);
      if (K()[it.kind].edit) {
        K()[it.kind].tops.forEach(function (t) { var want = it.toppings.indexOf(t) >= 0, has = d.toppings.indexOf(t) >= 0; if (want !== has) LC.toggleTopping(d, t); });
      }
      (it.extras || []).forEach(function (e) { LC.toggleExtra(d, e); });
      if (it.pack === 'mit') d.pack = 'mit';
      tray.push(d);
    });
    return tray;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = LC;
})(typeof window !== 'undefined' ? window : globalThis);

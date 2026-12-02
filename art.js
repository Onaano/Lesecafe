/* Lesecafé – eigene SVG-Illustrationen (frontale, leicht erhöhte Sicht; Licht von links oben).
   Alle Zutaten werden von denselben Zeichenfunktionen erzeugt: Fach, Sandwich und Burger zeigen dieselbe Gurke. */
(function (root) {
  'use strict';
  var LC = root.LC = root.LC || {};
  var C = { cream: '#FFF4E1', petrol: '#17656A', turq: '#8ECBC4', tomato: '#D84B3E', mustard: '#E9AF46', ink: '#233039' };
  LC.COLORS = C;
  var _u = 0; function U(p) { return p + (++_u); }
  var SW = 2.4;                                   // Konturstärke
  function st(w) { return 'stroke="' + C.ink + '" stroke-width="' + (w || SW) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function g(inner, tr, cls, extra) { return '<g' + (tr ? ' transform="' + tr + '"' : '') + (cls ? ' class="' + cls + '"' : '') + (extra ? ' ' + extra : '') + '>' + inner + '</g>'; }
  function svg(inner, vb, cls, attrs) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" class="' + (cls || '') + '" ' + (attrs || 'aria-hidden="true" focusable="false"') + '>' + inner + '</svg>'; }
  function ell(cx, cy, rx, ry, fill, w, extra) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" ' + (w === 0 ? '' : st(w)) + (extra ? ' ' + extra : '') + '/>'; }
  function path(d, fill, w, extra) { return '<path d="' + d + '" fill="' + fill + '" ' + (w === 0 ? '' : st(w)) + (extra ? ' ' + extra : '') + '/>'; }
  function rect(x, y, w, h, fill, r, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" ' + (sw === 0 ? '' : st(sw)) + '/>'; }
  function circ(cx, cy, r, fill, w) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" ' + (w === 0 ? '' : st(w)) + '/>'; }

  /* ================= Zutaten (Einzelstücke, Draufsicht leicht schräg) ================= */
  var Z = {
    gurke: function (x, y, s) {                       // Gurkenscheibe: dunkle Schale, helles Fruchtfleisch, Kernring
      s = s || 1;
      return g(ell(0, 0, 17, 15, '#5E9E46', 1.8) + ell(0, 0, 12.5, 10.8, '#CFE8A5', 0) + ell(0, 0, 7, 6, '#E4F2C4', 0) +
        circ(-3, -2, 1.3, '#8CBF63', 0) + circ(3, 2, 1.3, '#8CBF63', 0) + circ(2, -3.5, 1.2, '#8CBF63', 0) + circ(-3.5, 3, 1.2, '#8CBF63', 0), 'translate(' + x + ' ' + y + ') scale(' + s + ')');
    },
    tomate: function (x, y, s) {                      // Tomatenscheibe: rot, helle Kammern, Kerne
      s = s || 1;
      return g(ell(0, 0, 18, 16, C.tomato, 1.8) + ell(0, 0, 13.5, 11.5, '#F08A7B', 0) +
        '<path d="M0 -10 L0 10 M-11 -3 L11 3 M-11 3 L11 -3" stroke="#FBD1C9" stroke-width="2" stroke-linecap="round"/>' +
        circ(-6, -4, 1.6, '#F6E3A3', 0) + circ(6, -4, 1.6, '#F6E3A3', 0) + circ(-6, 5, 1.6, '#F6E3A3', 0) + circ(6, 5, 1.6, '#F6E3A3', 0), 'translate(' + x + ' ' + y + ') scale(' + s + ')');
    },
    kaese: function (x, y, s) {                       // Käsescheibe: Quadrat mit Löchern und Ecke
      s = s || 1;
      return g(path('M-17 -14 L17 -14 L17 5 L8 14 L-17 14 Z', '#F3C13F', 1.8) + path('M8 14 L8 5 L17 5 Z', '#E2A92A', 1.4) +
        circ(-8, -5, 3.2, '#D9A024', 0) + circ(6, -4, 2.2, '#D9A024', 0) + circ(-6, 6, 2.2, '#D9A024', 0) + circ(2, 5, 1.6, '#D9A024', 0), 'translate(' + x + ' ' + y + ') scale(' + s + ')');
    },
    salat: function (x, y, s) {                       // Salatblatt: wellig, Rippen
      s = s || 1;
      return g(path('M-20 4 C-24 -8 -12 -16 -4 -12 C2 -20 16 -16 14 -8 C24 -8 22 6 12 8 C8 16 -6 14 -10 10 C-16 14 -22 10 -20 4 Z', '#86C25A', 1.8) +
        '<path d="M-14 4 C-4 0 4 -2 16 -3 M-4 1 C-6 -4 -8 -7 -9 -9 M3 -1 C3 -6 5 -9 7 -12" stroke="#4E8E32" stroke-width="1.8" fill="none" stroke-linecap="round"/>', 'translate(' + x + ' ' + y + ') scale(' + s + ')');
    },
    schinken: function (x, y, s) {                    // Schinkenscheibe: rosa mit Streifen und Rand
      s = s || 1;
      return g(path('M-19 -8 C-10 -14 -2 -4 6 -10 C12 -13 19 -9 19 -4 C19 4 14 10 5 8 C-3 12 -10 6 -19 9 Z', '#E9908C', 1.8) +
        '<path d="M-14 -2 C-6 -6 0 2 8 -3 M-12 4 C-4 2 2 6 12 3" stroke="#F6C3BF" stroke-width="2.4" fill="none" stroke-linecap="round"/>', 'translate(' + x + ' ' + y + ') scale(' + s + ')');
    }
  };

  /* Zutatenfach: Wanne mit einem Haufen der Zutat (dieselben Stücke wie auf dem Gericht) */
  function bin(t) {
    var pile = { gurke: Z.gurke(40, 30, .8) + Z.gurke(62, 34, .8) + Z.gurke(82, 30, .8) + Z.gurke(51, 24, .8) + Z.gurke(72, 22, .8),
      tomate: Z.tomate(42, 30, .85) + Z.tomate(76, 31, .85) + Z.tomate(58, 23, .85),
      kaese: g(Z.kaese(0, 0, .8), 'translate(44 31) rotate(-8)') + g(Z.kaese(0, 0, .8), 'translate(72 31) rotate(6)') + g(Z.kaese(0, 0, .8), 'translate(58 23) rotate(-2)'),
      salat: Z.salat(40, 30, 1) + Z.salat(76, 30, 1) + Z.salat(58, 22, 1.05),
      schinken: Z.schinken(42, 31, .9) + Z.schinken(76, 31, .9) + Z.schinken(58, 23, .95) }[t];
    return svg(
      ell(62, 76, 52, 8, C.ink, 0, 'opacity=".16"') +
      path('M10 36 L110 36 L102 74 Q100 78 94 78 L26 78 Q20 78 18 74 Z', C.petrol, 2.4) +
      rect(10, 30, 100, 12, '#2C8A8F', 5, 2.4) +                      // Wannenrand (Licht links oben)
      path('M16 38 L104 38 L100 44 L20 44 Z', '#0F4F53', 0) +
      g(pile, 'translate(2 0)') +
      rect(10, 30, 100, 12, 'none', 5, 2.4) + path('M14 33 L100 33', 'none', 0, 'stroke="#A8DAD5" stroke-width="2" stroke-linecap="round"'),
      '0 0 120 86', 'bin');
  }

  /* ================= Stapel: Sandwich und Burger ================= */
  var H = { bread: 13, bun: 12, patty: 12, gurke: 8, tomate: 8, kaese: 6, salat: 7, schinken: 6 };
  function layer(t, y, cls) {                          // y = Oberkante der Schicht; Rückgabe SVG
    var s = '';
    switch (t) {
      case 'gurke': s = [-27, -9, 9, 27].map(function (x, i) { return g(Z.gurke(0, 0, 1), 'translate(' + x + ' ' + (y + 5 + (i % 2)) + ') scale(.98 .42)'); }).join(''); break;
      case 'tomate': s = [-25, 0, 25].map(function (x) { return g(Z.tomate(0, 0, 1), 'translate(' + x + ' ' + (y + 5) + ') scale(1.18 .5)'); }).join(''); break;
      case 'kaese': s = path('M-38 ' + (y + 1) + ' L36 ' + (y + 1) + ' L36 ' + (y + 6) + ' L-38 ' + (y + 6) + ' Z', '#F3C13F', 1.8) +
        path('M26 ' + (y + 6) + ' L40 ' + (y + 6) + ' L33 ' + (y + 14) + ' Z', '#E2A92A', 1.4) + circ(-24, y + 3.6, 1.5, '#D9A024', 0) + circ(-4, y + 3.6, 1.2, '#D9A024', 0) + circ(14, y + 3.6, 1.5, '#D9A024', 0); break;
      case 'salat': s = path('M-41 ' + (y + 5) + ' q5 -9 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 L41 ' + (y + 7) + ' q-5 3 -10 0 t-10 0 t-10 0 t-10 0 t-10 0 t-10 0 t-10 0 t-10 0 Z', '#86C25A', 1.8); break;
      case 'schinken': s = path('M-39 ' + (y + 2) + ' q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 L38 ' + (y + 6) + ' q-6 3 -12 0 t-12 0 t-12 0 t-12 0 t-12 0 t-12 0 Z', '#E9908C', 1.8) +
        '<path d="M-30 ' + (y + 4) + ' L30 ' + (y + 4) + '" stroke="#F6C3BF" stroke-width="1.8" stroke-linecap="round"/>'; break;
      case 'patty': s = rect(-37, y, 74, H.patty, '#6B3E2A', 6, 2.2) + '<path d="M-24 ' + (y + 3) + ' L-18 ' + (y + 9) + ' M-8 ' + (y + 3) + ' L-2 ' + (y + 9) + ' M8 ' + (y + 3) + ' L14 ' + (y + 9) + ' M24 ' + (y + 3) + ' L30 ' + (y + 9) + '" stroke="#3B2016" stroke-width="2.4" stroke-linecap="round"/>' + '<path d="M-30 ' + (y + 2.5) + ' L30 ' + (y + 2.5)+ '" stroke="#8A5A3E" stroke-width="1.6" stroke-linecap="round"/>'; break;
      case 'brotU': s = rect(-39, y, 78, H.bread, '#B9772F', 5, 2.2) + rect(-35, y + 2.5, 70, H.bread - 5, '#F6DFAE', 3, 0); break;
      case 'brotO': s = path('M-39 ' + (y + 13) + ' L-39 ' + (y + 7) + ' Q-43 ' + (y - 4) + ' -28 ' + (y - 6) + ' Q0 ' + (y - 11) + ' 28 ' + (y - 6) + ' Q43 ' + (y - 4) + ' 39 ' + (y + 7) + ' L39 ' + (y + 13) + ' Z', '#C98B45', 2.2) +
        '<path d="M-30 ' + (y - 1) + ' Q-12 ' + (y - 6) + ' 6 ' + (y - 5) + '" stroke="#E7B574" stroke-width="3" fill="none" stroke-linecap="round"/>' + rect(-35, y + 8, 70, 4, '#F6DFAE', 2, 0); break;
      case 'bunU': s = path('M-38 ' + y + ' L38 ' + y + ' L38 ' + (y + 6) + ' Q38 ' + (y + 12) + ' 30 ' + (y + 12) + ' L-30 ' + (y + 12) + ' Q-38 ' + (y + 12) + ' -38 ' + (y + 6) + ' Z', '#D98B3A', 2.2); break;
      case 'bunO': s = path('M-39 ' + (y + 24) + ' L-39 ' + (y + 18) + ' C-44 ' + (y - 2) + ' -20 ' + (y - 4) + ' 0 ' + (y - 4) + ' C20 ' + (y - 4) + ' 44 ' + (y - 2) + ' 39 ' + (y + 18) + ' L39 ' + (y + 24) + ' Z', '#E5A04F', 2.2) +
        '<path d="M-30 ' + (y + 8) + ' Q-22 ' + (y + 1) + ' -8 ' + (y + 0) + '" stroke="#F2C17C" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
        [[-20, 9], [-6, 4], [10, 5], [22, 11], [-2, 14], [-26, 16], [16, 18]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + (y + p[1]) + '" rx="3.2" ry="1.8" fill="#FFF1D0" transform="rotate(-20 ' + p[0] + ' ' + (y + p[1]) + ')"/>'; }).join(''); break;
    }
    return '<g class="ly' + (cls ? ' ' + cls : '') + '" data-t="' + t + '">' + s + '</g>';
  }
  var BURGER_ORDER = ['salat', 'tomate', 'patty', 'kaese', 'gurke'];
  function stack(d, baseY, newTop) {
    var out = '', y = baseY, parts = [], i;
    if (d.kind === 'burger') {
      parts.push({ t: 'bunU', h: 12 });
      BURGER_ORDER.forEach(function (t) { if (t === 'patty' || d.toppings.indexOf(t) >= 0) parts.push({ t: t, h: H[t] }); });
      parts.push({ t: 'bunO', h: 0, top: true });
    } else {
      parts.push({ t: 'brotU', h: H.bread });
      d.toppings.forEach(function (t) { parts.push({ t: t, h: H[t] }); });
      parts.push({ t: 'brotO', h: 0, top: true });
    }
    var total = 0; parts.forEach(function (p) { total += p.h; });
    var yy = baseY - total;                          // Oberkante des Stapels (ohne Deckel)
    parts.reverse().forEach(function (p) { /* von unten nach oben zeichnen */ });
    var order = parts.slice().reverse(), cur = baseY, drawn = [];
    order.forEach(function (p) {
      if (p.top) { drawn.push({ p: p, y: baseY - total - (d.kind === 'burger' ? 24 : 13) + 0 }); }
      else { cur -= p.h; drawn.push({ p: p, y: cur }); }
    });
    drawn.forEach(function (o) { out += layer(o.p.t, o.y, newTop === o.p.t ? 'newly' : ''); });
    return out;
  }

  /* ================= Speisen (Fuß der Zeichnung = y 0) ================= */
  var F = {
    apfelkuchen: function () {                          // runder Tortenspitz mit Gitter, Apfelstücke im Rand
      var cl = U('ak');
      return '<clipPath id="' + cl + '"><path d="M-42 -20 Q0 -6 42 -20 L0 -56 Z"/></clipPath>' +
        path('M-42 -20 L-42 -6 Q0 8 42 -6 L42 -20 Q0 -6 -42 -20 Z', '#C98B45', 2.2) +
        path('M-38 -14 Q0 -2 38 -14 L38 -10 Q0 3 -38 -10 Z', '#E9C984', 0) +
        [[-26, -10], [-8, -6], [10, -6], [27, -10]].map(function (p) { return circ(p[0], p[1], 2.4, '#FBEFC6', 0); }).join('') +
        path('M-42 -20 Q0 -6 42 -20 L0 -56 Z', '#E2A758', 2.2) +
        '<g clip-path="url(#' + cl + ')" stroke="#F6D28C" stroke-width="3.6" stroke-linecap="round">' +
        '<path d="M-60 -26 L30 -62 M-48 -14 L42 -50 M-38 -2 L50 -38 M-20 6 L56 -26"/><path d="M60 -26 L-30 -62 M48 -14 L-42 -50 M38 -2 L-50 -38 M20 6 L-56 -26"/></g>' +
        path('M-42 -20 Q0 -6 42 -20', 'none', 0, 'stroke="#B9772F" stroke-width="6" stroke-linecap="round"') +
        path('M-42 -20 Q0 -6 42 -20 L0 -56 Z', 'none', 2.2) +
        '<path d="M-10 -40 L-2 -50" stroke="#FBEFC6" stroke-width="2" stroke-linecap="round"/>';
    },
    schokokuchen: function () {                        // hoher Block mit Schichten, Glasur und Tropfen
      return rect(-34, -36, 68, 36, '#5B3322', 4, 2.4) +
        rect(-34, -20, 68, 6, '#F0D7A8', 0, 0) + '<path d="M-34 -20 L34 -20 M-34 -14 L34 -14" stroke="' + C.ink + '" stroke-width="1.6"/>' +
        rect(-34, -33, 68, 7, '#7A4630', 0, 0) +
        path('M-34 -36 L34 -36 L28 -48 L-28 -48 Z', '#3B2016', 2.4) +
        path('M-34 -36 L34 -36 L34 -32 Q30 -26 28 -32 Q26 -24 21 -32 L14 -32 Q11 -22 7 -32 L-4 -32 Q-8 -24 -12 -32 L-22 -32 Q-26 -22 -30 -32 L-34 -32 Z', '#3B2016', 2) +
        '<path d="M-24 -44 L-6 -44" stroke="#7A4630" stroke-width="2.6" stroke-linecap="round"/>' +
        [[-14, -46], [4, -45], [18, -46]].map(function (p) { return '<rect x="' + p[0] + '" y="' + (p[1] - 5) + '" width="3.4" height="9" rx="1.6" fill="#8A5538" transform="rotate(' + (p[0] * 3) + ' ' + p[0] + ' ' + p[1] + ')"/>'; }).join('');
    },
    kaesekuchen: function () {                        // flaches Dreieck mit Keksboden und goldener Oberkante
      return path('M-46 0 L46 0 L46 -30 Q44 -36 38 -34 Z', '#F8E6A0', 2.4) +
        path('M-46 0 L46 0 L46 -9 L-40 -9 Z', '#D9B77A', 2.2) +
        '<path d="M-40 -9 L40 -9" stroke="' + C.ink + '" stroke-width="1.6"/>' +
        path('M-44 -3 L38 -34', 'none', 0, 'stroke="#E2B24E" stroke-width="5" stroke-linecap="round"') +
        [[-18, -16], [4, -17], [24, -20], [10, -26], [32, -26]].map(function (p) { return circ(p[0], p[1], 1.6, '#FFF9DA', 0); }).join('') +
        '<path d="M-6 -22 L8 -27" stroke="#FFF9DA" stroke-width="2.4" stroke-linecap="round"/>';
    },
    brezel: function () {                              // Brezelknoten mit Salzkörnern
      var d1 = 'M-26 -4 C-48 -14 -40 -50 -14 -46 C-2 -44 4 -30 0 -22 C-2 -16 -8 -14 -10 -18';
      var arms = 'M-26 -4 C-12 -30 12 -30 26 -4 M-26 -4 C-14 -2 -8 -14 0 -22 C6 -30 18 -50 36 -42 C52 -30 40 -8 26 -4';
      var full = 'M-28 -4 C-52 -16 -38 -52 -12 -48 C4 -46 8 -30 0 -22 C-8 -12 4 -2 26 -6 M28 -4 C52 -16 38 -52 12 -48 C-4 -46 -8 -30 0 -22 C8 -12 -4 -2 -26 -6';
      return '<path d="' + full + '" fill="none" stroke="' + C.ink + '" stroke-width="16" stroke-linecap="round"/>' +
        '<path d="' + full + '" fill="none" stroke="#B9702F" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="' + full + '" fill="none" stroke="#D9944A" stroke-width="4" stroke-linecap="round" transform="translate(-1.5 -2)"/>' +
        [[-30, -34], [-18, -44], [0, -24], [20, -42], [32, -32], [-4, -8], [14, -10], [-30, -14]].map(function (p) { return '<rect x="' + (p[0] - 2) + '" y="' + (p[1] - 1) + '" width="4" height="2.4" rx="1" fill="#FFFDF5"/>'; }).join('');
    },
    croissant: function () {                           // Hörnchen: radiale Teigwülste entlang eines Bogens
      var cx0 = 0, cy0 = 6, R = 36, out = ell(0, -2, 46, 5, '#B9772F', 0, 'opacity=".25"');
      [[78, 6.5, 11, '#D08E30'], [56, 10, 15, '#DC9B38'], [28, 13, 19, '#E6A845']].forEach(function (p) {
        [-1, 1].forEach(function (s) {
          var a = p[0] * Math.PI / 180, x = +(s * R * Math.sin(a)).toFixed(1), y = +(cy0 - R * Math.cos(a)).toFixed(1);
          out += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + p[1] + '" ry="' + p[2] + '" fill="' + p[3] + '" ' + st(2.3) + ' transform="rotate(' + (s * p[0]) + ' ' + x + ' ' + y + ')"/>';
        });
      });
      out += '<ellipse cx="0" cy="' + (cy0 - R) + '" rx="15" ry="21" fill="#EDB556" ' + st(2.3) + '/>';
      return out + '<path d="M-6 -45 Q0 -50 7 -47 M-26 -41 Q-20 -46 -14 -45 M14 -45 Q20 -46 26 -41" fill="none" stroke="#FBE3A6" stroke-width="3.4" stroke-linecap="round"/>';
    },
    muffin: function () {                              // Papierförmchen und Kuppel mit Schokostücken
      return path('M-22 0 L22 0 L28 -22 L-28 -22 Z', C.petrol, 2.4) + '<path d="M-14 -2 L-17 -20 M-5 -2 L-6 -20 M5 -2 L6 -20 M14 -2 L17 -20" stroke="#2C8A8F" stroke-width="2.4"/>' +
        path('M-32 -20 C-42 -46 -14 -60 0 -56 C14 -60 42 -46 32 -20 Z', '#C98B4B', 2.4) +
        '<path d="M-24 -40 Q-16 -52 -4 -52" stroke="#E1AC72" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
        [[-14, -38], [6, -46], [18, -34], [-4, -28], [22, -24], [-22, -26]].map(function (p) { return '<rect x="' + (p[0] - 2.6) + '" y="' + (p[1] - 2.6) + '" width="5.2" height="5.2" rx="1.2" fill="#3B2016" transform="rotate(25 ' + p[0] + ' ' + p[1] + ')"/>'; }).join('');
    },
    apfel: function () {
      return ell(0, -22, 26, 24, '#C93A3A', 2.4) + path('M-4 -44 C-2 -38 2 -38 4 -44', '#A52E2E', 0) +
        '<path d="M-22 -34 Q-18 -44 -8 -44" stroke="#EE8B84" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M0 -44 Q1 -52 5 -56" stroke="#6B3E2A" stroke-width="3.6" fill="none" stroke-linecap="round"/>' +
        path('M4 -52 C12 -62 24 -58 26 -52 C18 -46 10 -46 4 -52 Z', '#6FAF4B', 2);
    },
    banane: function () {
      return path('M-40 -34 C-34 -4 20 -2 42 -38 C44 -44 38 -46 36 -42 C16 -14 -22 -14 -34 -42 C-38 -46 -42 -40 -40 -34 Z', '#F2C94C', 2.4) +
        path('M-40 -34 C-42 -38 -40 -46 -34 -46 L-33 -41 Z', '#6B4A2A', 2) + path('M42 -38 C44 -42 44 -46 40 -46 L36 -42 Z', '#6B4A2A', 2) +
        '<path d="M-30 -30 C-18 -14 8 -12 24 -22" stroke="#FBE6A0" stroke-width="3" fill="none" stroke-linecap="round"/>';
    },
    erdbeeren: function () {
      function eb(x, y, s) { return g(path('M0 0 C-16 -6 -18 -26 -8 -34 C-2 -38 2 -38 8 -34 C18 -26 16 -6 0 0 Z', '#E0364B', 2.2) +
        [[-6, -22], [4, -24], [-1, -14], [7, -14], [-8, -12], [0, -29]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="1.2" ry="1.8" fill="#FBE3A0"/>'; }).join('') +
        path('M-10 -34 L-4 -38 L0 -34 L4 -38 L10 -34 L4 -31 L0 -28 L-4 -31 Z', '#5FA03F', 2), 'translate(' + x + ' ' + y + ') scale(' + s + ')'); }
      return eb(-24, -2, 1) + eb(22, -2, 1) + eb(0, -10, 1.12);
    },
    pommes: function (extras) {
      var sticks = [[-18, -50, -12], [-10, -58, -5], [-2, -62, 2], [8, -56, 8], [16, -50, 14], [-14, -44, -8], [4, -48, 3], [12, -42, 10]].map(function (s) {
        return '<rect x="' + (s[0] - 3.4) + '" y="' + s[1] + '" width="7" height="34" rx="2" fill="#F2C14E" ' + st(1.8) + ' transform="rotate(' + s[2] + ' ' + s[0] + ' ' + (s[1] + 34) + ')"/>'; }).join('');
      return sticks + path('M-24 0 L24 0 L30 -30 L-30 -30 Z', C.tomato, 2.4) + rect(-27, -20, 54, 9, C.cream, 0, 1.6).replace('rx="0"', '') +
        '<path d="M-24 -4 L24 -4" stroke="#F08A7B" stroke-width="2.4" opacity="0"/>';
    }
  };

  /* ================= Getränke ================= */
  var DR = {
    apfelsaft:   { fill: '#E8B84A', top: '#F2D27A' },
    orangensaft: { fill: '#F08A24', top: '#F7AE5C' },
    milch:       { fill: '#FBF7EE', top: '#FFFFFF' },
    kakao:       { fill: '#7A4A2D', top: '#9A6540' },
    wasser:      { fill: '#BFE6F0', top: '#E3F5FA' }
  };
  function cup(kind, pack, extras, fillAnim) {
    var d = DR[kind], id = U('cu'), out = '';
    if (pack === 'mit') {                              // Pappbecher mit Deckel; Banderole in Getränkefarbe
      out += path('M-24 0 L24 0 L28 -62 L-28 -62 Z', C.cream, 2.4) + path('M-25 -22 L25 -22 L26 -40 L-26 -40 Z', d.fill, 2) +
        '<path d="M-20 -50 L-18 -6" stroke="#FFFFFF" stroke-width="3" opacity=".55" stroke-linecap="round"/>' +
        rect(-31, -70, 62, 10, C.petrol, 4, 2.4) + rect(-26, -76, 52, 8, '#2C8A8F', 3, 2.4);
    } else {
      out += '<clipPath id="' + id + '"><path d="M-24 -64 L24 -64 L18 0 L-18 0 Z"/></clipPath>' +
        path('M-24 -64 L24 -64 L18 0 L-18 0 Z', '#F7FBFB', 2.4) +
        '<g clip-path="url(#' + id + ')"><g class="' + (fillAnim ? 'fillup' : '') + '"><rect x="-26" y="-52" width="52" height="54" fill="' + d.fill + '"/>' +
        '<rect x="-26" y="-52" width="52" height="6" fill="' + d.top + '"/>' +
        (kind === 'wasser' ? '<circle cx="-8" cy="-26" r="2.4" fill="#fff"/><circle cx="6" cy="-14" r="2" fill="#fff"/><circle cx="10" cy="-36" r="1.8" fill="#fff"/>' : '') +
        (kind === 'kakao' ? '<rect x="-26" y="-60" width="52" height="12" fill="#FFF4E1"/><path d="M-12 -58 L-6 -52 M4 -58 L10 -52" stroke="#7A4A2D" stroke-width="2"/>' : '') +
        '<path d="M-17 -44 L-12 -6" stroke="#FFFFFF" stroke-width="3" opacity=".5" stroke-linecap="round"/></g></g>' +
        path('M-24 -64 L24 -64 L18 0 L-18 0 Z', 'none', 2.4) + '<ellipse cx="0" cy="-64" rx="24" ry="4" fill="none" ' + st(2) + '"/>' +
        (kind === 'orangensaft' ? g(circ(0, 0, 11, '#F7A233', 2) + circ(0, 0, 7, '#FBD08A', 0) + '<path d="M0 -7 L0 7 M-7 0 L7 0 M-5 -5 L5 5 M-5 5 L5 -5" stroke="#F7A233" stroke-width="1.4"/>', 'translate(20 -66)') : '') +
        (kind === 'apfelsaft' ? g(path('M-8 0 A10 10 0 0 1 8 0 Z', '#C93A3A', 2) + path('M-5 -1 A6 6 0 0 1 5 -1 Z', '#F6E7B8', 0), 'translate(20 -66) rotate(-25)') : '');
    }
    if (extras && extras.indexOf('strohhalm') >= 0) {
      var top = pack === 'mit' ? -78 : -66;
      out += '<path d="M6 ' + (top + 14) + ' L14 ' + (top - 24) + ' L22 ' + (top - 28) + '" fill="none" stroke="' + C.ink + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M6 ' + (top + 14) + ' L14 ' + (top - 24) + ' L22 ' + (top - 28) + '" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M8.4 ' + (top + 2) + ' L10.8 ' + (top - 10) + ' M12.6 ' + (top - 18) + ' L14 ' + (top - 24) + '" fill="none" stroke="' + C.tomato + '" stroke-width="3.6" stroke-linecap="round"/>';
    }
    return out;
  }

  /* Soße (Ketchup) als roter Klecks neben dem Gericht */
  function ketchup() { return g(path('M-14 0 C-18 -8 -8 -16 0 -12 C8 -18 20 -10 14 -2 C10 4 -8 6 -14 0 Z', '#D8322A', 2) + '<path d="M-6 -8 Q0 -12 6 -9" stroke="#F58C84" stroke-width="2.2" fill="none" stroke-linecap="round"/>', 'translate(46 -2) scale(.8)'); }

  /* ================= Verpackung und Gericht ================= */
  function plate() {
    return ell(76, 109, 56, 10, C.ink, 0, 'opacity=".16"') + ell(70, 101, 58, 13, '#FFFFFF', 2.4) + ell(70, 100, 46, 9, C.cream, 0) + '<ellipse cx="70" cy="100" rx="46" ry="9" fill="none" stroke="' + C.turq + '" stroke-width="3"/>';
  }
  function boxBack() {
    return ell(78, 114, 56, 8, C.ink, 0, 'opacity=".16"') +
      '<g class="lid-open">' + path('M30 84 L110 84 L102 34 L38 34 Z', C.cream, 2.4) + path('M34 70 L106 70 L104 58 L36 58 Z', C.petrol, 0) + '</g>' +
      path('M22 90 L118 90 L112 80 L28 80 Z', '#D9CBB0', 2.2);
  }
  function boxFront() {
    return path('M16 90 L124 90 L116 116 L24 116 Z', C.cream, 2.4) + path('M18 98 L122 98 L120 106 L20 106 Z', C.petrol, 0) +
      path('M98 90 L124 90 L116 116 L92 116 Z', C.ink, 0, 'opacity=".08"') +
      '<g class="lid-closed">' + path('M30 84 L110 84 L124 108 L16 108 Z', C.cream, 2.4) + path('M34 92 L106 92 L110 100 L30 100 Z', C.petrol, 0) + circ(70, 100, 3.4, C.tomato, 1.6) + '</g>';
  }
  /* d = {kind,toppings,extras,pack}; opts = {closing, fill, newTop, label} */
  LC.dishSvg = function (d, o) {
    o = o || {}; var k = LC.KIND[d.kind], out = '', inner = '', cls = 'dish' + (o.closing ? ' closing' : '');
    if (k.group === 'getraenk') {
      out += ell(76, 108, 40, 7, C.ink, 0, 'opacity=".16"') + g(cup(d.kind, d.pack, d.extras, o.fill), 'translate(70 104)', 'food');
    } else {
      var mit = d.pack === 'mit', base = mit ? 92 : 98;
      out += mit ? boxBack() : plate();
      if (k.edit) inner = stack(d, 0, o.newTop); else inner = (k.group === 'beilage') ? F.pommes() : F[d.kind]();
      var sc = k.edit ? 1 : 1;
      out += g(inner, 'translate(70 ' + base + ') scale(' + sc + ')', 'food');
      if (d.extras.indexOf('ketchup') >= 0) out += g(ketchup(), 'translate(70 ' + (mit ? 98 : 102) + ')', 'extra');
      if (mit) out += boxFront();
    }
    return svg(out, '0 0 140 126', cls);
  };
  /* Kleines Bild einer Speise auf einem Teller-Ausschnitt (Vitrine, Stationen) */
  LC.foodIcon = function (kind, withPlate) {
    var k = LC.KIND[kind], d = LC.newDish(kind, 0), inner;
    if (k.group === 'getraenk') return svg(g(cup(kind, 'hier', [], false), 'translate(70 106)'), '0 0 140 126', 'foodicon');
    if (k.edit) inner = stack(d, 0); else inner = (k.group === 'beilage') ? F.pommes() : F[kind]();
    return svg((withPlate === false ? '' : ell(76, 109, 56, 10, C.ink, 0, 'opacity=".14"') + ell(70, 101, 58, 13, '#FFFFFF', 2.4) + ell(70, 100, 46, 9, C.cream, 0) + '<ellipse cx="70" cy="100" rx="46" ry="9" fill="none" stroke="' + C.turq + '" stroke-width="3"/>') + g(inner, 'translate(70 98)'), '0 0 140 126', 'foodicon');
  };
  LC.binSvg = bin;
  LC.topIcon = function (t, state) {                    // kleines Zutatensymbol für Schalter
    var inner = { gurke: Z.gurke(30, 28, 1.05), tomate: Z.tomate(30, 28, 1.05), kaese: Z.kaese(30, 28, 1.05), salat: Z.salat(30, 28, 1.25), schinken: Z.schinken(30, 28, 1.2) }[t];
    return svg(inner, '0 0 60 56', 'topicon');
  };

  /* Getränkeflaschen/-krüge der Getränkestation */
  LC.drinkIcon = function (kind) {
    var d = DR[kind], o = '';
    o += ell(48, 104, 30, 6, C.ink, 0, 'opacity=".16"');
    if (kind === 'apfelsaft' || kind === 'orangensaft') {
      o += path('M32 100 L32 44 Q32 36 38 32 L38 14 L58 14 L58 32 Q64 36 64 44 L64 100 Q64 104 60 104 L36 104 Q32 104 32 100 Z', '#FDFCF6', 2.4) +
        path('M34 52 L62 52 L62 100 Q62 102 60 102 L36 102 Q34 102 34 100 Z', d.fill, 0) + rect(36, 6, 24, 10, C.tomato, 3, 2.4) +
        (kind === 'orangensaft' ? g(circ(0, 0, 11, '#F7A233', 2) + circ(0, 0, 6.5, '#FBD08A', 0) + '<path d="M0 -6 L0 6 M-6 0 L6 0" stroke="#F7A233" stroke-width="1.4"/>', 'translate(48 78)') :
          g(ell(0, 0, 11, 11.5, '#C93A3A', 2) + path('M0 -11 Q1 -16 4 -18', 'none', 2.4, 'stroke="#6B3E2A"') + path('M2 -15 C8 -22 16 -18 17 -15 C12 -11 6 -11 2 -15 Z', '#6FAF4B', 1.8), 'translate(48 80)'));
    } else if (kind === 'milch') {
      o += path('M30 100 L30 44 L48 22 L66 44 L66 100 Q66 104 62 104 L34 104 Q30 104 30 100 Z', '#FDFCF6', 2.4) + path('M30 44 L66 44', 'none', 2) + rect(30, 62, 36, 22, C.petrol, 0, 0) + '<path d="M30 62 L66 62 M30 84 L66 84" stroke="' + C.ink + '" stroke-width="2.2"/>' +
        path('M48 66 C44 72 42 74 42 77 C42 81 45 82 48 82 C51 82 54 81 54 77 C54 74 52 72 48 66 Z', '#FDFCF6', 1.6) + path('M42 44 L48 22 L54 44', 'none', 0);
    } else if (kind === 'kakao') {
      o += path('M30 100 L30 36 Q30 28 38 28 L58 28 Q66 28 66 36 L66 100 Q66 104 62 104 L34 104 Q30 104 30 100 Z', '#6B3E2A', 2.4) + rect(34, 18, 28, 10, C.ink, 4, 2.4) + path('M66 44 Q84 44 84 62 Q84 80 66 80', 'none', 2.4, 'stroke-width="6"') +
        '<path d="M34 40 L34 96" stroke="#9A6540" stroke-width="4" stroke-linecap="round"/>' + g(ell(0, 0, 8, 11, '#F0C27A', 1.8) + '<path d="M-3 -8 L3 8 M3 -8 L-3 8" stroke="#8A5538" stroke-width="1.5"/>', 'translate(48 66)') +
        '<path d="M44 10 Q40 4 44 -2 M54 10 Q50 4 54 -2" stroke="#9AA9AE" stroke-width="2.6" fill="none" stroke-linecap="round" class="steam"/>';
    } else {
      o += path('M36 100 L30 60 Q30 50 38 46 L38 14 L58 14 L58 46 Q66 50 66 60 L60 100 Q60 104 56 104 L40 104 Q36 104 36 100 Z', '#EAF7FA', 2.4) +
        path('M33 66 L63 66 L60 100 Q60 102 56 102 L40 102 Q36 102 36 100 Z', d.fill, 0) + '<path d="M33 66 L63 66" stroke="#8CC8D8" stroke-width="2"/>' +
        '<path d="M44 28 L44 42" stroke="#FFFFFF" stroke-width="3" opacity=".7" stroke-linecap="round"/>' + rect(38, 8, 20, 8, C.petrol, 3, 2.4) +
        path('M48 74 C44 80 43 82 43 85 C43 88 45 89.5 48 89.5 C51 89.5 53 88 53 85 C53 82 52 80 48 74 Z', '#5FB5D2', 1.6);
    }
    return svg(o, '0 0 96 112', 'drinkicon');
  };

  /* ================= Symbole der Oberfläche ================= */
  var ic = function (d, vb) { return svg(d, vb || '0 0 24 24', 'ico'); };
  LC.ICON = {
    gear: ic('<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),
    home: ic('<path d="M3.5 11.5L12 4l8.5 7.5M6 10v9.5h12V10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 19.5v-5h4v5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>'),
    check: ic('<path d="M4.5 12.8l5 5L19.5 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    cross: ic('<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'),
    trash: ic('<path d="M5 7h14M9.5 7V4.8h5V7M7 7l.9 12.2h8.2L17 7M10.2 10.5v6M13.8 10.5v6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    plate: ic('<ellipse cx="12" cy="13" rx="9" ry="5.2" fill="none" stroke="currentColor" stroke-width="2.2"/><ellipse cx="12" cy="13" rx="5" ry="2.7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 4.5v3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity="0"/>'),
    bag: ic('<path d="M5.5 8.5h13l-1 11.5h-11z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 11V6.5a3 3 0 016 0V11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
    tray: ic('<path d="M2.8 14.5h18.4l-1.6 4H4.4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M6 14.5c0-3.5 2.6-5.7 6-5.7s6 2.2 6 5.7M12 6.5v2.3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
    lamp: ic('<path d="M12 2.5v5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M4.5 16.5C4.5 10.500 8 7.500 12 7.500s7.500 3 7.500 9z" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/><circle cx="12" cy="19.800" r="1.800" fill="currentColor"/>'),
    book: ic('<path d="M12 6.5C9.8 5 6.7 4.6 3.5 5v13c3.2-.4 6.3 0 8.5 1.5 2.2-1.5 5.3-1.900 8.5-1.500V5c-3.200-.4-6.300 0-8.500 1.500zM12 6.500v13" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/>'),
    zoom: ic('<circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l5 5M8 10.5h5M10.5 8v5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
    back: ic('<path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
    hint: ic('<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 11v6M12 7.2v.1" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'),
    sound: ic('<path d="M4 9.5h3.5L12 6v12l-4.500-3.500H4z" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/><path d="M15.500 9a4 4 0 010 6M18 6.800a7.500 7.500 0 010 10.400" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>')
  };
  LC.coinSvg = function (cls) {
    return svg(circ(16, 16, 13, C.mustard, 2.4) + '<circle cx="16" cy="16" r="9" fill="none" stroke="#B9791C" stroke-width="2"/><path d="M12.800 9.500v11h6.200" fill="none" stroke="' + C.ink + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 12 A9 9 0 0 1 14 7" stroke="#FFF1C4" stroke-width="2" fill="none" stroke-linecap="round"/>', '0 0 32 32', cls || 'coin');
  };
  /* Lesecafé-Schild (Kopfzeile): Schrift Buchstabe für Buchstabe auf einem Bogen – braucht kein textPath */
  LC.signSvg = function (small) {
    var word = 'Lesecafé', fs = 34, wd = { L: .58, e: .6, s: .54, c: .54, a: .6, f: .4, 'é': .6 }, gap = 1.5, tot = 0, i, ws = [];
    for (i = 0; i < word.length; i++) { ws.push(wd[word[i]] * fs); tot += ws[i] + gap; }
    tot -= gap;
    var x = 130 - tot / 2, letters = '', shadow = '';
    for (i = 0; i < word.length; i++) {
      var cx = x + ws[i] / 2, u = (cx - 130) / 118, cy = 66 - 24.5 * (1 - u * u) + 1, ang = Math.atan(24.5 * 2 * u / 118) * 180 / Math.PI;
      var tr = 'translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')';
      var tx = '<text x="0" y="0" dy=".35em" text-anchor="middle" font-size="' + fs + '"';
      shadow += tx + ' transform="' + tr + ' translate(1.6 2.6)" fill="' + C.ink + '" opacity=".55">' + word[i] + '</text>';
      letters += tx + ' transform="' + tr + '" fill="' + C.cream + '">' + word[i] + '</text>';
      x += ws[i] + gap;
    }
        return svg(
      '<path d="M12 51 Q130 2 248 51 L248 89 Q130 40 12 89 Z" fill="' + C.ink + '" opacity=".25"/>' +
      '<path d="M12 47 Q130 -2 248 47 L248 85 Q130 36 12 85 Z" fill="' + C.petrol + '" stroke="' + C.ink + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M22 50 Q130 3 238 50" fill="none" stroke="#FFF4E1" stroke-width="2" opacity=".35" stroke-linecap="round" stroke-dasharray="1 7"/>' +
      circ(23, 66, 4, C.mustard, 1.6) + circ(237, 66, 4, C.mustard, 1.6) +
      '<g font-family="\'Baloo 2\',\'Nunito\',\'Trebuchet MS\',\'Comic Sans MS\',\'Segoe UI\',sans-serif" font-weight="800">' + shadow + letters + '</g>',
      '0 0 260 92', 'sign' + (small ? ' small' : ''), 'role="img" aria-label="Lesecafé"');
  };

  /* ================= Gäste (rund, weich, großer Kopf, kleine freundliche Augen) ================= */
  var SKIN = ['#F9DCC0', '#E8B98C', '#C4875A', '#8A5A3E'];
  var SHADE = ['#EFC09C', '#D49C70', '#A76C40', '#6B4029'];
  LC.GUESTS = [
    { skin: 2, hair: 'braids', hc: '#2B1B14', top: 'hoodie', tc: C.tomato, age: 'kid' },
    { skin: 0, hair: 'grey', hc: '#B9BEC2', top: 'cardi', tc: '#5B6FA6', tc2: C.cream, age: 'old', glasses: true, moustache: true },
    { skin: 1, hair: 'bun', hc: '#3B2418', top: 'stripe', tc: '#2F4F7A', tc2: C.cream, age: 'adult', scrunchie: C.mustard },
    { skin: 3, hair: 'cap', hc: '#1E1612', top: 'tee', tc: C.mustard, cap: C.tomato, age: 'kid', emblem: 'star' },
    { skin: 1, hair: 'scarf', hc: '#2A2A2A', top: 'jacket', tc: '#D98C5F', scarf: C.petrol, age: 'adult', pin: true },
    { skin: 2, hair: 'curly', hc: '#1E1612', top: 'tee', tc: '#6B8F71', age: 'adult', beard: true },
    { skin: 1, hair: 'grey', hc: '#D8D8D4', top: 'cardi', tc: C.mustard, tc2: '#FFFFFF', age: 'old', glasses: true, bobbed: true },
    { skin: 0, hair: 'long', hc: '#6B3E1E', top: 'hoodie', tc: '#6B8F71', age: 'teen', catband: C.tomato }
  ];
  LC.guestSvg = function (c, o) {
    o = o || {};
    var sk = SKIN[c.skin], sh = SHADE[c.skin], hc = c.hc, kid = c.age === 'kid', old = c.age === 'old';
    var sc = kid ? .9 : 1, sw = kid ? 42 : 47, rx = kid ? 47 : 45, ry = kid ? 42 : 40, hy = kid ? -92 : -98;
    var idT = U('gt'), idH = U('gh');
    function Y(d) { return +(hy + d).toFixed(1); }
    var bodyD = 'M' + (-sw) + ' 0 L' + (-sw) + ' -34 Q' + (-sw) + ' -60 ' + (-sw + 24) + ' -60 L' + (sw - 24) + ' -60 Q' + sw + ' -60 ' + sw + ' -34 L' + sw + ' 0 Z';
    var defs = '<defs><clipPath id="' + idT + '"><path d="' + bodyD + '"/></clipPath><clipPath id="' + idH + '"><ellipse cx="0" cy="' + hy + '" rx="' + rx + '" ry="' + ry + '"/></clipPath></defs>';
    var back = '', mid = '', front = '';
    var topY = hy - ry;
    function bow(x, y, col) { return '<g transform="translate(' + x + ' ' + y + ')">' + path('M0 0 L-12 -8 L-12 8 Z M0 0 L12 -8 L12 8 Z', col, 1.8) + circ(0, 0, 3.6, col, 1.8) + '</g>'; }
    function fringe(col) {
      var e = 'M-60 ' + Y(-2) + ' Q-44 ' + Y(-14) + ' -26 ' + Y(-11) + ' Q-14 ' + Y(-23) + ' 2 ' + Y(-14) + ' Q16 ' + Y(-25) + ' 30 ' + Y(-11) + ' Q46 ' + Y(-14) + ' 60 ' + Y(-2);
      return '<g clip-path="url(#' + idH + ')">' + path(e + ' L60 ' + Y(-80) + ' L-60 ' + Y(-80) + ' Z', col, 0) + path(e, 'none', 2.2) + '</g>';
    }
    /* ---- hinter dem Körper ---- */
    if (c.hair === 'braids') back += [-1, 1].map(function (s) { return '<g transform="rotate(' + (-s * 10) + ' ' + s * (rx - 4) + ' ' + Y(-16) + ')">' + ell(s * (rx + 4), Y(14), 11, 25, hc, 2.2) + '</g>'; }).join('') + ell(0, Y(-5), rx + 4, ry + 3, hc, 2.4);
    if (c.hair === 'bun') back += circ(0, topY - 8, 15, hc, 2.4) + ell(0, Y(-5), rx + 4, ry + 3, hc, 2.4);
    if (c.hair === 'curly') for (var i = 0; i <= 8; i++) { var a = Math.PI + i * Math.PI / 8; back += circ(+(Math.cos(a) * (rx + 2)).toFixed(1), +(hy + Math.sin(a) * (ry + 1)).toFixed(1), 13, hc, 2.2); }
    if (c.hair === 'cap') back += [-1, 1].map(function (s) { return ell(s * (rx - 2), Y(-2), 10, 13, hc, 2.2); }).join('');
    if (c.hair === 'grey' && !c.bobbed) back += [-1, 1].map(function (s) { return ell(s * (rx - 1), Y(-4), 12, 15, hc, 2.2); }).join('');
    if (c.hair === 'grey' && c.bobbed) back += ell(0, Y(2), rx + 9, ry + 6, hc, 2.4) + path('M' + (-rx - 9) + ' ' + Y(0) + ' L' + (-rx - 9) + ' ' + Y(28) + ' Q' + (-rx - 9) + ' ' + Y(38) + ' ' + (-rx + 3) + ' ' + Y(36) + ' L' + (rx - 3) + ' ' + Y(36) + ' Q' + (rx + 9) + ' ' + Y(38) + ' ' + (rx + 9) + ' ' + Y(28) + ' L' + (rx + 9) + ' ' + Y(0) + ' Z', hc, 2.4);
    if (c.hair === 'scarf') back += ell(0, Y(-2), rx + 7, ry + 7, c.scarf, 2.4);
    if (c.hair === 'long') back += ell(0, Y(-5), rx + 5, ry + 3, hc, 2.4);
    /* ---- Körper: alles in den Umriss geschnitten ---- */
    var det = '';
    if (c.top === 'stripe') det += [-52, -40, -28, -16, -4].map(function (y) { return '<rect x="' + (-sw) + '" y="' + y + '" width="' + (2 * sw) + '" height="6" fill="' + c.tc2 + '"/>'; }).join('');
    if (c.top === 'cardi') det += path('M-17 -62 L0 -34 L17 -62 Z', c.tc2, 1.8) + '<path d="M0 -34 L0 2" stroke="' + C.ink + '" stroke-width="2"/>' + [-24, -10].map(function (y) { return circ(6, y, 2.6, C.ink, 0); }).join('');
    if (c.top === 'jacket') det += '<path d="M0 -50 L0 2" stroke="' + C.ink + '" stroke-width="2.2"/>' + path('M-20 -62 L-3 -42 L-28 -40 Z', '#B9703F', 1.8) + path('M20 -62 L3 -42 L28 -40 Z', '#B9703F', 1.8);
    if (c.top === 'tee' && c.emblem === 'star') det += path('M0 -36 L4 -27 L14 -26 L6.5 -19 L9 -9 L0 -14.5 L-9 -9 L-6.5 -19 L-14 -26 L-4 -27 Z', C.cream, 1.8);
    if (c.top === 'hoodie') det += path('M-20 -14 Q0 -6 20 -14 L18 4 L-18 4 Z', 'rgba(0,0,0,.08)', 1.8);
    mid += path(bodyD, c.tc, 2.4) + '<g clip-path="url(#' + idT + ')">' + det + '</g>' + path(bodyD, 'none', 2.4);
    if (c.top === 'hoodie') mid += ell(0, -58, sw - 8, 13, c.tc, 2.4) + '<path d="M-10 -52 L-13 -30 M10 -52 L13 -30" stroke="' + C.cream + '" stroke-width="3" stroke-linecap="round"/>' + circ(-13, -28, 3, C.cream, 1.4) + circ(13, -28, 3, C.cream, 1.4);
    if (c.top === 'tee') mid += '<path d="M-14 -60 Q0 -46 14 -60" fill="none" stroke="' + C.ink + '" stroke-width="2.4" stroke-linecap="round"/>';
    if (c.hair === 'scarf') mid += ell(0, -57, rx - 3, 15, c.scarf, 2.4) + '<path d="M-22 -50 Q0 -40 22 -50" fill="none" stroke="' + C.cream + '" stroke-width="2" opacity=".45" stroke-linecap="round"/>';
    if (c.hair === 'long') mid += [-1, 1].map(function (s) { return ell(s * (rx - 2), -66, 12, 32, hc, 2.4); }).join('');
    /* Arme: links ruht, rechts winkt (nur wenn .wave) */
    mid += ell(-sw - 1, -28, 9, 18, c.tc, 2.2) + '<g class="armrest">' + ell(sw + 1, -28, 9, 18, c.tc, 2.2) + '</g>';
    mid += '<g class="arm"><path d="M' + (sw - 6) + ' -44 L' + (sw + 12) + ' -80" stroke="' + C.ink + '" stroke-width="23" stroke-linecap="round"/><path d="M' + (sw - 6) + ' -44 L' + (sw + 12) + ' -80" stroke="' + c.tc + '" stroke-width="18" stroke-linecap="round"/>' + circ(sw + 15, -90, 11.5, sk, 2.2) + '<path d="M' + (sw + 11) + ' -92 Q' + (sw + 15) + ' -88 ' + (sw + 19) + ' -92" fill="none" stroke="' + sh + '" stroke-width="1.8" stroke-linecap="round"/></g>';
    /* ---- Kopf ---- */
    front += circ(-rx + 1, Y(8), 8, sk, 2.2) + circ(rx - 1, Y(8), 8, sk, 2.2);
    front += ell(0, hy, rx, ry, sk, 2.4);
    front += '<ellipse cx="' + (-rx * .5) + '" cy="' + Y(-ry * .55) + '" rx="12" ry="5" fill="#fff" opacity=".28" transform="rotate(-22 ' + (-rx * .5) + ' ' + Y(-ry * .55) + ')"/>';
    /* Gesicht */
    var ex = 17, ey = Y(7);
    front += ell(-29, Y(18), 8, 4.6, '#F27F77', 0, 'opacity=".4"') + ell(29, Y(18), 8, 4.6, '#F27F77', 0, 'opacity=".4"');
    front += ell(-ex, ey, 4.1, 5.3, C.ink, 0) + ell(ex, ey, 4.1, 5.3, C.ink, 0) + circ(-ex + 1.4, ey - 2, 1.6, '#fff', 0) + circ(ex + 1.4, ey - 2, 1.6, '#fff', 0);
    var my = c.moustache ? 24 : (c.beard ? 26 : 19);
    if (c.beard) front += '<g clip-path="url(#' + idH + ')">' + path('M-70 ' + Y(14) + ' Q-36 ' + Y(14) + ' -22 ' + Y(22) + ' Q0 ' + Y(12) + ' 22 ' + Y(22) + ' Q36 ' + Y(14) + ' 70 ' + Y(14) + ' L70 ' + Y(70) + ' L-70 ' + Y(70) + ' Z', hc, 0) + '</g>' + path('M' + (-rx + 4) + ' ' + Y(16) + ' Q-36 ' + Y(14) + ' -22 ' + Y(22) + ' Q0 ' + Y(12) + ' 22 ' + Y(22) + ' Q36 ' + Y(14) + ' ' + (rx - 4) + ' ' + Y(16), 'none', 0, 'stroke="' + C.ink + '" stroke-width="0"') + ell(0, Y(27), 12, 6.5, sk, 0);
    if (c.moustache) front += path('M-13 ' + Y(18) + ' Q-6 ' + Y(11) + ' 0 ' + Y(17) + ' Q6 ' + Y(11) + ' 13 ' + Y(18) + ' Q6 ' + Y(23) + ' 0 ' + Y(19) + ' Q-6 ' + Y(23) + ' -13 ' + Y(18) + ' Z', hc, 1.8);
    front += '<path class="mouth" d="M-6.5 ' + Y(my) + ' Q0 ' + Y(my + 7) + ' 6.5 ' + Y(my) + '" fill="none" stroke="' + C.ink + '" stroke-width="2.6" stroke-linecap="round"/>';
    if (c.glasses) front += '<circle cx="-17" cy="' + ey + '" r="12.5" fill="#fff" fill-opacity=".22" stroke="' + C.ink + '" stroke-width="2.2"/><circle cx="17" cy="' + ey + '" r="12.5" fill="#fff" fill-opacity=".22" stroke="' + C.ink + '" stroke-width="2.2"/><path d="M-4.5 ' + (ey - 2) + ' Q0 ' + (ey - 5) + ' 4.5 ' + (ey - 2) + '" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>';
    /* ---- Haare / Mützen vorn ---- */
    if (c.hair === 'braids' || c.hair === 'bun' || c.hair === 'long') front += fringe(hc);
    if (c.hair === 'braids') front += bow(-rx + 5, Y(-16), C.tomato) + bow(rx - 5, Y(-16), C.tomato);
    if (c.hair === 'bun' && c.scrunchie) front += '<path d="M-9 ' + (topY - 1) + ' Q0 ' + (topY + 6) + ' 9 ' + (topY - 1)+ '" fill="none" stroke="' + c.scrunchie + '" stroke-width="7" stroke-linecap="round"/>';
    if (c.hair === 'curly') front += '<g clip-path="url(#' + idH + ')">' + [-34, -17, 0, 17, 34].map(function (x, k) { return circ(x, topY + 5 + (k % 2) * 4, 13, hc, 2.2); }).join('') + '</g>';
    if (c.hair === 'grey') front += [-10, 2, 13].map(function (x, k) { return '<path d="M' + x + ' ' + (topY + 1) + ' Q' + (x + 3) + ' ' + (topY - 9 - k) + ' ' + (x + 11) + ' ' + (topY - 3) + '" fill="none" stroke="' + C.ink + '" stroke-width="6" stroke-linecap="round"/><path d="M' + x + ' ' + (topY + 1) + ' Q' + (x + 3) + ' ' + (topY - 9 - k) + ' ' + (x + 11) + ' ' + (topY - 3) + '" fill="none" stroke="' + hc + '" stroke-width="3" stroke-linecap="round"/>'; }).join('');
    if (c.hair === 'grey' && c.bobbed) front += fringe(hc);
    if (c.hair === 'cap') front += path('M' + (-rx - 3) + ' ' + Y(-7) + ' C' + (-rx - 3) + ' ' + (topY - 20) + ' ' + (rx + 3) + ' ' + (topY - 20) + ' ' + (rx + 3) + ' ' + Y(-7) + ' Q0 ' + Y(-19) + ' ' + (-rx - 3) + ' ' + Y(-7) + ' Z', c.cap, 2.4) +
      path('M' + (-rx - 7) + ' ' + Y(-7) + ' Q0 ' + Y(5) + ' ' + (rx + 7) + ' ' + Y(-7) + ' Q0 ' + Y(-13) + ' ' + (-rx - 7) + ' ' + Y(-7) + ' Z', '#B93A30', 2.2) + circ(0, topY - 6, 3.6, C.cream, 1.6);
    if (c.hair === 'scarf') front += '<g clip-path="url(#' + idH + ')">' + path('M-60 ' + Y(-1) + ' Q0 ' + Y(-26) + ' 60 ' + Y(-1) + ' L60 ' + Y(-80) + ' L-60 ' + Y(-80) + ' Z', c.scarf, 0) + path('M-60 ' + Y(-1) + ' Q0 ' + Y(-26) + ' 60 ' + Y(-1), 'none', 2.4) + '</g>' + (c.pin ? '<g transform="translate(' + (rx - 12) + ' ' + Y(-20) + ')">' + [0, 72, 144, 216, 288].map(function (d) { return ell(0, -5, 3.6, 4.6, '#FFF4E1', 1.2, 'transform="rotate(' + d + ')"'); }).join('') + circ(0, 0, 3, C.mustard, 1.2) + '</g>' : '');
    if (c.catband) front += [-1, 1].map(function (s) { return path('M' + (s * 18) + ' ' + Y(-ry + 4) + ' L' + (s * 30) + ' ' + Y(-ry - 18) + ' L' + (s * 44) + ' ' + Y(-ry + 12) + ' Z', c.catband, 2.2) + path('M' + (s * 24) + ' ' + Y(-ry - 2) + ' L' + (s * 30) + ' ' + Y(-ry - 12) + ' L' + (s * 36) + ' ' + Y(-ry + 5) + ' Z', '#F5B7B0', 0); }).join('') +
      '<path d="M' + (-rx + 3) + ' ' + Y(-14) + ' Q0 ' + (topY - 14) + ' ' + (rx - 3) + ' ' + Y(-14) + '" fill="none" stroke="' + C.ink + '" stroke-width="9" stroke-linecap="round"/><path d="M' + (-rx + 3) + ' ' + Y(-14) + ' Q0 ' + (topY - 14) + ' ' + (rx - 3) + ' ' + Y(-14) + '" fill="none" stroke="' + c.catband + '" stroke-width="5" stroke-linecap="round"/>';
    return defs + g(back + mid + front, 'scale(' + sc + ')', 'guest-body');
  };

  /* ================= Einrichtung (Lampen, Schilder, Sitzmöbel) – Vorschau und Spiel nutzen dieselben Funktionen ================= */
  var LAMP = {
    std: function (x, h) {                            // schlichte Glühbirne an Kabel
      return '<path d="M' + x + ' 0 L' + x + ' ' + h + '" stroke="' + C.ink + '" stroke-width="3"/>' + rect(x - 6, h, 12, 12, C.ink, 2, 0) +
        path('M' + (x - 11) + ' ' + (h + 22) + ' A15 15 0 1 1 ' + (x + 11) + ' ' + (h + 22) + ' Q' + (x + 9) + ' ' + (h + 28) + ' ' + x + ' ' + (h + 28) + ' Q' + (x - 9) + ' ' + (h + 28) + ' ' + (x - 11) + ' ' + (h + 22) + ' Z', '#FFE08A', 2.2) +
        '<path d="M' + (x - 6) + ' ' + (h + 14) + ' Q' + (x - 6) + ' ' + (h + 8) + ' ' + (x - 1) + ' ' + (h + 7) + '" stroke="#FFF6CF" stroke-width="3" fill="none" stroke-linecap="round"/>';
    },
    kugel: function (x, h, r) {                       // Kugellampe aus mattem Weiß
      r = r || 24;
      return '<path d="M' + x + ' 0 L' + x + ' ' + h + '" stroke="' + C.ink + '" stroke-width="3"/>' + rect(x - 7, h - 2, 14, 12, C.ink, 2, 0) + circ(x, h + 10 + r, r, '#FFFDF4', 2.4) +
        '<path d="M' + (x - r * .6) + ' ' + (h + 10 + r * .6) + ' Q' + (x - r * .5) + ' ' + (h + 10 + r * .2) + ' ' + (x - r * .1) + ' ' + (h + 10 + r * .1) + '" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        path('M' + (x + r * .3) + ' ' + (h + 10 + r * 1.9) + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + r) + ' ' + (h + 10 + r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (x + r * .3) + ' ' + (h + 10 + r * 1.9) + ' Z', C.mustard, 0, 'opacity=".25"');
    },
    schirm: function (x, h) {                         // Retro-Schirmlampe in Tomatenrot
      return '<path d="M' + x + ' 0 L' + x + ' ' + h + '" stroke="' + C.ink + '" stroke-width="3"/>' + rect(x - 6, h, 12, 12, C.ink, 2, 0) +
        path('M' + (x - 8) + ' ' + (h + 12) + ' L' + (x + 8) + ' ' + (h + 12) + ' L' + (x + 34) + ' ' + (h + 44) + ' Q' + x + ' ' + (h + 52) + ' ' + (x - 34) + ' ' + (h + 44) + ' Z', C.tomato, 2.4) +
        '<path d="M' + (x - 20) + ' ' + (h + 20) + ' L' + (x - 28) + ' ' + (h + 38)  + '" stroke="#F08A7B" stroke-width="4" stroke-linecap="round"/>' + ell(x, h + 46, 33, 6, '#FFE9A6', 2.2) +
        path('M' + (x - 34) + ' ' + (h + 44) + ' Q' + x + ' ' + (h + 52) + ' ' + (x + 34) + ' ' + (h + 44), 'none', 0, 'stroke="' + C.cream + '" stroke-width="3"');
    }
  };
  function lamps(id) {
    var xs = [250, 560, 1215, 1430];
    if (id === 'kugel') return xs.map(function (x, i) { return LAMP.kugel(x, [20, 8, 40, 14][i], [26, 18, 20, 24][i]); }).join('');
    if (id === 'schirm') return xs.map(function (x, i) { return LAMP.schirm(x, [30, 16, 50, 24][i]); }).join('');
    return xs.map(function (x, i) { return LAMP.std(x, [70, 40, 90, 60][i]); }).join('');
  }
  var SIGN = {
    std: function () {                                 // Kreidetafel mit Tasse
      return g(rect(0, 0, 240, 150, '#7A5232', 8, 2.6) + rect(10, 10, 220, 130, '#2E3F3C', 4, 2) +
        '<text x="120" y="48" text-anchor="middle" font-family="\'Trebuchet MS\',\'Segoe UI\',sans-serif" font-weight="700" font-size="22" fill="' + C.cream + '">Heute frisch</text>' +
        '<path d="M70 62 H170" stroke="' + C.cream + '" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2 7"/>' +
        path('M92 78 h44 a6 6 0 0 1 0 12 h-4 a20 20 0 0 1 -20 20 h-4 a20 20 0 0 1 -20 -20 z', 'none', 0, 'stroke="' + C.cream + '" stroke-width="3" stroke-linejoin="round"') +
        '<path d="M100 72 q4 -7 0 -12 M112 72 q4 -7 0 -12" stroke="' + C.mustard + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M150 118 l8 -14 8 14 z" fill="' + C.tomato + '"/>', 'translate(0 0)');
    },
    neon: function () {                                // Kaffee-Schild mit Tasse (Konturschild, ohne Blinken)
      return g(rect(0, 0, 240, 150, '#1F2C34', 14, 2.6) +
        '<rect x="14" y="14" width="212" height="122" rx="10" fill="none" stroke="' + C.tomato + '" stroke-width="5"/>' +
        '<text x="120" y="70" text-anchor="middle" font-family="\'Trebuchet MS\',\'Segoe UI\',sans-serif" font-weight="800" font-style="italic" font-size="38" fill="none" stroke="#FFD27A" stroke-width="2.6">Kaffee</text>' +
        path('M92 88 h44 a6 6 0 0 1 0 12 h-4 a20 20 0 0 1 -20 20 h-4 a20 20 0 0 1 -20 -20 z', 'none', 0, 'stroke="#FFD27A" stroke-width="3.4" stroke-linejoin="round"'), '');
    },
    buch: function () {                                // Buch-Schild: aufgeschlagenes Buch und „Lesen“
      return g(rect(0, 0, 240, 150, C.cream, 12, 2.6) +
        '<rect x="12" y="12" width="216" height="126" rx="8" fill="none" stroke="' + C.petrol + '" stroke-width="3"/>' +
        path('M120 52 C98 36 64 34 36 40 L36 100 C64 94 98 96 120 112 C142 96 176 94 204 100 L204 40 C176 34 142 36 120 52 Z', '#FFFFFF', 2.6) + '<path d="M120 52 L120 112" stroke="' + C.ink + '" stroke-width="2.4"/>' +
        '<path d="M50 54 C70 52 92 56 108 66 M50 68 C70 66 92 70 108 80 M50 82 C70 80 92 84 108 94 M132 66 C148 56 170 52 190 54 M132 80 C148 70 170 66 190 68" stroke="' + C.turq + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<text x="120" y="134" text-anchor="middle" font-family="\'Trebuchet MS\',\'Segoe UI\',sans-serif" font-weight="800" font-size="20" fill="' + C.petrol + '">Lesen</text>', '');
    }
  };
  function seats(id) {
    var o = '';
    function chair(x, y) { return path('M' + (x - 22) + ' ' + (y - 74) + ' L' + (x + 22) + ' ' + (y - 74) + ' L' + (x + 22) + ' ' + (y - 34) + ' L' + (x - 22) + ' ' + (y - 34) + ' Z', '#C99A5B', 2.4) + rect(x - 28, y - 36, 56, 12, '#D9AE70', 3, 2.4) + rect(x - 24, y - 24, 6, 38, '#A87C42', 2, 2.2) + rect(x + 18, y - 24, 6, 38, '#A87C42', 2, 2.2) + '<path d="M' + (x - 14) + ' ' + (y - 66) + ' L' + (x + 14) + ' ' + (y - 66) + ' M' + (x - 14) + ' ' + (y - 54) + ' L' + (x + 14) + ' ' + (y - 54) + '" stroke="#A87C42" stroke-width="3" stroke-linecap="round"/>'; }
    function table(x, y) { return ell(x + 6, y + 6, 66, 12, C.ink, 0, 'opacity=".14"') + rect(x - 4, y - 8, 8, 52, '#7A5232', 2, 2.2) + ell(x, y - 8, 64, 13, '#F3E6C8', 2.4) + ell(x, y - 8, 50, 9, '#FFF4E1', 0) + '<path d="M' + (x - 20) + ' ' + (y - 8) + ' L' + (x + 20) + ' ' + (y - 8) + '" stroke="' + C.turq + '" stroke-width="2" opacity="0"/>' + g(path('M-9 0 h18 a2 2 0 0 1 0 5 h-1 a8 8 0 0 1 -16 0 z', C.cream, 1.6), 'translate(' + (x + 10) + ' ' + (y - 20) + ')'); }
    if (id === 'bank') {
      [[110, 590], [1010, 1490]].forEach(function (r) {
        o += rect(r[0], 196, r[1] - r[0], 180, '#B83A30', 14, 2.6) + rect(r[0] + 12, 208, r[1] - r[0] - 24, 70, '#D84B3E', 10, 0) +
          [0, 1, 2, 3, 4, 5].map(function (i) { var w = (r[1] - r[0] - 40) / 6; return '<path d="M' + (r[0] + 20 + i * w + w * .5) + ' 214 L' + (r[0] + 20 + i * w + w * .5) + ' 272" stroke="#F08A7B" stroke-width="3" stroke-linecap="round" opacity=".8"/>'; }).join('') +
          rect(r[0] - 6, 288, r[1] - r[0] + 12, 40, '#F7E6C0', 12, 2.6) + '<path d="M' + (r[0] + 18) + ' 294 L' + (r[1] - 18) + ' 294" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
      });
      o += table(350, 306) + table(1250, 306);
    } else if (id === 'hocker') {
      [210, 320, 430, 1170, 1280, 1390].forEach(function (x) {
        o += ell(x + 5, 358, 20, 5, C.ink, 0, 'opacity=".16"') + rect(x - 3, 296, 6, 60, '#B8C3C7', 2, 2.2) + ell(x, 358, 18, 5, '#B8C3C7', 2.2) +
          path('M' + (x - 24) + ' 288 L' + (x + 24) + ' 288 L' + (x + 20) + ' 304 L' + (x - 20) + ' 304 Z', '#D84B3E', 2.4) + ell(x, 288, 24, 7, '#E86456', 2.4) + '<path d="M' + (x - 14) + ' 288 Q' + (x - 6) + ' 285 ' + (x + 2) + ' 286" stroke="#F6B1A8" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
      });
    } else {
      o += table(360, 312) + chair(272, 372) + chair(448, 372) + table(1240, 312) + chair(1152, 372) + chair(1328, 372);
    }
    return o;
  }

  /* Der Raum hinter der Theke. eq = {lamp,sign,seat}; opts = {guest:cfg, wave} */
  LC.roomSvg = function (eq, o) {
    o = o || {}; eq = eq || { lamp: 'std', sign: 'std', seat: 'std' };
    var p = U('rm'), out = '';
    out += '<defs><pattern id="' + p + 't" width="64" height="40" patternUnits="userSpaceOnUse"><rect width="64" height="40" fill="' + C.turq + '"/><path d="M0 .5H64M32 .5V20.5M0 20.5H64M0 20.5V40.5M64 20.5V40.5" stroke="#7DBCB4" stroke-width="2" fill="none"/></pattern></defs>' +
      '<rect width="1600" height="360" fill="url(#' + p + 't)"/>' +
      '<rect y="262" width="1600" height="100" fill="#F4E4C4"/><rect y="258" width="1600" height="8" fill="' + C.tomato + '"/><rect y="266" width="1600" height="4" fill="' + C.ink + '" opacity=".15"/>';
    /* Fenster */
    function win(x, w) {
      return rect(x, 40, w, 210, '#DDF1F2', 6, 2.6) + rect(x + 14, 54, w - 28, 182, '#CFEAF2', 4, 0) +
        path('M' + (x + 14) + ' 190 L' + (x + 60) + ' 150 L' + (x + 100) + ' 190 L' + (x + 14) + ' 190 Z', '#B6D3D8', 0) + rect(x + 14, 200, w - 28, 36, '#A9C9A0', 0, 0) +
        g(rect(-5, -20, 10, 44, '#7A5232', 2, 1.8) + circ(0, -34, 26, '#6FAF4B', 2.2) + circ(-14, -22, 14, '#5FA03F', 0), 'translate(' + (x + w - 62) + ' 210)') +
        '<path d="M' + (x + w / 2) + ' 54 L' + (x + w / 2) + ' 236 M' + (x + 14) + ' 144 L' + (x + w - 14) + ' 144" stroke="' + C.cream + '" stroke-width="8"/>' +
        rect(x + 14, 54, w - 28, 182, 'none', 4, 2.2) + rect(x - 8, 244, w + 16, 12, C.cream, 3, 2.4);
    }
    out += win(90, 320) + win(1190, 320);
    /* Regal mit Tassen und Pflanze */
    out += rect(470, 150, 250, 10, '#7A5232', 3, 2.4) + [490, 540, 590].map(function (x, i) { return path('M' + x + ' 150 v-24 h30 v24 z', [C.cream, C.mustard, '#FFFFFF'][i], 2.2) + path('M' + (x + 30) + ' 134 q10 0 10 8 q0 8 -10 8', 'none', 2.2); }).join('') +
      path('M650 150 l8 -24 h34 l8 24 z', C.tomato, 2.2) + g(path('M0 0 C-16 -14 -14 -36 0 -44 C14 -36 16 -14 0 0 Z', '#5FA03F', 2.2) + path('M-4 -2 C-26 -4 -34 -24 -26 -34 C-10 -30 -4 -16 -4 -2 Z', '#6FAF4B', 2.2), 'translate(674 126)');
    /* Schild */
    out += g(SIGN[eq.sign || 'std'](), 'translate(900 58) scale(.98)', 'sign-item');
    /* Sitzmöbel */
    out += g(seats(eq.seat || 'std'), '', 'seat-item');
    /* Lampen */
    out += g(lamps(eq.lamp || 'std'), '', 'lamp-item');
    /* Gast, Mittelpunkt vor dem Schild */
    if (o.guest) out += g(g(LC.guestSvg(o.guest), '', 'guest' + (o.wave ? ' wave' : '') + (o.enter ? ' enter' : '')), 'translate(800 372) scale(1.62)');
    return svg(out, '0 0 1600 360', 'room', 'role="img" aria-label="Das Café mit Gast" data-lamp="' + (eq.lamp || 'std') + '" data-sign="' + (eq.sign || 'std') + '" data-seat="' + (eq.seat || 'std') + '" preserveAspectRatio="xMidYMid slice"');
  };

  /* Kleine Bilder der Einrichtungsgegenstände für den Shop */
  LC.shopIcon = function (cat, id) {
    var inner;
    if (cat === 'lamp') inner = '<g transform="translate(60 -2) scale(1.15)">' + (id === 'kugel' ? LAMP.kugel(0, 4, 24) : id === 'schirm' ? LAMP.schirm(0, 6) : LAMP.std(0, 20)) + '</g>';
    else if (cat === 'sign') inner = g(SIGN[id](), 'translate(14 12) scale(.4)');
    else if (id === 'bank') inner = g(rect(0, 0, 100, 54, '#B83A30', 10, 2.4) + rect(8, 8, 84, 24, '#D84B3E', 6, 0) + rect(-4, 36, 108, 26, '#F7E6C0', 8, 2.4), 'translate(10 14) scale(.95)');
    else if (id === 'hocker') inner = g(rect(-3, 40, 6, 44, '#B8C3C7', 2, 2.2) + ell(0, 84, 16, 4, '#B8C3C7', 2.2) + path('M-24 28 L24 28 L20 44 L-20 44 Z', '#D84B3E', 2.4) + ell(0, 28, 24, 7, '#E86456', 2.4), 'translate(60 -4)');
    else inner = g(rect(26, 38, 8, 40, '#7A5232', 2, 2.2) + ell(30, 38, 40, 9, '#F3E6C8', 2.4) + rect(-16, 22, 34, 6, '#D9AE70', 2, 2.2) + rect(-16, 2, 34, 22, '#C99A5B', 3, 2.4) + rect(-12, 28, 5, 34, '#A87C42', 1, 2) + rect(10, 28, 5, 34, '#A87C42', 1, 2), 'translate(34 8)');
    return svg(inner, '0 0 120 90', 'shopicon');
  };

  /* Pegel der Texthervorhebung usw. liegen in app.js */
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesecafé – Aufgabenpools (leicht bearbeitbar).

   Jeder Bon besteht aus
     id     eindeutige Kennung
     type   Aufgabentyp (wird gemischt, gleiche Typen kommen nicht direkt hintereinander)
     sent   Sätze/Zeilen des Bons: [Text, [Nummern der Lösungsgerichte, die dieser Satz betrifft]]
     items  erwartete Lösung (Gerichte auf dem Tablett)

   Hilfsfunktionen zum Schreiben der Lösung:
     X('brezel')                           einfache Speise
     X('apfelsaft', {e:['strohhalm'], p:'mit'})
     S(['kaese','gurke'], {p:'hier'})      Sandwich mit Belag
     B({minus:['tomate'], plus:['kaese']}) Burger, ausgehend vom Standardburger (Salat, Tomate)
   p = 'hier' | 'mit' (Mitnehmen). Ohne p ist die Verpackung egal.
   Die Prüfung im Spiel nutzt genau diese Lösung; tests/logic.test.js prüft, dass Text und Lösung zusammenpassen. */
(function (root) {
  'use strict';
  var LC = root.LC = root.LC || {};
  function X(kind, o) { o = o || {}; return { kind: kind, toppings: [], extras: o.e || [], pack: o.p || null }; }
  function S(tops, o) { o = o || {}; return { kind: 'sandwich', toppings: tops.slice(), extras: o.e || [], pack: o.p || null }; }
  function B(o) {
    o = o || {}; var def = LC.KIND.burger.def, t = def.filter(function (x) { return (o.minus || []).indexOf(x) < 0; });
    (o.plus || []).forEach(function (x) { if (t.indexOf(x) < 0) t.push(x); });
    return { kind: 'burger', toppings: t, extras: o.e || [], pack: o.p || null, plus: o.plus || [], minus: o.minus || [] };
  }
  function O(id, type, sent, items) { return { id: id, type: type, sent: sent, items: items }; }

  LC.POOLS = {
    /* Klasse 1: Einzelwörter */
    1: [
      O('k1-01', 'vitrine', [['Apfel', [0]]], [X('apfel')]),
      O('k1-02', 'getraenk', [['Milch', [0]]], [X('milch')]),
      O('k1-03', 'vitrine', [['Schokokuchen', [0]]], [X('schokokuchen')]),
      O('k1-04', 'mix', [['Brezel', [0]], ['Apfelsaft', [1]]], [X('brezel'), X('apfelsaft')]),
      O('k1-05', 'grill', [['Burger', [0]]], [B()]),
      O('k1-06', 'mix', [['Banane', [0]], ['Wasser', [1]]], [X('banane'), X('wasser')]),
      O('k1-07', 'mix', [['Kakao', [0]], ['Muffin', [1]]], [X('kakao'), X('muffin')]),
      O('k1-08', 'grill', [['Pommes', [0]]], [X('pommes')]),
      O('k1-09', 'vitrine', [['Croissant', [0]]], [X('croissant')]),
      O('k1-10', 'mix', [['Orangensaft', [0]], ['Käsekuchen', [1]]], [X('orangensaft'), X('kaesekuchen')]),
      O('k1-11', 'vitrine', [['Erdbeeren', [0]]], [X('erdbeeren')]),
      O('k1-12', 'getraenk', [['Kakao', [0]]], [X('kakao')]),
      O('k1-13', 'mix', [['Burger', [0]], ['Wasser', [1]]], [B(), X('wasser')]),
      O('k1-14', 'vitrine', [['Apfelkuchen', [0]]], [X('apfelkuchen')]),
      O('k1-15', 'mix', [['Pommes', [0]], ['Milch', [1]]], [X('pommes'), X('milch')]),
      O('k1-16', 'vitrine', [['Muffin', [0]], ['Apfel', [1]]], [X('muffin'), X('apfel')]),
      O('k1-17', 'getraenk', [['Orangensaft', [0]]], [X('orangensaft')]),
      O('k1-18', 'grill', [['Burger', [0]], ['Pommes', [1]]], [B(), X('pommes')]),
      O('k1-19', 'mix', [['Wasser', [0]], ['Erdbeeren', [1]]], [X('wasser'), X('erdbeeren')]),
      O('k1-20', 'mix', [['Croissant', [0]], ['Apfelsaft', [1]]], [X('croissant'), X('apfelsaft')])
    ],

    /* Klasse 2: kurze Wortgruppen und einfache Sätze mit Mengen und Zutaten */
    2: [
      O('k2-01', 'menge', [['Zwei Brezeln und ein Apfelsaft.', [0, 1, 2]]], [X('brezel'), X('brezel'), X('apfelsaft')]),
      O('k2-02', 'sandwich', [['Ein Sandwich mit Käse und Gurke.', [0]]], [S(['kaese', 'gurke'])]),
      O('k2-03', 'hole', [['Ein Stück Apfelkuchen.', [0]]], [X('apfelkuchen')]),
      O('k2-04', 'menge', [['Zwei Gläser Milch.', [0, 1]]], [X('milch'), X('milch')]),
      O('k2-05', 'sandwich', [['Ein Sandwich mit Tomate und Salat.', [0]]], [S(['tomate', 'salat'])]),
      O('k2-06', 'hole', [['Eine Banane und ein Muffin.', [0, 1]]], [X('banane'), X('muffin')]),
      O('k2-07', 'mix', [['Ein Burger und ein Kakao.', [0, 1]]], [B(), X('kakao')]),
      O('k2-08', 'menge', [['Zwei Croissants und ein Glas Wasser.', [0, 1, 2]]], [X('croissant'), X('croissant'), X('wasser')]),
      O('k2-09', 'sandwich', [['Ein Sandwich mit Schinken.', [0]]], [S(['schinken'])]),
      O('k2-10', 'mix', [['Ein Stück Schokokuchen und ein Orangensaft.', [0, 1]]], [X('schokokuchen'), X('orangensaft')]),
      O('k2-11', 'menge', [['Zwei Äpfel.', [0, 1]]], [X('apfel'), X('apfel')]),
      O('k2-12', 'sandwich', [['Ein Sandwich mit Käse und Tomate und ein Apfelsaft.', [0, 1]]], [S(['kaese', 'tomate']), X('apfelsaft')]),
      O('k2-13', 'menge', [['Zwei Stücke Käsekuchen.', [0, 1]]], [X('kaesekuchen'), X('kaesekuchen')]),
      O('k2-14', 'grill', [['Pommes und ein Burger.', [0, 1]]], [X('pommes'), B()]),
      O('k2-15', 'sandwich', [['Ein Sandwich mit Gurke und Salat.', [0]], ['Dazu ein Glas Milch.', [1]]], [S(['gurke', 'salat']), X('milch')]),
      O('k2-16', 'menge', [['Zwei Muffins und ein Kakao.', [0, 1, 2]]], [X('muffin'), X('muffin'), X('kakao')]),
      O('k2-17', 'hole', [['Eine Banane, einen Apfel und ein Wasser.', [0, 1, 2]]], [X('banane'), X('apfel'), X('wasser')]),
      O('k2-18', 'grill', [['Zwei Burger.', [0, 1]]], [B(), B()]),
      O('k2-19', 'mix', [['Eine Brezel und ein Orangensaft.', [0, 1]]], [X('brezel'), X('orangensaft')]),
      O('k2-21', 'mix', [['Ein Sandwich mit Käse und Gurke.', [0]], ['Dazu ein Stück Schokokuchen und ein Apfelsaft.', [1, 2]]], [S(['kaese', 'gurke']), X('schokokuchen'), X('apfelsaft')]),
      O('k2-20', 'sandwich', [['Ein Sandwich mit Schinken und Käse.', [0]], ['Dazu eine Banane.', [1]]], [S(['schinken', 'kaese']), X('banane')])
    ],

    /* Klasse 3: mehrteilige Bestellungen mit Zutatenänderungen, Beilagen, Extras */
    3: [
      O('k3-01', 'burger', [['Den Burger bitte ohne Tomaten, dafür mit Käse.', [0]], ['Dazu Pommes.', [1]]], [B({ minus: ['tomate'], plus: ['kaese'] }), X('pommes')]),
      O('k3-02', 'extra', [['Einen Burger ohne Salat und dazu Pommes mit Ketchup.', [0, 1]]], [B({ minus: ['salat'] }), X('pommes', { e: ['ketchup'] })]),
      O('k3-03', 'sandwich', [['Ein Sandwich mit Käse, Gurke und Tomate.', [0]], ['Dazu einen Apfelsaft mit Strohhalm.', [1]]], [S(['kaese', 'gurke', 'tomate']), X('apfelsaft', { e: ['strohhalm'] })]),
      O('k3-04', 'mitnehmen', [['Einen Käsekuchen zum Mitnehmen, bitte.', [0]]], [X('kaesekuchen', { p: 'mit' })]),
      O('k3-05', 'burger', [['Bitte einen Burger mit Käse und Gurke, aber ohne Salat.', [0]]], [B({ minus: ['salat'], plus: ['kaese', 'gurke'] })]),
      O('k3-06', 'sandwich', [['Ein Sandwich mit Schinken und Salat.', [0]], ['Dazu ein Stück Schokokuchen.', [1]]], [S(['schinken', 'salat']), X('schokokuchen')]),
      O('k3-07', 'mitnehmen', [['Zwei Brezeln zum Mitnehmen und ein Kakao mit Strohhalm.', [0, 1, 2]]], [X('brezel', { p: 'mit' }), X('brezel', { p: 'mit' }), X('kakao', { e: ['strohhalm'] })]),
      O('k3-08', 'extra', [['Pommes mit Ketchup und ein Glas Wasser.', [0, 1]]], [X('pommes', { e: ['ketchup'] }), X('wasser')]),
      O('k3-09', 'burger', [['Der Burger soll keine Tomaten haben, dafür aber Gurke.', [0]], ['Dazu bitte einen Orangensaft.', [1]]], [B({ minus: ['tomate'], plus: ['gurke'] }), X('orangensaft')]),
      O('k3-10', 'mitnehmen', [['Ein Sandwich mit Tomate und Käse zum Mitnehmen.', [0]]], [S(['tomate', 'kaese'], { p: 'mit' })]),
      O('k3-11', 'burger', [['Einen Burger mit Käse.', [0]], ['Dazu Pommes und einen Apfelsaft mit Strohhalm.', [1, 2]]], [B({ plus: ['kaese'] }), X('pommes'), X('apfelsaft', { e: ['strohhalm'] })]),
      O('k3-12', 'mitnehmen', [['Eine Banane und ein Muffin, beides zum Mitnehmen.', [0, 1]]], [X('banane', { p: 'mit' }), X('muffin', { p: 'mit' })]),
      O('k3-13', 'burger', [['Einen Burger ohne Tomaten und ohne Salat.', [0]], ['Dazu ein Wasser.', [1]]], [B({ minus: ['tomate', 'salat'] }), X('wasser')]),
      O('k3-14', 'extra', [['Ein Sandwich mit Gurke und Schinken.', [0]], ['Dazu Pommes mit Ketchup.', [1]]], [S(['gurke', 'schinken']), X('pommes', { e: ['ketchup'] })]),
      O('k3-15', 'extra', [['Zwei Apfelsäfte mit Strohhalm.', [0, 1]]], [X('apfelsaft', { e: ['strohhalm'] }), X('apfelsaft', { e: ['strohhalm'] })]),
      O('k3-16', 'mitnehmen', [['Ein Croissant und ein Kakao. Beides zum Mitnehmen.', [0, 1]]], [X('croissant', { p: 'mit' }), X('kakao', { p: 'mit' })]),
      O('k3-17', 'burger', [['Einen Burger mit Gurke statt Tomate.', [0]], ['Dazu Pommes.', [1]]], [B({ minus: ['tomate'], plus: ['gurke'] }), X('pommes')]),
      O('k3-18', 'sandwich', [['Ein Sandwich mit Käse, Tomate und Salat zum Mitnehmen.', [0]], ['Dazu eine Milch.', [1]]], [S(['kaese', 'tomate', 'salat'], { p: 'mit' }), X('milch')]),
      O('k3-19', 'extra', [['Pommes zum Mitnehmen, mit Ketchup.', [0]]], [X('pommes', { p: 'mit', e: ['ketchup'] })]),
      O('k3-20', 'extra', [['Eine Portion Erdbeeren und ein Stück Apfelkuchen.', [0, 1]], ['Dazu einen Kakao mit Strohhalm.', [2]]], [X('erdbeeren'), X('apfelkuchen'), X('kakao', { e: ['strohhalm'] })])
    ],

    /* Klasse 4: zusammenhängende Bestellungen, Details müssen zugeordnet werden */
    4: [
      O('k4-01', 'zuordnen', [['Wir hätten gern zwei Käse-Sandwiches.', [0, 1]], ['Das mit Gurke ist zum Mitnehmen.', [0]], ['Das mit Tomaten essen wir hier.', [1]]],
        [S(['kaese', 'gurke'], { p: 'mit' }), S(['kaese', 'tomate'], { p: 'hier' })]),
      O('k4-02', 'zuordnen', [['Wir nehmen einen Burger zum Mitnehmen, mit Käse, aber ohne Tomaten.', [0]], ['Die Pommes essen wir gleich hier, mit Ketchup.', [1]]],
        [B({ plus: ['kaese'], minus: ['tomate'], p: 'mit' }), X('pommes', { p: 'hier', e: ['ketchup'] })]),
      O('k4-03', 'extra', [['Zwei Apfelsäfte, bitte.', [0, 1]], ['Einer ist zum Mitnehmen und bekommt einen Strohhalm.', [0]], ['Der andere ist für hier, ohne Strohhalm.', [1]]],
        [X('apfelsaft', { p: 'mit', e: ['strohhalm'] }), X('apfelsaft', { p: 'hier' })]),
      O('k4-04', 'zuordnen', [['Wir möchten zwei Burger.', [0, 1]], ['Der eine ist ohne Salat, der andere ohne Tomaten.', [0, 1]], ['Zu dem Burger ohne Salat gehören Pommes mit Ketchup.', [2]]],
        [B({ minus: ['salat'] }), B({ minus: ['tomate'] }), X('pommes', { e: ['ketchup'] })]),
      O('k4-05', 'zuordnen', [['Ein Sandwich mit Schinken zum Mitnehmen und ein Sandwich mit Käse und Gurke für hier.', [0, 1]], ['Dazu zwei Gläser Milch.', [2, 3]]],
        [S(['schinken'], { p: 'mit' }), S(['kaese', 'gurke'], { p: 'hier' }), X('milch'), X('milch')]),
      O('k4-06', 'zuordnen', [['Ich hätte gern ein Stück Schokokuchen für hier und ein Stück Apfelkuchen zum Mitnehmen.', [0, 1]], ['Dazu einen Kakao mit Strohhalm.', [2]]],
        [X('schokokuchen', { p: 'hier' }), X('apfelkuchen', { p: 'mit' }), X('kakao', { e: ['strohhalm'] })]),
      O('k4-07', 'extra', [['Wir nehmen zwei Pommes.', [0, 1]], ['Die eine Portion ist mit Ketchup, die andere ohne.', [0, 1]], ['Beide essen wir hier.', [0, 1]]],
        [X('pommes', { p: 'hier', e: ['ketchup'] }), X('pommes', { p: 'hier' })]),
      O('k4-08', 'mitnehmen', [['Bitte einen Burger mit Gurke statt Salat und ein Sandwich mit Tomate und Salat.', [0, 1]], ['Beides ist zum Mitnehmen.', [0, 1]]],
        [B({ minus: ['salat'], plus: ['gurke'], p: 'mit' }), S(['tomate', 'salat'], { p: 'mit' })]),
      O('k4-09', 'extra', [['Ein Orangensaft mit Strohhalm und ein Wasser ohne Strohhalm.', [0, 1]], ['Das Wasser nehmen wir mit, den Saft trinken wir hier.', [0, 1]]],
        [X('orangensaft', { p: 'hier', e: ['strohhalm'] }), X('wasser', { p: 'mit' })]),
      O('k4-10', 'zuordnen', [['Wir hätten gern einen Burger mit Käse und ohne Tomaten, dazu Pommes.', [0, 1]], ['Den Burger essen wir hier, die Pommes nehmen wir mit.', [0, 1]]],
        [B({ plus: ['kaese'], minus: ['tomate'], p: 'hier' }), X('pommes', { p: 'mit' })]),
      O('k4-11', 'zuordnen', [['Zwei Käse-Sandwiches, bitte.', [0, 1]], ['Das eine mit Schinken, das andere mit Salat.', [0, 1]], ['Beide sind zum Mitnehmen.', [0, 1]]],
        [S(['kaese', 'schinken'], { p: 'mit' }), S(['kaese', 'salat'], { p: 'mit' })]),
      O('k4-12', 'zuordnen', [['Ich möchte zwei Brezeln und einen Kakao.', [0, 1, 2]], ['Eine Brezel ist zum Mitnehmen, die andere esse ich hier.', [0, 1]], ['Der Kakao bekommt einen Strohhalm.', [2]]],
        [X('brezel', { p: 'mit' }), X('brezel', { p: 'hier' }), X('kakao', { e: ['strohhalm'] })]),
      O('k4-13', 'extra', [['Ein Burger ohne Tomaten, aber mit Käse und Gurke.', [0]], ['Dazu zwei Portionen Pommes.', [1, 2]], ['Eine Portion bekommt Ketchup.', [1]]],
        [B({ minus: ['tomate'], plus: ['kaese', 'gurke'] }), X('pommes', { e: ['ketchup'] }), X('pommes')]),
      O('k4-14', 'zuordnen', [['Wir möchten ein Sandwich mit Tomate und Käse und einen Apfelkuchen.', [0, 1]], ['Das Sandwich essen wir hier, der Kuchen ist zum Mitnehmen.', [0, 1]]],
        [S(['tomate', 'kaese'], { p: 'hier' }), X('apfelkuchen', { p: 'mit' })]),
      O('k4-15', 'mitnehmen', [['Bitte zwei Muffins zum Mitnehmen und einen Apfelsaft mit Strohhalm für hier.', [0, 1, 2]]],
        [X('muffin', { p: 'mit' }), X('muffin', { p: 'mit' }), X('apfelsaft', { p: 'hier', e: ['strohhalm'] })]),
      O('k4-16', 'burger', [['Wir hätten gern einen Burger ohne Salat und eine Portion Pommes mit Ketchup.', [0, 1]], ['Der Burger ist zum Mitnehmen.', [0]], ['Die Pommes essen wir hier.', [1]]],
        [B({ minus: ['salat'], p: 'mit' }), X('pommes', { p: 'hier', e: ['ketchup'] })])
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);

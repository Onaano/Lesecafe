/* Lesecafé – Katalog: Speisen, Zutaten, Extras, Stufen, Einrichtung.
   Preise und Belohnung lassen sich hier leicht anpassen. */
(function (root) {
  'use strict';
  var LC = root.LC = root.LC || {};

  LC.CFG = {
    REWARD: 10,          // Münzen pro richtig serviertem Bon (alle Klassenstufen gleich)
    HINT_AFTER_K1: 1,    // Klasse 1: Hilfe schon nach dem ersten Fehler
    HINT_AFTER: 3,       // nach so vielen falschen Abgaben wird die Textstelle hervorgehoben
    MAX_DISHES: 6,       // maximale Anzahl Gerichte auf dem Tablett
    SAVE_KEY: 'lc.save.v1'
  };

  /* Zutaten für Sandwich und Burger. re = Wortstamm (für den Pool-Test) */
  LC.TOP = {
    kaese:    { label: 'Käse',    re: 'k[äa]se(?!kuchen)' },
    gurke:    { label: 'Gurke',   re: 'gurke' },
    tomate:   { label: 'Tomate',  re: 'tomate' },
    salat:    { label: 'Salat',   re: 'salat' },
    schinken: { label: 'Schinken', re: 'schinken' }
  };
  LC.EXTRA = {
    ketchup:   { label: 'Ketchup',   re: 'ketchup' },
    strohhalm: { label: 'Strohhalm', re: 'strohhalm' }
  };

  /* Speisen. group: kuchen | gebaeck | obst | getraenk | sandwich | burger | beilage
     edit: 'sandwich' | 'burger' (Zutaten veränderbar), def: Standardbelag, ext: erlaubte Extras */
  LC.KIND = {
    apfelkuchen:  { label: 'Apfelkuchen',  group: 'kuchen',   station: 'vitrine',   re: 'apfelkuchen' },
    schokokuchen: { label: 'Schokokuchen', group: 'kuchen',   station: 'vitrine',   re: 'schokokuchen' },
    kaesekuchen:  { label: 'Käsekuchen',   group: 'kuchen',   station: 'vitrine',   re: 'k[äa]sekuchen' },
    brezel:       { label: 'Brezel',       group: 'gebaeck',  station: 'vitrine',   re: 'brezel' },
    croissant:    { label: 'Croissant',    group: 'gebaeck',  station: 'vitrine',   re: 'croissant' },
    muffin:       { label: 'Muffin',       group: 'gebaeck',  station: 'vitrine',   re: 'muffin' },
    apfel:        { label: 'Apfel',        group: 'obst',     station: 'vitrine',   re: '(^|[^a-zäöü])[aä]pfel(?!kuchen|saft|säft)' },
    banane:       { label: 'Banane',       group: 'obst',     station: 'vitrine',   re: 'banane' },
    erdbeeren:    { label: 'Erdbeeren',    group: 'obst',     station: 'vitrine',   re: 'erdbeere' },
    apfelsaft:    { label: 'Apfelsaft',    group: 'getraenk', station: 'getraenke', re: 'apfels[aä]ft', ext: ['strohhalm'] },
    orangensaft:  { label: 'Orangensaft',  group: 'getraenk', station: 'getraenke', re: 'orangens[aä]ft', ext: ['strohhalm'] },
    milch:        { label: 'Milch',        group: 'getraenk', station: 'getraenke', re: 'milch', ext: ['strohhalm'] },
    kakao:        { label: 'Kakao',        group: 'getraenk', station: 'getraenke', re: 'kakao', ext: ['strohhalm'] },
    wasser:       { label: 'Wasser',       group: 'getraenk', station: 'getraenke', re: 'wasser', ext: ['strohhalm'] },
    sandwich:     { label: 'Sandwich',     group: 'sandwich', station: 'zutaten',   re: 'sandwich', edit: 'sandwich',
                    tops: ['kaese', 'gurke', 'tomate', 'salat', 'schinken'], def: [] },
    burger:       { label: 'Burger',       group: 'burger',   station: 'grill',     re: 'burger', edit: 'burger',
                    tops: ['salat', 'tomate', 'kaese', 'gurke'], def: ['salat', 'tomate'], ext: ['ketchup'] },
    pommes:       { label: 'Pommes',       group: 'beilage',  station: 'grill',     re: 'pommes', ext: ['ketchup'] }
  };

  /* Stationen (Reihenfolge = Reihenfolge der Reiter) */
  LC.STATIONS = {
    vitrine:   { label: 'Süßes',           kinds: ['apfelkuchen', 'schokokuchen', 'kaesekuchen', 'brezel', 'croissant', 'muffin', 'apfel', 'banane', 'erdbeeren'] },
    zutaten:   { label: 'Sandwich-Theke', kinds: ['sandwich'] },
    getraenke: { label: 'Getränke',       kinds: ['apfelsaft', 'orangensaft', 'milch', 'kakao', 'wasser'] },
    grill:     { label: 'Burger & Pommes', kinds: ['burger', 'pommes'] }
  };
  LC.STATION_ORDER = ['vitrine', 'zutaten', 'getraenke', 'grill'];

  /* Was kann das Kind pro Klassenstufe tun? */
  LC.LEVELS = {
    1: { label: 'Klasse 1', sub: 'Wörter',       stations: ['vitrine', 'getraenke', 'grill'],            editSandwich: false, editBurger: false, pack: false, extras: false },
    2: { label: 'Klasse 2', sub: 'Sätze',        stations: ['vitrine', 'zutaten', 'getraenke', 'grill'], editSandwich: true,  editBurger: false, pack: false, extras: false },
    3: { label: 'Klasse 3', sub: 'Änderungen',   stations: ['vitrine', 'zutaten', 'getraenke', 'grill'], editSandwich: true,  editBurger: true,  pack: true,  extras: true },
    4: { label: 'Klasse 4', sub: 'Bestellungen', stations: ['vitrine', 'zutaten', 'getraenke', 'grill'], editSandwich: true,  editBurger: true,  pack: true,  extras: true }
  };

  /* Einrichtung: pro Kategorie ein aufgestellter Gegenstand. 'std' ist gratis. */
  LC.SHOP = {
    lamp: { label: 'Lampen', items: [
      { id: 'std',   name: 'Glühbirnen',         price: 0 },
      { id: 'kugel', name: 'Kugellampen',        price: 30 },
      { id: 'schirm', name: 'Retro-Schirmlampen', price: 50 } ] },
    sign: { label: 'Schilder', items: [
      { id: 'std',  name: 'Kreidetafel',    price: 0 },
      { id: 'neon', name: 'Kaffee-Schild',  price: 40 },
      { id: 'buch', name: 'Buch-Schild',    price: 60 } ] },
    seat: { label: 'Sitzmöbel', items: [
      { id: 'std',    name: 'Holzstühle',   price: 0 },
      { id: 'bank',   name: 'Rote Sitzbank', price: 50 },
      { id: 'hocker', name: 'Barhocker',    price: 70 } ] }
  };
  LC.SHOP_ORDER = ['lamp', 'sign', 'seat'];
})(typeof window !== 'undefined' ? window : globalThis);

(function () {
'use strict';
var D = window.D, DE = window.DE || {};
var $ = function (s) { return document.querySelector(s); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
var parse = function (t, n) { return t.split('\n').map(function (l) { return l.split('|').slice(0, n); }); };

var FIRE = parse(D.fire, 2), POT = parse(D.pot, 3), ALCH = parse(D.alch, 4), CRAFT = parse(D.craft, 3);
var PACKS = parse(D.packs, 4), BOSS = parse(D.bosses, 3);
var KL = { Giant: 'Riese', Wildlife: 'Wildtier', 'Fire Elemental': 'Feuerelementar', Ghost: 'Geist', Scourge: 'Geißel', Troglodyte: 'Troglodyt', 'Living Thought': 'Lebender Gedanke', Humanoid: 'Humanoid' };

/* ---------- Namen: deutsch, wenn belegt ---------- */
var has = function (n) { return Object.prototype.hasOwnProperty.call(DE, n); };
var de = function (n) { return has(n) ? DE[n] : n; };
function nm(n) { return has(n) ? esc(DE[n]) : '<span class="en">' + esc(n) + '</span>'; }
function ing(s) {
  return s.split(', ').map(function (p) {
    var m = p.match(/^(.*?)( ×\d+)?( \(Any\))?$/);
    return nm(m[1]) + (m[2] ? esc(m[2]) : '') + (m[3] ? ' (beliebig)' : '');
  }).join(', ');
}
function orig(n) { return has(n) && DE[n] !== n ? '<span class="orig">' + esc(n) + '</span>' : ''; }
var NAMESET = {};
FIRE.forEach(function (r) { NAMESET[r[0]] = 1; NAMESET[r[1]] = 1; });
POT.concat(ALCH, CRAFT).forEach(function (r) { NAMESET[r[0]] = 1; r[2].split(', ').forEach(function (p) { NAMESET[p.replace(/ ×\d+| \(Any\)/g, '')] = 1; }); });
var NAMES_TOTAL = Object.keys(NAMESET).length;
var NAMES_DE = Object.keys(NAMESET).filter(has).length;

/* ---------- Speicher ---------- */
function load(k, def) { try { var r = localStorage.getItem(k); if (r) return Object.assign(def, JSON.parse(r)); } catch (e) {} return def; }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
var PK = 'outward-runen-app-v2', CK = 'outward-checkliste-v1';
var P = load(PK, { learned: {}, skills: {}, best: 0, hit: 0, tot: 0, my: '', curStreak: 0 });
var C = load(CK, {});

/* ---------- Daten Runen ---------- */
var RN = { d: 'Dez', e: 'Egoth', f: 'Fal', s: 'Shim' }, RL = { d: 'D', e: 'E', f: 'F', s: 'S' };
var SP = [
  { id: 'protection', n: 'Protection', sub: 'Schutz', adv: 0, seq: ['d', 'e'], base: '', rows: [['Dauer', '180 Sekunden'], ['Wirkung', '+15 physischer Widerstand, +2 Schutz']], pre: 'Mit Prefix: 20 physisch, 3 Schutz, +10 auf Ethereal, Verfall, Blitz, Frost, Feuer' },
  { id: 'blade', n: 'Blade', sub: 'Schwert', adv: 0, seq: ['s', 'e'], base: '', rows: [['Dauer', '180 Sekunden'], ['Schaden', '31 Ethereal, 12 Wucht'], ['Spezial', '46 Schaden, 4,8 Ausdauer']], pre: 'Mit Prefix: Divine Light Imbue' },
  { id: 'lantern', n: 'Lantern', sub: 'Licht', adv: 0, seq: ['f', 'd'], base: '', rows: [['Dauer', '300 Sekunden'], ['Wirkung', 'Schwebendes Licht, belegt keine Hand'], ['Achtung', 'Nicht für Wurf oder Flammenwerfer']], pre: 'Mit Prefix: +150 Sekunden, also 7:30 Minuten' },
  { id: 'trap', n: 'Trap', sub: 'Falle', adv: 0, seq: ['s', 'f'], base: '', rows: [['Dauer', 'Unbegrenzt'], ['Schaden', '70 Ethereal, 100 Wucht'], ['Limit', 'Nur eine Falle gleichzeitig']], pre: 'Mit Prefix: +30 Verfall' },
  { id: 'heal', n: 'Heal', sub: 'erst Protection', adv: 1, seq: ['e', 'd'], base: 'Protection', rows: [['Wirkung', 'Heilt 40 Leben sofort'], ['Folge', 'Verbraucht deinen Runic Protection']], pre: 'Mit Prefix: zusätzlich 2 Leben pro Sekunde, 10 Sekunden' },
  { id: 'great', n: 'Great Blade', sub: 'erst Blade', adv: 1, seq: ['s', 'e'], base: 'Blade', rows: [['Dauer', '180 Sekunden'], ['Schaden', '39 Ethereal, 19 Wucht'], ['Spezial', '58,5 Schaden, 8,2 Ausdauer'], ['Extra', 'Wirkt als Lexikon']], pre: 'Mit Prefix: Greater Decay Imbue' },
  { id: 'lightning', n: 'Lightning', sub: 'erst Lantern', adv: 1, seq: ['f', 's'], base: 'Lantern', rows: [['Schaden', '55 Blitz, 30 Wucht'], ['Wirkung', 'Schnelles Geschoss, sofort'], ['Extra', 'Laterne bleibt, mehrfach nutzbar']], pre: 'Mit Prefix: 65 Blitz, kann ein Lagerfeuer anzünden' },
  { id: 'deto', n: 'Detonation', sub: 'erst Trap', adv: 1, seq: ['s', 's'], base: 'Trap', rows: [['Schaden', '70 Ethereal, 150 Wucht'], ['Wirkung', 'Zündet die Falle sofort, Radius etwa 66 % größer'], ['Reichweite', 'Nah an der Falle, Maximum recht groß']], pre: 'Mit Prefix: +40 Verfall' }
];
var SK = [
  { id: 'runen', n: '4 Runen', sub: 'Dez, Egoth, Fal, Shim', p: 200 },
  { id: 'well', n: 'Well of Mana', sub: '+40 maximales Mana', p: 500 },
  { id: 'arcane', n: 'Arcane Syntax', sub: 'Schaltet 4 Zauber frei', p: 600 },
  { id: 'prefix', n: 'Runic Prefix', sub: 'Macht Zauber stärker', p: 600, ex: 'lexikon' },
  { id: 'lexikon', n: 'Internalized Lexicon', sub: 'Kein Lexikon nötig', p: 600, ex: 'prefix' }
];

/* ---------- Daten Checkliste ---------- */
var CL = [
  { t: 'Cierzo: Grundausstattung', p: 'Etappe 1', items: [
    { id: 'a1', x: 'Schulden von 150 Silber zahlen', s: 'Hyänen-Häute (5) und Knochen (8) verkaufen. Eine Gratiswaffe reicht.' },
    { id: 'a2', x: 'Nomad Backpack kaufen', s: '25 Silber, beide brauchen einen eigenen Rucksack.', g: '-25' },
    { id: 'a3', x: "Helen's Fungus bei Helen Turnbull", s: 'Mushroom Shield aus Blister Burrows holen.', g: '+70' },
    { id: 'a4', x: 'Giant-Heart Garnet an Helen verkaufen', s: 'Liegt ebenfalls in Blister Burrows.', g: '+30' },
    { id: 'a5', x: 'Master Chef Argo: Cierzo Ceviche', s: 'Belohnung: 4 Miner Omelettes.' },
    { id: 'a6', x: 'Skeleton-Helm auf dem Dach holen', s: 'Nur Kostüm, ohne Werte, aber gratis.' },
    { id: 'a7', x: 'Waffen, Wasserschlauch, Laterne, Bedroll einsammeln', s: 'Cierzo-Lager, Haus und Wasserbrunnen.' },
    { id: 'a8', x: 'Fur Tent kaufen und testen, ob es für beide reicht', g: '-65' }
  ] },
  { t: 'Skills und Werte', p: 'Etappe 2', items: [
    { id: 'b1', x: 'Fitness, Weather Tolerance, Reveal Soul, Mana Push lernen', s: 'Zusammen etwa 300 Silber.', g: '-300' },
    { id: 'b2', x: 'Mana-Regler auf +1 bis +3 stellen', s: 'Jeder Punkt: 20 Mana, aber 5 Leben und 5 Ausdauer weniger.' },
    { id: 'b3', x: 'Ausweichen-Taste unter Optionen, Steuerung nachsehen', s: 'Kreis ist bei dir vermutlich Ducken.' },
    { id: 'b4', x: 'Breakthrough-Punkt (500 Silber) noch nicht ausgeben' },
    { id: 'b5', x: "Später: Survivor's Resilience beim Wild Hunter in Berg", s: '+40 Leben.' }
  ] },
  { t: 'Geld und Rüstung', p: 'Etappe 3', items: [
    { id: 'c1', x: 'Alchemy Kit kaufen (60 Silber)', s: 'Helmi, Alchemistin in Cierzo.', g: '-60' },
    { id: 'c2', x: 'Life Potions craften', s: 'Wasser, Blutpilz, Gravel Beetle ergibt 3 Tränke.' },
    { id: 'c3', x: 'Warm Potions craften', s: 'Wasser und Dickes Öl.' },
    { id: 'c4', x: 'Spare Waffen zerlegen, Loot verkaufen' },
    { id: 'c5', x: 'Kazite Armor aus Truhen suchen', s: '21 % physischer Schutz.' },
    { id: 'c6', x: 'Blue Sand sammeln', s: '5 an den Stränden, 3 in der Starfish Cave (nachts), 1 im Voltaic Hatchery.' },
    { id: 'c7', x: 'Blue Sand Set beim Schmied (10 Blue Sand, 850 Silber)', s: 'Teil für Teil anfertigen lassen.', g: '-850' },
    { id: 'c8', x: 'Blue Clansage Robe, Wide Blue Hat, Scholar Boots suchen', s: 'Basis-Magierset mit etwa 50 % Manakostenreduktion.' }
  ] },
  { t: 'Magie freischalten', p: 'Etappe 3', items: [
    { id: 'd1', x: "Zum Conflux Mountain, Eingang des Blue Chamber's Conflux Path", s: 'Zwei blaue Banner, links am zweiten Steinbogen vorbei.' },
    { id: 'd2', x: 'In der ersten Halle die Kante runterspringen, dann rechts nach Norden' },
    { id: 'd3', x: 'Mana holen und Regler einstellen' },
    { id: 'd4', x: 'Philosoph in Monsoon, Sigil of Fire (50 Silber)', g: '-50' },
    { id: 'd5', x: 'Fire Stones craften', s: 'Mana Stone plus Dickes Öl im Alchemy Kit.' }
  ] },
  { t: 'Richtung Mid Game', p: 'Etappe 4', items: [
    { id: 'e1', x: 'Vendavel erst angehen, wenn ihr Rüstung und Heilung habt', s: 'Im Gefängnis kann man Eisen abbauen, 5 Silber pro Stück.' },
    { id: 'e2', x: 'Berg erkunden', s: 'Die leichtesten Gegner der nächsten Gebiete.' },
    { id: 'e3', x: 'Vor dem Winter die erste Region verlassen' },
    { id: 'e4', x: 'Monsoon erst mit Rüstung, Heilung und Skills', s: 'Schwierigkeitssprung.' },
    { id: 'e5', x: 'Gold Lich Set als Ziel für später', s: 'Etwa 60 bis 70 % weniger Manakosten, Bosskampf am Thron.' }
  ] }
];
var CL_TOTAL = CL.reduce(function (a, s) { return a + s.items.length; }, 0);
var clDone = function () { var n = 0; CL.forEach(function (s) { s.items.forEach(function (i) { if (C[i.id]) n++; }); }); return n; };

/* ---------- Karten ---------- */
var W = 'https://outward.wiki.gg';
var MAPS = [
  ['Weltkarte Aurai', ['Locations.jpg'], 'Locations'],
  ['Chersonese (Cierzo)', ['NewChersoneseMap.png'], 'Chersonese'],
  ['Enmerkar Forest (Berg)', ['NewEnmerkar_ForestMap.png', 'NewEnmerkarMap.png'], 'Enmerkar_Forest'],
  ['Abrassar (Levant)', ['NewAbrassarMap.png'], 'Abrassar'],
  ['Hallowed Marsh (Monsoon)', ['NewHallowed_MarshMap.png', 'NewHallowed MarshMap.png'], 'Hallowed_Marsh'],
  ['Antique Plateau (Harmattan, DLC)', ['NewAntique_PlateauMap.png'], 'Antique_Plateau'],
  ['Caldera (New Sirocco, DLC)', ['NewCalderaMap.png'], 'Caldera'],
  ['Reise: Chersonese → Enmerkar Forest', ['Tex_men_longTravel_CierzoBerg.png'], 'Chersonese'],
  ['Reise: Chersonese → Hallowed Marsh', ['Tex_men_longTravel_CierzoMonsoon.png'], 'Chersonese'],
  ['Reise: Enmerkar Forest → Hallowed Marsh', ['Tex_men_longTravel_BergMonsoon.png'], 'Enmerkar_Forest'],
  ['Reise: Enmerkar Forest → Abrassar', ['Tex_men_longTravel_BergLevant.png'], 'Enmerkar_Forest']
];
var TOWNLINK = { Cierzo: 'Cierzo', Berg: 'Berg', Levant: 'Levant', Monsoon: 'Monsoon', 'Harmattan (DLC)': 'Harmattan', 'New Sirocco (DLC)': 'New_Sirocco' };
var fp = function (f) { return W + '/wiki/Special:FilePath/' + encodeURIComponent(f); };

/* ---------- Zustand ---------- */
var TABS = [
  { k: 'start', l: 'Start', subs: [] },
  { k: 'runen', l: 'Runen', subs: ['Zauber', 'Training', 'Skills', 'Regeln'] },
  { k: 'rezepte', l: 'Rezepte', subs: ['Kochen', 'Alchemie', 'Basteln'] },
  { k: 'welt', l: 'Welt', subs: ['Interaktiv', 'Karten', 'Städte', 'Quests'] },
  { k: 'mehr', l: 'Mehr', subs: ['Checkliste', 'Skills', 'Rucksäcke', 'Bosse', 'Wissen'] }
];
var ICON = {
  start: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  runen: '<path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>',
  rezepte: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 8h6"/>',
  welt: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  mehr: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'
};
var ST = { tab: 'start', sub: { runen: 0, rezepte: 0, welt: 0, mehr: 0 }, f: {}, search: false, q: '', open: {}, rq: '', cur: null, pick: [], locked: false, fb: '' };

/* ---------- Bausteine ---------- */
function chips(key, opts) {
  var cur = ST.f[key] || opts[0];
  return '<div class="chips">' + opts.map(function (o) { return '<button class="chip" data-act="f" data-k="' + esc(key) + '" data-v="' + esc(o) + '" aria-pressed="' + (o === cur) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
}
function curF(key, opts) { return ST.f[key] || opts[0]; }
function recipe(name, qty, ingr, srcTag) {
  var tag = srcTag === 'S' ? '<span class="tag s">Soroboreans</span>' : srcTag === 'TB' ? '<span class="tag tb">Three Brothers</span>' : '';
  return '<div class="card"><div class="item"><div class="l"><h3>' + nm(name) + tag + '</h3>' + orig(name) + '</div>' + (qty && qty > 1 ? '<span class="qty">×' + esc(qty) + '</span>' : '') + '</div><div class="ing">' + ing(ingr) + '</div></div>';
}
function dot(r, big) { return '<span class="r ' + r + (big ? ' big' : '') + '">' + RL[r] + '</span>'; }
function formula(s) { return '<span class="formula">' + (s.adv ? '<span class="gt">+</span>' : '') + dot(s.seq[0]) + '<span class="gt">›</span>' + dot(s.seq[1]) + '</span>'; }
function match(q, txt) { return txt.toLowerCase().indexOf(q) >= 0; }

/* ---------- Ansichten ---------- */
var V = {};

V.start = function () {
  var learned = SP.filter(function (s) { return P.learned[s.id]; }).length;
  var cd = clDone(), cp = Math.round(cd / CL_TOTAL * 100);
  var cnt = function (a) { return a.length; };
  var quests = Object.keys(D.quests).reduce(function (a, g) { return a + D.quests[g].length; }, 0);
  return '<div class="hero"><h2>Dein Outward-Begleiter</h2><p class="lead" style="margin:0">Runenmagie, Rezepte, Karten und Checkliste in einer App. Namen stehen so, wie sie im deutschen Spiel heißen, soweit ich sie belegen konnte.</p></div>' +
    '<div class="tiles">' +
    '<button class="tile" data-act="go" data-t="runen"><b>' + learned + '/' + SP.length + '</b><span>Zauber gelernt</span></button>' +
    '<button class="tile" data-act="go" data-t="mehr" data-s="0"><b>' + cp + '%</b><span>Checkliste erledigt</span></button>' +
    '<button class="tile" data-act="go" data-t="rezepte"><b>' + (cnt(FIRE) + cnt(POT) + cnt(ALCH) + cnt(CRAFT)) + '</b><span>Rezepte</span></button>' +
    '<button class="tile" data-act="go" data-t="welt"><b>' + MAPS.length + '</b><span>Karten &amp; ' + Object.keys(D.towns).length + ' Städte</span></button>' +
    '<button class="tile" data-act="go" data-t="welt" data-s="3"><b>' + quests + '</b><span>Quests</span></button>' +
    '<button class="tile" data-act="go" data-t="mehr" data-s="3"><b>' + BOSS.length + '</b><span>Bosse</span></button>' +
    '</div>' +
    '<h2>Schnell-Tipps</h2><div class="card"><ul class="pl">' +
    '<li>Händler setzen sich alle 3 Tage zurück.</li>' +
    '<li>Kochen: Lagerfeuer = 1 Zutat, Kochtopf = bis 4 Zutaten.</li>' +
    '<li>Vendavel: Timer läuft 40 Tage ab Fraktionsbeitritt, nirgends sichtbar.</li>' +
    '<li>Rune Sage lernst du bei Flase in Berg.</li></ul></div>' +
    '<div class="note"><b>Deutsche Namen:</b> ' + NAMES_DE + ' von ' + NAMES_TOTAL + ' Zutaten- und Rezeptnamen sind belegt deutsch. Alles andere steht <span class="en">so</span> (englisch, gestrichelt unterstrichen), bis ich es aus dem Spiel belegen kann.</div>';
};

/* Runen */
V.runen = function () {
  var s = ST.sub.runen;
  if (s === 0) {
    var f = curF('rz', ['Alle', 'Einfach', 'Arcane', 'Offen']);
    var h = chips('rz', ['Alle', 'Einfach', 'Arcane', 'Offen']), any = false;
    SP.forEach(function (x) {
      var L = !!P.learned[x.id];
      if (f === 'Einfach' && x.adv) return; if (f === 'Arcane' && !x.adv) return; if (f === 'Offen' && L) return;
      any = true; var o = !!ST.open[x.id];
      h += '<div class="card"><button class="sp" data-act="tog" data-v="' + x.id + '" aria-expanded="' + o + '"><span class="n"><b>' + x.n + (x.adv ? '<span class="tag">Arcane</span>' : '') + '</b><small>' + x.sub + '</small></span>' + (L ? '<span class="ok">gelernt</span>' : '') + formula(x) + '</button>';
      if (o) h += '<dl>' + x.rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl><div class="pre">' + x.pre + '</div><div style="margin-top:12px"><button class="btn" data-act="learn" data-v="' + x.id + '" aria-pressed="' + L + '">Gelernt</button></div>';
      h += '</div>';
    });
    if (!any) h += '<div class="note">Nichts in dieser Ansicht.</div>';
    return h + '<div class="note"><b>Lesen:</b> › heißt erst links, dann rechts. Bei Arcane-Zaubern wirkst du erst den Basiszauber, dann die zwei Runen. Jede Rune kostet 8 Mana. Die Zaubernamen stehen englisch, weil ich die deutschen nicht belegen konnte.</div>';
  }
  if (s === 1) {
    var c = ST.cur;
    if (!c) { c = ST.cur = SP[Math.floor(Math.random() * SP.length)]; ST.pick = []; ST.locked = false; ST.fb = ''; }
    var slots = '';
    for (var i = 0; i < 2; i++) slots += '<div class="slot">' + (ST.pick[i] ? dot(ST.pick[i], true) : '') + '</div>';
    var acc = P.tot ? Math.round(P.hit / P.tot * 100) : 0;
    return '<div class="card trn"><div class="mut">' + (c.adv ? 'Arcane, erst ' + c.base + ' wirken' : 'Einfacher Zauber') + '</div><div class="q">Runic ' + c.n + '</div><div class="slots">' + slots + '</div>' +
      '<div class="pick">' + ['d', 'e', 'f', 's'].map(function (r) { return '<button data-act="pick" data-v="' + r + '">' + dot(r, true) + RN[r] + '</button>'; }).join('') + '</div>' +
      '<div class="fb ' + (ST.fbc || '') + '">' + ST.fb + '</div><button class="btn gold" data-act="next"' + (ST.locked ? '' : ' disabled') + '>Weiter</button>' +
      '<div class="stat"><div><b>' + (P.curStreak || 0) + '</b>Serie</div><div><b>' + P.best + '</b>Beste Serie</div><div><b>' + acc + '%</b>Treffer</div></div></div>' +
      '<div class="note"><b>Training:</b> Tippe die zwei Runen in der richtigen Reihenfolge. So sitzen die Kombinationen im Kampf.</div>';
  }
  if (s === 2) {
    return '<div class="card" id="sklist">' + skillsHtml() + '</div>' +
      '<div class="card"><div class="sum"><span>Summe</span><b id="sum"></b></div><div class="my"><label for="my" class="mut">Mein Silber</label><input id="my" class="field" type="number" inputmode="numeric" min="0" placeholder="0" value="' + esc(P.my) + '"></div><div id="diff" style="font-weight:700;margin-top:6px"></div></div>' +
      '<div class="note"><b>Hinweis:</b> Prefix und Internalized Lexicon schließen sich aus. Ob Arcane Syntax für Prefix nötig ist, sagen die Wiki-Seiten unterschiedlich. Prüfe das im Skill-Menü vor dem Kauf.</div>';
  }
  return '<div class="card"><dl style="margin:0">' +
    '<dt>Runen</dt><dd>50 Silber, 8 Mana, 2 s Abklingzeit je Rune</dd>' +
    '<dt>Lexikon</dt><dd>In der Nebenhand. Vay in Berg verkauft es.</dd>' +
    '<dt>Great Runic Blade</dt><dd>Wirkt ebenfalls als Lexikon</dd>' +
    '<dt>Well of Mana</dt><dd>+40 maximales Mana</dd>' +
    '<dt>Spezialisierung</dt><dd>Insgesamt nur drei Klassen, dauerhaft</dd></dl></div>' +
    '<div class="note"><b>Nicht belegt:</b> Mana-Kosten und Abklingzeit der fertigen Zauber, ob die Reihenfolge der Runen zwingend ist, und das genaue Zeitfenster zwischen den Runen. Prüfe das in der Skill-Beschreibung im Spiel.</div>';
};
function skillsHtml() {
  return SK.map(function (k) { return '<label class="sk"><input type="checkbox" data-skill="' + k.id + '"' + (P.skills[k.id] ? ' checked' : '') + '><span class="n">' + k.n + '<small>' + k.sub + '</small></span><span class="mut">' + k.p + ' Silber</span></label>'; }).join('');
}
function updSum() {
  var sum = 0; SK.forEach(function (k) { if (P.skills[k.id]) sum += k.p; });
  var el = $('#sum'); if (el) el.textContent = sum + ' Silber';
  var d = $('#diff'); if (!d) return;
  var my = parseInt(P.my, 10);
  if (isNaN(my) || P.my === '') { d.textContent = ''; }
  else if (my >= sum) { d.style.color = 'var(--ok)'; d.textContent = 'Übrig: ' + (my - sum) + ' Silber'; }
  else { d.style.color = 'var(--red)'; d.textContent = 'Es fehlen ' + (sum - my) + ' Silber'; }
}

/* Rezepte */
V.rezepte = function () {
  var s = ST.sub.rezepte, q = ST.rq.toLowerCase(), h;
  var field = '<input class="field" id="rq" type="search" placeholder="Rezept oder Zutat suchen (deutsch oder englisch)" autocomplete="off" value="' + esc(ST.rq) + '">';
  var ok = function (txt) { return !q || match(q, txt + ' ' + txt.split(' ').map(de).join(' ')); };
  var okR = function (name, ingr) { return !q || match(q, name + ' ' + de(name) + ' ' + ingr + ' ' + ingr.split(', ').map(function (p) { return de(p.replace(/ ×\d+| \(Any\)/g, '')); }).join(' ')); };
  if (s === 0) {
    var o = ['Alle', 'Lagerfeuer (1 Zutat)', 'Kochtopf (bis 4)'], f = curF('ko', o);
    h = field + chips('ko', o);
    if (f === 'Alle' || f.indexOf('Lager') === 0) {
      var fl = FIRE.filter(function (r) { return okR(r[0], r[1]); });
      if (fl.length) h += '<h2>Lagerfeuer</h2>' + fl.map(function (r) { return '<div class="card"><div class="l"><h3>' + nm(r[0]) + '</h3>' + orig(r[0]) + '</div><div class="ing">aus ' + ing(r[1]) + '</div></div>'; }).join('');
    }
    if (f === 'Alle' || f.indexOf('Koch') === 0) {
      var pl = POT.filter(function (r) { return okR(r[0], r[2]); });
      if (pl.length) h += '<h2>Kochtopf / Küche</h2>' + pl.map(function (r) { return recipe(r[0], r[1], r[2]); }).join('');
    }
    return h + '<div class="note">Effektwerte stehen nicht im Wiki-Rezeptindex. Generische Zutaten: Vegetable, Meat, Fish, Egg, Seaweed, Mushroom, Ration Ingredient.</div>' + dehint();
  }
  if (s === 1) {
    var oa = ['Alle', 'Grundspiel', 'Soroboreans', 'Three Brothers'], fa = curF('al', oa);
    var list = ALCH.filter(function (r) { return (fa === 'Alle' || (fa === 'Grundspiel' && !r[3]) || (fa === 'Soroboreans' && r[3] === 'S') || (fa === 'Three Brothers' && r[3] === 'TB')) && okR(r[0], r[2]); });
    return field + chips('al', oa) + (list.length ? list.map(function (r) { return recipe(r[0], r[1], r[2], r[3]); }).join('') : '<div class="note">Keine Treffer.</div>') + '<div class="note">Alchemy Kit über Lagerfeuer nötig. Fehlversuch zerstört die Zutaten.</div>' + dehint();
  }
  var ob = ['Alle', 'Allgemein', 'Waffen'], fb = curF('ba', ob);
  var idx = CRAFT.findIndex(function (r) { return r[0] === 'Assassin Claymore'; });
  var cl = CRAFT.map(function (r, i) { return [r, i < idx ? 'Allgemein' : 'Waffen']; }).filter(function (x) { return (fb === 'Alle' || x[1] === fb) && okR(x[0][0], x[0][2]); });
  return field + chips('ba', ob) + (cl.length ? cl.map(function (x) { return recipe(x[0][0], x[0][1], x[0][2]); }).join('') : '<div class="note">Keine Treffer.</div>') + '<div class="note">Ohne Station im Überlebensmenü. Die Waffenliste im Wiki ist sehr lang, hier steht der erste Teil bis „Ghost Parallel".</div>' + dehint();
};
function dehint() { return '<p class="mut" style="text-align:center">Deutsch belegt: ' + NAMES_DE + ' von ' + NAMES_TOTAL + ' Namen. <span class="en">Gestrichelt</span> = noch englisch.</p>'; }

/* Welt */
V.welt = function () {
  var s = ST.sub.welt;
  if (s === 0) {
    return '<p class="lead">Interaktive Karte von tk-master, eingebettet. Zoomen und Verschieben mit zwei Fingern. Sie braucht Internet.</p><div class="card" style="padding:6px"><iframe class="mapframe" title="Outward Interactive Map" src="https://tk-master.github.io/OutwardInteractiveMap/" loading="lazy" allowfullscreen></iframe></div><div class="links"><a href="https://tk-master.github.io/OutwardInteractiveMap/" target="_blank" rel="noopener">Karte im Vollbild öffnen</a></div><div class="note">Falls die Karte hier leer bleibt, öffne sie über den Link. Die Wiki-Karten findest du unter „Karten“.</div>';
  }
  if (s === 1) {
    var h = '<p class="lead">Die Bilder kommen live aus dem Outward-Wiki (Internet nötig). Tippe ein Bild, um es groß zu öffnen.</p>';
    h += MAPS.map(function (m) {
      return '<div class="card"><h3>' + esc(m[0]) + '</h3><a href="' + fp(m[1][0]) + '" target="_blank" rel="noopener"><img class="mapimg" loading="lazy" alt="' + esc(m[0]) + '" src="' + fp(m[1][0]) + '"' + (m[1][1] ? ' data-alt="' + fp(m[1][1]) + '"' : '') + '></a><div class="links"><a href="' + W + '/wiki/' + m[2] + '" target="_blank" rel="noopener">Ortsseite im Wiki</a></div></div>';
    }).join('');
    h += '<h2>Regionen</h2><div class="tw"><table><tr><th>Region</th><th>Stadt</th><th>Info</th></tr>' + D.regions.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('') + '</table></div>';
    return h;
  }
  if (s === 2) {
    var towns = Object.keys(D.towns), t = ST.f.ort && D.towns[ST.f.ort] ? ST.f.ort : towns[0];
    var c = D.towns[t], L = { merchants: 'Händler', smith: 'Schmied', teachers: 'Lehrer', trainers: 'Trainer', inn: 'Gasthaus', house: 'Haus / Lager', quests: 'Quests', poi: 'Besonderes' };
    var out = chips('ort', towns) + '<div class="card"><h3>' + esc(t) + ' <span class="mut">' + esc(c.region) + '</span></h3><div class="links"><a href="' + W + '/wiki/' + (TOWNLINK[t] || t) + '" target="_blank" rel="noopener">Stadtseite im Wiki</a></div>';
    Object.keys(L).forEach(function (k) { if (c[k]) out += '<div class="row"><b>' + L[k] + '</b><div class="mut">' + esc(c[k]) + '</div></div>'; });
    out += '</div><h2>Orte in Chersonese</h2>' + D.places.map(function (p) { return '<div class="card"><h3>' + esc(p[0]) + '</h3><div class="sub">' + esc(p[2]) + '</div></div>'; }).join('');
    return out;
  }
  var q = '<h2>Fraktionen</h2><div class="note">' + esc(D.factionNote) + '</div>' + D.factions.map(function (f) { return '<div class="card"><h3>' + esc(f[0]) + ' <span class="mut">' + esc(f[1]) + '</span></h3><div class="sub">' + esc(f[2]) + '</div></div>'; }).join('');
  Object.keys(D.quests).forEach(function (g) {
    q += '<details><summary>' + esc(g) + ' <span class="mut">' + D.quests[g].length + '</span></summary><div>' + D.quests[g].map(function (x) { return '<div class="row">' + esc(x[0]) + '<div class="mut">' + [x[1], x[2] && 'Zeitlimit: ' + x[2]].filter(Boolean).map(esc).join(' · ') + '</div></div>'; }).join('') + '</div></details>';
  });
  return q;
};

/* Mehr */
V.mehr = function () {
  var s = ST.sub.mehr;
  if (s === 0) {
    var n = clDone(), pct = Math.round(n / CL_TOTAL * 100);
    var h = '<div class="card"><div class="prog"><span><b>' + n + '</b> von ' + CL_TOTAL + ' erledigt</span><b>' + pct + ' %</b></div><div class="bar"><i style="width:' + pct + '%"></i></div></div>';
    CL.forEach(function (sec) {
      h += '<h2>' + esc(sec.t) + ' <span class="mut" style="font:400 13px system-ui">' + esc(sec.p) + '</span></h2><div class="card">';
      sec.items.forEach(function (it) {
        h += '<label class="chk"><input type="checkbox" data-chk="' + it.id + '"' + (C[it.id] ? ' checked' : '') + '><span class="t">' + esc(it.x) + (it.g ? '<span class="g">' + esc(it.g) + ' Silber</span>' : '') + (it.s ? '<small>' + esc(it.s) + '</small>' : '') + '</span></label>';
      });
      h += '</div>';
    });
    return h + '<div class="note">Ohne Fraktion fehlen dir die Belohnungen der Fraktionsquests ab der vierten Hauptquest. Bosse und Nebenquests füllen die Lücke.</div><button class="btn" data-act="reset">Alle Haken entfernen</button>';
  }
  if (s === 1) {
    return '<div class="note">' + esc(D.skillRules) + '</div><h2>Klassen &amp; Lehrer</h2><div class="tw"><table><tr><th>Klasse</th><th>Lehrer</th><th>Ort</th></tr>' + D.trees.map(function (t) { return '<tr><td>' + esc(t[0]) + '</td><td>' + esc(t[1]) + '</td><td>' + esc(t[2]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h2>Trainer <span class="mut" style="font:400 13px system-ui">meist 50 Silber</span></h2>' + D.trainerSkills.map(function (t) { return '<div class="card"><h3>' + esc(t[1]) + '</h3><div class="sub">' + esc(t[0]) + ' · ' + esc(t[2]) + '</div></div>'; }).join('');
  }
  if (s === 2) {
    return '<div class="note">' + esc(D.packNote) + '</div><div class="tw"><table><tr><th>Rucksack</th><th>Platz</th><th>Gew.</th><th>Effekt</th></tr>' + PACKS.map(function (p) { return '<tr><td>' + nm(p[0]) + '</td><td>' + esc(p[1]) + '</td><td>' + esc(p[2]) + '</td><td>' + esc(p[3]) + '</td></tr>'; }).join('') + '</table></div>';
  }
  if (s === 3) {
    return '<div class="note">Alle Bosse sind optional. Meist in Unknown Arenas. Light Mender (Spire of Light) und Plague Doctor (Dark Ziggurat) gibt es nur einmal.</div><div class="tw"><table><tr><th>Boss</th><th>Klasse</th><th>HP</th></tr>' + BOSS.map(function (b) { return '<tr><td>' + esc(b[0]) + '</td><td>' + esc(KL[b[1]] || b[1]) + '</td><td>' + esc(b[2]) + '</td></tr>'; }).join('') + '</table></div><h2>Gegner</h2><div class="note">' + esc(D.enemies) + '</div>';
  }
  return D.know.map(function (k) { return '<details open><summary>' + esc(k[0]) + '</summary><div><ul class="pl">' + k[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></details>'; }).join('');
};

/* Suche */
function searchIndex(q) {
  var out = [], add = function (kind, title, sub, t, s, key) {
    if (match(q, title + ' ' + de(title) + ' ' + sub + ' ' + (key || ''))) out.push({ kind: kind, title: has(title) ? DE[title] : title, sub: sub, t: t, s: s });
  };
  FIRE.forEach(function (r) { add('Kochen', r[0], r[1], 'rezepte', 0, ing(r[1]).replace(/<[^>]+>/g, '')); });
  POT.forEach(function (r) { add('Kochen', r[0], r[2], 'rezepte', 0, r[2].split(', ').map(de).join(' ')); });
  ALCH.forEach(function (r) { add('Alchemie', r[0], r[2], 'rezepte', 1, r[2].split(', ').map(de).join(' ')); });
  CRAFT.forEach(function (r) { add('Basteln', r[0], r[2], 'rezepte', 2, r[2].split(', ').map(de).join(' ')); });
  Object.keys(D.towns).forEach(function (t) { add('Stadt', t, Object.keys(D.towns[t]).map(function (k) { return D.towns[t][k]; }).join(' · '), 'welt', 2); });
  D.places.forEach(function (p) { add('Ort', p[0], p[2], 'welt', 2); });
  MAPS.forEach(function (m) { add('Karte', m[0], 'Karte', 'welt', 1); });
  Object.keys(D.quests).forEach(function (g) { D.quests[g].forEach(function (x) { add('Quest', x[0], x[1] || '', 'welt', 3); }); });
  D.trainerSkills.forEach(function (t) { add('Skill', t[1], t[0] + ' · ' + t[2], 'mehr', 1); });
  D.trees.forEach(function (t) { add('Skill', t[0], t[1] + ' · ' + t[2], 'mehr', 1); });
  PACKS.forEach(function (p) { add('Rucksack', p[0], p[3], 'mehr', 2); });
  BOSS.forEach(function (b) { add('Boss', b[0], b[1], 'mehr', 3); });
  D.know.forEach(function (k) { k[1].forEach(function (x) { add('Wissen', k[0], x, 'mehr', 4); }); });
  SP.forEach(function (s) { add('Zauber', s.n, s.sub, 'runen', 0); });
  CL.forEach(function (sec) { sec.items.forEach(function (i) { add('Checkliste', i.x, i.s || '', 'mehr', 0); }); });
  return out;
}
function searchResults() {
  var q = ST.q.trim().toLowerCase();
  if (q.length < 2) return '<p class="mut">Mindestens zwei Buchstaben. Deutsch oder englisch.</p>';
  var r = searchIndex(q);
  return '<p class="mut">' + r.length + ' Treffer</p>' + r.slice(0, 60).map(function (x) {
    return '<button class="card" style="display:block;width:100%;text-align:left;cursor:pointer" data-act="go" data-t="' + x.t + '" data-s="' + x.s + '"><h3>' + esc(x.title) + '<span class="tag">' + x.kind + '</span></h3><div class="sub">' + esc(x.sub.slice(0, 160)) + '</div></button>';
  }).join('');
}

/* ---------- Rendern ---------- */
function render(keepScroll) {
  var y = window.scrollY, t = TABS.filter(function (x) { return x.k === ST.tab; })[0];
  $('#seg').innerHTML = !ST.search && t.subs.length ? '<div class="seg">' + t.subs.map(function (s, i) { return '<button data-act="sub" data-v="' + i + '" aria-pressed="' + (ST.sub[ST.tab] === i) + '">' + s + '</button>'; }).join('') + '</div>' : '';
  $('#nav').innerHTML = '<div>' + TABS.map(function (x) { return '<button data-act="go" data-t="' + x.k + '" ' + (x.k === ST.tab && !ST.search ? 'aria-current="page"' : '') + '><svg viewBox="0 0 24 24">' + ICON[x.k] + '</svg>' + x.l + '</button>'; }).join('') + '</div>';
  $('#view').innerHTML = ST.search
    ? '<input class="field" id="gq" type="search" placeholder="Alles durchsuchen: Zutat, Rezept, Ort, Quest …" autocomplete="off" value="' + esc(ST.q) + '"><div id="sr">' + searchResults() + '</div>'
    : V[ST.tab]();
  if (!ST.search && ST.tab === 'runen' && ST.sub.runen === 2) updSum();
  window.scrollTo(0, keepScroll ? y : 0);
}
function go(tab, sub) { ST.search = false; ST.tab = tab; if (sub != null && ST.sub[tab] != null) ST.sub[tab] = sub; if (tab === 'runen' && ST.sub.runen === 1) ST.cur = null; render(false); }

/* ---------- Ereignisse ---------- */
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-act]'); if (!b) return;
  var a = b.dataset.act, v = b.dataset.v;
  if (a === 'go') return go(b.dataset.t, b.dataset.s != null ? +b.dataset.s : null);
  if (a === 'sub') { ST.sub[ST.tab] = +v; if (ST.tab === 'runen' && +v === 1) ST.cur = null; return render(false); }
  if (a === 'f') { ST.f[b.dataset.k] = v; return render(true); }
  if (a === 'tog') { ST.open[v] = !ST.open[v]; return render(true); }
  if (a === 'learn') { P.learned[v] = !P.learned[v]; save(PK, P); return render(true); }
  if (a === 'pick') {
    if (ST.locked) return; ST.pick.push(v);
    if (ST.pick.length === 2) {
      ST.locked = true; P.tot++;
      if (ST.pick[0] === ST.cur.seq[0] && ST.pick[1] === ST.cur.seq[1]) { P.hit++; P.curStreak = (P.curStreak || 0) + 1; if (P.curStreak > P.best) P.best = P.curStreak; ST.fb = 'Richtig'; ST.fbc = 'good'; }
      else { P.curStreak = 0; ST.fb = 'Falsch. Richtig: ' + RN[ST.cur.seq[0]] + ' › ' + RN[ST.cur.seq[1]]; ST.fbc = 'bad'; }
      save(PK, P);
    }
    return render(true);
  }
  if (a === 'next') { ST.cur = null; return render(true); }
  if (a === 'reset') { C = {}; save(CK, C); return render(true); }
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t.dataset && t.dataset.chk) { C[t.dataset.chk] = t.checked; save(CK, C); return render(true); }
  if (t.dataset && t.dataset.skill) {
    var k = SK.filter(function (x) { return x.id === t.dataset.skill; })[0];
    P.skills[k.id] = t.checked; if (t.checked && k.ex) P.skills[k.ex] = false; save(PK, P); return render(true);
  }
});
document.addEventListener('input', function (e) {
  var t = e.target;
  if (t.id === 'my') { P.my = t.value; save(PK, P); return updSum(); }
  if (t.id === 'gq') { ST.q = t.value; var sr = $('#sr'); if (sr) sr.innerHTML = searchResults(); return; }
  if (t.id === 'rq') { ST.rq = t.value; var pos = t.selectionStart; render(true); var n = $('#rq'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) {} } }
});
document.addEventListener('error', function (e) {
  var i = e.target;
  if (!i || i.tagName !== 'IMG' || !i.classList.contains('mapimg')) return;
  if (i.dataset.alt && !i.dataset.tried) { i.dataset.tried = '1'; i.src = i.dataset.alt; return; }
  var s = document.createElement('span'); s.className = 'imgfail'; s.textContent = 'Bild lässt sich nicht laden. Tippe hier, um es im Wiki zu öffnen.';
  i.replaceWith(s);
}, true);
$('#searchbtn').addEventListener('click', function () { ST.search = !ST.search; render(false); if (ST.search) { var g = $('#gq'); if (g) g.focus(); } });

window.OW = { go: go, ST: ST, render: render, search: function (q) { ST.q = q; return searchResults(); }, stats: { de: NAMES_DE, total: NAMES_TOTAL } };
(function () { var h = (location.hash || '').replace('#', '').split('/'), t = TABS.filter(function (x) { return x.k === h[0]; })[0]; if (t) { ST.tab = t.k; if (h[1] != null && ST.sub[t.k] != null && +h[1] < t.subs.length) ST.sub[t.k] = +h[1]; } })();
render(false);
})();

(function () {
'use strict';
var D = window.D, DE = window.DE || {};
var $ = function (s) { return document.querySelector(s); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
var parse = function (t, n) { return t.split('\n').map(function (l) { return l.split('|').slice(0, n); }); };

var FIRE = parse(D.fire, 2), POT = parse(D.pot, 3), ALCH = parse(D.alch, 4), CRAFT = parse(D.craft, 3);
var PACKS = parse(D.packs, 4), BOSS = parse(D.bosses, 3);
var FUNDL = window.FUND ? parse(window.FUND, 4) : [], FUNDM = {};
FUNDL.forEach(function (r) { FUNDM[r[0]] = r; });
function fundline(name) {
  var r = FUNDM[name]; if (!r) return '';
  var row = function (l, t) { return t ? '<div><span class="fl">' + l + '</span>' + esc(t) + '</div>' : ''; };
  return '<div class="fd">' + row('Händler', r[1]) + row('Drops', r[2]) + row('Sammeln', r[3]) + '</div>';
}
var WL = [], WM = {};
(function () { var typ = ''; (window.WEAP || '').split('\n').forEach(function (l) {
  if (l.charAt(0) === '#') { typ = l.slice(1); return; }
  var p = l.split('|'); if (p.length < 11) return;
  var o = { n: p[0], t: typ, dmg: p[1], imp: p[2], prot: p[3], bar: p[4], sta: p[5], spd: p[6], bon: p[7], dur: p[8], wt: p[9], eff: p[10] };
  WL.push(o); WM[o.n] = o; }); })();
function statRows(o) {
  var r = function (l, v) { return v && v !== '-' ? '<div><span class="fl">' + l + '</span>' + esc(v) + '</div>' : ''; };
  return r('Schaden', o.dmg) + r('Impact', o.imp) + r('Schutz', o.prot) + r('Barriere', o.bar) + r('Ausdauer', o.sta) + r('Tempo', o.spd) + r('Elementbonus', o.bon) + r('Haltbarkeit', o.dur) + r('Gewicht', o.wt) + r('Effekte', o.eff);
}
function statsHtml(name) {
  var o = WM[name]; if (!o) return '';
  return '<details class="st"><summary>Werte anzeigen</summary><div class="fd">' + statRows(o) + '</div></details>';
}
var FOODL = window.FOOD ? parse(window.FOOD, 5) : [], FOODM = {};
FOODL.forEach(function (r) { FOODM[r[0]] = r; });
function fxline(name) {
  var r = FOODM[name]; if (!r) return '';
  var v = [r[1] ? 'Durst ' + r[1] : '', r[2] ? 'Hunger ' + r[2] : '', r[3] ? 'hält ' + r[3] : ''].filter(Boolean).join(' · ');
  return '<div class="fx">' + (r[4] ? '<b>' + esc(r[4]) + '</b>' : '<span class="mut">keine Effekte</span>') + (v ? '<small>' + esc(v) + '</small>' : '') + '</div>';
}
var EL = [];
(function () { var sec = ''; (window.ENEMY || '').split('\n').forEach(function (l) {
  if (l.charAt(0) === '#') { sec = l.slice(1); return; }
  var p = l.split('|'); if (p.length < 15) return;
  EL.push({ n: p[0], k: p[1], hp: p[2], rg: p[3], r: p.slice(4, 11), imp: p[10], pr: p[11], im: p[12], dm: p[13], ef: p[14], s: sec }); }); })();
var ERN = ['Physisch', 'Äther', 'Verfall', 'Blitz', 'Frost', 'Feuer', 'Impact'];
function dt(t) { return String(t).replace(/Physical/g, 'Physisch').replace(/Ethereal/g, 'Äther').replace(/Decay/g, 'Verfall').replace(/Lightning/g, 'Blitz').replace(/Fire/g, 'Feuer').replace(/Frost/g, 'Frost').replace(/Varies/g, 'wechselnd').replace(/\bje\b/g, 'je'); }
function weakOf(o) { return o.r.map(function (v, i) { return [ERN[i], parseInt(v, 10)]; }).filter(function (x) { return x[1] < 0; }); }
function enemyCard(o) {
  var wk = weakOf(o), res = o.r.map(function (v, i) { return v === '-' ? '' : '<span class="rs' + (parseInt(v, 10) < 0 ? ' neg' : parseInt(v, 10) >= 50 ? ' hi' : '') + '"><i>' + ERN[i] + '</i>' + esc(v) + '</span>'; }).join('');
  var row = function (l, t) { return t && t !== '-' ? '<div><span class="fl">' + l + '</span>' + esc(t) + '</div>' : ''; };
  var wtxt = wk.length ? wk.map(function (x) { return x[0] + ' ' + x[1] + '%'; }).join(', ') : 'keine Elementschwäche';
  return '<div class="card"><details class="st w"><summary><span class="l"><h3>' + esc(o.n) + '<span class="tag">' + esc(KL[o.k] || o.k) + '</span></h3></span><span class="sm">' + esc(o.hp) + ' HP' + (wk.length ? ' · schwach: ' + esc(wk.map(function (x) { return x[0]; }).join('/')) : '') + '</span></summary>' +
    '<div class="fd">' + row('HP', o.hp + (o.rg !== '-' ? ' (Regen ' + o.rg + '/s)' : '')) + row('Schwäche', wtxt) + row('Schutz', o.pr) + row('Immun gegen', o.im) + row('Angriff', dt(o.dm)) + row('Löst aus', o.ef) + '</div><div class="rsw">' + res + '</div></details></div>';
}
var KL = { Giant: 'Riese', Golem: 'Golem', Bandit: 'Bandit', Bandits: 'Bandit', Hive: 'Hive', Dweller: 'Dweller', Gargoyle: 'Gargoyle', Elemental: 'Elementar', Undead: 'Untot', 'Undead (Skeleton)': 'Untot (Skelett)', 'Undead (Ghost)': 'Untot (Geist)', Reptilian: 'Reptil', Wildlife: 'Wildtier', 'Fire Elemental': 'Feuerelementar', Ghost: 'Geist', Scourge: 'Geißel', Troglodyte: 'Troglodyt', 'Living Thought': 'Lebender Gedanke', Humanoid: 'Humanoid' };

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
  ] },
  { t: 'Wunschwaffen', p: 'Später', items: [
    { id: 'w1', x: 'Worldedge Greataxe: Tyrant of the Hive besiegen', s: 'Droppt sie zu 100 %. 24,5 Physisch + 24,5 Verfall, Impact 48, Tempo 1,1, Ausdauer 6,7, Haltbarkeit 525.' },
    { id: 'w2', x: 'Tsar Claymore: Plague Doctor in der Dark Ziggurat besiegen', s: 'Wird nach dem Kampf von ihm hergestellt. Höchster physischer Schaden aller Zweihandschwerter, aber das langsamste Tempo (0,8), unendliche Haltbarkeit, Gewicht 9.' },
    { id: 'w3', x: 'Tsar Claymore: Zutaten sammeln', s: 'Laut Guide 2× Tsar Stone, 1× Palladium Scrap, 1× Hackmanite. Rezept nicht gegen das Spiel geprüft.' }
  ] }
];
/* ---------- Checkliste: Dein Build (Speer, Pistole, Hex) ---------- */
var CLU = [
  { t: 'Cierzo: Start', p: 'Dein Build, Etappe 1', items: [
    { id: 'u1', x: 'Rissa, Yzan (Nordost-Strand), Oliele, dann wieder Rissa', s: 'Hauptquest "Looking to the Future". Das Blue-Chamber-Angebot ablehnen.' },
    { id: 'u2', x: 'Loud-Hammer: Iron Spear kaufen', s: 'Wird später zum Gold-Lich Spear verarbeitet.', g: '-25' },
    { id: 'u3', x: 'Iron Scrap auf Vorrat kaufen', s: 'Je 3 Silber. Das ist die Munition für Shatter Bullet.' },
    { id: 'u4', x: 'Kugeln für die Pistole kaufen', s: 'Je 3 Silber.' }
  ] },
  { t: 'Heroic Kingdom und Levant', p: 'Dein Build, Etappe 2', items: [
    { id: 'u5', x: 'Von Cierzo über Berg und Enmerkar nach Levant laufen' },
    { id: 'u6', x: 'Levant: Yzan im Nordwest-Viertel, dem Heroic Kingdom beitreten' },
    { id: 'u7', x: 'Cyrene-Aufgabe erledigen oder Baron Montgomery bezahlen', s: 'Danach Königin Calixa im Palast Treue schwören.', g: '-200' },
    { id: 'u8', x: '3 Tage warten', s: 'Dann startet die Questreihe: Tending the Flame, Sand Corsairs, Mouths to Feed, Heroic Peacemaker.' },
    { id: 'u9', x: 'Jaimon: Shatter Bullet lernen', s: 'Mercenary-Trainer. Braucht Pistole und Iron Scrap. Der Schuss selbst läuft über Fire/Reload (Starter-Skill).', g: '-50' },
    { id: 'u10', x: 'Jaimon: übrige Mercenary-Skills nach deinem Bild', s: 'Frost Bullet 100, Fast Maintenance 50, Armor Training 100, Swift Foot 500 plus Breakthrough, Marathoner 600. Nur das, was bei dir nicht durchgestrichen ist.' },
    { id: 'u11', x: 'Orsten oder Tokuga: Cannon Pistol kaufen', g: '-200' },
    { id: 'u12', x: 'Tamara: zweiten Gold-Lich Mechanism kaufen', s: '70 Silber, aber nur mit 36 % Chance im Angebot. Sonst neu laden oder bei Golden Minions (50 %) droppen lassen.', g: '-70' },
    { id: 'u13', x: 'Firefly Powder besorgen', s: 'Fundort habe ich noch nicht geprüft.' },
    { id: 'u14', x: 'Gold-Lich Spear craften', s: 'Iron Spear, 2 Gold-Lich Mechanism, Firefly Powder. 26 physisch + 14 Blitz, 400 Haltbarkeit. Übergangswaffe bis zum Griigmerk.' },
    { id: 'u31', x: 'Gold-Lich Spear mit Molepig Sigh verzaubern', s: '+5 flacher Ethereal-Schaden. Pro Waffe nur eine Verzauberung. Rezept, Pedestal, Pillars und Incense verkaufen einige Alchemisten (Fundort noch nicht geprüft). Varnish bleibt zusätzlich möglich, es ersetzt den Waffenschaden nicht.' }
  ] },
  { t: 'Quests, Rucksack, Rüstung', p: 'Dein Build, Etappe 3', items: [
    { id: 'u15', x: 'Tending the Flame', s: 'Cyrene in Levant, dann Cyrene in der Blue Chamber in Berg, bei Kapros Option 2, Burnt Outpost im Süden von Enmerkar (Banditen töten), dann Rissa und Kirouac, zurück zu Cyrene. Danach beginnt der Krieg.' },
    { id: 'u16', x: 'Large Emerald beim Soroborean Caravaneer kaufen', s: 'Gibt es in Cierzo, Berg, Levant und Monsoon (32 bis 45 %).', g: '-80' },
    { id: 'u17', x: "Royal Manticore's Lair: Zhorn's Hunting Backpack holen", s: 'Westlich vom Cabal of Wind Temple. In der ersten Kaverne links die Kante runterspringen. RECHTE Tür (Large Emerald). Die linke braucht einen Medium Ruby und führt zur Palladium Vein. Kein Pflichtboss.' },
    { id: 'u18', x: 'Quikiza in Berg: Black Plate Armor und Boots kaufen', s: 'Rüstung 560, Stiefel 280. Nur 21 % Chance im Angebot. Helm weglassen (+40 % Manakosten). Alternative: Bradley Auteil in Harmattan.', g: '-840' },
    { id: 'u19', x: 'Sand Corsairs', s: 'Hat Bestechungsoptionen und einen optionalen Kampf gegen Zagis.' },
    { id: 'u20', x: 'Mouths to Feed', s: 'Calixa, Laine Aberforth in Monsoon (5 Marshmelon, 1 Phytosaur Horn, 12 Stunden warten), Soroborean Caravaneer, Tafel aus dem Spire of Light (Barriere-Hebel kippen, Light Mender überspringen), 300 Silber oder Clayton-Gefallen, zurück zu Calixa. Belohnung: Alchemical Experiment (+15 % Schaden).' }
  ] },
  { t: 'Skills in Monsoon und Harmattan', p: 'Dein Build, Etappe 4', items: [
    { id: 'u21', x: 'Galira in Monsoon: Warrior-Monk-Skills', s: 'Brace, Slow Metabolism, Focus je 50. Steadfast Ascetic 500 plus Breakthrough. Counterstrike und Master of Motion je 600. Nach deinem Bild.' },
    { id: 'u22', x: 'Ella Lockwell in Harmattan: Hex Mage', s: 'Jinx 50, Torment 100, Nightmares 100, Bloodlust 500 plus Breakthrough.' },
    { id: 'u23', x: 'Rupture lernen (Harmattan, Ella Lockwell)', s: '600 Silber, braucht Bloodlust. Schließt Blood Sigil aus. 10 Mana, 10 Sekunden Cooldown.', g: '-600' },
    { id: 'u24', x: 'Heroic Peacemaker abschließen', s: 'Schaltet die Unknown Arenas frei.' }
  ] },
  { t: 'Relikte und Griigmerk', p: 'Dein Build, später', items: [
    { id: 'u25', x: 'Arenen leeren: Berg, Parched Shipwrecks, Conflux Mountain, Giants Village Süd, Cabal of Wind Temple', s: 'Alle Bosse töten, die Kiste gibt 2 von 4 möglichen Relikten. Arenen setzen sich nach 7 Tagen draußen zurück.' },
    { id: 'u26', x: 'Relikte sammeln', s: 'Calixa 3, Scourge 2, Gep 2, Vendavel 2, Haunted 1, Pearlbird 1, Leyline 1 (insgesamt 12).' },
    { id: 'u27', x: 'Griigmerk kÄramerk craften', s: "Gep's Generosity, Scourge's Tears, Haunted Memory, Calixa's Relic. Kein Craftingtisch nötig." },
    { id: 'u28', x: 'Shock Armor craften', s: "Pearlbird's Courage, Scourge's Tears, Calixa's Relic, Vendavel's Hospitality." },
    { id: 'u29', x: 'Shock Boots craften', s: "Gep's Generosity, Calixa's Relic, Leyline Figment, Vendavel's Hospitality." },
    { id: 'u30', x: 'Orichalcum-Helm', s: 'Nur über die Legacy-Kiste (Marsch, Spire of Light): Der Vorgängercharakter legt den Black Plate Helm hinein, bevor du den neuen Charakter anlegst. +30 % Manakosten, bei deinem Build verkraftbar.' }
  ] }
];

/* ---------- Checkliste: Tank (Freundin) ---------- */
var CLT = [
  { t: 'Holy Mission', p: 'Tank, Etappe 1', items: [
    { id: 't1', x: 'Der Holy Mission beitreten', s: 'Beitritt in Monsoon. Genauen Ablauf habe ich nicht geprüft.' },
    { id: 't2', x: 'Hauptquest der Holy Mission abschließen', s: 'Nur dadurch bekommt sie das Candle Plate Set.' },
    { id: 't3', x: 'Truth and Purpose: Streitgespräch mit den Rebel Priests', s: 'Immer Option 3, danach im Kampf besiegen. Gibt das Radiant Wolf Sword (34 Blitz, Tempo 1,0, unzerstörbar). Die Rüstung kann ebenfalls Belohnung sein.' },
    { id: 't4', x: 'Candle Plate Set: Brust, Stiefel, Helm', s: 'Zusammen Schutz 7, 68 % physisch, 49 % Impact, 60 % Feuer und Blitz, 20 % Korruption. Gewicht 38, Ausdauer +14 %, Tempo -14 %.' }
  ] },
  { t: 'Waffe und Rucksack', p: 'Tank, Etappe 2', items: [
    { id: 't5', x: 'Royal Manticore töten: Starchild Claymore', s: 'Droppt zu 100 %. Zweihänder, 25,5 physisch + 25,5 Blitz, Impact 52, Tempo 1,1, Haltbarkeit 500. Tempo wie die Sinner Claymore.' },
    { id: 't6', x: 'Large Emerald beim Soroborean Caravaneer kaufen', g: '-80' },
    { id: 't7', x: "Royal Manticore's Lair: Zhorn's Hunting Backpack", s: 'Rechte Tür mit Large Emerald. Der Manticore streift in der Nähe herum, beides lässt sich auf einer Tour holen.' }
  ] },
  { t: 'Skills ohne Schild', p: 'Tank, Etappe 3', items: [
    { id: 't8', x: 'Galira in Monsoon: Brace', s: 'Blockt einen Angriff, gibt Discipline, stößt Gegner zurück. 200 Sekunden Cooldown.', g: '-50' },
    { id: 't9', x: 'Galira in Monsoon: Master of Motion, dann Counterstrike', s: 'Counterstrike pariert und schlägt mit 2,5-fachem Schaden zurück. Je 600 Silber. Schließt Flash Onslaught aus.', g: '-1200' },
    { id: 't10', x: 'Galira: Steadfast Ascetic, Focus, Slow Metabolism', s: 'Steadfast Ascetic 500 plus Breakthrough, Focus und Slow Metabolism je 50.' },
    { id: 't11', x: 'Cabal Hermit: Shamanic Resonance, Weather Tolerance, Call to Elements' },
    { id: 't12', x: 'Wild Hunter: Enrage', s: 'Laut einem Axt-Build im Wiki bei Burac in der Cierzo-Region.' },
    { id: 't13', x: 'Primal Ritualist (DLC, Harmattan): Sacred Fumes, Welkin Ring, Haunting Beat' },
    { id: 't14', x: 'Jaimon in Levant: Armor Training und Fast Maintenance', s: '100 und 50 Silber.', g: '-150' },
    { id: 't15', x: 'Breakthroughs prüfen', s: 'Das Wiki nennt Shamanic Resonance, Steadfast Ascetic, Sacred Fumes und Holy Mission. Es gibt nur 3 Punkte, also vor dem Ausgeben nachsehen, ob Holy Mission ein eigener Punkt ist.' },
    { id: 't16', x: 'Quickslots belegen', s: 'Counterstrike, Brace, Elemental Discharge, Haunting Beat, Welkin Ring, Infuse Light, Blessed, Enrage. Shield Charge, Steady Arm und den Schild lässt sie weg.' }
  ] },
  { t: 'Tränke und Buffs', p: 'Tank, vor Bosskämpfen', items: [
    { id: 't17', x: 'Buffs: Blessed, Focus, Enrage, Mist, Possessed, Cool, Warm' },
    { id: 't18', x: 'Tränke: Stoneflesh Elixir, Elemental Resistance Potion, Warrior Elixir, Runic Protection, Bolt Varnish' }
  ] }
];
var ALLCL = CL.concat(CLU, CLT);
var CLSETS = [['Allgemein', CL], ['Dein Build', CLU], ['Tank', CLT]];
var CL_TOTAL = ALLCL.reduce(function (a, s) { return a + s.items.length; }, 0);
var clDone = function () { var n = 0; ALLCL.forEach(function (s) { s.items.forEach(function (i) { if (C[i.id]) n++; }); }); return n; };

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
var TOWNIMG = { 'Harmattan (DLC)': 'img/stadt-harmattan.jpg' };
var TOWNLINK = { Cierzo: 'Cierzo', Berg: 'Berg', Levant: 'Levant', Monsoon: 'Monsoon', 'Harmattan (DLC)': 'Harmattan', 'New Sirocco (DLC)': 'New_Sirocco' };
var fp = function (f) { return W + '/wiki/Special:FilePath/' + encodeURIComponent(f); };


/* ---------- Eigene Karte (Bilder: Outward-Community auf Reddit, Spielkarten von Nine Dots) ---------- */
var REG = [
  { k: 'chersonese', n: 'Chersonese', img: 'img/chersonese.jpg', mk: [
    ['Cierzo', 'city', 8.8, 27.9, 'Cierzo'], ["Bandit Camp (Montcalm Clan Fort)", 'poi', 40.0, 9.3], ['Ancient Ruins (Corrupted Tombs)', 'poi', 58.4, 8.2], ["Mansion's Cellar", 'poi', 85.8, 5.6],
    ["Cabal of Wind Tower (Hermit's House)", 'poi', 87.4, 17.2], ['Blister Burrow', 'poi', 16.9, 13.2], ['Fort (Ghost Pass)', 'poi', 66.0, 35.2], ['Hyena Burrow', 'poi', 21.6, 46.2],
    ['Starfish Cave', 'poi', 8.2, 51.6], ['Conflux Mountain', 'poi', 44.7, 54.9], ['Trog Infiltration', 'poi', 20.9, 70.2], ["Bandit Camp (Bandits' Prison)", 'poi', 63.3, 69.3],
    ['Vigil Pylon', 'pylon', 86.3, 62.5], ['Voltaic Hatchery', 'poi', 77.7, 81.1], ['Vendavel Fortress', 'poi', 26.5, 82.6], ["Ancient Ruins (Pirates' Hideout)", 'poi', 49.1, 91.2],
    ['Nach Hallowed Marsh', 'exit', 92.6, 47.2, 'marsh'], ['Nach Enmerkar Forest', 'exit', 92.1, 74.0, 'enmerkar'] ] },
  { k: 'enmerkar', n: 'Enmerkar Forest', img: 'img/enmerkar-forest.jpg', mk: [
    ['Berg', 'city', 62.1, 29.8, 'Berg'], ["Fort (Ancestor's Resting Place)", 'poi', 43.5, 14.0], ['Lonely Tower (Dolmen Crypt)', 'poi', 22.6, 21.6], ['Face of the Ancients', 'poi', 73.5, 11.9],
    ['Abandoned Docks', 'poi', 52.6, 39.1], ["Worn Hunter's Cabin", 'poi', 14.0, 32.6], ['Vigil Pylon', 'pylon', 80.5, 55.6], ['Cabal of Wind Temple', 'poi', 29.1, 64.9],
    ["Royal Manticore's Lair", 'poi', 13.8, 71.6], ['Forest Hives', 'poi', 76.3, 70.7], ["Old Hunter's Cabin", 'poi', 59.5, 73.5], ['Burning Tree', 'poi', 54.4, 80.7],
    ['Forest Hives (Exterior)', 'poi', 86.0, 82.3], ['Bandit Camp (Burnt Outpost)', 'poi', 48.4, 90.2],
    ['Nach Chersonese', 'exit', 15.6, 4.2, 'chersonese'], ['Nach Hallowed Marsh', 'exit', 71.2, 5.8, 'marsh'], ['Nach Abrassar', 'exit', 95.8, 43.5, 'abrassar'] ] },
  { k: 'marsh', n: 'Hallowed Marsh', img: 'img/hallowed-marsh.jpg', mk: [
    ['Monsoon', 'city', 48.2, 8.4, 'Monsoon'], ['Vigil Pylon', 'pylon', 57.2, 11.9], ["Giants' Village", 'city', 84.2, 24.4], ['Old Windmill (Abandoned Shed)', 'poi', 37.7, 18.4],
    ['Huge Tree (Dead Roots)', 'poi', 20.7, 32.7], ['Huge Tree (Reptilian Lair)', 'poi', 53.2, 39.1], ["Giants' Ruins (Under Island)", 'poi', 79.5, 41.4], ['Dark Ziggurat', 'poi', 14.9, 53.0],
    ['Ancient Ruins (Flooded Cellar)', 'poi', 38.6, 60.3], ['Ziggurat Passage', 'poi', 84.7, 56.0], ['Cabal of Wind Tower', 'poi', 22.8, 73.0], ['Abandoned Ziggurat', 'poi', 40.7, 70.0],
    ['Jade Quarry', 'poi', 32.4, 84.5], ['Spire of Light', 'poi', 75.2, 81.9],
    ['Nach Enmerkar Forest', 'exit', 94.0, 70.9, 'enmerkar'], ['Nach Chersonese', 'exit', 12.6, 85.4, 'chersonese'] ] },
  { k: 'abrassar', n: 'Abrassar', img: 'img/abrassar.jpg', mk: [
    ['Levant', 'city', 80.0, 58.1, 'Levant'], ["Vigil Pylon (Corsairs' Headquarters)", 'pylon', 8.4, 27.9], ['Ruins of Old Levant', 'poi', 17.2, 30.2], ["Abandoned Docks (Dock's Storage)", 'poi', 37.7, 22.3],
    ['Cabal of Wind Tower (Cabal of Wind Outpost)', 'poi', 52.1, 23.3], ['Fort (Electric Lab)', 'poi', 78.1, 30.0], ['Parched Shipwrecks', 'poi', 45.6, 31.4], ['The Walled Garden', 'poi', 59.3, 37.2],
    ['Stone Titan Caves', 'poi', 33.0, 43.0], ["Nomad's Oasis", 'poi', 17.5, 74.0], ['Ancient Ruins (Ruined Outpost)', 'poi', 61.2, 72.4], ['Hive Prison', 'poi', 46.0, 73.5],
    ['Colossal Hive (Ancient Hive)', 'poi', 47.0, 84.8], ['Sand Rose Cave', 'poi', 83.3, 83.1], ['Nach Enmerkar Forest', 'exit', 17.0, 86.0, 'enmerkar'] ] },
  { k: 'harmattan', n: 'Harmattan (DLC)', img: 'img/harmattan.jpg', mk: [
    ['Harmattan City', 'city', 51.6, 24.0, 'Harmattan (DLC)'], ['Vigil Pylon (Crumbling Loading Docks)', 'pylon', 49.1, 85.4], ['Ancient Bunker (Abandoned Living Quarters)', 'poi', 9.8, 8.6],
    ['Duvernay Plaza', 'poi', 12.1, 30.2], ['Kazite Bandit Camp', 'poi', 17.5, 45.4], ['Ancient Graveyard', 'poi', 33.0, 42.3], ['Downtown Clock', 'poi', 51.8, 49.3],
    ['Ruined Hippodrome (Ancient Foundry)', 'poi', 68.8, 30.2], ['Fourwinds Manor', 'poi', 90.7, 25.9], ['Isolated Windmill', 'poi', 92.1, 14.0], ["Old Theatre's Bridge", 'poi', 84.2, 45.4],
    ['Cabal of Winds Temple', 'poi', 77.2, 63.3], ['Wolfgang Mercenary Camp', 'poi', 6.5, 61.4], ['Abandoned Fortress (Compromised Mana Transfer Station)', 'poi', 19.8, 76.7],
    ['Sealed Warehouse (Ruined Warehouse)', 'poi', 45.3, 57.9], ['Troglodyte Warren', 'poi', 92.4, 80.2], ['Ancient Turbine', 'poi', 87.9, 95.3], ['Blood Mage Hideout', 'poi', 14.0, 92.1] ] },
  { k: 'caldera', n: 'Caldera (DLC)', img: 'img/caldera.jpg', mk: [
    ['New Sirocco', 'city', 86.0, 63.3, 'New Sirocco (DLC)'], ['Old Sirocco', 'poi', 68.8, 89.3], ['Vigil Pylon (Oily Cavern)', 'pylon', 89.1, 35.8], ["Silkworm's Refuge (Giants' Colony)", 'poi', 39.1, 9.8],
    ['Sulphuric Chimneys (Sulphuric Caverns)', 'poi', 46.8, 23.3], ['Smouldering Crater (Scarlet Sanctuary)', 'poi', 45.8, 36.1], ['Oil Refinery', 'poi', 68.4, 19.1], ['Refinery Outflow Pipe', 'poi', 83.4, 25.9],
    ["Myrmitaur's Hives (Myrmitaur's Haven)", 'poi', 23.5, 40.9], ['Cabal of Winds Pillar', 'poi', 24.7, 55.8], ['Ruined Village', 'poi', 46.0, 56.7], ['Calygrey Isle (Calygrey Colosseum)', 'poi', 16.9, 74.0],
    ['The Grotto of Chalcedony', 'poi', 71.2, 70.7], ['Nach Enmerkar Forest', 'exit', 56.9, 3.7, 'enmerkar'] ] }
];
var PINK = 'outward-pins-v1';
var PINS = load(PINK, {});
var PINTYPES = ['Kiste', 'Händler', 'Ort', 'Notiz'];
var VIEW = {};
var TYPEL = { city: 'Stadt', pylon: 'Vigil Pylon', poi: 'Ort', exit: 'Ausgang' };
/* Build-Ziele (Stand 12.12.2026): leuchten gold auf der Karte. Quelle: outward.wiki.gg. */
var ZIEL = {
  'Cierzo': 'Start: Rissa, Yzan (Nordost-Strand), Oliele, dann wieder Rissa (Looking to the Future). Blue-Chamber-Angebot ablehnen. Loud-Hammer: Iron Spear (25 Silber), Iron Scrap und Kugeln (je 3 Silber).',
  'Levant': 'Yzan (Nordwest-Viertel): beitreten. Cyrene-Aufgabe oder Baron Montgomery (200 Silber), dann Königin Calixa im Palast. Danach 3 Tage warten. Jaimon: Mercenary-Skills. Orsten und Tokuga: Cannon Pistol (200 Silber). Tamara: Gold-Lich Mechanism und Crystal Powder.',
  'Berg': 'Tending the Flame: Cyrene in der Blue Chamber, bei Kapros Option 2. Quikiza: Black Plate Helm. Caravaneer: Large Emerald (80 Silber), nötig für Zhorns Rucksack.',
  "Royal Manticore's Lair": "Zhorn's Hunting Backpack. Höhle unmarkiert, westlich vom Cabal of Wind Temple. In der ersten Kaverne links die Kante runterspringen. Hinter einer Large-Emerald-Tür (80 Silber beim Caravaneer). Kein Pflichtboss, die Royal Manticore streift draußen umher.",
  'Bandit Camp (Burnt Outpost)': 'Tending the Flame: Banditen töten, dann Rissa und Kirouac, zurück zu Cyrene.',
  'Monsoon': 'Mouths to Feed: Laine Aberforth (5 Marshmelon + 1 Phytosaur Horn, 12 Stunden warten), dann Caravaneer. Galira: Warrior-Monk-Skills.',
  'Spire of Light': 'Mouths to Feed: Barriere-Hebel kippen, Tafel holen (Light Mender kann man überspringen). Hier liegt die Legacy-Kiste der Marsch.',
  'Harmattan City': 'Ella Lockwell: Hex-Mage-Skills. Cera Carillion: Marble Spear. Bradley Auteil: Black Plate Helm. Felix Jimson: Dancer-Kleidung.'
};
var regOf = function (k) { return REG.filter(function (r) { return r.k === k; })[0]; };


/* ---------- Missionen: Fortschritt ---------- */
var MQK = 'outward-missionen-v1';
var MQ = load(MQK, {});
var MQS = [
  { id: 'pro', t: 'Prolog', sub: 'Der Anfang, am Ende wählst du die Fraktion.', items: [
    ['Castaway', 'Start'], ['Call to Adventure', 'Start'], ['Looking to the Future', 'Fraktionswahl'] ] },
  { id: 'bcc', t: 'Blue Chamber: Hauptreihe', sub: 'Reihenfolge laut Wiki: Mixed Legacies, Ash Giants, Whispering Bones, Ancestral Peacemaker.', items: [
    ['Mixed Legacies', 'Blue Chamber. Bei „Attack on Berg“ ist Blood Under The Sun freigeschaltet.'], ['Ash Giants', 'Zeitlimit: 30 Tage ab dem Gespräch mit Cyr'], ['Whispering Bones', 'Blue Chamber'], ['Ancestral Peacemaker', 'Blue Chamber, Abschluss der Reihe'] ] },
  { id: 'par', t: 'Parallele Quests', sub: 'Laufen neben der Hauptreihe.', items: [
    ['Vendavel Quest', 'Zeitlimit: 40 Tage ab Fraktionsbeitritt, nirgends sichtbar. Auch ohne Fraktion lösbar.'], ['Blood Under The Sun', 'Optional. 40 Tage. Startet im Gasthaus. Scheitert, wenn du die dritte Fraktionsquest beginnst, bevor sie fertig ist.'] ] },
  { id: 's1', t: 'Nebenquests früh', sub: 'Cierzo und Umgebung. Grobe Einteilung von mir, nicht offiziell.', items: [
    ['Need: Cierzo Ceviche', 'Arago'], ["Helen's Fungus", 'Helen Turnbull'], ['Alchemy: Crystal Powder', 'Helmi'], ['Acquire Mana', ''], ['Craft: Blue Sand Armor', 'Loud-Hammer'],
    ['Ledger to Berg / Cierzo / Levant / Monsoon', 'Händler, unterwegs mitnehmen'], ['Treasure Hunt', ''], ['Skulls for Cremeuh', ''], ['Barrel Man', ''] ] },
  { id: 's2', t: 'Nebenquests mittendrin', sub: 'Berg, Monsoon, Levant. Grobe Einteilung von mir, nicht offiziell.', items: [
    ['Alchemy: Cold Stone', 'Vay'], ['Silver for the Slums', 'Levant'], ['A Myriad of Bones', ''], ['Arcane Machine', ''], ['Strange Apparitions', ''], ['Red Idol', ''],
    ['William of the Wisp', ''], ['Lost Merchant', 'Zeitlimit'], ['Purify The Water', 'Etios, Zeitlimit'], ['Need: Manticore Tail', ''], ['Need: Shark Cartilage', ''], ['Need: Beast Golem Scraps', ''] ] },
  { id: 's3', t: 'Nebenquests spät', sub: 'Rüstungen und Liche. Grobe Einteilung von mir, nicht offiziell.', items: [
    ['Craft: Palladium Armor', 'Vyzyrinthrix'], ['Craft: Copal & Petrified Armor', 'Quikiza'], ['Craft: Tsar & Tenebrous Armor', 'Master-Smith Tokuga'], ['Beware the Jade Lich', ''], ['Beware the Gold Lich', ''] ] },
  { id: 'dlc1', t: 'DLC Soroboreans: Nebenquests', dlc: 1, sub: 'Harmattan.', items: [
    ["A Scholar's Ransom", ''], ['Bloody Business', ''], ['Craft: Antique Garb Armor', 'Howard Brock'], ['Need: Angel Food Cake', ''], ['Need: Fire Elemental Particles', ''], ['Need: Manaheart Bass', ''], ['Need: Tourmaline', ''], ['Need: Shield Golem Scrap', ''] ] },
  { id: 'dlc2', t: 'DLC Three Brothers: Sirocco', dlc: 1, sub: 'Erst nach der Fraktionsreihe, die Quests hängen aneinander.', items: [
    ['A Fallen City', 'Start in New Sirocco'], ['From the Ashes', ''], ['Stealing Fire', ''], ['Liberate the Sun', ''], ['Vengeful Ouroboros', ''] ] }
];
var mqId = function (sec, n) { return sec.id + '-' + n.toLowerCase().replace(/[^a-z0-9]+/g, '-'); };
function mqStats() {
  var tot = 0, done = 0;
  MQS.forEach(function (sec) { if (sec.dlc && !ST.mqdlc) return; sec.items.forEach(function (it) { tot++; if (MQ[mqId(sec, it[0])]) done++; }); });
  return { tot: tot, done: done, pct: tot ? Math.round(done / tot * 100) : 0 };
}
function mqView() {
  var st = mqStats();
  var h = '<div class="card"><div class="prog"><span><b>' + st.done + '</b> von ' + st.tot + ' Missionen</span><b>' + st.pct + ' %</b></div><div class="bar"><i style="width:' + st.pct + '%"></i></div></div>';
  h += '<div class="chips"><button class="chip" data-act="mqt" data-v="mqdlc" aria-pressed="' + ST.mqdlc + '">DLC mitzählen</button><button class="chip" data-act="mqt" data-v="mqopen" aria-pressed="' + ST.mqopen + '">Nur offene</button></div>';
  MQS.forEach(function (sec) {
    if (sec.dlc && !ST.mqdlc) return;
    var n = 0; sec.items.forEach(function (it) { if (MQ[mqId(sec, it[0])]) n++; });
    var pct = Math.round(n / sec.items.length * 100);
    var rows = '';
    sec.items.forEach(function (it) {
      var id = mqId(sec, it[0]), on = !!MQ[id];
      if (ST.mqopen && on) return;
      rows += '<label class="chk"><input type="checkbox" data-mq="' + id + '"' + (on ? ' checked' : '') + '><span class="t">' + esc(it[0]) + (it[1] ? '<small>' + esc(it[1]) + '</small>' : '') + '</span></label>';
    });
    h += '<h2>' + esc(sec.t) + ' <span class="mut" style="font:400 13px system-ui">' + n + '/' + sec.items.length + ' · ' + pct + ' %</span></h2>';
    h += '<div class="card"><div class="mut" style="margin-bottom:6px">' + esc(sec.sub) + '</div><div class="bar" style="margin:0 0 6px"><i style="width:' + pct + '%"></i></div>' + (rows || '<div class="mut" style="padding:8px 0">Alles erledigt.</div>') + '</div>';
  });
  h += '<div class="note">Die Namen stehen englisch, wie im Wiki. Ich kenne die deutschen Questnamen aus der PS5-Fassung nicht. Die Reihenfolge der Hauptreihe stammt aus dem Wiki. Die Nebenquests sind von mir nach Gebieten sortiert, weil es dafür keine feste Reihenfolge gibt.</div>';
  return h;
}

/* ---------- Zustand ---------- */
var TABS = [
  { k: 'start', l: 'Start', subs: [] },
  { k: 'runen', l: 'Runen', subs: ['Zauber', 'Training', 'Skills', 'Regeln'] },
  { k: 'rezepte', l: 'Rezepte', subs: ['Kochen', 'Alchemie', 'Basteln', 'Essen', 'Fundorte', 'Waffen'] },
  { k: 'welt', l: 'Welt', subs: ['Karte', 'Wiki-Bilder', 'Städte', 'Missionen'] },
  { k: 'mehr', l: 'Mehr', subs: ['Checkliste', 'Skills', 'Rucksäcke', 'Bosse', 'Wissen', 'Gegner'] }
];
var ICON = {
  start: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  runen: '<path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>',
  rezepte: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 8h6"/>',
  welt: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  mehr: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'
};
var ST = { cl: 0, mqdlc: true, mqopen: false, mreg: 'chersonese', mk: true, pins: true, pinMode: false, sel: null, draft: null, imp: false, tab: 'start', sub: { runen: 0, rezepte: 0, welt: 0, mehr: 0 }, f: {}, search: false, q: '', open: {}, rq: '', cur: null, pick: [], locked: false, fb: '' };

/* ---------- Bausteine ---------- */
function chips(key, opts) {
  var cur = ST.f[key] || opts[0];
  return '<div class="chips">' + opts.map(function (o) { return '<button class="chip" data-act="f" data-k="' + esc(key) + '" data-v="' + esc(o) + '" aria-pressed="' + (o === cur) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
}
function curF(key, opts) { return ST.f[key] || opts[0]; }
function recipe(name, qty, ingr, srcTag) {
  var tag = srcTag === 'S' ? '<span class="tag s">Soroboreans</span>' : srcTag === 'TB' ? '<span class="tag tb">Three Brothers</span>' : '';
  return '<div class="card"><div class="item"><div class="l"><h3>' + nm(name) + tag + '</h3>' + orig(name) + '</div>' + (qty && qty > 1 ? '<span class="qty">×' + esc(qty) + '</span>' : '') + '</div><div class="ing">' + ing(ingr) + '</div>' + fxline(name) + statsHtml(name) + '</div>';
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
    '<button class="tile" data-act="go" data-t="welt" data-s="3"><b>' + mqStats().pct + '%</b><span>Missionen erledigt</span></button>' +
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
      if (fl.length) h += '<h2>Lagerfeuer</h2>' + fl.map(function (r) { return '<div class="card"><div class="l"><h3>' + nm(r[0]) + '</h3>' + orig(r[0]) + '</div><div class="ing">aus ' + ing(r[1]) + '</div>' + fxline(r[0]) + '</div>'; }).join('');
    }
    if (f === 'Alle' || f.indexOf('Koch') === 0) {
      var pl = POT.filter(function (r) { return okR(r[0], r[2]); });
      if (pl.length) h += '<h2>Kochtopf / Küche</h2>' + pl.map(function (r) { return recipe(r[0], r[1], r[2]); }).join('');
    }
    return h + '<div class="note">Effekte stehen unter jedem Gericht, die komplette Liste unter „Essen". Generische Zutaten: Vegetable, Meat, Fish, Egg, Seaweed, Mushroom, Ration Ingredient.</div>' + dehint();
  }
  if (s === 1) {
    var oa = ['Alle', 'Grundspiel', 'Soroboreans', 'Three Brothers'], fa = curF('al', oa);
    var list = ALCH.filter(function (r) { return (fa === 'Alle' || (fa === 'Grundspiel' && !r[3]) || (fa === 'Soroboreans' && r[3] === 'S') || (fa === 'Three Brothers' && r[3] === 'TB')) && okR(r[0], r[2]); });
    return field + chips('al', oa) + (list.length ? list.map(function (r) { return recipe(r[0], r[1], r[2], r[3]); }).join('') : '<div class="note">Keine Treffer.</div>') + '<div class="note">Alchemy Kit über Lagerfeuer nötig. Fehlversuch zerstört die Zutaten.</div>' + dehint();
  }
  if (s === 3) {
    var oe = ['Alle', 'Essen', 'Getränke', 'Mit Effekt'], fe = curF('fo', oe);
    var el = FOODL.filter(function (r) {
      var drink = r[1] && !r[2];
      if (fe === 'Essen' && drink) return false; if (fe === 'Getränke' && !drink) return false; if (fe === 'Mit Effekt' && !r[4]) return false;
      return !q || match(q, r[0] + ' ' + de(r[0]) + ' ' + r[4]);
    });
    return '<input class="field" id="rq" type="search" placeholder="Essen oder Effekt suchen, z. B. Heilung, Rage, Hitzeschutz" autocomplete="off" value="' + esc(ST.rq) + '">' + chips('fo', oe) +
      '<p class="mut">' + el.length + ' von ' + FOODL.length + '</p>' +
      el.map(function (r) { return '<div class="card"><div class="l"><h3>' + nm(r[0]) + '</h3>' + orig(r[0]) + '</div>' + fxline(r[0]) + fundline(r[0]) + '</div>'; }).join('') +
      '<div class="note"><b>Lesen:</b> Hunger und Durst in Prozent der Leiste, „hält" = Haltbarkeit. Effekte und Zahlen stammen aus dem Wiki. Die Namen der Boons (Rage, Speed Up, Barrier, Stealth Up …) stehen englisch, weil ich die deutschen Spielbegriffe nicht belegen konnte. Eigene Effekte von Gaberry Wine, Healing Water und Sparkling Water sind im Wiki nicht beschrieben.</div>' + dehint();
  }
  if (s === 4) {
    var fl2 = FUNDL.filter(function (r) { return !q || match(q, r[0] + ' ' + de(r[0]) + ' ' + r[1] + ' ' + r[2] + ' ' + r[3]); });
    return '<input class="field" id="rq" type="search" placeholder="Zutat, Händler, Gegner oder Ort suchen" autocomplete="off" value="' + esc(ST.rq) + '">' +
      '<p class="mut">' + fl2.length + ' von ' + FUNDL.length + ' Zutaten mit Fundorten</p>' +
      fl2.map(function (r) { return '<div class="card"><div class="l"><h3>' + nm(r[0]) + '</h3>' + orig(r[0]) + '</div>' + fundline(r[0]) + '</div>'; }).join('') +
      '<div class="note"><b>Stand:</b> Das sind die wichtigsten Zutaten für Kochen, Alchemie und Basteln. Waffen, Rüstungen und weitere Zutaten folgen etappenweise. Ortsnamen und Händlernamen stehen englisch. Fast jede Zutat steckt außerdem in vielen Truhen und Leichen, das steht nicht extra dabei.</div>' + dehint();
  }
  if (s === 5) {
    var types = ['Alle'].concat(WL.map(function (o) { return o.t; }).filter(function (t, i, arr) { return arr.indexOf(t) === i; })), ft = curF('wt', types);
    var wl = WL.filter(function (o) { return (ft === 'Alle' || o.t === ft) && (!q || match(q, o.n + ' ' + de(o.n) + ' ' + o.eff + ' ' + o.t)); });
    return '<input class="field" id="rq" type="search" placeholder="Waffe oder Effekt suchen" autocomplete="off" value="' + esc(ST.rq) + '">' + chips('wt', types) +
      '<p class="mut">' + wl.length + ' von ' + WL.length + ' Waffen und Schilden</p>' +
      wl.map(function (o) { return '<div class="card"><details class="st w"><summary><span class="l"><h3>' + nm(o.n) + '<span class="tag">' + esc(o.t) + '</span></h3>' + orig(o.n) + '</span><span class="sm">' + esc(o.dmg) + ' · Impact ' + esc(o.imp) + '</span></summary><div class="fd">' + statRows(o) + '</div>' + fundline(o.n) + '</details></div>'; }).join('') +
      '<div class="note"><b>Stand:</b> Einhand-, Streitkolben-, Axt-, Speer-, Hellebarden-, Dolch-, Bogen- und Schildwerte. Zweihandschwerter, -äxte und -streitkolben sind nur teilweise drin. Pistolen, Chakrams, Fäuste und Stäbe gibt es nur für die herstellbaren Waffen. Rüstungen folgen. Schadensarten und Effekte stehen wie im Wiki.</div>' + dehint();
  }
  var ob = ['Alle', 'Allgemein', 'Waffen'], fb = curF('ba', ob);
  var idx = CRAFT.findIndex(function (r) { return r[0] === 'Assassin Claymore'; });
  var cl = CRAFT.map(function (r, i) { return [r, i < idx ? 'Allgemein' : 'Waffen']; }).filter(function (x) { return (fb === 'Alle' || x[1] === fb) && okR(x[0][0], x[0][2]); });
  return field + chips('ba', ob) + (cl.length ? cl.map(function (x) { return recipe(x[0][0], x[0][1], x[0][2]).replace(/<\/div><\/div>$/, '</div>' + fundline(x[0][0]) + '</div>'); }).join('') : '<div class="note">Keine Treffer.</div>') + '<div class="note">Ohne Station im Überlebensmenü. Die Waffenliste im Wiki ist sehr lang, hier steht der erste Teil bis „Ghost Parallel".</div>' + dehint();
};
function dehint() { return '<p class="mut" style="text-align:center">Deutsch belegt: ' + NAMES_DE + ' von ' + NAMES_TOTAL + ' Namen. <span class="en">Gestrichelt</span> = noch englisch.</p>'; }

/* Welt */
V.welt = function () {
  var s = ST.sub.welt;
  if (s === 0) return mapView();
  if (s === 1) {
    var h = '<p class="lead">Die Bilder kommen live aus dem Outward-Wiki (Internet nötig). Tippe ein Bild, um es groß zu öffnen.</p><div class="links" style="margin:0 0 12px"><a href="https://tk-master.github.io/OutwardInteractiveMap/" target="_blank" rel="noopener">Externe interaktive Karte (tk-master) öffnen</a></div>';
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
    if (TOWNIMG[t]) out += '<a href="' + TOWNIMG[t] + '" target="_blank" rel="noopener"><img class="cmap" src="' + TOWNIMG[t] + '" alt="Stadtkarte ' + esc(t) + '" loading="lazy"></a><div class="mut" style="font-size:12.5px;margin:4px 0 8px">Spielkarte (Screenshot von dir). Tippen zum Vergrößern.</div>';
    Object.keys(L).forEach(function (k) { if (c[k]) out += '<div class="row"><b>' + L[k] + '</b><div class="mut">' + esc(c[k]) + '</div></div>'; });
    out += '</div><h2>Orte in Chersonese</h2>' + D.places.map(function (p) { return '<div class="card"><h3>' + esc(p[0]) + '</h3><div class="sub">' + esc(p[2]) + '</div></div>'; }).join('');
    return out;
  }
  var q = mqView() + '<h2>Alle Fraktionen &amp; Quests</h2><div class="note">' + esc(D.factionNote) + '</div>' + D.factions.map(function (f) { return '<div class="card"><h3>' + esc(f[0]) + ' <span class="mut">' + esc(f[1]) + '</span></h3><div class="sub">' + esc(f[2]) + '</div></div>'; }).join('');
  Object.keys(D.quests).forEach(function (g) {
    q += '<details><summary>' + esc(g) + ' <span class="mut">' + D.quests[g].length + '</span></summary><div>' + D.quests[g].map(function (x) { return '<div class="row">' + esc(x[0]) + '<div class="mut">' + [x[1], x[2] && 'Zeitlimit: ' + x[2]].filter(Boolean).map(esc).join(' · ') + '</div></div>'; }).join('') + '</div></details>';
  });
  return q;
};


/* Karte */
function curPins() { return PINS[ST.mreg] || (PINS[ST.mreg] = []); }
function mapView() {
  var R = regOf(ST.mreg), h = '';
  h += '<div class="chips">' + REG.map(function (r) { return '<button class="chip" data-act="mreg" data-v="' + r.k + '" aria-pressed="' + (r.k === ST.mreg) + '">' + r.n + '</button>'; }).join('') + '</div>';
  h += '<div id="mapbox" class="mapbox"><div id="mapstage" class="mapstage"><img src="' + R.img + '" alt="' + esc(R.n) + '" draggable="false">';
  if (ST.mk) R.mk.forEach(function (m, i) { h += '<button class="mk t-' + m[1] + (ZIEL[m[0]] ? ' ziel' : '') + (ST.sel && ST.sel.k === 'm' && ST.sel.i === i ? ' on' : '') + '" data-mk="' + i + '" style="left:' + m[2] + '%;top:' + m[3] + '%" aria-label="' + esc(m[0]) + '"></button>'; });
  if (ST.pins) curPins().forEach(function (p, i) { h += '<button class="mk pin p-' + PINTYPES.indexOf(p.t) + (ST.sel && ST.sel.k === 'p' && ST.sel.i === i ? ' on' : '') + '" data-pin="' + i + '" style="left:' + p.x + '%;top:' + p.y + '%" aria-label="' + esc(p.t) + '"></button>'; });
  if (ST.draft) h += '<span class="mk pin draft" style="left:' + ST.draft.x + '%;top:' + ST.draft.y + '%"></span>';
  h += '</div></div>';
  h += '<div class="chips" style="margin-top:12px"><button class="chip" data-act="mt" data-v="mk" aria-pressed="' + ST.mk + '">Orte</button><button class="chip" data-act="mt" data-v="pins" aria-pressed="' + ST.pins + '">Eigene Pins</button><button class="chip" data-act="pinmode" aria-pressed="' + ST.pinMode + '">' + (ST.pinMode ? 'Pin-Modus an: tippe auf die Karte' : '+ Pin setzen') + '</button></div>';
  h += '<div class="card" id="mapinfo">' + mapInfo() + '</div>';
  h += '<div class="chips"><button class="chip" data-act="pinexp" aria-pressed="false">Pins kopieren</button><button class="chip" data-act="pinimp" aria-pressed="' + ST.imp + '">Pins einfügen</button></div>';
  if (ST.imp) h += '<textarea id="pinimpt" class="field" rows="3" placeholder="Kopierten Pin-Text hier einfügen"></textarea><button class="btn gold" data-act="pinimpgo">Übernehmen</button>';
  h += legendHtml();
  h += '<div class="note">Zwei Finger zum Zoomen, ein Finger zum Verschieben. Die bunten Symbole sind Teil des Kartenbildes, erklärt in der Legende oben. Die goldenen Ringe sind meine tippbaren Marker. Beschriftungen im Bild sind englisch. Die Pins sind nur auf diesem Gerät gespeichert. Kartenbild: Community-Karte „all-in-one“ (Datei 6noe-aio-1.0), Spielkarten © Nine Dots Studio.</div>';
  return h;
}

var LEG = [
  ['dia y', 'Leiche, Müllhaufen, hohler Baumstamm, kaputtes Zelt'],
  ['dia m', 'Fettfarn, Palladiumschrott'],
  ['sq g', 'Truhe, Versteck, Vorratslager'],
  ['sq r', 'Verzierte Truhe'],
  ['circ b', 'Schmetterlinge'],
  ['tri r', 'Eingang'],
  ['pent p', 'Blutaltar'],
  ['pent g', 'Altar der Windkabale'],
  ['pent r', 'Quest: Altar der Arkanen Maschine'],
  ['pent b', 'Quest: Seltsame Erscheinungen'],
  ['dia big c', 'Zufälliger Ort: Soroborean-Karawanenführer (türkis, grün, pink)'],
  ['dia big o', 'Zufälliger Ort: Quest „Verlorener Händler“ (orange)'],
  ['dia sm bl', 'Zufälliger Ort: nicht identifizierte Proben (häufig, kleine blaue Raute)']
];
function legendHtml() {
  return '<details class="legend" open><summary>Legende der Kartensymbole</summary><div>' + LEG.map(function (l) { return '<div class="lg"><span class="sy ' + l[0] + '"></span><span>' + esc(l[1]) + '</span></div>'; }).join('') + '<div class="mut" style="margin-top:8px;font-size:12px">Die deutschen Bezeichnungen sind meine Übersetzung der englischen Legende, nicht die Namen aus dem Spiel.</div></div></details>';
}
function mapInfo() {
  var R = regOf(ST.mreg);
  if (ST.draft) {
    var d = ST.draft;
    return '<h3>Neuer Pin</h3><div class="chips" style="margin:10px 0">' + PINTYPES.map(function (t) { return '<button class="chip" data-act="pint" data-v="' + t + '" aria-pressed="' + (d.t === t) + '">' + t + '</button>'; }).join('') + '</div><input id="pinn" class="field" type="text" maxlength="80" placeholder="Notiz, z. B. Truhe hinter dem Felsen" value="' + esc(d.n || '') + '"><button class="btn gold" data-act="pinsave">Speichern</button> <button class="btn" data-act="pincancel">Abbrechen</button>';
  }
  var sel = ST.sel;
  if (sel && sel.k === 'p') {
    var p = curPins()[sel.i]; if (!p) return '<span class="mut">Tippe auf einen Marker.</span>';
    return '<h3>' + esc(p.t) + '<span class="tag">Eigener Pin</span></h3><div class="sub">' + esc(p.n || 'Ohne Notiz') + '</div><div style="margin-top:10px"><button class="btn" data-act="pindel">Pin löschen</button></div>';
  }
  if (sel && sel.k === 'm') {
    var m = R.mk[sel.i]; if (!m) return '<span class="mut">Tippe auf einen Marker.</span>';
    var out = '<h3>' + esc(m[0]) + '<span class="tag">' + TYPEL[m[1]] + '</span></h3>';
    if (ZIEL[m[0]]) out += '<div class="zielnote"><b>Build-Ziel</b> ' + esc(ZIEL[m[0]]) + '</div>';
    if (m[1] === 'exit') return out + '<div style="margin-top:10px"><button class="btn gold" data-act="mreg" data-v="' + m[4] + '">Zur Karte ' + esc(regOf(m[4]).n) + '</button></div>';
    var t = m[4] && D.towns[m[4]];
    if (t) {
      var L = { merchants: 'Händler', smith: 'Schmied', teachers: 'Lehrer', trainers: 'Trainer', inn: 'Gasthaus', house: 'Haus / Lager' };
      Object.keys(L).forEach(function (k) { if (t[k]) out += '<div class="row"><b>' + L[k] + '</b><div class="mut">' + esc(t[k]) + '</div></div>'; });
      return out + '<div class="links"><a href="#" data-act="go" data-t="welt" data-s="2">Alle Stadt-Infos</a></div>';
    }
    var pl = D.places.filter(function (x) { return m[0].indexOf(x[0]) >= 0; })[0];
    return out + '<div class="sub">' + (pl ? esc(pl[2]) : 'Keine Details in der App. Eigene Notiz? Setze einen Pin daneben.') + '</div>';
  }
  return '<span class="mut">Tippe auf einen Marker für Infos. Gold leuchtende Marker sind Build-Ziele. Mit „+ Pin setzen“ markierst du eigene Fundorte.</span>';
}
function initMap() {
  var box = $('#mapbox'), st = $('#mapstage'); if (!box || !st) return;
  var V = VIEW[ST.mreg] || (VIEW[ST.mreg] = { x: 0, y: 0, k: 1 });
  function apply() {
    var W = box.clientWidth, H = box.clientHeight, k = V.k;
    V.x = Math.min(0, Math.max(W * (1 - k), V.x)); V.y = Math.min(0, Math.max(H * (1 - k), V.y));
    st.style.transform = 'translate(' + V.x + 'px,' + V.y + 'px) scale(' + k + ')';
    st.style.setProperty('--inv', 1 / k);
  }
  function zoomAt(cx, cy, nk) { nk = Math.min(6, Math.max(1, nk)); var f = nk / V.k; V.x = cx - (cx - V.x) * f; V.y = cy - (cy - V.y) * f; V.k = nk; apply(); }
  apply();
  var ptrs = {}, moved = 0, t0 = 0, lastD = 0, single = true;
  box.addEventListener('pointerdown', function (e) {
    try { box.setPointerCapture(e.pointerId); } catch (x) {}
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    var n = Object.keys(ptrs).length;
    if (n === 1) { moved = 0; t0 = Date.now(); single = true; } else { single = false; lastD = 0; }
  });
  box.addEventListener('pointermove', function (e) {
    var p = ptrs[e.pointerId]; if (!p) return;
    var ids = Object.keys(ptrs), r = box.getBoundingClientRect();
    if (ids.length === 1) { var dx = e.clientX - p.x, dy = e.clientY - p.y; V.x += dx; V.y += dy; moved += Math.abs(dx) + Math.abs(dy); p.x = e.clientX; p.y = e.clientY; apply(); }
    else if (ids.length === 2) {
      p.x = e.clientX; p.y = e.clientY;
      var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (lastD) { zoomAt((a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top, V.k * d / lastD); }
      lastD = d; moved += 10;
    }
  });
  function up(e) {
    var had = ptrs[e.pointerId]; delete ptrs[e.pointerId];
    if (!had) return;
    if (Object.keys(ptrs).length === 0 && single && moved < 8 && Date.now() - t0 < 500 && e.type === 'pointerup') tap(e);
    if (Object.keys(ptrs).length < 2) lastD = 0;
  }
  box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
  box.addEventListener('wheel', function (e) { e.preventDefault(); var r = box.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, V.k * (e.deltaY < 0 ? 1.2 : 1 / 1.2)); }, { passive: false });
  function tap(e) {
    var el = document.elementFromPoint(e.clientX, e.clientY), m = el && el.closest ? el.closest('[data-mk],[data-pin]') : null;
    if (m && m.dataset.mk != null) { ST.sel = { k: 'm', i: +m.dataset.mk }; ST.draft = null; return render(true); }
    if (m && m.dataset.pin != null) { ST.sel = { k: 'p', i: +m.dataset.pin }; ST.draft = null; return render(true); }
    if (ST.pinMode) {
      var r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
      ST.draft = { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, t: 'Kiste', n: '' }; ST.sel = null; return render(true);
    }
    ST.sel = null; render(true);
  }
}

/* Mehr */
V.mehr = function () {
  var s = ST.sub.mehr;
  if (s === 0) {
    var SET = CLSETS[ST.cl] || CLSETS[0], LST = SET[1], tot = 0, n = 0;
    LST.forEach(function (sec) { sec.items.forEach(function (i) { tot++; if (C[i.id]) n++; }); });
    var pct = tot ? Math.round(n / tot * 100) : 0;
    var h = '<div class="chips">' + CLSETS.map(function (x, i) { return '<button class="chip" data-act="cl" data-v="' + i + '" aria-pressed="' + (i === ST.cl) + '">' + esc(x[0]) + '</button>'; }).join('') + '</div>';
    h += '<div class="card"><div class="prog"><span><b>' + n + '</b> von ' + tot + ' erledigt</span><b>' + pct + ' %</b></div><div class="bar"><i style="width:' + pct + '%"></i></div></div>';
    LST.forEach(function (sec) {
      h += '<h2>' + esc(sec.t) + ' <span class="mut" style="font:400 13px system-ui">' + esc(sec.p) + '</span></h2><div class="card">';
      sec.items.forEach(function (it) {
        h += '<label class="chk"><input type="checkbox" data-chk="' + it.id + '"' + (C[it.id] ? ' checked' : '') + '><span class="t">' + esc(it.x) + (it.g ? '<span class="g">' + esc(it.g) + ' Silber</span>' : '') + (it.s ? '<small>' + esc(it.s) + '</small>' : '') + '</span></label>';
      });
      h += '</div>';
    });
    if (ST.cl) return h + '<div class="note">Stand 13.12.2026. Quelle: outward.wiki.gg, teils gespeicherte Abzüge. Preise und Dropchancen im Spiel gegenprüfen. Zahlen mit Silber-Angabe sind Ausgaben.</div><button class="btn" data-act="reset">Haken dieser Liste entfernen</button>';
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
  if (s === 5) {
    var secs = ['Alle', 'Standard', 'Einzigartig', 'Boss'], fs = curF('en', secs);
    var wf = curF('ew', ['Alle', 'Schwach gegen Feuer', 'Schwach gegen Frost', 'Schwach gegen Blitz', 'Schwach gegen Äther', 'Schwach gegen Verfall', 'Schwach gegen Physisch']);
    var wi = wf === 'Alle' ? -1 : ERN.slice(0, 6).indexOf(wf.replace('Schwach gegen ', ''));
    var q5 = ST.rq.toLowerCase();
    var el = EL.filter(function (o) { return (fs === 'Alle' || o.s === fs) && (wi < 0 || parseInt(o.r[wi], 10) < 0) && (!q5 || match(q5, o.n + ' ' + (KL[o.k] || o.k) + ' ' + o.ef + ' ' + o.k)); });
    return '<input class="field" id="rq" type="search" placeholder="Gegner, Klasse oder Effekt suchen" autocomplete="off" value="' + esc(ST.rq) + '">' + chips('en', secs) + chips('ew', ['Alle', 'Schwach gegen Feuer', 'Schwach gegen Frost', 'Schwach gegen Blitz', 'Schwach gegen Äther', 'Schwach gegen Verfall', 'Schwach gegen Physisch']) +
      '<p class="mut">' + el.length + ' von ' + EL.length + ' Gegnern</p>' + el.map(enemyCard).join('') +
      '<div class="note"><b>Stand:</b> Standard-Gegner, Einzigartige und Bosse aus dem Wiki. Schwäche = negative Resistenz (du machst mehr Schaden). Gegnernamen und Statuseffekte stehen englisch wie im Wiki. Gegner-Varianten in Arenen oder Quests können abweichen; die Wiki-Tabelle ist nicht lückenlos geprüft, Bosse haben dort keinen Regen-Wert.</div>';
  }
  return D.know.map(function (k) { return '<details open><summary>' + esc(k[0]) + '</summary><div><ul class="pl">' + k[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></details>'; }).join('');
};

/* Suche */
function searchIndex(q) {
  var out = [], add = function (kind, title, sub, t, s, key, r) {
    if (match(q, title + ' ' + de(title) + ' ' + sub + ' ' + (key || ''))) out.push({ kind: kind, title: has(title) ? DE[title] : title, sub: sub, t: t, s: s, r: r });
  };
  FIRE.forEach(function (r) { add('Kochen', r[0], r[1], 'rezepte', 0, ing(r[1]).replace(/<[^>]+>/g, '')); });
  FUNDL.forEach(function (r) { add('Fundort', r[0], r[1].slice(0, 90), 'rezepte', 4, r[1] + ' ' + r[2] + ' ' + r[3]); });
  WL.forEach(function (o) { add('Waffe', o.n, o.dmg + ' · Impact ' + o.imp, 'rezepte', 5, o.eff + ' ' + o.t); });
  FOODL.forEach(function (r) { add('Essen', r[0], r[4] || 'keine Effekte', 'rezepte', 3, ''); });
  POT.forEach(function (r) { add('Kochen', r[0], r[2], 'rezepte', 0, r[2].split(', ').map(de).join(' ')); });
  ALCH.forEach(function (r) { add('Alchemie', r[0], r[2], 'rezepte', 1, r[2].split(', ').map(de).join(' ')); });
  CRAFT.forEach(function (r) { add('Basteln', r[0], r[2], 'rezepte', 2, r[2].split(', ').map(de).join(' ')); });
  Object.keys(D.towns).forEach(function (t) { add('Stadt', t, Object.keys(D.towns[t]).map(function (k) { return D.towns[t][k]; }).join(' · '), 'welt', 2); });
  D.places.forEach(function (p) { add('Ort', p[0], p[2], 'welt', 2); });
  MAPS.forEach(function (m) { add('Karte', m[0], 'Karte', 'welt', 1); });
  REG.forEach(function (r) { r.mk.forEach(function (m) { if (m[1] !== 'exit') add('Ort', m[0], r.n, 'welt', 0, '', r.k); }); });
  Object.keys(D.quests).forEach(function (g) { D.quests[g].forEach(function (x) { add('Quest', x[0], x[1] || '', 'welt', 3); }); });
  D.trainerSkills.forEach(function (t) { add('Skill', t[1], t[0] + ' · ' + t[2], 'mehr', 1); });
  D.trees.forEach(function (t) { add('Skill', t[0], t[1] + ' · ' + t[2], 'mehr', 1); });
  PACKS.forEach(function (p) { add('Rucksack', p[0], p[3], 'mehr', 2); });
  BOSS.forEach(function (b) { add('Boss', b[0], b[1], 'mehr', 3); });
  EL.filter(function (o) { return o.s !== 'Boss'; }).forEach(function (o) { add('Gegner', o.n, o.hp + ' HP · ' + (KL[o.k] || o.k), 'mehr', 5, o.ef + ' ' + o.k); });
  D.know.forEach(function (k) { k[1].forEach(function (x) { add('Wissen', k[0], x, 'mehr', 4); }); });
  SP.forEach(function (s) { add('Zauber', s.n, s.sub, 'runen', 0); });
  ALLCL.forEach(function (sec) { sec.items.forEach(function (i) { add('Checkliste', i.x, i.s || '', 'mehr', 0); }); });
  return out;
}
function searchResults() {
  var q = ST.q.trim().toLowerCase();
  if (q.length < 2) return '<p class="mut">Mindestens zwei Buchstaben. Deutsch oder englisch.</p>';
  var r = searchIndex(q);
  return '<p class="mut">' + r.length + ' Treffer</p>' + r.slice(0, 60).map(function (x) {
    return '<button class="card" style="display:block;width:100%;text-align:left;cursor:pointer" data-act="go" data-t="' + x.t + '" data-s="' + x.s + '"' + (x.r ? ' data-r="' + x.r + '"' : '') + '><h3>' + esc(x.title) + '<span class="tag">' + x.kind + '</span></h3><div class="sub">' + esc(x.sub.slice(0, 160)) + '</div></button>';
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
  if (!ST.search && ST.tab === 'welt' && ST.sub.welt === 0) initMap();
  window.scrollTo(0, keepScroll ? y : 0);
}
function go(tab, sub) { ST.search = false; ST.tab = tab; if (sub != null && ST.sub[tab] != null) ST.sub[tab] = sub; if (tab === 'runen' && ST.sub.runen === 1) ST.cur = null; render(false); }

/* ---------- Ereignisse ---------- */
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-act]'); if (!b) return;
  var a = b.dataset.act, v = b.dataset.v;
  if (a === 'go') { e.preventDefault(); if (b.dataset.r) { ST.mreg = b.dataset.r; ST.sel = null; ST.draft = null; } return go(b.dataset.t, b.dataset.s != null ? +b.dataset.s : null); }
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
  if (a === 'mreg') { e.preventDefault(); ST.mreg = v; ST.sel = null; ST.draft = null; return render(false); }
  if (a === 'mqt') { ST[v] = !ST[v]; return render(true); }
  if (a === 'mt') { ST[v] = !ST[v]; return render(true); }
  if (a === 'pinmode') { ST.pinMode = !ST.pinMode; if (!ST.pinMode) ST.draft = null; return render(true); }
  if (a === 'pint') { var n0 = $('#pinn'); if (ST.draft) { ST.draft.n = n0 ? n0.value : ST.draft.n; ST.draft.t = v; } return render(true); }
  if (a === 'pincancel') { ST.draft = null; return render(true); }
  if (a === 'pinsave') { var n1 = $('#pinn'); if (ST.draft) { curPins().push({ x: ST.draft.x, y: ST.draft.y, t: ST.draft.t, n: n1 ? n1.value.trim() : '' }); save(PINK, PINS); ST.sel = { k: 'p', i: curPins().length - 1 }; ST.draft = null; } return render(true); }
  if (a === 'pindel') { if (ST.sel && ST.sel.k === 'p') { curPins().splice(ST.sel.i, 1); save(PINK, PINS); ST.sel = null; } return render(true); }
  if (a === 'pinexp') { var txt = JSON.stringify(PINS); try { navigator.clipboard.writeText(txt); b.textContent = 'Kopiert'; } catch (x) { b.textContent = 'Kopieren nicht möglich'; } return; }
  if (a === 'pinimp') { ST.imp = !ST.imp; return render(true); }
  if (a === 'pinimpgo') { var ta = $('#pinimpt'); try { var obj = JSON.parse(ta.value); Object.keys(obj).forEach(function (rk) { if (!regOf(rk) || !Array.isArray(obj[rk])) return; obj[rk].forEach(function (p) { if (typeof p.x === 'number' && typeof p.y === 'number' && PINTYPES.indexOf(p.t) >= 0) (PINS[rk] = PINS[rk] || []).push({ x: p.x, y: p.y, t: p.t, n: String(p.n || '').slice(0, 80) }); }); }); save(PINK, PINS); ST.imp = false; } catch (x) { ta.value = ''; ta.placeholder = 'Das war kein gültiger Pin-Text.'; return; } return render(true); }
  if (a === 'cl') { ST.cl = +v; return render(true); }
  if (a === 'reset') { if (ST.cl) { (CLSETS[ST.cl] || CLSETS[0])[1].forEach(function (sec) { sec.items.forEach(function (i) { delete C[i.id]; }); }); } else { CL.forEach(function (sec) { sec.items.forEach(function (i) { delete C[i.id]; }); }); } save(CK, C); return render(true); }
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t.dataset && t.dataset.mq) { MQ[t.dataset.mq] = t.checked; save(MQK, MQ); return render(true); }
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
(function () { var h = (location.hash || '').replace('#', '').split('/'), t = TABS.filter(function (x) { return x.k === h[0]; })[0]; if (h[2] && regOf(h[2])) ST.mreg = h[2];
  if (t) { ST.tab = t.k; if (h[1] != null && ST.sub[t.k] != null && +h[1] < t.subs.length) ST.sub[t.k] = +h[1]; } })();
render(false);
})();

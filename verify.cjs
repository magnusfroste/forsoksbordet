/* verify.cjs – kontrollerar Försöksbordets faktaunderlag, svarslogik och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.FB;
const fel = [];

/* handskrivet facit, oberoende av data.js: rätt svar först i varje rad */
const FACIT = [
  ['Vilket papper suger upp mest vatten?', 'Vilket papper är vackrast?', 'Vem har hittat på papper?'],
  ['Vid vilken temperatur smälter en isbit snabbast?', 'Är is roligt?', 'Vem gjorde den första isbiten?'],
  ['Hur många gram socker löser sig i en deciliter vatten av tjugo grader?', 'Smakar socker gott?', 'Varifrån kommer ordet socker?'],
  ['Vilket tvättmedel tar bort mest fett från en trasa?', 'Vilket tvättmedel luktar godast?', 'Vilket tvättmedel har snyggast flaska?'],
  ['Hur många bubblor syre bildar en vattenväxt på en timme i starkt ljus?', 'Är vattenväxter vackra?', 'Vad tycker du bäst om för växt?'],
  ['Lika mycket vatten och lika många sockerbitar', 'Temperaturen på vattnet', 'Hur många fönster rummet har'],
  ['Samma sorts spik, lika mycket vatten och lika lång tid', 'Mängden salt i vattnet', 'Hur många fönster rummet har'],
  ['Samma växt, samma vatten och samma temperatur', 'Hur mycket ljus växten får', 'Vilken färg krukan har'],
  ['Temperaturen på vattnet', 'Mängden vatten', 'Mängden salt'],
  ['Svampens massa före och efter', 'Svampens färg före och efter', 'Hur mjuk svampen känns'],
  ['Papper B sög upp mest vatten', 'Papper A sög upp mest vatten', 'Alla papper sög upp lika mycket'],
  ['Ju varmare vattnet är, desto mer salt löses det', 'Kallt vatten löser mest salt', 'Temperaturen spelar ingen roll'],
  ['Både vatten och salt behövs för att järnet ska rosta mycket', 'Torr luft rostar järnet mest', 'Salt skyddar järnet mot rost'],
  ['Växten bildar syre bara när den får ljus', 'Växten bildar mest syre i mörker', 'Ljuset spelar ingen roll för växten'],
  ['Citronsaften är sur och tvålvattnet är basiskt', 'Tvålvattnet är surast av de tre', 'Alla tre vätskorna är neutrala']
];

const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const i = ni * 5 + ui;
    if (u.svar.length !== 3) fel.push(`uppgift ${i + 1}: ${u.svar.length} svar`);
    if (u.ratt !== 0) fel.push(`uppgift ${i + 1}: rätt index ${u.ratt}, väntat 0`);
    if (JSON.stringify(u.svar) !== JSON.stringify(FACIT[i])) fel.push(`uppgift ${i + 1}: svaren stämmer inte med facit`);
    if (new Set(u.svar).size !== u.svar.length) fel.push(`uppgift ${i + 1}: dubbelt svar`);
    const ratt = u.svar[u.ratt];
    if (u.q.toLowerCase().includes(ratt.toLowerCase())) fel.push(`uppgift ${i + 1}: svaret står i frågan`);
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen är för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen är för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* nivå 1: rätt fråga ska gå att mäta, de andra två ska inte göra det */
const mark = ['mest vatten', 'smälter', 'gram socker', 'mest fett', 'bubblor syre'];
D.nivaer[0].uppgifter.forEach((u, k) => {
  if (!u.svar[u.ratt].includes(mark[k])) fel.push(`nivå 1 uppgift ${k + 1}: den valda frågan mäter inte det väntade`);
  u.svar.forEach((s, j) => {
    if (j !== u.ratt && /(mest vatten|smälter|gram socker|mest fett|bubblor)/.test(s)) fel.push(`nivå 1 uppgift ${k + 1}: ett felalternativ är också mätbart`);
  });
});

/* nivå 2: provparen ska finnas och den enda skillnaden vara den variabel frågan gäller */
D.nivaer[1].uppgifter.forEach((u, k) => {
  if (!Array.isArray(u.prov) || u.prov.length !== 2 || u.prov[0] === u.prov[1]) fel.push(`nivå 2 uppgift ${k + 1}: provparet saknas eller är lika`);
});

/* nivå 3: tabellen räknas om oberoende av data.js och slutsatsen måste stämma med siffrorna */
function tal(s) { const n = Number(String(s).replace(',', '.')); return isNaN(n) ? null : n; }
D.nivaer[2].uppgifter.forEach((u, k) => {
  if (!u.tab || u.tab.rader.length !== 3) return fel.push(`nivå 3 uppgift ${k + 1}: tabellen ska ha tre rader`);
  const v = u.tab.rader.map((r) => tal(r[1]));
  if (k === 0) {
    if (v.some((x) => x === null)) fel.push('nivå 3 uppgift 1: värdet är inte ett tal');
    else if (Math.max(...v) !== v[1] || new Set(v).size !== 3) fel.push('nivå 3 uppgift 1: papper B är inte störst');
  }
  if (k === 1) {
    if (v.some((x) => x === null) || !(v[0] < v[1] && v[1] < v[2])) fel.push('nivå 3 uppgift 2: siffrorna stiger inte med temperaturen');
  }
  if (k === 2) {
    if (!/Ingen rost/.test(u.tab.rader[0][1]) || !/Lite rost/.test(u.tab.rader[1][1]) || !/Mycket rost/.test(u.tab.rader[2][1])) fel.push('nivå 3 uppgift 3: rostgraderna stämmer inte');
  }
  if (k === 3) {
    if (v[2] !== 0 || !(v[0] > v[1] && v[1] > v[2])) fel.push('nivå 3 uppgift 4: bubblorna avtar inte mot mörker');
  }
  if (k === 4) {
    if (!(v[0] < 7 && v[1] === 7 && v[2] > 7)) fel.push('nivå 3 uppgift 5: pH-värdena är inte sura, neutrala och basiska');
  }
});

/* fakta: de påståenden appen bygger på */
const text = alla.map((u) => u.bra + ' ' + u.fel2).join(' ');
if (!/mäta|väg|räkna/i.test(text)) fel.push('mätbarheten nämns inte');
if (!/rättvis|rättvist/i.test(text)) fel.push('rättvist test nämns inte');
if (!/pH/i.test(text)) fel.push('pH nämns inte i tabellfrågan');
const scener = D.nivaer.map((n) => n.scen);
if (JSON.stringify(scener) !== JSON.stringify(['bord', 'tva', 'tabell'])) fel.push('scenerna är inte bord/tva/tabell');
const appjs = fs.readFileSync(path.join(__dirname, 'public/app.js'), 'utf8');
['ritaBord', 'ritaTva', 'ritaTabell'].forEach((f) => { if (!appjs.includes('function ' + f)) fel.push(`${f} saknas i app.js`); });
if (!appjs.includes('u.tab')) fel.push('tabellen ritas inte ur uppgiftens data');

/* rösttäckning: varje mening appen säger ska ha en mp3-fil */
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
globalThis.window = globalThis;
new Function(lines)();
const ROST = globalThis.__ROST;
const sag = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  sag.add(nv.intro); sag.add(nv.fel1);
  nv.uppgifter.forEach((u) => { sag.add(u.q); sag.add(u.bra); sag.add(u.fel2); });
});
sag.forEach((t) => { if (!ROST[t]) fel.push(`saknar mp3: ${t.slice(0, 60)}`); });
Object.keys(ROST).forEach((t) => { if (!sag.has(t)) fel.push(`mp3 utan mening: ${t.slice(0, 60)}`); });
if (stemmer.length !== Object.keys(ROST).length) fel.push('stemmer.json och lines.js är olika stora');
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter((f) => f.endsWith('.mp3'));
Object.values(ROST).forEach((id) => { if (!mp3.includes(id + '.mp3')) fel.push(`fil saknas: ${id}.mp3`); });

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/data.js'].forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (txt.includes('speechSynthesis')) fel.push(`${f} innehåller speechSynthesis`);
});

/* Lgr22-citatet ordagrant i index.html */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat = 'Observationer och experiment med såväl analoga som digitala verktyg. Formulering av undersökningsbara frågor, planering, utförande, värdering av resultat samt dokumentation med bilder, tabeller, diagram och rapporter.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('KE.7-9.2.1')) fel.push('Lgr22-koden saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);

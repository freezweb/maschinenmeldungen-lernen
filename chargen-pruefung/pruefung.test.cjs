'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { analyse, Eingabefehler, MAX_BYTES } = require('./pruefung.cjs');
const demo = require('./demo.json');
const clone = value => JSON.parse(JSON.stringify(value));
const ids = rows => rows.map(row => row.id);
const err = (data, code, query = 'DEMO-ROH-A', direction) =>
  assert.throws(() => analyse(data, query, direction), e => e instanceof Eingabefehler && e.code === code);

test('Mischen und Teilen: vorwärts erscheinen beide Lieferungen, keine anderen Rohmaterialien', () => {
  const r = analyse(demo, 'DEMO-ROH-A', 'vorwaerts');
  assert.deepEqual(ids(r.bekannte_verwendung), ['DEMO-LIEFER-01','DEMO-LIEFER-02','DEMO-MIX-01','DEMO-NACH-01','DEMO-TEIL-01','DEMO-TEIL-02']);
  assert.equal(Object.hasOwn(r, 'bekannte_herkunft'), false);
  assert.equal(r.vollstaendigkeit, 'nicht_bewiesen');
});
test('Rückwärts ab Nacharbeitslieferung: drei Materialien, kein Schwesterzweig', () => {
  const r = analyse(demo, 'DEMO-LIEFER-01', 'rueckwaerts');
  assert.deepEqual(ids(r.bekannte_herkunft), ['DEMO-MIX-01','DEMO-NACH-01','DEMO-ROH-A','DEMO-ROH-B','DEMO-ROH-C','DEMO-TEIL-01']);
  assert.equal(Object.hasOwn(r, 'bekannte_verwendung'), false);
});
test('Der zweite Lieferzweig enthält weder Nacharbeit noch zusätzliches Material C', () => {
  assert.deepEqual(ids(analyse(demo, 'DEMO-LIEFER-02').bekannte_herkunft), ['DEMO-MIX-01','DEMO-ROH-A','DEMO-ROH-B','DEMO-TEIL-02']);
});
test('Zusätzliches Nacharbeitsmaterial wirkt nur auf dessen bekannten Folgezweig', () => {
  assert.deepEqual(ids(analyse(demo, 'DEMO-ROH-C').bekannte_verwendung), ['DEMO-LIEFER-01','DEMO-NACH-01']);
});
test('Beide Richtungen ab Zwischenprodukt sind getrennt und schließen die Abfrage selbst aus', () => {
  const r = analyse(demo, 'DEMO-MIX-01');
  assert.deepEqual(ids(r.bekannte_herkunft), ['DEMO-ROH-A','DEMO-ROH-B']);
  assert.deepEqual(ids(r.bekannte_verwendung), ['DEMO-LIEFER-01','DEMO-LIEFER-02','DEMO-NACH-01','DEMO-TEIL-01','DEMO-TEIL-02']);
});
test('Isolierte Charge ergibt leere Listen und niemals einen Vollständigkeitsnachweis', () => {
  const r = analyse(demo, 'DEMO-OHNE-VERKNUEPFUNG');
  assert.deepEqual(r.bekannte_herkunft, []); assert.deepEqual(r.bekannte_verwendung, []);
  assert.equal(r.vollstaendigkeit, 'nicht_bewiesen');
});
test('Entfernte Beziehung wird nicht aus Typ oder Name erraten', () => {
  const d = clone(demo); d.vorgaenge.pop();
  assert.deepEqual(analyse(d, 'DEMO-LIEFER-02').bekannte_herkunft, []);
  assert.equal(analyse(d, 'DEMO-LIEFER-02').vollstaendigkeit, 'nicht_bewiesen');
});
test('Jeder deklarierte Eingang ist mit jedem Ausgang desselben Vorgangs verbunden', () => {
  const d = { kind:'HYPOTHETISCH', chargen:['A','B','C','D'].map(x => ({ id:'DEMO-'+x, art:'material' })),
    vorgaenge:[{ id:'DEMO-V', art:'verarbeiten', eingang:['DEMO-A','DEMO-B'], ausgang:['DEMO-C','DEMO-D'] }] };
  assert.deepEqual(ids(analyse(d,'DEMO-A').bekannte_verwendung), ['DEMO-C','DEMO-D']);
  assert.deepEqual(ids(analyse(d,'DEMO-D').bekannte_herkunft), ['DEMO-A','DEMO-B']);
});
test('Eingaben und vorherige Ergebnisse werden nicht verändert oder zwischen Aufrufen gehalten', () => {
  const d = clone(demo); const frozen = JSON.stringify(d);
  const first = analyse(d, 'DEMO-ROH-A'); first.bekannte_verwendung.pop();
  assert.equal(analyse(d, 'DEMO-ROH-A').bekannte_verwendung.length, 6);
  assert.equal(JSON.stringify(d), frozen);
});
test('Reihenfolge der Chargen, Vorgänge und Referenzen ändert kein Ergebnis', () => {
  const d = clone(demo);d.chargen.reverse();d.vorgaenge.reverse();
  for (const op of d.vorgaenge) { op.eingang.reverse();op.ausgang.reverse(); }
  for (const row of demo.chargen) assert.deepEqual(analyse(d,row.id),analyse(demo,row.id));
});

const mutations = [
  ['Fremdes Top-Level-Feld', d => d.geheim='nicht_ausgeben', 'struktur_ungueltig'],
  ['Fehlendes Top-Level-Feld', d => delete d.kind, 'struktur_ungueltig'],
  ['Fehlender Fiktivmarker', d => d.kind='ECHT', 'hypothetisch_marker_erforderlich'],
  ['Leere Chargenliste', d => d.chargen=[], 'liste_ungueltig'],
  ['Zu viele Chargen', d => d.chargen=Array(201).fill(d.chargen[0]), 'liste_ungueltig'],
  ['Zu viele Vorgänge', d => d.vorgaenge=Array(201).fill(d.vorgaenge[0]), 'liste_ungueltig'],
  ['Chargenliste als Objekt', d => d.chargen={}, 'liste_ungueltig'],
  ['Unbekannte Chargenart', d => d.chargen[0].art='zertifiziert', 'chargenart_ungueltig'],
  ['Doppelte Charge', d => d.chargen.push({...d.chargen[0]}), 'doppelte_chargenkennung'],
  ['Nicht-DEMO-Kennung', d => d.chargen[0].id='KUNDE-123', 'demo_kennung_erforderlich'],
  ['Fremdes Chargenfeld', d => d.chargen[0].kunde='nicht_ausgeben', 'struktur_ungueltig'],
  ['Unbekannte Vorgangsart', d => d.vorgaenge[0].art='freigeben', 'vorgangsart_ungueltig'],
  ['Doppelter Vorgang', d => d.vorgaenge.push(clone(d.vorgaenge[0])), 'doppelte_vorgangskennung'],
  ['Vorgangskennung kollidiert mit Charge', d => d.vorgaenge[0].id='DEMO-ROH-A', 'doppelte_vorgangskennung'],
  ['Fremdes Vorgangsfeld', d => d.vorgaenge[0].menge=100, 'struktur_ungueltig'],
  ['Leere Eingangsliste', d => d.vorgaenge[0].eingang=[], 'liste_ungueltig'],
  ['Leere Ausgangsliste', d => d.vorgaenge[0].ausgang=[], 'liste_ungueltig'],
  ['Doppelte Eingangsreferenz', d => d.vorgaenge[0].eingang.push('DEMO-ROH-A'), 'doppelte_verknuepfung'],
  ['Doppelte Ausgangsreferenz', d => d.vorgaenge[0].ausgang.push('DEMO-MIX-01'), 'doppelte_verknuepfung'],
  ['Unbekannter Eingang', d => d.vorgaenge[0].eingang=['DEMO-FEHLT'], 'unbekannte_chargenreferenz'],
  ['Unbekannter Ausgang', d => d.vorgaenge[0].ausgang=['DEMO-FEHLT'], 'unbekannte_chargenreferenz'],
  ['Mehrere erzeugende Vorgänge', d => d.vorgaenge.push({id:'DEMO-V06',art:'verarbeiten',eingang:['DEMO-ROH-C'],ausgang:['DEMO-MIX-01']}), 'mehrdeutiger_ursprung'],
  ['Selbstbezug', d => d.vorgaenge[0].eingang=['DEMO-MIX-01'], 'zyklus_in_verknuepfungen'],
  ['Zyklus über mehrere Vorgänge', d => d.vorgaenge.push({id:'DEMO-V06',art:'verarbeiten',eingang:['DEMO-LIEFER-01'],ausgang:['DEMO-ROH-A']}), 'zyklus_in_verknuepfungen'],
  ['Zyklus in nicht abgefragtem Zweig', d => d.vorgaenge.push({id:'DEMO-V06',art:'verarbeiten',eingang:['DEMO-OHNE-VERKNUEPFUNG'],ausgang:['DEMO-OHNE-VERKNUEPFUNG']}), 'zyklus_in_verknuepfungen'],
];
for (const [name, mutate, code] of mutations) test(name, () => { const d=clone(demo);mutate(d);err(d,code); });
test('Unbekannte Abfrage und Richtung werden eindeutig zurückgewiesen', () => {
  err(demo,'unbekannte_abfragekennung','DEMO-FEHLT'); err(demo,'richtung_ungueltig','DEMO-ROH-A','sicher');
});
test('Zeilenumbrüche und unsichtbare Randzeichen sind keine gültigen Kennungen', () => {
  for (const id of ['DEMO-ROH-A\n','DEMO-ROH-A\r','DEMO-ROH-A\u2028',' DEMO-ROH-A']) {
    err(demo,'demo_kennung_erforderlich',id);
    const d=clone(demo);d.chargen[0].id=id;err(d,'demo_kennung_erforderlich');
  }
});
test('Null, Array und fremder Objektprototyp werden abgewiesen', () => {
  for (const d of [null, [], Object.assign(Object.create({fremd:true}),demo)]) err(d,'struktur_ungueltig');
});
test('Eine Kette an der 200-Chargen-Grenze wird ohne rekursive Tiefenannahme berechnet', () => {
  const chargen=Array.from({length:200},(_,i)=>({id:'DEMO-C'+i,art:'zwischenprodukt'}));
  const vorgaenge=chargen.slice(1).map((r,i)=>({id:'DEMO-V'+i,art:'verarbeiten',eingang:[chargen[i].id],ausgang:[r.id]}));
  const r=analyse({kind:'HYPOTHETISCH',chargen,vorgaenge},'DEMO-C0');
  assert.equal(r.bekannte_verwendung.length,199);assert.deepEqual(r.bekannte_herkunft,[]);
});
test('Unabhängige transitive Matrix stimmt für verschiedene verzweigte DAGs mit allen Abfragen überein', () => {
  for (let seed=1;seed<=12;seed++) {
    let random=seed;
    const rnd=()=>{random=(random*1664525+1013904223)>>>0;return random;};
    const n=14, matrix=Array.from({length:n},()=>Array(n).fill(false));
    const chargen=Array.from({length:n},(_,i)=>({id:'DEMO-C'+i,art:'zwischenprodukt'}));
    const vorgaenge=[];
    for(let to=1;to<n;to++) {
      const inputs=[];
      for(let from=0;from<to;from++) if(rnd()%4===0) {inputs.push(chargen[from].id);matrix[from][to]=true;}
      if(inputs.length) vorgaenge.push({id:'DEMO-V'+to,art:'verarbeiten',eingang:inputs,ausgang:[chargen[to].id]});
    }
    // Floyd-Warshall als vom Produktionscode unabhängige Referenzrechnung.
    for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)matrix[i][j] ||= matrix[i][k] && matrix[k][j];
    for(let q=0;q<n;q++) {
      const r=analyse({kind:'HYPOTHETISCH',chargen,vorgaenge},chargen[q].id);
      assert.deepEqual(ids(r.bekannte_verwendung),chargen.filter((_,i)=>matrix[q][i]).map(x=>x.id).sort());
      assert.deepEqual(ids(r.bekannte_herkunft),chargen.filter((_,i)=>matrix[i][q]).map(x=>x.id).sort());
    }
  }
});

function cli(args) {return spawnSync(process.execPath,[path.join(__dirname,'pruefung.cjs'),...args],{encoding:'utf8'});}
test('Echter Konsolenaufruf: beide Lieferungen, UTF-8-JSON, keine Eingabeänderung', () => {
  const file=path.join(__dirname,'demo.json');const before=fs.readFileSync(file);
  const r=cli([file,'DEMO-ROH-A','vorwaerts']);assert.equal(r.status,0);assert.equal(r.stderr,'');
  assert.equal(JSON.parse(r.stdout).bekannte_verwendung.length,6);assert.deepEqual(fs.readFileSync(file),before);
});
test('Konsolenfehler erzeugen ausschließlich bereinigte Fehlercodes und kein Teilergebnis', () => {
  for(const args of [[],['nicht-vorhandener-geheimer-pfad.json','DEMO-ROH-A'],[__dirname,'DEMO-ROH-A'],[path.join(__dirname,'demo.json'),'DEMO-FEHLT'],[path.join(__dirname,'demo.json'),'DEMO-ROH-A','falsch']]) {
    const r=cli(args);assert.equal(r.status,2);assert.equal(r.stdout,'');
    const e=JSON.parse(r.stderr);assert.equal(e.ergebnis,'nicht_erstellt');
    assert.ok(!r.stderr.includes('geheimer-pfad'));assert.ok(!r.stderr.includes(__dirname));
  }
});
test('UTF-8-BOM akzeptiert; ungültiges UTF-8, JSON und zu große Dateien werden verworfen', () => {
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'anesda-chargen-test-'));
  try {
    const file=path.join(temp,'nur-demo.json');
    fs.writeFileSync(file,Buffer.concat([Buffer.from([239,187,191]),Buffer.from(JSON.stringify(demo))]));
    assert.equal(cli([file,'DEMO-ROH-A']).status,0);
    for(const raw of [Buffer.from([0xff,0xfe]),Buffer.from('{"geheim":"NICHT-AUSGEBEN"'),Buffer.alloc(MAX_BYTES+1,32)]) {
      fs.writeFileSync(file,raw);const r=cli([file,'DEMO-ROH-A']);assert.equal(r.status,2);assert.equal(r.stdout,'');
      assert.ok(!r.stderr.includes('NICHT-AUSGEBEN'));
    }
  } finally { fs.rmSync(temp,{recursive:true,force:true}); }
});

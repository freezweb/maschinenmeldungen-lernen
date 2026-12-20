const test = require("node:test");
const assert = require("node:assert/strict");
const {pruefen} = require("./pruefung.cjs");
const demo = () => structuredClone(require("./demo.json"));
test("Rollen bleiben physisch ungeteilt, Zuordnung und Mehrmenge sind getrennt", () => {
  const r = pruefen(demo());
  assert.equal(r.gueltig,true);
  assert.equal(r.erhalten_g,240000);
  assert.equal(r.mehr_g,60000);
  assert.equal(r.offen_g,0);
  assert.deepEqual(r.bedarfe.map(x=>x.offen_g),[0,0,0]);
  assert.equal(r.lieferungen.length,2);
});
test("nicht deklarierte Restmenge bleibt offen", () => {
  const d=demo(); delete d.lieferungen[1].mehr_g;
  assert.equal(pruefen(d).offen_g,60000);
});
test("Teileingang lässt Bestell- und Bedarfsmengen offen", () => {
  const d=demo(); d.lieferungen.pop();
  const r=pruefen(d);
  assert.equal(r.noch_ausstehend_g,150000);
  assert.equal(r.bedarfe[1].offen_g,40000);
});
test("Überzuordnung einer Rolle wird abgewiesen", () => {
  const d=demo(); d.lieferungen[0].zuordnungen[0].menge_g++;
  assert.equal(pruefen(d).gueltig,false);
});
test("Bedarfsüberschreitung über mehrere Rollen wird abgewiesen", () => {
  const d=demo(); d.lieferungen[1].zuordnungen[0].menge_g++;
  assert.equal(pruefen(d).gueltig,false);
});
test("doppelte Rollen, Eingänge und Zuordnungen werden abgewiesen", () => {
  for (const change of [
    d=>d.lieferungen[1].rolle=d.lieferungen[0].rolle,
    d=>d.lieferungen[1].id=d.lieferungen[0].id,
    d=>d.lieferungen[0].zuordnungen.push(d.lieferungen[0].zuordnungen[0])
  ]) {const d=demo(); change(d); assert.equal(pruefen(d).gueltig,false);}
});
test("unbekannter Bedarf, negative und gebrochene Mengen werden abgewiesen", () => {
  for (const change of [
    d=>d.lieferungen[0].zuordnungen[0].bedarf="unbekannt",
    d=>d.lieferungen[0].menge_g=-1,
    d=>d.bedarfe[0].menge_g=0.5,
    d=>d.lieferungen[0].mehr_g=null
  ]) {const d=demo(); change(d); assert.equal(pruefen(d).gueltig,false);}
});
test("Mehrlieferung und unzureichende Bestellung bleiben zur Klärung", () => {
  const d=demo(); d.bestellt_g=200000;
  assert.equal(pruefen(d).gueltig,false);
  const e=demo(); e.bestellt_g=170000;
  assert.equal(pruefen(e).gueltig,false);
});
test("Browserprüfung verwendet dieselbe Logik und löscht veraltete Ergebnisse", () => {
  const fs=require("node:fs"), vm=require("node:vm");
  const html=fs.readFileSync(__dirname+"/index.html","utf8");
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const elements=Object.fromEntries(["eingabe","ausgabe","pruefen","reset"].map(k=>[k,{}]));
  vm.runInNewContext(script,{document:{getElementById:k=>elements[k]}});
  elements.pruefen.onclick();
  assert.deepEqual(JSON.parse(elements.ausgabe.textContent),pruefen(demo()));
  elements.eingabe.value="{";
  elements.eingabe.oninput();
  assert.match(elements.ausgabe.textContent,/erneut/);
  elements.pruefen.onclick();
  assert.match(elements.ausgabe.textContent,/Ungültiges JSON/);
  elements.reset.onclick();
  assert.deepEqual(JSON.parse(elements.eingabe.value),demo());
});

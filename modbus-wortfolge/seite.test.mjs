import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
test('Offline-Seite zeigt Mehrdeutigkeit und zweite Probe', () => {
  const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
  assert.doesNotMatch(html,/\b(?:fetch|XMLHttpRequest|sendBeacon)\s*\(/);
  const handlers={};
  const elements=Object.fromEntries(Object.entries({w1:'41a0',w2:'41a8',ref1:'20.032',w3:'',w4:'',ref2:'',tol:'1.1'}).map(([k,value])=>[k,{value}]));
  const form={elements,querySelector:()=>({}),addEventListener:(k,fn)=>handlers[k]=fn};
  const result={}, error={}, head={}, rows={replaceChildren(){this.rows=[];},append(tr){this.rows.push(tr);}};
  const button={addEventListener:(k,fn)=>handlers.button=fn};
  const map={'#pruefung':form,'#resultat':result,'#fehler':error,'#werte':rows,'#kopf2':head,'#beispiel':button};
  const document={querySelector:k=>map[k],createElement:()=>({append(){}})};
  runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document,Intl});
  assert.match(result.textContent,/Mehrdeutig.*ABCD, CDAB/);
  handlers.button();
  assert.match(result.textContent,/Passender Kandidat: ABCD/);
  assert.equal(head.hidden,false);
  elements.w1.value='oops'; handlers.submit({preventDefault(){}});
  assert.equal(result.textContent,''); assert.match(error.textContent,/Hexziffern/);
});

test('Anfrageweg ist fest zugeordnet und enthält keine Messwerte', () => {
  const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
  const href="https://anesda-nord.de/projektanfrage?thema=software&amp;beispiel=systeme&amp;utm_source=maschinenmeldungen-lernen&amp;utm_medium=lernwerkzeug&amp;utm_campaign=produktionssoftware&amp;utm_content=learning-cta-modbus-wortfolge";
  assert.equal(html.split(href).length-1,1);
  assert.match(href,/beispiel=systeme/);
  assert.match(href,/utm_source=maschinenmeldungen-lernen/);
});

test("RTU-Leseprüfung ist verlinkt",()=>{
 const html=readFileSync(new URL("index.html",import.meta.url),"utf8");
 assert.match(html,/modbus-rtu-antwortpruefung\//);
});

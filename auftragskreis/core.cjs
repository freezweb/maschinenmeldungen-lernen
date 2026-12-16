'use strict';
const dispatch = require('../fertigungsauftrag-uebergabe/core.cjs');
const id = v => typeof v === 'string' && /^[A-Z0-9][A-Z0-9_-]{0,63}$/.test(v);
const positive = v => Number.isSafeInteger(v) && v > 0;
const eventFields = ['machineId','eventId','orderId','revision','materialLot','quantity','unit'];
const signature = e => JSON.stringify(eventFields.map(k => e?.[k] ?? null));

// A bounded, offline snapshot. No machine connection or persistent receipt store.
function evaluate(input) {
  if (!input || !Array.isArray(input.acks) || !Array.isArray(input.events) ||
      input.acks.length > 5000 || input.events.length > 5000)
    throw Error('acks und events müssen Listen mit höchstens 5000 Einträgen sein.');
  const outgoing = dispatch.evaluate(input);
  const envelopes = new Map(outgoing.envelopes.map(e => [e.idempotencyKey,e]));
  const ackGroups = new Map();
  for (const a of input.acks) {
    if (!a || typeof a.key !== 'string') continue;
    if (!ackGroups.has(a.key)) ackGroups.set(a.key,new Set());
    ackGroups.get(a.key).add(JSON.stringify([a.targetId ?? null,a.status ?? null]));
  }
  const ackState = new Map();
  for (const [key,e] of envelopes) {
    const values = ackGroups.get(key);
    const pair = values?.size === 1 ? JSON.parse([...values][0]) : [];
    ackState.set(key, pair[0] === e.targetId && pair[1] === 'received' ? 'received' : 'unknown');
  }
  const groups = new Map(), rows = new Array(input.events.length), eligible = new Map(), uncertain = new Set();
  let unassigned = false;
  const markUncertain = e => {
    if (e && id(e.orderId) && positive(e.revision)) uncertain.add(e.orderId + '@' + e.revision);
    else unassigned = true;
  };
  for (let i=0;i<input.events.length;i++) {
    const e=input.events[i];
    if (!e || !id(e.machineId) || !id(e.eventId)) {
      rows[i]={state:'klaeren',reason:'Ereignisidentität fehlt.'}; markUncertain(e); continue;
    }
    const key=e.machineId+'@'+e.eventId;
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(i);
  }
  for (const indices of groups.values()) {
    const e=input.events[indices[0]], signatures=new Set(indices.map(i=>signature(input.events[i])));
    let reason;
    const key=id(e.orderId) && positive(e.revision) ? e.orderId+'@'+e.revision : '';
    const envelope=envelopes.get(key);
    if (signatures.size !== 1) reason='Gleiche Ereignis-ID mit widersprüchlichem Inhalt.';
    else if (!key || !id(e.materialLot) || !positive(e.quantity) || e.unit !== 'Stueck')
      reason='Ungültige Rückmeldung.';
    else if (!envelope || envelope.order.machineId !== e.machineId || envelope.order.materialLot !== e.materialLot)
      reason='Auftragsstand, Maschine oder Charge nicht passend.';
    else if (ackState.get(key) !== 'received') reason='Empfang des Auftragsstands nicht eindeutig bestätigt.';
    if (reason) {
      for (const i of indices) {rows[i]={state:'klaeren',reason};markUncertain(input.events[i]);}
    } else {
      if (!eligible.has(key)) eligible.set(key,[]);
      eligible.get(key).push(indices);
    }
  }
  const totals=new Map();
  for (const [key,sets] of eligible) {
    const sum=sets.reduce((n,indices)=>n+input.events[indices[0]].quantity,0);
    if (!Number.isSafeInteger(sum) || sum > envelopes.get(key).order.quantity) {
      uncertain.add(key);
      for (const indices of sets) for (const i of indices)
        rows[i]={state:'klaeren',reason:'Rückmeldungen überschreiten die Auftragsmenge.'};
      continue;
    }
    totals.set(key,sum);
    for (const indices of sets) indices.forEach((i,n)=>{
      rows[i]={state:n?'wiederholung':'beruecksichtigt',
        reason:n?'Identische Rückmeldung nur einmal gezählt.':'Passende Rückmeldung im Beispieldatenstand.'};
    });
  }
  const orders=[...envelopes].map(([key,e])=>({key,receipt:ackState.get(key),
    counted:totals.get(key)||0,
    remaining:unassigned || uncertain.has(key) || ackState.get(key)!=='received' ? null : e.order.quantity-(totals.get(key)||0)}));
  return {dispatch:outgoing.results,preview:outgoing.envelopes,events:rows,orders};
}
module.exports={evaluate};

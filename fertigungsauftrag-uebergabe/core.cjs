(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FertigungsUebergabe = api;
})(globalThis, function () {
  'use strict';
  const fields = ['orderId','revision','machineId','itemId','drawingRevision','materialLot','quantity','unit','status'];
  const id = v => typeof v === 'string' && /^[A-Z0-9][A-Z0-9_-]{0,63}$/.test(v);
  const positive = v => Number.isSafeInteger(v) && v > 0;
  const valid = o => !!o && fields.every(k => Object.hasOwn(o,k)) &&
    ['orderId','machineId','itemId','drawingRevision','materialLot'].every(k => id(o[k])) &&
    positive(o.revision) && positive(o.quantity) && o.unit === 'Stueck' && o.status === 'freigegeben';
  const key = o => o.orderId + '@' + o.revision;
  const payload = o => JSON.stringify(fields.map(k => o[k]));
  function evaluate(input) {
    if (!input || !Array.isArray(input.routes) || !Array.isArray(input.known) || !Array.isArray(input.orders))
      throw Error('routes, known und orders müssen Listen sein.');
    if (input.routes.length > 500 || input.known.length > 5000 || input.orders.length > 5000)
      throw Error('Die Beispielgrenze für die Anzahl der Datensätze ist überschritten.');
    const routes = new Map(), badRoutes = new Set(), known = new Map(), latest = new Map();
    for (const r of input.routes) {
      if (!r || !id(r.machineId) || !id(r.targetId)) throw Error('Ungültige Maschinenzuordnung.');
      if (routes.has(r.machineId)) badRoutes.add(r.machineId);
      routes.set(r.machineId,r.targetId);
    }
    for (const o of input.known) {
      if (!valid(o)) throw Error('Ungültiger bekannter Auftragsstand.');
      if (known.has(key(o)) && known.get(key(o)) !== payload(o)) throw Error('Widersprüchlicher bekannter Auftragsstand.');
      known.set(key(o),payload(o)); latest.set(o.orderId,Math.max(latest.get(o.orderId)||0,o.revision));
    }
    const variants = new Map(), offered = new Map();
    for (const o of input.orders) if (valid(o)) {
      if (!variants.has(key(o))) variants.set(key(o),new Set());
      variants.get(key(o)).add(payload(o));
      offered.set(o.orderId,Math.max(offered.get(o.orderId)||0,o.revision));
    }
    const result = new Array(input.orders.length), envelopes = [], seen = new Map(known);
    const order = input.orders.map((o,i) => ({o,i})).sort((a,b) =>
      (valid(b.o)?b.o.revision:0)-(valid(a.o)?a.o.revision:0) || a.i-b.i);
    for (const {o,i} of order) {
      let state, reason;
      if (!valid(o)) {state='klaeren';reason='Pflichtfelder, Freigabe, Kennungen oder Stückzahl ungültig.';}
      else if (variants.get(key(o)).size > 1 || (seen.has(key(o)) && seen.get(key(o)) !== payload(o))) {
        state='klaeren';reason='Widersprüchliche Inhalte für denselben Auftragsstand.';
      } else if (seen.has(key(o))) {state='wiederholung';reason='Identischer bekannter oder bereits geprüfter Stand.';}
      else if (o.revision < Math.max(latest.get(o.orderId)||0,offered.get(o.orderId)||0)) {state='klaeren';reason='Älterer Auftragsstand.';}
      else if (!routes.has(o.machineId) || badRoutes.has(o.machineId)) {state='klaeren';reason='Maschinenziel fehlt oder ist mehrdeutig.';}
      else {
        state='bereit';reason='Nur lokale Übergabevorschau.';
        const data = Object.fromEntries(fields.map(k=>[k,o[k]]));
        envelopes.push({idempotencyKey:key(o),targetId:routes.get(o.machineId),order:data});
        seen.set(key(o),payload(o)); latest.set(o.orderId,Math.max(latest.get(o.orderId)||0,o.revision));
      }
      result[i] = {row:i+1,orderId: o && typeof o.orderId==='string' ? o.orderId : '',state,reason};
    }
    return {results:result,envelopes};
  }
  return {evaluate};
});

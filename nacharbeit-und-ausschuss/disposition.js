(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Disposition = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const fields = ['input', 'good', 'rejected', 'rework', 'hold', 'scrap', 'accepted'];
  function evaluate(record) {
    if (!record || typeof record.id !== 'string' || !record.id.trim())
      return {ok:false, reason:'Vorgangskennung fehlt.'};
    if (fields.some(k => !Number.isSafeInteger(record[k]) || record[k] < 0))
      return {ok:false, reason:'Mengen müssen nichtnegative ganze Zahlen sein.'};
    if (record.good + record.rejected !== record.input)
      return {ok:false, reason:'Gutmenge und beanstandete Menge passen nicht zur Eingangsmenge.'};
    if (record.rework + record.hold + record.scrap + record.accepted !== record.rejected)
      return {ok:false, reason:'Die Entscheidungen müssen genau die beanstandete Menge abdecken.'};
    if (record.accepted > 0 && record.approved !== true)
      return {ok:false, reason:'Akzeptanz unter Abweichung braucht eine dokumentierte Freigabe.'};
    return {ok:true, released:record.good + record.accepted, open:record.rework + record.hold,
      scrap:record.scrap, reason:'Mengen stimmen. Nacharbeit und Sperrmenge bleiben offen.'};
  }
  function apply(ledger, record) {
    const result = evaluate(record);
    if (!result.ok) return result;
    const fingerprint = JSON.stringify([record.id, ...fields.map(k => record[k]), record.approved === true]);
    if (ledger.has(record.id)) {
      return ledger.get(record.id) === fingerprint
        ? {ok:true, duplicate:true, reason:'Identische Wiederholung. Keine zweite Mengenwirkung.'}
        : {ok:false, reason:'Gleiche Kennung mit anderen Mengen. Konflikt prüfen.'};
    }
    ledger.set(record.id, fingerprint);
    return {...result, duplicate:false};
  }
  return {evaluate, apply, fields};
});

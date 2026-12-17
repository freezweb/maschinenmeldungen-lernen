// Fictional offline comparison. Never sends commands to a machine.
(function (root) {
  function compare(expected, received) {
    const issues = [];
    if (!expected || !received || !expected.machine || !expected.order ||
        !expected.revision || !received.machine || !received.order || !received.revision) {
      return ['Maschine, Auftrag oder Revision fehlt.'];
    }
    for (const key of ['machine', 'order', 'revision']) {
      if (expected[key] !== received[key]) issues.push('Abweichung bei ' + key + '.');
    }
    if (received.quality !== 'good') issues.push('Rückmeldung hat keine bestätigte gute Datenqualität.');
    if (!Array.isArray(expected.parameters) || !expected.parameters.length ||
        !Array.isArray(received.parameters)) return [...issues, 'Parameterliste fehlt oder ist leer.'];
    const actual = new Map();
    for (const p of received.parameters) {
      if (!p || typeof p.key !== 'string' || !p.key || actual.has(p.key)) {
        issues.push('Ungültiger oder doppelter Ist-Parameter.');
        continue;
      }
      actual.set(p.key, p);
    }
    const seen = new Set();
    for (const p of expected.parameters) {
      if (!p || typeof p.key !== 'string' || !p.key || seen.has(p.key) ||
          typeof p.unit !== 'string' || !p.unit || !Number.isFinite(p.value) ||
          !Number.isFinite(p.tolerance) || p.tolerance < 0) {
        issues.push('Ungültiger Soll-Parameter.');
        continue;
      }
      seen.add(p.key);
      const a = actual.get(p.key);
      if (!a) { issues.push(p.key + ' fehlt.'); continue; }
      if (a.unit !== p.unit || !Number.isFinite(a.value)) {
        issues.push(p.key + ': Einheit oder Wert ungültig.');
      } else if (Math.abs(a.value - p.value) > p.tolerance) {
        issues.push(p.key + ': außerhalb der Toleranz.');
      }
    }
    for (const key of actual.keys()) if (!seen.has(key)) issues.push(key + ': unerwarteter Parameter.');
    return issues;
  }
  const expected = {
    machine: 'M-04', order: 'FA-108', revision: 'R3',
    parameters: [
      {key:'Temperatur', value:180, unit:'°C', tolerance:2},
      {key:'Druck', value:80, unit:'bar', tolerance:1}
    ]
  };
  function sample() {
    return {machine:'M-04', order:'FA-108', revision:'R3', quality:'good',
      parameters:[{key:'Temperatur',value:181,unit:'°C'},{key:'Druck',value:80,unit:'bar'}]};
  }
  const api = {compare, expected, sample};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.recipeCheck = api;
})(globalThis);

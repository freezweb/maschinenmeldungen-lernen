// Offline teaching example. No device I/O.
export function evaluate(input) {
  const c = input?.calibration;
  if (!c || typeof c.revision !== 'string' || !c.revision.trim() ||
      typeof c.unit !== 'string' || !c.unit.trim() ||
      ![c.rawLow, c.rawHigh, c.valueLow, c.valueHigh].every(Number.isFinite) ||
      c.rawHigh <= c.rawLow || c.valueHigh === c.valueLow) {
    return { error: 'Kalibrierung ist unvollständig oder ungültig.', rows: [] };
  }
  if (!Array.isArray(input.samples)) return { error: 'Messwerte müssen eine Liste sein.', rows: [] };
  const rows = input.samples.map((s, index) => {
    const hold = reason => ({ index: index + 1, status: 'Klärung', reason });
    if (!s || typeof s !== 'object') return hold('Messwert fehlt');
    if (s.revision !== c.revision) return hold('Kalibrierstand fehlt oder stimmt nicht überein');
    if (s.quality !== 'good') return hold('Datenqualität nicht als gut gekennzeichnet');
    if (typeof s.timestamp !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(s.timestamp) ||
        !Number.isFinite(Date.parse(s.timestamp))) return hold('Zeitangabe mit Zeitzone fehlt oder ist ungültig');
    if (!Number.isFinite(s.raw)) return hold('Rohwert fehlt oder ist ungültig');
    if (s.raw < c.rawLow || s.raw > c.rawHigh) return hold('Außerhalb des kalibrierten Bereichs');
    const value = c.valueLow + (s.raw - c.rawLow) / (c.rawHigh - c.rawLow) * (c.valueHigh - c.valueLow);
    if (!Number.isFinite(value)) return hold('Umrechnung nicht darstellbar');
    return { index: index + 1, status: 'Berechnet', value, unit: c.unit, timestamp: s.timestamp, revision: c.revision };
  });
  return { rows };
}

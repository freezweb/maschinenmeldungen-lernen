// Copyright: Anesda Nord. Rein lokales Lernmodell mit erfundenen Daten.
export function pruefeUebergabe(meldungen, bestaetigungen) {
  if (!Array.isArray(meldungen) || !Array.isArray(bestaetigungen)) throw new TypeError('Listen erforderlich');
  const neueste = new Map();
  const revisionen = new Map();
  for (const m of meldungen) {
    if (!m || typeof m.id !== 'string' || !/^DEMO-[A-Z0-9-]+$/.test(m.id) ||
        !Number.isSafeInteger(m.revision) || m.revision < 1 ||
        !['offen', 'geklaert'].includes(m.status) || typeof m.schicht !== 'string' || !m.schicht.trim()) {
      throw new TypeError('Ungueltige Meldung');
    }
    const key = `${m.id}@${m.revision}`;
    if (revisionen.has(key)) throw new Error('Doppelte Meldungsrevision');
    revisionen.set(key, m);
    if (!neueste.has(m.id) || neueste.get(m.id).revision < m.revision) neueste.set(m.id, m);
  }
  const empfangen = new Set();
  for (const b of bestaetigungen) {
    if (!b || typeof b.id !== 'string' || !Number.isSafeInteger(b.revision) ||
        typeof b.schicht !== 'string' || !b.schicht.trim()) throw new TypeError('Ungueltiger Empfang');
    const key = `${b.id}@${b.revision}`;
    if (!revisionen.has(key)) throw new Error('Unbekannte Meldungsrevision');
    empfangen.add(`${key}:${b.schicht}`);
  }
  return [...neueste.values()].sort((a, b) => a.id.localeCompare(b.id)).map(m => ({
    id: m.id, revision: m.revision, status: m.status,
    empfangNaechsteSchicht: empfangen.has(`${m.id}@${m.revision}:NACHT`),
    offenWeiterzugeben: m.status === 'offen',
  }));
}

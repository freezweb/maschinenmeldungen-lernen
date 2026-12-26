/* Fictional in-browser model; no network or production writes. */
class LotLedger {
  constructor() { this.version = 0; this.lots = new Map(); this.reservations = new Map(); this.events = new Map(); }
  quantity(n) {
    if (!Number.isSafeInteger(n) || n < 0 || n > 1000000000) throw Error('Ungültige Stückzahl.');
    return n;
  }
  available(lot) {
    let used = 0;
    for (const r of this.reservations.values()) if (r.lot === lot)
      used += r.state === 'reserved' ? r.quantity : r.consumed;
    return (this.lots.get(lot) ?? 0) - used;
  }
  apply(event, version) {
    const e = structuredClone(event);
    if (typeof e.id !== 'string' || !e.id) throw Error('Ereigniskennung fehlt.');
    if (this.events.has(e.id)) {
      const canonical = x => JSON.stringify(Object.fromEntries(Object.entries(x).sort(([a],[b]) => a.localeCompare(b))));
      if (canonical(this.events.get(e.id)) !== canonical(e)) throw Error('Widersprüchliche Ereigniskennung.');
      return 'duplicate';
    }
    if (!Number.isSafeInteger(version) || version !== this.version) throw Error('Veralteter Stand. Neu laden und prüfen.');
    if (e.kind === 'release') {
      const n = this.quantity(e.good);
      if (typeof e.lot !== 'string' || !e.lot) throw Error('Charge fehlt.');
      const committed = (this.lots.get(e.lot) ?? 0) - this.available(e.lot);
      if (n < committed) throw Error('Korrektur unterschreitet gebundene Menge.');
      this.lots.set(e.lot, n);
    } else if (e.kind === 'reserve') {
      const n = this.quantity(e.quantity);
      if (typeof e.reservation !== 'string' || !e.reservation || this.reservations.has(e.reservation)) throw Error('Reservierungskennung fehlt oder ist vergeben.');
      if (!this.lots.has(e.lot) || n === 0 || n > this.available(e.lot)) throw Error('Nicht genug freie Gutstücke.');
      this.reservations.set(e.reservation, {lot:e.lot, quantity:n, state:'reserved', consumed:0});
    } else if (e.kind === 'finish' || e.kind === 'cancel') {
      const r = this.reservations.get(e.reservation);
      if (!r || r.state !== 'reserved') throw Error('Reservierung ist nicht aktiv.');
      if (e.kind === 'finish') {
        const good = this.quantity(e.good), scrap = this.quantity(e.scrap);
        if (good + scrap > r.quantity) throw Error('Abschluss überschreitet Reservierung.');
        Object.assign(r, {state:'finished', consumed:good + scrap, good, scrap});
      } else Object.assign(r, {state:'cancelled', consumed:0});
    } else throw Error('Unbekannter Vorgang.');
    this.events.set(e.id, e); this.version++;
    return 'applied';
  }
}
if (typeof module !== 'undefined') module.exports = {LotLedger};

// Fictional example. No ERP connection or production release.
export function selectBom(boms, { item, usage, date }) {
  const validDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
  if (!validDate(date) || !['production', 'planning', 'costing'].includes(usage))
    throw new Error('Invalid date or usage');
  const candidates = boms.filter(b => b.item === item && b.released === true && b.usage === usage);
  for (const b of candidates) {
    if ((b.from != null && !validDate(b.from)) || (b.to != null && !validDate(b.to)) ||
        (b.from && b.to && b.from > b.to)) throw new Error('Invalid validity range');
  }
  const dated = candidates.filter(b => (b.from || b.to) && (!b.from || b.from <= date) && (!b.to || date <= b.to));
  if (dated.length > 1) return { status: 'ambiguous' };
  if (dated.length === 1) return { status: 'selected', id: dated[0].id };
  const defaults = candidates.filter(b => b.default === true && !b.from && !b.to);
  if (defaults.length > 1) return { status: 'ambiguous' };
  return defaults.length ? { status: 'selected', id: defaults[0].id } : { status: 'missing' };
}

// Fictional, offline preview. No ERP writes or production release.
const fail = message => { throw new Error(message); };
const text = (value, label) => {
  if (typeof value !== 'string' || !value.trim()) fail('Missing ' + label);
  return value;
};
const quantity = value => {
  if (typeof value !== 'string' || !/^\d+(\.\d{1,3})?$/.test(value)) fail('Invalid quantity');
  const [whole, fraction = ''] = value.split('.');
  const milli = BigInt(whole) * 1000n + BigInt(fraction.padEnd(3, '0'));
  if (milli <= 0n) fail('Quantity must be positive');
  return (milli / 1000n).toString() + '.' + (milli % 1000n).toString().padStart(3, '0');
};
const matches = (condition, attributes) => {
  if (!condition || typeof condition !== 'object' || Array.isArray(condition) ||
      !Object.keys(condition).length) fail('Empty condition');
  return Object.entries(condition).map(([key, value]) => {
    text(value, 'attribute value');
    if (!Object.hasOwn(attributes, key)) fail('Missing attribute: ' + key);
    return attributes[key] === value;
  }).every(Boolean);
};
const unique = (items, label) => {
  const ids = items.map(x => text(x.id, label));
  if (new Set(ids).size !== ids.length) fail('Duplicate ' + label);
};

export function preview(template, variants, previous = {}) {
  text(template.id, 'template ID');
  unique(template.rows, 'row ID');
  unique(variants, 'variant ID');
  return variants.map(variant => {
    const attributes = variant.attributes;
    if (!attributes || typeof attributes !== 'object' || Array.isArray(attributes)) fail('Invalid attributes');
    const rows = [];
    for (const row of template.rows) {
      if (row.when && !matches(row.when, attributes)) continue;
      const selected = (row.rules || []).filter(rule => matches(rule.when, attributes));
      if (selected.length > 1) fail('Ambiguous rules for ' + row.id);
      const rule = selected[0] || {};
      rows.push({ id: row.id, item: text(rule.item ?? row.item, 'item'),
        unit: text(row.unit, 'unit'), qty: quantity(rule.qty ?? row.qty) });
    }
    const old = previous[variant.id] || [];
    unique(old, 'previous row ID');
    const before = new Map(old.map(row => [row.id, row]));
    const changes = [];
    for (const row of rows) {
      const prior = before.get(row.id);
      if (!prior) changes.push({ type: 'added', after: row });
      else if (['item', 'unit', 'qty'].some(key => prior[key] !== row[key]))
        changes.push({ type: 'changed', before: prior, after: row });
      before.delete(row.id);
    }
    for (const row of before.values()) changes.push({ type: 'removed', before: row });
    return { templateId: template.id, variantId: variant.id, rows, changes };
  });
}

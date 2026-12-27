(function () {
// Small, exact two-product teaching model. No ERP writes or external services.
function optimize({ minutes, material, products }) {
  const integer = (n, max, label) => {
    if (!Number.isSafeInteger(n) || n < 0 || n > max) throw new Error(label + ' ist ungültig.');
  };
  integer(minutes, 1000000, 'Maschinenzeit');
  integer(material, 1000000, 'Material');
  if (!Array.isArray(products) || products.length !== 2) throw new Error('Zwei Produkte sind erforderlich.');
  for (const p of products) {
    integer(p.min, 200, 'Mindestmenge'); integer(p.max, 200, 'Höchstmenge');
    integer(p.minutes, 1000, 'Minuten je Stück'); integer(p.material, 1000, 'Kilogramm je Stück');
    integer(p.margin, 100000, 'Deckungsbeitrag je Stück');
    if (p.min > p.max || p.minutes === 0 || p.material === 0) throw new Error('Mengen oder Verbrauch prüfen.');
  }
  const [a, b] = products;
  let best = null, feasible = 0;
  for (let x = a.min; x <= a.max; x++) for (let y = b.min; y <= b.max; y++) {
    const time = x*a.minutes + y*b.minutes, stock = x*a.material + y*b.material;
    if (time > minutes || stock > material) continue;
    feasible++;
    const contribution = x*a.margin + y*b.margin;
    if (!best || contribution > best.contribution ||
        (contribution === best.contribution && (time < best.time ||
        (time === best.time && stock < best.stock)))) {
      best = { quantities: [x,y], contribution, time, stock };
    }
  }
  return { best, feasible };
}

globalThis.ProductionMix = { optimize };
})();

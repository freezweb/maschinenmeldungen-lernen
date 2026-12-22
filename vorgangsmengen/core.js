/* Local teaching example. No ERP connection or booking. */
function calculate(input) {
  const keys = ['order', 'previousGood', 'previousScrap', 'currentGood', 'currentScrap', 'requested'];
  for (const key of keys) {
    if (!Number.isSafeInteger(input[key]) || input[key] < 0 || input[key] > 1000000000)
      throw new Error('Alle Mengen müssen ganze Zahlen zwischen 0 und 1.000.000.000 sein.');
  }
  const {order, previousGood, previousScrap, currentGood, currentScrap, requested} = input;
  if (order === 0) throw new Error('Die Auftragsmenge muss größer als null sein.');
  if (previousGood + previousScrap > order)
    throw new Error('Die Vormenge einschließlich Ausschuss überschreitet die Auftragsmenge.');
  const processed = currentGood + currentScrap;
  if (processed > previousGood)
    throw new Error('Der Folgegang enthält mehr bearbeitete Stücke als zuvor gute Stücke vorliegen.');
  const available = Math.min(previousGood - processed, order - processed);
  return {available, previousOpen: order - previousGood - previousScrap,
    currentProcessed: processed, requestedAllowed: requested <= available,
    excess: Math.max(0, requested - available)};
}
function quantityCsv(input) {
  const result = calculate(input);
  const rows = [
    ['Auftragsmenge', 'Gutmenge davor', 'Ausschuss davor', 'Gutmenge Folgegang',
      'Ausschuss Folgegang', 'Zusätzlich gewünscht', 'Verfügbar', 'Mengenprüfung'],
    [input.order, input.previousGood, input.previousScrap, input.currentGood,
      input.currentScrap, input.requested, result.available,
      result.requestedAllowed ? 'innerhalb' : 'überschritten']
  ];
  return '\uFEFF' + rows.map(row => row.join(';')).join('\r\n') + '\r\n';
}
if (typeof module !== 'undefined') module.exports = {calculate, quantityCsv};

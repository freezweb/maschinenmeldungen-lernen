const el = id => document.getElementById(id);
let ledger, eventLog, last, counter;
function render(message) {
  const cards = [...ledger.reservations].map(([id,r]) => `${id}: ${r.state}, ${r.quantity} reserviert, ${r.consumed} verbraucht`);
  el('result').textContent = `${message}\nFreie Stücke L1: ${ledger.available('L1')}\nStand: ${ledger.version}\n${cards.join('\n')}`;
  el('history').textContent = eventLog.join('\n');
}
function apply(kind, fields) {
  const event = {id:`E${counter++}`, kind, ...fields};
  try {
    ledger.apply(event, ledger.version); last = event;
    eventLog.push(`${event.id} ${kind} ${JSON.stringify(fields)}`); render('Ereignis übernommen.');
  } catch (e) { render(`Abgewiesen: ${e.message}`); }
}
function reset() {
  ledger = new LotLedger(); eventLog = []; last = null; counter = 1;
  el('released').value = '8'; el('quantity').value = '6'; el('good').value = '5';
  el('scrap').value = '1'; el('card').value = 'R1';
  apply('release', {lot:'L1',good:8});
}
el('release').onclick = () => apply('release', {lot:'L1',good:el('released').valueAsNumber});
el('reserve').onclick = () => apply('reserve', {lot:'L1',reservation:el('card').value,quantity:el('quantity').valueAsNumber});
el('finish').onclick = () => apply('finish', {reservation:el('card').value,good:el('good').valueAsNumber,scrap:el('scrap').valueAsNumber});
el('cancel').onclick = () => apply('cancel', {reservation:el('card').value});
el('repeat').onclick = () => {
  if (!last) return;
  try { const result = ledger.apply(last, ledger.version); render(result === 'duplicate' ? 'Wiederholung erkannt, keine Änderung.' : result); }
  catch (e) { render(`Abgewiesen: ${e.message}`); }
};
el('reset').onclick = reset;
reset();

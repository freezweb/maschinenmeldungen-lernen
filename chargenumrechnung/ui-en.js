(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const a = {lot:'CH-A', gramsPerPiece:250, approved:true};
  const examples = {
    normal:[a,{lot:'CH-B', gramsPerPiece:300, approved:true}],
    other:[{lot:'CH-B', gramsPerPiece:300, approved:true}],
    conflict:[a,{lot:'CH-A', gramsPerPiece:251, approved:true}],
    draft:[{lot:'CH-A', gramsPerPiece:250, approved:false}]
  };
  function check() {
    const factors = examples[$('scenario').value];
    $('factors').textContent = factors.map(f => f.lot + ': ' + f.gramsPerPiece +
      ' g/piece (' + (f.approved ? 'approved' : 'pending') + ')').join(' · ');
    try {
      const raw = $('pieces').value;
      if (!/^\d+$/.test(raw)) throw Error('INVALID_INPUT');
      const r = ChargenUmrechnung.review('CH-A', Number(raw), factors);
      $('result').textContent = r.state === 'calculated'
        ? 'Calculated ' + (r.grams / 1000).toLocaleString('en-US', {maximumFractionDigits:3}) + ' kg for CH-A. No posting approval.'
        : r.state === 'missing' ? 'No approved factor for CH-A. Association remains open.'
        : 'Conflicting factors for CH-A. Association remains open.';
    } catch (_) { $('result').textContent = 'Invalid piece count. Choose a whole number in the specified range.'; }
  }
  $('scenario').addEventListener('change', check);
  $('pieces').addEventListener('input', () => { $('result').textContent = 'Check again after changing the quantity.'; });
  $('check').addEventListener('click', check);
  check();
})();

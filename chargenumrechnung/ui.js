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
      ' g/Stück (' + (f.approved ? 'freigegeben' : 'offen') + ')').join(' · ');
    try {
      const raw = $('pieces').value;
      if (!/^\d+$/.test(raw)) throw Error('INVALID_INPUT');
      const r = ChargenUmrechnung.review('CH-A', Number(raw), factors);
      $('result').textContent = r.state === 'calculated'
        ? 'Rechnerisch ' + (r.grams / 1000).toLocaleString('de-DE', {maximumFractionDigits:3}) + ' kg für CH-A. Keine Buchungsfreigabe.'
        : r.state === 'missing' ? 'Kein freigegebener Faktor für CH-A. Zuordnung offen.'
        : 'Widersprüchliche Faktoren für CH-A. Zuordnung offen.';
    } catch (_) { $('result').textContent = 'Ungültige Stückzahl. Bitte eine ganze Zahl im angegebenen Bereich wählen.'; }
  }
  $('scenario').addEventListener('change', check);
  $('pieces').addEventListener('input', () => { $('result').textContent = 'Bitte erneut prüfen.'; });
  $('check').addEventListener('click', check);
  check();
})();

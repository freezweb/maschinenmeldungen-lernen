let data = JSON.parse(readDemo)
const byId = id => document.getElementById(id)
function list(id, values) {
  const ul = byId(id); ul.replaceChildren()
  for (const value of values.length ? values : ['Keine angegeben']) {
    const li = document.createElement('li'); li.textContent = value; ul.append(li)
  }
}
function choices(preferred) {
  const select = byId('lot'); select.replaceChildren()
  for (const row of data.lots) {
    const option = document.createElement('option'); option.value = row.id; option.textContent = row.id; select.append(option)
  }
  select.value = data.lots.some(x => x.id === preferred) ? preferred : data.lots[0].id
}
function render() {
  const r = analyse(data, byId('lot').value, byId('direction').value)
  list('known', r.documented); list('possible', r.possibleOnly)
  const target = byId('target'), previous = target.value
  target.replaceChildren()
  const choices = [...r.documented, ...r.possibleOnly].sort()
  for (const id of choices) {
    const option = document.createElement('option'); option.value = id; option.textContent = id; target.append(option)
  }
  target.value = choices.includes(previous) ? previous : (choices[0] || '')
  renderPath()
  list('warnings', r.warnings.map(w => w.step + ': ' + w.lot + ' – ' + w.unassigned + ' ' + w.unit + ' ohne Zuordnung'))
  byId('summary').textContent = 'Nur angegebene Beziehungen. Vollständigkeit nicht belegt.'
}
function renderPath() {
  const target = byId('target').value
  if (!target) { list('path', []); return }
  const r = explain(data, byId('lot').value, target, byId('direction').value)
  list('path', r.path.map(e => e.step + ': ' + e.from + ' → ' + e.to + ' · ' +
    (e.kind === 'dokumentiert' ? 'dokumentiert ' + e.qty : 'möglich, offener Eingang ' + e.unassignedInput) + ' ' + e.unit))
}
function lockTrace(locked) {
  for (const id of ['lot','direction','target','export']) byId(id).disabled = locked
  if (locked) for (const id of ['known','possible','warnings','path']) byId(id).replaceChildren()
}
function applyEditor() {
  try {
    const text = byId('editor').value
    if (text.length > 200000) throw Error('eingabe_zu_gross')
    const candidate = JSON.parse(text)
    if (!candidate || !Array.isArray(candidate.lots) || !candidate.lots.length) throw Error('charge_ungueltig')
    analyse(candidate, candidate.lots[0].id, 'rueckwaerts')
    data = candidate; choices('DEMO-HART-B'); lockTrace(false); render()
    byId('editor-status').textContent = 'Beispieldaten lokal übernommen.'
  } catch (e) {
    lockTrace(true); byId('editor-status').textContent = 'Nicht übernommen. Struktur und Demo-Kennungen prüfen.'
    byId('summary').textContent = 'Eingabe nicht übernommen. Bitte korrigieren oder Beispiel zurücksetzen.'
  }
}
byId('editor').value = JSON.stringify(data, null, 2)
byId('editor').addEventListener('input', () => {
  lockTrace(true); byId('editor-status').textContent = 'Änderungen zuerst prüfen und übernehmen.'
  byId('summary').textContent = 'Eingabe noch nicht übernommen.'
})
byId('apply-editor').addEventListener('click', applyEditor)
byId('reset-editor').addEventListener('click', () => { byId('editor').value = readDemo; applyEditor() })
byId('lot').addEventListener('change', render)
byId('direction').addEventListener('change', render)
byId('target').addEventListener('change', renderPath)
byId('export').addEventListener('click', () => {
  if (byId('export').disabled) return
  const start = byId('lot').value, target = byId('target').value, direction = byId('direction').value
  if (!target) return
  const result = explain(data, start, target, direction)
  const lines = ['Anesda Nord – hypothetischer Chargenweg', 'Start: ' + start,
    'Ziel: ' + target, 'Richtung: ' + direction, 'Status: ' + result.status,
    'Vollständigkeit: nicht belegt', '', ...result.path.map(e => e.step + ': ' + e.from + ' → ' + e.to + ' · ' +
      (e.kind === 'dokumentiert' ? 'dokumentierter Eingang ' + e.qty : 'möglich, offener Eingang ' + e.unassignedInput) + ' ' + e.unit),
    '', 'Nur Beispieldaten. Keine Mengenfortschreibung, Buchung oder Freigabe.']
  const url = URL.createObjectURL(new Blob([lines.join('\n') + '\n'], { type: 'text/plain;charset=utf-8' }))
  const a = document.createElement('a'); a.href = url; a.download = 'chargenweg-beispiel.txt'
  a.click(); URL.revokeObjectURL(url)
})
choices('DEMO-HART-B'); render()

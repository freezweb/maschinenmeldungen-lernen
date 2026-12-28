/* All inputs remain in the browser. */
const sample = [
  'source_tag;target_field;source_type;target_type;source_unit;target_unit',
  'P01.Temp;process.temperature;float32;float32;°C;°C',
  'P01.Count;order.count;int32;int32;pcs;pcs',
  'P01.Pressure;process.pressure;float32;float64;bar;kPa',
  'P01.Count;order.count;int32;int32;pcs;pcs'
].join('\n')
const byId = id => document.getElementById(id)
let last = null
function clearResult () {
  last = null
  byId('download').disabled = true
  byId('results').replaceChildren()
  byId('status').textContent = 'Noch nicht geprüft.'
}
byId('sample').addEventListener('click', () => { byId('csv').value = sample; clearResult() })
byId('csv').addEventListener('input', clearResult)
byId('file').addEventListener('change', async () => {
  const file = byId('file').files[0]
  if (!file) return
  clearResult()
  if (file.size > 4000000) { byId('status').textContent = 'Datei zu groß.'; return }
  try {
    const text = await file.text()
    if (text.length > 1000000) throw new Error('Datei zu groß.')
    byId('csv').value = text
    clearResult()
  } catch (error) { byId('status').textContent = error.message || 'Datei konnte nicht gelesen werden.' }
})
byId('check').addEventListener('click', () => {
  clearResult()
  try {
    last = TagMapping.validate(byId('csv').value)
    if (!last.length) { byId('status').textContent = 'Keine Datenzeilen vorhanden.'; last = null; return }
    const fragment = document.createDocumentFragment()
    for (const r of last) {
      const tr = document.createElement('tr')
      for (const value of [r.line, r.source, r.target, r.issues.join(' | ') || 'OK']) {
        const td = document.createElement('td'); td.textContent = value; tr.append(td)
      }
      tr.lastChild.className = r.issues.length ? 'bad' : 'ok'
      fragment.append(tr)
    }
    byId('results').append(fragment)
    const count = last.filter(r => r.issues.length).length
    byId('status').textContent = last.length + ' Datensätze geprüft, ' + count + ' mit Prüfbedarf.'
    byId('download').disabled = false
  } catch (error) { last = null; byId('status').textContent = error.message }
})
byId('download').addEventListener('click', () => {
  if (!last) return
  const url = URL.createObjectURL(new Blob(['\uFEFF', TagMapping.report(last)], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a'); a.href = url; a.download = 'tag-pruefbericht.csv'; a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
})

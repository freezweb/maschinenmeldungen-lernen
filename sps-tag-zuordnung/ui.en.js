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
  byId('status').textContent = 'Not checked yet.'
}
byId('sample').addEventListener('click', () => { byId('csv').value = sample; clearResult() })
byId('csv').addEventListener('input', clearResult)
byId('file').addEventListener('change', async () => {
  const file = byId('file').files[0]
  if (!file) return
  clearResult()
  if (file.size > 4000000) { byId('status').textContent = 'File too large.'; return }
  try {
    const text = await file.text()
    if (text.length > 1000000) { byId('status').textContent = 'File too large.'; return }
    byId('csv').value = text
    clearResult()
  } catch { byId('status').textContent = 'Could not read the file.' }
})
byId('check').addEventListener('click', () => {
  clearResult()
  try {
    last = TagMapping.validate(byId('csv').value)
    if (!last.length) { byId('status').textContent = 'No data rows found.'; last = null; return }
    const fragment = document.createDocumentFragment()
    for (const r of last) {
      const tr = document.createElement('tr')
      for (const value of [r.line, r.source, r.target, r.issues.map(TagMessagesEn.translate).join(' | ') || 'OK']) {
        const td = document.createElement('td'); td.textContent = value; tr.append(td)
      }
      tr.lastChild.className = r.issues.length ? 'bad' : 'ok'
      fragment.append(tr)
    }
    byId('results').append(fragment)
    const count = last.filter(r => r.issues.length).length
    byId('status').textContent = last.length + ' records checked, ' + count + ' need review.'
    byId('download').disabled = false
  } catch (error) { last = null; byId('status').textContent = TagMessagesEn.translate(error.message) }
})
byId('download').addEventListener('click', () => {
  if (!last) return
  const translated = last.map(r => ({ ...r, issues: r.issues.map(TagMessagesEn.translate) }))
  const url = URL.createObjectURL(new Blob(['\uFEFF', TagMapping.report(translated)], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a'); a.href = url; a.download = 'tag-mapping-report.csv'; a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
})

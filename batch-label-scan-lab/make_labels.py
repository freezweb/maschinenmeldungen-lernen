"""Generate printable Code 39 labels and an entirely offline scan worksheet."""
from pathlib import Path
import html

HERE = Path(__file__).resolve().parent
# Code 39 nine-element patterns (1 = wide), limited to this exercise's alphabet.
PATTERNS = {'*': 0x094, 'A': 0x109, 'B': 0x049, '0': 0x034, '1': 0x121, '2': 0x061}
LABELS = [('A01', 'LOT-A', 60), ('A02', 'LOT-A', 40), ('B01', 'LOT-B', 25)]


def barcode(value):
    x, bars = 12, []
    for char in '*' + value + '*':
        pattern = PATTERNS[char]
        for i in range(9):
            width = 3 if pattern & (1 << (8-i)) else 1
            if i % 2 == 0:
                bars.append(f'<rect x="{x}" y="0" width="{width}" height="45"/>')
            x += width
        x += 1
    width = x - 1 + 12
    return (f'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Code 39 {html.escape(value)}" '
            f'viewBox="0 0 {width} 45" width="{width * .38:.2f}mm" height="17.1mm" '
            f'shape-rendering="crispEdges"><rect width="{width}" height="45" fill="white"/>'
            + ''.join(bars) + '</svg>')


def render():
    cards = ''.join(f'<section class="label"><strong>{lot} · {quantity} pieces</strong>'
                    f'{barcode(id)}<span>{id}</span></section>' for id, lot, quantity in LABELS)
    ledger = (HERE / 'ledger.js').read_text(encoding='utf-8')
    return '''<!doctype html><html lang="en"><meta charset="utf-8"><title>Batch label scan lab</title>
<style>body{font:16px system-ui;max-width:760px;margin:2em auto;color:#17212b}.labels{display:flex;gap:12px;flex-wrap:wrap}.label{border:1px dashed #555;padding:8px;display:grid;justify-items:center;gap:3px;break-inside:avoid}.label svg{display:block}input,button{font:inherit;padding:.45em;margin:.2em}#status{min-height:1.5em}table{border-collapse:collapse}td,th{padding:.35em;border:1px solid #999}@media print{body{margin:8mm}.screen{display:none}.label{border:1px dashed black}}</style>
<h1>Batch label scan lab</h1><p class="screen">Print at 100% scale. Scan a label with a keyboard-wedge scanner or type its ID. No network or ERP connection.</p>
<div class="labels">''' + cards + '''</div><div class="screen"><h2>Scan worksheet</h2>
<form id="scan"><label>Label ID <input id="labelId" required autocomplete="off" autofocus></label>
<label>Quantity <input id="qty" type="number" min="1" step="1" required></label><button>Record scan</button></form>
<p id="status" role="status" aria-live="polite"></p><h3>Lot totals</h3><div id="totals"></div>
<h3>Accepted scans</h3><div id="records"></div><button id="export" type="button">Download CSV</button>
<label>Restore exported CSV into an empty worksheet <input id="restore" type="file" accept=".csv,text/csv"></label>
<p>Records live only in this page. Export before closing or reloading. This is a teaching worksheet, not a production ledger.</p></div>
<script>''' + ledger + '''</script><script>
let records=[]; const L=BatchLedger, id=document.getElementById('labelId'), qty=document.getElementById('qty'), status=document.getElementById('status');
function render(){document.getElementById('totals').textContent=Object.entries(L.totals(records)).map(([k,v])=>`${k}: ${v.actual}/${v.target}, remaining ${v.remaining}`).join(' | ');
document.getElementById('records').textContent=records.map(r=>`${r.id} · ${r.lot} · ${r.quantity}`).join(' | ');}
id.addEventListener('input',()=>{const l=L.labels[id.value.trim().toUpperCase()];qty.value=l?l.quantity:'';});
document.getElementById('scan').addEventListener('submit',e=>{e.preventDefault();const result=L.add(records,id.value,qty.value);
if(result.error){status.textContent=result.error;return;}records=result.records;status.textContent='Scan recorded';id.value='';qty.value='';id.focus();render();});
document.getElementById('export').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([L.csv(records)],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='batch-scan.csv';a.click();URL.revokeObjectURL(url);});
document.getElementById('restore').addEventListener('change',async e=>{
const file=e.target.files[0];e.target.value='';if(!file)return;
if(records.length){status.textContent='Restore requires an empty worksheet';return;}
if(file.size>4096){status.textContent='CSV is too large';return;}
try{const result=L.restoreCsv(await file.text());
if(records.length){status.textContent='Worksheet changed; restore cancelled';return;}
if(result.error){status.textContent=result.error;return;}
records=result.records;status.textContent='CSV restored locally';render();
}catch{status.textContent='Could not read CSV';}
});
render();
</script></html>'''


if __name__ == '__main__':
    (HERE / 'batch-label-lab.html').write_text(render(), encoding='utf-8')

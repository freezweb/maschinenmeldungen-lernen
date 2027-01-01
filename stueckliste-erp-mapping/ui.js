(function () {
  'use strict';
  const {review,example,exampleMappings}=BomPruefung;
  const byId=id=>document.getElementById(id);
  let mappings, result;
  function cell(tr,text) {
    const td=document.createElement('td'); td.textContent=text; tr.append(td);
  }
  function update() {
    const rows=byId('rows'), totals=byId('totals');
    rows.replaceChildren(); totals.replaceChildren();
    try {
      result=review(example,mappings);
      byId('status').textContent=result.readyForReview?'Zuordnungen vollständig für diese Vorschau.':
        'Klärung erforderlich. '+result.findings.length+' Befunde; Summen können unvollständig sein.';
      for (const r of result.rows) {
        const tr=document.createElement('tr');
        cell(tr,r.path.join(' / ')||'Wurzel'); cell(tr,r.revision);
        cell(tr,r.sourceQuantity+' '+r.sourceUnit);
        cell(tr,r.targetQuantity===null?'–':r.targetQuantity+' '+r.targetUnit);
        cell(tr,r.errors.join('; ')||'OK'); rows.append(tr);
      }
      for (const t of result.totals) {
        const li=document.createElement('li'); li.textContent=t.code+': '+t.quantity+' '+t.unit; totals.append(li);
      }
      byId('save').disabled=false;
    } catch (e) {
      result=null; byId('status').textContent=e.message; byId('save').disabled=true;
    }
  }
  function reset() {
    mappings=JSON.parse(JSON.stringify(exampleMappings));
    const container=byId('mappings'); container.replaceChildren();
    for (const [revision,m] of Object.entries(mappings)) {
      const field=document.createElement('fieldset'), legend=document.createElement('legend');
      legend.textContent=revision; field.append(legend);
      for (const [key,label] of [['code','ERP-Artikel'],['unit','Zieleinheit'],['factor','Faktor']]) {
        const l=document.createElement('label'), input=document.createElement('input');
        l.textContent=label; input.value=m[key]; input.maxLength=40;
        input.addEventListener('input',()=>{m[key]=input.value.trim();update();});
        l.append(input); field.append(l);
      }
      const source=document.createElement('p'); source.textContent='Quelleneinheit: '+m.sourceUnit;
      field.append(source); container.append(field);
    }
    update();
  }
  byId('reset').addEventListener('click',reset);
  byId('save').addEventListener('click',()=>{
    if (!result) return;
    const blob=new Blob([JSON.stringify({example,mappings,result},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob), a=document.createElement('a');
    a.href=url; a.download='stuecklisten-pruefbericht.json'; a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  reset();
})();

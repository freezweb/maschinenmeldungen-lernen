'use strict';
(function(){
  const source=document.getElementById('csv-source');
  if(!source)return;
  const file=document.getElementById('csv-file'), mapping=document.getElementById('csv-mapping'),
    apply=document.getElementById('csv-apply'), status=document.getElementById('csv-status');
  const api=FertigungsCsvUebernahme;
  let selects=[],ready=false;
  const say=(de,en)=>{status.textContent=document.documentElement.lang==='en'?en:de};
  function invalidate(){ready=false;apply.disabled=true;mapping.replaceChildren();selects=[]}
  function failure(){say('CSV oder Zuordnung prüfen. Es wurde nichts übernommen.',
    'Check the CSV and column mapping. Nothing was imported.')}
  source.addEventListener('input',invalidate);
  file.addEventListener('change',async()=>{
    invalidate();
    const f=file.files[0];if(!f)return;
    try{
      if(f.size>131072)throw Error();
      const text=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer());
      source.value=text;say('Datei lokal gelesen. Spalten prüfen.','File read locally. Inspect columns.');
    }catch{failure()}
  });
  document.getElementById('csv-inspect').onclick=()=>{
    invalidate();
    try{
      const {headers,rows}=api.inspect(source.value);
      selects=api.fields.map(field=>{
        const label=document.createElement('label'),select=document.createElement('select');
        label.textContent=field+' ';
        const empty=document.createElement('option');empty.value='';empty.textContent='—';select.append(empty);
        headers.forEach((h,i)=>{const opt=document.createElement('option');opt.value=String(i);opt.textContent=h;select.append(opt)});
        const exact=headers.indexOf(field);select.value=exact<0?'':String(exact);
        label.append(select);mapping.append(label);return select;
      });
      ready=true;apply.disabled=false;
      say(rows.length+' Datensätze gefunden. Zuordnung prüfen.','Records found: '+rows.length+'. Review the mapping.');
    }catch{failure()}
  };
  apply.onclick=()=>{
    if(!ready)return;
    try{
      const map=Object.fromEntries(api.fields.map((f,i)=>[f,selects[i].value===''?-1:Number(selects[i].value)]));
      const orders=api.convert(source.value,map);
      const input=document.getElementById('input'),context=JSON.parse(input.value);
      const next={...context,orders};
      FertigungsFluss.evaluate(next);
      input.value=JSON.stringify(next,null,2);input.dispatchEvent(new Event('input',{bubbles:true}));
      say('Aufträge lokal übernommen. Ablauf jetzt prüfen.','Orders imported locally. Check the sequence next.');
    }catch{failure()}
  };
})();

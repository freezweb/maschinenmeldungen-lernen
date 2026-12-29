(function(){
  'use strict';
  const file=document.getElementById('csv-file'),input=document.getElementById('csv-input');
  const result=document.getElementById('csv-result');
  const example='source;report;order;lot;operation;drawing;revision;verdict\n'+
    'machine;P-1;A-1;C-1;O-1;Z-2;1;pass\n'+
    'erp;P-1;A-1;C-2;O-1;Z-2;1;pass\n';
  let generation=0;
  function run(){
    try{result.textContent=JSON.stringify(Pruefuebergabe.check(PruefchargenCsv.parse(input.value)),null,2);}
    catch(e){result.textContent='Prüfung gestoppt: '+e.message;}
  }
  file.addEventListener('change',async()=>{
    const id=++generation,f=file.files[0];if(!f)return;
    if(f.size>PruefchargenCsv.limit){result.textContent='Datei größer als 1 MiB.';file.value='';return;}
    try{
      const text=await f.text();if(id!==generation)return;
      input.value=text;result.textContent='Datei lokal geladen. Zum Abgleichen prüfen.';
    }catch(e){if(id===generation)result.textContent='Datei konnte lokal nicht gelesen werden.';}
  });
  document.getElementById('csv-run').onclick=run;
  document.getElementById('csv-example').onclick=()=>{
    generation++;file.value='';input.value=example;run();
  };
})();

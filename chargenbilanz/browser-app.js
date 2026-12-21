const input=document.getElementById('input'), output=document.getElementById('output'), query=document.getElementById('query');
const fileInput=document.getElementById('csv-file'), csvStatus=document.getElementById('csv-status');
const initial=input.value;
let generation=0;
function clear(){output.textContent='Erneute Prüfung erforderlich.';}
input.addEventListener('input',()=>{generation++;clear();});
query.addEventListener('change',clear);
fileInput.onchange=async()=>{
  const current=++generation, file=fileInput.files[0];
  if(!file)return;
  try{
    if(file.size>131072)throw Error('csv_ungueltig');
    const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
    const data=parseCsv(text);
    analyse(data);
    if(current!==generation)return;
    input.value=JSON.stringify(data,null,2);query.value='';
    csvStatus.textContent='CSV lokal übernommen. Wählen Sie bei Bedarf eine Kennung und prüfen Sie erneut.';
    clear();
  }catch{
    if(current!==generation)return;
    csvStatus.textContent='CSV abgewiesen. UTF-8, Vorlagenformat und Chargenregeln prüfen. Die bisherige Eingabe bleibt erhalten.';
  }
};
document.getElementById('check').onclick=()=>{
  try{
    if(new TextEncoder().encode(input.value).length>131072)throw Error('dateigroesse_ungueltig');
    const result=analyse(JSON.parse(input.value),query.value||undefined);
    output.textContent=JSON.stringify(result,null,2);
  }catch(e){output.textContent='Prüfung abgewiesen: '+(e.code||'utf8_json_ungueltig');}
};
document.getElementById('reset').onclick=()=>{generation++;input.value=initial;query.value='';fileInput.value='';csvStatus.textContent='';clear();};
document.getElementById('invalid').onclick=()=>{
  generation++;const data=JSON.parse(initial);data.vorgaenge[3].ausgang[0].menge='11';
  input.value=JSON.stringify(data,null,2);clear();
};

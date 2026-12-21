const input=document.getElementById('input'), output=document.getElementById('output'), query=document.getElementById('query');
const initial=input.value;
function clear(){output.textContent='Erneute Prüfung erforderlich.';}
input.addEventListener('input',clear);
query.addEventListener('change',clear);
document.getElementById('check').onclick=()=>{
  try{
    if(new TextEncoder().encode(input.value).length>131072)throw Error('dateigroesse_ungueltig');
    const result=analyse(JSON.parse(input.value),query.value||undefined);
    output.textContent=JSON.stringify(result,null,2);
  }catch(e){output.textContent='Prüfung abgewiesen: '+(e.code||'utf8_json_ungueltig');}
};
document.getElementById('reset').onclick=()=>{input.value=initial;query.value='';clear();};
document.getElementById('invalid').onclick=()=>{
  const data=JSON.parse(initial);data.vorgaenge[3].ausgang[0].menge='11';
  input.value=JSON.stringify(data,null,2);clear();
};

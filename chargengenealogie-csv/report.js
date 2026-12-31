'use strict';
// The report contains only the currently selected trace and related comparisons.
function makeTraceReport(start, direction, data, traceFn, compareFn, source, generatedAt) {
  if (!['fictional-example','local-csv'].includes(source)) throw Error('Invalid source');
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(generatedAt)) throw Error('Invalid timestamp');
  const result=traceFn(start,direction,data);
  const nodes=new Set(result.nodes);
  return {
    format:'anesda-batch-trace-report/1',
    generatedAt, source, start,
    direction:direction==='vor'?'forward':'backward',
    documentedNodes:result.nodes,
    documentedLinks:result.links,
    openLinks:result.unresolved,
    quantityComparisons:compareFn(data).filter(row=>nodes.has(row.node)),
    limitations:[
      'Referenzen und Belegstatus stammen aus der Eingabe und werden nicht unabhängig geprüft.',
      'Offene Beziehungen werden nicht verfolgt. Mengendifferenzen können durch Ausschuss, Umrechnung oder fehlende Belege entstehen.',
      'Es werden keine Maschinen-, ERP- oder Bestandsdaten angebunden oder geändert.'
    ]
  };
}
if(typeof module!=='undefined')module.exports={makeTraceReport};

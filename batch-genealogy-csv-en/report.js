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
      'References and documented status are supplied by the input and are not independently verified.',
      'Open links are not traversed. Quantity differences may reflect scrap, conversions or missing records.',
      'No machine, ERP or stock system is connected or updated.'
    ]
  };
}
if(typeof module!=='undefined')module.exports={makeTraceReport};

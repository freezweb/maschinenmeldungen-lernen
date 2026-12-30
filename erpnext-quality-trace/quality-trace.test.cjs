const test = require('node:test');
const assert = require('node:assert/strict');
const {linkInspections} = require('./quality-trace.cjs');
const movement = {name:'STE-1', reference_type:'Stock Entry', reference_name:'STE-1', item_code:'P-1', batch_no:'B-1'};
const inspection = {...movement, name:'QI-1', status:'Accepted', docstatus:1};

test('links exact reference, item and batch without changing status', () => {
  const [r] = linkInspections([movement], [inspection]);
  assert.equal(r.state, 'linked_for_review');
  assert.deepEqual(r.inspections, [{name:'QI-1', status:'Accepted', docstatus:1}]);
});
test('does not cross-link another batch, item or document type', () => {
  for (const change of [{batch_no:'B-2'}, {item_code:'P-2'}, {reference_type:'Job Card'}, {reference_name:'STE-2'}]) {
    assert.equal(linkInspections([movement], [{...inspection, ...change}])[0].state, 'no_exact_link');
  }
});
test('missing batch is not inferred', () => {
  assert.equal(linkInspections([{...movement,batch_no:''}], [inspection])[0].state, 'incomplete_reference');
});
test('multiple inspections remain separate, including cancelled records', () => {
  const [r] = linkInspections([movement], [inspection, {...inspection,name:'QI-2',status:'Cancelled',docstatus:2}]);
  assert.deepEqual(r.inspections.map(i => [i.name,i.status,i.docstatus]), [['QI-1','Accepted',1],['QI-2','Cancelled',2]]);
});
test('missing inspection does not imply rejection or release', () => {
  assert.deepEqual(linkInspections([movement], []), [{movement:'STE-1',state:'no_exact_link',inspections:[]}]);
});
test('inputs must be arrays', () => assert.throws(() => linkInspections(null, []), TypeError));

test('same item on one stock entry stays separated by batch', () => {
  const first = {...movement, batch_no:'B-1'};
  const second = {...movement, batch_no:'B-2'};
  const unknown = {...movement, batch_no:''};
  const results = linkInspections([first, second, unknown], [
    {...inspection, name:'QI-A', batch_no:'B-1'},
    {...inspection, name:'QI-B', batch_no:'B-2'},
    {...inspection, name:'QI-C', batch_no:''}
  ]);
  assert.deepEqual(results.map(r => [r.state, r.inspections.map(i => i.name)]), [
    ['linked_for_review', ['QI-A']],
    ['linked_for_review', ['QI-B']],
    ['incomplete_reference', []]
  ]);
});

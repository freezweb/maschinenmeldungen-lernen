// Offline teaching example. No ERP writes or network access.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const quantity = x => Number.isSafeInteger(x) && x >= 0;
const name = x => typeof x === 'string' && /^[A-Za-z0-9_-]{1,60}$/.test(x);
function review(input) {
  if (!input || !name(input.order) || !Array.isArray(input.plan) || !input.plan.length ||
      !Array.isArray(input.cards)) throw new Error('Invalid input');
  const plan = new Map();
  for (const p of input.plan) {
    if (!p || !name(p.batch) || !quantity(p.input) || !p.input || plan.has(p.batch))
      throw new Error('Invalid plan');
    plan.set(p.batch, {input:p.input, good:0, loss:0, held:false, cards:[]});
  }
  const groups = new Map(), review = [];
  for (const c of input.cards) {
    if (!c || !name(c.id)) {
      review.push({reason:'invalid_id'});
      if (c && plan.has(c.batch)) plan.get(c.batch).held=true;
      continue;
    }
    if (!groups.has(c.id)) groups.set(c.id, []);
    groups.get(c.id).push(c);
  }
  const candidates = new Map();
  for (const [id, cards] of groups) {
    const signature = c => JSON.stringify([c.order,c.batch,c.employee,c.good,c.loss]);
    if (new Set(cards.map(signature)).size !== 1) {
      review.push({id,reason:'conflicting_id'});
      for (const c of cards) if (plan.has(c.batch)) plan.get(c.batch).held=true;
      continue;
    }
    const c=cards[0];
    if (c.order!==input.order || !plan.has(c.batch) || !name(c.employee) ||
        !quantity(c.good) || !quantity(c.loss) || c.good+c.loss===0 ||
        !Number.isSafeInteger(c.good+c.loss)) {
      review.push({id,reason:'invalid_card'});
      if (plan.has(c.batch)) plan.get(c.batch).held=true;
      continue;
    }
    if (!candidates.has(c.batch)) candidates.set(c.batch,[]);
    candidates.get(c.batch).push({id,employee:c.employee,good:c.good,loss:c.loss});
  }
  for (const [batch,cards] of candidates) {
    const p=plan.get(batch);
    const good=cards.reduce((n,c)=>n+c.good,0), loss=cards.reduce((n,c)=>n+c.loss,0);
    if (!Number.isSafeInteger(good+loss) || good+loss>p.input) {
      p.held=true; review.push({batch,reason:'planned_quantity_exceeded'}); continue;
    }
    p.good=good; p.loss=loss; p.cards=cards;
  }
  const batches=[...plan].map(([batch,p])=>{
    const remaining=p.input-p.good-p.loss;
    const ready=!p.held && remaining===0;
    return {batch,plannedInput:p.input,reportedGood:p.good,reportedLoss:p.loss,
      remaining,ready,transferPreview:ready?p.good:0,cards:p.cards};
  });
  return {order:input.order,batches,review,bookingPerformed:false};
}
module.exports={review};
if (require.main===module) {
  const file=process.argv[2] || path.join(__dirname,'demo.json');
  console.log(JSON.stringify(review(JSON.parse(fs.readFileSync(file,'utf8'))),null,2));
}

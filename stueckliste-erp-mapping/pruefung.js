(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BomPruefung = api;
})(globalThis, function () {
  'use strict';
  // Decimal arithmetic keeps conversions exact, including nested quantities.
  function decimal(value) {
    const s = String(value).trim();
    if (!/^\d{1,12}(?:\.\d{1,6})?$/.test(s)) throw Error('Ungültige Dezimalzahl');
    const [a,b=''] = s.split('.');
    const n = BigInt(a+b);
    if (n <= 0n) throw Error('Menge und Faktor müssen positiv sein');
    return {n, scale:b.length};
  }
  function multiply(a,b) { return {n:a.n*b.n, scale:a.scale+b.scale}; }
  function add(a,b) {
    const scale=Math.max(a.scale,b.scale);
    return {n:a.n*10n**BigInt(scale-a.scale)+b.n*10n**BigInt(scale-b.scale),scale};
  }
  function format(a) {
    const s=a.n.toString().padStart(a.scale+1,'0');
    if (!a.scale) return s;
    return (s.slice(0,-a.scale)+'.'+s.slice(-a.scale)).replace(/0+$/,'').replace(/\.$/,'');
  }
  function review(root, mappings) {
    const rows=[], findings=[], totals=new Map(), codes=new Map();
    for (const [revision,m] of Object.entries(mappings)) {
      if (!m || !String(m.code||'').trim()) continue;
      const code=String(m.code).trim().toLowerCase();
      if (!codes.has(code)) codes.set(code,new Set());
      codes.get(code).add(revision);
    }
    function walk(node, qty, path, ancestors) {
      if (!node || !node.revision || !node.unit) throw Error('Unvollständige Stücklistenposition');
      if (ancestors.has(node.revision)) throw Error('Zyklus in der Stückliste');
      const next=new Set(ancestors); next.add(node.revision);
      const m=mappings[node.revision], errors=[];
      let converted=null;
      if (!m || !String(m.code||'').trim()) errors.push('Artikelzuordnung fehlt');
      else if (codes.get(String(m.code).trim().toLowerCase()).size>1) errors.push('Mehrdeutiger Zielartikel');
      if (!m || !m.unit || !m.sourceUnit || !m.factor) errors.push('Einheitenzuordnung fehlt');
      else if (m.sourceUnit!==node.unit) errors.push('Quelleneinheit stimmt nicht');
      else {
        try {
          const factor=decimal(m.factor);
          if (m.sourceUnit===m.unit && format(factor)!=='1') errors.push('Gleiche Einheiten benötigen Faktor 1');
          if (!errors.length) converted=multiply(qty,factor);
        } catch (_) { errors.push('Ungültiger Umrechnungsfaktor'); }
      }
      const row={path,revision:node.revision,sourceQuantity:format(qty),sourceUnit:node.unit,
        targetCode:m?.code||null,targetUnit:m?.unit||null,
        targetQuantity:converted?format(converted):null,errors};
      rows.push(row);
      for (const error of errors) findings.push({path,revision:node.revision,error});
      if (converted && path.length>0) {
        const key=JSON.stringify([m.code.trim().toLowerCase(),m.unit]);
        const old=totals.get(key);
        totals.set(key,{code:m.code,unit:m.unit,quantity:old?add(old.quantity,converted):converted});
      }
      const positions=new Set();
      for (const child of node.children||[]) {
        if (!child.position || positions.has(child.position)) throw Error('Positionskennung fehlt oder ist doppelt');
        positions.add(child.position);
        walk(child,multiply(qty,decimal(child.quantity)),[...path,child.position],next);
      }
    }
    walk(root,decimal('1'),[],new Set());
    return {readyForReview:findings.length===0,rows,findings,
      totals:[...totals.values()].map(t=>({...t,quantity:format(t.quantity)}))};
  }
  const example={revision:'BAU-A',unit:'Stk',children:[
    {position:'10',revision:'MOD-B',unit:'Stk',quantity:'2',children:[
      {position:'20',revision:'ROHR-C',unit:'mm',quantity:'2.5'}]},
    {position:'30',revision:'MOD-B',unit:'Stk',quantity:'1',children:[
      {position:'20',revision:'ROHR-C',unit:'mm',quantity:'2.5'}]}]};
  const exampleMappings={
    'BAU-A':{code:'ERP-A',sourceUnit:'Stk',unit:'Stk',factor:'1'},
    'MOD-B':{code:'ERP-B',sourceUnit:'Stk',unit:'Stk',factor:'1'},
    'ROHR-C':{code:'ERP-C',sourceUnit:'mm',unit:'m',factor:'0.001'}};
  return {review,example,exampleMappings};
});

import { preview } from './varianten.mjs';

const template = { id: 'B-RAHMEN', rows: [
  { id: 'profil', item: 'Profil-standard', unit: 'm', qty: '1.2',
    rules: [{ when: { size: 'L' }, item: 'Profil-lang', qty: '1.8' }] },
  { id: 'abdeckung', item: 'Abdeckung-blau', unit: 'pcs', qty: '1',
    rules: [{ when: { colour: 'rot' }, item: 'Abdeckung-rot' }] },
  { id: 'verstarkung', item: 'Verstaerkung', unit: 'pcs', qty: '2', when: { size: 'L' } }
] };
const variants = [
  { id: 'RAHMEN-BLAU-S', attributes: { colour: 'blau', size: 'S' } },
  { id: 'RAHMEN-ROT-L', attributes: { colour: 'rot', size: 'L' } }
];
const previous = {
  'RAHMEN-ROT-L': [
    { id: 'profil', item: 'Profil-standard', unit: 'm', qty: '1.200' },
    { id: 'abdeckung', item: 'Abdeckung-rot', unit: 'pcs', qty: '1.000' }
  ]
};
console.log(JSON.stringify(preview(template, variants, previous), null, 2));

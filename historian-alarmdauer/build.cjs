const fs = require('node:fs'), path = require('node:path');
const read = n => fs.readFileSync(path.join(__dirname, n), 'utf8');
const logic = read('logic.cjs');
if (/<\/script/i.test(logic)) throw Error('Invalid inline logic');
for (const [template, target] of [['page.template.html', 'index.html'], ['page.en.template.html', 'index.en.html']]) {
  const input = read(template);
  if (input.split('/* INLINE_LOGIC */').length !== 2) throw Error('Invalid template');
  const output = input.replace('/* INLINE_LOGIC */', logic);
  if (process.argv.includes('--check')) {
    if (read(target) !== output) throw Error(target + ' differs');
  } else fs.writeFileSync(path.join(__dirname, target), output);
}

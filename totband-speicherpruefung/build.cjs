const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8');
const model = read('modell.cjs').replace("if (typeof module !== 'undefined') module.exports = {simulate};", '');
const html = read('vorlage.html').replace('/* MODEL */',model).replace('/* SAMPLES */',JSON.stringify(JSON.parse(read('beispiel.json'))));
const target = path.join(__dirname,'index.html');
if (process.argv.includes('--check')) {
  if (read('index.html') !== html) throw new Error('HTML ist nicht aktuell');
} else fs.writeFileSync(target,html);

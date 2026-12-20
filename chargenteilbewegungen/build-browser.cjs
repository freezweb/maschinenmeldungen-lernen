'use strict';
const fs = require('node:fs');
const path = require('node:path');
function bundle() {
  const src = fs.readFileSync(path.join(__dirname,'ledger.cjs'),'utf8').replace(/\r\n/g,'\n');
  const marker = 'module.exports = {replay, reportCsv};';
  if (src.split(marker).length !== 2) throw new Error('unexpected source');
  return '/* Generated from ledger.cjs by build-browser.cjs. */\n(() => {\n' +
    src.split(marker)[0] + '\nglobalThis.ChargenLedger = {replay, reportCsv};\n})();\n';
}
if (require.main === module) fs.writeFileSync(path.join(__dirname,'ledger-browser.js'),bundle());
module.exports = {bundle};

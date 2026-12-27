'use strict'
const fs = require('node:fs')
const path = require('node:path')
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8')
const core = read('analyse.cjs')
const demo = JSON.stringify(JSON.parse(read('demo.json'))).replace(/</g, '\u003c')
const ui = 'const readDemo = ' + JSON.stringify(demo) + '\n' + read('ui.js')
const html = read('template.html').replace('<!-- GENERATED_SCRIPT -->',
  '<script>\nconst { analyse, explain } = (() => {\n' + core.replace('module.exports = { analyse, explain }', 'return { analyse, explain }') + '\n})();\n' + ui + '\n</script>')
const target = path.join(__dirname, 'index.html')
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target, 'utf8') !== html) throw Error('browser_build_veraltet')
} else fs.writeFileSync(target, html)

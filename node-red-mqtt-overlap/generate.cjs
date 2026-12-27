'use strict'
const fs = require('node:fs')
const path = require('node:path')

function make (separate) {
  const p = separate ? 'sep' : 'shared'
  const tab = p + '-tab'
  const broker = suffix => ({
    id: p + '-broker-' + suffix, type: 'mqtt-broker',
    name: 'Isolated test broker ' + suffix, broker: '127.0.0.1', port: '1883',
    clientid: '', protocolVersion: '4', keepalive: '60', cleansession: true,
    autoUnsubscribe: true, usetls: false
  })
  const nodes = [{ id: tab, type: 'tab', label: separate ? 'Separate connections' : 'Shared connection',
    disabled: true, info: 'Synthetic test only. Enable only with an isolated broker.' }]
  nodes.push(broker('a'))
  if (separate) nodes.push(broker('b'))
  for (const [i, topic, qos, config] of [
    ['a', 'demo/press01/#', '0', 'a'],
    ['b', 'demo/press01/state', '1', separate ? 'b' : 'a']
  ]) {
    nodes.push({ id: p + '-in-' + i, type: 'mqtt in', z: tab, name: topic,
      topic, qos, datatype: 'utf8', broker: p + '-broker-' + config,
      inputs: 0, x: 180, y: i === 'a' ? 100 : 180, wires: [[p + '-debug-' + i]] })
    nodes.push({ id: p + '-debug-' + i, type: 'debug', z: tab, name: 'Observe ' + i,
      active: true, tosidebar: true, console: false, complete: 'true',
      x: 430, y: i === 'a' ? 100 : 180, wires: [] })
  }
  return nodes
}
for (const separate of [false, true]) {
  const file = separate ? 'separate.json' : 'shared.json'
  fs.writeFileSync(path.join(__dirname, file), JSON.stringify(make(separate), null, 2) + '\n')
}

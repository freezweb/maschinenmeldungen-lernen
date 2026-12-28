'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const net = require('node:net')
const http = require('node:http')
const RED = require('node-red')
const { Aedes } = require('aedes')
const mqtt = require('mqtt')

const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
async function until (predicate, label) {
  const end = Date.now() + 20000
  while (!predicate()) {
    if (Date.now() > end) throw new Error('Timed out: ' + label)
    await delay(50)
  }
}
async function main () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'anesda-nodered-test-'))
  const split = process.argv.includes('--split')
  const broker = split ? require('./split-broker.cjs')() : await Aedes.createBroker()
  const tcp = net.createServer(broker.handle)
  let publisher, started = false
  const received = {}
  let subscriptions = 0
  broker.on('subscribe', () => { subscriptions++ })
  try {
    await new Promise((resolve, reject) => tcp.once('error', reject).listen(0, '127.0.0.1', resolve))
    const port = tcp.address().port
    const flows = ['shared.json', 'separate.json'].flatMap(file =>
      JSON.parse(fs.readFileSync(path.join(__dirname, file), 'utf8')))
    for (const node of flows) {
      if (node.type === 'tab') node.disabled = false
      if (node.type === 'mqtt-broker') node.port = String(port)
      if (node.type === 'debug') node.type = 'synthetic-capture'
    }
    fs.writeFileSync(path.join(dir, 'flows.json'), '[]')
    RED.init(http.createServer(), { userDir: dir, flowFile: 'flows.json',
      credentialSecret: false, httpAdminRoot: false, httpNodeRoot: false,
      logging: { console: { level: 'error', metrics: false, audit: false } } })
    RED.nodes.registerType('synthetic-capture', function (config) {
      RED.nodes.createNode(this, config)
      this.on('input', msg => {
        assert.equal(msg.topic, 'demo/press01/state')
        received[config.id] = (received[config.id] || 0) + 1
      })
    })
    await RED.start()
    started = true
    await RED.nodes.setFlows(flows, 'full')
    await until(() => subscriptions >= 4, 'four test subscriptions')
    publisher = mqtt.connect('mqtt://127.0.0.1:' + port, { reconnectPeriod: 0 })
    await new Promise((resolve, reject) => {
      publisher.once('connect', resolve)
      publisher.once('error', reject)
    })
    await new Promise((resolve, reject) =>
      publisher.publish('demo/press01/state', 'synthetic-1', { qos: 1, retain: false },
        err => err ? reject(err) : resolve()))
    await until(() => ['shared-debug-a', 'shared-debug-b', 'sep-debug-a', 'sep-debug-b']
      .every(id => received[id] >= 1), 'all four observations')
    await delay(500)
    assert.equal(received['sep-debug-a'], 1)
    assert.equal(received['sep-debug-b'], 1)
    if (split) {
      assert.equal(received['shared-debug-a'], 2)
      assert.equal(received['shared-debug-b'], 2)
    }
    console.log(JSON.stringify({ nodeRed: require('node-red/package.json').version,
      broker: split ? 'synthetic per-subscription copies' : 'aedes 1.1.1', published: 1, received,
      limitation: 'Observed with this test broker and configuration only.' }, null, 2))
  } finally {
    if (publisher) await new Promise(resolve => publisher.end(true, {}, resolve))
    if (started) await RED.stop()
    await new Promise(resolve => broker.close(resolve))
    await new Promise(resolve => tcp.close(resolve))
    const resolved = fs.realpathSync(dir)
    assert.equal(path.dirname(resolved), fs.realpathSync(os.tmpdir()))
    assert.ok(path.basename(resolved).startsWith('anesda-nodered-test-'))
    fs.rmSync(resolved, { recursive: true, force: true })
  }
}
main().catch(err => { console.error(err.message); process.exitCode = 1 })

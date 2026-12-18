'use strict'

// Isolated loopback diagnostic. No production device or external network access.
const assert = require('node:assert/strict')
const net = require('node:net')
const path = require('node:path')
const Module = require('node:module')
const {createRequire} = Module
process.env.NODE_PATH = [path.join(__dirname, 'node_modules'), process.env.NODE_PATH].filter(Boolean).join(path.delimiter)
Module._initPaths()
if (!process.argv[2]) throw new Error('Provide the Node-RED Modbus source directory')
const root = path.resolve(process.argv[2])
process.chdir(root) // the Node-RED test helper discovers the package from cwd
const local = createRequire(path.join(root, 'package.json'))
const helper = local('node-red-node-test-helper')
const clientNode = local('./src/modbus-client.js')
helper.init(local.resolve('node-red'))
const call = fn => new Promise((resolve, reject) => fn((err, value) => err ? reject(err) : resolve(value)))
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
async function ready (client) {
  const deadline = Date.now() + 15000
  while (Date.now() < deadline) {
    if (client.isActive() && client.client && client.client.isOpen !== false) return
    await sleep(100)
  }
  throw new Error('Modbus client did not become active')
}
function stop (client) {
  if (!client) return
  client.closingModbus = true
  if (client.reconnectTimeoutId) clearTimeout(client.reconnectTimeoutId)
  if (client.stateService) client.stateService.send('STOP')
  const port = client.client && client.client._port
  if (port && port._client && typeof port._client.destroy === 'function') port._client.destroy()
  else if (port && typeof port.close === 'function') port.close(() => {})
}

async function peer () {
  const sockets = new Set()
  const state = {silent:false, connections:0, requests:0}
  const server = net.createServer(socket => {
    sockets.add(socket); state.connections++
    socket.on('close', () => sockets.delete(socket))
    socket.on('error', () => {})
    let pending = Buffer.alloc(0)
    socket.on('data', chunk => {
      pending = Buffer.concat([pending, chunk])
      while (pending.length >= 8) {
        const size = 6 + pending.readUInt16BE(4)
        if (pending.length < size) break
        const frame = pending.subarray(0, size)
        pending = pending.subarray(size)
        state.requests++
        if (state.silent || frame[7] !== 3 || size < 12) continue
        const quantity = frame.readUInt16BE(10)
        if (quantity < 1 || quantity > 125) continue
        const reply = Buffer.alloc(9 + 2 * quantity)
        frame.copy(reply, 0, 0, 2)
        reply.writeUInt16BE(3 + 2 * quantity, 4)
        reply[6] = frame[6]; reply[7] = 3; reply[8] = 2 * quantity
        socket.write(reply)
      }
    })
  })
  await new Promise((resolve, reject) => {server.once('error', reject); server.listen(0, '127.0.0.1', resolve)})
  return {state, port:server.address().port, close:async () => {
    for (const socket of sockets) socket.destroy()
    await new Promise(resolve => server.close(resolve))
  }}
}

function config (id, port, reconnectOnTimeout) {
  return {id, type:'modbus-client', name:'Isolated test ' + id, clienttype:'tcp', bufferCommands:true,
    stateLogEnabled:false, queueLogEnabled:false, failureLogEnabled:false,
    tcpHost:'127.0.0.1', tcpPort:port, tcpType:'DEFAULT', serialPort:'/dev/ttyUSB',
    serialType:'RTU-BUFFERED', serialBaudrate:'9600', serialDatabits:'8',
    serialStopbits:'1', serialParity:'none', serialConnectionDelay:100,
    unit_id:103, commandDelay:1, clientTimeout:250, reconnectOnTimeout,
    reconnectTimeout:300, parallelUnitIdsAllowed:false, maxQueueDepth:200,
    showErrors:false, showWarnings:false}
}
function read (client) {
  return new Promise(resolve => client.emit('readModbus',
    {payload:{fc:3,unitid:103,address:0,quantity:1},queueUnitId:103},
    resp => resolve({ok:true, response:resp}), err => resolve({ok:false, error:err.message})))
}
async function run (reconnect) {
  const a = await peer(), b = await peer()
  let ca, cb
  try {
    await call(done => helper.load([clientNode], [
      {id:'tab',type:'tab',label:'isolated test',disabled:false},
      config('clientA',a.port,reconnect), config('clientB',b.port,reconnect)
    ], done))
    ca = helper.getNode('clientA'); cb = helper.getNode('clientB')
    ca.registerForModbus('testA'); cb.registerForModbus('testB')
    await Promise.all([ca,cb].map(ready))
    assert.equal((await read(ca)).ok,true)
    assert.equal((await read(cb)).ok,true)
    const before = b.state.connections
    const transportB = cb.client
    a.state.silent = true
    const timeout = read(ca)
    const healthy = []
    for (let i=0;i<5;i++) {healthy.push((await read(cb)).ok); await sleep(50)}
    const failed = await timeout
    assert.equal(failed.ok,false,'silent peer must time out')
    assert.ok(healthy.every(Boolean),'healthy peer must remain readable')
    await sleep(350)
    assert.equal((await read(cb)).ok,true)
    assert.equal(cb.client,transportB,'healthy transport replaced')
    assert.equal(b.state.connections,before,'healthy socket reconnected')
    return {reconnectOnTimeout:reconnect, silentError:failed.error,
      healthyReads:healthy.length+2, healthyConnections:b.state.connections,
      silentConnections:a.state.connections}
  } finally {
    stop(ca)
    stop(cb)
    await helper.unload()
    await a.close(); await b.close()
  }
}
;(async () => {
  await call(done => helper.startServer(done))
  try { console.log(JSON.stringify({verified:true, results:[await run(false),await run(true)]})) }
  finally {await call(done => helper.stopServer(done))}
})().catch(err => {console.error(err.message); process.exitCode=1})

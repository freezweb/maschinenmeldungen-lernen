'use strict'
// Test-only MQTT 3.1.1 subset. Never use as a production broker.
const { EventEmitter } = require('node:events')
const packet = require('mqtt-packet')

module.exports = function createSplitBroker () {
  const broker = new EventEmitter()
  const peers = new Map()
  let nextId = 0
  const send = (socket, value) => socket.write(packet.generate(value, { protocolVersion: 4 }))
  const matches = (filter, topic) => filter === topic ||
    (filter.endsWith('/#') && topic.startsWith(filter.slice(0, -1)))
  broker.handle = socket => {
    const parser = packet.parser({ protocolVersion: 4 })
    peers.set(socket, new Map())
    socket.on('data', data => parser.parse(data))
    socket.on('error', () => {})
    socket.on('close', () => peers.delete(socket))
    parser.on('error', () => socket.destroy())
    parser.on('packet', p => {
      if (p.cmd === 'connect') send(socket, { cmd: 'connack', returnCode: 0, sessionPresent: false })
      else if (p.cmd === 'subscribe') {
        for (const sub of p.subscriptions) peers.get(socket).set(sub.topic, sub.qos)
        send(socket, { cmd: 'suback', messageId: p.messageId, granted: p.subscriptions.map(s => s.qos) })
        broker.emit('subscribe', p.subscriptions)
      } else if (p.cmd === 'publish') {
        for (const [peer, subscriptions] of peers) {
          for (const [filter, qos] of subscriptions) {
            if (!matches(filter, p.topic)) continue
            const level = Math.min(qos, p.qos)
            const messageId = nextId = (nextId % 65535) + 1
            send(peer, { cmd: 'publish', topic: p.topic, payload: p.payload, qos: level,
              retain: false, dup: false, ...(level ? { messageId } : {}) })
          }
        }
        if (p.qos === 1) send(socket, { cmd: 'puback', messageId: p.messageId })
      } else if (p.cmd === 'pingreq') send(socket, { cmd: 'pingresp' })
      else if (p.cmd === 'disconnect') socket.end()
    })
  }
  broker.close = callback => { for (const socket of peers.keys()) socket.destroy(); callback() }
  return broker
}

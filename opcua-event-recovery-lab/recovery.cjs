'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const net = require('node:net');
const {
  OPCUAServer, OPCUAClient, OPCUACertificateManager, MessageSecurityMode,
  SecurityPolicy, AttributeIds, TimestampsToReturn, constructEventFilter
} = require('node-opcua');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const root = path.join(__dirname, '.lab-pki');
const manager = name => new OPCUACertificateManager({
  rootFolder: path.join(root, name), automaticallyAcceptUnknownCertificate: true
});
async function until(predicate, timeout) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { if (predicate()) return; await sleep(100); }
  throw Error('Timed out waiting for an event');
}
async function unusedPort() {
  const s = net.createServer();
  await new Promise((resolve, reject) => s.once('error', reject).listen(0, '127.0.0.1', resolve));
  const port = s.address().port;
  await new Promise(resolve => s.close(resolve));
  return port;
}
async function main() {
  const port = await unusedPort();
  let server, client, session, subscription;
  const received = [];
  async function startServer() {
    server = new OPCUAServer({
      port, host: '127.0.0.1', hostname: '127.0.0.1', resourcePath: '/lab',
      securityModes: [MessageSecurityMode.None], securityPolicies: [SecurityPolicy.None],
      serverCertificateManager: manager('server')
    });
    await server.initialize(); await server.start();
  }
  async function connect(label) {
    client = OPCUAClient.create({ securityMode: MessageSecurityMode.None,
      securityPolicy: SecurityPolicy.None, connectionStrategy: { maxRetry: 0 },
      clientCertificateManager: manager('client-' + label) });
    await client.connect('opc.tcp://127.0.0.1:' + port + '/lab');
    session = await client.createSession();
    subscription = await session.createSubscription2({
      requestedPublishingInterval: 100, requestedLifetimeCount: 100,
      requestedMaxKeepAliveCount: 10, maxNotificationsPerPublish: 100,
      publishingEnabled: true, priority: 1
    });
    const item = await subscription.monitor(
      { nodeId: 'ns=0;i=2253', attributeId: AttributeIds.EventNotifier },
      { samplingInterval: 0, queueSize: 20, discardOldest: true,
        filter: constructEventFilter(['Message']) }, TimestampsToReturn.Both);
    item.on('changed', fields => received.push({ phase: label, message: fields[0].value.text }));
  }
  async function disconnect() {
    if (subscription) { await subscription.terminate().catch(() => {}); subscription = null; }
    if (session) { await session.close().catch(() => {}); session = null; }
    if (client) { await client.disconnect().catch(() => {}); client = null; }
  }
  async function emit(message, phase) {
    server.engine.addressSpace.rootFolder.objects.server.raiseEvent('BaseEventType',
      { message: { dataType: 'LocalizedText', value: { text: message } },
        severity: { dataType: 'UInt16', value: 10 } });
    await until(() => received.some(e => e.phase === phase && e.message === message), 15000);
  }
  try {
    await startServer(); await connect('before'); await emit('synthetic-cycle-1', 'before');
    await server.shutdown(0); server = null;
    await disconnect();
    await sleep(1000);
    await startServer(); await connect('after'); await emit('synthetic-cycle-2', 'after');
    assert.equal(received.length, 2);
    console.log('LAB_RESULT ' + JSON.stringify({ explicitNewSessionAndSubscription: true, received }));
  } finally {
    await disconnect();
    if (server) await server.shutdown(0);
  }
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });

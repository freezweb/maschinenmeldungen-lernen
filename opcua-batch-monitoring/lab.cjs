'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');
const {
  OPCUAServer, OPCUAClient, OPCUACertificateManager, MessageSecurityMode,
  SecurityPolicy, AttributeIds, DataType, MonitoringMode, TimestampsToReturn,
  StatusCodes, Variant
} = require('node-opcua');

async function unusedPort() {
  const socket = net.createServer();
  await new Promise((resolve, reject) => socket.once('error', reject).listen(0, '127.0.0.1', resolve));
  const port = socket.address().port;
  await new Promise((resolve, reject) => socket.close(error => error ? reject(error) : resolve()));
  return port;
}

async function main() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'anesda-opcua-batch-'));
  const managers = [];
  const manager = name => { const cm = new OPCUACertificateManager({
    rootFolder: path.join(root, name), automaticallyAcceptUnknownCertificate: true
  }); managers.push(cm); return cm; };
  let server, client, session, subscriptionId;
  try {
    const port = await unusedPort();
    server = new OPCUAServer({
      port, host: '127.0.0.1', hostname: '127.0.0.1', resourcePath: '/lab',
      securityModes: [MessageSecurityMode.None], securityPolicies: [SecurityPolicy.None],
      serverCertificateManager: manager('server')
    });
    await server.initialize();
    const ns = server.engine.addressSpace.getOwnNamespace();
    const machine = ns.addObject({ organizedBy: server.engine.addressSpace.rootFolder.objects,
      browseName: 'FictionalMachine' });
    for (const [name, value] of [['Temperature', 42], ['Pressure', 3]]) {
      ns.addVariable({ componentOf: machine, browseName: name,
        nodeId: `s=${name}`, dataType: 'Double', minimumSamplingInterval: 100,
        value: { get: () => new Variant({ dataType: DataType.Double, value }) } });
    }
    await server.start();
    client = OPCUAClient.create({ securityMode: MessageSecurityMode.None,
      securityPolicy: SecurityPolicy.None, connectionStrategy: { maxRetry: 0 },
      clientCertificateManager: manager('client') });
    await client.connect(`opc.tcp://127.0.0.1:${port}/lab`);
    session = await client.createSession();
    const sub = await session.createSubscription({ requestedPublishingInterval: 100,
      requestedLifetimeCount: 100, requestedMaxKeepAliveCount: 10,
      maxNotificationsPerPublish: 100, publishingEnabled: true, priority: 1 });
    assert(sub.responseHeader.serviceResult.isGood());
    subscriptionId = sub.subscriptionId;
    const nodes = [`ns=${ns.index};s=Temperature`, `ns=${ns.index};s=Pressure`,
      `ns=${ns.index};s=Missing`];
    const result = await session.createMonitoredItems({ subscriptionId,
      timestampsToReturn: TimestampsToReturn.Both,
      itemsToCreate: nodes.map((nodeId, index) => ({
        itemToMonitor: { nodeId, attributeId: AttributeIds.Value },
        monitoringMode: MonitoringMode.Reporting,
        requestedParameters: { clientHandle: index + 1, samplingInterval: 100,
          queueSize: 10, discardOldest: true }
      })) });
    assert(result.responseHeader.serviceResult.isGood());
    assert.equal(result.results.length, nodes.length);
    assert(result.results[0].statusCode.isGood());
    assert(result.results[1].statusCode.isGood());
    assert.equal(result.results[2].statusCode.value, StatusCodes.BadNodeIdUnknown.value);
    const ids = result.results.filter(r => r.statusCode.isGood()).map(r => r.monitoredItemId);
    assert(ids.every(id => id > 0) && new Set(ids).size === ids.length);
    const deleted = await session.deleteMonitoredItems({ subscriptionId, monitoredItemIds: ids });
    assert(deleted.responseHeader.serviceResult.isGood());
    assert(deleted.results.every(code => code.isGood()));
    console.log('LAB_RESULT ' + JSON.stringify({ service: 'Good',
      items: result.results.map((r, i) => ({ node: nodes[i], status: r.statusCode.name })),
      deleted: ids.length }));
  } finally {
    if (session && subscriptionId) await session.deleteSubscriptions({ subscriptionIds: [subscriptionId] }).catch(() => {});
    if (session) await session.close().catch(() => {});
    if (client) await client.disconnect().catch(() => {});
    if (server) await server.shutdown(0).catch(() => {});
    for (const cm of managers) await cm.dispose();
    fs.rmSync(root, { recursive: true, force: true });
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });

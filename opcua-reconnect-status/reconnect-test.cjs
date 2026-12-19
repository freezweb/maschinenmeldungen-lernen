const path = require('path');
const root = __dirname;
process.env.APPDATA = path.join(root, 'test-pki', process.argv[2], 'roaming');
process.env.LOCALAPPDATA = path.join(root, 'test-pki', process.argv[2], 'local');
const { EventEmitter } = require('events');
const { OPCUAServer, OPCUACertificateManager, MessageSecurityMode, SecurityPolicy } = require('node-opcua');
const version = process.argv[2];
if (!['344','345'].includes(version)) throw Error('version required');
const mod = require('./node_modules/opcua'+version+'/opcua/102-opcuaclient.js');
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const port=version==='344'?48622:48623;
const endpoint = {endpoint:'opc.tcp://127.0.0.1:'+port,securityPolicy:'None',securityMode:'None',none:true};
const events=[]; let node, Type;
const red = {settings:{verbose:false},nodes:{
  registerType(name, ctor){Type=ctor}, getNode(){return endpoint},
  createNode(n){ const e=new EventEmitter(); n.on=e.on.bind(e); n.emit=e.emit.bind(e);
    n.status=s=>events.push({at:Date.now(),status:s.text});
    n.debug=()=>{}; n.warn=()=>{}; n.error=()=>events.push({at:Date.now(),error:true}); n.send=()=>{};
  }
}};
const startGracefulServer=async()=>{
  const cm=new OPCUACertificateManager({rootFolder:path.join(root,'test-pki',version,'server'),automaticallyAcceptUnknownCertificate:true});
  const server=new OPCUAServer({port,host:'127.0.0.1',hostname:'127.0.0.1',resourcePath:'',
    securityModes:[MessageSecurityMode.None],securityPolicies:[SecurityPolicy.None],
    serverCertificateManager:cm,buildInfo:{productName:'Loopback test'}});
  await server.initialize(); await server.start(); return server;
};
const startServer=async()=>{
  if(!process.argv.includes('--abrupt'))return startGracefulServer();
  const child=require('child_process').fork(path.join(root,'test-server.cjs'),[version],{stdio:['ignore','ignore','inherit','ipc']});
  await new Promise((resolve,reject)=>{child.once('message',m=>m==='ready'?resolve():reject(Error('server not ready')));child.once('exit',c=>reject(Error('server exited '+c)))});
  return {shutdown:async()=>{if(child.exitCode!==null)return;await new Promise(r=>{child.once('exit',r);child.kill()})}};
};
async function waitFor(fn,ms){let end=Date.now()+ms;while(Date.now()<end){if(fn())return true;await sleep(250)}return false}
async function readClock(){
  try {const v=await Promise.race([node.session.read({nodeId:'ns=0;i=2258',attributeId:13}),sleep(5000).then(()=>null)]);return v?.statusCode?.isGood()===true} catch{return false}
}
(async()=>{
 let server;
 try{
  server=await startServer(); mod(red); node=new Type({name:'isolated-test',endpoint:'test',action:'read',keepsessionalive:true});
  const initial=await waitFor(()=>events.some(e=>e.status==='session active'),20000);
  if(!initial)throw Error('Initial session not active');
  const initialRead=await readClock();
  const cut=Date.now(); await server.shutdown(0); server=null; await sleep(5000);
  server=await startServer(); const restarted=Date.now();
  const recovered=await waitFor(()=>events.some(e=>e.at>restarted && ['session active','connected re-established'].includes(e.status)),45000);
  const readAfterRestart=await readClock();
  const abrupt=process.argv.includes('--abrupt');
  const result={version,abrupt,initial,initialRead,serverStoppedAt:cut,serverRestartedAt:restarted,recovered,readAfterRestart,events:events.map(e=>({...e,at_ms:e.at-cut,at:undefined}))};
  require('fs').writeFileSync(path.join(root,'result-'+version+(abrupt?'-abrupt':'')+'.json'),JSON.stringify(result,null,2));
  console.log(JSON.stringify({version,initial,recovered}));
 }catch(e){console.error(e.message);process.exitCode=1}
 finally{ if(node)await new Promise(r=>node.emit('close',r));if(server)await server.shutdown(0);await sleep(1000);process.exit(process.exitCode||0) }
})();

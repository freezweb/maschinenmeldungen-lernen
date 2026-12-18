const path=require('path');
const root=__dirname, version=process.argv[2];
process.env.APPDATA=path.join(root,'test-pki',version,'roaming');
process.env.LOCALAPPDATA=path.join(root,'test-pki',version,'local');
const {OPCUAServer,OPCUACertificateManager,MessageSecurityMode,SecurityPolicy}=require('node-opcua');
const cm=new OPCUACertificateManager({rootFolder:path.join(root,'test-pki',version,'server'),automaticallyAcceptUnknownCertificate:true});
const server=new OPCUAServer({port:version==='344'?48622:48623,host:'127.0.0.1',hostname:'127.0.0.1',resourcePath:'',securityModes:[MessageSecurityMode.None],securityPolicies:[SecurityPolicy.None],serverCertificateManager:cm,buildInfo:{productName:'Loopback test'}});
(async()=>{await server.initialize();await server.start();process.send('ready')})().catch(e=>{console.error(e.message);process.exit(1)});

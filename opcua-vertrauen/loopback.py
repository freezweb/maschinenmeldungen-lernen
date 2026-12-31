"""Local OPC UA trust demonstration. Requires Python 3.11 and asyncua 1.1.8."""
import asyncio
import socket
import tempfile
from pathlib import Path

from cryptography.x509.oid import ExtendedKeyUsageOID
from asyncua import Client, Server, ua
from asyncua.crypto.cert_gen import setup_self_signed_certificate
from asyncua.crypto.security_policies import SecurityPolicyBasic256Sha256
from asyncua.crypto.truststore import TrustStore
from asyncua.crypto.validator import CertificateValidator, CertificateValidatorOptions as V
from asyncua.ua.uaerrors import BadCertificateUntrusted


async def demonstrate(directory):
    root = Path(directory)
    host = socket.gethostname()
    async def make_cert(name, usage):
        key, cert = root / (name + ".pem"), root / (name + ".der")
        uri = "urn:" + host + ":local-trust-demo:" + name
        await setup_self_signed_certificate(key, cert, uri, host, [usage],
                                            {"organizationName": "Local demo"})
        return key, cert, uri

    sk, sc, su = await make_cert("server", ExtendedKeyUsageOID.SERVER_AUTH)
    ck, cc, cu = await make_cert("client", ExtendedKeyUsageOID.CLIENT_AUTH)
    uk, uc, uu = await make_cert("untrusted", ExtendedKeyUsageOID.CLIENT_AUTH)
    server_dir, client_dir = root / "server-trust", root / "client-trust"
    server_dir.mkdir()
    client_dir.mkdir()
    (server_dir / "client.der").write_bytes(cc.read_bytes())
    (client_dir / "server.der").write_bytes(sc.read_bytes())
    st, ct = TrustStore([server_dir], []), TrustStore([client_dir], [])
    await st.load()
    await ct.load()
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    url = f"opc.tcp://127.0.0.1:{port}/local-demo/"
    server = Server()
    await server.init()
    server.set_endpoint(url)
    await server.set_application_uri(su)
    await server.load_certificate(sc)
    await server.load_private_key(sk)
    server.set_security_policy([ua.SecurityPolicyType.Basic256Sha256_SignAndEncrypt])
    server.set_certificate_validator(CertificateValidator(V.TIME_RANGE | V.URI | V.TRUSTED | V.PEER_CLIENT, st))
    ns = await server.register_namespace("urn:local:trust-demo")
    obj = await server.nodes.objects.add_object(ns, "Example")
    value = await obj.add_variable(ns, "Count", 42)

    async def read(key, cert, uri):
        client = Client(url=url)
        client.application_uri = uri
        await client.set_security(SecurityPolicyBasic256Sha256, certificate=cert,
                                  private_key=key, server_certificate=sc)
        client.certificate_validator = CertificateValidator(V.TIME_RANGE | V.URI | V.TRUSTED | V.PEER_SERVER, ct)
        async with client:
            return await client.get_node(value.nodeid).read_value()

    async with server:
        assert await read(ck, cc, cu) == 42
        try:
            await read(uk, uc, uu)
        except BadCertificateUntrusted:
            print("Trusted read: 42; untrusted client: rejected")
        else:
            raise AssertionError("Untrusted client unexpectedly accepted")


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as directory:
        asyncio.run(demonstrate(directory))

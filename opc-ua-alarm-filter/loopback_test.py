"""Exercise the selection against a loopback-only asyncua server."""
import asyncio
import logging
import socket
from asyncua import Client, Server, ua
from asyncua.common.events import get_filter_from_event_type
from select_fields import DEFAULT_FIELDS, select_alarm_fields

logging.basicConfig(level=logging.ERROR)


class Handler:
    def __init__(self):
        self.received = asyncio.Event()
        self.event = None

    def event_notification(self, event):
        self.event = event
        self.received.set()


async def main():
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    endpoint = f"opc.tcp://127.0.0.1:{port}/"
    server = Server()
    await server.init()
    server.set_endpoint(endpoint)
    server.set_security_policy([ua.SecurityPolicyType.NoSecurity])
    generator = await server.get_event_generator(ua.ObjectIds.AlarmConditionType)
    async with server:
        async with Client(endpoint) as client:
            alarm_type = client.get_node(ua.ObjectIds.AlarmConditionType)
            original = await get_filter_from_event_type([alarm_type])
            count = len(original.SelectClauses)
            reduced = select_alarm_fields(original)
            assert len(original.SelectClauses) == count
            assert len(reduced.SelectClauses) == len(DEFAULT_FIELDS) + 1
            try:
                select_alarm_fields(original, limit=2)
            except ValueError:
                pass
            else:
                raise AssertionError("Expected limit rejection")
            handler = Handler()
            sub = await client.create_subscription(100, handler)
            try:
                await sub.subscribe_alarms_and_conditions(
                    client.nodes.server, alarm_type, evfilter=reduced)
                await generator.trigger(message="Synthetic filter check")
                await asyncio.wait_for(handler.received.wait(), timeout=12)
                assert handler.event.EventId
                assert handler.event.Message.Text == "Synthetic filter check"
                print(f"PASS: {count} original clauses, {len(reduced.SelectClauses)} selected; event received")
            finally:
                await sub.delete()


if __name__ == "__main__":
    asyncio.run(main())

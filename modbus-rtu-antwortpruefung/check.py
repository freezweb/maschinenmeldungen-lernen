"""Check synthetic Modbus RTU function-03 request/response pairs offline."""
import argparse
import json


def crc16(data):
    crc = 0xFFFF
    for byte in data:
        crc ^= byte
        for _ in range(8):
            crc = (crc >> 1) ^ (0xA001 if crc & 1 else 0)
    return crc


def frame(payload):
    return payload + crc16(payload).to_bytes(2, 'little')


def validate(request, response):
    for name, packet in [('request', request), ('response', response)]:
        if len(packet) < 4 or crc16(packet[:-2]) != int.from_bytes(packet[-2:], 'little'):
            raise ValueError(name + ': invalid CRC or frame too short')
    if len(request) != 8 or request[1] != 3 or not 1 <= request[0] <= 247:
        raise ValueError('expected unicast function 03 request')
    unit, _, address, count = request[0], request[1], int.from_bytes(request[2:4], 'big'), int.from_bytes(request[4:6], 'big')
    if not 1 <= count <= 125 or address + count > 65536:
        raise ValueError('invalid register range')
    if response[0] != unit:
        raise ValueError('unit mismatch')
    if response[1] == 0x83:
        if len(response) != 5:
            raise ValueError('invalid exception length')
        return dict(status='exception', unit=unit, exception_code=response[2])
    if response[1] != 3 or response[2] != count * 2 or len(response) != 5 + count * 2:
        raise ValueError('function or byte count mismatch')
    values = [int.from_bytes(response[i:i+2], 'big') for i in range(3, len(response)-2, 2)]
    return dict(status='ok', unit=unit, start_address=address, registers=values)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--request', default='010300000002c40b')
    parser.add_argument('--response', default=frame(bytes.fromhex('010304000a0014')).hex())
    args = parser.parse_args()
    try:
        result = validate(bytes.fromhex(args.request), bytes.fromhex(args.response))
    except ValueError as exc:
        parser.exit(1, str(exc) + '\n')
    print(json.dumps(result))


if __name__ == '__main__':
    main()

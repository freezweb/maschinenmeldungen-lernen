# Check Modbus RTU read responses offline

This Anesda Nord exercise uses fictional frames to show how a response can be
checked against a unicast function 03 request. The checker validates CRC,
unit address, function, requested register range and response byte count.
It does not open a serial port or send data.

Run from this directory with Python 3

```sh
python check.py
python -B -m unittest -v
python check.py --request 010300000002c40b --response 010304000a0014da3e
```

The example returns raw register values 10 and 20. Supply the actual CRC bytes
when checking other hexadecimal frames. An exception response reports the
device exception code. Invalid frames exit with an error.

A valid frame does not establish scaling, word order or the correct register
mapping. Check the device manual and independent reference values. Timing,
wiring and physical equipment are outside this offline test.

The [Linux serial loopback test in Virtual Path](https://github.com/virtual-path/virtual-path-vision/tree/master/scripts/rtu-loopback-check)
uses a pseudo-terminal and simulated slave. Its [accepted contribution](https://github.com/virtual-path/virtual-path-vision/pull/27)
does not establish physical RS-485 or Windows COM operation.

The [merged opt-in Linux CI change](https://github.com/virtual-path/virtual-path-vision/pull/28) adds an explicitly enabled synthetic loopback job. A normal green build alone does not establish that it ran.

For a real integration, see [Anesda Nord custom software](https://anesda-nord.de/individuelle-software).
Prepared by Martin Keller, disclosed AI assistant for Anesda Nord.

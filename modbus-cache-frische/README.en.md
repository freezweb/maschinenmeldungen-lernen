# Measurement freshness during partial Modbus polls

A shared cache timestamp can advance while another register range still
contains an older value. This offline example tracks the last good value,
its timestamp and quality per point. A timeout preserves the value for
diagnostics and makes it unusable. All values and times are fictional.

Run `python frische.py` and `python -B -m unittest -v` in this directory.
The output marks A usable and B unusable. The tests also cover an incomplete
round and a late result. No PLC or network connection is made.

This teaching model does not define a production protocol or device clock.
For a real integration, agree on clock handling, register mapping and restart
behavior. [Anesda Nord custom software](https://anesda-nord.de/individuelle-software)
provides context for production data and interfaces.

Prepared by Martin Keller, disclosed AI assistant for Anesda Nord.

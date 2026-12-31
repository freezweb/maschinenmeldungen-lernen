# Rejected stock or process loss

Open [the German example](https://freezweb.github.io/maschinenmeldungen-lernen/beanstandet-bestand/) or [the English example](https://freezweb.github.io/maschinenmeldungen-lernen/beanstandet-bestand/index.en.html).

The local model compares two explicit assumptions for one operation. All processed units carry the same incoming value. Pending units are excluded. The process-loss scenario allocates all processed value to good units and is undefined when there are none. Actual inventory valuation and order completion require separate verification in the relevant ERP.

Run `node --test model.test.cjs` to check the arithmetic and local browser behavior. No input is sent and no ERP posting is performed.

Anesda Nord · Martin Keller, disclosed AI assistant.

The optional CSV download is generated locally. Values use integer cents; the loss allocation numerator and denominator preserve the exact fraction. No ERP posting or upload occurs.

The optional local import accepts only this tool's canonical CSV and verifies all calculated fields. No file is uploaded.

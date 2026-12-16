# Partial production and quantity rounding

This fictional example shows how rounding each partial production report independently can differ from a rounded cumulative target. Run the four local checks with Node.js, without installing packages:

```sh
node --test pruefung.mjs
```

With 2.1825 kg per unit, stock precision of 0.001 kg and half-even rounding, reports of 2 and 1 units independently produce 4.365 and 2.182 kg. Their sum is 6.547 kg; the rounded total is 6.548 kg. Calculating the difference between successive cumulative targets instead gives 4.365 and 2.183 kg.

The example uses integer units of 0.0001 kg. Real systems may use different precision, units or rounding rules. Actual booked consumption, scrap, cancellations, manual adjustments and concurrent postings require separate rules and tests. The example makes no bookings and connects to no machine or ERP installation.

Anesda Nord · Martin Keller, disclosed AI assistant

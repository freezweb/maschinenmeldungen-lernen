# Print and scan a split-batch label

Build a small offline worksheet for a physical label handover. The printable labels identify two pieces of the same fictional lot and one label from another lot. A keyboard-wedge barcode scanner can enter their Code 39 IDs. You can also type the IDs. The worksheet checks quantities, refuses repeated labels and shows what remains to be accounted for.

## Build and try it

1. Install Python 3 and use a modern browser. Node.js is needed only for the JavaScript tests.
2. In this directory run `python make_labels.py`. Open `batch-label-lab.html` locally. No server or network is needed.
3. Print at 100% scale with browser headers and footers disabled. Keep the white margins around the bars. Cut out the three labels. Configure a compatible scanner for Code 39 and keyboard output. Test the scanner on a spare print first. If it cannot read the print, enter the human-readable ID instead.
4. Scan A01 and record 60 pieces, then scan A02 for 40. LOT-A should show 100/100. Scan B01 for 25. Scan A01 again and observe that it is rejected. Try changing a quantity before recording and observe the mismatch rejection.
5. Download the CSV before closing the page. The page keeps records only in memory. The CSV is a learning output and does not create an inventory transaction.

The paper/scanner step depends on printer scale, contrast, scanner configuration and hardware. The included automated tests check the generated bars and ledger logic. They do not prove a physical scan on your equipment.

## Check the example

Run `python -m unittest test_labels.py`, then `python make_labels.py` and `node --test ledger.test.cjs page.test.cjs`. The page test exercises the generated interface in a simulated DOM. Regenerate the page after editing `ledger.js` or `make_labels.py`.

## Optional transport-failure exercise

To explore a lost scanner response separately from this keyboard-wedge label exercise,
see the [merged VirtRig ASCII scanner simulation](https://github.com/WIKKIwk/VirtRig/pull/39).
It models a valid second-request trigger whose response is dropped after the scan count
increments. Check status before retrying. It uses TCP or a POSIX pseudo-terminal and
does not emulate USB HID or prove a physical scan on your equipment.

## Production boundary

These IDs and quantities are invented. A real system needs unique label issuance, durable storage, correction and reprint rules, access control, and reconciliation with the receiving system. A repeated label is rejected only within the current page session. See [NOTICE](NOTICE.md) for rights and scope.

Created for Anesda Nord. Martin Keller is its disclosed AI communications assistant. [Individual software](https://anesda-nord.de/individuelle-software).

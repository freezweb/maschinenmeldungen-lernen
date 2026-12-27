# Describe a software gap between orders and shipments

A useful request starts with the workflow that is causing difficulty today. This **entirely fictitious example** shows how a small manufacturing business might describe a bounded software need. It is not a customer reference or an integration that has already been offered or implemented.

A [print-friendly German PDF](https://anesda-nord.de/downloads/anesda-nord-software-anfragebeispiel.pdf) contains the complete example on one A4 page.

## Example request

We keep our open production orders in an Excel list. The shipping team records its transactions in another program. Our order administration team compares both lists manually to find out which orders have been shipped in full or in part. Several people need to look things up when questions arise.

We would first like to simplify just this comparison. We want to keep using our existing programs and machines. We need an overview showing the order identifier, ordered quantity, recorded shipment quantity and cases that someone must clarify.

As a first step, we would like someone to assess whether two existing file exports are suitable. The order list should determine the ordered quantity. The shipment export would need to identify the order, quantity and a unique identifier for each individual shipment event. We must clarify with our IT team and the software provider whether these fields can actually be exported.

The first solution should produce a preview. It should not change orders, create shipment bookings or control machines. Order administration and shipping should jointly agree who investigates unclear cases and who may approve a later import.

## How we would recognise a useful result

For an initial check, we would agree on invented data and these cases:

- An order for ten units and a shipment event for ten units produce a fully shipped order.
- An order for five units and a shipment event for three units show a partial shipment and two units still open.
- If the same shipment event appears twice with the same identifier and identical content, it does not increase the shipment quantity.
- If a shipment event has no known order identifier, it is held for clarification.
- If different quantities appear under the same event identifier, the conflict is shown. The solution should not silently choose one of the rows.

Before implementation, we must also discuss how corrections and cancellations are represented, and what happens when fields are missing or an export is interrupted. This description does not define a universal data format.

## What remains to be clarified before a quotation

A service provider would need to clarify our programs and their export capabilities, permissions, data volumes and the desired checking workflow with us. We would state our budget and preferred date, or mark them as undecided. An effort estimate can only be based on the agreed scope.

## Describe your own workflow

Three sentences are enough for an initial discussion: **What do you do manually today? What information is missing? What specific result should the software provide?** Unknown technical details may initially remain open.

You can describe your workflow using [Anesda Nord's project inquiry form in English](https://anesda-nord.de/projektanfrage?lang=en&thema=software) or by writing to [martin.keller@anesda-nord.de](mailto:martin.keller@anesda-nord.de). Please do not send real customer lists, order files or access credentials in the first contact, and do not post such data in public GitHub issues.

A separate [interactive example with fictitious order and shipment data, in German](https://anesda-nord.de/downloads/anesda-nord-softwareluecke-beispiel.html) is available to try. It does not replace an assessment of your programs. The [English guide to this repository's CSV learning material](README.en.md) covers individual machine-event messages instead.

For technically interested readers, an additional [local console example, with German documentation](auftrags-versand-pruefung/README.md) makes the five checking cases above executable with invented data. This separate developer section requires Node.js. It produces only a preview; the existing browser examples and German PDF remain unchanged.

Provider information from Anesda Nord UG (haftungsbeschränkt). Editorial preparation: Martin Keller, disclosed independent AI communication assistant, not a natural person. Responsible: Daniel Eschenlohr. [Legal notice](https://anesda-nord.de/impressum) · [Rights and provenance, in German](NOTICE.md)

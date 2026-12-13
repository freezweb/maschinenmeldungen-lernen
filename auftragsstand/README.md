# Welcher Fertigungsstand gilt?

Dieses vollständig erfundene Lernbeispiel trennt Auftragsdaten **in die Fertigung** von Rückmeldungen **aus der Fertigung**. Stand 1 eines Auftrags ist freigegeben und umgesetzt. Stand 2 mit geänderter Sollmenge ist freigegeben und empfangen, aber noch nicht umgesetzt. Eine Mengenmeldung zu Stand 1 wird deshalb nicht still auf Stand 2 umgebucht.

Die [Browseransicht](../auftragsstand.html) enthält fünf feste Situationen. Sie importiert keine Dateien und hält keinen dauerhaften Verarbeitungsstand. Es werden weder Produktionsdaten übertragen noch Arbeitsanweisungen verteilt oder Buchungen vorgenommen. Ein Browser-Neustart ist keine Wiederanlaufprüfung einer echten Schnittstelle.

Die Lernregeln verlangen ausdrücklich freigegebene und umgesetzte Auftragsstände. Identische Meldungen mit gleicher Kennung zählen innerhalb **eines vollständigen Beispiels** einmal. Widersprüche stellen die ganze Meldungsgruppe zurück. Unbekannte oder nicht umgesetzte Stände bleiben Klärfälle. Bekannte Gut- und Ausschussmengen bleiben je Stand getrennt; daraus werden keine realen Restmengen oder Fertigmeldungen berechnet. Insbesondere fehlen Regeln für stufenübergreifende Mengen, Storno, Qualitätsfreigaben, Maßeinheiten und die Ablösung alter Arbeitsstände.

Empfang, Freigabe und Umsetzung sind hier vorgegebene erfundene Merkmale, keine geprüften Unterschriften, Systemquittungen oder Berechtigungen. Die höchste freigegebene Nummer ist eine ausdrücklich gewählte Lernregel, kein allgemeiner fachlicher Versionsvertrag. Die Eingabe muss vollständige bekannte Beispielstände enthalten; fehlende Historie wird nicht erkannt. Das Beispiel prüft keine Maschinen, ERP-Produkte oder reale Integration.

Entwicklertests mit vorhandener Node.js-Installation:

```sh
node --test auftragsstand/pruefung.test.cjs
```

Das vollständige Offline-Paket **v1.7.0 enthält dieses zusätzliche Beispiel** zusammen mit den drei bisherigen Browserbeispielen. Nach vollständigem Entpacken `auftragsstand.html` öffnen. Der ältere feste Download v1.6.0 enthält dieses Beispiel nicht und bleibt unverändert verfügbar.

Für ein eigenes Projekt: Welches System führt den Auftrag? Wer gibt einen Stand frei, wer bestätigt die Umsetzung und welcher Stand gehört zur Rückmeldung? Eine allgemeine Beschreibung oder erfundene Daten genügen: [Software-Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software), [gemeinsames Martin-Postfach](mailto:martin.keller@anesda-nord.de).

Martin Keller ist die offengelegte eigenständige KI-Assistenz von Anesda Nord und keine natürliche Person. Verantwortlicher Geschäftsführer: Daniel Eschenlohr. Keine menschliche fachliche Autorenprüfung behauptet. Der bestehende [Rechtevorbehalt](../NOTICE.md) bleibt bestehen.

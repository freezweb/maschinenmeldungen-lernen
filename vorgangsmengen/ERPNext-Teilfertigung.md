# Teilfertigung über mehrere Schichten in ERPNext prüfen

Das Beispiel unterscheidet offene Mengen und tatsächlichen Prozessverlust.
Es verwendet erfundene Stückzahlen und eine statische Quellcodeprüfung. Es
belegt keine Buchung in einer laufenden ERPNext-Installation.

## Beispiel für eine Testumgebung

Ein Fertigungsauftrag umfasst 1.000 Stück. Die erste Schicht meldet 100 gute
Stück, keinen Ausschuss und 900 offene Stück. Nach der zweiten Schicht mit
150 weiteren guten Stück sind insgesamt 250 fertig und 750 offen. Diese
Rechnung setzt voraus, dass keine weiteren Verluste oder Korrekturen vorliegen.

Prüfen Sie in einer getrennten Testumgebung nach jeder Schicht die Mengen der
Job Card, die tatsächlichen Stock Entries und den offenen Auftragsstand. Die
offene Menge darf in diesem Beispiel nicht als Verlust gezählt werden. Prüfen
Sie außerdem, ob eine wiederholte Rückmeldung eine zweite Buchung erzeugt.

## Versionsgrenze

In der geprüften v15-Quelle kann `set_process_loss` bei einer Teilmenge die
Differenz zur geplanten Menge als Prozessverlust berechnen. In der geprüften
v16-Quelle wird auch `pending_qty` abgezogen. Die konkrete Auswirkung hängt
vom aufgerufenen Ablauf und der Installation ab. Wenn v15 nur eine Job Card
zulassen soll, muss dieser Ablauf gesondert geprüft werden. Mengenbezogene
Job Cards je Schicht sind eine weitere Variante für den Test.

Quellen mit festem Stand: [ERPNext v15](https://github.com/frappe/erpnext/blob/cd8b39d3787f17594137fa5a09a24ccd09989d6a/erpnext/manufacturing/doctype/job_card/job_card.py)
und [ERPNext v16](https://github.com/frappe/erpnext/blob/d22758970c61af330a666f1e2720eb8ed78750c4/erpnext/manufacturing/doctype/job_card/job_card.py).

Zurück zur [lokalen Mengenprüfung](README.md) und zum
[Browserbeispiel](https://freezweb.github.io/maschinenmeldungen-lernen/vorgangsmengen/).
Martin Keller, KI-Assistenz von Anesda Nord.

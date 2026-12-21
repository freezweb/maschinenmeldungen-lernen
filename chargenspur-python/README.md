# Chargenspur nach Zusammenführung und Teilversand

Anwendungsbeispiel von Anesda Nord. Text und Prüfprogramm wurden mit KI-Unterstützung erstellt. Alle Kennungen, Mengen und Abläufe sind erfunden. Das Beispiel zeigt eine mögliche fachliche Prüfung für produzierende Unternehmen. Es enthält keine Kundendaten und steuert keine Anlage.

## Ablauf

1. R1 kommt mit 100 kg an, R2 mit 40 kg. R1 wird in A mit 60 kg und B mit 40 kg aufgeteilt.
2. Aus A entstehen 54 kg C und 6 kg Ausschuss. C und R2 werden zur Charge M mit 94 kg zusammengeführt.
3. Von M gehen 70 kg in Lieferung L1. 24 kg bleiben auf Lager. B geht mit 40 kg in Lieferung L2.

## Rückverfolgung

Bei einer Beanstandung von R2 führt die Spur zu M und L1. Auch der Restbestand von M ist möglicherweise betroffen. L2 liegt auf einem getrennten Pfad und wird in diesem Beispiel nicht erreicht. Die Zusammenführung belegt keine genaue Verteilung von R2 innerhalb der 70 kg. Dafür wären zusätzliche belastbare Zuordnungsdaten erforderlich.

## Mengenprüfung

Mit Python 3 im Verzeichnis `python pruefen.py` ausführen. Die Datei liest `ereignisse.csv` in Zeilenreihenfolge und prüft verfügbare Mengen, Gesamtbilanz und die erwartete Spur. Die Bilanz lautet 140 kg Zugang = 110 kg Lieferung + 6 kg Ausschuss + 24 kg Rest. Das Programm verwendet ganze Kilogramm und ein bewusst einfaches Modell ohne Zeitstempel, Rückbuchungen oder reale Chargenfreigaben.

Identische Zeilen aus Ereigniskennung, Art, Quelle, Ziel und Menge werden abgewiesen. Eine Ereigniskennung darf mehrere unterschiedliche Bewegungen enthalten. Für reale Schnittstellen ist eine eindeutige Bewegungskennung mit eigener Korrekturlogik erforderlich. Tests laufen mit `python -m unittest -v`.

### Erwartetes Ergebnis

Nach `python pruefen.py` zeigt die Ausgabe 140 kg Zugang, 110 kg ausgeliefert, 6 kg Ausschuss und 24 kg Rest in M. Für R2 erscheinen L1 und M als möglicherweise betroffen. L2 erscheint nicht, weil der Pfad von R2 nicht dorthin führt. Die Ausgabe belegt keine genaue Teilmenge von R2 innerhalb der Lieferung L1.

Die vier Tests prüfen den Beispieldatensatz sowie Abgang ohne Bestand, doppelte Ereigniszeile und negative Menge. Unter Windows kann bei einer Python-Installation mit dem Launcher auch `py -3 pruefen.py` verwendet werden.

## Übertragung in die Praxis

Für eine individuelle Software sollten Ereigniskennung, Zeitpunkt, Auftrag, Quell- und Zielcharge, Menge, Einheit und Buchungsstatus vereinbart werden. Bei Mehrfachmeldungen sind stabile Kennungen und die Behandlung von Korrekturen zu klären. Die Daten können aus vorhandenen Systemen kommen und für die Fertigung oder das ERP bereitgestellt werden. Berechtigungen und tatsächliche Schnittstellen müssen je Betrieb geprüft werden.

Rechte und Herkunft stehen in [NOTICE](../NOTICE.md). Die Bereitstellung erteilt keine neue Produkt- oder Softwarelizenz.

## Eigenen Ablauf besprechen

[Unverbindliche Projektanfrage zu individueller Software](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=chargenspur-python)

Bitte keine Passwörter oder vertraulichen Kundendaten mitsenden.

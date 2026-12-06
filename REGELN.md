# Regeln und Grenzen des Lernbeispiels

Die Datei `data/meldungen.csv` ist vollständig erfunden. Sie verwendet Semikolon als Trennzeichen und die Spalten `beispiel;ereignis_id;maschine;auftrag;zeitpunkt;menge;einheit`.

Eine Meldung ist im Beispiel nur dann übernehmbar, wenn der Marker `HYPOTHETISCH`, vollständige Kennungen, ein gültiger Zeitpunkt mit Zeitzone, eine positive ganze Stückzahl und die Einheit `Stück` vorliegen. Eine spätere vollständig identische Meldung wird als Wiederholung behandelt. Das ist keine Aussage darüber, ob eine echte Maschine diese Daten liefern kann.

Wenn dieselbe Ereignis-ID mit abweichenden Inhalten vorkommt, werden **alle betroffenen Meldungen** zurückgestellt – auch die zuerst gelesene. Die Reihenfolge darf widersprüchliche Mengen nicht stillschweigend entscheiden. Bei identischen Wiederholungen kann dagegen die zuerst gelesene Meldung übernehmbar sein; spätere sind Wiederholungen. Die Mengen dürfen ohne geklärte Zählweise nicht einfach addiert werden.

Fehlende Kennungen, ungültige Kalenderdaten oder Zeitangaben ohne Zeitzone führen zur Rückstellung der jeweiligen Meldung. Fehlerhafte Spaltenüberschriften, unvollständige CSV-Strukturen oder überschrittene Grenzen verhindern die gesamte Prüfung. Das Beispiel ist auf 100 Datensätze und 40.000 Eingabezeichen begrenzt. Es unterstützt CSV-Felder mit Anführungszeichen und Zeilenumbrüchen; die Ergebnistabelle nennt die ursprüngliche physische Startzeile.

Der Textbericht ist eine Momentaufnahme der geprüften Eingabe. Eingabeänderungen, Zurücksetzen und Prüfungsfehler sperren das vorherige Ergebnis. Der Download gleicht die Eingabe zusätzlich mit dieser Momentaufnahme ab. Die lokale Textdatei enthält einen UTF-8-BOM und dient dem Weitergeben des erfundenen Beispiels; sie ist kein Maschinen- oder Softwareimport.

Die Prüfung sendet keine Daten, speichert keine Eingabe automatisch, bestätigt keinen Empfang in einem Zielsystem und führt keine Buchung aus. Ein echter Datenweg braucht gesondert vereinbarte Schnittstellen, Berechtigungen, fachliche Prüfungen, Wiederholungs- und Korrekturregeln sowie klare Zuständigkeiten.

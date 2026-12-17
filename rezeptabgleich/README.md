# Rezeptparameter vor der Fertigung vergleichen

Dieses Lernbeispiel verwendet erfundene Daten. Es sendet keine Befehle und ist keine Maschinen- oder Produktionsfreigabe.

Öffnen Sie `index.html` lokal im Browser und wählen Sie eine simulierte Rückmeldung. Für die automatisierten Prüfungen führen Sie im Ordner `node --test rezeptabgleich.test.js` aus.

Der Vergleich prüft Maschinenkennung, Auftrag, Rezeptrevision, gemeldete Datenqualität, Parameternamen, Einheiten und numerische Toleranzen. Fehlende, doppelte und unerwartete Parameter werden gemeldet. Die Toleranzen gelten nur für das Beispiel. In einem realen Betrieb müssen zuständige Fachpersonen Werte, Einheiten, Zeitbezug und Freigabeprozess festlegen.

Eine Rückmeldung innerhalb der Toleranz beweist weder, dass ein Programm sicher ist, noch dass die Anlage gestartet werden darf. Die Anbindung an Steuerungen, Berechtigungen und sicherheitsgerichtete Funktionen erfordert eine gesonderte Auslegung und Abnahme.

[Individuelle Software und Schnittstellen von Anesda Nord](https://anesda-nord.de/individuelle-software)
